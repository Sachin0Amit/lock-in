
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
