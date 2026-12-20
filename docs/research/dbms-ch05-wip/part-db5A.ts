import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat A — lesson 5.1 'The Anomaly Census'
 * Database Management Systems ch.5 'Normalization'
 * (the EXAM-GAP LANE RUN 38 whole-chapter swarm, job 3-a retry —
 * relaunched on empty death; this file is the seat-A deliverable).
 *
 * Every number below is recomputed by the seat-A engine
 * docs/research/dbms-ch05-wip/v-db5A.ts (46 checks) from the pinned
 * SEASON LEDGER of COMMON_SPEC.md: 5 slips x 13 columns = 65 cells,
 * 17 redundant fact-copies, Cara's 2-row update vs Ana's 1, the
 * missed-row lie (Mumbai on slip 3 vs Pune on slip 4), insert ghosts
 * at 3/10 and 7/6 nulls, the delete theft of Nashik and Divya with
 * Sahib surviving via slip 1, the scaling law 13S vs 36+5S with
 * crossover S = 4.5 and per-slip ratio 13/5 = 2.6.
 *
 * STUDY-NEVER-REPRODUCE: every paragraph, figure, quiz item and
 * exercise below is OUR OWN; the SKS 7e ch.7 ground is absorbed, not
 * copied (provenance: cs-db-sks7e-ch7, cs-db-gate-s9, cs-db-ugcnet-u4).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c5A = {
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
const f5A = 'ui-sans-serif, system-ui, sans-serif'
const r5A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* db5A SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const db5ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c5A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c5A.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5A(x)}" y="${r5A(y)}" font-family="${f5A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db5ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c5A.ink, w = 2, dash = '',
): string =>
  `<line x1="${r5A(x1)}" y1="${r5A(y1)}" x2="${r5A(x2)}" y2="${r5A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db5ARect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${r5A(x)}" y="${r5A(y)}" width="${r5A(w)}" height="${r5A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db5ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* body figures                                                        */
/* ================================================================== */

/* Fig 1 — the full season ledger, 5 slips x 4 column groups,
   fact-copies amber, first stored copies teal */
const db5AFig1 = (): string => {
  const p: string[] = []
  p.push(db5ATxt(440, 24, 'THE SEASON LEDGER: 5 SLIPS × 13 COLUMNS = 65 CELLS', 13, c5A.slate, 'middle', '700'))
  const GX = [24, 235, 446, 657]
  const GW = 199
  const gc = (g: number) => GX[g] + GW / 2
  p.push(db5ATxt(gc(0), 52, 'slip + member (4 cols)', 12, c5A.mid, 'middle', '700'))
  p.push(db5ATxt(gc(1), 52, 'film (3 cols)', 12, c5A.mid, 'middle', '700'))
  p.push(db5ATxt(gc(2), 52, 'screening (4 cols)', 12, c5A.mid, 'middle', '700'))
  p.push(db5ATxt(gc(3), 52, 'fee (2 cols)', 12, c5A.mid, 'middle', '700'))
  const tops = [66, 132, 198, 264, 330]
  /* per cell: [line1, color1, line2, color2, line3, color3] — teal = first
     stored copy, amber = redundant fact-copy, ink = fee-owned */
  const T = c5A.teal, A = c5A.amber, K = c5A.ink
  const rows: string[][][] = [
    [['slip 1 · Ana', T, 'Pune', T],
     ['Sahib', T, 'classic', T, '141 min', T],
     ['Alpha', T, '6 pm', T, '120 seats · Meera', T],
     ['60', K, '2026-03-03', K]],
    [['slip 2 · Bala', T, 'Delhi', T],
     ['Ravan', T, 'drama', T, '128 min', T],
     ['Beta', T, '8 pm', T, '80 seats · Joseph', T],
     ['260', K, '2026-03-06', K]],
    [['slip 3 · Cara', T, 'Pune', A],
     ['Vastra', T, 'drama', A, '155 min', T],
     ['Gamma', T, '6 pm', A, '150 seats · Leela', T],
     ['70', K, '2026-03-13', K]],
    [['slip 4 · Cara', A, 'Pune', A],
     ['Ravan', A, 'drama', A, '128 min', A],
     ['Beta', A, '8 pm', A, '80 seats · Joseph', A],
     ['120', K, '2026-03-13', K]],
    [['slip 5 · Divya', T, 'Nashik', T],
     ['Sahib', A, 'classic', A, '141 min', A],
     ['Alpha', A, '6 pm', A, '120 seats · Meera', A],
     ['0', K, '2026-03-12', K]],
  ]
  for (let i = 0; i < 5; i++) {
    const top = tops[i]
    for (let g = 0; g < 4; g++) {
      p.push(db5ARect(GX[g], top, GW, 56, c5A.white, c5A.slate, 1.6))
      const cell = rows[i][g]
      if (cell.length === 6) {
        p.push(db5ATxt(gc(g), top + 16, cell[0], 11, cell[1]))
        p.push(db5ATxt(gc(g), top + 30, cell[2], 11, cell[3]))
        p.push(db5ATxt(gc(g), top + 44, cell[4], 11, cell[5]))
      } else {
        p.push(db5ATxt(gc(g), top + 22, cell[0], 11, cell[1]))
        p.push(db5ATxt(gc(g), top + 38, cell[2], 11, cell[3]))
      }
    }
  }
  p.push(db5ARect(24, 404, 16, 16, c5A.teal, c5A.teal, 1.5))
  p.push(db5ATxt(46, 417, 'first stored copy — the fact the club keeps once', 11.5, c5A.teal, 'start'))
  p.push(db5ARect(390, 404, 16, 16, c5A.amber, c5A.amber, 1.5))
  p.push(db5ATxt(412, 417, 'redundant fact-copy — paid for again', 11.5, c5A.amber, 'start'))
  p.push(db5ATxt(764, 417, '17 of 65', 11.5, c5A.amber, 'middle', '700'))
  return db5ASvg(880, 448, 'The season ledger as a 5 by 4 group grid totalling 65 cells: each row is one fee slip with its member, film, screening and fee facts; teal marks a fact first stored copy and amber marks the 17 redundant fact-copies', p)
}

/* Fig 2 — the update-anomaly walk: the missed row keeps the old city */
const db5AFig2 = (): string => {
  const p: string[] = []
  p.push(db5ATxt(430, 24, 'THE UPDATE ANOMALY: ONE MISSED ROW, ONE QUIET LIE', 13, c5A.slate, 'middle', '700'))
  p.push(db5ATxt(222, 52, 'BEFORE — one member, two slips, one city', 12, c5A.slate, 'middle', '700'))
  p.push(db5ATxt(638, 52, 'AFTER — the missed row keeps the old city', 12, c5A.slate, 'middle', '700'))
  p.push(db5ARect(24, 64, 396, 34, c5A.white, c5A.slate, 1.8))
  p.push(db5ATxt(222, 85, 'slip 3 · Cara · Pune', 12, c5A.ink))
  p.push(db5ARect(24, 104, 396, 34, c5A.white, c5A.slate, 1.8))
  p.push(db5ATxt(222, 125, 'slip 4 · Cara · Pune', 12, c5A.ink))
  p.push(db5ARect(440, 64, 396, 34, c5A.white, c5A.blue, 2.2))
  p.push(db5ATxt(638, 85, 'slip 3 · Cara · Mumbai', 12, c5A.blue, 'middle', '700'))
  p.push(db5ARect(440, 104, 396, 34, c5A.white, c5A.red, 2.4))
  p.push(db5ATxt(638, 125, 'slip 4 · Cara · Pune', 12, c5A.red, 'middle', '700'))
  p.push(db5ALine(424, 81, 434, 81, c5A.ink, 2.5))
  p.push(`<polygon points="434,77.5 442,81 434,84.5" fill="${c5A.ink}"/>`)
  p.push(db5ATxt(222, 158, 'both rows agree — the sheet is true', 11.5, c5A.mid))
  p.push(db5ATxt(430, 158, 'one UPDATE fires', 11.5, c5A.ink, 'middle', '700'))
  p.push(db5ATxt(638, 158, 'the sheet now asserts two cities for m3', 11.5, c5A.red, 'middle', '700'))
  p.push(db5ATxt(430, 196, 'F1 (mid → mcity) says one member carries one city — the sheet now breaks its own rule', 12.5, c5A.slate))
  p.push(db5ATxt(430, 220, 'no error message: each row alone is well-formed — the lie lives BETWEEN rows', 12.5, c5A.mid))
  p.push(db5ATxt(430, 244, 'Ana’s move touches 1 row; Cara’s touches 2 — cost scales with copies, not members', 12.5, c5A.slate))
  return db5ASvg(860, 280, 'The update anomaly walked on Cara: before, slips 3 and 4 both say Pune; after the clerk updates slip 3 only, slip 3 says Mumbai while slip 4 still says Pune, a self-contradiction no error message catches', p)
}

/* Fig 3 — the insert anomaly: the ghost row vs the BCNF film row */
const db5AFig3 = (): string => {
  const p: string[] = []
  p.push(db5ATxt(495, 24, 'THE INSERT ANOMALY: RANBHOOMI (DRAMA, 133) MEETS THE WIDE SHEET', 13, c5A.slate, 'middle', '700'))
  const cell = (i: number, top: number, label: string, val: string, filled: boolean) => {
    const x = 28 + i * 74
    p.push(filled
      ? db5ARect(x, top, 72, 38, c5A.panel, c5A.teal, 2)
      : db5ARect(x, top, 72, 38, c5A.white, c5A.red, 1.6, '4 3'))
    p.push(db5ATxt(x + 36, top + 13, label, 11, c5A.mid))
    p.push(db5ATxt(x + 36, top + 27, val, 11, filled ? c5A.teal : c5A.red, 'middle', '700'))
  }
  /* strip A — unscheduled: 3 filled, 10 null */
  p.push(db5ATxt(24, 56, 'booking NOT signed — the film card alone', 11.5, c5A.slate, 'start', '700'))
  const valsA: [string, string, boolean][] = [
    ['slip', 'null', false], ['mid', 'null', false], ['name', 'null', false], ['city', 'null', false],
    ['title', 'Ranbhoomi', true], ['genre', 'drama', true], ['fmin', '133m', true],
    ['hall', 'null', false], ['hour', 'null', false], ['seats', 'null', false],
    ['carer', 'null', false], ['amount', 'null', false], ['paid', 'null', false],
  ]
  for (const [i, [lab, val, ok]] of valsA.entries()) cell(i, 66, lab, val, ok)
  p.push(db5ATxt(430, 126, '3 filled · 10 null — the ghost row', 12, c5A.red, 'middle', '700'))
  /* strip B — scheduled, no fee yet: 7 filled, 6 null */
  p.push(db5ATxt(24, 158, 'booking signed, no fee yet — the screening card fills too', 11.5, c5A.slate, 'start', '700'))
  const valsB: [string, string, boolean][] = [
    ['slip', 'null', false], ['mid', 'null', false], ['name', 'null', false], ['city', 'null', false],
    ['title', 'Ranbhoomi', true], ['genre', 'drama', true], ['fmin', '133m', true],
    ['hall', 'Beta', true], ['hour', '8 pm', true], ['seats', '80', true],
    ['carer', 'Joseph', true], ['amount', 'null', false], ['paid', 'null', false],
  ]
  for (const [i, [lab, val, ok]] of valsB.entries()) cell(i, 168, lab, val, ok)
  p.push(db5ATxt(430, 228, '7 filled · 6 null — the member and fee side must wait', 12, c5A.ink, 'middle', '700'))
  /* strip C — the BCNF film row: 5 cells, zero nulls */
  p.push(db5ATxt(24, 262, 'the BCNF film table, booking signed — 5 cells, ZERO nulls', 11.5, c5A.teal, 'start', '700'))
  const film: [string, string][] = [
    ['ftitle', 'Ranbhoomi'], ['fgenre', 'drama'], ['fminutes', '133m'], ['hall', 'Beta'], ['hour', '8 pm'],
  ]
  for (const [i, [lab, val]] of film.entries()) {
    const x = 30 + i * 158
    p.push(db5ARect(x, 272, 150, 40, c5A.panel, c5A.teal, 2))
    p.push(db5ATxt(x + 75, 286, lab, 11, c5A.mid))
    p.push(db5ATxt(x + 75, 300, val, 11, c5A.teal, 'middle', '700'))
  }
  p.push(db5ATxt(430, 336, 'the sheet demands a 10-null ghost row; the split writes a full film row and NO fee row at all', 12, c5A.slate))
  p.push(db5ATxt(430, 360, 'nulls that mean “not yet” poison every count the club runs on them', 11.5, c5A.mid))
  return db5ASvg(1000, 388, 'The insert anomaly priced: Ranbhoomi unscheduled fills 3 of 13 cells with 10 red null voids; scheduled with no fee it fills 7 of 13 with 6 nulls; the BCNF film table stores the same film as a full 5-cell row with zero nulls', p)
}

/* Fig 4 — the scaling law: two lines crossing at S = 4.5 */
const db5AFig4 = (): string => {
  const p: string[] = []
  p.push(db5ATxt(430, 24, 'THE SCALING LAW: 13 × S CELLS VS 36 + 5 × S CELLS', 13, c5A.slate, 'middle', '700'))
  const X = (S: number) => 70 + S * (730 / 12)
  const Y = (c: number) => 340 - c * 1.75
  for (const g of [60, 130, 200, 270]) p.push(db5ALine(70, g, 800, g, c5A.panel, 1.2))
  for (const [lab, gy] of [['160', 60], ['120', 130], ['80', 200], ['40', 270], ['0', 340]] as [string, number][])
    p.push(db5ATxt(58, gy + 4, lab, 11.5, c5A.mid, 'end'))
  for (const S of [0, 2, 4, 6, 8, 10, 12]) p.push(db5ATxt(X(S), 360, String(S), 11.5, c5A.mid))
  p.push(db5ALine(70, 60, 70, 340, c5A.ink, 2))
  p.push(db5ALine(70, 340, 800, 340, c5A.ink, 2))
  p.push(db5ALine(70, Y(0), 800, Y(156), c5A.amber, 2.5))
  p.push(db5ALine(70, Y(36), 800, Y(96), c5A.teal, 2.5))
  p.push(`<circle cx="${r5A(X(4.5))}" cy="${r5A(Y(58.5))}" r="5" fill="${c5A.violet}"/>`)
  p.push(db5ATxt(X(4.5), 214, 'crossover S = 4.5', 12, c5A.violet, 'middle', '700'))
  p.push(db5ATxt(600, 84, 'the ledger: 13 × S', 12, c5A.amber, 'middle', '700'))
  p.push(db5ATxt(640, 240, 'the rebuild: 36 + 5 × S', 12, c5A.teal, 'middle', '700'))
  p.push(db5ATxt(808, 71, '156', 11.5, c5A.amber, 'start', '700'))
  p.push(db5ATxt(808, 176, '96', 11.5, c5A.teal, 'start', '700'))
  p.push(db5ATxt(40, 44, 'cells', 11.5, c5A.mid, 'middle', '700'))
  p.push(db5ATxt(800, 380, 'slips in the season', 11.5, c5A.mid, 'end'))
  return db5ASvg(860, 390, 'The scaling law chart: the ledger line 13 cells per slip rises from 0 to 156 at 12 slips, the BCNF rebuild line 36 plus 5 cells per slip rises from 36 to 96, and the two lines cross at S equals 4.5 where both cost 58.5 cells', p)
}

/* ================================================================== */
/* solution figures                                                    */
/* ================================================================== */

/* Sol Fig 1 — the fact-copy column bars (total 17) */
const db5ASol1 = (): string => {
  const p: string[] = []
  p.push(db5ATxt(380, 24, 'THE FACT-COPY CENSUS: 17 REDUNDANT COPIES IN 8 COLUMNS', 13, c5A.slate, 'middle', '700'))
  p.push(db5ALine(28, 66, 28, 290, c5A.ink, 2))
  p.push(db5ALine(28, 290, 700, 290, c5A.ink, 2))
  for (const [lab, gy] of [['3', 98], ['2', 162], ['1', 226]] as [string, number][]) {
    p.push(db5ALine(24, gy, 30, gy, c5A.ink, 1.5))
    p.push(db5ATxt(20, gy + 4, lab, 11.5, c5A.mid, 'end'))
  }
  p.push(db5ATxt(34, 54, 'copies', 11.5, c5A.mid, 'middle', '700'))
  const bars: [string, number, string][] = [
    ['genre', 3, '5→2'], ['hour', 3, '5→2'], ['city', 2, '5→3'], ['minutes', 2, '5→3'],
    ['hall', 2, '5→3'], ['seats', 2, '5→3'], ['caretaker', 2, '5→3'], ['name', 1, '5→4'],
  ]
  for (const [i, [lab, v, sub]] of bars.entries()) {
    const cx = 72 + i * 84
    const h = v * 64
    p.push(db5ARect(cx - 28, 290 - h, 56, h, c5A.amber, c5A.slate, 1.5))
    p.push(db5ATxt(cx, 290 - h - 8, String(v), 12, c5A.amber, 'middle', '700'))
    p.push(db5ATxt(cx, 310, lab, 11.5, c5A.ink, 'middle', '700'))
    p.push(db5ATxt(cx, 326, sub, 11, c5A.mid))
  }
  p.push(db5ATxt(380, 354, 'total: 17 copies of facts the club already stores once', 12, c5A.slate, 'middle', '700'))
  return db5ASvg(760, 368, 'The fact-copy census as amber bars: genre 3 and hour 3 lead, city, minutes, hall, seats and caretaker carry 2 each and name 1, totalling 17 redundant copies; each bar is labelled with cells stored and distinct values', p)
}

/* Sol Fig 2 — the delete anomaly before/after strips */
const db5ASol2 = (): string => {
  const p: string[] = []
  p.push(db5ATxt(410, 24, 'THE DELETE ANOMALY: SLIP 5 LEAVES, AND TAKES FACTS WITH IT', 13, c5A.slate, 'middle', '700'))
  p.push(db5ATxt(208, 54, 'BEFORE — the sheet carries 5 slips', 12, c5A.slate, 'middle', '700'))
  p.push(db5ATxt(632, 54, 'AFTER — 4 slips remain', 12, c5A.slate, 'middle', '700'))
  const rows = [
    'slip 1 · Ana · Pune · 60', 'slip 2 · Bala · Delhi · 260', 'slip 3 · Cara · Pune · 70',
    'slip 4 · Cara · Pune · 120', 'slip 5 · Divya · Nashik · 0',
  ]
  const ys = [66, 110, 154, 198, 242]
  for (const [i, txt] of rows.entries()) {
    const last = i === 4
    p.push(db5ARect(24, ys[i], 368, 38, c5A.white, last ? c5A.amber : c5A.slate, last ? 2.4 : 1.8))
    p.push(db5ATxt(208, ys[i] + 24, txt, 12, last ? c5A.amber : c5A.ink, 'middle', last ? '700' : '600'))
    if (i < 4) {
      p.push(db5ARect(448, ys[i], 368, 38, c5A.white, c5A.slate, 1.8))
      p.push(db5ATxt(632, ys[i] + 24, txt, 12, c5A.ink))
    }
  }
  p.push(db5ARect(448, 242, 368, 38, c5A.white, c5A.red, 2.2, '5 4'))
  p.push(db5ATxt(632, 266, 'slip 5 · gone — Nashik went with it', 12, c5A.red, 'middle', '700'))
  p.push(db5ALine(396, 180, 436, 180, c5A.ink, 2.5))
  p.push(`<polygon points="436,175.5 444,180 436,184.5" fill="${c5A.ink}"/>`)
  p.push(db5ATxt(416, 300, 'DELETE slip 5 — Divya’s waived 0 fee', 11.5, c5A.ink, 'middle', '700'))
  p.push(db5ATxt(208, 330, 'Nashik vanishes — slip 5 was its only row', 12, c5A.red, 'middle', '700'))
  p.push(db5ATxt(632, 330, 'Divya’s name vanishes with the row', 12, c5A.red, 'middle', '700'))
  p.push(db5ATxt(410, 356, 'Sahib survives via slip 1 — the film keeps its fee witness', 12, c5A.teal, 'middle', '700'))
  return db5ASvg(830, 392, 'The delete anomaly before and after: the five-slip sheet with slip 5 boxed in amber loses that row, leaving a red dashed void; Nashik and Divya vanish with it while Sahib survives through slip 1', p)
}

/* Sol Fig 3 — the 2.6x per-new-slip ratio bar */
const db5ASol3 = (): string => {
  const p: string[] = []
  p.push(db5ATxt(360, 24, 'THE PER-NEW-SLIP RATIO: 13 CELLS VS 5', 13, c5A.slate, 'middle', '700'))
  p.push(db5ATxt(48, 62, 'one new slip enters the ledger', 12, c5A.ink, 'start', '700'))
  p.push(db5ARect(48, 70, 572, 40, c5A.amber, c5A.slate, 1.5))
  for (let k = 1; k < 13; k++) p.push(db5ALine(48 + k * 44, 70, 48 + k * 44, 110, c5A.white, 1.2))
  p.push(db5ATxt(604, 95, '13 cells', 12, c5A.white, 'end', '700'))
  p.push(db5ATxt(48, 148, 'one new slip enters the BCNF rebuild', 12, c5A.ink, 'start', '700'))
  p.push(db5ARect(48, 156, 220, 40, c5A.teal, c5A.slate, 1.5))
  for (let k = 1; k < 5; k++) p.push(db5ALine(48 + k * 44, 156, 48 + k * 44, 196, c5A.white, 1.2))
  p.push(db5ATxt(158, 181, '5 cells', 12, c5A.white, 'middle', '700'))
  p.push(db5ATxt(48, 236, '13 ÷ 5 = 2.6 — the sheet pays 2.6 cells for every cell the rebuild pays', 12.5, c5A.ink, 'start', '700'))
  p.push(db5ATxt(48, 262, 'the ratio never moves with S — slip 6 and slip 600 pay it alike', 11.5, c5A.mid, 'start'))
  return db5ASvg(720, 310, 'The per-new-slip storage ratio as two bars: the ledger bar of 13 cells against the BCNF rebuild bar of 5 cells, 13 divided by 5 equals 2.6 at every slip count', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonDb5A: Lesson = {
  id: 'db-anomaly-census',
  number: '5.1',
  title: 'The Anomaly Census',
  concepts: [
    'the season ledger', 'update anomaly', 'insert anomaly', 'delete anomaly',
    'redundancy census', 'fact-copy', 'storage scaling', 'the redesign preview',
  ],
  objectives: [
    'Rebuild the season ledger from the shipped fee census and count its 65 cells honestly.',
    'Compute the fact-copy census per column and total the 17 redundant copies of facts the club already stores once.',
    'Walk the update, insert and delete anomalies on real club rows and price every cost in cells and touches.',
    'Derive the scaling law of 13 × S cells against 36 + 5 × S, its crossover at S = 4.5, and the 2.6 per-slip ratio.',
    'Explain why the cure is decomposition rather than a bigger sheet, and where 5.2’s functional-dependency machinery takes over.',
  ],
  prerequisites: ['db-relations-tuples-keys', 'db-reducing-er-to-relations'],
  sources: ['cs-db-sks7e-ch7', 'cs-db-gate-s9', 'cs-db-ugcnet-u4'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 4 ended with the club’s design drawn, defended and reduced: member, film, hall, caretaker and fee tables, each one born from a rectangle or a diamond on the whiteboard. Then the club’s office did something deeply human. The door desk asked for ONE sheet with everything on it — nobody wants to chase four tables to settle a question at the door while a queue forms — so the office printed the season ledger: one wide page, one row per fee slip, and every fact about that slip unfolded across thirteen columns. The sheet is convenient, printable, and perfectly legal SQL if the club declared it as a table. It is also, as this lesson will count cell by cell, quietly expensive.',
    },
    {
      kind: 'para',
      text: 'This lesson is the census that opens chapter 5. Before the machinery of functional dependencies (5.2) and the normal forms (5.3 and 5.4) can be built, the club needs the numbers that make the machinery feel inevitable: how many cells the wide sheet stores, how many of them repeat facts the club already keeps once, what an update or an insert or a delete costs on such a sheet, and how that bill grows as the season fills the page. Every number below is computed, not asserted — the engine that ships with this lesson recomputes each one from the pinned instance. The habit being taught is the habit the whole chapter runs on: count the copies first, then design.',
    },
    { kind: 'heading', text: 'The Door Desk’s Sheet' },
    {
      kind: 'para',
      text: 'Why thirteen columns? Because the door desk wants the whole story of a payment on one line. Each row is one fee slip from the shipped fee census, and the clerk unfolds it: the slip serial (slip), the member it names (mid, mname, mcity), the film it paid for (ftitle, fgenre, fminutes), the season screening that hosted it (hall, hour, seats, cname), and the payment itself (amount, paid_on). Four of those columns are the fee’s own — slip, amount, paid_on, and the mid-plus-ftitle pair that names the fee — but the other nine are COPIES: facts about members, films and halls that ch.4’s design already stores, carefully, somewhere else. The sheet is the fee table and the member table and the film table and the hall table flattened onto one page.',
    },
    {
      kind: 'table',
      caption: 'The season ledger, verbatim: one row per fee slip, thirteen columns, 65 cells.',
      head: ['slip', 'mid', 'mname', 'mcity', 'ftitle', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on'],
      rows: [
        ['1', 'm1', 'Ana', 'Pune', 'Sahib', 'classic', '141', 'Alpha', '6', '120', 'Meera', '60', '2026-03-03'],
        ['2', 'm2', 'Bala', 'Delhi', 'Ravan', 'drama', '128', 'Beta', '8', '80', 'Joseph', '260', '2026-03-06'],
        ['3', 'm3', 'Cara', 'Pune', 'Vastra', 'drama', '155', 'Gamma', '6', '150', 'Leela', '70', '2026-03-13'],
        ['4', 'm3', 'Cara', 'Pune', 'Ravan', 'drama', '128', 'Beta', '8', '80', 'Joseph', '120', '2026-03-13'],
        ['5', 'm4', 'Divya', 'Nashik', 'Sahib', 'classic', '141', 'Alpha', '6', '120', 'Meera', '0', '2026-03-12'],
      ],
    },
    {
      kind: 'para',
      text: 'Read slip 1 across and watch the unfolding happen: Ana (m1) of Pune paid 60 for the classic Sahib (141 minutes), which screens this season in hall Alpha at 6 pm — a hall of 120 seats tended by Meera — and the payment landed on 2026-03-03. One fee, thirteen cells. The instance carries five such rows: Bala’s 260 for Ravan, Cara’s 70 for Vastra and her 120 for Ravan (Cara rides two slips — remember that), and Divya’s 0 for Sahib, the waived fee the club issued so the ledger would balance. The five amounts still sum to the shipped census: 510 total, average 102, maximum 260, minimum 0.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'First normal form, priced honestly',
      text: 'A relation is in first normal form (1NF) when every cell holds exactly one atomic value — no lists, no packed strings, no sub-tables inside a cell. The season ledger IS 1NF: every one of its 65 cells holds one clean value. The disease this chapter treats is therefore NOT atomicity. It is redundancy — the same fact written into more cells than one — and every anomaly in this lesson grows from that root.',
    },
    {
      kind: 'para',
      text: 'That definition deserves its anti-example, because the temptation runs the other way. Ana carries two phones — the landline 555-0101 and the mobile 555-0102 — and a lazy sheet would pack them into one member cell as a single string. That packing BREAKS 1NF: the cell no longer holds one atomic value. It also breaks queries in a way every club clerk eventually feels: the search where phone = 555-0102 can no longer match the packed cell by equality, because the cell holds a string the phone value merely lives inside. So the wide sheet refuses that shortcut — and keeps its atomic cells — yet the lesson’s census will show that atomicity was never the expensive part anyway.',
    },
    { kind: 'figure', caption: 'The season ledger as the door desk prints it: 5 slips × 13 column groups = 65 cells. Teal marks a fact’s first stored copy; amber marks a redundant fact-copy — 17 of the 65 cells are repeats of facts the club already keeps once elsewhere.', svg: db5AFig1() },
    {
      kind: 'para',
      text: 'Count the sheet’s raw size first: 5 slips times 13 columns is 65 cells. What does the shipped ch.4 design store for the same world? The member table holds its four known members across 3 columns (12 cells), the film table holds three films across 5 (15 cells), the hall table holds three halls across 3 (9 cells), and the fee table holds the five payments across 5 columns (25 cells) — 61 cells in all, each fact written exactly once. The wide sheet spends 65 cells to say what 61 cells say properly. Four extra cells sounds like small change, and at five slips it genuinely is — the honest verdict on raw storage has to wait for the scaling law. What the census prices next is not the cell count but the CONTENT of the extra cells: seventeen of the sheet’s 65 hold facts the club already stores once somewhere else.',
    },
    {
      kind: 'example',
      title: 'Walk slip 4 and name every fact it repeats',
      steps: [
        'Sol. Take the row: slip 4 is Cara of Pune, paying 120 for the drama Ravan (128 minutes), screening in Beta at 8 pm — 80 seats, tended by Joseph, paid on 2026-03-13.',
        'Now, sweep the row against the facts the sheet ALREADY carries: Cara — named on slip 3; Pune — named on slips 1 and 3; drama — named on slip 2; 128 minutes — named on slip 2; Beta — slip 2; 8 pm — slip 2; 80 seats — slip 2; Joseph — slip 2.',
        'So, eight of the row’s thirteen cells repeat a fact the club stored on an earlier slip; only the amount 120, the fee’s own pair (m3, Ravan) with slip 4, and the date column are new information.',
        'Check the fee-own columns: 120 is a genuinely new fact, and 2026-03-13 happens to equal slip 3’s paid_on — but dates belong to fees, so the shared value is a coincidence of calendar, not a copied fact.',
        'Hence one ordinary slip carries eight redundant cells — the redundancy is not an edge case on this sheet, it is the shape of every row after the first.',
      ],
      answer: 'slip 4 repeats 8 facts the sheet already stores (Cara, Pune, drama, 128, Beta, 8 pm, 80, Joseph) — redundancy is every row’s shape, not an edge case',
    },
    { kind: 'heading', text: 'The Redundancy Census' },
    {
      kind: 'para',
      text: 'The census counts copies column by column with one arithmetic idea: for each column, compare the number of CELLS it spends (5 slips, so 5 cells per column) with the number of DISTINCT VALUES it actually holds. Every repeat beyond the first is a fact-copy — storage the sheet pays for a second time. The idea is deliberately dumb: no dependency theory yet, no keys, just cells minus distinct values. It is the count a careful office manager could run with a highlighter, and it is the number that makes the later theory feel like an explanation rather than an imposition.',
    },
    {
      kind: 'derivation',
      title: 'The fact-count arithmetic, column by column',
      statement: 'For each descriptive column of the season ledger: copies = cells − distinct values. Five slips put 5 cells in every column; the distinct counts come from the pinned instance.',
      steps: [
        { label: 'The member columns', explanation: 'mcity holds Pune, Delhi, Pune, Pune, Nashik — 5 cells, 3 distinct values: 2 copies. mname holds Ana, Bala, Cara, Cara, Divya — 5 cells, 4 distinct: 1 copy (Cara’s name, riding her second slip).' },
        { label: 'The film columns', explanation: 'fgenre holds classic, drama, drama, drama, classic — 5 cells, 2 distinct: 3 copies. fminutes holds 141, 128, 155, 128, 141 — 5 cells, 3 distinct: 2 copies.' },
        { label: 'The screening columns', explanation: 'hall holds Alpha, Beta, Gamma, Beta, Alpha — 5 cells, 3 distinct: 2 copies. hour holds 6, 8, 6, 8, 6 — 5 cells, 2 distinct: 3 copies. seats holds 120, 80, 150, 80, 120 — 5 cells, 3 distinct: 2 copies. cname holds Meera, Joseph, Leela, Joseph, Meera — 5 cells, 3 distinct: 2 copies.' },
        { label: 'The key and fee columns', explanation: 'slip and amount are 5-for-5 distinct; mid, ftitle and paid_on repeat values (m3 twice, Sahib twice, 2026-03-13 twice) but as the fee’s key references and fee-owned facts they re-describe nothing — a repeated mid is a second fee by the same member, a new fact, not a copy of an old one.' },
        { label: 'Total the copies', explanation: 'city 2 + genre 3 + minutes 2 + hall 2 + hour 3 + seats 2 + caretaker 2 + name 1 = 17 redundant fact-copies — 17 of the sheet’s 65 cells, or 26.2%, hold facts the club already stores once elsewhere.' },
      ],
      result: 'copies = cells − distinct per column; the sheet carries $2+3+2+2+3+2+2+1 = 17$ redundant fact-copies of 65 cells',
    },
    {
      kind: 'table',
      caption: 'The redundancy census: five cells per column, copies = cells − distinct.',
      head: ['Column', 'Cells', 'Distinct values', 'Fact-copies'],
      rows: [
        ['mcity', '5', '3 (Pune, Delhi, Nashik)', '2'],
        ['fgenre', '5', '2 (classic, drama)', '3'],
        ['fminutes', '5', '3 (141, 128, 155)', '2'],
        ['hall', '5', '3 (Alpha, Beta, Gamma)', '2'],
        ['hour', '5', '2 (6, 8)', '3'],
        ['seats', '5', '3 (120, 80, 150)', '2'],
        ['cname', '5', '3 (Meera, Joseph, Leela)', '2'],
        ['mname', '5', '4 (Ana, Bala, Cara, Divya)', '1'],
        ['Total', '40 cells counted', '—', '17'],
      ],
    },
    {
      kind: 'para',
      text: 'Notice what the census does NOT count, because the omission is a design lesson in itself. The slip serial, the amount and the paid_on dates are the fee’s own property — no other table owns them, so writing them once per slip is not redundancy, it is the fee existing. The mid and ftitle columns repeat values, but they repeat as POINTERS: each occurrence is one fee naming which member and which film it belongs to, the relational glue that makes joins possible. Delete the pointers and the fee stops referring; delete the copies and the fee loses nothing. That is the working definition of redundancy this chapter carries: a fact-copy is a stored value the club would not need if the split design already held it.',
    },
    {
      kind: 'para',
      text: 'And the honest note the cell arithmetic forces: at five slips, the wide sheet spends 65 cells where the split design spends 61 — a delta of 4 cells, roughly 6%. If raw storage were the whole story, the ledger would be a tolerable convenience. It is not the whole story, and the next three sections price the real bill: every one of those 17 copies is a promise a clerk must keep by hand on every update, a cell that must be born null on a careful insert, and a fact that can be stolen by a careless delete. The delta in cells is small; the delta in RISK is the chapter.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Count facts, not cells',
      text: 'The naive audit counts cells and finds the sheet only 4 cells heavier — a rounding error. The census counts FACT-COPIES and finds 17 cells that repeat other cells’ work. The right unit for redundancy is copies of facts, because anomalies attack copies: an update must touch every copy, an insert must fill or null every copy, a delete can lose a fact whose last copy it removed. Cells measure size; copies measure exposure.',
    },
    {
      kind: 'para',
      text: 'The 17 copies also explain why the sheet feels worse than it looks. Each copy is a silent instruction to a future clerk: if this fact ever changes, come back here and change me too — and the sheet gives no list of where the copies live. The member table of ch.4 stores Pune once and has exactly one place to edit; the ledger stores Pune four times across three members’ rows and no index says so. Exposure is the census’s real output: 17 places where the sheet can be updated wrongly, born null, or deleted into loss.',
    },
    {
      kind: 'example',
      title: 'Price the mcity column by hand',
      steps: [
        'Sol. Split: cells first, then distinct, then copies.',
        'Take the cells: five slips, so the mcity column spends 5 cells — Pune, Pune, Pune, Pune, Nashik.',
        'Now, collapse to distinct values: Pune, Delhi, Nashik — 3 cities the club actually knows.',
        'So, the copies are $5 - 3 = 2$: Pune written on slips 3 and 4 beyond its first home on slip 1.',
        'Hence the city fact is stored 5 times to be known 3 times — and section 3 will show exactly what those 2 spare copies cost when Cara moves house.',
      ],
      answer: 'mcity: 5 cells, 3 distinct values, 2 fact-copies — the city is stored five times to be known three times',
    },
    { kind: 'heading', text: 'The Update Anomaly' },
    {
      kind: 'para',
      text: 'Now put the copies to work against a real event: Cara moves from Pune to Mumbai. In the split design of ch.4 this is one UPDATE on one row of the member table — mid m3 is the key, one row matches, one city changes, done. On the wide sheet the same event is a hunt: Cara’s city is written on every slip she rides, and the sheet carries two of them, slips 3 and 4. The honest update touches both rows. The cost of an update is not one statement per member — it is one touch per COPY, and the census exists so the clerk knows how many copies to hunt.',
    },
    {
      kind: 'para',
      text: 'What happens when the hunt fails? Walk the missed-row case: the clerk updates slip 3 and never notices slip 4. Nothing errors — SQL happily rewrites one row and reports success. The sheet now holds Mumbai on slip 3 and Pune on slip 4, both stamped mid m3, both individually well-formed. The database has stored a contradiction and thanked the clerk for the input. This is the update anomaly in its purest form: not a crash, not an error message, but a lie the storage accepts silently because nothing in the sheet’s shape can refuse it.',
    },
    { kind: 'figure', caption: 'The update anomaly walked: one UPDATE on slip 3 moves Cara to Mumbai while slip 4 still says Pune. The sheet asserts two cities for m3, and no per-row check fires — the lie lives between rows.', svg: db5AFig2() },
    {
      kind: 'para',
      text: 'Why is the database silent? Because every correctness check the sheet can run row by row still passes. Take either mutated row alone: thirteen atomic cells, no nulls where values are required, every column within its domain — a perfectly valid tuple. The violated rule lives BETWEEN rows: the club’s business law says one member carries one city, and on the mutated sheet the two rows sharing mid m3 disagree. A law that quantifies over PAIRS of rows needs a cross-row check — a constraint scanned across the whole sheet on every write — and until 5.2 gives that law a name (functional dependency), the sheet has no way to even state it. The cheapest machine that enforces a between-rows law structurally is a design with one row per member: the split.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The quiet lie is the expensive one',
      text: 'Loud failures repair themselves: an error message forces the clerk to fix the input. The update anomaly’s danger is precisely that it is QUIET — the write succeeds, the receipt prints, and the contradiction surfaces weeks later in a statement to Cara or a city-sorted mailing list. When you price a schema, price its silent failures hardest: they compound while nobody watches.',
    },
    {
      kind: 'para',
      text: 'Contrast Ana to see the true cost function. Ana also moves this season — say Pune to Mumbai with Cara — but Ana rides exactly one slip, so her city lives in one cell: one touch, no hunt, no missed-row risk. The lesson’s law falls out immediately: an update’s cost is the member’s copy count, not the member count. Members are not equal before a wide sheet; a member on k slips costs k touches and carries k−1 chances to be mis-updated. Ch.4’s member table flattens that inequality — every member costs exactly one touch — because it stores each member’s facts once.',
    },
    {
      kind: 'example',
      title: 'Update slip 4 instead and watch the same lie mirror itself',
      steps: [
        'Sol. Split: run the missed-row walk the other way round.',
        'Take the same move, opposite slip: the clerk updates slip 4 to Mumbai and misses slip 3.',
        'Now, audit: slip 3 says Pune, slip 4 says Mumbai — the same m3 carrying two cities, mirrored.',
        'So, the direction of the mistake changes nothing: either slip can be the missed one, and the sheet cannot tell the clerk which city is true.',
        'Hence the anomaly is a property of the SHAPE (two copies, one fact), not of the clerk’s diligence — no careful ordering of two manual touches removes the risk while the copies exist.',
      ],
      answer: 'updating slip 4 only mirrors the lie (Pune on slip 3, Mumbai on slip 4) — the risk is in the shape, not the clerk',
    },
    { kind: 'heading', text: 'The Insert Anomaly' },
    {
      kind: 'para',
      text: 'Next event: the club acquires a new film, Ranbhoomi — a drama, 133 minutes. In the split design the film table simply gains one row: (Ranbhoomi, drama, 133) joins (Sahib, classic, 141), (Ravan, drama, 128) and (Vastra, drama, 155), and when the season booking is signed the same row completes with its hall and hour — five clean cells, no gaps. Nothing else in the database stirs: no member is involved, no fee exists yet, and no other table needs to know.',
    },
    {
      kind: 'para',
      text: 'The wide sheet cannot receive the film that cleanly, because every row on the sheet is a FEE row. To record Ranbhoomi at all, the clerk must mint a row of thirteen cells, and most of them have no honest content yet. If the booking is not signed: only the film card fills — title, genre, minutes — and the other ten cells (slip, mid, mname, mcity, hall, hour, seats, cname, amount, paid_on) must be born null. Three filled cells, ten nulls, in a row that exists mostly to exist. If the booking is signed but no member has paid: the screening card fills too — hall, hour, seats, caretaker — and the row reaches seven filled cells with six nulls, all on the member and fee side. The ghost row is the insert anomaly: the sheet’s shape forces new facts to enter wrapped in nulls.',
    },
    { kind: 'figure', caption: 'The insert anomaly priced: Ranbhoomi unscheduled fills 3 of 13 cells (10 red null voids); scheduled with no fee it fills 7 of 13 (6 nulls); the BCNF film table takes the same film as a full 5-cell row with zero nulls once the booking is signed.', svg: db5AFig3() },
    {
      kind: 'para',
      text: 'Set the two designs side by side at the same moment — booking signed, no fee yet. The ledger row: seven filled, six null, and the nulls are not information, they are null padding shouting “not yet”. The split design: one full five-cell film row, zero nulls, and the fee table simply has NO row for Ranbhoomi — because absence of a fee is a fact about the world that a missing row states perfectly. This is the design insight the insert anomaly teaches: a well-split schema never uses null to mean “has not happened yet”, because “not yet” is expressed by the row not existing. The sheet, forced to keep every fact on one page, must store the waiting itself as nulls.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Nulls that mean “not yet” vs nulls that mean “does not exist”',
      text: 'Chapter 3’s null lesson drew the line: some nulls say a value is unknown or unrecorded, others say no value CAN exist. The ghost row’s ten nulls are the third kind the club now meets — “not yet”, a timestamp of waiting — and they are the most corrosive, because they masquerade as data. A count over amount must skip them, an average over amount silently shifts, and a mailing list joined on the sheet drops the film the row was minted for. When inserts must manufacture nulls, every aggregate downstream inherits the fiction.',
    },
    {
      kind: 'para',
      text: 'The aggregate damage deserves its own sentence, because it connects the anomaly to the club’s shipped history. Chapter 3’s fee census — sum 510, average 102, maximum 260, minimum 0 — was computed live from five honest rows. Now imagine the ghost row sitting in the sheet while that census runs: sum is safe (null skips), but average over COUNT(*) divides by six where five fees exist, min/max stay lucky this time, and a count of “fees settled in March” reads a memberless, amountless phantom as one. Every null the insert anomaly manufactures is a small tax on every future query — and the tax scales with how many ghost rows the office mints while films wait for their season.',
    },
    {
      kind: 'example',
      title: 'Write the ghost row for unscheduled Ranbhoomi, naming every forced null',
      steps: [
        'Sol. Split: fill what the club knows, then walk the thirteen columns in order.',
        'Take the known card: ftitle = Ranbhoomi, fgenre = drama, fminutes = 133 — three cells with honest content.',
        'Now, the forced nulls, named: slip (no fee, so no serial), mid and mname and mcity (no member), hall and hour (no booking), seats and cname (no hall means no capacity or caretaker), amount and paid_on (no payment).',
        'So, the row is 3 filled cells and 10 nulls — 76.9% of the row is padding.',
        'Hence the sheet can only hold the new film by holding ten claims it cannot back, while the split design holds the same film as one complete row and holds nothing else at all.',
      ],
      answer: 'the ghost row: 3 filled (title, genre, minutes), 10 forced nulls (slip, mid, mname, mcity, hall, hour, seats, cname, amount, paid_on)',
    },
    { kind: 'heading', text: 'The Delete Anomaly' },
    {
      kind: 'para',
      text: 'The third event runs the trap backwards. Slip 5 is Divya’s fee for Sahib — the amount 0, the waived fee the club issued so the sheet would balance. Waived fees do not belong on a money ledger forever: the office decides to purge the zero-amount rows at season’s end and runs one DELETE on slip 5. One row, thirteen cells, gone. In the split design that is exactly what would happen — fee table loses one row of its five, and nothing else changes, because Divya’s facts live in the member table and Sahib’s live in the film table, untouched by fee housekeeping.',
    },
    {
      kind: 'para',
      text: 'On the wide sheet the same delete is a theft. Slip 5 was the ONLY row carrying Nashik — Divya is the club’s one Nashik member — so when her row leaves, the city leaves with it: the sheet’s city set collapses from Pune, Delhi, Nashik to Pune and Delhi, and no cell anywhere remembers the club has a presence in Nashik. Slip 5 was also Divya’s ONLY row, so her name vanishes too: the sheet now carries three members where it carried four, a quarter of its member census erased by one fee purge. What survives? The film: Sahib also rides slip 1 (Ana’s 60), so the title set keeps Sahib — the film had a second witness and the member did not.',
    },
    {
      kind: 'para',
      text: 'Generalize the theft and the pattern is grim: on a wide sheet, a member’s facts survive only while the member keeps paying. Membership facts become hostages of fee activity — a season of no payments erases a member from the club’s memory as surely as an expulsion would. The delete anomaly is the census’s third verdict: the sheet does not merely store facts redundantly, it stores SOME facts ONLY redundantly, and a fact with one copy is one delete away from not existing.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The delete anomaly is the update anomaly read backwards',
      text: 'The update anomaly says: one fact, many copies — changing it costs a touch per copy and a missed touch stores a lie. The delete anomaly says the same law in reverse: remove the row and every fact whose LAST copy lived there is destroyed. Both are the single disease of storage shape — copies spread writes thin and delete deep. One cure removes both: store each fact once.',
    },
    {
      kind: 'example',
      title: 'Delete slip 5 and audit what the club forgets and what it keeps',
      steps: [
        'Sol. Split: run the delete, then audit three inventories.',
        'Take the row leaving: slip 5 — mid m4, Divya, Nashik, Sahib, 0. Thirteen cells removed.',
        'Now, the city inventory: before, Pune, Delhi, Nashik; after, Pune and Delhi only — Nashik was slip 5’s alone and is gone.',
        'So, the member inventory: before, Ana, Bala, Cara, Divya; after, three names — Divya was slip 5’s alone and is gone, a quarter of the sheet’s member facts in one statement.',
        'Check the film inventory: Sahib still rides slip 1 — the film survives on its second witness.',
        'Hence one delete of one fee stole one city and one member while sparing the film: exactly the facts the sheet stored ONCE were the facts it lost.',
      ],
      answer: 'the delete removes 13 cells and 2 whole facts — Nashik and Divya — while Sahib survives via slip 1',
    },
    {
      kind: 'para',
      text: 'Rank the three anomalies for severity and the ordering is instructive. The update anomaly is the most likely — members move, halls get re-seated, films re-grade — and its damage compounds silently. The insert anomaly is the most structural — it fires the moment a film arrives and cannot be dodged by clerk care, only by not recording facts (which is its own corruption). The delete anomaly is the most violent — one statement, permanent loss, no undo in the sheet — but it waits for housekeeping events like fee purges. None of the three can be fixed inside the sheet: adding columns, adding validation, adding careful procedures all manage symptoms. The disease is the shape, and the cure is a redesign.',
    },
    { kind: 'heading', text: 'The Scaling Law' },
    {
      kind: 'para',
      text: 'A five-slip snapshot makes the wide sheet look almost affordable, so the census must scale before it can judge. Let S be the number of fee slips in a season, with the same member, film and hall world behind them — the club does not gain a new member or film per slip; it gains FEES. The ledger’s cost is now easy: each new slip is one new row of thirteen cells, so the sheet stores 13 × S cells. The question that decides the redesign is what the split design stores for the same S.',
    },
    {
      kind: 'derivation',
      title: 'Two cost formulas and the crossover',
      statement: 'The ledger stores 13 × S cells. The BCNF rebuild stores its fixed tables once — member 4 rows × 3 cols = 12, film 3 × 5 = 15, hallinfo 3 × 3 = 9, a fixed 36 — plus one fee row of 5 cells per slip: 36 + 5 × S. Where does the lead change hands?',
      steps: [
        { label: 'Set the costs equal', explanation: 'the crossover slip count S* satisfies 13S = 36 + 5S — the season where both designs cost the same.' },
        { label: 'Solve', explanation: 'subtract 5S: 8S = 36, so $S = 36/8 = 4.5$ — between four and five slips the lead changes hands.' },
        { label: 'Check the integers', explanation: 'at S = 4 the sheet holds 52 cells vs the rebuild’s 56 (sheet ahead by 4); at S = 5 it is 65 vs 61 (rebuild ahead by 4) — the pinned instance is already on the losing side.' },
        { label: 'Price the gap’s growth', explanation: 'each further slip adds 13 sheet cells vs 5 rebuild cells, so the gap widens by 8 cells per slip forever: at S = 20 it is 260 vs 136; at S = 100 it is 1300 vs 536.' },
        { label: 'Price the per-slip ratio', explanation: 'per new slip the sheet pays 13 cells where the rebuild pays 5 — a ratio of 13/5 = 2.6 that no S changes, because the copies are re-bought on every insert.' },
      ],
      result: 'ledger $13S$ vs rebuild $36 + 5S$; crossover $S = 4.5$; from 5 slips the split wins by 8 more cells per slip; per-slip ratio 2.6',
    },
    { kind: 'figure', caption: 'The scaling law: the ledger grows 13 cells per slip, the BCNF rebuild 36 + 5 per slip; the lines cross at S = 4.5 and the split wins every season of 5 slips or more — the gap widens 8 cells per slip, forever.', svg: db5AFig4() },
    {
      kind: 'table',
      caption: 'Both designs priced at season sizes S; the split leads from S = 5 on.',
      head: ['Slips S', 'Ledger cells (13 × S)', 'Rebuild cells (36 + 5 × S)', 'Leader'],
      rows: [
        ['1', '13', '41', 'the sheet, by 28'],
        ['4', '52', '56', 'the sheet, by 4'],
        ['5', '65', '61', 'the rebuild, by 4'],
        ['12', '156', '96', 'the rebuild, by 60'],
        ['20', '260', '136', 'the rebuild, by 124'],
        ['100', '1300', '536', 'the rebuild, by 764'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the crossover honestly, because S = 4.5 is a surprisingly small number. The club crossed it in week one — five slips is one good Saturday — which means the wide sheet was never actually cheaper at any point in the club’s real history except its very first evening. The four-cell advantage the snapshot showed was the crossover’s last breath. And unlike most crossovers, this one never wobbles back: the 8-cells-per-slip gap is monotone, so every additional slip widens the rebuild’s lead. A season of 20 slips sees the sheet at double the rebuild’s storage; a 100-slip season, at 2.4 times.',
    },
    {
      kind: 'para',
      text: 'The deeper number is the ratio 13/5 = 2.6. It says the sheet pays 2.6 cells for every cell the rebuild pays ON EVERY INSERT — the sixth slip and the six-hundredth alike — because the copies that make the sheet wide are re-bought with each new row. This is the insert anomaly and the scaling law meeting: the forced-null ghost rows and the 2.6× storage rate are the same fact seen from two sides. A design that stores each fact once pays 5 cells per new fee (the fee’s own five columns) and never pays again for the member, film or hall facts the fee references.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The scaling law of the wide sheet',
      text: 'A wide sheet of L columns storing S slips costs L × S cells. The split design storing the same world costs F + B × S, where F is the fixed cost of the once-stored entity tables and B the per-slip cost of the fact table. The crossover is S* = F/(L − B); beyond it the split wins, and the per-slip storage ratio L/B is constant in S. For the club: L = 13, F = 36, B = 5 — S* = 4.5, ratio 2.6.',
    },
    { kind: 'formula', name: 'Scaling law and crossover', latex: 'L(S) = 13S, \\quad B(S) = 36 + 5S, \\quad S^{*} = \\frac{36}{13-5} = 4.5', note: 'the sheet wins only below 4.5 slips; the club crossed the crossover in week one, and the gap grows 8 cells per slip' },
    { kind: 'formula', name: 'Per-new-slip storage ratio', latex: '\\frac{13}{5} = 2.6', note: 'every new slip writes 13 sheet cells vs 5 rebuild cells — the ratio is independent of S, the insert anomaly priced as a rate' },
    { kind: 'heading', text: 'The Redesign Preview' },
    {
      kind: 'para',
      text: 'Every census in this lesson points one direction: the fix is a SPLIT, not a bigger sheet. No amount of extra width removes the copies — a fourteenth column cannot un-store Pune four times — and no clerk discipline survives a season of manual hunting. The club already knows what the split looks like, because ch.4 built it by hand: member(mid, mname, mcity), the film table with its screening facts, hallinfo(hall, seats, cname), and fee(slip, mid, ftitle, amount, paid_on). The scaling law’s rebuild IS that design — 36 fixed cells plus 5 per fee — and every anomaly in sections 3 to 5 dissolves inside it: Cara’s move touches one row, Ranbhoomi enters as one full row with no fee row at all, and the purge of slip 5 removes a fee and only a fee.',
    },
    {
      kind: 'para',
      text: 'What ch.4 could not do was PROVE the split was forced. The whiteboard design was judgement — good judgement, but judgement. Chapter 5’s remaining lessons build the machinery that derives the same tables from data: 5.2 defines functional dependencies (the club’s six business rules, including the seasonal law one film, one screening) and the closure algorithm that computes everything a set of columns decides; 5.3 turns dependencies into keys and the normal forms — 2NF, 3NF, BCNF — that mechanically split the ledger exactly where the census showed the copies; 5.4 finishes the story with multi-valued dependencies and the honest tradeoffs (BCNF can lose a dependency; the circle witness shows when). The anomalies gave the reasons; the machinery gives the proof.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '5.2 functional dependencies and closure — the six rules that make mname a copy of mid’s shadow, and the algorithm that computes what any column set decides;',
        '5.3 keys and the normal forms — the candidate keys {slip} and {mid, ftitle}, the partial-dependency split into member, film and fee, the hall split, and the BCNF verdict at 4 tables and 16 attribute slots;',
        '5.4 multi-valued dependencies and the limits — Ana’s two phones and two companions, the 4NF split, and the cases where BCNF and 3NF honestly disagree;',
        'every lesson re-runs this census habit: count the copies, price the anomaly, then let the normal form do the surgery.',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the exams live',
      text: 'GATE’s CSE syllabus section 9 prices “Integrity constraints, normal forms” as its own line, and UGC-NET’s Computer Science unit 4 prices “Normalization: functional dependencies, normal forms” — and both papers open their normalization questions exactly the way this lesson closes: given a wide relation, identify the update, insert and delete anomalies, then decompose. The anomaly census is the opening argument of the whole topic; examiners reward answers that QUANTIFY the redundancy (17 copies, 65 cells, 2.6× per slip) before naming the normal form, because the quantification proves the decomposition is needed and not recited.',
    },
    {
      kind: 'para',
      text: 'One habit closes the lesson: carry the census into every design meeting the club will ever run. Before accepting any wide table — a report export, a spreadsheet import, a legacy print — count its cells, count its distinct values per descriptive column, and price the three anomalies on one real row each. Ten minutes of highlighter arithmetic converts “this export feels fragile” into “this export carries 41 copies and loses a fact per delete”, and that sentence, not intuition, is what sends a schema to the normal forms with confidence.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Redundancy', def: 'storing the same fact in more cells than one; the season ledger spends 65 cells to say what 61 cells say once each, with 17 of its cells repeating facts the club already stores.' },
        { term: 'Update anomaly', def: 'the multi-row edit trap: a fact with k copies costs k touches, and a missed touch stores a self-contradiction with no error message (Cara’s move: Mumbai on slip 3, Pune on slip 4).' },
        { term: 'Insert anomaly', def: 'the forced-null trap: a new fact with no fee yet must enter the wide sheet as a ghost row — 3 filled / 10 null unscheduled, 7 filled / 6 null scheduled — where the split design inserts with zero nulls.' },
        { term: 'Delete anomaly', def: 'the hostage trap: deleting one fee row destroys every fact whose last copy lived in it (slip 5 takes Nashik and Divya; Sahib survives via slip 1).' },
        { term: 'Fact-copy', def: 'one redundant repeat of a stored fact, counted per column as cells − distinct values: city 2, genre 3, minutes 2, hall 2, hour 3, seats 2, caretaker 2, name 1 — 17 in total.' },
        { term: 'Storage scaling', def: 'how storage grows with season size: the ledger 13 × S cells vs the BCNF rebuild 36 + 5 × S; crossover S = 4.5; every new slip pays 13 vs 5 cells, a 2.6 ratio constant in S.' },
        { term: 'Atomic cell (1NF)', def: 'every cell holds exactly one value, no packed lists — the ledger is honest 1NF, which is why its disease is redundancy and not atomicity; packing Ana’s two phones into one cell is the 1NF violation to refuse.' },
        { term: 'Decomposition', def: 'the fix for copies: split the wide sheet into member, film, hallinfo and fee tables that store each fact once — 36 fixed cells plus 5 per fee — the design ch.4 built by hand and ch.5 derives mechanically.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Self-check 5.1',
      items: [
        {
          q: 'The door desk’s sheet is honest 1NF — every cell atomic. What exactly is wrong with it, then?',
          options: [
            'nothing — atomic cells mean the design is healthy',
            'the cells are too small; the sheet should pack more facts per cell',
            'nothing about atomicity — the disease is redundancy: 17 fact-copies repeating facts the club already stores once',
            'the sheet has too few columns for the season’s needs',
            'the two Cara rows violate 1NF by sharing a member',
          ],
          answer: 2,
          explain: 'the census is explicit: 65 cells, 17 of them repeats of facts stored once elsewhere — redundancy, not atomicity. Option 0 ignores the anomaly bill; option 1 is exactly the packing anti-example (Ana’s two phones in one cell) that 1NF forbids; options 3 and 4 misread both the schema and 1NF, which never limits column count and never objects to repeated values.',
        },
        {
          q: 'Cara moves Pune → Mumbai. What does the update anomaly cost on the wide sheet?',
          options: [
            'both her slips must change — 2 touches; miss one and the sheet asserts two cities with no error message',
            'one UPDATE anywhere in the sheet fixes the city everywhere automatically',
            'one touch per member row — six touches for six members',
            'nothing — the next insert overwrites stale city values on its own',
            'one touch, provided the clerk sorts the sheet by mid first',
          ],
          answer: 0,
          explain: 'the cost is the member’s copy count: Cara rides slips 3 and 4, so 2 touches; the missed-row walk leaves Mumbai on slip 3 and Pune on slip 4, and no per-row check fires because each row alone is valid. Ana’s move touches 1 — members are not the unit, copies are, which is why option 2’s per-member pricing is the trap.',
        },
        {
          q: 'Ranbhoomi (drama, 133) arrives before the season booking is signed and before anyone pays a fee. What must the ledger row look like?',
          options: [
            'fully filled — the sheet copies the missing facts from other rows',
            'refused outright until a fee exists to anchor it',
            '7 filled cells and 6 nulls',
            '3 filled cells (title, genre, minutes) and 10 nulls — the ghost row',
            '5 filled cells, since the film card carries five facts',
          ],
          answer: 3,
          explain: 'unscheduled, only the film card fills: 3 of 13; the other ten (slip, mid, mname, mcity, hall, hour, seats, cname, amount, paid_on) must be born null. Option 2 prices the SCHEDULED case (7/6); option 4 prices the BCNF film row after the booking is signed; option 0 describes a copy the sheet has nowhere to copy from, and option 1 is what a cross-row constraint might do — but nothing in the sheet can state one yet.',
        },
        {
          q: 'The club deletes slip 5, Divya’s waived 0 fee. What does the sheet still know afterwards?',
          options: [
            'everything — a delete removes only the fee’s own numbers',
            'the film Sahib (via slip 1) — but Nashik and Divya’s name are gone',
            'Nashik, via slip 1’s Alpha row',
            'Divya, because mid m4 keeps her identity alive',
            'nothing — the whole season ledger collapses',
          ],
          answer: 1,
          explain: 'slip 5 was the ONLY Nashik row and Divya’s ONLY row, so one delete steals a city and a member — the sheet’s members fall from four to three; Sahib survives because slip 1 still carries it. Options 2 and 3 invent second rows that do not exist; option 0 forgets the sheet stores member and city facts only inside fee rows; option 4 overstates — four slips survive.',
        },
        {
          q: 'The scaling law prices the ledger at 13 × S cells and the BCNF rebuild at 36 + 5 × S. What does the crossover at S = 4.5 mean for the club?',
          options: [
            'the rebuild is cheaper from slip 0 onward, always',
            'from the 5th slip on the split wins — and the club crossed that line in week one',
            'the ledger wins forever, because 13 is less than 36',
            'at S = 4.5 both designs store exactly 4 cells',
            'the crossover shifts every season, so it cannot guide a decision',
          ],
          answer: 1,
          explain: 'the integer check: at S = 4 the sheet holds 52 vs 56 (sheet ahead); at S = 5 it is 65 vs 61 (rebuild ahead), and the gap grows 8 cells per slip forever after. Option 2 stops reading at the fixed cost; option 3 confuses the crossover slip count with a cell delta; option 0 ignores the sheet’s genuine lead below the crossover; option 4 denies a constant computed from the pinned world.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.1 — graded from first counting to design judgement',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Count the cells of the season ledger and name its thirteen columns in order.',
              solution: [
                'Sol. Split: the ledger is 5 rows by 13 columns.',
                'Take the shape: one row per fee slip — the shipped fee census has 5 rows (Ana, Bala, Cara twice, Divya).',
                'Now, one row unfolds to 13 columns: slip, mid, mname, mcity, ftitle, fgenre, fminutes, hall, hour, seats, cname, amount, paid_on.',
                'So, the cell count is $5 \\times 13 = 65$.',
                'Hence the sheet holds 65 cells — and the census will show 17 of them are repeats of facts the club already stores.',
              ],
              answer: 'the sheet holds 65 cells (5 slips × 13 columns)',
            },
            {
              q: 'Name the three anomaly kinds the census prices, and give each a one-line club story.',
              solution: [
                'Sol. Split: one anomaly per line, one club story each.',
                'Take the UPDATE anomaly: Cara moves city and her fact lives on 2 slips — miss one and the sheet quietly asserts two cities.',
                'Take the INSERT anomaly: Ranbhoomi arrives with no fee yet — the sheet forces a ghost row of 10 nulls.',
                'Hence the DELETE anomaly: purge Divya’s 0-fee slip and Nashik leaves the club’s memory with it.',
              ],
              answer: 'update (multi-row edits and quiet lies), insert (forced-null ghost rows), delete (facts stolen with the row)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Compute the redundant fact-copies in the fgenre column of the ledger.',
              solution: [
                'Sol. Split: copies = cells − distinct values.',
                'Take the cells: 5 slips each carry a genre — 5 cells.',
                'Now, the distinct values: classic (slips 1 and 5) and drama (slips 2, 3, 4) — 2 distinct.',
                'So, the copies are $5 - 2 = 3$: drama written twice beyond its first home and classic once beyond its own.',
                'Hence fgenre carries 3 redundant fact-copies — tied with hour for the largest census in the sheet.',
              ],
              answer: 'fgenre: 5 cells, 2 distinct values, 3 redundant fact-copies',
            },
            {
              q: 'Cara moves Pune → Mumbai. Which slips change, how many touches does the honest update cost, and what does the sheet look like if the clerk updates slip 3 only?',
              solution: [
                'Sol. Split: find Cara’s slips first.',
                'Take the scan: mid m3 sits on slips 3 and 4 — Cara rides two rows.',
                'Now, the honest update touches every copy: 2 touches (or one statement matching both rows).',
                'So, the missed-row walk — slip 3 only — leaves Mumbai on slip 3 and Pune on slip 4: the same mid carrying two cities.',
                'Hence the sheet is self-contradictory with NO error message, because each row alone is still perfectly well-formed.',
              ],
              answer: 'slips 3 and 4; 2 touches; the slip-3-only walk leaves Mumbai vs Pune — the quiet lie',
            },
            {
              q: 'Ana moves city in the same season. Why does her move cost 1 touch while Cara’s costs 2, and what law does the pair price?',
              solution: [
                'Sol. Split: count each member’s slips.',
                'Take Ana: mid m1 sits on slip 1 only — her city lives in one cell, so 1 touch.',
                'Now, Cara: 2 slips — 2 touches, and one missed-row risk per extra copy.',
                'So, the update cost is not per member but per COPY: a member on k slips costs k touches and carries k − 1 chances to be mis-updated.',
                'Hence the law: anomaly cost scales with fact-copies — exactly the 17 copies the census counted.',
              ],
              answer: 'Ana 1 touch, Cara 2 — update cost = the member’s copy count, not the member count',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Build the full fact-copy census: per column, cells, distinct values, redundant copies — and the grand total.',
              figures: [{ caption: 'The fact-copy census as bars: genre 3 and hour 3 lead; city, minutes, hall, seats and caretaker carry 2 each; name 1 — 17 redundant copies in total.', svg: db5ASol1() }],
              solution: [
                'Sol. Split: one verdict per repeated column, then sum.',
                'Take the 5-cell columns one by one: city 5 cells / 3 distinct, genre 5/2, minutes 5/3, hall 5/3, hour 5/2, seats 5/3, caretaker 5/3, name 5/4.',
                'Now, the copies are cells minus distinct: city 2, genre 3, minutes 2, hall 2, hour 3, seats 2, caretaker 2, name 1.',
                'So, the total is $2+3+2+2+3+2+2+1 = 17$ redundant fact-copies.',
                'Check the rest: slip and amount are 5-for-5 distinct, and mid, ftitle, paid_on repeat values only as keys and fee-owned facts — zero census contribution.',
                'Hence 17 of the sheet’s 65 cells — 26.2% — hold facts the club already stores once elsewhere.',
              ],
              answer: '17 redundant fact-copies: city 2, genre 3, minutes 2, hall 2, hour 3, seats 2, caretaker 2, name 1',
            },
            {
              q: 'Price the insert anomaly for Ranbhoomi (drama, 133) three ways: unscheduled, scheduled-but-unattended, and against the BCNF film row.',
              solution: [
                'Sol. Split: three storage moments, one film.',
                'Take unscheduled: only the film card fills — title, genre, minutes — so 3 of 13 cells, and 10 must say null (slip, mid, mname, mcity, hall, hour, seats, cname, amount, paid_on).',
                'Now, scheduled with no fee yet: the screening card fills too — hall Beta, hour 8, seats 80, caretaker Joseph — 7 filled, 6 null, all on the member and fee side.',
                'So, the BCNF design’s same moment: the film row (Ranbhoomi, drama, 133, Beta, 8h) is a full 5-cell row with ZERO nulls, and the fee table simply has no row yet.',
                'Hence the split never uses null to mean “not yet” — absence of a fee row is honest, a 10-null ghost row is not.',
              ],
              answer: 'unscheduled 3 filled / 10 null; scheduled 7 / 6; the BCNF film row: 5 full cells, zero nulls, and no fee row at all',
            },
            {
              q: 'Delete slip 5 and audit exactly what the club forgets and what it keeps.',
              figures: [{ caption: 'The delete anomaly before and after: slip 5 leaves and takes the only Nashik row and Divya’s name with it; Sahib survives through slip 1.', svg: db5ASol2() }],
              solution: [
                'Sol. Split: one DELETE, three inventories.',
                'Take the row: slip 5 is Divya (m4), Nashik, Sahib, amount 0 — the waived fee.',
                'Now, the city inventory: Nashik appeared on slip 5 ONLY — after the delete the city set is Pune and Delhi: Nashik is gone.',
                'So, the member inventory: Divya appeared on slip 5 only — her name vanishes, and the sheet carries 3 members instead of 4, a quarter of its member census.',
                'Check the film inventory: Sahib also sits on slip 1 — the film survives via Ana’s fee.',
                'Hence one delete steals a city and a member while the film survives: membership facts are hostages of fee activity.',
              ],
              answer: 'Nashik gone (slip 5 was its only row), Divya gone (her only row); Sahib survives via slip 1',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Compute both scaling formulas at S = 12, decide the cheaper design, and state the crossover.',
              solution: [
                'Sol. Split: two formulas, one comparison.',
                'Take the ledger: $13 \\times 12 = 156$ cells.',
                'Now, the BCNF rebuild: $36 + 5 \\times 12 = 96$ cells.',
                'So, at 12 slips the rebuild is cheaper by $156 - 96 = 60$ cells — and the gap grows by 8 cells per slip.',
                'Hence the crossover sits at $S = 4.5$: from 5 slips on the split wins and never looks back.',
              ],
              answer: '156 vs 96 at S = 12 — the rebuild leads by 60 cells; crossover S = 4.5',
            },
            {
              q: 'Rebuild the BCNF cell census (12 + 15 + 9 + 25) and explain why the 4-cell delta at S = 5 is the wrong thing to worry about.',
              solution: [
                'Sol. Split: price each BCNF table, then compare.',
                'Take the fixed tables: member 4 rows × 3 cols = 12; film 3 × 5 = 15; hallinfo 3 × 3 = 9 — a fixed cost of $12 + 15 + 9 = 36$.',
                'Now, the fee table: 5 slips × 5 cols = 25 — the only table that grows with S.',
                'So, the rebuild totals $36 + 25 = 61$ against the ledger’s 65: a delta of 4 cells at 5 slips, about 6%.',
                'Hence the delta is modest — the real bill is the 17 copies’ anomaly exposure (update lies, insert nulls, delete thefts) plus the 8-cells-per-slip scaling gap that the delta already belongs to.',
              ],
              answer: '12 + 15 + 9 + 25 = 61 vs 65 — delta 4 cells; the anomaly exposure and the 8-per-slip gap are the real price',
            },
            {
              q: 'Forensics: after the missed-row update, why does the database raise NO error even though the club’s law (mid → mcity) is now violated?',
              solution: [
                'Sol. Split: separate row checks from sheet checks.',
                'Take slip 3 alone: (m3, Cara, Mumbai, ...) — thirteen atomic cells, all domains legal: a valid tuple.',
                'Now, slip 4 alone: (m3, Cara, Pune, ...) — equally valid on its own.',
                'So, the contradiction lives BETWEEN rows: the law says one mid implies one city, and only a TWO-row comparison can watch m3 carry both.',
                'Hence any per-row INSERT/UPDATE check stays silent — catching the lie needs a cross-row constraint, and the cheapest cross-row cure is the split itself, where m3 has one row and cannot disagree with itself.',
              ],
              answer: 'each row is individually valid; the law is violated only across rows — no single-row check can fire',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Derive the crossover algebra from scratch and interpret the non-integer answer S = 4.5.',
              solution: [
                'Sol. Split: set the formulas equal and solve.',
                'Take the equality: $13S = 36 + 5S$ — the slip count where both designs cost the same.',
                'Now, subtract $5S$: $8S = 36$.',
                'So, $S = 36/8 = 4.5$ — the lead changes hands between four and five slips.',
                'Check the integers: at $S = 4$ the sheet holds 52 vs 56 (sheet ahead by 4); at $S = 5$ it is 65 vs 61 (rebuild ahead by 4).',
                'Hence the honest reading: from the 5th slip on the split wins every season — the club crossed the crossover in week one, and the 8-cells-per-slip gap never wobbles back.',
              ],
              answer: '8S = 36 gives S = 4.5; the integer check runs 52/56 then 65/61 — the split wins from 5 slips on',
            },
            {
              q: 'The door desk proposes keeping the ledger but adding a validation trigger that refuses any second city for a mid. Argue the honest verdict.',
              solution: [
                'Sol. Split: ask what the trigger can actually see.',
                'Take the trigger’s sight: it fires on one row at a time — and the forensics showed the lie lives BETWEEN rows.',
                'Now, a cross-row trigger must scan the whole sheet on every write: O(S) reads per insert, plus a race against concurrent writes.',
                'So, even a working city trigger cannot touch the other anomalies: insert still forces 10 nulls (no film table to receive Ranbhoomi) and delete still steals Nashik (no member row to keep Divya).',
                'Hence validation manages one symptom of one anomaly; the SPLIT removes the copies themselves — the disease, not the symptom.',
              ],
              answer: 'the trigger cannot see across rows cheaply and cannot touch insert or delete — the split removes the copies instead',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove the per-new-slip ratio law: each additional slip costs 13 cells in the ledger and 5 in the BCNF rebuild, so the ratio is 2.6 at EVERY slip count.',
              figures: [{ caption: 'The per-new-slip ratio: 13 cells in the ledger against 5 in the BCNF rebuild — 13 ÷ 5 = 2.6 at every slip count.', svg: db5ASol3() }],
              solution: [
                'Sol. Split: grow both formulas by one slip.',
                'Take the ledger: $L(S) = 13S$, so $L(S+1) - L(S) = 13$ — one new row, all 13 columns written, copies re-bought.',
                'Now, the rebuild: $B(S) = 36 + 5S$, so $B(S+1) - B(S) = 5$ — one new fee row (slip, mid, ftitle, amount, paid_on); the member, film and hallinfo rows already exist and are NOT rewritten.',
                'So, the ratio of the growth rates is $13/5 = 2.6$, independent of S — the sheet pays 2.6 cells for the rebuild’s 1 on slip 6 and on slip 600 alike.',
                'Hence the insertion anomaly and the scaling law are one fact seen twice: the copies are re-purchased at every insert, and only storing each fact once stops the meter.',
              ],
              answer: '13 cells per slip vs 5 per slip — ratio 2.6, invariant in S; the insert anomaly IS the scaling law at work',
            },
            {
              q: 'Generalize the crossover: for a ledger of L columns and a rebuild with fixed cost F and B cells per slip, derive S*, then price it for the club and for a rival club whose door sheet has 20 columns, fixed cost 60, and 8 cells per slip.',
              solution: [
                'Sol. Split: repeat the club’s algebra with symbols.',
                'Take the equality: $LS = F + BS$ at the crossover.',
                'Now, solve: $(L - B)S = F$, so $S^{*} = F/(L - B)$ — the crossover is the fixed cost divided by the per-slip saving.',
                'So, the club: $S^{*} = 36/(13 - 5) = 4.5$ — the pinned census, with ratio $13/5 = 2.6$.',
                'Check the rival: $S^{*} = 60/(20 - 8) = 5$, with ratio $20/8 = 2.5$ — a wider sheet and a heavier rebuild move the crossover only modestly.',
                'Hence the decision rule never needs precision: compare the season’s realistic slip count with S* rounded up — any season longer than a handful of slips belongs to the split.',
              ],
              answer: 'S* = F/(L − B); club 36/8 = 4.5, rival 60/12 = 5 — round up and compare with the season’s slip count',
            },
          ],
        },
      ],
    },
  ],
}




