import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat B — lesson 4.2 'Reducing Diagrams to Relations'
 * Database Management Systems ch.4 'Database Design and E-R Modeling'
 * (the EXAM-GAP LANE RUN 26 fire; orchestrator-writes per the standing
 * gateway-wall precedent — the 3-seat launch died empty again).
 *
 * Every number is pinned in docs/research/dbms-ch04-wip/pin_check_db4.py
 * (99/99 GREEN pre-prose); v-db4B.ts recomputes the two route censuses
 * (10 tables / 31 columns unfolded vs 9 tables / 30 columns folded —
 * the fold saves exactly 1 table + 1 column) from per-table primitives.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN; the SKS 7e ch.7 reduction rules are
 * absorbed, not copied (provenance: cs-db-sks7e-ch7, cs-db-gate-s9).
 * ================================================================== */

const c4B = {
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
const f4B = 'ui-sans-serif, system-ui, sans-serif'
const r4B = (v: number): number => Math.round(v * 10) / 10

const db4BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c4B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c4B.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4B(x)}" y="${r4B(y)}" font-family="${f4B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db4BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c4B.ink, w = 2, dash = '',
): string =>
  `<line x1="${r4B(x1)}" y1="${r4B(y1)}" x2="${r4B(x2)}" y2="${r4B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db4BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r4B(x)}" y="${r4B(y)}" width="${r4B(w)}" height="${r4B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const db4BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r4B(x)}" y="${r4B(y)}" width="${r4B(w)}" height="${r4B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const db4BArrow = (x1: number, y1: number, x2: number, y2: number, color = c4B.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 9, by = y2 - uy * 9
  const px = -uy, py = ux
  return db4BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r4B(x2)},${r4B(y2)} ${r4B(bx + px * 4)},${r4B(by + py * 4)} ${r4B(bx - px * 4)},${r4B(by - py * 4)}" fill="${color}"/>`
}

const db4BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* a mini table card: header band + column chips */
const db4BTitleTxt = (x: number, y: number, s: string, size = 11.5): string =>
  `<text x="${r4B(x)}" y="${r4B(y)}" font-family="${f4B}" font-size="${size}" fill="${c4B.white}" text-anchor="middle" font-weight="700">${s}</text>`

const db4BTableCard = (x: number, y: number, w: number, title: string, cols: string[], keySpan: number, color: string): string[] => {
  const out: string[] = []
  const headH = 26
  const colW = w / Math.max(cols.length, 1)
  out.push(db4BRrect(x, y, w, headH, 6, color, color, 1.6))
  out.push(db4BTitleTxt(x + w / 2, y + 18, title))
  out.push(db4BRrect(x, y + headH, w, 30, 4, c4B.panel, c4B.sep, 1.4))
  for (const [i, cc] of cols.entries()) {
    const cx = x + i * colW
    if (i > 0) out.push(db4BLine(cx, y + headH, cx, y + headH + 30, c4B.sep, 1))
    const underline = i < keySpan
    out.push(db4BTxt(cx + colW / 2, y + headH + 20, underline ? cc + ' ⎯' : cc, underline ? 10.5 : 10.5, underline ? c4B.slate : c4B.mid, 'middle', underline ? '700' : '600'))
  }
  return out
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the reduction pipeline */
const db4BFig1 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE REDUCTION PIPELINE: DRAWING FRAGMENTS IN, TABLES OUT', 13, c4B.slate, 'middle', '700'))
  // stage boxes
  p.push(db4BRrect(30, 60, 190, 120, 10, c4B.panel, c4B.slate, 2.2))
  p.push(db4BTxt(125, 84, '1 · THE DRAWING', 11.5, c4B.slate, 'middle', '700'))
  p.push(db4BTxt(125, 106, 'rectangles + diamonds', 10, c4B.mid))
  p.push(db4BTxt(125, 124, 'MEMBER — BORROWS — FILM', 9.5, c4B.mid))
  p.push(db4BTxt(125, 142, 'with due riding the diamond', 9.5, c4B.mid))
  p.push(db4BArrow(225, 120, 268, 120, c4B.teal, 2.4))
  p.push(db4BRrect(272, 60, 210, 120, 10, '#ffffff', c4B.teal, 2.2))
  p.push(db4BTxt(377, 84, '2 · THE RULE CARDS', 11.5, c4B.teal, 'middle', '700'))
  p.push(db4BTxt(377, 104, 'strong entity → own table', 9.8, c4B.mid))
  p.push(db4BTxt(377, 120, 'M:N → own table, pair key', 9.8, c4B.mid))
  p.push(db4BTxt(377, 136, 'multivalued → own table', 9.8, c4B.mid))
  p.push(db4BTxt(377, 152, 'derived → store nothing', 9.8, c4B.mid))
  p.push(db4BArrow(487, 120, 530, 120, c4B.amber, 2.4))
  p.push(db4BRrect(534, 60, 236, 120, 10, c4B.panel, c4B.amber, 2.2))
  p.push(db4BTxt(652, 84, '3 · THE TABLES', 11.5, c4B.amber, 'middle', '700'))
  for (const [i, row] of ['member (mid, name, city, …)', 'loan (mid, film, due)', 'member_phone (mid, phone)'].entries()) {
    p.push(db4BTxt(652, 108 + i * 20, row, 9.8, c4B.mid))
  }
  p.push(db4BTxt(400, 214, 'every rule card is mechanical — the craft is honest DRAWING first, then the rules run themselves', 11.5, c4B.mid))
  p.push(db4BTxt(400, 234, 'the club walks all nine cards in this lesson; the engine recomputes both route censuses from the table sums', 11.5, c4B.mid))
  return db4BSvg(800, 252, 'The reduction pipeline in three stages: the E-R drawing fragment, the rule cards that consume it, and the resulting tables member, loan and member phone', p)
}

/* Fig 2 — the M:N own-table craft */
const db4BFig2 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE M:N RULE: BORROWS BECOMES THE LOAN TABLE WITH THE PAIR KEY', 13, c4B.slate, 'middle', '700'))
  p.push(db4BRrect(40, 70, 110, 44, 6, c4B.panel, c4B.slate, 2.2))
  p.push(db4BTxt(95, 96, 'MEMBER', 11.5, c4B.ink, 'middle', '700'))
  p.push(`<polygon points="${r4B(240)},${r4B(58)} ${r4B(288)},${r4B(92)} ${r4B(240)},${r4B(126)} ${r4B(192)},${r4B(92)}" fill="#ffffff" stroke="${c4B.teal}" stroke-width="2"/>`)
  p.push(db4BTxt(240, 96, 'BORROWS', 10.5, c4B.teal, 'middle', '700'))
  p.push(db4BRrect(340, 70, 96, 44, 6, c4B.panel, c4B.slate, 2.2))
  p.push(db4BTxt(388, 96, 'FILM', 11.5, c4B.ink, 'middle', '700'))
  p.push(db4BLine(150, 86, 196, 88, c4B.slate, 2))
  p.push(db4BTxt(170, 80, 'M', 11, c4B.ink, 'middle', '700'))
  p.push(db4BLine(286, 88, 340, 88, c4B.slate, 2))
  p.push(db4BTxt(312, 80, 'N', 11, c4B.ink, 'middle', '700'))
  p.push(db4BTxt(240, 144, 'due ⌄', 10, c4B.mid, 'middle', '600'))
  p.push(db4BArrow(440, 92, 500, 92, c4B.amber, 2.4))
  p.push(db4BTxt(470, 82, 'rule 3', 10, c4B.amber, 'middle', '700'))
  // the loan table card
  p.push(db4BRrect(504, 54, 262, 96, 8, '#ffffff', c4B.teal, 2.2))
  p.push(db4BRrect(504, 54, 262, 26, 8, c4B.teal, c4B.teal, 1.6))
  p.push(db4BTitleTxt(635, 72, 'loan', 12))
  for (const [i, cc] of ['mid', 'film', 'due'].entries()) {
    const cx = 504 + i * 87.3
    p.push(db4BLine(cx, 80, cx, 150, c4B.sep, 1))
    p.push(db4BTxt(cx + 43, 96, cc, 11, i < 2 ? c4B.slate : c4B.mid, 'middle', i < 2 ? '700' : '600'))
    if (i < 2) p.push(db4BTxt(cx + 43, 114, 'key ⎯', 9, c4B.teal, 'middle', '700'))
    else p.push(db4BTxt(cx + 43, 114, 'descriptive', 9, c4B.mid, 'middle', '600'))
  }
  p.push(db4BTxt(635, 136, 'PK (mid, film) — the participant pair', 9.8, c4B.slate, 'middle', '700'))
  p.push(db4BTxt(400, 186, 'the union key: both sides are many, so the identity must span BOTH participant keys', 11.5, c4B.mid))
  p.push(db4BTxt(400, 206, 'the descriptive attribute rides the pair — one row per (member, film) pairing, exactly the shipped DDL', 11.5, c4B.mid))
  return db4BSvg(800, 226, 'The BORROWS diamond with its M and N letters converting to a loan table card whose mid and film columns are underlined as the key and due is the descriptive column', p)
}

/* Fig 3 — the multivalued split */
const db4BFig3 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE MULTIVALEUED SPLIT: PHONE LEAVES MEMBER AND GETS ITS OWN TABLE', 13, c4B.slate, 'middle', '700'))
  // member table
  for (const row of db4BTableCard(40, 60, 300, 'member', ['mid', 'name', 'city', 'joined_on'], 1, c4B.slate)) p.push(row)
  const members: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'], ['m2', 'Bala', 'Delhi'], ['m6', 'Farid', 'Pune'],
  ]
  for (const [i, r] of members.entries()) {
    const y = 124 + i * 26
    p.push(db4BRrect(40, y, 300, 26, 3, '#ffffff', c4B.sep, 1.2))
    for (const [j, v] of r.entries()) {
      p.push(db4BTxt(70 + j * 80, y + 17, v, 10, c4B.mid, 'middle', '600'))
    }
  }
  // the phone table
  p.push(db4BArrow(350, 120, 420, 120, c4B.blue, 2.4))
  p.push(db4BTxt(385, 110, 'rule 6', 10, c4B.blue, 'middle', '700'))
  for (const row of db4BTableCard(424, 60, 240, 'member_phone', ['mid', 'phone'], 2, c4B.blue)) p.push(row)
  const phones: [string, string][] = [['m1', '98…'], ['m1', '91…'], ['m2', '87…']]
  for (const [i, r] of phones.entries()) {
    const y = 124 + i * 26
    p.push(db4BRrect(424, y, 240, 26, 3, '#ffffff', c4B.sep, 1.2))
    p.push(db4BTxt(505, y + 17, r[0], 10, c4B.mid, 'middle', '600'))
    p.push(db4BTxt(590, y + 17, r[1], 10, c4B.mid, 'middle', '600'))
  }
  p.push(db4BTxt(400, 218, 'Ana holds two numbers, so member_phone holds two m1 rows — one value per row, the pair (mid, phone) as key', 11.5, c4B.mid))
  p.push(db4BTxt(400, 238, 'the fold is illegal: a phone column on member would silently keep only one of Ana\u2019s two numbers', 11.5, c4B.mid))
  return db4BSvg(800, 258, 'The multivalued split: the member table with columns mid name city joined_on next to the member_phone table holding two rows for m1, one per phone number', p)
}

/* Fig 4 — the fold-vs-own tradeoff board */
const db4BFig4 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE FOLD ARITHMETIC: 10 TABLES / 31 COLUMNS vs 9 TABLES / 30 COLUMNS', 13, c4B.slate, 'middle', '700'))
  // left: unfolded
  p.push(db4BRrect(40, 56, 340, 170, 10, c4B.panel, c4B.slate, 2.2))
  p.push(db4BTxt(210, 80, 'UNFOLDED — every set its own table', 12, c4B.slate, 'middle', '700'))
  const rowsL = [['member', '4'], ['member_phone', '2'], ['card', '3'], ['film', '4'], ['hall', '4'], ['caretaker', '2'], ['screening', '3'], ['loan', '3'], ['fee', '4'], ['companion', '2']]
  for (const [i, r] of rowsL.entries()) {
    const y = 94 + i * 22
    p.push(db4BTxt(70, y, r[0], 10.5, c4B.mid, 'start', '600'))
    p.push(db4BTxt(200, y, r[1] + ' cols', 10.5, c4B.mid, 'end', '600'))
  }
  p.push(db4BTxt(210, 330, '10 tables · 31 columns · no folding', 12, c4B.slate, 'middle', '700'))
  // right: folded
  p.push(db4BRrect(420, 56, 340, 170, 10, c4B.panel, c4B.teal, 2.2))
  p.push(db4BTxt(590, 80, 'FOLDED — the 1:1 card rides member', 12, c4B.teal, 'middle', '700'))
  const rowsR = [['member', '6'], ['member_phone', '2'], ['film', '4'], ['hall', '4'], ['caretaker', '2'], ['screening', '3'], ['loan', '3'], ['fee', '4'], ['companion', '2']]
  for (const [i, r] of rowsR.entries()) {
    const y = 94 + i * 22
    p.push(db4BTxt(450, y, r[0], 10.5, r[0] === 'member' ? c4B.teal : c4B.mid, 'start', r[0] === 'member' ? '700' : '600'))
    p.push(db4BTxt(580, y, r[1] + ' cols', 10.5, r[0] === 'member' ? c4B.teal : c4B.mid, 'end', r[0] === 'member' ? '700' : '600'))
  }
  p.push(db4BTxt(590, 330, '9 tables · 30 columns · card gone', 12, c4B.teal, 'middle', '700'))
  p.push(db4BArrow(384, 140, 416, 140, c4B.amber, 2.4))
  p.push(db4BTxt(400, 126, 'fold', 10, c4B.amber, 'middle', '700'))
  p.push(db4BTxt(400, 362, 'the honest delta: folding saves EXACTLY one table (card) and one column (card\u2019s own mid FK) — nothing else moves', 11.5, c4B.mid))
  p.push(db4BTxt(400, 382, 'the illegal folds: M:N (loan/screening/fee) and the multivalued phone NEVER fold — 4.3\u2019s phantoms show why', 11.5, c4B.mid))
  return db4BSvg(800, 402, 'Two side-by-side route boards: the unfolded route listing ten tables totalling 31 columns, and the folded route listing nine tables totalling 30 columns after card rides member', p)
}

/* Fig 5 — the final schema map */
const db4BFig5 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE CLUB\u2019S REDUCED SCHEMA: TEN TABLES AND THEIR REFERENCES', 13, c4B.slate, 'middle', '700'))
  const tables: Array<[string, number, number, string, string]> = [
    ['member', 30, 60, 'mid · name · city · joined_on', c4B.slate],
    ['member_phone', 230, 130, 'mid · phone', c4B.blue],
    ['card', 30, 160, 'mid · card_no · issued', c4B.teal],
    ['film', 300, 60, 'fid · title · genre · minutes', c4B.slate],
    ['hall', 560, 60, 'hid · hall · seats · cid', c4B.slate],
    ['caretaker', 680, 160, 'cid · name', c4B.slate],
    ['screening', 420, 200, 'fid · hid · hour', c4B.violet],
    ['loan', 160, 240, 'mid · film · due', c4B.violet],
    ['fee', 340, 300, 'mid · film · amount · paid_on', c4B.violet],
    ['companion', 600, 260, 'mid · name', c4B.blue],
  ]
  for (const [name, x, y, cols, col] of tables) {
    p.push(db4BRrect(x, y, 120, 44, 6, c4B.panel, col, 1.8))
    p.push(db4BTxt(x + 60, y + 18, name, 11, col, 'middle', '700'))
    p.push(db4BTxt(x + 60, y + 34, cols, 8.2, c4B.mid, 'middle', '600'))
  }
  // FK arrows (routed to dodge every label box)
  p.push(db4BArrow(150, 108, 228, 150, c4B.blue, 1.6))
  p.push(db4BTxt(168, 134, 'FK mid', 8.5, c4B.blue, 'middle', '700'))
  p.push(db4BArrow(404, 108, 448, 200, c4B.violet, 1.6, '4 3'))
  p.push(db4BTxt(408, 160, 'fid', 8.5, c4B.violet, 'middle', '700'))
  p.push(db4BArrow(636, 108, 484, 200, c4B.violet, 1.6, '4 3'))
  p.push(db4BTxt(580, 160, 'hid', 8.5, c4B.violet, 'middle', '700'))
  p.push(db4BArrow(150, 104, 168, 240, c4B.violet, 1.6, '4 3'))
  p.push(db4BTxt(196, 208, 'mid', 8.5, c4B.violet, 'middle', '700'))
  p.push(db4BArrow(346, 108, 232, 240, c4B.violet, 1.6, '4 3'))
  p.push(db4BTxt(310, 206, 'fid', 8.5, c4B.violet, 'middle', '700'))
  p.push(db4BTxt(400, 368, 'solid arrows are the foreign keys the reduction writes for you; the violet M:N tables carry pair or triple keys', 11.5, c4B.mid))
  return db4BSvg(800, 392, 'The full reduced schema map of ten tables with foreign key arrows from member_phone, screening, loan and fee back to their owners', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol Fig 1 — the weak-entity reduction cascade */
const db4BSol1 = (): string => {
  const p: string[] = []
  p.push(db4BRrect(40, 60, 120, 46, 6, c4B.panel, c4B.slate, 2.2))
  p.push(db4BTxt(100, 88, 'MEMBER', 12, c4B.ink, 'middle', '700'))
  p.push(`<polygon points="${r4B(260)},${r4B(56)} ${r4B(310)},${r4B(90)} ${r4B(260)},${r4B(124)} ${r4B(210)},${r4B(90)}" fill="none" stroke="${c4B.teal}" stroke-width="2"/>`)
  p.push(`<polygon points="${r4B(260)},${r4B(64)} ${r4B(298)},${r4B(90)} ${r4B(260)},${r4B(116)} ${r4B(222)},${r4B(90)}" fill="none" stroke="${c4B.teal}" stroke-width="1.6"/>`)
  p.push(db4BTxt(260, 94, 'BRINGS', 10.5, c4B.teal, 'middle', '700'))
  p.push(db4BRrect(360, 60, 140, 46, 6, c4B.panel, c4B.blue, 2.6))
  p.push(db4BRrect(366, 66, 128, 34, 5, 'none', c4B.blue, 1.5))
  p.push(db4BTxt(430, 88, 'COMPANION', 12, c4B.blue, 'middle', '700'))
  p.push(db4BLine(160, 84, 212, 86, c4B.slate, 2))
  p.push(db4BLine(310, 90, 360, 88, c4B.slate, 2))
  p.push(db4BArrow(500, 84, 560, 84, c4B.amber, 2.2))
  p.push(db4BTxt(530, 74, 'rule 2', 10, c4B.amber, 'middle', '700'))
  for (const row of db4BTableCard(560, 60, 210, 'companion', ['mid', 'name'], 2, c4B.blue)) p.push(row)
  p.push(db4BTxt(665, 118, 'the owner\u2019s key + the discriminator', 9.5, c4B.blue, 'middle', '600'))
  p.push(db4BTxt(400, 156, 'the double rectangle reduces to a table whose key is the OWNER\u2019S key plus the discriminator —', 11.5, c4B.mid))
  p.push(db4BTxt(400, 176, 'companion(mid, name), PK (mid, name); the identifying relationship itself stores nothing extra', 11.5, c4B.mid))
  return db4BSvg(800, 196, 'The weak entity COMPANION reducing to a companion table whose mid and name columns are both underlined as the key', p)
}

/* Sol Fig 2 — the illegal fold and its phantom */
const db4BSol2 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE ILLEGAL FOLD: PUTTING film\u2019s DUE ON member ADMITS PHANTOMS', 13, c4B.slate, 'middle', '700'))
  // member with illegal column
  for (const row of db4BTableCard(60, 60, 280, 'member + due (ILLEGAL)', ['mid', 'name', 'due'], 1, c4B.red)) p.push(row)
  const rows1: [string, string, string][] = [
    ['m1', 'Ana', '2026-03-01'], ['m2', 'Bala', '2026-03-05'],
  ]
  for (const [i, r] of rows1.entries()) {
    const y = 124 + i * 26
    p.push(db4BRrect(60, y, 280, 26, 3, '#ffffff', c4B.sep, 1.2))
    p.push(db4BTxt(100, y + 17, r[0], 10, c4B.mid, 'middle', '600'))
    p.push(db4BTxt(180, y + 17, r[1], 10, c4B.mid, 'middle', '600'))
    p.push(db4BTxt(255, y + 17, r[2], 9.5, c4B.mid, 'middle', '600'))
  }
  p.push(db4BTxt(400, 200, 'm1 holds Kantara AND Sahib — the column keeps ONE due and loses the other', 10.5, c4B.red, 'middle', '700'))
  // the phantom verdict
  p.push(db4BRrect(400, 60, 340, 118, 10, c4B.panel, c4B.red, 2.2))
  p.push(db4BTxt(570, 88, 'WHAT THE FOLD ADMITS', 11.5, c4B.red, 'middle', '700'))
  p.push(db4BTxt(570, 112, 'the second borrowing vanishes from the store —', 10, c4B.mid))
  p.push(db4BTxt(570, 130, 'no row records (m1, Sahib), no due for it, and', 10, c4B.mid))
  p.push(db4BTxt(570, 148, 'every later query about it reads a phantom:', 10, c4B.mid))
  p.push(db4BTxt(570, 166, 'the club paid a fee for a loan it cannot name', 10, c4B.mid))
  p.push(db4BTxt(400, 226, 'the rule stands: M:N keeps its own table keyed by the pair — the fold is not a tradeoff, it is a lie', 11.5, c4B.slate, 'middle', '700'))
  return db4BSvg(800, 250, 'An illegal member-plus-due table keeping one due per member beside a red verdict panel explaining the phantom borrowing the fold loses', p)
}

/* Sol Fig 3 — the genre relocation */
const db4BSol3 = (): string => {
  const p: string[] = []
  p.push(db4BTxt(400, 26, 'THE GENRE RELOCATION: loan LOSES A COLUMN, film GAINS ONE', 13, c4B.slate, 'middle', '700'))
  // before
  p.push(db4BTxt(200, 58, 'SHIPPED ch.3 (hand-made)', 11, c4B.mid, 'middle', '700'))
  for (const row of db4BTableCard(40, 70, 320, 'loan', ['mid', 'film', 'genre', 'due'], 2, c4B.slate)) p.push(row)
  p.push(db4BTxt(200, 130, '4 columns — genre rides the pair', 10, c4B.mid))
  // after
  p.push(db4BTxt(600, 58, 'REDUCED 4.2 (drawn first)', 11, c4B.teal, 'middle', '700'))
  for (const row of db4BTableCard(440, 70, 280, 'loan', ['mid', 'film', 'due'], 2, c4B.teal)) p.push(row)
  p.push(db4BTxt(600, 130, '3 columns — the pair plus due', 10, c4B.mid))
  p.push(db4BArrow(370, 96, 430, 96, c4B.amber, 2.4))
  p.push(db4BTxt(400, 86, 'move', 10, c4B.amber, 'middle', '700'))
  // film gains
  for (const row of db4BTableCard(440, 160, 280, 'film', ['fid', 'title', 'genre', 'minutes'], 1, c4B.teal)) p.push(row)
  p.push(db4BTxt(600, 220, 'genre is a FILM fact: Kantara is action', 10, c4B.teal, 'middle', '600'))
  p.push(db4BTxt(200, 220, 'shipped film had no genre column', 10, c4B.mid, 'middle', '600'))
  p.push(db4BTxt(400, 258, 'the honest test from 4.1 decides: genre is true of the film whether or not anyone borrows it —', 11.5, c4B.mid))
  p.push(db4BTxt(400, 278, 'so the reduction relocates it, and the arithmetic closes: loan 4\u21923, film 3\u21924, total columns unchanged', 11.5, c4B.mid))
  return db4BSvg(800, 298, 'Before and after boards: the shipped four-column loan table with genre, the arrow to the reduced three-column loan, and the film table gaining the genre column', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonDb4B: Lesson = {
  id: 'db-reducing-er-to-relations',
  number: '4.2',
  title: 'Reducing Diagrams to Relations',
  concepts: [
    'E-R to relational reduction', 'union key', 'foreign key placement',
    'multivalued attribute split', 'weak entity reduction', 'fold arithmetic',
  ],
  objectives: [
    'Reduce any strong entity set to a table with its key attribute as primary key.',
    'Reduce an M:N relationship to its own table keyed by the participant pair.',
    'Apply the fold rules: 1:1 folds either side, 1:N folds into the many side, M:N never folds.',
    'Split a multivalued attribute into its own table and refuse the illegal fold.',
    'Recompute the club\u2019s two route censuses (10/31 unfolded, 9/30 folded) from per-table column counts.',
  ],
  prerequisites: ['db-er-model-cardinality', 'db-relational-algebra-proved'],
  sources: ['cs-db-sks7e-ch7', 'cs-db-gate-s9'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 4.1 left the club holding an honest drawing: five entity sets, five relationship sets, every cardinality and participation priced on a business witness. A drawing, however, cannot hold a row. This lesson walks the drawing through the reduction — the mechanical recipe that converts every fragment of the sketch into a relational table, the craft chapter 2 defined and chapter 3 declared by hand. The recipe is short enough to memorise (nine rule cards) and honest enough to audit: after every card, the arithmetic must close, and this lesson\u2019s engine recomputes every column count from per-table primitives so no number rides on trust.',
    },
    {
      kind: 'para',
      text: 'The club\u2019s full reduction prices out to two routes, and both must be computed before any DDL is typed. The UNFOLDED route gives every set its own table: ten tables carrying thirty-one columns. The FOLDED route applies the one legal fold — the 1:1 card table rides into member — and lands at nine tables carrying thirty columns. The delta is exact: one table and one column, nothing else. The lesson closes with the comparison table against the shipped ch.3 DDLs, where the reduction reproduces loan and fee exactly and upgrades the schema in one honest place — the genre relocation.',
    },
    { kind: 'figure', caption: 'The reduction pipeline: drawing fragments enter, the nine rule cards consume them, tables leave. The craft is honest drawing first; the cards then run themselves.', svg: db4BFig1() },
    { kind: 'heading', text: 'Rule One and Two: Entity Sets Become Tables' },
    {
      kind: 'para',
      text: 'A **strong entity set** reduces to a table of its own: one column per simple attribute, the key attribute as primary key. MEMBER reduces to member(mid, name, city, joined_on) with mid as the key — four columns, the set\u2019s four attributes, nothing invented. FILM reduces to film(fid, title, genre, minutes) and HALL to hall(hid, hall, seats, cid), where the fourth column is rule five\u2019s foreign key and arrives below. The composite address flattens on the way in: whatever parts the drawing showed (street, city, pin) become columns directly, because the relational model\u2019s ch.2 honesty allows no nested structure inside a cell.',
    },
    {
      kind: 'para',
      text: 'A **weak entity set** reduces to a table that borrows its identity — rule two. COMPANION reduces to companion(mid, name): the owner\u2019s key mid arrives as a column (and a foreign key), the discriminator name arrives as a column, and the PAIR becomes the primary key. The identifying relationship BRINGS itself stores nothing extra — every fact it carried (which member brought which guest) lives in companion\u2019s rows already. The double rectangle\u2019s promise survives the reduction intact: no companion row can exist without its mid, because the key would be incomplete.',
    },
    { kind: 'figure', caption: 'The weak-entity reduction: the double-outlined COMPANION becomes companion(mid, name) with the pair as key — the owner\u2019s key plus the discriminator, exactly as 4.1\u2019s weak-identification formula promised.', svg: db4BSol1() },
    { kind: 'heading', text: 'Rule Three: the M:N Relationship Keeps Its Own Table' },
    {
      kind: 'para',
      text: 'The M:N rule is the reduction\u2019s spine, and 4.1\u2019s fold derivation proved it. A many-to-many relationship reduces to its OWN table: one column for each participant\u2019s key, one column per descriptive attribute, and the union of the participant keys as the primary key. BORROWS reduces to loan(mid, film, due) with primary key (mid, film) — the exact table ch.3 declared, now derived rather than guessed. SCREENS reduces to screening(fid, hid, hour) with the TRIPLE as key — the hour rides the key because one film may play one hall twice in an evening. SETTLES reduces to fee(mid, film, amount, paid_on) with the pair as key and two descriptive columns.',
    },
    { kind: 'figure', caption: 'The M:N craft: BORROWS\u2019s diamond becomes the loan table; mid and film are underlined as the pair key, due rides as the descriptive column. The shipped DDL was this rule executed by hand.', svg: db4BFig2() },
    {
      kind: 'derivation',
      title: 'The union-key arithmetic, priced column by column',
      statement: 'Three M:N relationships reduce on the club; each carries its own key shape. Compute every table\u2019s column count from the participants plus the descriptions.',
      steps: [
        { label: 'BORROWS', formula: '|loan| = |key(MEMBER)| + |key(FILM)| + |{due}| = 1 + 1 + 1 = 3', explanation: 'mid and film are the two participant keys; the descriptive due adds one — three columns, pair key.' },
        { label: 'SCREENS', formula: '|screening| = |key(FILM)| + |key(HALL)| + |{hour}| = 1 + 1 + 1 = 3', explanation: 'fid, hid, hour — and because hour distinguishes same-hall repeat screenings, the full triple is the key.' },
        { label: 'SETTLES', formula: '|fee| = |key(MEMBER)| + |key(FILM)| + |{amount, paid_on}| = 1 + 1 + 2 = 4', explanation: 'the pair (mid, film) keys the row; amount and paid_on ride as descriptions — the shipped fee DDL\u2019s four columns.' },
        { label: 'the cross-check', formula: '3 + 3 + 4 = 10 \\text{ columns across the three M:N tables}', explanation: 'the three relationship tables carry ten of the schema\u2019s thirty-one columns — a third of the whole design lives in the diamonds.' },
      ],
      result: 'the M:N trio reduces to loan 3, screening 3, fee 4 — ten columns, each key the union of its participants\u2019 keys plus its descriptions',
    },
    { kind: 'heading', text: 'Rules Four and Five: the Fold Law and the FK Placement' },
    {
      kind: 'para',
      text: 'Rules four and five decide where a relationship\u2019s foreign keys live, and they are where designs go wrong. Rule four, the **fold law** for 1:1: the relationship needs no table of its own — pick either participant and move the OTHER\u2019s key across as a foreign key. The club\u2019s HOLDS(Member, Card) folds the card into member: card_no and issued ride member\u2019s row, the card table disappears, and the schema saves one table. The fold is optional — the unfolded route keeps card(mid, card_no, issued) and is equally honest; the club folds for economy and pays for it in independence (a member without a card yet must carry nulls, or wait). Rule five, the **FK placement** for 1:N: the foreign key ALWAYS goes on the many side — CARES\u2019s cid rides hall(hid, hall, seats, cid). This is not a fold at all: the rule is the N-side placement, and it applies in BOTH routes, which is why the unfolded hall already carries four columns.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The two illegal folds',
      text: 'No M:N relationship ever folds: a due column on member would keep one due while the club holds several — the fold derivation of 4.1 priced it. No multivalued attribute ever folds either: a phone column would keep one of Ana\u2019s two numbers. The folds that remain legal are exactly the 1:1\u2019s either-side move; everything else is its own table. 4.3 counts what the illegal fold admits — phantom rows the club never witnessed.',
    },
    { kind: 'figure', caption: 'The illegal fold priced: a member-plus-due table keeps one due per member and silently loses the second borrowing — the phantom the honest loan table never admits.', svg: db4BSol2() },
    { kind: 'heading', text: 'Rule Six: the Multivalued Split' },
    {
      kind: 'para',
      text: 'Rule six gives the multivalued attribute its own table: member_phone(mid, phone), two columns, the PAIR as primary key. Ana holds two numbers, so the table holds two m1 rows — one value per row, which is the relational model\u2019s atomic-cell honesty turned into schema design. The split\u2019s cost is a join whenever the club wants a member with her numbers; the split\u2019s prize is that no number ever silently vanishes. The derived attribute gets the mirror rule — rule eight stores it NOWHERE — and the composite address\u2019s flattening was rule seven, already paid on the way into member.',
    },
    { kind: 'figure', caption: 'The multivalued split: member keeps its four columns; member_phone(mid, phone) takes the phones, one row per value, the pair as key. Ana\u2019s two numbers become two honest rows.', svg: db4BFig3() },
    {
      kind: 'algorithm',
      title: 'The nine-card reduction recipe',
      note: 'run the cards in order against any honest drawing; every card either moves a fact or writes a table — the recipe terminates because the drawing is finite',
      lines: [
        { code: 'for each strong entity set E:', note: 'rules 1 + 7 — one table, flattened composite columns, E\u2019s key as PK' },
        { code: '  create table E with one column per simple or flattened attribute' },
        { code: 'for each weak entity set W owned by O:', note: 'rule 2 — owner key + discriminator, the pair as PK' },
        { code: '  create table W with key(O) + discriminator(W), PK = key(O) + disc(W)' },
        { code: 'for each M:N relationship R(A, B) with descriptions D:', note: 'rule 3 — the union key table; M:N never folds' },
        { code: '  create table R with key(A) + key(B) + D, PK = key(A) + key(B) [+ descriptive-key parts]' },
        { code: 'for each 1:N relationship R(A one, B many):', note: 'rule 5 — FK on the many side; never a relationship table' },
        { code: '  add key(A) as a FK column on B\u2019s table' },
        { code: 'for each 1:1 relationship R(A, B):', note: 'rule 4 — the one legal fold; either side, or keep the own table' },
        { code: '  EITHER fold key(B) + R\u2019s descriptions into A\u2019s table  OR create table R' },
        { code: 'for each multivalued attribute M of E:', note: 'rule 6 — the split; M never folds into E\u2019s table' },
        { code: '  create table E_M with key(E) + M, PK = the pair' },
        { code: 'for each derived attribute:', note: 'rule 8 — store nothing; compute from the source' },
        { code: '  store only its source attribute; compute on demand' },
        { code: 'for each remaining relationship with descriptive attributes at 1:1 or 1:N:', note: 'rule 9 — descriptions ride the folded side or the FK side' },
        { code: '  add D as columns on the side that already carries the FK' },
      ],
    },
    { kind: 'heading', text: 'The Two Route Censuses, Computed' },
    {
      kind: 'para',
      text: 'Run the recipe over 4.1\u2019s census and count. The UNFOLDED route: member 4 (mid, name, city, joined_on), member_phone 2, card 3, film 4, hall 4, caretaker 2, screening 3, loan 3, fee 4, companion 2 — ten tables, thirty-one columns. The FOLDED route applies rule four once: member grows to six (card_no and issued ride in), the card table vanishes — nine tables, thirty columns. The delta is one table and one column, and it is worth pausing on WHY a fold saves a column at all: card\u2019s own mid foreign key is absorbed into the row it already points at, while its two data columns simply move house. The engine below recomputes both sums from the per-table primitives; no census in this lesson rides on assertion.',
    },
    {
      kind: 'table',
      caption: 'The club\u2019s reduction census — every route computed from per-table column counts.',
      head: ['Table', 'Columns', 'Route', 'Key'],
      rows: [
        ['member', '4 (or 6 folded)', 'both', 'mid'],
        ['member_phone', '2', 'both', '(mid, phone)'],
        ['card', '3', 'unfolded only', 'mid'],
        ['film', '4', 'both', 'fid'],
        ['hall', '4 (carries the rule-5 FK cid)', 'both', 'hid'],
        ['caretaker', '2', 'both', 'cid'],
        ['screening', '3', 'both', '(fid, hid, hour)'],
        ['loan', '3', 'both', '(mid, film)'],
        ['fee', '4', 'both', '(mid, film)'],
        ['companion', '2', 'both', '(mid, name)'],
        ['UNFOLDED TOTAL', '10 tables · 31 columns', '—', '—'],
        ['FOLDED TOTAL', '9 tables · 30 columns', 'the 1:1 fold', '—'],
      ],
    },
    { kind: 'figure', caption: 'The fold arithmetic side by side: ten tables and thirty-one columns unfolded against nine tables and thirty columns folded — the honest delta of exactly one table and one column.', svg: db4BFig4() },
    { kind: 'heading', text: 'The Schema Map and the Shipped-DDL Reckoning' },
    {
      kind: 'para',
      text: 'Drawn as a map, the reduced schema shows its architecture: the three strong-entity tables anchor the design, the M:N tables hang between them carrying the pair and triple keys, and the small tables — member_phone, companion, card, caretaker — ring the edge with their borrowed keys. The foreign keys the reduction writes are exactly the arrows ch.3 declared by hand: loan\u2019s mid references member, fee\u2019s pair references both owners. What the reduction ADDS is honest architecture the hand-made DDL lacked: film finally carries genre, screening finally knows WHICH film played, and hall finally names its caretaker.',
    },
    { kind: 'figure', caption: 'The club\u2019s reduced schema: ten tables and their foreign-key arrows. The violet M:N tables carry the pair and triple keys; the blue tables carry borrowed keys.', svg: db4BFig5() },
    {
      kind: 'table',
      caption: 'The reckoning against the shipped ch.3 DDLs — where the drawing agrees, and the one place it upgrades.',
      head: ['Shipped DDL (ch.3)', 'The reduction\u2019s verdict', 'The delta'],
      rows: [
        ['member(mid, name, city) PK mid', 'reproduced, plus joined_on', '+1 column — the derived years_in_club\u2019s source'],
        ['loan(mid, film, genre, due) PK (mid, film)', 'reproduced MINUS genre', 'loan 4 → 3; genre moves to film'],
        ['fee(mid, film, amount, paid_on) PK (mid, film)', 'reproduced exactly', '0 — the M:N rule already knew this table'],
        ['screening(hall, hour) — the toy row', 'UPGRADED', 'screening(fid, hid, hour): the design knows which film played'],
        ['no phone, companion, card, caretaker tables', 'ADDED', 'the four tables the honest drawing demanded'],
      ],
    },
    {
      kind: 'example',
      title: 'Price the genre relocation end to end',
      steps: [
        'Take 4.1\u2019s test: genre is true of the FILM — Kantara is action whether or not anyone borrows it.',
        'Now, the shipped loan carries genre inside the pair table: the fact is stored once per borrowing, and two borrowings of one film can disagree.',
        'So, the reduction relocates genre to film(fid, title, genre, minutes): stored once, keyed by the film\u2019s own identity.',
        'Check the arithmetic: loan drops from 4 columns to 3, film rises from 3 to 4 — the total across the two tables is unchanged.',
        'Hence the relocation is not an extra cost but an honesty gain: one fact, one home, no disagreement — and the loan table\u2019s meaning narrows to exactly what a borrowing is.',
      ],
      answer: 'loan 4\u21923, film 3\u21924 — the same total columns with the fact stored once where it belongs.',
    },
    {
      kind: 'para',
      text: 'The reckoning closes the lesson\u2019s craft: the reduction is not a formality that rubber-stamps the hand-made DDL — it is the audit that catches what hand-making missed. ch.3\u2019s loan carried a column that belonged elsewhere; ch.3\u2019s screening could not say which film played; nothing anywhere remembered phones, guests, cards or caretakers. Nine rule cards and two computed censuses later, the club\u2019s schema is machine-derived from an honest drawing, every key priced, every fold argued. 4.3 interrogates the choices the recipe left open — entity versus attribute, binary versus ternary, the null\u2019s price — and then the chapter closes.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the exams live',
      text: 'GATE\u2019s section 9 pairs the ER-model line with the relational-model line, and the bridge between them IS this lesson: every year\u2019s paper asks some version of "reduce this E-R diagram to tables and give the keys". UGC-NET\u2019s unit 4 follows the diagram question with the constraint question — which columns become foreign keys, which pairs become primary keys. University papers grade the recipe on a small world exactly like the exercises below. The exam\u2019s marking scheme is the recipe\u2019s own checklist: one mark per correctly-keyed table.',
    },
    { kind: 'heading', text: 'The Reduction in the Exam Room' },
    {
      kind: 'para',
      text: 'The exam asks the reduction in one standard form: a drawing of a small world — a library, a clinic, a hostel — and the instruction "convert to tables and state the keys". The marking scheme is the recipe\u2019s own checklist read top to bottom, and practising the ORDER of the marks is as valuable as knowing the cards. The club\u2019s rehearsal below walks the mark scheme in the order most papers award it; each line names the mark, the card that earns it, and the club witness that proves the card ran.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the entity marks — one per correctly reduced strong set with its own key: member (mid), film (fid), hall (hid), caretaker (cid); the examiner looks for flattened composites and no invented columns;',
        'the weak-set mark — the owner key present, the discriminator present, the PAIR declared as PK: companion(mid, name); half the mark if the owner key arrives but the pair is not declared;',
        'the M:N marks — one per relationship table with the union key: loan (mid, film), screening (fid, hid, hour), fee (mid, film); the descriptive attributes must ride the table, and the surrogate reflex costs the mark;',
        'the placement mark — the 1:N foreign key on the many side: cid in hall; a cares table here loses the mark AND a table;',
        'the fold mark — the 1:1 either folded (member 6 columns, no card table) or kept unfolded (card 3 columns); EITHER earns the mark, but the chosen route must be stated and counted;',
        'the split mark — the multivalued attribute in its own pair-keyed table: member_phone(mid, phone); a phone1/phone2 pair of columns loses it;',
        'the audit marks — the final totals: 10 tables and 31 columns unfolded, 9 and 30 folded, and the constraint list (pair uniqueness, referential integrity, the owner cascade, the never-dropped source); papers award these last marks precisely because most candidates never count.',
      ],
    },
    {
      kind: 'para',
      text: 'Two further habits convert rehearsal into marks. First, DRAW the reduced schema as a map before writing DDL: the examiner reads the foreign-key arrows, and a missing arrow is visible in three seconds while a missing clause hides in a paragraph. Second, answer the key question FIRST on every table — "what identifies a row here?" — because every other verdict (the fold, the split, the placement) follows from the key\u2019s shape. The club\u2019s exercises below grade themselves on exactly this discipline: every solution states the key before it counts the columns, and every total closes arithmetically.',
    },
    {
      kind: 'para',
      text: 'One rehearsal habit deserves its own sentence: the club grades itself on the ORACLE answers — the reduced DDLs ch.3 already shipped. When the recipe reproduces fee exactly, the club knows the recipe and the hand agreed; when the recipe relocates genre, the club knows the hand was wrong by one column and now knows WHY. Practising against shipped answers converts every exercise from a blank page into an audit, and the audit habit is the chapter\u2019s real exam training: the L4 reconciliation below grades itself against the two route censuses, the way this lesson\u2019s engine grades the prose against the pins.',
    },
    {
      kind: 'para',
      text: 'The reduction\u2019s exam presence extends beyond the conversion question. The constraint question ("what does this schema enforce?") is the recipe read as a constraint list. The anomaly question ("what would go wrong if we folded X?") is the illegal-fold arithmetic. The design question ("why does screening key on the triple?") is the union-key derivation with a promoted description. One recipe, four question forms — which is the quiet argument of this whole chapter: the craft is small enough to carry into the hall and rich enough to answer whatever the paper does with it.',
    },
    {
      kind: 'para',
      text: 'A closing observation ties 4.2 back to the book\u2019s spine: the recipe\u2019s outputs are the same tables ch.2\u2019s relational algebra worked over and ch.3\u2019s SQL declared. Nothing in those chapters needed the E-R model to EXIST — the algebra joins whatever rows there are, the DDL declares whatever columns are named — but everything in them needed the tables to be RIGHT. The reduction is where that rightness is manufactured: pair keys from honest cardinalities, foreign keys from honest placements, splits from honest attribute kinds. The reader who can run the nine cards can now look at any create table statement and see the drawing it came from — and, more often than not, the drawing it should have come from. That reading habit — schema as evidence of design — is the exam-room skill no cramming replaces.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Reduction', def: 'the mechanical recipe converting an E-R drawing into relational tables — nine rule cards, each auditable.' },
        { term: 'Union key', def: 'an M:N relationship table\u2019s primary key: the union of the participants\u2019 keys (plus descriptive key parts such as hour).' },
        { term: 'Fold', def: 'the 1:1 economy move: one participant\u2019s key and the descriptions ride the other\u2019s table, saving one table and its FK column.' },
        { term: 'Multivalued split', def: 'rule six: a multivalued attribute gets its own table keyed by the pair (owner key, value) — never a fold.' },
        { term: 'Weak reduction', def: 'rule two: a weak set\u2019s table is keyed by the owner\u2019s key plus the discriminator; the identifying relationship stores nothing extra.' },
        { term: 'Derived storage', def: 'rule eight: a derived attribute stores zero columns — only its source is kept and the value is computed on demand.' },
      ],
    },
    { kind: 'formula', name: 'The nine cards', latex: '\\text{strong} \\to T;\\; \\text{weak} \\to T(\\text{owner key} + \\text{disc});\\; M{:}N \\to T(\\text{union key});\\; 1{:}N \\to \\text{FK on } N', note: 'the recipe\u2019s first half — entity tables, the weak cascade, the M:N own-table, the N-side FK' },
    { kind: 'formula', name: 'The fold delta', latex: '\\Delta = T_{\\text{unfolded}} - T_{\\text{folded}} = 1 \\text{ table},\\; 1 \\text{ column}', note: 'the club\u2019s exact arithmetic: 10 tables / 31 columns minus the card fold = 9 / 30' },
    { kind: 'formula', name: 'Union-key size', latex: '|T_R| = |k_A| + |k_B| + |D|', note: 'loan: 1+1+1 = 3; screening: 1+1+1 = 3 (triple key); fee: 1+1+2 = 4' },
    { kind: 'formula', name: 'Multivalued split', latex: 'T_{E.M}(\\text{key}(E), M),\\; \\text{PK} = (\\text{key}(E), M)', note: 'member_phone(mid, phone) — one row per value; the fold is illegal' },
    { kind: 'heading', text: 'Running the Cards in Order: Two Pitfalls the Recipe Pre-empts' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Reduction',
      text: 'the mechanical recipe that converts an E-R drawing into relational tables: one table per strong entity set, one per weak set with the owner\u2019s key in it, one per M:N relationship, one per multivalued attribute — and foreign keys placed on the N side of every 1:N, with the 1:1\u2019s fold as the single economy move. Nine cards, run in order, each auditable by counting columns.',
    },
    {
      kind: 'para',
      text: 'The first pitfall is ORDER. A designer who folds the 1:1 before reducing the M:N relationships will "helpfully" leave due columns lying around and then discover the fold is blocked. The recipe\u2019s order is not bureaucracy — it is a dependency order: entity tables first (rules one, two), because every later card writes a foreign key INTO them; M:N tables next (rule three), because they are self-contained; the 1:N placement after (rule five), because it modifies entity tables that now exist; the 1:1 fold last of the structural cards (rule four), because folding into member only makes sense once member\u2019s final shape is known; the multivalued and derived cards close (rules six, eight) because they only move facts, never keys. Run in order, the recipe never asks a card to modify a table that does not yet exist.',
    },
    {
      kind: 'para',
      text: 'The second pitfall is the SURROGATE reflex — the habit of giving every reduced table an id column "for safety". The reflex is wrong here for a precise reason: the reduction\u2019s whole product is honest keys. The loan table\u2019s (mid, film) IS the identity the club already declared; a surrogate id would duplicate it, slow every join, and — worse — permit two rows with the same member and film under different ids, the duplicate the pair key exists to refuse. The exam\u2019s marking scheme reflects this: a reduced table with a surrogate where a natural key exists loses the key mark. The one defensible surrogate (4.2\u2019s L5 exercise) rides BESIDE a unique constraint, never instead of one.',
    },
    {
      kind: 'para',
      text: 'A third habit worth naming — the audit reflex — closes the section. After every card, COUNT: columns against attributes, keys against the drawing\u2019s underlines, foreign keys against the diamonds. The two route censuses (ten tables and thirty-one columns unfolded; nine and thirty folded) are the club\u2019s audit totals, and the engine recomputes them from per-table primitives precisely so that no count rides on assertion. The same audit closes the shipped-DDL reckoning below — where the recipe reproduces two of ch.3\u2019s tables exactly, and where it upgrades.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the recipe can be mechanical at all',
      text: 'because 4.1 did the judgment work. Every card in the recipe consumes a decision the drawing already made: the cardinality letters decide rule three versus four versus five; the attribute kinds decide rules six through eight; the weak machinery decides rule two. The recipe is mechanical BECAUSE the drawing was honest — automation here is the reward for care there, which is why no step of this lesson could have run before 4.1\u2019s census was priced.',
    },
    {
      kind: 'example',
      title: 'Reduce the ternary SITS(Member, Hall, Hour) with the recipe\u2019s M:N card extended',
      steps: [
        'Take the participants: MEMBER (key mid), HALL (key hid), and the HOUR value — three legs into one diamond.',
        'Now, run the M:N card extended to degree three: one column per participant key plus one per descriptive attribute.',
        'So, sits(mid, hid, hour) — three columns, and because every leg is "many" and no descriptive attribute exists beyond hour itself, the TRIPLE is the key.',
        'Check against 4.3\u2019s phantom census: the ternary stores exactly the witnessed triples — (m1, Alpha, 6) is one row, and the eight-combination phantom never enters.',
        'Hence the recipe scales by degree: an n-ary relationship reduces to a table keyed by its n participant keys (plus promoted descriptions) — the same card, one more leg.',
      ],
      answer: 'sits(mid, hid, hour), PK the triple — the M:N card extended by one leg.',
    },
    {
      kind: 'para',
      text: 'The order discipline also explains why the recipe TERMINATES and why its output is unique. Each card consumes one fragment of the drawing — a set, a relationship, an attribute kind — and writes tables or columns; the drawing is finite, so the cards run out, and because every fragment is consumed exactly once, no two runs of the recipe can disagree about WHICH tables exist. What the recipe leaves open (the fold\u2019s direction, the surrogate reflex, the route choice) is precisely the judgment list 4.3 walks — the recipe\u2019s determinism is what makes the design issues WORTH arguing, because nothing else is left to taste.',
    },
    {
      kind: 'para',
      text: 'One more audit habit serves the exams directly: NAME the constraint each card implies. Rule three\u2019s table implies the pair-uniqueness constraint (no second (m1, Kantara) row); rule five\u2019s FK implies referential integrity (no cid in hall that no caretaker owns — the shipped loan\u2019s m9 insert refusal, now derived); rule two\u2019s weak table implies the owner-cascade (a companion row without its member is unkeyable); rule eight implies the source column is never dropped. When a GATE question asks "which constraints does this reduction imply?", the answer sheet is the recipe itself read as a constraint list — one implication per card, each machine-checkable, each already priced on the club.',
    },
    {
      kind: 'para',
      text: 'The chapter\u2019s remaining judgment calls now have their stage. The recipe produced tables; it did not decide whether genre BELONGED to film (4.1\u2019s test did), whether the 1:1 SHOULD fold (the route census prices it), or whether the ternary SITS earns its table (4.3\u2019s phantom census decides with numbers). What the recipe DID decide — mechanically, auditably, once — is everything about keys and placement: ten tables\u2019 worth of structure that no designer may silently reshape. The craft\u2019s division of labour is the lesson\u2019s closing thought: the drawing judges, the recipe builds, and the next lesson audits the residue with numbers.',
    },
    {
      kind: 'quiz',
      title: 'Self-check 4.2',
      items: [
        {
          q: 'A strong entity set reduces to which table shape?',
          options: [
            'one table; one column per simple or flattened attribute; the key attribute as PK',
            'one table with every attribute in one text column',
            'no table until a relationship touches it',
            'two tables: one for the key, one for the rest',
            'a table only if the entity set is weak',
          ],
          answer: 0,
          explain: 'rule one plus rule seven: strong set → own table, composite attributes flattened, the key attribute as PK. The wrong shapes either break atomic cells or invent splits the drawing never priced.',
        },
        {
          q: 'BORROWS(Member, Film) carries the descriptive due. What is the reduced table?',
          options: [
            'member(mid, name, city, joined_on, due) — folded into the member side',
            'loan(mid, film, due), PK (mid, film) — its own table with the union key',
            'film(fid, title, genre, minutes, due) — folded into the film side',
            'no table: due lives in the drawing only',
            'borrows(id, mid, film, due) with a surrogate id key',
          ],
          answer: 1,
          explain: 'M:N keeps its own table keyed by the participant pair. The folds are illegal (4.1\u2019s derivation) and the surrogate id hides the honest pair key the shipped DDL already declared.',
        },
        {
          q: 'HOLDS(Member, Card) is 1:1 and the club folds the card into member. What is the EXACT saving?',
          options: [
            'one table and one column — the card table vanishes and its own mid FK is absorbed',
            'two tables and four columns',
            'one table and two columns',
            'no saving: folding only renames columns',
            'one column only',
          ],
          answer: 0,
          explain: 'the fold arithmetic: card(mid, card_no, issued) disappears (−1 table) and member grows by card_no + issued while the absorbed FK column is the delta — 10/31 → 9/30. The engine recomputes both sums.',
        },
        {
          q: 'CARES joins CARETAKER (one) to HALL (many). Where does the reduction put the foreign key?',
          options: [
            'a cares table with both keys',
            'hid becomes a column of caretaker',
            'both tables carry both keys',
            'the FK lives in the drawing only',
            'cid becomes a column of hall — the FK rides the many side',
          ],
          answer: 4,
          explain: 'rule five: 1:N places the FK on the MANY side (hall), in BOTH routes — it is placement, not a fold. A cares table would duplicate what the FK column already says.',
        },
        {
          q: 'Ana holds two phone numbers. Why is member_phone(mid, phone) with PK (mid, phone) the ONLY honest reduction?',
          options: [
            'because phone numbers are private',
            'because mid is varchar(4)',
            'because a column holds one value: folding would keep one number and lose the other — the multivalued fold is illegal',
            'because phones change often',
            'because member already has four columns',
          ],
          answer: 2,
          explain: 'rule six: the split gives one row per value. The fold would silently discard Ana\u2019s second number — the same phantom the illegal M:N fold admits. Column width and privacy are folklore, not reasons.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 4.2 — graded from rule recall to full-schema reduction',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State the reduced table for COMPANION (weak, owner MEMBER, discriminator name) and its primary key.',
              solution: [
                'Sol. Split: rule two names the columns.',
                'Take the owner\u2019s key: mid arrives as a column and a foreign key.',
                'Now, the discriminator: name arrives as the second column.',
                'Hence companion(mid, name) with PK (mid, name) — the borrowed identity made mechanical.',
              ],
              answer: 'companion(mid, name), PK (mid, name)',
            },
            {
              q: 'How many columns does the reduced loan table carry, and what is its key?',
              solution: [
                'Sol. Split: count participants and descriptions.',
                'Take the participants: MEMBER\u2019s key (1 column) and FILM\u2019s key (1 column).',
                'Now, the descriptive attribute: due adds 1.',
                'Hence loan carries 1 + 1 + 1 = 3 columns with PK (mid, film).',
              ],
              answer: '3 columns; PK (mid, film)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Why does the reduced screening table key on the TRIPLE (fid, hid, hour) rather than the pair (fid, hid)?',
              solution: [
                'Sol. Split: test the pair against the club\u2019s own evenings.',
                'Take the pair: (Kantara, Alpha) identifies "Kantara in Alpha" — but the hall may run Kantara at 6 AND at 8.',
                'Now, two screenings with the same pair would collide on the key.',
                'So, the descriptive hour must ride the key to keep rows distinct.',
                'Hence screening(fid, hid, hour) with the triple as PK — the descriptive attribute promoted because the pair is not unique.',
              ],
              answer: 'the triple — the pair collides when one hall repeats a film at a second hour',
            },
            {
              q: 'The unfolded route gives hall 4 columns but caretaker only 2. Explain the asymmetry with rule five.',
              solution: [
                'Sol. Split: place the FK by the rule.',
                'Take the shape: CARES is 1:N — one caretaker, many halls.',
                'Now, rule five puts the FK on the MANY side: cid becomes hall\u2019s fourth column.',
                'So, caretaker keeps only its own attributes (cid, name) — nothing to carry.',
                'Hence hall 4, caretaker 2: the asymmetry IS the rule, not an accident.',
              ],
              answer: 'hall carries cid (the N-side FK); caretaker stays at 2 — rule five\u2019s placement',
            },
            {
              q: 'The derived years_in_club reduces to how many stored columns? Justify.',
              solution: [
                'Sol. Split: apply rule eight.',
                'Take the definition: derived means computed from stored sources.',
                'Now, the source joined_on is already a member column.',
                'So, years_in_club stores ZERO columns — 2026 − joined_on computed on demand.',
                'Hence 0: storing it would import the staleness anomaly ch.1 priced.',
              ],
              answer: '0 stored columns — the source joined_on suffices; compute on demand',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Reduce SETTLES(Member, Film) with amount and paid_on, and verify the result against the shipped fee DDL.',
              figures: [{ caption: 'The fee reduction: the M:N pair key (mid, film) with the two descriptive columns riding — the shipped fee DDL\u2019s four columns reproduced by rule.', svg: db4BSolF1() }],
              solution: [
                'Sol. Split: run rule three.',
                'Take the participants: MEMBER key 1 column, FILM key 1 column.',
                'Now, the descriptions: amount and paid_on add 2 — total 1 + 1 + 2 = 4.',
                'So, fee(mid, film, amount, paid_on) with PK (mid, film).',
                'Hence the verification: the shipped ch.3 fee DDL is EXACTLY this table — the reduction reproduced it, proving the hand-made declaration followed the rule it never knew.',
              ],
              answer: 'fee(mid, film, amount, paid_on), PK (mid, film) — the shipped DDL reproduced exactly',
            },
            {
              q: 'Explain why folding card into member saves exactly one column, not three.',
              solution: [
                'Sol. Split: account for every column the fold touches.',
                'Take card\u2019s three columns: mid (the FK), card_no, issued.',
                'Now, member grows by TWO data columns (card_no, issued) — the FK column\u2019s job is absorbed by the row it already points at.',
                'So, the schema-wide count: 31 → 30 — one column saved, the absorbed FK.',
                'Hence the delta arithmetic: one table AND one column — the engine\u2019s recomputed census.',
              ],
              answer: 'card\u2019s 3 columns = 2 that move + 1 FK absorbed: 10/31 → 9/30',
            },
            {
              q: 'A designer proposes folding the multivalued phone into member as two columns phone1 and phone2. Give the two honest objections.',
              figures: [{ caption: 'The duplicate-column trap: phone1/phone2 invent a maximum arity the world does not have — Ana\u2019s third number has no home and m6\u2019s single number leaves a null.', svg: db4BSolF2() }],
              solution: [
                'Sol. Split: object on honesty, then on schema stability.',
                'Take the honesty objection: two columns claim every member has AT MOST two phones — a business rule the club never declared, and m6\u2019s second column is a forced null.',
                'Now, the stability objection: the day Ana gets a third number, the schema itself must change — the duplicate-column anomaly ch.1 priced on the address roster.',
                'So, both objections point the same way: the arity is the world\u2019s business, not the schema\u2019s.',
                'Hence the split stands: member_phone(mid, phone), one row per number, no invented maximum.',
              ],
              answer: 'invented maximum arity + forced nulls (and a schema edit when a third number appears) — the split is the honest reduction',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Reduce the whole 4.1 census and reconcile the two route totals against the per-table primitives.',
              figures: [{ caption: 'The two-route reconciliation: the unfolded ten-table board and the folded nine-table board, each totalled from per-table column counts.', svg: db4BSolF3() }],
              solution: [
                'Sol. Split: run the nine cards, then sum both routes.',
                'Take the unfolded sum: 4 + 2 + 3 + 4 + 4 + 2 + 3 + 3 + 4 + 2 = 31 columns across 10 tables.',
                'Now, apply the single legal fold: card\u2019s 2 data columns ride member (4 → 6), the card table vanishes.',
                'So, the folded sum: 6 + 2 + 4 + 4 + 2 + 3 + 3 + 4 + 2 = 30 columns across 9 tables.',
                'Hence the reconciliation: 10/31 → 9/30 — saving exactly one table and one column; the two routes differ by the fold alone.',
              ],
              answer: 'unfolded 10 tables / 31 columns; folded 9 / 30 — the fold\u2019s exact delta',
            },
            {
              q: 'The shipped ch.3 screening table held only (hall, hour). Name everything the reduced screening(fid, hid, hour) can now answer that the toy table could not.',
              solution: [
                'Sol. Split: each added column buys a question.',
                'Take the toy table: it knew "Alpha at hour 6" — WHICH film played there is absent.',
                'Now, fid arrives: "which film screened in Alpha at hour 6?" and "which halls screened Kantara?" become honest queries.',
                'So, hid formalises the hall reference: the string "Alpha" becomes a foreign key into hall.',
                'Hence the upgrade buys join-able identity where the toy table stored opaque strings — the design\u2019s whole point, priced on one table.',
              ],
              answer: 'which film, which halls for a film, and key-able hall references — the toy table could answer none honestly',
            },
            {
              q: 'State what breaks in each illegal fold: (a) folding due into member; (b) folding phone into member; (c) folding the CARES FK into caretaker.',
              solution: [
                'Sol. Split: one verdict per proposal.',
                'Take (a): BORROWS is M:N — a due column on member keeps one due while m1 holds two films with distinct dues: silent data loss.',
                'Now, (b): phone is multivalued — the column keeps one of Ana\u2019s two numbers: the same phantom, one row short.',
                'So, (c): CARES is 1:N with the FK ALREADY on the many side (hall) — moving hid into caretaker would store a SET of halls in one caretaker row: a non-atomic cell, the ch.1 anomaly.',
                'Hence all three fail the honesty test — only the 1:1 fold survives scrutiny.',
              ],
              answer: '(a) lost dues, (b) lost phones, (c) a hall-set in one cell — the 1:1 fold is the only legal move',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A designer reduces SCREENS as screening(id, fid, hid, hour) with a surrogate id key. Price the honest objection and the one scenario where the surrogate is defensible.',
              solution: [
                'Sol. Split: the surrogate hides a key the world already owns.',
                'Take the honest objection: (fid, hid, hour) IS the identity — the surrogate adds a column, an index, and lets duplicate triples sneak in under different ids.',
                'Now, the defensible scenario: if the club later adds volatile descriptive columns (the projectionist on duty, the print condition) and UPDATE-heavy access patterns, a short stable key can earn its keep — but the triple must STILL carry a uniqueness constraint.',
                'So, the surrogate is never a REPLACEMENT for the triple; at best it is a second, constrained index.',
                'Hence the verdict: the natural triple key ships first; a surrogate, if any, rides beside it under a UNIQUE constraint.',
              ],
              answer: 'the surrogate must never replace the triple — at best a UNIQUE-constrained passenger',
            },
            {
              q: 'Derive the reduced table count for a variant club that ALSO models REFERRAL (M:N on MEMBER) and SITS (ternary Member–Hall–Hour). Both reduce on the recipe — give both tables and the new route total.',
              solution: [
                'Sol. Split: run rule three on each new set.',
                'Take REFERRAL: M:N on MEMBER alone — referral(referrer, referred), 2 columns, the ordered pair as key.',
                'Now, SITS: ternary — sits(mid, hid, hour), 3 columns, the triple as key.',
                'So, the unfolded route grows: 10 + 2 = 12 tables, 31 + 2 + 3 = 36 columns.',
                'Hence the folded route: 11 tables / 35 columns — the recipe scales mechanically; every new set prices its own table and its own key.',
              ],
              answer: 'referral(2 cols) + sits(3 cols): unfolded 12/36, folded 11/35',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove: for a 1:N relationship R(A one, B many) WITHOUT descriptive attributes, the FK-on-N reduction is information-lossless; then show it FAILS if R carries descriptions, and give the correct reduction.',
              solution: [
                'Sol. Split: prove the bare case, then break it with a description.',
                'Take the bare case: each B instance touches exactly one A, so b.a_id reconstructs the pair set exactly — every association is (b, b.a_id): lossless.',
                'Now, add a description d to R: the pair (b, a) may repeat with DIFFERENT d values — b.a_id holds one a per b, and d has no home on b\u2019s row without colliding.',
                'So, the FK reduction silently caps each (b, a) association at one description: information loss.',
                'Hence the correct reduction: when a 1:N carries descriptions that can repeat per pair, R keeps its OWN table (b\u2019s key + a\u2019s key + d) — the recipe\u2019s rule nine is conditional, and knowing WHEN it applies is the craft the recipe card only sketches.',
              ],
              answer: 'bare 1:N: FK-on-N is lossless; with repeatable descriptions R keeps its own table — rule nine is conditional',
            },
            {
              q: 'The club\u2019s committee wants ONE schema that serves both the folded and the unfolded route by adding a view. Explain which route should be the stored base and what the view reconstructs, with the audit arithmetic both ways.',
              solution: [
                'Sol. Split: choose the base by independence, then price the view.',
                'Take the stored base: the UNFOLDED route — card keeps its own rows, so a member without a card yet is a clean absence, not a null.',
                'Now, the view: member_folded = member ⋈ card reconstructs the folded shape (member columns + card_no + issued) for readers who want the wide row.',
                'So, the audit arithmetic: stored 10 tables / 31 columns; the VIEW adds 0 stored columns — the fold\u2019s 9/30 economy exists only at query time, paid in one join.',
                'Hence the honest architecture: store independence, serve economy — the reverse stores the null-price of 4.3 into the base data, and no view can un-null it.',
              ],
              answer: 'store unfolded (10/31), serve the fold as a join view — independence at the base, economy at query time',
            },
          ],
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* exercise-embedded solution figure builders                          */
/* ------------------------------------------------------------------ */
function db4BSolF1(): string {
  const p: string[] = []
  for (const row of db4BTableCard(60, 40, 300, 'fee', ['mid', 'film', 'amount', 'paid_on'], 2, c4B.violet)) p.push(row)
  p.push(db4BTxt(210, 104, 'PK (mid, film) — the pair; 1 + 1 + 2 = 4 columns', 10.5, c4B.slate, 'middle', '700'))
  p.push(db4BTxt(210, 128, 'the shipped ch.3 DDL reproduced by rule three', 10.5, c4B.mid))
  return db4BSvg(420, 150, 'The fee table with mid and film underlined as the pair key and the note that rule three reproduces the shipped four-column DDL', p)
}
function db4BSolF2(): string {
  const p: string[] = []
  for (const row of db4BTableCard(60, 40, 300, 'member + phone1 + phone2 (TRAP)', ['mid', 'phone1', 'phone2'], 1, c4B.red)) p.push(row)
  const rows: [string, string, string][] = [['m1', '98…', '91…'], ['m6', '77…', '—']]
  for (const [i, r] of rows.entries()) {
    const y = 104 + i * 26
    p.push(db4BRrect(60, y, 300, 26, 3, '#ffffff', c4B.sep, 1.2))
    p.push(db4BTxt(110, y + 17, r[0], 10, c4B.mid, 'middle', '600'))
    p.push(db4BTxt(200, y + 17, r[1], 10, c4B.mid, 'middle', '600'))
    p.push(db4BTxt(285, y + 17, r[2], 10, r[2] === '—' ? c4B.red : c4B.mid, 'middle', '600'))
  }
  p.push(db4BTxt(210, 170, 'a third number has no home; the second column forces a null', 10.5, c4B.red, 'middle', '700'))
  return db4BSvg(420, 192, 'The trap design with phone1 and phone2 columns showing m1 with two numbers and m6 with one number and a red dash for the forced null', p)
}
function db4BSolF3(): string {
  const p: string[] = []
  p.push(db4BRrect(30, 40, 200, 120, 8, c4B.panel, c4B.slate, 2))
  p.push(db4BTxt(130, 62, 'UNFOLDED', 11, c4B.slate, 'middle', '700'))
  p.push(db4BTxt(130, 84, '10 tables', 10.5, c4B.mid))
  p.push(db4BTxt(130, 102, '4+2+3+4+4+2+3+3+4+2', 9.5, c4B.mid))
  p.push(db4BTxt(130, 124, '= 31 columns', 11, c4B.slate, 'middle', '700'))
  p.push(db4BArrow(240, 100, 285, 100, c4B.amber, 2.2))
  p.push(db4BTxt(262, 90, 'fold', 10, c4B.amber, 'middle', '700'))
  p.push(db4BRrect(295, 40, 200, 120, 8, c4B.panel, c4B.teal, 2))
  p.push(db4BTxt(395, 62, 'FOLDED', 11, c4B.teal, 'middle', '700'))
  p.push(db4BTxt(395, 84, '9 tables (card gone)', 10.5, c4B.mid))
  p.push(db4BTxt(395, 102, '6+2+4+4+2+3+3+4+2', 9.5, c4B.mid))
  p.push(db4BTxt(395, 124, '= 30 columns', 11, c4B.teal, 'middle', '700'))
  p.push(db4BTxt(262, 186, 'delta: exactly 1 table + 1 column', 11, c4B.slate, 'middle', '700'))
  return db4BSvg(530, 206, 'The two-route reconciliation boards: unfolded totalling 31 columns across ten tables, folded totalling 30 across nine, with the delta of one table and one column', p)
}