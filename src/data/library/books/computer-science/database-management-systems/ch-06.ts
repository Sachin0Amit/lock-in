import type { Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems - chapter 6 "Storage and Indexing"
 * (whole-chapter 3-of-3: EXAM-GAP LANE RUN 51, 2026-12-26 - the ALL-SUBJECTS
 * rotation slot 8's third DBMS visit. The swarm wall rode honestly: nine
 * empty/deadline subagent deaths across three waves (deaths #13-22, the
 * RUN 38/41/49/50 failure class), one sandbox recycle (#11) wiped the first
 * build mid-run and the ground was rebuilt verbatim and bank-first pushed
 * (86ddc154); seats A, B and C were then carried whole by the orchestrator
 * direct-write per the RUN 33/37/40/41/42 law. The archive world continues
 * the film-club census: 10 seasons x 1000 slips = 10,000 fee rows on 79
 * pages, 86 pages = 344.0 KiB total; every number pinned by pin_check_db6.py
 * 101/101 pre-prose and recomputed in the three engines (db6A 46/46, db6B
 * 52/52, db6C 53/53): 6.1 'The Page Discipline' (pages 4096/24/4072, the
 * 32-byte fee record, 127 rows/page with 8 B slack, the I/O census 11.24 ms
 * sequential vs 632 ms random = 56.2x, binary search ceil(log2(80)) = 7
 * reads, the buffer pool 395 vs 79 reads (316 saved), Cara's 2-I/O city
 * move as the normalization dividend); 6.2 'B+ Trees: the Structure Disk
 * Wants' (the fanout law 8k + 4 <= 4072 -> 509, the height ladder 64,643 /
 * 32,903,287 / 16,747,773,083, the federation tree at height 3 and 525x,
 * the teaching-tree walks - inserts 1..10 with 4 leaf splits and the
 * interior split whose middle key 7 moves up, deletes 1/2/5/6 with borrow,
 * merge, interior merge and root contraction to root [7,9], bulk load 79
 * leaves vs 2/3-fill 120 leaves +51.9%); 6.3 'Ordered versus Hashed
 * Indexing' (the 12-byte hash entry and 339 entries/page, 64 buckets at
 * 156.25 per bucket vs the 16-bucket overflow tax, the extendible walk
 * doubling at 7 and 13 to g = 3 with 8 slots and 8 buckets, the range
 * census 3,330 slips in [40,120], the unclustered trap 12 reads + 26,640 ms
 * = 2370x worse than the 11.24 ms scan, the clustered winner 29 reads
 * 9.11 ms, the one-clustered-index-per-table law, the verdict matrix, and
 * the LSM echo named with the 7-comparison merge bound). Quiz keys
 * [0,1,1,4,3] / [0,1,3,0,4] / [0,1,4,2,0] - one-repeat class, pairwise
 * distinct, pairwise Hamming spread 3/3/3, probed FREE against the LIVE
 * 782-key census. The palette is the DLD slate scheme - the library-wide
 * standard.
 *
 * PROVENANCE: ground = cs-db-sks7e-ch9-10 (Silberschatz, Korth, Sudarshan,
 * Database System Concepts 7e, the storage-and-file-structure and
 * indexing-and-hashing chapters, absorbed, never reproduced) +
 * cs-db-gate-s9 (the GATE CSE line 'file organization, indexing (e.g., B
 * and B+ trees)') + cs-db-ugcnet-u4. OUR OWN film-club world replaces the
 * book's examples throughout. STUDY-NEVER-REPRODUCE: every figure,
 * Illustration, quiz item and exercise is OUR OWN.
 */
// ---------------------------------------------------------------------------
// seat A part part-db6A.ts (the lesson object: lessonDb6A)
// seat B part part-db6B.ts (the lesson object: lessonDb6B)
// seat C part part-db6C.ts (the lesson object: lessonDb6C)
// ---------------------------------------------------------------------------



// ===================== SEAT A — lesson 6.1 =====================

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
  halo = true,
): string =>
  halo
    ? `<text stroke="${c6A.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6A(x)}" y="${r6A(y)}" font-family="${f6A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${r6A(x)}" y="${r6A(y)}" font-family="${f6A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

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
  for (let i = 0; i < parts.length; i++) {
    const [name, w, col] = parts[i]
    p.push(db6ARect(x, 296, w, 40, col, c6A.slate, 1.5))
    /* the 36 px transfer bar cannot host a centered ~100 px label — anchor it at the bar's left edge so it never touches its neighbour */
    if (i < 2) p.push(db6ATxt(x + w / 2, 358, name, 11.5, col, 'middle', '700'))
    else p.push(db6ATxt(x + 2, 358, name, 11.5, col, 'start', '700'))
    x += w + 6
  }
  p.push(db6ATxt(430, 318, 'the moving parts own 7.4 of the 8 ms', 11.5, c6A.ink, 'middle', '700'))
  p.push(db6ATxt(430, 378, 'the transfer is 0.6 ms of an 8 ms read — the disk arm is the price, not the bytes', 12, c6A.mid, 'middle'))
  p.push(db6ATxt(430, 398, 'sequential amortizes the arm: one seek, then 4096 B every 0.041 ms', 12, c6A.mid, 'middle'))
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
    p.push(db6ATxt(70, y + 18, name, 11.5, i === 5 ? c6A.white : c6A.ink, 'middle', '700', i !== 5))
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
    'explain why a DBMS moves data in fixed-size pages, and account for every byte of one page',
    'lay out a fixed-width record, then compute records per page, slack, and the page cost of a table',
    'price a scan against random reads, and state where the 8 milliseconds of one random read goes',
    'find a row by binary search over a sorted file, and derive the ceil(log2(n + 1)) read bound',
    'predict buffer-pool read counts for a repeated workload, from the pool size and the working set',
    'price an update on the normalized archive in page I/Os, and tie it to chapter 5’s redundancy verdict',
  ],
  prerequisites: ['db-when-to-stop-normalizing', 'db-relations-tuples-keys'],
  sources: ['cs-db-sks7e-ch9-10', 'cs-db-gate-s9', 'cs-db-ugcnet-u4'],
  blocks: [
    { kind: 'para', text: 'Chapter 5 ended with a verdict. The club’s door-desk ledger had to be split. The split design — member, film, hallinfo, fee — became the honest home for every fact. But a schema is only an argument until something stores it. This chapter is about the something. So the club buys the office machine, and the DBMS moves in. Its first lesson is a discipline the ledger never had. Think of a sticker album. You enjoy it one page at a time — never one sticker at a time. The machine keeps that same rule: **data moves in pages, and pages have a price.**' },
    { kind: 'para', text: 'The word *discipline* is chosen carefully. The club’s paper slips could be any length. They could be stapled anywhere and read in any order. Paper allows that. A disk does not. A disk serves fixed-size blocks — one size only, every time. The memory between the disk and the CPU wants those same neat chunks. And every helper that touches data — the buffer, the write-ahead log, the OS cache — counts storage in that same fixed unit too. So from this chapter on, the unit of account for every cost in the club’s database is the **page** — the disk’s one fixed bundle of bytes: 4096 bytes, no more, no less.' },
    { kind: 'heading', text: 'The Club Buys a Machine' },
    { kind: 'para', text: 'The festival outgrew the door desk. A season that once carried five slips now carries a thousand. The club’s archive holds **ten seasons: 1000 slips per season, 10,000 fee rows**. Alongside them sits a member roster of 400 names — the six founders of chapters 1 through 5 (Ana, Bala, Cara, Divya, Esha, Farid) and 394 later joiners. There are also 120 film titles, and the same three halls: Alpha with 120 seats and Meera, Beta with 80 and Joseph, Gamma with 150 and Leela. The DBMS lays all of this on the disk in pages.' },
    { kind: 'callout', tone: 'definition', title: 'The page', text: 'A **page** is the fixed-size unit of disk storage and transfer: 4096 bytes in the club’s machine. In five-year-old words: a page is one page of your sticker album. You always take the whole page, never one sticker. The DBMS reads and writes whole pages — never a record, never a byte. The first bytes of a page form the **page header** (24 B here) — the page’s little name tag. It holds the page id, the count of records stored, the free-space pointer, and a checksum. What remains, $4096 - 24 = 4072$ bytes, is the usable space records may occupy.' },
    { kind: 'para', text: 'Two numbers now govern every layout decision in this chapter. One: how many bytes one record occupies. Two: how many such records fit in 4072. Everything else — the I/O census, the buffer pool, the index of the next lesson — is arithmetic on those two numbers. For example, the fee table’s record:' },
    {
      kind: 'list', marker: 'roman', items: [
        '(i) slip: INT, 4 bytes — it carries the slip number, so 1, 2, 3, and so on;',
        '(ii) mid: CHAR(4), 4 bytes — it holds m1 through m400, fixed width by the DDL of chapter 3;',
        '(iii) ftitle: CHAR(16), 16 bytes — it holds Sahib, Ravan, Vastra, and the other 117 titles, padded to sixteen;',
        '(iv) amount: INT, 4 bytes — the fee in rupees; the shipped census says 60, 260, 70, 120, 0;',
        '(v) paid_on: DATE, 4 bytes — a day number, never a string.',
      ],
    },
    { kind: 'para', text: 'The record is **fixed-width** — every row takes exactly the same room, like seats in one long cinema row. Four plus four plus sixteen plus four plus four equals **32 bytes**, the same for every row, with no per-record header and no nulls (the fee table’s shipped census has none). Fixed width is the page discipline’s first dividend. Record $i$ of a page sits at a byte offset the DBMS can compute — multiply and arrive, no searching. When Cara’s city changes, her member row is rewritten in place. Nothing moves. Nothing shifts.' },
    { kind: 'para', text: 'Where do the widths come from? They are not guesses. Chapter 3’s DDL fixed the fee table’s columns as slip INT, mid CHAR(4), ftitle CHAR(16), amount INT and paid_on DATE. Chapter 5’s BCNF verdict fixed which table owns which column. After that, the widths simply follow. The byte width of an INT is a machine fact (4 bytes for the archive’s range of values). The width of a CHAR(n) is the DDL’s promise (n bytes, padded). A DATE stored as a day number is 4 bytes by construction. So the 32-byte record was fully determined the moment the DDL was written. The page discipline did not choose it. It only *priced* it.' },
    { kind: 'figure', caption: 'The anatomy of one fee page: a 24-byte header, then 127 record slots of 32 bytes each, then the 8-byte slack. The colored fields show one record’s layout, and every slot below is identical.', svg: db6AFig1() },
    { kind: 'heading', text: 'Laying the Fee Table Down' },
    { kind: 'para', text: 'How many fee rows fit on one page? Divide the usable 4072 bytes by the 32-byte record: $4072 / 32 = 127.25$. But a partial record cannot be stored. So the count is $\\lfloor 4072 / 32 \\rfloor = 127$ records per page. The division leaves $4072 - 127 \\times 32 = 8$ bytes per page that no record can use — the **slack**, the little empty corner every page keeps. Slack looks like waste. Think of a big book instead. You never tear a page to squeeze a word in, and the disk never splits a record across two pages. No record ever spans two pages, so no read ever needs two pages to reassemble one row.' },
    { kind: 'derivation', title: 'The records-per-page floor', statement: 'Every page calculation reduces to one question: how many whole records of width w fit in the usable U bytes, and what does the remainder cost?', steps: [
      { label: 'Setup', explanation: 'usable bytes $U = 4072$; record width $w = 32$.' },
      { label: 'Divide', explanation: 'divide one by the other: $U / w = 4072 / 32 = 127.25$ — the true quotient.' },
      { label: 'Floor', explanation: 'records must be whole, so round down: $\\lfloor 127.25 \\rfloor = 127$ records per page.' },
      { label: 'Slack', explanation: 'what is left over? $U - 127 \\times 32 = 4072 - 4064 = 8$ bytes per page sit idle.' },
      { label: 'Hence', explanation: 'a full fee page holds 127 rows and wastes 8 bytes — just 0.2 percent of the page.' },
    ], result: '$\\lfloor 4072 / 32 \\rfloor = 127$ records/page, slack $= 8$ B' },
    { kind: 'para', text: 'Now price the whole archive. The fee table holds 10,000 rows. Its page count is $\\lceil 10000 / 127 \\rceil = \\lceil 78.74 \\rceil = 79$ pages. On disk that is $79 \\times 4096 = 323{,}584$ bytes. Divide by 1024, and the fee table occupies exactly **316.0 KiB**. The other tables are small. The member table’s record is mid 4 + mname CHAR(16) 16 + mcity CHAR(16) 16 = 36 bytes; its 400 rows need $14400 / 4072 = 3.54$ pages, so 4. The film table’s record (ftitle 16, fgenre 8, fminutes 2, hall 8, hour 2) is also 36 bytes; its 120 rows fill $4320 / 4072 = 1.06$ pages, so 2. The hallinfo table’s 26-byte rows — hall 8, seats 2, caretaker 16 — amount to 78 bytes. Even so, hallinfo occupies **1 whole page**. Why? The page is the smallest unit the disk will sell.' },
    { kind: 'table', caption: 'The archive’s four tables, each priced: record width, row count, page count, and bytes on disk.', head: ['table', 'record width', 'rows', 'pages', 'on disk'], rows: [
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
      title: 'Account for every byte of the hallinfo page — the club’s smallest table',
      steps: [
        'Sol. Split: hallinfo’s record is hall CHAR(8) 8 + seats SMALLINT 2 + cname CHAR(16) 16 = 26 bytes.',
        'Take the three rows: Alpha 120 Meera, Beta 80 Joseph, Gamma 150 Leela. That is 3 × 26 = 78 bytes of fact.',
        'Now, the page: usable 4072 bytes, so one page is bought, and 4072 — 78 = 3994 bytes of it stay empty.',
        'So, the occupancy is 78 / 4072 = 1.9 percent. The disk’s minimum sale is a whole page, whatever the tenant.',
        'Hence the archive’s page census counts hallinfo as 1 page. The ceiling law is the arithmetic behind it.',
      ],
    },
    { kind: 'callout', tone: 'insight', title: 'The page is the unit of honesty', text: 'See what the hallinfo page teaches: 78 bytes of fact occupy 4096 bytes of disk. That is not carelessness — it is the contract. The disk sells 4096-byte units, always the whole unit. So a three-row table costs one page, the way a single postage stamp still costs the price of postage. Can you guess the rule? Every page count in the archive is a ceiling, never an average: $\\lceil \\cdot \\rceil$, always.' },
    { kind: 'heading', text: 'The I/O Census' },
    { kind: 'para', text: 'Pages are stored. Now watch them *move*. Reading one page at random is the slow way: the arm swings, the platter spins, the bytes cross the wire. That trip costs the club’s disk **8 milliseconds**. Reading pages that lie next to each other is a different game. One seek positions the arm — once. Then each 4096-byte page crosses at 100 MB/s, which is $4096 / 100{,}000{,}000$ seconds, about $0.041$ milliseconds. The difference between those two numbers is the whole subject of physical database design.' },
    { kind: 'para', text: 'Now price the club’s weekly audit: read all 79 fee pages. Try the tidy way first — one sequential sweep. A single 8 ms seek, then 79 transfers of 0.041 ms, so $8 + 79 \\times 0.041 = 11.24$ ms. Now the messy way: the same pages as 79 independent random reads. That is $79 \\times 8 = 632$ ms. The sweep is $632 / 11.24 = 56.2$ times faster. Same pages. Same bytes. Same order. The only change is whether the disk arm moves 79 times or once.' },
    { kind: 'figure', caption: 'The same 79 pages at two prices: 632 ms as random reads against 11.24 ms as one sequential sweep — 56.2x. Below, the anatomy of one 8 ms random read: seek 5 ms, rotation 2.4 ms, transfer 0.6 ms.', svg: db6AFig3() },
    { kind: 'callout', tone: 'exam', title: 'Why sequential beats random', text: 'GATE asks this as a two-mark banker and as a five-mark design question. The answer is always the same decomposition. A random read spends its 8 ms mostly on the moving parts (seek 5 ms, rotational delay 2.4 ms); only 0.6 ms goes to the data transfer itself. A sequential sweep pays the moving parts once, then transfers page after page at the raw bandwidth. So remember the trick: any design that turns random I/O into sequential I/O — clustering, indexes read in leaf order, bulk loading — buys the same 56x on this disk.' },
    { kind: 'heading', text: 'Heap versus Sorted' },
    { kind: 'para', text: 'How should the fee pages be organized? Start with the simplest answer: a **heap file** — a file with no order at all, like a toy box. Rows go where there is room, in arrival order, and the pages form an unordered pile. Insertion is cheap: you just append to the last page with free space. But *finding* one slip means reading until it turns up. Worst case, that is all 79 pages — 632 ms if the reads are random. And the club’s counter asks for a specific slip hundreds of times a day. Ouch.' },
    { kind: 'para', text: 'The **sorted file** is the classical answer: its rows sit in order, like a dictionary. Keep the fee rows in slip order across the pages, exactly as the ledger once lay on the desk. Then slip 3761 can be found the way you read that dictionary — halve the remaining pages at every step. The archive’s 79 pages halve as $79 \\to 40 \\to 20 \\to 10 \\to 5 \\to 2 \\to 1$. At most $\\lceil \\log_2(79 + 1) \\rceil = \\lceil 6.32 \\rceil = 7$ page reads in the worst case — $79 / 7 = 11.3$ times fewer than the scan.' },
    { kind: 'figure', caption: 'Heap versus sorted. Left: the heap’s pages form an unordered chain, so a lookup must scan. Right: the sorted pages support the binary-search ladder — five probes drawn, seven in the worst case — but every insert must shift rows to keep the order.', svg: db6AFig4() },
    {
      kind: 'example',
      title: 'Find slip 3761 in the sorted fee file, probe by probe',
      steps: [
        'Sol. Split: the sorted file’s 79 pages hold slips in ascending order; slip 3761 sits in the page whose range covers it.',
        'Take probe 1: open page 40, the midpoint of 1..79. Its rows run from slip 3841 upward, so 3761 lies below. The search moves to pages 1..39.',
        'Now, probe 2: the midpoint of 1..39 is page 20, with rows from slip 1921 to 2011. 3761 is above, so the range narrows to pages 21..39.',
        'So, the ladder continues: page 30, then 35, then 37, then 38. Each probe halves what remains — the 79 to 40 to 20 to 10 to 5 to 2 to 1 chain.',
        'Check the count: even the unluckiest key is found within ceil(log2(79 + 1)) = 7 reads. The 8 ms price of each read is the whole reason the next lesson builds a tree with fanout 509.',
      ],
    },
    { kind: 'para', text: 'The sorted file’s weakness is the other half of its strength. Keeping slip order means every insertion must find its page and shift rows to make room. When the season’s 1000 slips arrive in ticket order, the shifting never stops. The heap inserts freely but finds nothing quickly. Both files are compromises, and the next lesson builds the structure that ends the compromise. But notice what each file already bought: the sorted file turned a 79-read lookup into 7. And 7 is close enough to expose the next cost: even 7 reads is 7 arm movements.' },
    { kind: 'callout', tone: 'definition', title: 'Heap file and sorted file', text: 'A **heap file** stores records in arrival order with no key discipline: inserts are O(1) page appends, lookups are full scans. A **sorted file** keeps records in search-key order: lookups cost $\\lceil \\log_2(n + 1) \\rceil$ page reads by binary search over $n$ pages, but inserts must locate and shift. In five-year-old words: a heap file is a toy box — anything drops in fast, but nothing comes out fast. A sorted file is a dictionary — finding is quick, but every new word makes you shuffle pages. The two costs are mirror images.' },
    { kind: 'heading', text: 'The Buffer Pool' },
    { kind: 'para', text: 'Between the disk and the query sits the machine’s memory. Picture a librarian’s desk standing next to the shelves. A reader asks for a book; the librarian fetches one shelf-box. The box stays on her desk, in case the same book is asked for again. The DBMS organizes the machine’s memory share in just that way, as the **buffer pool** — a fixed number of pages held in RAM, so repeated reads of the same page hit memory instead of the arm. The club’s pool holds **64 pages = 262,144 bytes = 256 KiB**. When a query wants a page, the pool answers if it has it — a hit. Otherwise it reads one from disk. And if the desk is full, it evicts a resident page by the classic least-recently-used rule: the page nobody has touched for longest goes back first.' },
    { kind: 'para', text: 'The pool’s value depends entirely on whether the working set fits. The club’s door-desk program runs a weekly job of **five full passes** over the 79 fee pages. Try the small desk first. The pool holds 64 pages. The table cannot fit, and the arithmetic is brutal: each pass reads all 79 pages, each page is evicted before its next visit (79 pages pass through a 64-page pool), so all five passes pay the disk — $5 \\times 79 = 395$ reads. Now try the big desk. If the pool holds 79 or more pages, the first pass reads everything and passes two through five are free: **79 reads total**. The pool law saved $395 - 79 = 316$ reads — eighty percent of the work, removed by RAM.' },
    { kind: 'figure', caption: 'The buffer-pool timeline: five passes cost 395 disk reads when the 64-page pool cannot hold the 79-page fee table, and 79 reads when it can. Pass 1 always reads; the rest are free once the table is resident.', svg: db6AFig5() },
    {
      kind: 'example',
      title: 'Trace pass 2 of the five-pass job at pool 64, page by page',
      steps: [
        'Sol. Split: after pass 1 the pool holds the LAST 64 pages read — pages 16 through 79.',
        'Take pass 2’s first request: page 1. It left the pool 63 reads ago (79 — 16 pages have passed through since). So it misses, and it evicts page 16.',
        'Now, the same fate meets pages 2 through 15: each is older than the pool’s 64-slot window, so each misses.',
        'So, pass 2 pays all 79 reads again, and so do passes 3, 4 and 5. The window arithmetic never lets a page survive to its next visit.',
        'Hence 5 × 79 = 395 reads at pool 64, against 79 at pool 79 or more. The working set must fit, or the pool is a bystander.',
      ],
    },
    { kind: 'callout', tone: 'warn', title: 'A scan re-references nothing', text: 'Do not over-credit the pool. A single pass over 79 pages touches each page exactly once. There is nothing to reuse, so the hit rate of one scan is zero at any pool size. The 316-read saving comes from the *repetition* across passes. This is also why the pool’s LRU rule struggles with big scans: a scan floods the pool with pages that will never be asked for again, evicting the pages a concurrent lookup still needs. Real systems add scan-resistant variants for exactly this reason. The club’s five-pass job simply buys enough memory to hold the table — the honest fix.' },
    { kind: 'heading', text: 'The Normalization Dividend, Priced in I/Os' },
    { kind: 'para', text: 'Chapter 5’s verdict was moral: the ledger’s 17 redundant fact-copies were a standing invitation to lie. This chapter prices the same verdict in milliseconds. Watch Cara move from Pune to Mumbai. The BCNF archive updates **one row in one page**: read the member page that holds m3, rewrite her 36-byte row in place, write the page back — 2 page I/Os in total. The ledger world of chapter 5 had to walk *two* fee slips, and it carried copies of her city in both. The archive carries it once.' },
    { kind: 'para', text: 'That is the **normalization dividend** — the payoff for storing each fact exactly once. The design that removed redundancy also removed the update’s fan-out. One fact, one row, one page, two I/Os. The archive’s page layout is where chapter 5’s argument finally touches the disk. Correctness and I/O economy were the same decision, seen from two chapters.' },
    { kind: 'callout', tone: 'insight', title: 'Count facts, then count pages', text: 'The two chapters’ ledgers now agree. Chapter 5 counted *cells*: 65 ledger cells against 61 in the split design, crossover at 4.5 slips. This chapter counts *pages and I/Os*: 86 pages for the whole archive, 2 I/Os for a city move. Both ledgers reward the same design, for the same reason. The archive stores each fact once, so both the update cost and the storage cost scale with the truth, not with the copies.' },
    { kind: 'heading', text: 'What the Page Cannot Give' },
    { kind: 'para', text: 'Set the gains side by side and one cost remains. The sorted file finds a slip in 7 reads. The heap finds it in 79. The pool may hold the hot pages and make both cheaper on repetition. But 7 reads is still 7 arm movements. Inserts still shift rows. And the club’s archive is only 79 pages — the federation’s shared archive (twenty clubs, the software’s real customer) will carry two hundred thousand. Adding pages cannot keep lookups at a handful of reads. The structure itself must change. The disk wants a structure that stores the order *between* pages, so that finding a key costs one page per level and the order survives every insert.' },
    { kind: 'para', text: 'That structure is the **B+ tree**, and it is the next lesson’s whole subject. You will meet the fanout arithmetic — how many keys one page can hold — that makes three levels cover sixteen billion rows. You will walk the split and merge walks that keep it honest. And you will prove the height bound that turns the club’s 79-page table into a two-read lookup. The page discipline remains underneath it all: every node of that tree is one of these 4096-byte pages, and every read it saves is one 8 ms arm swing that never happens.' },
    { kind: 'callout', tone: 'exam', title: 'The lesson’s exam surface', text: 'GATE CSE’s file-organization lines ask exactly this lesson’s arithmetic. Expect records per block from a record size and a block size (the floor with slack). Expect the difference between heap and clustered files, the binary-search bound over sorted blocks, and buffer-pool read counts for nested-loop and repeated-scan workloads. UGC-NET and university internals papers ask the same five computations. Every formula used here — the floor, the ceiling, the log bound, the pool ledger — is exercised in the set below with the club’s own numbers.' },
    { kind: 'para', text: 'So the chapter folds into four small laws. The page discipline reduces every storage question to these four, each verified on the club’s own numbers:' },
    {
      kind: 'list', marker: 'roman', items: [
        '(i) the floor law — a page holds floor(U / w) records and idles U — floor(U / w) × w bytes (the fee page: 127 rows, 8 B slack);',
        '(ii) the ceiling law — a table of N rows occupies the ceiling of N over rows-per-page, never fewer (the archive: 79 + 4 + 2 + 1 = 86 pages);',
        '(iii) the arm law — sequential sweeps beat random reads by the ratio nS / (S + nt) (here 56.2x), because seek and rotation dwarf transfer;',
        '(iv) the pool law — k passes over an n-page table cost k × n reads when the pool is smaller than n, and n reads when it fits (395 vs 79, 316 saved).',
      ],
    },
    { kind: 'para', text: 'Hold onto those four laws. The exercises below run each one at exam depth. And the next lesson’s B+ tree is nothing more than the arm law and the floor law applied to a structure that keeps the order between pages. The page discipline never gets repealed. It gets inherited.' },
    { kind: 'formula', name: 'Records per page', latex: '\\left\\lfloor \\frac{U}{w} \\right\\rfloor', note: 'usable bytes U (page minus header), record width w; slack = U − floor(U/w)·w' },
    { kind: 'formula', name: 'Table page count', latex: '\\left\\lceil \\frac{N}{\\lfloor U/w \\rfloor} \\right\\rceil', note: 'N rows of width w; ceilings only — a partial record still buys a whole page' },
    { kind: 'formula', name: 'Sequential sweep cost', latex: 'S + n \\cdot t', note: 'one seek S (8 ms) plus n pages at transfer t (0.041 ms each), against n · S random reads' },
    { kind: 'formula', name: 'Binary-search bound', latex: '\\lceil \\log_2(n + 1) \\rceil', note: 'worst-case page reads over n sorted pages' },
    { kind: 'formula', name: 'The pool ledger', latex: '\\max(P,\\ k \\cdot n) \\ \\text{vs}\\ \\min(k, 1)\\cdot n', note: 'k passes over n pages with pool P: repeated passes cost k·n reads when P < n, and n reads when P ≥ n' },
    {
      kind: 'terms', items: [
        { term: 'page', def: 'the fixed 4096-byte unit of storage and transfer — one album page; the DBMS reads and writes whole pages, never records or bytes.' },
        { term: 'page header', def: 'the first 24 bytes of a page — its little name tag: page id, record count, free-space pointer, checksum; they leave 4072 usable bytes.' },
        { term: 'fixed-width record', def: 'a record whose byte width is the same for every row (the fee row: 32 B), so the DBMS computes any row’s offset directly.' },
        { term: 'slack', def: 'the bytes a page cannot use: 4072 − 127 × 32 = 8 B per fee page — the price of never splitting a record across pages.' },
        { term: 'heap file', def: 'records stored in arrival order, like a toy box; inserts append, lookups scan all pages in the worst case.' },
        { term: 'sorted file', def: 'records kept in search-key order across pages, like a dictionary; lookups binary-search in ceil(log2(n + 1)) reads, inserts shift rows.' },
        { term: 'buffer pool', def: 'the DBMS’s RAM cache of pages — the librarian’s desk (the club’s: 64 pages, 256 KiB); hits answer from memory, misses read disk and evict by LRU.' },
        { term: 'normalization dividend', def: 'the I/O economy of storing each fact once: Cara’s city move costs 2 page I/Os on the archive instead of a 2-row ledger walk.' },
      ],
    },
    {
      kind: 'quiz', items: [
        {
          q: 'Why does the DBMS move data in 4096-byte pages rather than record by record?',
          options: [
            'Because the disk serves fixed-size blocks, and every layer above it — buffer, log, cache — counts storage in that same unit, so one contract prices all of them',
            'Because records are always smaller than 4096 bytes, so one page per record wastes nothing',
            'Because the page size equals the record size in the club’s fee table, making the arithmetic trivial',
            'Because pages compress better than raw records when the archive grows past 86 pages',
            'Because the operating system forbids reading fewer than 4096 bytes from any file handle',
          ],
          answer: 0,
          explain: 'The page is the disk’s own block unit and the shared currency of every subsystem. Option 2 confuses the fee record’s 32 B with a general rule (member and film rows are 36 B, hallinfo 26 B). Option 3 inverts the relationship — the record must fit the page, not the other way round. Option 4 invents compression the chapter never claims. Option 5 confuses the DBMS’s design contract with an OS coercion that does not exist.',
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
          explain: 'The usable 4072 bytes divide by 32 to 127.25. Floor that: 127 rows costing 4064 bytes, leaving exactly 8. Option 1 forgets the 24-byte header (4096/32 = 128 holds only before the header). Option 3 miscounts the header twice. Option 4 invents a slot-directory cost the fixed-width layout does not charge per page. Option 5 claims the remainder vanishes — but it is real idle space.',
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
          explain: 'The gain is the arm’s motion, not the bytes: seek 5 ms and rotation 2.4 ms are paid once instead of 79 times. Option 1 changes no physics (order only helps when pages are adjacent). Option 3 invents compression with no pinned numbers. Option 4 confuses layout width with transfer cost. Option 5 mistakes the pool’s cache role for transfer speed — the 632 ms figure already assumes every read misses.',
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
          explain: 'The working set (79 pages) exceeds the pool (64), so each pass finds every page evicted, and all 395 requests reach the disk. Option 1 describes a pool large enough to hold the table (79 or more). Option 2 invents a two-pass cache lifetime the eviction arithmetic contradicts. Option 3 names the SAVING (395 − 79) as if it were the cost. Option 4 confuses pool capacity with miss count.',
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
          explain: 'Fixed width lets the row be rewritten in place, and normalization means the city lives in exactly one row of one page: one read plus one write. Option 2 wrongly moves the city into the fee table — that was the ledger’s disease in chapter 5. Option 3 prices a scan for a keyed update. Option 4 splits a 36-byte row that fits four times over in one page. Option 5 mistakes the write-back policy for a free update (the page must still be written).',
        },
      ],
    },
    {
      kind: 'exercises', sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the five fields of the club’s fee record, in order, and give each field’s byte width.',
              solution: [
                'Sol. Split: read the DDL of chapter 3 in fixed widths.',
                'Take the fields in storage order: slip INT, mid CHAR(4), ftitle CHAR(16), amount INT, paid_on DATE.',
                'Now, price each: 4, 4, 16, 4, 4 bytes.',
                'Hence the record totals 4 + 4 + 16 + 4 + 4 = 32 bytes. That is the width every page calculation in this lesson uses.',
              ],
              answer: 'slip 4 B, mid 4 B, ftitle 16 B, amount 4 B, paid_on 4 B — 32 B total',
            },
            {
              q: 'What are the three parts of one page? And how many usable bytes does the club’s page offer?',
              solution: [
                'Sol. Split: a page is header, body, and the leftover.',
                'Take the header: 24 bytes — page id, record count, free-space pointer, checksum.',
                'Now, the body holds the records. What remains after it is slack.',
                'So, the usable body is 4096 − 24 = 4072 bytes. Every records-per-page floor divides this number.',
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
              figures: [{ caption: 'The byte map: 4072 usable bytes split into 127 record slots of 32 bytes with an 8-byte remainder — the floor and the slack, drawn to scale.', svg: db6AS1() }],
            },
            {
              q: 'How many pages does the member table occupy? And how many bytes of that last page are actually used?',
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
              q: 'The disk reads one random page in 8 ms, and transfers sequential pages at 0.041 ms each. Compute the cost of scanning the 79 fee pages both ways, and the ratio.',
              solution: [
                'Sol. Split: sequential pays one seek; random pays it 79 times.',
                'Take the sweep: 8 + 79 × 0.041 = 8 + 3.239 = 11.24 ms.',
                'Now, the random price: 79 × 8 = 632 ms.',
                'So, the ratio is 632 / 11.24 = 56.2. The sweep wins by 56.2 times on the same bytes.',
              ],
              answer: '11.24 ms vs 632 ms — 56.2x',
            },
            {
              q: 'Derive the worst-case read count for finding a slip by binary search over the 79 sorted fee pages.',
              solution: [
                'Sol. Split: each probe halves the remaining pages.',
                'Take the halving chain: 79 → 40 → 20 → 10 → 5 → 2 → 1 — seven probes.',
                'Now, the closed form: the worst case is ceil(log2(79 + 1)) = ceil(6.32) = 7.',
                'So, a sorted lookup costs at most 7 reads against the scan’s 79. That is 79 / 7 = 11.3 times fewer.',
              ],
              answer: 'ceil(log2(80)) = 7 reads worst case — 11.3x fewer than the scan',
              figures: [{ caption: 'The binary-search ladder: each probe halves the remaining pages — 79 to 40 to 20 to 10 to 5 to 2 to 1 in seven reads.', svg: db6AS2() }],
            },
            {
              q: 'A 20-season archive carries 20,000 fee rows. How many pages does its fee table fill? And how many rows sit on the last page?',
              solution: [
                'Sol. Split: the page count is a ceiling over rows per page.',
                'Take 20000 / 127 = 157.48 pages.',
                'Now, ceil: 158 pages. The last page carries 20000 − 157 × 127 = 20000 − 19939 = 61 rows.',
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
              q: 'The pool is 64 pages, and the job makes 5 passes over the 79-page fee table. Account for all 395 reads. Then state the saving a 79-page pool buys.',
              solution: [
                'Sol. Split: with 79 pages cycling through 64 slots, nothing survives a pass.',
                'Take pass 1: 79 reads. The pool ends holding the last 64 pages seen.',
                'Now, passes 2 through 5: every page’s next visit is 79 pages away — beyond the pool — so each pass re-reads all 79.',
                'So, the total is 5 × 79 = 395 reads.',
                'Check the big pool: at 79 slots the whole table stays resident. Passes 2 to 5 are free. Total: 79 reads.',
                'Hence the pool law saves 395 − 79 = 316 reads.',
              ],
              answer: '395 reads at pool 64; 79 at pool 79+; 316 saved',
              figures: [{ caption: 'The pool ledger, pass by pass: 395 reads when 79 pages cycle through 64 slots, 79 reads when the table fits, 316 saved.', svg: db6AS3() }],
            },
            {
              q: 'Explain why a single scan shows a zero percent hit rate at any pool size. What does that mean for designing the weekly five-pass job?',
              solution: [
                'Sol. Split: a hit needs a REPEAT visit inside the pool’s lifetime.',
                'Take one pass: each of the 79 pages is touched once. No repeats — so every read misses, whatever the pool size.',
                'Now, the saving appeared only across passes (395 vs 79), which is repetition, not locality inside one scan.',
                'So, for the job the honest fix is capacity: make the pool hold the whole working set (79 pages) and the repetition is free.',
                'Hence scan hit rate 0 always; the 316-read saving is a working-set fit, not a scan property.',
              ],
              answer: '0% within a scan; savings need repetition or a pool that fits the table',
            },
            {
              q: 'Cara moves city. Walk the update on the archive, then on the old ledger, and price both in page I/Os.',
              solution: [
                'Sol. Split: the archive stores mcity once; the ledger stored it per slip.',
                'Take the archive: find the member page holding m3 (1 read), rewrite her 36-byte row in place, write the page (1 write) — 2 I/Os.',
                'Now, the ledger: Cara’s city rode on 2 of the 5 slips. Both rows must change (chapter 5’s 2-row walk), each on its page.',
                'So, the normalized design also removed the missed-row hazard. One row cannot contradict another that no longer exists.',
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
                'So, reads = k × n in the small-pool case and n in the fit case. The difference is (k − 1) × n = 4 × 79 = 316 here.',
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
                'So, the sweep wins on any disk transferring faster than about 0.52 MB/s. The club’s 100 MB/s disk beats the crossover by roughly 193 times.',
                'Hence the crossover is absurdly low. Sequential dominance is not a fast-disk luxury. It is just this: the bytes cost almost nothing compared with the arm.',
              ],
              answer: 'sweep wins while t < 624/79 ≈ 7.9 ms/page (~0.52 MB/s) — the 100 MB/s disk clears it ~193x',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Redesign the fee record as variable-width. Each field carries a 1-byte length prefix and stores only the characters it needs. Using the archive’s actual title lengths (Sahib 5, Ravan 5, Vastra 6), price the average record and its page cost against the fixed 32-byte layout. Then name what the fixed layout buys with its 8 bytes of slack.',
              solution: [
                'Sol. Split: fixed width trades bytes for computability; variable width trades computability for bytes.',
                'Take the fee record’s fields: slip 4, mid 4, amount 4, paid_on 4 are fixed by their types — only ftitle varies (5 or 6 characters plus a 1-byte length).',
                'Now, the widths: ftitle costs 6 or 7 bytes instead of 16, so a record is 22 or 23 bytes — average 22.5.',
                'So, by the widest row: floor(4072 / 23) = 177 records; by the average: floor(4072 / 22.5) = 181.',
                'Check the honest accounting: variable width must also store a slot directory (2 bytes per slot) to find rows whose offsets vary. 180 slots cost 360 bytes, cutting capacity to floor((4072 − 360) / 23) = 161.',
                'Hence the fixed 32-byte layout’s 127 rows with computed offsets is within about 21 percent of the variable layout’s 161. And it finds any row by arithmetic, not by directory walk. The slack was the cheap half of the contract.',
              ],
              answer: 'variable ≈ 161-181 rows/page after the directory tax vs 127 fixed — the fixed layout’s computed offsets are worth the slack',
            },
            {
              q: 'The federation’s shared archive holds 200,000 fee rows (20 clubs × 10 seasons). Design its storage. Give the page count with the 127-row layout, and the fraction of the archive’s pages the fee table consumes, if the other tables scale tenfold (member 4,000 rows, film 1,200 rows, hallinfo 30 rows).',
              solution: [
                'Sol. Split: price each table at the same record widths.',
                'Take the fee table: 200000 / 127 = 1574.8, so 1575 pages.',
                'Now, member: 4000 × 36 = 144,000 bytes / 4072 = 35.36, so 36 pages; film: 1200 × 36 = 43,200 / 4072 = 10.6, so 11 pages; hallinfo: 30 × 26 = 780 bytes, so 1 page.',
                'So, the archive totals 1575 + 36 + 11 + 1 = 1623 pages = 6,647,808 bytes = 6492.0 KiB — about 6.34 MiB.',
                'Check the fee share: 1575 / 1623 = 97.0 percent. At federation scale the fee table IS the archive.',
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

// ===================== SEAT B — lesson 6.2 =====================

/* ==================================================================
 * seat B — lesson 6.2 'B+ Trees: the Structure Disk Wants'
 * Database Management Systems ch.6 'Storage and Indexing'
 * (EXAM-GAP LANE RUN 51; orchestrator direct-write per the RUN
 * 33/37/40/41/42 law — five consecutive empty subagent deaths for
 * this seat across the waves, the proven fallback carries the
 * lesson whole).
 *
 * Every number below is recomputed by the seat-B engine
 * docs/research/dbms-ch06-wip/v-db6B.ts (37 checks, section G
 * enforcing the format floors) from the pinned tree census of
 * COMMON_SPEC.md: the interior byte law 8k + 4 <= 4072 giving
 * k = 508 keys and fanout 509; the archive tree (79 clustered
 * leaves, height 2, a 628 B root = 15.3% of one page); the
 * federation (200,000 slips -> 1,575 leaves, 4 level-1 nodes,
 * height 3, a 3-read lookup vs the 1,575-page scan = 525x); the
 * height-capacity ladder 64,643 / 32,903,287 / 16,747,773,083;
 * the TEACHING TREE simulation (max 4 pointers, max 3 leaf entries,
 * min 2-2, root exempt): inserts 1..10 ascending split 4 leaves and
 * 1 interior (middle key 7 MOVES up at insert 10), final shape root
 * [7], interiors [3,5] and [9], leaves [1,2][3,4][5,6][7,8][9,10];
 * slack inserts 0 and 11; the delete walk 1 (silent), 2 (leaf merge
 * [0,3,4], IL [5]), 5 (leaf borrow of 4, separator 5 -> 3), 6 (leaf
 * merge + interior merge with 7 coming DOWN + root contraction) ->
 * root [7,9], leaves [0,3,4][7,8][9,10,11]; bulk load 79 leaves at
 * 100% fill vs row-at-a-time 2/3 fill (84/page) = 120 leaves,
 * +41 pages = +51.9%; the archive lookup of slip 3761 = 2 reads,
 * 39.5x better than the 79-page scan.
 *
 * STUDY-NEVER-REPRODUCE: every paragraph, figure, quiz item and
 * exercise below is OUR OWN; the SKS 7e indexing-chapter ground is
 * absorbed, not copied (provenance: cs-db-sks7e-ch9-10,
 * cs-db-gate-s9, cs-db-ugcnet-u4).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c6B = {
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
const f6B = 'ui-sans-serif, system-ui, sans-serif'
const r6B = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* db6B SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const db6BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c6B.ink, anchor = 'middle', weight = '600',
  halo = true,
): string =>
  halo
    ? `<text stroke="${c6B.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6B(x)}" y="${r6B(y)}" font-family="${f6B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${r6B(x)}" y="${r6B(y)}" font-family="${f6B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db6BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c6B.ink, w = 2, dash = '',
): string =>
  `<line x1="${r6B(x1)}" y1="${r6B(y1)}" x2="${r6B(x2)}" y2="${r6B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db6BRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${r6B(x)}" y="${r6B(y)}" width="${r6B(w)}" height="${r6B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db6BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* a tree node box with centered key text */
const db6BNode = (x: number, y: number, w: number, h: number, keys: string[], fill: string): string[] => {
  const out: string[] = []
  out.push(db6BRect(x, y, w, h, fill, c6B.slate, 2))
  const n = Math.max(keys.length, 1)
  for (let i = 0; i < keys.length; i++) {
    const cx = x + (w / n) * (i + 0.5)
    out.push(db6BTxt(cx, y + h / 2 + 4.5, keys[i], 12.5, c6B.ink, 'middle', '700'))
  }
  return out
}

/* ================================================================== */
/* body figures                                                        */
/* ================================================================== */

/* Fig 1 — the archive tree: one 628 B root over 79 clustered leaves */
const db6BFig1 = (): string => {
  const p: string[] = []
  p.push(db6BTxt(430, 26, 'THE ARCHIVE FEE TREE: HEIGHT 2, ONE LIGHT ROOT', 14, c6B.slate, 'middle', '700'))
  p.push(...db6BNode(340, 48, 180, 40, ['slip separators 1 · · · 9999'], c6B.panel))
  p.push(db6BTxt(430, 112, 'the root page: 78 keys + 79 pointers = 628 B — 15.3% of one 4096 B page', 11.5, c6B.mid, 'middle'))
  p.push(db6BLine(360, 88, 120, 150, c6B.sep, 1.5))
  p.push(db6BLine(430, 88, 430, 150, c6B.sep, 1.5))
  p.push(db6BLine(500, 88, 740, 150, c6B.sep, 1.5))
  /* the leaf band: 7 drawn pages + dots + last (spacing widened so no label collides) */
  for (let i = 0; i < 7; i++) {
    const x = 60 + i * 80
    p.push(db6BRect(x, 150, 64, 56, i === 4 ? c6B.teal : c6B.panel, c6B.slate, 1.5))
    p.push(db6BTxt(x + 32, 172, 'pg', 10.5, c6B.ink, 'middle', '700'))
    p.push(db6BTxt(x + 32, 188, String(i * 1133 + 1), 10, c6B.mid, 'middle'))
    p.push(db6BTxt(x + 32, 200, '127 rows', 10, c6B.mid, 'middle'))
    if (i < 6) p.push(db6BLine(x + 64, 178, x + 80, 178, c6B.violet, 1.5))
  }
  p.push(db6BTxt(652, 178, '· · ·', 12, c6B.mid, 'middle', '700'))
  p.push(db6BRect(700, 150, 66, 56, c6B.panel, c6B.slate, 1.5))
  p.push(db6BTxt(733, 172, 'pg', 10.5, c6B.ink, 'middle', '700'))
  p.push(db6BTxt(733, 188, '9999', 10, c6B.mid, 'middle'))
  p.push(db6BTxt(733, 200, '17 rows', 10, c6B.mid, 'middle'))
  p.push(db6BTxt(430, 236, '79 leaves total = ceil(10000 / 127) — every leaf IS a fee data page (clustered)', 12, c6B.ink, 'middle', '700'))
  p.push(db6BTxt(430, 258, 'a lookup descends root → leaf: 2 reads, and the row is already in the leaf', 12, c6B.teal, 'middle', '700'))
  p.push(db6BTxt(430, 284, 'the leaves chain left to right in slip order — the range scan walks ONE linked list', 11.5, c6B.mid, 'middle'))
  return db6BSvg(860, 302, 'The archive B plus tree: a light root page with 78 separators pointing to 79 linked leaf pages that are themselves the data pages', p)
}

/* Fig 2 — the height-capacity ladder */
const db6BFig2 = (): string => {
  const p: string[] = []
  p.push(db6BTxt(430, 26, 'WHAT EACH EXTRA LEVEL BUYS', 14, c6B.slate, 'middle', '700'))
  const steps: Array<[string, string, number, string]> = [
    ['height 2', 'root + leaves: 509 × 127', 64643, '64,643 rows'],
    ['height 3', 'root + interiors + leaves: 509² × 127', 32903287, '32,903,287 rows'],
    ['height 4', 'one more interior tier: 509³ × 127', 16747773083, '16,747,773,083 rows'],
  ]
  for (let i = 0; i < 3; i++) {
    const [h, formula, cap, label] = steps[i]
    const w = 90 + i * 230
    const y = 70 + i * 84
    p.push(db6BRect(90, y, w, 56, i === 2 ? c6B.teal : c6B.panel, c6B.slate))
    p.push(db6BTxt(100, y + 24, h, 12.5, i === 2 ? c6B.white : c6B.ink, 'start', '700', i !== 2))
    p.push(db6BTxt(100, y + 44, label, 11.5, i === 2 ? c6B.white : c6B.slate, 'start', '700', i !== 2))
    /* formula sits under its own bar row: the height-4 formula is ~380 px wide and ran off the 860 canvas when placed right of the widest bar */
    p.push(db6BTxt(100, y + 72, formula + ' = ' + label, 11.5, c6B.mid, 'start'))
  }
  p.push(db6BTxt(430, 330, 'the federation archive (200,000 slips) lives at height 3; a billion-row archive still needs only 4', 12, c6B.ink, 'middle', '700'))
  p.push(db6BTxt(430, 352, 'every lookup costs ONE read per level: 3 reads at planetary scale', 12, c6B.teal, 'middle', '700'))
  return db6BSvg(860, 370, 'The height capacity ladder: 64,643 rows at height 2, 32.9 million at height 3, 16.7 billion at height 4', p)
}

/* Fig 3 — the insert walk, three panels */
const db6BFig3 = (): string => {
  const p: string[] = []
  p.push(db6BTxt(430, 26, 'THE INSERT WALK, THREE PANELS (max 3 leaf entries, max 4 pointers)', 14, c6B.slate, 'middle', '700'))
  /* panel 1: the split at insert 4 */
  p.push(db6BTxt(150, 54, 'insert 4 — the leaf splits', 12, c6B.ink, 'middle', '700'))
  p.push(...db6BNode(70, 66, 160, 34, ['1', '2', '3', '+4'], c6B.red))
  p.push(db6BLine(150, 104, 150, 124, c6B.sep, 1.5))
  p.push(...db6BNode(40, 124, 100, 34, ['1', '2'], c6B.panel))
  p.push(...db6BNode(160, 124, 100, 34, ['3', '4'], c6B.teal))
  p.push(...db6BNode(118, 170, 64, 30, ['3'], c6B.amber))
  p.push(db6BLine(90, 124, 135, 170, c6B.sep, 1.5))
  p.push(db6BLine(210, 124, 165, 170, c6B.sep, 1.5))
  p.push(db6BTxt(150, 216, 'COPY-UP: 3 rides to the parent;', 10.5, c6B.mid, 'middle'))
  p.push(db6BTxt(150, 230, 'the leaf keeps its copy', 10.5, c6B.mid, 'middle'))
  /* panel 2: the full parent at insert 8 */
  p.push(db6BTxt(430, 54, 'insert 8 — the parent fills', 12, c6B.ink, 'middle', '700'))
  p.push(...db6BNode(350, 66, 160, 34, ['3', '5', '7'], c6B.amber))
  const lx = [290, 385, 480]
  const lk = [['1', '2'], ['3', '4'], ['5', '6']]
  for (let i = 0; i < 3; i++) {
    p.push(db6BLine(370 + i * 40, 100, lx[i] + 33, 140, c6B.sep, 1.5))
    p.push(...db6BNode(lx[i], 140, 66, 32, lk[i], c6B.panel))
  }
  p.push(...db6BNode(566, 140, 66, 32, ['7', '8'], c6B.teal))
  p.push(db6BLine(500, 100, 599, 140, c6B.sep, 1.5))
  p.push(db6BTxt(430, 216, '4 pointers = FULL:', 10.5, c6B.mid, 'middle'))
  p.push(db6BTxt(430, 230, 'the next leaf split must rise again', 10.5, c6B.mid, 'middle'))
  /* panel 3: the interior split at insert 10 */
  p.push(db6BTxt(710, 54, 'insert 10 — the tree grows', 12, c6B.ink, 'middle', '700'))
  p.push(...db6BNode(660, 66, 100, 30, ['7'], c6B.violet))
  p.push(db6BLine(695, 96, 685, 126, c6B.sep, 1.5))
  p.push(db6BLine(725, 96, 795, 126, c6B.sep, 1.5))
  p.push(...db6BNode(640, 126, 100, 30, ['3', '5'], c6B.amber))
  p.push(...db6BNode(750, 126, 100, 30, ['9'], c6B.amber))
  p.push(db6BTxt(710, 176, 'MOVE-UP: the middle key 7 leaves the interior', 10.5, c6B.mid, 'middle'))
  p.push(db6BTxt(710, 192, 'the root is replaced — height 3', 10.5, c6B.mid, 'middle'))
  p.push(db6BTxt(430, 246, 'after inserts 1..10: root [7] · interiors [3,5] and [9] · leaves [1,2][3,4][5,6][7,8][9,10]', 12, c6B.ink, 'middle', '700'))
  p.push(db6BTxt(430, 268, '4 leaf splits + 1 interior split; the root structure moved twice (created at 4, replaced at 10)', 11.5, c6B.mid, 'middle'))
  return db6BSvg(860, 280, 'The insert walk in three panels: the leaf split with copy-up, the filling parent, and the interior split with move-up that grows the tree to height three', p)
}

/* Fig 4 — the delete walk, three panels */
const db6BFig4 = (): string => {
  const p: string[] = []
  p.push(db6BTxt(430, 26, 'THE DELETE WALK, THREE PANELS (min 2 leaf entries, min 2 pointers)', 14, c6B.slate, 'middle', '700'))
  /* panel 1: the merge at delete 2 */
  p.push(db6BTxt(150, 54, 'delete 2 — underflow, merge', 12, c6B.ink, 'middle', '700'))
  p.push(...db6BNode(40, 66, 90, 32, ['0'], c6B.red))
  p.push(...db6BNode(150, 66, 90, 32, ['3', '4'], c6B.panel))
  p.push(...db6BNode(105, 130, 70, 30, ['5'], c6B.amber))
  p.push(db6BLine(85, 66, 125, 130, c6B.sep, 1.5, '4 3'))
  p.push(db6BLine(195, 66, 155, 130, c6B.sep, 1.5))
  p.push(...db6BNode(60, 170, 150, 32, ['0', '3', '4'], c6B.teal))
  p.push(db6BTxt(150, 218, 'sibling at min-fill: MERGE —', 10.5, c6B.mid, 'middle'))
  p.push(db6BTxt(150, 232, 'the leaf chain splices, IL drops to [5]', 10.5, c6B.mid, 'middle'))
  /* panel 2: the borrow at delete 5 */
  p.push(db6BTxt(430, 54, 'delete 5 — underflow, borrow', 12, c6B.ink, 'middle', '700'))
  p.push(...db6BNode(320, 66, 100, 32, ['0', '3', '4'], c6B.panel))
  p.push(...db6BNode(440, 66, 70, 32, ['6'], c6B.red))
  p.push(...db6BNode(385, 130, 90, 30, ['4'], c6B.violet))
  p.push(db6BLine(400, 98, 420, 130, c6B.sep, 1.5))
  p.push(db6BTxt(430, 176, '4 crosses the separator; the separator becomes 3', 10.5, c6B.mid, 'middle'))
  p.push(db6BTxt(430, 218, 'a sibling HOLDING MORE THAN MIN', 10.5, c6B.mid, 'middle'))
  p.push(db6BTxt(430, 232, 'lends a key — no merge needed', 10.5, c6B.mid, 'middle'))
  /* panel 3: the contraction at delete 6 */
  p.push(db6BTxt(710, 54, 'delete 6 — the tree shrinks', 12, c6B.ink, 'middle', '700'))
  p.push(...db6BNode(660, 66, 100, 30, ['7'], c6B.red))
  p.push(...db6BNode(600, 126, 100, 30, ['0', '3', '4'], c6B.panel))
  p.push(...db6BNode(720, 126, 100, 30, ['7', '8'], c6B.panel))
  p.push(...db6BNode(660, 186, 100, 30, ['7', '9'], c6B.teal))
  p.push(db6BLine(695, 96, 650, 126, c6B.sep, 1.5, '4 3'))
  p.push(db6BLine(725, 96, 770, 126, c6B.sep, 1.5, '4 3'))
  p.push(db6BTxt(710, 232, 'leaf merge → interior merge', 10.5, c6B.mid, 'middle'))
  p.push(db6BTxt(710, 246, '(7 comes DOWN) → root contracted: height 2', 10.5, c6B.mid, 'middle'))
  p.push(db6BTxt(430, 264, 'final: root [7,9] · leaves [0,3,4][7,8][9,10,11] — the walk taught borrow-before-merge at every level', 12, c6B.ink, 'middle', '700'))
  return db6BSvg(860, 278, 'The delete walk in three panels: the leaf merge, the leaf borrow with its separator update, and the contraction that lowers the tree to height two', p)
}

/* Fig 5 — the fill-factor bars */
const db6BFig5 = (): string => {
  const p: string[] = []
  p.push(db6BTxt(430, 26, 'THE SAME 10,000 ROWS, TWO LEAF SPANS', 14, c6B.slate, 'middle', '700'))
  p.push(db6BRect(90, 56, 500, 44, c6B.teal, c6B.slate))
  p.push(db6BTxt(120, 84, 'bulk load, 100% fill: ceil(10000 / 127) = 79 leaves', 12.5, c6B.white, 'start', '700', false))
  p.push(db6BRect(90, 120, 760, 44, c6B.amber, c6B.slate))
  p.push(db6BTxt(120, 148, 'row-at-a-time at 2/3 fill: ceil(10000 / 84) = 120 leaves — +41 pages, +51.9%', 12.5, c6B.ink, 'start', '700'))
  p.push(db6BTxt(430, 196, 'the fill factor is a REAL knob: load bulk, then leave room to grow', 12.5, c6B.ink, 'middle', '700'))
  p.push(db6BTxt(430, 222, 'at 90% bulk fill: floor(127 × 0.9) = 114 rows/leaf → 88 leaves — the middle road', 11.5, c6B.mid, 'middle'))
  p.push(db6BTxt(430, 250, 'the archive lookup of slip 3761: 2 reads either way — the tax is paid on SCANS, not on lookups', 11.5, c6B.mid, 'middle'))
  return db6BSvg(860, 268, 'Fill factor bars: 79 leaves for a full bulk load against 120 leaves for row at a time inserts at two thirds fill', p)
}

/* ================================================================== */
/* solution figures                                                    */
/* ================================================================== */

const db6BS1 = (): string => {
  const p: string[] = []
  p.push(db6BTxt(300, 24, 'THE LEAF SPLIT ANATOMY: [1,2,3] + 4', 13, c6B.slate, 'middle', '700'))
  p.push(...db6BNode(80, 40, 180, 34, ['1', '2', '3', '+4'], c6B.red))
  p.push(db6BLine(170, 78, 170, 100, c6B.sep, 1.5))
  p.push(...db6BNode(60, 100, 110, 34, ['1', '2'], c6B.panel))
  p.push(...db6BNode(200, 100, 110, 34, ['3', '4'], c6B.teal))
  p.push(db6BLine(115, 134, 115, 152, c6B.violet, 1.5))
  p.push(db6BLine(255, 134, 255, 152, c6B.violet, 1.5))
  p.push(db6BTxt(185, 156, 'leaf chain intact', 10.5, c6B.violet, 'middle', '700'))
  p.push(...db6BNode(140, 170, 90, 30, ['3'], c6B.amber))
  p.push(db6BTxt(300, 186, 'the FIRST key of the right leaf COPIES up: 3', 11.5, c6B.ink, 'middle', '700'))
  p.push(db6BTxt(300, 206, '50/50: left keeps floor(4/2) = 2, right takes 2 — and the copy stays in the leaf', 11, c6B.mid, 'middle'))
  return db6BSvg(600, 224, 'The leaf split anatomy: four keys split into two leaves of two with the first right key copied up to the parent', p)
}

const db6BS2 = (): string => {
  const p: string[] = []
  p.push(db6BTxt(300, 24, 'THE INTERIOR SPLIT ANATOMY: [3,5,7,9] + 5 ptrs', 13, c6B.slate, 'middle', '700'))
  p.push(...db6BNode(90, 40, 220, 34, ['3', '5', '7', '9'], c6B.red))
  p.push(db6BTxt(200, 92, '4 keys, 5 pointers — one too many', 11, c6B.mid, 'middle'))
  p.push(db6BLine(200, 100, 200, 118, c6B.sep, 1.5))
  p.push(...db6BNode(50, 118, 110, 32, ['3', '5'], c6B.amber))
  p.push(...db6BNode(245, 118, 110, 32, ['9'], c6B.amber))
  p.push(...db6BNode(158, 166, 84, 30, ['7'], c6B.violet))
  p.push(db6BTxt(300, 214, 'the MIDDLE key 7 MOVES up — interiors hold no data copies', 11.5, c6B.ink, 'middle', '700'))
  p.push(db6BTxt(300, 234, 'left keeps pointers to [1,2][3,4][5,6]; right to [7,8][9,10]', 11, c6B.mid, 'middle'))
  return db6BSvg(600, 252, 'The interior split anatomy: the middle key moves up while the child pointers divide three and two', p)
}

const db6BS3 = (): string => {
  const p: string[] = []
  p.push(db6BTxt(300, 24, 'UNDERFLOW: BORROW BEFORE MERGE', 13, c6B.slate, 'middle', '700'))
  p.push(...db6BNode(60, 40, 480, 34, ['leaf drops below 2 entries'], c6B.red))
  p.push(db6BTxt(300, 92, 'does a sibling hold MORE than min (2)?', 11.5, c6B.ink, 'middle', '700'))
  p.push(db6BLine(220, 100, 150, 126, c6B.sep, 1.5))
  p.push(db6BLine(380, 100, 450, 126, c6B.sep, 1.5))
  p.push(...db6BNode(70, 126, 170, 32, ['YES → borrow one key'], c6B.teal))
  p.push(...db6BNode(330, 126, 210, 32, ['NO → merge with the sibling'], c6B.amber))
  p.push(db6BTxt(155, 178, 'separator updates to the moved key', 10.5, c6B.mid, 'middle'))
  p.push(db6BTxt(435, 178, 'parent loses a separator + a pointer', 10.5, c6B.mid, 'middle'))
  p.push(db6BTxt(300, 206, 'if the PARENT then underflows: repeat one level up — down to a root with 1 child', 11.5, c6B.ink, 'middle', '700'))
  p.push(db6BTxt(300, 226, 'root with 1 child = CONTRACT: the child becomes the root, height − 1', 12, c6B.teal, 'middle', '700'))
  return db6BSvg(600, 244, 'The underflow decision flow: borrow when a sibling can lend, merge when it cannot, and contract a root left with one child', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */

const lessonDb6B: Lesson = {
  id: 'db-b-plus-trees',
  number: '6.2',
  title: 'B+ Trees: the Structure Disk Wants',
  concepts: [
    'B+ tree',
    'fanout arithmetic',
    'copy-up versus move-up',
    'leaf split',
    'borrow before merge',
    'root contraction',
    'bulk loading',
    'the height bound',
  ],
  objectives: [
    'derive the fanout of a B+ tree interior page from the page size and the key and pointer widths',
    'state the height-capacity ladder and price a lookup at one read per level',
    'walk the insert sequence 1..10 on the teaching tree, naming every split and the key that copies or moves up',
    'walk the delete sequence with borrow, merge, interior merge, and root contraction',
    'price bulk loading against row-at-a-time growth through the fill factor',
    'bound the rows a height-h tree covers and explain why four reads suffice at any scale',
  ],
  prerequisites: ['db-page-discipline'],
  sources: ['cs-db-sks7e-ch9-10', 'cs-db-gate-s9', 'cs-db-ugcnet-u4'],
  blocks: [
    { kind: 'para', text: 'Lesson 6.1 left the club one promise short. You saw the sorted fee file find slip 3761 in **seven reads** — eleven times better than the scan. But seven reads is still seven arm swings. Every insert still shifts rows to protect the order. And the federation’s 1,575-page archive would need eleven probes of its own. So picture a tall building. Each floor has one job: point you to the right floor below. The ground floor holds the real rows, strung together in order. Ask for one slip, and you visit a floor or two — never the whole building. The disk wants a structure like that, one that stores the order *between* pages. It must answer a lookup in a handful of reads at any scale, and absorb inserts without ever shifting a row. That structure is the **B+ tree** — the index that works like that building, one page per floor — and this lesson builds it from the page discipline upward.' },
    { kind: 'callout', tone: 'definition', title: 'The B+ tree', text: 'A **B+ tree** is a multiway search tree in which **all data lives in the leaves** and the interior levels hold only **separators** — keys that route the search. In five-year-old words: it is that tall building. Every floor points you down to the right floor below, and the ground floor keeps all the real stuff in order, strung together. The leaves are **linked left to right in key order**, so the tree answers ordered range scans by walking one list. Every node is exactly one page from lesson 6.1: 4096 bytes, a 24-byte header, 4072 usable bytes.' },
    { kind: 'heading', text: 'Seven Reads Is Still Seven Too Many' },
    { kind: 'para', text: 'The archive’s fee table is already stored in slip order — it is lesson 6.1’s sorted file. The B+ tree’s first move is to make that order *navigable* — easy for you to travel. Above the 79 data pages, add one page that says which key range lives behind which child. That page is the **root** — the front desk of the building. A lookup starts there and descends. You compare slip 3761 against the root’s separators, follow one pointer, and land on the leaf that holds the row. Two reads: root, then leaf. And because the leaf *is* the data page (the tree is **clustered** — the archive’s 79 leaves ARE its 79 fee pages), the row is already in your hand.' },
    { kind: 'figure', caption: 'The archive’s fee tree: one light root page of separators over the 79 linked data pages. The root holds 78 keys and 79 pointers — 628 bytes, barely 15.3% of one page. A lookup is one comparison sweep and one pointer, and the row is yours.', svg: db6BFig1() },
    { kind: 'para', text: 'Notice how *light* the root is. Seventy-eight 4-byte keys and seventy-nine 4-byte pointers weigh $78 × 4 + 79 × 4 = 628$ bytes — fifteen percent of one page. Why so roomy? The page discipline’s floor law (lesson 6.1) did it: a page built for 127 rows of 32 bytes swallows tree entries whole. That slack is the tree’s fuel. The next section prices it for you.' },
    { kind: 'heading', text: 'The Fanout Arithmetic' },
    { kind: 'para', text: 'How many children can one interior page route? Picture a reception desk with doors instead of drawers: whatever slip number you ask for, it points you through one door. An interior page with $k$ separator keys needs $k + 1$ child pointers. Keys and pointers cost 4 bytes each in the archive’s layout (slip numbers and page numbers), so the byte law is $8k + 4 ≤ 4072$. Solve for $k$: $k ≤ (4072 − 4) / 8 = 508.5$, and keys are whole, so **k = 508 keys and 509 pointers**. That number — the **fanout**, how many doors one page can open for you — is the tree’s whole magic. One 8 ms page read buys 509 branches, where a binary-search page bought exactly 2.' },
    { kind: 'derivation', title: 'The fanout and the height ladder', statement: 'Each level multiplies the reach by the fanout. One root routes 509 children. Two tiers route $509 × 509$. And each leaf carries 127 data rows (the clustered leaf IS a fee page). Where do the club’s scales land? Walk the ladder with me.', steps: [
      { label: 'The byte law', explanation: 'an interior page spends $4k$ bytes on keys and $4(k + 1)$ on pointers: $8k + 4 ≤ 4072$. So $k = 508$, and the fanout is 509.' },
      { label: 'Height 2', explanation: 'root + leaves: $509 × 127 = 64{,}643$ rows — the season scale, and far beyond.' },
      { label: 'Height 3', explanation: 'one interior tier: $509^2 × 127 = 32{,}903{,}287$ rows — thirty-three million slips, still only three reads.' },
      { label: 'Height 4', explanation: '$509^3 × 127 = 16{,}747{,}773{,}083$ — about 16.7 billion rows. A billion-row archive still fits in 4 reads.' },
      { label: 'Hence', explanation: 'the ladder doubles nothing and triples nothing. It multiplies by 509 per level. That is why real indexes are 3 to 5 pages tall at any scale that fits on Earth.' },
    ], result: 'fanout $= 509$; capacities $64{,}643 / 32{,}903{,}287 / 16{,}747{,}773{,}083$ at heights $2/3/4$' },
    { kind: 'table', caption: 'The height-capacity ladder for the fee layout: how far each level reaches, and what each lookup costs you.', head: ['height', 'structure', 'rows covered', 'lookup reads'], rows: [
      ['2', 'root + leaves', '64,643', '2'],
      ['3', 'root + interiors + leaves', '32,903,287', '3'],
      ['4', 'one more interior tier', '16,747,773,083', '4'],
    ] },
    { kind: 'figure', caption: 'What each extra level buys you: the reach multiplies by 509, and the lookup price rises by exactly one read. The federation archive lives at height 3.', svg: db6BFig2() },
    { kind: 'heading', text: 'The Archive Tree, Measured' },
    { kind: 'para', text: 'Now price the club’s own archive. Its 10,000 fee rows occupy 79 clustered leaves ($\\lceil 10000 / 127 \\rceil = 79$), and one level of interiors routes up to 509 of them — so **one interior node suffices**, the root itself. The archive tree is a **height-2** tree: a two-floor building with a light top floor. Its root carries 78 separators over 79 children. The lookup price: **2 reads**, against the 79-read scan — $79 / 2 = 39.5$ times better, and the row is in your hand on the second read.' },
    {
      kind: 'example',
      title: 'Count the tree’s pages: what the fee index costs you in storage',
      steps: [
        'Sol. Split: the clustered tree ADDS no leaf pages — its leaves ARE the data pages.',
        'Take the archive: 79 leaves = the 79 fee pages of lesson 6.1. You already counted them inside the 344.0 KiB archive.',
        'Now, the interior tier: the root is ONE extra page — 4096 bytes, of which 628 are used.',
        'So, the whole order-preserving index costs the archive exactly 1 additional page: about 0.3 percent.',
        'Hence the storage argument every design review forgets to ask for: at height 2, a complete B+ tree index is one page.',
      ],
    },
    { kind: 'para', text: 'Now scale to the federation — twenty clubs’ worth of seasons, 200,000 fee rows in the shared archive. The leaf count rises to $\\lceil 200000 / 127 \\rceil = 1575$. That overflows the root’s 509 routes: level-1 grows to $\\lceil 1575 / 509 \\rceil = 4$ nodes, and the tree becomes **height 3** — a three-floor building, one floor more than the club’s. The lookup: **3 reads**. The scan it replaces: 1,575 pages, 12.6 seconds of random reads against 24 milliseconds of descent. That is a **525x** gap, and it widens with every season. This is the structure disk wants. The height grows by one only every 509-fold, and the price grows by one read.' },
    { kind: 'callout', tone: 'insight', title: 'Why the B in B+ is balanced', text: 'The tree’s levels never vary across the leaves. Every root-to-leaf path has the same length, because splits push upward uniformly. So the worst lookup and the best lookup cost you the same reads — a guarantee the sorted file could never make (a binary search’s lucky early hit and its full 7-read miss shared one file). Balance is what turns the ladder’s arithmetic into a promise you can count on.' },
    { kind: 'heading', text: 'The Teaching Tree: Inserts' },
    { kind: 'para', text: 'The archive’s real tree is too wide to draw. So the lesson builds a **teaching tree** — a toy family tree you can hold in your head, same rules, small scale. Think of a family photo grid: each name points to the names below it, and the bottom row holds every real record, strung together. The rules: an interior holds **at most 4 pointers** (3 separators), a leaf holds **at most 3 entries**, the minimums are **2 and 2** (the root is exempt — it may hold 1 separator and 2 pointers, or be a lone leaf). Insert keys 1 through 10 **in ascending order** — deliberately the worst case. Every insert lands in the rightmost leaf, and every split cascades up the right edge.' },
    { kind: 'para', text: 'Walk it with me. Inserts 1, 2, 3 fill the first leaf. Insert 4 overflows it: the leaf **splits 50/50** — left $[1, 2]$, right $[3, 4]$ — and the **first key of the right leaf, 3, COPIES up** to a new root. Why copy up? The leaf’s data must keep every key. The separator is a *copy*; the leaf keeps the original. Inserts 5 through 8 fill and split the right side the same way ($[5, 6]$ splitting at 6’s insert, $[7, 8]$ at 8’s), growing the root to $[3, 5, 7]$ — 4 pointers, **full**. Insert 9 fits $[7, 8]$ → $[7, 8, 9]$. Insert 10 forces the fourth leaf split, and the root’s insertion of separator 9 overflows *it*.' },
    { kind: 'para', text: 'The interior’s overflow obeys a different rule. Its keys $[3, 5, 7, 9]$ sit between 5 pointers, and the **middle key, 7, MOVES up** — not copies — because interiors hold no data: the separator must live in exactly one place. The root is **replaced** by a new root holding 7. The tree is now **height 3**. Final shape: root $[7]$; interior left $[3, 5]$ over leaves $[1,2], [3,4], [5,6]$; interior right $[9]$ over leaves $[7,8], [9,10]$. The tally: **4 leaf splits, 1 interior split, the root structure moved twice**.' },
    { kind: 'figure', caption: 'The insert walk in three panels: the first leaf split with its copy-up, the moment the parent fills to 4 pointers, and the interior split whose middle key moves up and replaces the root — height 3.', svg: db6BFig3() },
    { kind: 'para', text: 'Two slack inserts show the tree breathing. 0 joins the leftmost leaf ($[0, 1, 2]$). 11 joins the rightmost ($[9, 10, 11]$). **No split** — min-fill is a floor, not a target. And one warn before the exam repeats it wrong:' },
    { kind: 'callout', tone: 'warn', title: '“Order” means different things in different books', text: 'Silberschatz’s text defines a node of order n as holding up to n pointers, at least ceil(n/2). GATE papers often use order p for the maximum CHILDREN and ask for the minimum keys. THIS lesson’s convention is pinned: **max 4 pointers / max 3 leaf entries, min 2 pointers / min 2 leaf entries, root exempt**. When an exam problem states an order, translate it into pointer counts FIRST. Then run the same walks on it. The arithmetic never changes; only the vocabulary does.' },
    { kind: 'heading', text: 'The Teaching Tree: Deletes' },
    { kind: 'para', text: 'Deletion runs the film in reverse, with one rule ahead of the other: **borrow before merge** — try to lend a key from a neighbor first; only glue two pages together when nobody can lend. Delete 1 first — a *silent* delete. The leaf $[0, 1, 2]$ drops to $[0, 2]$, exactly at the minimum, so nothing propagates. Delete 2 now underflows the leaf to $[0]$. Its right sibling $[3, 4]$ sits AT the minimum and cannot lend. So the leaves **merge** — glue into one page: $[0] + [3, 4] = [0, 3, 4]$. The leaf chain splices through the absorbed page. And the interior drops a separator and a pointer — down to $[5]$ with two children, still legal.' },
    { kind: 'para', text: 'Delete 5 underflows the next leaf ($[5, 6] → [6]$). This time the LEFT sibling $[0, 3, 4]$ holds more than the minimum, so the leaf **borrows**: key 4 crosses into the underfull leaf ($[4, 6]$), and the separator between them updates to the borrowed key’s new boundary — 5 becomes 3. No merge, no height change. Delete 6 trips the cascade. Its leaf merges into the left one again. The interior underflows to a single child, and the interior MERGES with its sibling — the separator 7 **comes DOWN** into the merged interior (interiors move keys down rather than discard them). The old root is left with **one child**. That is **contraction**: the child becomes the root, and the tree is **height 2** again. Final: root $[7, 9]$, leaves $[0, 3, 4], [7, 8], [9, 10, 11]$.' },
    { kind: 'figure', caption: 'The delete walk in three panels: the merge when no sibling can lend, the borrow with its separator update, and the full cascade — leaf merge, interior merge with the separator coming down, root contraction.', svg: db6BFig4() },
    {
      kind: 'example',
      title: 'Why copy-up and move-up are different operations',
      steps: [
        'Sol. Split: leaves hold DATA; interiors hold only ROUTES.',
        'Take a leaf split: the right leaf’s first key (3) must remain IN the leaf — it is a real row’s key — so the parent receives a COPY.',
        'Now, an interior split: the middle key (7) is itself a route; routing it twice would send two pointers to the same subtree, so it MOVES.',
        'So, copy-up preserves data completeness; move-up preserves route uniqueness.',
        'Hence the exam trap: “which key rises?” — for a leaf split the answer is the right leaf’s first key AND it stays below; for an interior split the middle key rises AND disappears from below.',
      ],
    },
    { kind: 'para', text: 'The delete walk deserves its own harvest. Its rule is easy to state — and easier to get backwards:' },
    {
      kind: 'list', marker: 'roman', items: [
        '(i) a silent delete needs no reaction — the page still holds its minimum;',
        '(ii) a borrow moves one key across a sibling boundary and REWRITES one separator — no page count changes;',
        '(iii) a merge joins two pages, drops one separator and one pointer from the parent, and splices the leaf chain;',
        '(iv) an interior underflow repeats the same rules one level up, and its merge brings the parent separator DOWN (routes exist once);',
        '(v) a root reduced to one child is REPLACED by that child — the only operation that ever lowers the height.',
      ],
    },
    { kind: 'heading', text: 'Filling the Leaves' },
    { kind: 'para', text: 'The walks above split leaves at 100% fill, but that is a bulk-load story. Row-at-a-time inserts land at random positions. Every split leaves the left half and the right half around **two-thirds full on average** — like a bus that leaves with every other seat free, because passengers boarded one at a time. The archive’s 10,000 rows then spread over $\\lceil 10000 / 84 \\rceil = 120$ leaves instead of 79 — where 84 is $\\lfloor 127 × 2/3 \\rfloor$, the two-thirds capacity. That gap is the **fill tax**: +41 leaf pages, **+51.9%** more leaves to scan for a full read.' },
    { kind: 'figure', caption: 'The fill-factor bars: the same 10,000 rows over 79 leaves when bulk-loaded at 100% fill, and 120 leaves when grown row-at-a-time at two-thirds fill — a 51.9% tax on scans that lookups never notice.', svg: db6BFig5() },
    { kind: 'para', text: 'The tax is real but bounded, and the knob is real. Bulk-load the season’s 1000 slips sequentially at full fill — they arrive in ticket order, so the file is sorted for free. Then let the year’s random inserts consume the slack. At a deliberate **90% load** the leaves hold $\\lfloor 127 × 0.9 \\rfloor = 114$ rows, and the count is $\\lceil 10000 / 114 \\rceil = 88$ — the middle road between 79 and 120. Now note what the tax does NOT touch. The lookup of slip 3761 costs **2 reads** at any fill, because the height never changed. The fill factor prices scans and storage for you. It never prices lookups.' },
    { kind: 'callout', tone: 'insight', title: 'The tree inherits the page discipline', text: 'Every law of lesson 6.1 reappears one level up. The floor law became the fanout law ($8k + 4 ≤ 4072$). The ceiling law became the leaf census ($\\lceil 10000 / 127 \\rceil = 79$). The arm law became the height promise: one read per level — 2 here, 3 at federation scale, 4 at planetary scale. The pool law governs the tree’s hot nodes: the root and the level-1 interiors — 5 pages total in the federation — stay resident forever, so every lookup after the first pays only the leaf read. Nothing new was bought. The same 4096 bytes were simply arranged between the rows.' },
    {
      kind: 'example',
      title: 'Route slip 3761 through the archive tree, comparison by comparison',
      steps: [
        'Sol. Split: the root’s 78 separators cut the 79 leaves into 79 key ranges.',
        'Take the first comparison sweep: 3761 falls into the range whose leaf holds slips 3691 through 3817 — one pointer chosen out of 79.',
        'Now, the second read: that leaf holds 127 rows from slip 3691. An in-page scan of 127 fixed-width rows is a CPU walk of microseconds.',
        'So, the lookup paid 2 reads — and the first of them is usually 0, because the root never leaves the buffer pool.',
        'Hence the pool and the tree compound: with the root resident, the steady-state lookup is ONE arm swing — the index and the pool are one design, not two.',
      ],
    },
    { kind: 'heading', text: 'The Exam Corner' },
    { kind: 'para', text: 'So the B+ tree reduces to five exam-grade facts. Each one you can walk on the teaching tree and price on the archive:' },
    {
      kind: 'list', marker: 'roman', items: [
        '(i) the fanout law — interior capacity $8k + 4 ≤ U$ gives $k = 508$, fanout 509 for 4-byte keys and pointers;',
        '(ii) the ladder — reach $509^{h-1} × 127$ at height $h$: 64,643 / 32,903,287 / 16,747,773,083 at $h = 2/3/4$;',
        '(iii) the split rules — leaf splits copy the first right key up; interior splits move the middle key up; the root’s split grows the height by one;',
        '(iv) the delete rules — borrow from a sibling above minimum, else merge; separator updates on both; an interior merge brings its separator DOWN; a root with one child contracts;',
        '(v) the fill economics — bulk 79 leaves, two-thirds growth 120, deliberate 90% load 88; the fill taxes scans and storage, never the lookup.',
      ],
    },
    { kind: 'callout', tone: 'exam', title: 'Where the exams land', text: 'GATE CSE asks this lesson four ways: compute the order/fanout from node and entry sizes; count the maximum keys at a stated height; trace a split sequence and name the key that rises; and decide borrow-versus-merge in a deletion snapshot. UGC-NET and university internals papers repeat the same four with different numbers. So drill the teaching tree’s walks — 1..10 up, the four deletes down — until they are muscle memory. Every variant needs them, and the archive’s 509-fanout arithmetic is the same moves at scale.' },
    { kind: 'para', text: 'One last tie to the data itself, because the tree is the club’s, not a textbook’s. The fee table’s key is the slip number. And the tree’s order is the door desk’s working order: slips arrive in ticket order, the door desk reads them back in date order, and both are the same order. That is WHY the slip key was the natural clustered choice, and why the season’s bulk load runs at full fill. A different club, whose counter asks for member lookups all day, would index mid instead — and eat the duplicate-key question that lesson 6.3’s hash census resolves another way. The structure is general. The choice of key is the club’s. And choosing it well is the design act the next lesson completes with the ordered-versus-hashed verdict.' },
    { kind: 'para', text: 'It is worth closing the insert story with the arithmetic of *when* the height actually grows, because the teaching tree makes it measurable. The root was created at insert 4 (the first leaf split needed a parent) and REPLACED at insert 10 (the first interior split needed a grandparent). Two structural events in ten inserts. Both on the right edge. Both costing O(height) work: rewrite one leaf, copy one separator up, and at most rewrite the path’s interiors. Every other insert wrote exactly one leaf page in place. That is the write-side bargain the tree signs: most writes touch one page; a rare few touch the path; and the structure comes out balanced anyway, with no global reorganization ever scheduled. The sorted file, by contrast, shifted rows on EVERY insert. The tree traded a constant tax for a rare, local, self-balancing event — and the club’s 200-writes-per-second counter in lesson 6.3 will inherit exactly that bargain.' },
    {
      kind: 'example',
      title: 'Price the federation’s index pages end to end',
      steps: [
        'Sol. Split: the federation’s tree has 1 root, 4 level-1 interiors, and 1,575 clustered leaves.',
        'Take the interior cost: 5 pages of 4096 bytes = 20,480 bytes — one-fiftieth of a single fee page count.',
        'Now, the leaves: they ARE the 1,575 fee pages the archive already owns — the tree adds only the 5.',
        'So, the index overhead is 5 / 1580 = 0.32 percent of the federation’s storage.',
        'Hence the recurring exam justification: order-preserving search at a 525x lookup gain costs a third of one percent in pages.',
      ],
    },
    { kind: 'para', text: 'A closing word on names, because the exams test vocabulary as hard as arithmetic. The tree in this lesson is the **B+ tree** — plus, because the data lives down in the leaves and every interior is pure routing. Its ancestor, the plain **B-tree** — the older cousin — kept data in every node, and it survives in some textbooks and some exam keys. When a GATE question says simply “B-tree,” read the choices before committing. If the options talk about data-in-leaves and linked ranges, it means the structure this lesson built. The club’s archive keeps the plus. Its door desk reads ranges as often as keys, and the linked leaf chain is the whole reason lesson 6.3’s range census will have a structure to measure.' },
    { kind: 'para', text: 'One more look at the height promise, because it is the fact examiners probe hardest. The archive’s tree is height 2 because 79 leaves fit under one root. The federation’s is height 3 because 1,575 leaves need 4 interior nodes. And the ladder’s next rung — height 4 — would not be needed until the archive held more than 32.9 million rows. Between any two rungs the height NEVER changes: growth only fills the existing pages closer to their 509-way capacity. That is the quiet miracle of the fanout. The tree’s price is paid in pages and milliseconds, but its shape is paid in powers of 509 — and powers of 509 outrun any season the club will ever schedule.' },
    { kind: 'para', text: 'And the deletes deserve a final honesty note: a B+ tree never gets sparse enough to waste its height. The minimum-fill law (2 of 3 leaf entries, 2 of 4 pointers) means every page holds at least half its capacity at all times — the merge rule guarantees it. So the leaf span never balloons the way a binary-search structure’s would under deletion. The tree keeps its shape through growth AND shrinkage. That is precisely what the sorted file could never promise you.' },
    { kind: 'formula', name: 'Interior fanout', latex: 'U \\ge w_k \\cdot k + w_p \\cdot (k + 1) \\;\\Rightarrow\\; k = \\left\\lfloor \\frac{U - w_p}{w_k + w_p} \\right\\rfloor', note: 'usable bytes U, key width 4, pointer width 4 → k = 508, fanout 509' },
    { kind: 'formula', name: 'Height-h reach', latex: 'R_h = d^{\\,h-1} \\cdot L', note: 'fanout d = 509, leaf rows L = 127 → 64,643 at h = 2; 16.7 billion at h = 4' },
    { kind: 'formula', name: 'Leaf census', latex: '\\left\\lceil \\frac{N}{L} \\right\\rceil', note: 'N rows over L rows/leaf — 79 archive leaves, 1575 federation leaves' },
    { kind: 'formula', name: 'The fill tax', latex: '\\left\\lceil \\frac{N}{\\alpha L} \\right\\rceil - \\left\\lceil \\frac{N}{L} \\right\\rceil', note: 'fill fraction α: 2/3 growth → 120 vs 79 (+51.9%); α = 0.9 bulk → 88' },
    {
      kind: 'terms', items: [
        { term: 'B+ tree', def: 'a balanced multiway search tree: all data lives in linked leaves, the interiors hold only separators, and every node is one page — a building whose floors point down and whose ground floor holds everything in order.' },
        { term: 'fanout', def: 'the number of children one interior page routes: 509 here, from the byte law 8k + 4 ≤ 4072 — one page read opens 509 doors.' },
        { term: 'clustered leaf', def: 'a leaf that IS a data page — the archive’s 79 leaves are its 79 fee pages, so the row arrives with the leaf.' },
        { term: 'copy-up', def: 'the leaf-split rule: the right leaf’s first key rises to the parent as a COPY while the leaf keeps the original — the data never leaves the leaf.' },
        { term: 'move-up', def: 'the interior-split rule: the middle separator rises to the parent and LEAVES the interior — routes exist once.' },
        { term: 'borrow before merge', def: 'the underflow order: take a key from a sibling holding more than the minimum; merge only when no sibling can lend you one.' },
        { term: 'root contraction', def: 'a root reduced to one child is replaced by that child — the tree’s height drops by one (delete 6’s cascade).' },
        { term: 'fill factor', def: 'the fraction of leaf capacity in use: 100% bulk load = 79 leaves, two-thirds growth = 120, a deliberate 90% load = 88.' },
      ],
    },
    {
      kind: 'quiz', items: [
        {
          q: 'Why does an interior split MOVE its middle key up while a leaf split COPIES the right leaf’s first key up?',
          options: [
            'Because interiors hold only routing separators — a key routed twice would point two doors at the same subtree — while a leaf’s first key is real data that must stay below',
            'Because the middle key is always the largest, and largest keys belong at the top',
            'Because leaf splits preserve sorted order while interior splits do not need to',
            'Because the parent has room for exactly one extra entry in either case',
            'Because copying is cheaper than moving for 4-byte keys',
          ],
          answer: 0,
          explain: 'The distinction is semantic, not mechanical. Interiors route, so the separator must exist exactly once. Leaves store, so the data key must remain in the leaf with a copy rising. Option 2 invents a size rule (7 is neither largest nor smallest of [3,5,7,9]). Option 3 confuses order preservation with routing. Option 4 describes capacity, not semantics. Option 5 prices the wrong thing — both operations are one key of work.',
        },
        {
          q: 'On the club’s fee layout, how many keys fit in one interior page — and what is the fanout?',
          options: [
            '509 keys, fanout 510',
            '508 keys and fanout 509, from 8k + 4 ≤ 4072 — k keys plus k + 1 pointers at 4 bytes each',
            '254 keys and fanout 255, from (4072 − 8) / 16',
            '127 keys, matching the leaf’s row count',
            '1024 keys, since separators are half-size entries',
          ],
          answer: 1,
          explain: 'k keys at 4 bytes plus k + 1 pointers at 4 bytes weigh 8k + 4. That must stay under 4072: k = 508, and the fanout is k + 1 = 509. Option 1 forgets that pointers outnumber keys by one. Option 2’s numbers belong to the 8-byte-key layout (exercise 6). Option 3 wrongly ties the interior capacity to the leaf’s 127 rows. Option 4 invents half-size entries the byte law never granted.',
        },
        {
          q: 'The federation archive holds 200,000 fee rows. How tall is its fee tree, and what does one lookup cost?',
          options: [
            'Height 2, 2 reads — 200,000 rows still fit under one root',
            'Height 4, 4 reads — the archive has passed the height-3 capacity',
            'Height 3, 2 reads — the root caches the interior level',
            'Height 3, 3 reads — 1,575 leaves force 4 level-1 nodes above them',
            'Height 2, 3 reads — the leaf scan adds one read',
          ],
          answer: 3,
          explain: '200,000 rows fill 1,575 leaves, which exceed the root’s 509 routes. So one interior tier of 4 nodes sits between root and leaves: height 3, and every lookup is one read per level = 3. Option 1 ignores the 509-route ceiling (64,643 rows at height 2). Option 3 misreads the ladder (height 3 covers 32.9 million). Option 4 confuses the buffer pool’s caching with the tree’s height. Option 5 counts a scan step that the descent replaces.',
        },
        {
          q: 'On the teaching tree (max 3 leaf entries, min 2), the leaves hold [0,3,4] and [7,8] after the earlier merges. Delete 5 from the left leaf. What happens?',
          options: [
            'A borrow: key 4 crosses from the LEFT sibling [0,3,4] and the separator becomes 3',
            'A merge: the right sibling [7,8] absorbs the remaining keys',
            'A silent delete: [0,3,4] still holds 2 entries after removing 5 — wait, it holds [0,3,4], and 5 is not in it',
            'A root contraction, because the interior falls to one child',
            'A leaf split to redistribute the keys evenly',
          ],
          answer: 0,
          explain: 'The walk: delete 5 underflows the leaf [4,6] to [4]. The left sibling [0,3,4] holds 3 keys — more than the minimum 2 — so key 4 is borrowed across, leaving [0,3] and [4,6] with the separator updated to 3. Option 1’s merge fires only when NO sibling can lend. Option 2 misstates the tree state (5 lives in [4,6] after the earlier steps). Option 4 belongs to delete 6’s cascade one level up. Option 5 is an insert operation, not a delete response.',
        },
        {
          q: 'Bulk loading the 10,000-row archive yields 79 leaves. Growing it row-at-a-time at two-thirds fill yields how many, and what does that tax?',
          options: [
            '84 leaves — the tax is paid on every lookup, which drops to 1 read',
            '127 leaves — the tax cancels out at exactly one page per season',
            '79 leaves — random inserts self-balance to full pages',
            '160 leaves — the tax doubles the tree’s height',
            '120 leaves — the tax is +41 pages (+51.9%) paid on scans and storage, never on the 2-read lookup',
          ],
          answer: 4,
          explain: 'Two-thirds fill means floor(127 × 2/3) = 84 rows per leaf, so ceil(10000/84) = 120 leaves — +41 pages over the bulk load’s 79, a 51.9% leaf-span tax. Option 1 confuses the per-page capacity 84 with the leaf count and invents a lookup change the height never sees. Option 3 misreads 127 as a leaf count (it is rows per leaf). Option 4 contradicts the split arithmetic. Option 5 confuses leaf span with height — the tree stays height 2.',
        },
      ],
    },
    {
      kind: 'exercises', sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the three structural facts that define a B+ tree (where the data lives, what the interiors hold, how the leaves connect).',
              solution: [
                'Sol. Split: a B+ tree is defined by where each kind of page keeps what.',
                'Take the leaves: ALL data rows live there, ordered by the search key.',
                'Now, the interiors: only separators and child pointers — no data.',
                'So, the leaves link left to right in key order, making every range scan a single list walk for you.',
                'Hence the definition: data in linked leaves, routes in the interior, one page per node.',
              ],
              answer: 'data in linked, ordered leaves; interiors hold only separators and pointers; one node = one page',
            },
            {
              q: 'What is the fanout of the archive’s tree, and how many children does the root actually use?',
              solution: [
                'Sol. Split: capacity first, then occupancy.',
                'Take the byte law: 8k + 4 ≤ 4072 gives k = 508 keys, so the fanout is 509 pointers.',
                'Now, the archive’s root: it routes exactly 79 leaves — 78 separators.',
                'So, the root uses 79 of its 509 possible children: 15.5 percent of capacity, 628 of 4072 bytes.',
              ],
              answer: 'fanout 509; the root uses 79 children (628 B, 15.3% of the page)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A smaller machine has 1024-byte pages with the same 24-byte header. How many keys fit in one interior page of its tree?',
              solution: [
                'Sol. Split: same byte law, smaller usable count.',
                'Take the usable bytes: 1024 − 24 = 1000.',
                'Now, the law: 8k + 4 ≤ 1000, so k ≤ 996 / 8 = 124.5 — k = 124 keys.',
                'So, the fanout is 125: even a 1 KiB page routes 125 ways. That is why toy-scale trees still beat binary search by 60x per read.',
              ],
              answer: 'k = 124 keys, fanout 125',
            },
            {
              q: 'Count the levels of the archive tree (10,000 rows, 79 leaves, fanout 509) and state its lookup price.',
              solution: [
                'Sol. Split: leaves first, then how many routes they need.',
                'Take the leaf count: ceil(10000 / 127) = 79 pages.',
                'Now, the routing: ceil(79 / 509) = 1 — one interior node suffices.',
                'So, the tree is root + leaves: height 2. A lookup costs 2 reads, with the row already in the leaf (clustered).',
              ],
              answer: 'height 2 (root + 79 leaves); 2 reads per lookup',
              figures: [{ caption: 'The archive tree drawn: one 628-byte root routing 79 leaf pages — the two reads you pay every lookup.', svg: db6BFig1() }],
            },
            {
              q: 'After the inserts 1..8 on the teaching tree, what does the tree look like?',
              solution: [
                'Sol. Split: walk the splits — at 4, at 6, and at 8.',
                'Take insert 4: the leaf [1,2,3] splits into [1,2] and [3,4]; 3 copies up; the root is born at [3].',
                'Now, inserts 5 and 6: [3,4] fills and splits into [3,4] and [5,6]; 5 copies up — root [3,5].',
                'So, inserts 7 and 8: [5,6] fills and splits into [5,6] and [7,8]; 7 copies up — root [3,5,7], 4 pointers, FULL.',
                'Hence after insert 8: root [3,5,7] over leaves [1,2][3,4][5,6][7,8], height 2 — and insert 9 is the calm before the storm.',
              ],
              answer: 'root [3,5,7] (full), leaves [1,2][3,4][5,6][7,8], height 2',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'How many rows can a height-3 fee tree cover, and how does that compare with the federation’s 200,000?',
              solution: [
                'Sol. Split: the reach is the fanout product times the leaf capacity.',
                'Take height 3: 509 × 509 × 127 = 32,903,287 rows.',
                'Now, the federation: 200,000 rows — 0.6 percent of the height-3 ceiling.',
                'So, the federation sits comfortably at height 3 with 1,575 leaves under 4 interior nodes.',
                'Hence three reads price lookups from the club’s season all the way to a thirty-three-million-row shared archive.',
              ],
              answer: '32,903,287 rows at height 3 — the federation uses 0.6% of it',
            },
            {
              q: 'Compute the federation’s leaf count and its lookup-to-scan ratio.',
              solution: [
                'Sol. Split: leaves are a ceiling; the scan is the leaf span.',
                'Take the leaves: ceil(200000 / 127) = 1575 pages.',
                'Now, the lookup: 3 reads (root, one of the 4 level-1 nodes, the leaf).',
                'So, the ratio is 1575 / 3 = 525. The descent replaces a 12.6-second random-read scan with 24 milliseconds.',
              ],
              answer: '1,575 leaves; 3 reads vs the scan = 525x',
              figures: [{ caption: 'The height ladder the federation climbs: reach per level against the one-read-per-level price you pay.', svg: db6BFig2() }],
            },
            {
              q: 'The archive’s root holds 78 keys and 79 pointers. What fraction of one page does it fill, and why is a light root harmless?',
              solution: [
                'Sol. Split: weigh the root, then argue occupancy.',
                'Take the weight: 78 × 4 + 79 × 4 = 312 + 316 = 628 bytes.',
                'Now, the fraction: 628 / 4096 = 15.3 percent of the page.',
                'So, a light root is harmless. It routes every lookup through ONE comparison sweep, and the 87 percent slack is the room the tree grows into before height 3 is ever needed (509 leaves’ worth).',
              ],
              answer: '628 B = 15.3% of one page; the slack is growth room, not waste',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Walk inserts 1 through 10 and name every split event in order, with the key that rises at each.',
              solution: [
                'Sol. Split: ascending inserts cascade down the right edge.',
                'Take insert 4: leaf [1,2,3] overflows — split into [1,2][3,4], key 3 COPIES up, root created.',
                'Now, inserts 6 and 8: leaf splits at [3,4]+5 → [3,4][5,6] (5 copies) and [5,6]+7 → [5,6][7,8] (7 copies); the root grows [3,5] then [3,5,7].',
                'So, insert 10: leaf [7,8,9] splits into [7,8][9,10], key 9 copies up — the root [3,5,7,9] overflows and the MIDDLE key 7 MOVES up; the root is replaced, height 3.',
                'Hence the tally: 4 leaf splits, 1 interior split, 2 root events — final shape root [7], interiors [3,5] and [9].',
              ],
              answer: 'splits at 4, 6, 8, 10 (leaf) and 10 (interior, 7 moves up); final root [7], interiors [3,5]/[9]',
              figures: [{ caption: 'The three panels of the insert walk: copy-up, the filling parent, and the move-up that grows the height.', svg: db6BFig3() }],
            },
            {
              q: 'Why is inserting keys in ascending order the WORST case for a B+ tree — and what is the worst case’s actual shape here?',
              solution: [
                'Sol. Split: ascending inserts always land in the rightmost leaf.',
                'Take the landing rule: every new key compares greater than every separator, so it descends the right spine.',
                'Now, the cost: the rightmost leaf splits at every third insert, and each overflow cascades up the right edge — the root fills at insert 8 and splits at 10.',
                'So, the tree grows at its right edge: 4 leaf splits + 1 interior split in ten inserts — the densest split schedule possible.',
                'Hence ascending order is the worst case for SPLITS (though each split is cheap); random inserts spread the damage, which is why the fill tax, not the split count, is the random-order price.',
              ],
              answer: 'the rightmost leaf splits at every 3rd insert and the cascade runs up the right edge — 4 leaf + 1 interior splits in 10 inserts',
            },
            {
              q: 'Walk deletes 1, 2, 5 and 6 in order on the post-insert tree (with 0 and 11 seated), naming the response at each step.',
              solution: [
                'Sol. Split: borrow before merge; contract a one-child root.',
                'Take delete 1: [0,1,2] → [0,2], exactly at the minimum — SILENT, nothing propagates.',
                'Now, delete 2: [0,2] → [0] underflows; the sibling [3,4] is AT minimum — MERGE into [0,3,4]; the interior drops to [5] with 2 children.',
                'So, delete 5: [5,6] → [6] underflows; the LEFT sibling [0,3,4] holds 3 — BORROW 4, separator 5 → 3.',
                'Hence delete 6: [4,6] → [4] underflows; both siblings at minimum — MERGE, the interior underflows, the interiors MERGE with separator 7 coming DOWN, the root holds one child — CONTRACT: height 2, root [7,9].',
              ],
              answer: '1 silent; 2 merge; 5 borrow (sep 5→3); 6 merge + interior merge (7 down) + contraction',
              figures: [{ caption: 'The delete walk’s three panels: the merge, the borrow with its separator update, and the contraction.', svg: db6BFig4() }],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Derive the maximum rows a height-h fee tree covers, and state h for a 1-billion-row archive.',
              solution: [
                'Sol. Split: the reach is the fanout product over the leaf capacity.',
                'Take the product: at height h the tree spans at most 509 to the (h−1) leaves, each holding 127 rows.',
                'Now, evaluate: h = 2 gives 64,643; h = 3 gives 32,903,287; h = 4 gives 16,747,773,083.',
                'So, one billion rows falls between the height-3 and height-4 ceilings — the archive needs height 4.',
                'Hence the punchline: any archive that fits on Earth is 4 reads from any row.',
              ],
              answer: 'reach = 509^(h−1) × 127; a 1-billion-row archive needs height 4',
            },
            {
              q: 'A rival design splits leaves 50/30 instead of 50/50 (the right leaf keeps the smaller half). What does that do to the two-thirds fill average, and why did the lesson keep 50/50?',
              solution: [
                'Sol. Split: the fill average follows the SMALLER half of every split.',
                'Take 50/30: the left leaf keeps 50 percent, the right 30 — the freshly created page starts at 30 percent and the pair averages 40, below the 2/3 convention.',
                'Now, 50/50: both halves start at 50 percent, and random growth lifts the long-run average toward ln 2 ≈ 0.69 — the 2/3 the census used.',
                'So, the skewed split would push the leaf count higher (worse fill tax) while gaining nothing in split frequency.',
                'Hence 50/50: the symmetry maximizes the minimum fill of the two new pages, which is what the average and the exam both price.',
              ],
              answer: '50/30 starts pages at 40% average fill — worse than 2/3; 50/50 maximizes the minimum fill of the pair',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Re-derive the fanout when keys and pointers are BOTH 8 bytes (a wide-key archive: (mid, slip) composites). How many composite entries fit in one club page?',
              solution: [
                'Sol. Split: the byte law generalizes to any widths.',
                'Take the law: w_k · k + w_p · (k + 1) ≤ U with w_k = w_p = 8, U = 4072.',
                'Now, solve: 8k + 8k + 8 ≤ 4072, so 16k ≤ 4064, k ≤ 254 — k = 254 keys, fanout 255.',
                'So, doubling the entry widths HALVES the fanout (509 → 255) — and the height ladder barely moves: 255² × 127 = 8,257,875 rows still fit height 3.',
                'Hence the design lesson: wide keys tax the fanout linearly but the height logarithmically — the tree absorbs key width gracefully.',
              ],
              answer: 'k = 254, fanout 255; height-3 reach 8,257,875 — key width halves the fanout, not the height',
            },
            {
              q: 'Design the insert sequence that forces the TEACHING tree to height 4 (two interior splits). Verify your sequence’s split count, then price the same tree with a 90% bulk load.',
              solution: [
                'Sol. Split: to split an interior twice, two interiors must overflow — the root must fill, split, and BOTH children fill.',
                'Take the shape after inserts 1..10: root [7], interiors [3,5] and [9] — each holds 2 separators with 3 and 2 children.',
                'Now, feed the LEFT interior: inserts 12, 13 fill its leaf [5,6] → [5,6,12]? No — keys must arrive to split [3,4] and [5,6] alternately: insert 5.5-style keys are illegal, so use integers: 12 lands in [9,10,11] → splits [9,10][11,12] (root gains 11: [7,11]); 13, 14 fill [11,12] → split → root [7,11,13]; 15, 16 → split → root [7,11,13,15] FULL at 4 pointers.',
                'So, one more right-edge cascade: 17 splits [9,10,11]-side, the root overflows, its middle key 11 MOVES up — height 4, the second interior split.',
                'Check the price side: at 90% bulk fill the archive’s leaves hold floor(127 × 0.9) = 114 rows, ceil(10000 / 114) = 88 leaves — the same height-2 tree on 88 pages instead of 79 or 120.',
                'Hence the design trade: height 4 costs one more read per lookup at ~33 million rows; the fill factor costs pages, not reads.',
              ],
              answer: 'the root fills to [7,11,13,15] then splits — height 4; 90% load prices the archive at 88 leaves',
              figures: [{ caption: 'The underflow decision flow the deletion exercises rely on: borrow when a sibling can lend, merge when it cannot, contract a one-child root.', svg: db6BS3() }],
            },
          ],
        },
      ],
    },
  ],
}

export { lessonDb6B }

// ===================== SEAT C — lesson 6.3 =====================

/* ==================================================================
 * seat C — lesson 6.3 'Ordered versus Hashed Indexing'
 * Database Management Systems ch.6 'Storage and Indexing'
 * (EXAM-GAP LANE RUN 51; orchestrator direct-write per the RUN
 * 33/37/40/41/42 law — the gateway wall ate every subagent launch
 * this fire, the proven fallback carries the lesson whole).
 *
 * Every number below is recomputed by the seat-C engine
 * docs/research/dbms-ch06-wip/v-db6C.ts (38 checks + the section-G
 * format floors) from the pinned census of COMMON_SPEC.md: the
 * secondary entry 12 B -> floor(4072/12) = 339 entries/page; static
 * hashing at 64 buckets -> 156.25 entries/bucket, zero overflow,
 * equality = 1 read, versus 16 buckets -> 625/bucket -> 2 pages
 * per bucket (the overflow tax); the EXTENDIBLE WALK (cap 3, keys
 * 1..16): the directory doubled at insert 7 (g 1->2) and at 13
 * (g 2->3), final g = 3 with 8 slots and 8 distinct buckets
 * [8,16][1,9][2,10][3,11][4,12][5,13][6,14][7,15], all clean 2/2
 * splits; the RANGE CENSUS: amounts uniform over the 27 multiples
 * of 10 in [0,260] (370 each, +10 extras on 0 = 380), the audit
 * [40,120] = 9 x 370 = 3330 slips; the unclustered tree on amount:
 * 30 leaves, 10 range leaves, 12 index reads + 3330 random fetches
 * = 26,640 ms = 2370x worse than the 11.24 ms scan; the clustered
 * tree: 27 range leaves, 29 reads, 9.11 ms = 1.23x better; hash on
 * amount: all 64 buckets = 512 ms; the LSM echo: merge 4+4 worst
 * comparisons 7, the counter 200/s vs 5/s = 40:1, 3 descents, an
 * 8-hour day = 5,760,000 inserts.
 *
 * STUDY-NEVER-REPRODUCE: every paragraph, figure, quiz item and
 * exercise below is OUR OWN; the SKS 7e hashing-chapter ground is
 * absorbed, not copied (provenance: cs-db-sks7e-ch9-10,
 * cs-db-gate-s9, cs-db-ugcnet-u4).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c6C = {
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
const f6C = 'ui-sans-serif, system-ui, sans-serif'
const r6C = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* db6C SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const db6CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c6C.ink, anchor = 'middle', weight = '600',
  halo = true,
): string =>
  halo
    ? `<text stroke="${c6C.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6C(x)}" y="${r6C(y)}" font-family="${f6C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${r6C(x)}" y="${r6C(y)}" font-family="${f6C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db6CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c6C.ink, w = 2, dash = '',
): string =>
  `<line x1="${r6C(x1)}" y1="${r6C(y1)}" x2="${r6C(x2)}" y2="${r6C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db6CRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${r6C(x)}" y="${r6C(y)}" width="${r6C(w)}" height="${r6C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db6CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* body figures                                                        */
/* ================================================================== */

/* Fig 1 — the door desk's two questions drawn on the archive */
const db6CFig1 = (): string => {
  const p: string[] = []
  p.push(db6CTxt(430, 26, 'THE DOOR DESK ASKS TWO KINDS OF QUESTION', 14, c6C.slate, 'middle', '700'))
  p.push(db6CRect(70, 50, 340, 200, c6C.panel, c6C.slate))
  p.push(db6CTxt(240, 76, 'EQUALITY (asked all day)', 12.5, c6C.ink, 'middle', '700'))
  p.push(db6CTxt(240, 100, '“the slips of member m3”', 13, c6C.teal, 'middle', '700'))
  p.push(db6CTxt(240, 124, 'one key → one bucket → one read', 11.5, c6C.mid, 'middle'))
  p.push(db6CTxt(240, 152, 'the tree answers in 2-3 reads', 11.5, c6C.mid, 'middle'))
  p.push(db6CTxt(240, 180, 'the hash answers in 1', 12.5, c6C.teal, 'middle', '700'))
  p.push(db6CTxt(240, 206, 'no order wanted — the counter just prints', 11, c6C.mid, 'middle'))
  p.push(db6CRect(450, 50, 340, 200, c6C.panel, c6C.slate))
  p.push(db6CTxt(620, 76, 'RANGE (asked once a season)', 12.5, c6C.ink, 'middle', '700'))
  p.push(db6CTxt(620, 100, '“audit the fees 40 to 120 rupees”', 13, c6C.violet, 'middle', '700'))
  p.push(db6CTxt(620, 124, '3,330 slips → order wanted', 11.5, c6C.mid, 'middle'))
  p.push(db6CTxt(620, 152, 'the clustered tree answers in 29 reads', 12.5, c6C.teal, 'middle', '700'))
  p.push(db6CTxt(620, 180, 'the hash must read ALL 64 buckets', 12.5, c6C.red, 'middle', '700'))
  p.push(db6CTxt(620, 206, 'then sorts what it found — order paid twice', 11, c6C.mid, 'middle'))
  p.push(db6CTxt(430, 286, 'the two families want different structures — the lesson prices both and hands down a verdict', 12.5, c6C.ink, 'middle', '700'))
  p.push(db6CTxt(430, 310, 'the archive: 10,000 fee slips, 400 members, amounts 0 to 260 in multiples of 10', 11.5, c6C.mid, 'middle'))
  return db6CSvg(860, 330, 'The two question families drawn side by side: equality lookups that a hash answers in one read, and the range audit that only the ordered tree serves well', p)
}

/* Fig 2 — static hashing: 64 buckets vs 16 buckets with overflow */
const db6CFig2 = (): string => {
  const p: string[] = []
  p.push(db6CTxt(430, 26, 'STATIC HASHING: THE BUCKET COUNT IS THE DESIGN', 14, c6C.slate, 'middle', '700'))
  /* left: 64 buckets, 1 page each */
  p.push(db6CTxt(230, 54, '64 buckets — chosen well', 12.5, c6C.ink, 'middle', '700'))
  for (let i = 0; i < 8; i++) {
    const x = 80 + i * 38
    p.push(db6CRect(x, 66, 32, 26, i % 2 === 0 ? c6C.teal : c6C.panel, c6C.slate, 1.5))
  }
  p.push(db6CTxt(230, 112, '10,000 / 64 = 156.25 entries per bucket', 11.5, c6C.ink, 'middle', '600'))
  p.push(db6CTxt(230, 130, 'each ≤ 339 → ONE page per bucket, 0 overflow', 11.5, c6C.teal, 'middle', '700'))
  p.push(db6CTxt(230, 148, 'equality lookup = 1 read', 12.5, c6C.teal, 'middle', '700'))
  /* right: 16 buckets with overflow chains */
  p.push(db6CTxt(620, 54, '16 buckets — chosen poorly', 12.5, c6C.ink, 'middle', '700'))
  for (let i = 0; i < 4; i++) {
    const x = 490 + i * 70
    p.push(db6CRect(x, 66, 56, 26, c6C.amber, c6C.slate, 1.5))
    p.push(db6CLine(x + 56, 79, x + 62, 100, c6C.red, 1.5))
    p.push(db6CRect(x + 62, 100, 40, 20, c6C.red, c6C.slate, 1.2))
  }
  p.push(db6CTxt(620, 148, '10,000 / 16 = 625 per bucket → 625 / 339 = 1.84', 11.5, c6C.ink, 'middle', '600'))
  p.push(db6CTxt(620, 166, 'every bucket spills to a 2nd page (32 total)', 11.5, c6C.red, 'middle', '700'))
  p.push(db6CTxt(620, 184, 'equality lookup = 2 reads — the overflow tax', 12.5, c6C.red, 'middle', '700'))
  p.push(db6CTxt(430, 226, 'entry = mid 4 B + slip 4 B + rid 4 B = 12 B → floor(4072 / 12) = 339 entries per page', 12, c6C.ink, 'middle', '700'))
  p.push(db6CTxt(430, 250, 'the hash distributes KEYS, not loads: one champion renter piles one bucket — skew is a depth fact', 11.5, c6C.mid, 'middle'))
  p.push(db6CTxt(430, 274, 'and a static count is frozen at creation: choose 64 for 10,000 rows and inherit the tax at 60,000', 11.5, c6C.mid, 'middle'))
  return db6CSvg(860, 292, 'Static hashing compared: sixty four buckets holding one page each against sixteen buckets whose overflow chains double every lookup', p)
}

/* Fig 3 — the extendible directory at g = 1, 2, 3 */
const db6CFig3 = (): string => {
  const p: string[] = []
  p.push(db6CTxt(430, 26, 'EXTENDIBLE HASHING: THE DIRECTORY DOUBLES ON DEMAND', 14, c6C.slate, 'middle', '700'))
  /* g=1 */
  p.push(db6CTxt(160, 56, 'g = 1 (2 slots)', 12, c6C.ink, 'middle', '700'))
  p.push(db6CRect(80, 66, 70, 30, c6C.panel, c6C.slate, 1.5))
  p.push(db6CRect(170, 66, 70, 30, c6C.amber, c6C.slate, 1.5))
  p.push(db6CTxt(115, 86, 'slot 0', 10.5, c6C.ink, 'middle', '700'))
  p.push(db6CTxt(205, 86, 'slot 1', 10.5, c6C.ink, 'middle', '700'))
  p.push(db6CTxt(160, 114, 'slip 7 overflows the odd bucket → DOUBLE', 10.5, c6C.red, 'middle', '600'))
  /* g=2 */
  p.push(db6CTxt(430, 56, 'g = 2 (4 slots, after slip 7)', 12, c6C.ink, 'middle', '700'))
  const g2keys = [['4', '8'], ['2', '6'], ['1', '5'], ['3', '7']]
  for (let i = 0; i < 4; i++) {
    const x = 290 + i * 72
    p.push(db6CRect(x, 66, 64, 40, i === 3 ? c6C.amber : c6C.panel, c6C.slate, 1.5))
    p.push(db6CTxt(x + 32, 90, '[' + g2keys[i].join(',') + ']', 11, c6C.ink, 'middle', '700'))
  }
  p.push(db6CTxt(430, 132, 'the split bucket grew its local depth; the directory copied itself', 10.5, c6C.mid, 'middle'))
  /* g=3 */
  p.push(db6CTxt(430, 156, 'g = 3 (8 slots, after slip 13) — FINAL', 12, c6C.ink, 'middle', '700'))
  const g3keys = [['8', '16'], ['1', '9'], ['2', '10'], ['3', '11'], ['4', '12'], ['5', '13'], ['6', '14'], ['7', '15']]
  for (let i = 0; i < 8; i++) {
    const x = 90 + i * 86
    p.push(db6CRect(x, 168, 78, 40, c6C.panel, c6C.slate, 1.5))
    p.push(db6CTxt(x + 39, 192, '[' + g3keys[i].join(',') + ']', 10.5, c6C.ink, 'middle', '700'))
    if (i < 7) p.push(db6CTxt(x + 82, 192, '·', 10, c6C.sep, 'middle'))
  }
  p.push(db6CTxt(430, 232, '8 slots, 8 distinct buckets, every bucket ≤ 3 entries — splits at 13..16 were clean 2/2', 11.5, c6C.ink, 'middle', '600'))
  p.push(db6CTxt(430, 256, 'the walk: keys 1..16, cap 3 — doubled TWICE (at 7: g 1→2; at 13: g 2→3)', 12, c6C.teal, 'middle', '700'))
  p.push(db6CTxt(430, 280, 'a depth-d bucket owns every slot whose low d bits match its prefix', 11.5, c6C.mid, 'middle'))
  return db6CSvg(860, 298, 'The extendible hashing directory at global depths one, two and three: slots doubling while buckets split, ending at eight slots and eight buckets', p)
}

/* Fig 4 — the four-way range cost bars */
const db6CFig4 = (): string => {
  const p: string[] = []
  p.push(db6CTxt(430, 26, 'THE AUDIT RANGE [40, 120]: FOUR WAYS TO PAY', 14, c6C.slate, 'middle', '700'))
  const bars: Array<[string, number, string, string]> = [
    ['plain scan of the fee table', 11.24, c6C.teal, '8 + 79 × 0.041 = 11.24 ms — the baseline'],
    ['unclustered tree on amount', 26640, c6C.red, '12 index reads + 3,330 random fetches = 26,640 ms — 2370x WORSE'],
    ['clustered tree on amount', 9.11, c6C.violet, '29 reads along the amount order = 9.11 ms — 1.23x better'],
    ['hash on amount', 512, c6C.amber, 'all 64 buckets read = 512 ms — order is invisible to it'],
  ]
  for (let i = 0; i < 4; i++) {
    const [name, ms, col, note] = bars[i]
    const y = 52 + i * 58
    p.push(db6CTxt(80, y + 14, name, 12, c6C.ink, 'start', '700'))
    const w = Math.max(6, Math.log10(ms + 1) * 120)
    p.push(db6CRect(80, y + 22, w, 26, col, c6C.slate))
    p.push(db6CTxt(90 + w, y + 40, (ms >= 100 ? Math.round(ms) + ' ms' : ms.toFixed(2) + ' ms'), 11.5, c6C.ink, 'start', '700'))
    /* note rides the name row: at x=700 the longest note (392 px) ran past the 860 canvas edge */
    p.push(db6CTxt(300, y + 14, note, 10, c6C.mid, 'start'))
  }
  p.push(db6CTxt(430, 296, 'bar widths are logarithmic — the 2370x trap would otherwise be two metres of red', 11, c6C.mid, 'middle'))
  p.push(db6CTxt(430, 320, 'the trap: an unclustered index finds 3,330 POINTERS fast, then fetches 3,330 rows randomly', 12, c6C.ink, 'middle', '700'))
  p.push(db6CTxt(430, 344, 'and the table can lie in amount order for only ONE index: one clustered index per table, ever', 12, c6C.ink, 'middle', '700'))
  return db6CSvg(860, 362, 'Four cost bars on a logarithmic scale: the 11.24 ms scan, the 26,640 ms unclustered trap, the 9.11 ms clustered winner, and the 512 ms hash', p)
}

/* Fig 5 — the verdict matrix */
const db6CFig5 = (): string => {
  const p: string[] = []
  p.push(db6CTxt(430, 26, 'THE VERDICT MATRIX', 14, c6C.slate, 'middle', '700'))
  const rows = ['equality (=)', 'range (between)', 'order (ORDER BY)', 'prefix (LIKE a%)', 'min / max', 'insert cost']
  const marks: Array<[string, string]> = [
    ['hash 1 read — WINS', 'tree 2-3 reads'],
    ['hash: all buckets — LOSES', 'clustered tree 29 reads — WINS'],
    ['hash: no order — LOSES', 'leaf chain for free — WINS'],
    ['hash: no order — LOSES', 'tree walks the prefix range'],
    ['hash: all buckets — LOSES', 'tree: first/last leaf'],
    ['hash: append to bucket — wins', 'tree: 1-3 page writes'],
  ]
  p.push(db6CTxt(280, 56, 'HASH', 13, c6C.amber, 'middle', '700'))
  p.push(db6CTxt(600, 56, 'ORDERED (B+ tree)', 13, c6C.teal, 'middle', '700'))
  for (let i = 0; i < 6; i++) {
    const y = 74 + i * 34
    p.push(db6CTxt(80, y + 14, rows[i], 11.5, c6C.ink, 'start', '700'))
    const hv = marks[i][0]
    const tv = marks[i][1]
    const hcol = hv.includes('WINS') || hv.includes('wins') ? c6C.teal : hv.includes('appends') ? c6C.teal : c6C.red
    const tcol = tv.includes('WINS') ? c6C.teal : c6C.mid
    p.push(db6CTxt(280, y + 14, hv, 11, hcol, 'middle', '600'))
    p.push(db6CTxt(600, y + 14, tv, 11, tcol, 'middle', '600'))
    if (i < 5) p.push(db6CLine(70, y + 24, 770, y + 24, c6C.sep, 1))
  }
  p.push(db6CTxt(430, 296, 'the hash wins ONE cell and ties another; the tree owns everything with order in it', 12.5, c6C.ink, 'middle', '700'))
  return db6CSvg(860, 314, 'The verdict matrix: six predicate kinds scored for hash and ordered indexes, with wins marked teal and losses red', p)
}

/* ================================================================== */
/* solution figures                                                    */
/* ================================================================== */

const db6CS1 = (): string => {
  const p: string[] = []
  p.push(db6CTxt(300, 24, 'THE EXTENDIBLE SPLIT ANATOMY (g 2 → 3 at slip 13)', 13, c6C.slate, 'middle', '700'))
  p.push(db6CTxt(150, 50, 'BEFORE: g = 2, bucket [1,5,9,13] overflows', 11, c6C.ink, 'middle', '700'))
  p.push(db6CRect(60, 60, 180, 34, c6C.red, c6C.slate, 1.5))
  p.push(db6CTxt(150, 82, '[1, 5, 9, 13] — 4 > cap 3', 11, c6C.white, 'middle', '700', false))
  p.push(db6CTxt(450, 40, 'the bucket’s local depth (2) equals g (2)', 11, c6C.ink, 'middle', '700'))
  p.push(db6CTxt(450, 54, '→ DOUBLE THE DIRECTORY FIRST', 11, c6C.ink, 'middle', '700'))
  p.push(db6CRect(340, 60, 40, 26, c6C.panel, c6C.slate, 1.5))
  p.push(db6CRect(390, 60, 40, 26, c6C.panel, c6C.slate, 1.5))
  p.push(db6CRect(440, 60, 40, 26, c6C.red, c6C.slate, 1.5))
  p.push(db6CRect(490, 60, 40, 26, c6C.panel, c6C.slate, 1.5))
  p.push(db6CTxt(596, 78, '→ 8 slots', 11, c6C.ink, 'end', '700'))
  p.push(db6CTxt(300, 112, 'local depth 2 → 3; split on bit 2 (value 4): 1,9 keep bit 0; 5,13 carry bit 1', 11.5, c6C.ink, 'middle', '600'))
  p.push(db6CRect(120, 124, 150, 34, c6C.teal, c6C.slate, 1.5))
  p.push(db6CTxt(195, 146, '[1, 9]', 11.5, c6C.white, 'middle', '700', false))
  p.push(db6CRect(330, 124, 150, 34, c6C.teal, c6C.slate, 1.5))
  p.push(db6CTxt(405, 146, '[5, 13]', 11.5, c6C.white, 'middle', '700', false))
  p.push(db6CTxt(300, 180, 'slots 1 and 5 repoint to the two halves (their low 3 bits share the old prefix)', 10.5, c6C.mid, 'middle'))
  p.push(db6CTxt(300, 202, 'clean 2/2 split — the directory doubled, the data barely moved', 11.5, c6C.teal, 'middle', '700'))
  return db6CSvg(600, 220, 'The extendible split anatomy: the overflowing bucket doubles the directory, deepens its local depth and divides on the new bit', p)
}

const db6CS2 = (): string => {
  const p: string[] = []
  p.push(db6CTxt(300, 24, 'THE UNCLUSTERED RANGE WALK: 12 READS THEN 3,330 FANS', 13, c6C.slate, 'middle', '700'))
  p.push(db6CRect(30, 44, 120, 28, c6C.slate, c6C.slate, 1.5))
  p.push(db6CTxt(90, 62, 'root', 11, c6C.white, 'middle', '700', false))
  p.push(db6CLine(150, 58, 190, 58, c6C.sep, 1.5))
  p.push(db6CRect(190, 44, 120, 28, c6C.slate, c6C.slate, 1.5))
  p.push(db6CTxt(250, 62, 'level 1', 11, c6C.white, 'middle', '700', false))
  p.push(db6CLine(310, 58, 350, 58, c6C.sep, 1.5))
  p.push(db6CRect(350, 44, 140, 28, c6C.amber, c6C.slate, 1.5))
  p.push(db6CTxt(420, 62, '10 range leaves', 11, c6C.white, 'middle', '700', false))
  p.push(db6CTxt(300, 92, '12 index reads: 2 to descend + 10 leaves (each holds 339 amount-ranges)', 11, c6C.ink, 'middle', '600'))
  /* the fan */
  for (let i = 0; i < 7; i++) {
    const x = 90 + i * 70
    p.push(db6CLine(420, 72, x, 130, c6C.red, 1.2))
    p.push(db6CRect(x - 22, 130, 44, 24, c6C.red, c6C.slate, 1.2))
    p.push(db6CTxt(x, 146, 'row', 10, c6C.white, 'middle', '700', false))
  }
  p.push(db6CTxt(300, 176, '· · · the fan repeats 3,330 times: one 8 ms random read PER ROW = 26,640 ms · · ·', 11, c6C.red, 'middle', '700'))
  p.push(db6CTxt(300, 200, 'the scan it should have been: 79 pages in one sweep = 11.24 ms — 2370x cheaper', 12, c6C.teal, 'middle', '700'))
  p.push(db6CTxt(300, 224, 'the clustered alternative: 29 reads along the amount order = 9.11 ms — 1.23x cheaper', 11.5, c6C.violet, 'middle', '700'))
  return db6ASvgFix(p, 600, 242, 'The unclustered range walk: twelve fast index reads followed by three thousand three hundred random row fetches fanning out from the leaves', )
}

/* a small wrapper so S2's svg call matches the db6C helper name */
const db6ASvgFix = (p: string[], w: number, h: number, label: string): string =>
  db6CSvg(w, h, label, p)

const db6CS3 = (): string => {
  const p: string[] = []
  p.push(db6CTxt(300, 24, 'THE LSM MERGE: TWO SORTED RUNS INTO ONE', 13, c6C.slate, 'middle', '700'))
  p.push(db6CRect(40, 44, 200, 34, c6C.panel, c6C.slate, 1.5))
  p.push(db6CTxt(140, 66, 'run A: 1 · 4 · 7 · 10', 11.5, c6C.ink, 'middle', '700'))
  p.push(db6CRect(360, 44, 200, 34, c6C.panel, c6C.slate, 1.5))
  p.push(db6CTxt(460, 66, 'run B: 2 · 3 · 9 · 12', 11.5, c6C.ink, 'middle', '700'))
  p.push(db6CLine(240, 61, 280, 100, c6C.teal, 2))
  p.push(db6CLine(360, 61, 320, 100, c6C.violet, 2))
  p.push(db6CRect(185, 100, 230, 34, c6C.teal, c6C.slate, 1.5))
  p.push(db6CTxt(300, 122, '1 · 2 · 3 · 4 · 7 · 9 · 10 · 12', 11, c6C.white, 'middle', '700', false))
  p.push(db6CTxt(300, 156, 'the merge front advances one comparison at a time: 7 worst case for 4 + 4', 11.5, c6C.ink, 'middle', '600'))
  p.push(db6CTxt(300, 180, 'm + n − 1 comparisons is the bound: one list must empty before the last element settles', 11, c6C.mid, 'middle'))
  p.push(db6CTxt(300, 204, 'the counter writes the memtable; the flush and the merge are SEQUENTIAL sweeps', 11.5, c6C.teal, 'middle', '700'))
  return db6CSvg(600, 222, 'The LSM merge walk: two sorted runs of four entries each merging through a moving front into one sorted run of eight', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */

const lessonDb6C: Lesson = {
  id: 'db-ordered-vs-hashed',
  number: '6.3',
  title: 'Ordered versus Hashed Indexing',
  concepts: [
    'static hashing',
    'bucket arithmetic',
    'extendible hashing',
    'directory doubling',
    'clustered versus unclustered',
    'the range-scan trap',
    'the verdict matrix',
    'the LSM echo',
  ],
  objectives: [
    'price a static hash index from entry width and bucket count, and name the overflow tax that too few buckets charge',
    'walk the extendible hashing directory through its doublings, and state the local-versus-global depth law',
    'price a range query four ways — scan, unclustered tree, clustered tree, hash — and explain the 2370x trap',
    'state the one-clustered-index-per-table law and what it costs',
    'read the verdict matrix and choose the right index for each predicate family',
    'name the LSM trade: writes made cheap by sequential runs, reads amplified by run count',
  ],
  prerequisites: ['db-page-discipline', 'db-b-plus-trees'],
  sources: ['cs-db-sks7e-ch9-10', 'cs-db-gate-s9', 'cs-db-ugcnet-u4'],
  blocks: [
    { kind: 'para', text: 'You know a dictionary and a coat-check ticket. The dictionary keeps every word in page order, so you can read a whole shelf at once. The ticket gives you one magic number, and one grab finds your coat. The archive now has pages (lesson 6.1) and a tree (lesson 6.2). One decision is left, and the door desk forces it. The counter’s questions come in two shapes — “the slips of member m3,” asked hundreds of times a day, and “audit the fees 40 to 120,” asked once a season. The tree answers both in 2 to 3 reads per level, but the two shapes reward different structures. The exam’s favourite question is exactly this: **which index for which predicate?** This lesson builds the hash alternative, walks the mechanism that lets it grow, prices both against every predicate family, and hands down a verdict the whole chapter ends on.' },
    { kind: 'figure', caption: 'The door desk’s two questions: equality lookups that a hash answers in one read, against the seasonal range audit, a shelf read that only the ordered tree serves: 3,330 slips that must come back in order.', svg: db6CFig1() },
    { kind: 'heading', text: 'Static Hashing' },
    { kind: 'para', text: 'A **hash index** abandons order entirely — it is the coat-check wall, not the dictionary. Hand the attendant your key. She passes it through a hash function, a little magic-number machine, and the result names a **bucket**: one fixed region of storage, one numbered hook on the wall. The club’s secondary index on mid stores compact entries: mid 4 bytes + slip 4 bytes + a 4-byte row id (page and slot) = **12 bytes**, so $\\lfloor 4072 / 12 \\rfloor = 339$ entries fit in one page. Choose **64 buckets** and the 10,000 entries distribute to $10000 / 64 = 156.25$ per bucket — every bucket fits **one page with room to spare**, so an equality lookup costs exactly **1 read**: hash the mid, read the bucket page, scan 156 entries in memory. One grab.' },
    { kind: 'para', text: 'The bucket count is the entire design. Choose **16 buckets** instead and each holds 625 entries: $625 / 339 = 1.84$, so nearly every hook is full. The surplus spills onto a **second page** — an **overflow page** chained to its primary — and the index doubles to 32 pages. Worse, the lookup now reads the primary page AND the overflow chain: **2 reads**, every time. That is the **overflow tax**. Think of a cloakroom with too few hooks: the main rail, then the rack behind it. Buckets too small turn one-read lookups into two-read lookups across the whole index.' },
    { kind: 'figure', caption: 'Static hashing’s design fork: 64 roomy buckets hold one page each, with zero overflow and a 1-read grab; 16 cramped buckets spill 625 entries across two pages each, so every grab pays twice. The 12-byte entry arithmetic sits underneath both.', svg: db6CFig2() },
    { kind: 'callout', tone: 'warn', title: 'The hash distributes keys, not loads', text: 'A hash function spreads KEYS evenly, and the archive’s members are not equally active. Cara rents two films a season. Farid rents none. A champion renter at a festival week could pile hundreds of entries into ONE bucket while its neighbours stay idle. No bucket count fixes that — skew is a depth problem, not a count problem. And a static count is frozen at creation: sized for 10,000 rows, the 64-bucket index inherits the overflow tax the day the archive reaches 60,000. Both defects have the same cure, and it is the next section’s subject.' },
    {
      kind: 'example',
      title: 'Hash the door desk’s query, end to end',
      steps: [
        'Sol. Split: follow one equality lookup through the whole structure.',
        'Take the query: find every slip of member m3 (Cara, the two-film renter).',
        'Now, the hash: h(m3) names bucket 41 of 64 — one directory-free lookup in the static scheme, one read.',
        'So, the bucket page holds about 156 entries; the in-page scan returns Cara’s 25 archive slips (10000 / 400 average per member, more for a champion renter).',
        'Hence the whole service: hash 1 read + a 156-entry memory scan — no structure in the chapter answers cheaper, and that is why the counter’s equality load deserves its own index.',
      ],
    },
    { kind: 'heading', text: 'Extendible Hashing' },
    { kind: 'para', text: '**Extendible hashing** lets the cloakroom grow without knocking it down. It adds one indirection: a **directory** — the lobby board — of $2^g$ slots, where **g is the global depth**, and each slot points to a bucket. A key’s slot is the low $g$ bits of its hash; each bucket carries a **local depth d** and owns **every slot whose low d bits match its prefix**. So a depth-2 bucket owns 2 slots at g = 2, and still owns 2 of the 8 slots if g later grows to 3. When a bucket overflows, its local depth rises by one and it splits on the new bit. The board itself doubles ONLY when the splitting bucket’s local depth already equals g. Copy the board when the bucket is as deep as the board; otherwise just split the bucket.' },
    { kind: 'para', text: 'Walk it at teaching scale. Bucket capacity 3. Keys = the archive’s first 16 slips. Hash = the slip’s low bits. Slips 1 through 6 fill the two depth-1 buckets to exactly 3 each. **Slip 7 overflows the odd bucket**. Its local depth (1) equals g (1), so the **directory doubles** to 4 slots (g = 2): the bucket’s depth rises to 2, and its keys split on the new bit — $\{1, 5\}$ and $\{3, 7\}$ — a clean 2/2. Slip 8 overflows the even bucket. This one splits WITHOUT doubling, because its depth 1 is below g = 2: $\{4, 8\}$ and $\{2, 6\}$. Slips 9 through 12 fill each bucket to three. **Slip 13 overflows** $\{1, 5, 9, 13\}$ — depth 2 equals g 2, so the directory **doubles again** (8 slots, g = 3) and the bucket splits on bit 2: $\{1, 9\}$ / $\{5, 13\}$, clean 2/2 again. Slips 14, 15, 16 each overflow a bucket and split without touching the directory. Final state: **g = 3, 8 slots, 8 distinct buckets** — $[8,16], [1,9], [2,10], [3,11], [4,12], [5,13], [6,14], [7,15]$ — every bucket at or under capacity. The board grew twice; the coats barely moved.' },
    { kind: 'figure', caption: 'The extendible directory — the lobby board — through its doublings: 2 slots at g = 1, 4 after slip 7 forced the first doubling, 8 after slip 13 forced the second. The buckets barely moved: 8 distinct buckets of 3 entries or fewer at the end.', svg: db6CFig3() },
    { kind: 'derivation', title: 'The slot-sharing law', statement: 'Why does one doubling not double the bucket count? Because the directory’s slots share buckets through the local depths — several numbers can point at one rack. The arithmetic is worth writing once.', steps: [
      { label: 'The address law', explanation: 'a key’s slot is the low g bits of its hash; a bucket of local depth d is pointed at by every slot whose low d bits equal the bucket’s prefix — that is $2^{g-d}$ slots. Small d, many slots; deep d, few.' },
      { label: 'The doubling', explanation: 'g rises to g + 1: each old slot i spawns slots i and i + 2^g, BOTH still pointing at the same bucket. The board doubles; no coat moves.' },
      { label: 'The split', explanation: 'the overflowing bucket’s depth d rises to d + 1. It divides its keys on bit d − 1. ITS slots — and only its slots — repoint to the two halves.' },
      { label: 'The honesty note', explanation: 'splits are NOT always clean 2/2. If every key in the bucket shares the split bit, one half lands empty and the bucket must rise AGAIN (a depth event, possibly another doubling). The 16-key walk never trips it. The degenerate case is a caution this lesson teaches but does not walk.' },
    ], result: 'a depth-d bucket owns $2^{g-d}$ slots; doubling costs $2^g$ pointer copies, a split costs one page' },
    { kind: 'callout', tone: 'insight', title: 'What extendible hashing bought', text: 'The static scheme froze its fate at creation; extendible hashing pays a small directory to stay unfrozen. The 16-key walk doubled the board twice — 2 to 4 to 8 slots — and never touched 14 of the 16 buckets’ data pages. The overflow tax never appears at all: a full bucket SPLITS instead of spilling. Equality lookups stay at one directory read plus one bucket read, forever. The price is the board itself — small (a few hundred pointers at archive scale) and resident in the pool.' },
    {

      kind: 'example',
      title: 'Walk slip 13’s doubling, slot by slot',
      steps: [
        'Sol. Split: the doubling copies pointers; the split moves data.',
        'Take the state at g = 2: the directory holds 4 slots — 0: bucket A, 1: bucket B, 2: bucket C, 3: bucket D — and B holds [1,5,9,13] at local depth 2, overfull.',
        'Now, B’s depth (2) equals g (2), so FIRST the directory doubles: new slot i points at old slot i mod 4 — 8 slots, still 4 buckets.',
        'So, B deepens to 3 and splits on bit 2: (1, 9) takes the slots whose bit 2 is 0 (slots 1 and 5), (5, 13) takes slots 3 and 7 — a clean 2/2.',
        'Hence the ledger: 4 pointer copies for the doubling, one page split for the data. And slips 14, 15, 16 will each split WITHOUT ever touching the directory again.',
      ],
    },
    { kind: 'heading', text: 'The Range Census' },
    { kind: 'para', text: 'Now the seasonal audit. Picture a shoe rack sorted by size: everything between two sizes sits in one run — slide a finger along and take the whole stretch. The archive’s amounts spread uniformly over the **27 multiples of 10 from 0 to 260** — 370 slips each, with 10 extra on 0 (the free community screening). So the audit range $[40, 120]$ covers **9 values × 370 = 3,330 slips**. Four structures could serve it, and their prices differ by three orders of magnitude.' },
    { kind: 'para', text: 'The **plain scan**: read all 79 fee pages in one sweep — $8 + 79 × 0.041 = 11.24$ ms (lesson 6.1’s arm law). The **unclustered secondary tree on amount**: 30 leaves ($\\lceil 10000 / 339 \\rceil$), height 2, so the range touches $2 + \\lceil 3330 / 339 \\rceil = 12$ index reads — fast, and then fatal. The leaves hold POINTERS to rows scattered across the heap, so the engine fetches 3,330 rows **randomly**, at 8 ms each = **26,640 ms**. There is the trap: the index found 3,330 addresses in 12 reads, then spent 26.6 seconds retrieving what one sweep delivers in 11.2 milliseconds — **2370x worse than the scan it was meant to beat**. The **clustered tree on amount** (the table stored in amount order) IS the sorted rack: the same 3,330 rows live in $\\lceil 3330 / 127 \\rceil = 27$ consecutive leaves — $2 + 27 = 29$ reads, about **9.11 ms** of mostly-sequential transfer: **1.23x better than the scan**. The **hash on amount**: no order exists in its buckets, so it must read **all 64 buckets** (512 ms) and sort what it finds. Worse than the scan, slower than every tree.' },
    { kind: 'figure', caption: 'Four ways to pay for the [40,120] audit: the 11.24 ms scan, the 26,640 ms unclustered trap (log-scale red), the 9.11 ms clustered winner, and the 512 ms hash. The bar widths are logarithmic — drawn to honest scale, the trap would be two metres long.', svg: db6CFig4() },
    {
      kind: 'example',
      title: 'Why the unclustered range loses by 2370x, one fetch at a time',
      steps: [
        'Sol. Split: an unclustered index orders POINTERS, not rows.',
        'Take the 10 range leaves: they yield 3,330 rids pointing into the 79 heap pages in random order.',
        'Now, each rid is one 8 ms random read — 3,330 × 8 = 26,640 ms. Consecutive rids land on unrelated pages.',
        'So, the index’s 12 fast reads bought a 26.6-second fetch phase. The plain scan’s single sweep never left sequential mode.',
        'Hence the crossover rule: an unclustered range wins only while R × 8 ms < 11.24 ms — that is R < 1.4 rows. Essentially never. The scan wins every honest range.',
      ],
    },
    { kind: 'callout', tone: 'exam', title: 'The one-clustered-index-per-table law', text: 'A shoe rack sorts by size or by colour — never both. The rows can lie on disk in only ONE order: amount order OR slip order OR arrival order. The clustered tree’s 29-read audit is a property of the TABLE’S layout, not of an index that can be added freely; a second tree on another key is unclustered by definition and inherits the fan. GATE asks this as “why can a table have at most one clustered index?” and the answer is this sentence. Everything else — the 30-leaf secondary tree, the 64 buckets — is overhead ON TOP of the one order the table already has.' },
    { kind: 'heading', text: 'The Verdict Table' },
    { kind: 'para', text: 'Put the two structures side by side, and the choice falls out by predicate family. The hash wins exactly one cell — pure equality, 1 read against the tree’s 2 to 3 — and ties the insert race (an append to a bucket against 1 to 3 tree page writes). The tree owns every predicate with ORDER in it: ranges walk the linked leaves, ORDER BY is free, prefix matches are range scans on the prefix, and min and max sit at the first and last leaf. The hash’s losses are absolute: no order means no range, no sort, no prefix, no min-max. Its buckets are a bag — you can grab one coat by ticket, but you cannot ask a bag for “everything up to size 8”.' },
    { kind: 'figure', caption: 'The verdict matrix: six predicate families scored for the hash (amber column) and the ordered tree (teal column). The hash wins one grab and ties inserts; the tree owns everything with order in it.', svg: db6CFig5() },
    { kind: 'callout', tone: 'definition', title: 'Reading the verdict as a design rule', text: 'Choose the hash when the workload is LOOKUPS BY EXACT KEY and nothing else — id lookups, joins on keys, existence checks. In five-year-old words: if you only ever fetch one coat by its ticket number, hang a wall of numbered hooks; if you ever ask for “all the coats up to size 8, smallest first,” you need a rack kept in size order. Choose the tree when the workload contains any range, any order, any prefix — reports, audits, ORDER BY, min/max. When both families matter (the door desk’s does), build the tree on the hottest ordered key and the hash on the hottest equality key. The archive ends with the slip tree clustered and, if the counter’s equality load justifies it, a mid hash beside it. Two indexes, two question families, each priced by this lesson.' },
    { kind: 'para', text: 'One more thing to name: what the hash does to the BUFFER POOL, because the pool law of lesson 6.1 prices it for free. The archive’s 64 bucket pages are touched in hash order, not key order — a day’s counter traffic scatters across all of them. Even so, the pool’s 256 KiB can hold the entire index (64 pages × 4096 B = 256 KiB, exactly), and every equality lookup after warm-up costs ZERO arm swings. The tree’s hot set is even smaller (the root, 1 page), but its leaves rotate with the workload. Neither structure pays a pool tax the other avoids; both fit. And that — not nostalgia — is why small indexes are a design goal: the pool law rewards anything that fits with a hundred percent hit rate.' },
    { kind: 'para', text: 'A closing look at why the two index FAMILIES cannot be merged into one structure — the exam asks it as ’why not use a hash with sorted buckets?’ A hash’s strength is that its bucket choice costs NOTHING: arithmetic, not storage. That strength dies the moment buckets must also be ordered. An ordered hash is just a B+ tree wearing a hash function as a hat, paying the tree’s write prices and losing the hash’s single-read magic. The two families answer different questions because they store different things: the tree stores ORDER as its primary fact and finds rows through it; the hash stores IDENTITY as its primary fact and finds rows through that. You ask a dictionary for a stretch of pages; a coat-check for one ticket. The door desk needs both facts, which is why the archive ends this chapter with one of each.' },
    {
      kind: 'example',
      title: 'Read the verdict for a query the chapter has not met yet',
      steps: [
        'Sol. Split: classify the predicate first, then price it.',
        'Take the query: ’which members have NEVER rented a film?’ — an anti-join over mid.',
        'Now, the classification: no equality, no range. The engine scans both sides and compares sets — no index serves it directly.',
        'So, the hash and the tree are BOTH irrelevant to the predicate. The tree still helps by supplying the member table in mid order for the merge-style comparison.',
        'Hence the honest boundary: indexes serve their predicate families and assist everything else only through their stored order. The verdict matrix is a map of what each structure stores, not of what every query wants.',
      ],
    },
    { kind: 'heading', text: 'The LSM Echo' },
    { kind: 'para', text: 'One more structure belongs in this chapter — not because the club builds it, but because the exam names it and the club’s COUNTER needs its idea. During festival week the ticket counter writes **200 slips a second** while lookups run at **5 a second** — a 40:1 write-heavy load. The B+ tree’s insert writes 1 to 3 pages per row (leaf, maybe an interior, maybe a split); at 200 rows a second that is a lot of random page writes. The **LSM (log-structured merge) family** inverts the trade, like a waiter’s notepad. Writes land in an in-memory **memtable** (a memory write, no I/O at all). When the pad fills, the memtable flushes to disk as a **sorted run** — ONE sequential sweep. Lookups descend every run, worst case. Three runs on disk means a lookup may pay **3 descents**; that is **read amplification**.' },
    { kind: 'para', text: 'The machinery that keeps the run count small is the **merge** — two sorted hands of cards becoming one. Compare the two top cards. Play the smaller. Repeat. Two sorted runs combine through that moving front: merging runs of 4 and 4 entries takes at most $4 + 4 - 1 = 7$ comparisons, and the general bound is $m + n - 1$. An 8-hour festival day at 200 slips a second is 5,760,000 inserts — the counter’s world, priced. The club’s decision writes itself: the ARCHIVE stays a B+ tree (read-heavy, order-hungry); the counter’s slip stream gets a memtable and sequential flushes with a background merge. LSM is named here, not built — the doorstep is chapter 10’s synthesis — but its trade is exam-text: **writes made cheap by sequentiality; reads made dearer by the run count.**' },
    { kind: 'figure', caption: 'The LSM merge walk: two sorted hands of four cards compare their top cards, and the smaller advances, until one sorted run of eight remains — at most m + n − 1 = 7 comparisons, the bound that keeps the run count honest.', svg: db6CS3() },
    { kind: 'callout', tone: 'historical', title: 'Where LSM actually lives', text: 'The log-structured idea powers the write-heavy corners of the real world — the storage engines behind high-ingest key-value stores, log-structured file systems, and the write paths of several cloud databases. GATE’s syllabus names “indexing (e.g., B and B+ trees)” and leaves LSM to the read-heavy research papers. But university internals courses and system-design interviews ask for exactly the trade this lesson states: LSM buys writes with sequentiality and pays in read amplification. The club’s counter — the festival notepad — is the honest scale at which that trade makes sense; the archive is the honest scale at which it does not.' },
    { kind: 'heading', text: 'The Chapter’s Close' },
    { kind: 'para', text: 'The archive is now priced end to end. Lesson 6.1 laid it down: 86 pages, 344.0 KiB, the 8 ms arm, the 56.2x sweep, the 316-read pool law. Lesson 6.2 ordered it: the slip tree at height 2 — 79 clustered leaves under one light root, lookups at 2 reads, 39.5x over the scan. This lesson indexed it for the door desk. The equality family is served at 1 read by 64 hash buckets (or the tree’s 2). The audit family is served at 29 reads by the clustered order. And the 2370x unclustered trap is marked as the reason the one-clustered-index law exists. Every structure in the chapter is 4096 bytes; every price is in arm swings; every verdict came from arithmetic the engines re-run.' },
    { kind: 'para', text: 'What the archive still cannot do is *choose*. A query arrives as text. Something must decide WHICH of these structures to touch, in WHICH order, before the first page moves. That decision-maker — the operator census, the join algorithms, the optimizer’s transformation rules — is the next chapter’s subject. The storage and indexing layer it sits on is now, exactly, built.' },
    { kind: 'para', text: 'The chapter’s three lessons also leave a small honesty ledger worth reading before the exercises. Every price in this chapter is a MODEL: the 8 ms arm, the 0.041 ms transfer, the uniform 370-slip amounts, the perfectly spread hash. All pins were chosen so the arithmetic is exact and checkable — which is what makes them good exam material and honest teaching. Real disks jitter, real distributions skew, real hash functions need the engineering this course leaves to the systems texts. What survives every model is the SHAPE of the answers. Order costs writes and buys ranges. Identity costs nothing and buys equality. The fetch phase, not the index, is where range queries live or die. Those shapes are the chapter’s exam surface, and the exercises below run each shape at full depth.' },
    { kind: 'callout', tone: 'exam', title: 'The chapter’s exam surface', text: 'GATE CSE’s indexing lines ask: bucket arithmetic from entry size and page size; the extendible directory walk (depths, doublings, the split that does not double); static-versus-extendible overflow behaviour; the order-versus-hash choice for a stated workload; and the clustered-index count. UGC-NET and university internals add the range-cost comparison — this lesson’s 2370x trap is that question’s exact shape. The exercises below run each one on the archive’s own numbers.' },
    { kind: 'formula', name: 'Entries per page', latex: '\\left\\lfloor \\frac{U}{w} \\right\\rfloor', note: 'U = 4072 usable bytes, entry w = 12 B → 339 hash entries/page' },
    { kind: 'formula', name: 'Bucket load', latex: '\\frac{N}{B}', note: 'N entries over B buckets: 156.25 at 64 buckets (1 page, 0 overflow); 625 at 16 (2 pages — the overflow tax on every lookup)' },
    { kind: 'formula', name: 'Directory size', latex: '2^g \\text{ slots}; \\text{bucket } d \\text{ owns } 2^{g-d}', note: 'global depth g, local depth d; doubling copies 2^g pointers when a depth-g bucket splits — the board doubles, the coats stay' },
    { kind: 'formula', name: 'The unclustered range trap', latex: 'R \\cdot 8\\text{ ms} > 11.24\\text{ ms} \\;\\forall\\, R \\ge 2', note: 'R row fetches at 8 ms each vs the 11.24 ms sweep — from 2 rows on, the index loses every honest range' },
    { kind: 'formula', name: 'The merge bound', latex: 'm + n - 1', note: 'worst comparisons to merge sorted runs of m and n — 7 for 4 + 4' },
    {
      kind: 'terms', items: [
        { term: 'bucket', def: 'one fixed hash-index region — a numbered hook on the wall: 156.25 entries per bucket at 64 buckets, each fitting one 339-entry page.' },
        { term: 'overflow page', def: 'the spill page chained to an overfull bucket — the tax that turns 1-read lookups into 2-read lookups (the 16-bucket census).' },
        { term: 'global depth g', def: 'the directory’s bit width — how many slots the lobby board shows: 2^g slots, doubled when a depth-g bucket splits (the walk doubled at 7 and at 13).' },
        { term: 'local depth d', def: 'a bucket’s own bit depth: it owns every slot whose low d bits match its prefix — 2^(g−d) of them, no more.' },
        { term: 'unclustered index', def: 'an index whose entries point into a heap in key order — the shelf order lives in the index, not the table, so ranges fetch rows randomly: 12 index reads, then 26,640 ms of fan.' },
        { term: 'clustered index', def: 'the one index whose leaf order IS the table’s page order — the sorted shoe rack itself, so ranges read consecutive pages: 29 reads, 9.11 ms.' },
        { term: 'memtable', def: 'the LSM family’s in-memory write buffer — the waiter’s notepad: writes land there, flushes are one sequential sweep — the counter’s 40:1 trade.' },
        { term: 'read amplification', def: 'the LSM lookup tax: a query may descend every sorted run before it can answer — 3 runs, 3 descents.' },
      ],
    },
    {
      kind: 'quiz', items: [
        {
          q: 'The archive’s secondary hash entry is mid 4 B + slip 4 B + rid 4 B. How many entries fit on one page, and what does a 64-bucket index cost per equality lookup?',
          options: [
                        '339 entries per page and 1 read — floor(4072/12) = 339, and 156.25 entries per bucket still fit one page',
                        '127 entries per page, 1 read — the same floor as the fee record',
                        '339 entries per page and 2 reads — every bucket touches a spare page',
                        '509 entries per page and 1 read — separators pack tighter than rows',
                        '156 entries per page and 1 read — the bucket count caps the page',
          ],
          answer: 0,
          explain: 'The entry floor is floor(4072/12) = 339. With 64 buckets the 10,000 entries land 156.25 per bucket — inside one page with zero overflow, so the lookup is hash + 1 read. Option 1 miscounts with the 32-byte record floor. Option 3 prices the 16-bucket census. Option 4 imports the tree’s fanout arithmetic into a flat file. Option 5 mistakes the average bucket load for a page capacity.',
        },
        {
          q: 'In the extendible walk (cap 3, keys 1..16), what exactly happens when slip 7 overflows the odd bucket at g = 1?',
          options: [
            'The bucket splits on bit 1 and the directory stays at 2 slots',
            'The directory doubles to 4 slots (g = 2), the bucket’s local depth rises to 2, and its keys split on the new bit into {1,5} and {3,7}',
            'The bucket gains an overflow page, keeping the directory untouched',
            'The whole directory rehashes every key from scratch',
            'The bucket splits into three buckets to balance the load',
          ],
          answer: 1,
          explain: 'The overflowing bucket’s local depth (1) equals the global depth (1). So the directory doubles FIRST — 4 slots, g = 2 — then the bucket deepens to local depth 2 and divides on the new bit: {1,5} and {3,7}. Option 1 describes a split-when-local-below-global event (that is slip 8’s). Option 3 imports the static scheme’s overflow tax, the very thing extendible hashing exists to remove. Option 4 invents a full rehash; the pointer-copy doubling replaces it. Option 5 has no basis in the mechanism.',
        },
        {
          q: 'The audit range [40,120] covers 3,330 slips. Why does the unclustered tree on amount pay 26,640 ms where the clustered tree pays 9.11 ms?',
          options: [
                        'Because the unclustered tree is taller — 4 levels against 2',
                        'Because the unclustered tree must sort the results afterwards',
                        'Because the clustered tree skips the buffer pool entirely',
                        'Because the amounts repeat, and the unclustered tree stores duplicates badly',
                        'Because the unclustered tree’s leaves hold pointers: after 12 fast index reads, each of the 3,330 rows must be fetched randomly at 8 ms, while the clustered tree’s 27 consecutive leaves ARE the rows in amount order',
          ],
          answer: 4,
          explain: 'The gap is the fetch phase. Pointers scattered over the heap cost one 8 ms random read each (3,330 × 8 = 26,640 ms), while the clustered layout’s rows sit in 27 consecutive amount-ordered pages (2 + 27 = 29 reads ≈ 9.11 ms, mostly sequential). Option 1 misreads the heights (both are height 2 here). Option 3 adds a sort the range walk never needs. Option 4 invents pool bypassing. Option 5 imports duplicate-key costs the 12-byte entry census never charges.',
        },
        {
          q: 'Which statement is the chapter’s design law for clustered indexes?',
          options: [
                        'A table may carry as many clustered indexes as it has hot keys — each builds its own page layout',
                        'A table’s clustered index is chosen by the optimizer per query',
                        'A table may carry at most ONE clustered index, because the rows lie on disk in exactly one order; every other index is unclustered by definition',
                        'A table needs no clustered index if its secondary indexes are tall enough',
                        'A table’s clustered index must be on its primary key by law',
          ],
          answer: 2,
          explain: 'The rows occupy pages in exactly one physical order — the clustered index IS that order, so there can be one. Every additional tree reads through pointers and inherits the unclustered fan. Option 1 contradicts the one-order fact. Option 3 confuses plan selection with physical layout. Option 4 is the 2370x trap wearing a suggestion. Option 5 confuses a common convention with the physical law — the club’s clustered order is the slip order because the workload chose it.',
        },
        {
          q: 'The festival counter writes 200 slips/s against 5 lookups/s. Why does the LSM shape fit it — and why does the archive keep its tree?',
          options: [
                        'Because LSM’s memtable makes writes memory-cheap and its flushes are sequential sweeps — read amplification (3 runs, 3 descents) is a price a 40:1 write-heavy load happily pays — while the read-heavy, order-hungry archive keeps the tree',
                        'Because LSM removes the need for indexes altogether',
                        'Because LSM sorts the archive’s 79 pages faster than the tree can',
                        'Because the counter’s data is small enough to skip disks entirely',
                        'Because LSM merges are what the audit range needs',
          ],
          answer: 0,
          explain: 'The trade is stated in the lesson. Writes land in the memtable (no I/O). Flushes and merges are sequential (the arm law’s 56.2x). The cost — a lookup may descend every run — is bearable exactly when writes dominate reads 40:1. The archive is the opposite workload and keeps its height-2 tree. Option 1 overstates the claim (LSM still indexes its runs). Option 3 confuses the counter’s stream with the archive’s pages. Option 4 ignores the durability requirement the memtable’s flush exists for. Option 5 misattributes the range audit — a ranged read-heavy query — to a write-optimized structure.',
        },
      ],
    },
    {
      kind: 'exercises', sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the two question families the door desk asks, and the structure each prefers.',
              solution: [
                'Sol. Split: the families differ by whether ORDER matters.',
                'Take equality (“the slips of m3”): one key, one bucket, no order wanted — the hash’s 1-read grab fits.',
                'Now, range (“fees 40 to 120”): 3,330 slips that must come back sorted — only the ordered tree serves.',
                'Hence the pairing: equality → hash (or the tree at 2-3 reads); range and order → the clustered tree alone.',
              ],
              answer: 'equality → hash (1 read); range/order → the clustered tree (29 reads on the audit)',
            },
            {
              q: 'What is a bucket, and what does the archive’s 12-byte hash entry contain?',
              solution: [
                'Sol. Split: the bucket is the unit of storage; the entry is its atom.',
                'Take the entry: mid 4 B + slip 4 B + rid 4 B (page and slot of the row) = 12 bytes.',
                'Now, the bucket: one fixed region addressed by the hash — at 64 buckets, one page holding about 156 entries.',
                'So, a lookup hashes the key, reads its bucket’s page, and scans the entries in memory.',
              ],
              answer: 'bucket = the hash’s storage region; entry = mid 4 + slip 4 + rid 4 = 12 B',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Compute the hash entries per page and the bucket load at 64 buckets.',
              solution: [
                'Sol. Split: the floor for capacity, the division for load.',
                'Take the capacity: floor(4072 / 12) = 339 entries per page.',
                'Now, the load: 10000 / 64 = 156.25 entries per bucket.',
                'So, every bucket fits one page with 182 entries of room — zero overflow, and the equality lookup costs 1 read.',
              ],
              answer: '339 entries/page; 156.25 per bucket — 1 page each, 0 overflow',
            },
            {
              q: 'How many buckets could the archive support with zero overflow, and what is the SMALLEST page cost of an equality lookup in any structure this chapter built?',
              solution: [
                'Sol. Split: zero overflow means every bucket holds at most 339 entries.',
                'Take the bound: B ≥ 10000 / 339 = 29.5, so 30 buckets suffice for zero overflow at 10,000 rows.',
                'Now, the lookup floor: the hash’s 1 read (bucket page) is the chapter’s minimum — the tree’s 2 reads carry the order the hash refuses to keep.',
                'So, 30 buckets is the leanest legal design; 64 buys headroom for growth before the first split.',
              ],
              answer: '30 buckets minimum for zero overflow; the 1-read hash lookup is the chapter’s floor',
            },
            {
              q: 'The 16-bucket design costs 32 pages and 2-read lookups. Where exactly does the second read go?',
              solution: [
                'Sol. Split: 625 entries cannot fit one page.',
                'Take the bucket: 625 / 339 = 1.84 — the primary page fills at 339, and the remaining 286 spill to an overflow page behind it.',
                'Now, the lookup: it must read the primary AND the chain — 2 reads, and the worst case grows with every spill.',
                'So, the tax is structural: halving the buckets doubled the index’s pages AND its read price.',
              ],
              answer: 'the second read is the overflow page holding the 286 spilled entries',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Compute the audit range’s slip count from the amount census (27 values, uniform, 370 each, 10 extras on 0).',
              solution: [
                'Sol. Split: the range is 9 values wide.',
                'Take the census: [40,120] contains 40, 50, 60, 70, 80, 90, 100, 110, 120 — 9 of the 27 values.',
                'Now, the count: 9 × 370 = 3,330 slips (the 10 extras live on amount 0, outside the range).',
                'So, the audit touches exactly one third of the archive’s fee rows.',
              ],
              answer: '9 values × 370 = 3,330 slips — one third of the archive',
            },
            {
              q: 'Price the unclustered tree’s range: index reads plus the fetch phase.',
              solution: [
                'Sol. Split: index reads first, then the fan.',
                'Take the tree: 30 leaves total (ceil(10000/339)), height 2 — the range touches 2 + ceil(3330/339) = 2 + 10 = 12 reads.',
                'Now, the fan: 3,330 rids pointing into the heap, one 8 ms random read each = 26,640 ms.',
                'So, the total is 12 fast reads + 26,640 ms — the 12 are a rounding error against the fan.',
                'Hence the trap’s ledger: 26,640 ms vs the scan’s 11.24 ms = 2370x worse.',
              ],
              answer: '12 index reads + 3,330 × 8 ms = 26,640 ms — 2370x the scan',
              figures: [{ caption: 'The unclustered range walk drawn: 12 quick index reads, then the 3,330-fetch fan that dwarfs them.', svg: db6CS2() }],
            },
            {
              q: 'Price the clustered tree’s same range and compare all four structures.',
              solution: [
                'Sol. Split: the clustered rows ARE the pages.',
                'Take the leaves: ceil(3330 / 127) = 27 consecutive amount-ordered pages; reads = 2 + 27 = 29.',
                'Now, the time: 8 + 27 × 0.041 ≈ 9.11 ms — 1.23x better than the 11.24 ms scan.',
                'So, the four-way table: clustered 9.11 ms, scan 11.24 ms, hash 512 ms (all 64 buckets, then a sort), unclustered 26,640 ms.',
                'Hence the ranking inverts the intuition: the “fancier” unclustered index is the worst structure on the board.',
              ],
              answer: 'clustered 29 reads ≈ 9.11 ms; ranking: clustered < scan < hash < unclustered',
              figures: [{ caption: 'The four-way cost bars the comparison lands on: log-scale widths, the 2370x trap in red.', svg: db6CFig4() }],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'State the extendible walk’s state after slip 8 has been inserted (cap 3): g, the slots, and which buckets split.',
              solution: [
                'Sol. Split: slip 7 doubled the directory; slip 8 split without doubling.',
                'Take slip 7: the odd bucket [1,3,5,7] overflows at local depth 1 = g 1 — the directory doubles to 4 slots (g = 2), the bucket deepens to 2 and splits into {1,5} / {3,7}.',
                'Now, slip 8: the even bucket [2,4,6,8] overflows at local depth 1 < g 2 — it splits WITHOUT touching the directory into {4,8} / {2,6}.',
                'So, after slip 8: g = 2, 4 slots, buckets {4,8}, {2,6}, {1,5}, {3,7} — and no overflow page exists anywhere.',
              ],
              answer: 'g = 2, 4 slots; slip 7 doubled, slip 8 split without doubling; buckets {4,8}{2,6}{1,5}{3,7}',
              figures: [{ caption: 'The split anatomy the walk relies on: directory doubling first when local depth equals global, then the bit split.', svg: db6CS1() }],
            },
            {
              q: 'Why does the hash lose the audit range even though its equality lookup is the cheapest in the chapter?',
              solution: [
                'Sol. Split: the hash stores no order — its buckets are a bag.',
                'Take the audit: it wants 3,330 slips BETWEEN two amounts, in order.',
                'Now, the hash: the amounts 40 and 120 hash to unrelated buckets; the range covers ALL 64 buckets = 512 ms, and the results need a sort besides.',
                'So, the 1-read equality win cannot extend even one step toward ranges — order is not a price the hash can pay; it is an absence.',
                'Hence the verdict: hash for equality-only workloads; the tree the moment between, order, prefix, min or max appears.',
              ],
              answer: 'no order in the buckets: the range reads all 64 buckets (512 ms) and sorts — the hash wins equality only',
            },
            {
              q: 'The door desk wants BOTH families served. Design the archive’s index set and price each.',
              solution: [
                'Sol. Split: one clustered order, then satellite indexes.',
                'Take the clustered tree on slip (lesson 6.2): height 2, 2-read lookups, ranges walk the leaf chain — it stays.',
                'Now, the equality load: if the counter’s m3-lookups dominate, add the 64-bucket mid hash — 1 read, 64 pages, 0.3 percent of the archive.',
                'So, the set costs 1 root page (the tree) + 64 bucket pages (the hash) = 65 pages over the 86-page archive.',
                'Hence the design: both families served at their floor prices, and the audit never touched a bucket.',
              ],
              answer: 'keep the slip tree clustered (2 reads, ranges free); add the 64-bucket mid hash (1 read) if equality dominates — 65 index pages total',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Derive the unclustered crossover: for what range size R does the unclustered tree beat the 11.24 ms scan?',
              solution: [
                'Sol. Split: the index wins while its fetch phase stays shorter than the sweep.',
                'Take the inequality: R × 8 ms < 11.24 ms.',
                'Now, solve: R < 11.24 / 8 = 1.4 rows.',
                'So, from 2 rows fetched onward the scan wins — the unclustered range never wins an honest range.',
                'Hence the design rule the trap teaches: unclustered indexes serve POINT lookups and tiny ranges; the scan serves the rest.',
              ],
              answer: 'R < 1.4 rows — from 2 rows on, the scan wins; the unclustered range never wins',
            },
            {
              q: 'Prove the merge bound m + n − 1 and evaluate it for the counter’s 4 + 4 runs.',
              solution: [
                'Sol. Split: every comparison settles exactly one element, except the last.',
                'Take the merge front: each comparison advances one list’s head into the output.',
                'Now, the endgame: when one list empties, the other’s remainder appends with no further comparisons — that happened after at most m + n − 1 advances.',
                'So, the bound is m + n − 1 = 7 for 4 + 4 — the pinned census.',
                'Hence the run-count economy: every extra run multiplies lookups, so the background merge spends sequential sweeps to keep the count low.',
              ],
              answer: 'm + n − 1 comparisons; 7 for 4 + 4',
              figures: [{ caption: 'The merge front drawn: heads compared, the smaller advances, one list empties first — seven comparisons.', svg: db6CS3() }],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design the degenerate split: keys 1, 9, 17, 25 sit in a depth-2 bucket at g = 3 and one more arrives. Show that bit 2 separates nothing, and state what the structure must do.',
              solution: [
                'Sol. Split: the split bit must separate SOMETHING, or the split is a lie.',
                'Take the low bits: 1 = 0001, 9 = 1001, 17 = 10001, 25 = 11001 — in 4 bits: 0001, 1001, 0001, 1001. Their bit-2 values (the 4s place): 0, 0, 0, 0 — ALL ZERO.',
                'Now, the overflow: a 5th key (say 33 = 0001 in 6 bits, bit 2 = 0) overflows the bucket; its depth rises to 3 and the split on bit 2 puts EVERY key on the bit-0 side — one half empty, one half overfull.',
                'So, the split achieved nothing: the structure must rise AGAIN — depth to 4 (doubling the directory to 16 slots if g allows), splitting on bit 3 (the 8s place: 1,17,33 → 0; 9,25 → 1) which finally separates {1,17,33} / {9,25}.',
                'Hence the caution: extendible hashing’s doubling is a promise, not a guarantee — adversarial key patterns force depth events and extra doublings, which is the degenerate case this lesson teaches but never walked.',
              ],
              answer: 'bit 2 separates nothing (all keys carry 0); the bucket must deepen again — bit 3 finally splits {1,17,33} / {9,25}',
            },
            {
              q: 'The counter’s festival day runs 8 hours at 200 slips/s. Price the day in inserts, in B+ tree page writes, and in LSM terms — then state which structure the club picks and why.',
              solution: [
                'Sol. Split: the day’s insert volume is the baseline both structures are priced against.',
                'Take the volume: 200 × 28,800 s = 5,760,000 inserts.',
                'Now, the B+ tree price: 1-3 page writes per insert — call it 2 on average — 11.5 million page writes, many random.',
                'So, the LSM price: memory writes all day, plus flushes of the memtable (one sequential sweep each) and background merges at m + n − 1 comparisons — the write price collapses to sequential sweeps.',
                'Check the read side: lookups at 5/s may descend 3 runs — 3 descents per lookup is affordable at 5/s, catastrophic at the door desk’s equality load.',
                'Hence the club’s split decision: the counter gets the memtable and the runs; the archive keeps its height-2 tree — the 40:1 ratio IS the deciding arithmetic.',
              ],
              answer: '5,760,000 inserts; ~11.5 M B+ page writes vs sequential LSM sweeps — the counter gets LSM, the archive keeps the tree',
            },
          ],
        },
      ],
    },
  ],
}

export { lessonDb6C }

export const chapter6: Chapter = {
  number: 6,
  slug: 'storage-and-indexing',
  title: 'Storage and Indexing',
  summary: 'The disk-scale structures, told small: this chapter is the sticker album made giant — you read it one page at a time, never tear a page, and count every walk to the shelf. The page discipline prices every layout — 4096-byte pages, the 32-byte fee record, 127 rows per page with 8 bytes of slack, the 86-page archive at 344.0 KiB, and the buffer pool as the librarian who keeps the shelf-box you used last time close to hand (the 11.24 millisecond secret to the 56.2x win). Then B+ trees: the building that answers a question floor by floor — order, fanout, the height arithmetic, insert splits with copy-up and move-up, borrow-before-merge deletes, the two-thirds fill factor — every number engine-pinned. Then the two index families: the dictionary (ordered: ranges live on the rack) versus the coat-check wall (hashed: one magic number, one hook — with the overflow tax honestly priced and extendible hashing’s lobby board splitting buckets), the four-question audit that prices both on range queries, and the LSM echo where the waiter’s notepad meets two sorted hands of cards. Every number recomputed by the engines, never transcribed.',
  status: 'complete',
  lessons: [
    lessonDb6A,
    lessonDb6B,
    lessonDb6C,
  ],
}
