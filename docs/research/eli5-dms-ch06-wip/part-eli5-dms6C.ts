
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
