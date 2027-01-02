import type { Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems - chapter 5 "Normalization"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 38, 2026-12-20 - the ALL-SUBJECTS
 * rotation slot 8's second DBMS visit. The one-message four-seat launch died
 * on the gateway wall (two empty, two deadline - the run-26/36/37 class);
 * seat B staged whole, seats A and D landed on the single-seat relaunch and
 * the proven-agent resume per the amendment-5 ladder, seat C authored whole
 * by the proven agent after two empty deaths. The season ledger continues
 * the film-club world from ch.1-4; every number pinned by pin_check_db5.py
 * 191/191 pre-prose and recomputed in the four engines (db5A 46/46, db5B
 * 52/52, db5C 48/48, db5D 45/45): 5.1 'The Anomaly Census' (the door desk's
 * 5-row x 13-column season ledger priced - 65 cells, the 17 redundant
 * fact-copies city 2 / genre 3 / minutes 2 / hall 2 / hour 3 / seats 2 /
 * caretaker 2 / name 1, Cara's 2-row update cost vs Ana's 1 with the
 * missed-row lie, the insert nulls 10 and 6, the delete that takes Nashik
 * and Divya with slip 5, the scaling law 13S vs 36+5S crossing at S = 4.5,
 * the 2.6x per-new-slip ratio); 5.2 'Functional Dependencies and Closure'
 * (the six-rule business cover, Armstrong's axioms priced on the club, the
 * closure walks mid+ 3 / ftitle+ 7 / (mid,ftitle)+ 13 / slip+ 13, the
 * candidate-key lattice finding EXACTLY TWO keys {slip} and {mid, ftitle},
 * prime 3 / non-prime 10, the seasonal probe holding the key census while
 * the film card drops hall/hour, the minimal cover's extraneous checks);
 * 5.3 'The Normal-Form Ladder' (1NF pass, the 2NF partial census 3 FDs / 6
 * columns and the 3+7+5 split, the lossless-join pairwise tests member/fee
 * via mid and film/fee via ftitle with the direct pair honestly FALSE, the
 * 3NF census film2's one violation hall -> seats, cname and the 5+3 split,
 * the BCNF audit 4 tables / 16 slots with preservation 6 of 6, and the
 * circle witness where BCNF costs preservation 1 of 2); 5.4 'When to Stop
 * Normalizing' (Ana's 2x2 cartesian sheet = 4 rows, the independent MVDs,
 * the 4NF split recovering the SHIPPED member_phone + companion, 5NF named
 * with the computed sponsor witness, the stopping rule BCNF-with-
 * preservation / 3NF-with-excuse / 4NF-check, and the door desk rebuilt as
 * a VIEW - the zero-drift reversal). Quiz keys [2,0,3,1,1] / [4,1,3,2,2] /
 * [1,3,4,0,0] / [3,2,0,4,4] - one-repeat class, pairwise distinct, pairwise
 * Hamming spread >= 4, probed FREE against the LIVE shipped census. The
 * palette is the DLD slate scheme - the library-wide standard.
 *
 * PROVENANCE: ground = cs-db-sks7e-ch7 (Silberschatz, Korth, Sudarshan,
 * Database System Concepts 7e, the normalization chapters, absorbed, never
 * reproduced) + cs-db-gate-s9 (the GATE CSE Section 9 line 'Integrity
 * constraints, normal forms') + cs-db-ugcnet-u4 (the UGC-NET unit 4 line
 * 'Normalization: functional dependencies, normal forms'). OUR OWN
 * film-club world replaces the book's examples throughout. STUDY-NEVER-
 * REPRODUCE: every figure, Illustration, quiz item and exercise is OUR OWN.
 */
// ---------------------------------------------------------------------------
// seat A part part-db5A.ts (the lesson object: lessonDb5A)
// seat B part part-db5B.ts (the lesson object: lessonDb5B)
// seat C part part-db5C.ts (the lesson object: lessonDb5C)
// seat D part part-db5D.ts (the lesson object: lessonDb5D)
// ---------------------------------------------------------------------------



// ===================== SEAT A — lesson 5.1 =====================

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
      text: 'Chapter 4 ended well. The club’s design stood drawn, defended and reduced on the whiteboard: member, film, hall, caretaker and fee tables, each one born from a rectangle or a diamond. Then the club’s office did something deeply human. The door desk asked for ONE sheet with everything on it. You can see why — nobody wants to chase four tables to settle a question at the door while a queue forms. So the office printed the season ledger: one wide page, one row per fee slip, and every fact about that slip unfolded across thirteen columns. The sheet is convenient. It is printable. It is perfectly legal SQL if the club declared it as a table. It is also, as this lesson will count cell by cell, quietly expensive.',
    },
    {
      kind: 'para',
      text: 'This lesson is the census that opens chapter 5. Before the machinery of functional dependencies (5.2) and the normal forms (5.3 and 5.4) can be built, the club needs numbers. Numbers that make the machinery feel inevitable. How many cells does the wide sheet store? How many of them repeat facts the club already keeps once? What does an update cost on such a sheet — or an insert, or a delete? And how does that bill grow as the season fills the page? Every number below is computed, not asserted. The engine that ships with this lesson recomputes each one from the pinned instance. The habit being taught is the one the whole chapter runs on: count the copies first, then design.',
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
      text: 'A relation is in **first normal form** (1NF) when every cell holds exactly one atomic value — no lists, no packed strings, no sub-tables inside a cell. In five-year-old words: one box, one thing. A box may not hold a shopping list. It may not hold two things taped together. Just one thing. The season ledger IS 1NF: every one of its 65 cells holds one clean value. So the disease this chapter treats is NOT atomicity. It is **redundancy** — the same fact written into more cells than one — and every anomaly in this lesson grows from that root. A repeated fact is not extra safety. It is extra work.',
    },
    {
      kind: 'para',
      text: 'That definition deserves its anti-example, because the temptation runs the other way. Ana carries two phones: the landline 555-0101 and the mobile 555-0102. A lazy sheet would pack both into one member cell as a single string. Do not do this. The packing BREAKS 1NF — the cell no longer holds one atomic value. It also breaks queries in a way every club clerk eventually feels. Search for phone = 555-0102. The packed cell will not match by equality, because the cell holds a string the phone value merely lives inside. So the wide sheet refuses that shortcut and keeps its atomic cells. Yet the census below will show that atomicity was never the expensive part anyway.',
    },
    { kind: 'figure', caption: 'The season ledger as the door desk prints it: 5 slips × 13 column groups = 65 cells. Teal marks a fact’s first stored copy. Amber marks a redundant fact-copy — a repeat. 17 of the 65 cells are repeats of facts the club already keeps once elsewhere.', svg: db5AFig1() },
    {
      kind: 'para',
      text: 'Count the sheet’s raw size first. 5 slips times 13 columns is 65 cells. Now ask what the shipped ch.4 design stores for the same world. The member table holds its four known members across 3 columns (12 cells). The film table holds three films across 5 (15 cells). The hall table holds three halls across 3 (9 cells). The fee table holds the five payments across 5 columns (25 cells). That is 61 cells in all, each fact written exactly once. So the wide sheet spends 65 cells to say what 61 cells say properly. Four extra cells sounds like small change, and at five slips it genuinely is. The honest verdict on raw storage has to wait for the scaling law. What the census prices next is not the cell count but the CONTENT of the extra cells: seventeen of the sheet’s 65 hold facts the club already stores once somewhere else.',
    },
    {
      kind: 'example',
      title: 'Walk slip 4 and name every fact it repeats',
      steps: [
        'Sol. Take the row and read it aloud: slip 4 is Cara of Pune, paying 120 for the drama Ravan (128 minutes), screening in Beta at 8 pm — 80 seats, tended by Joseph, paid on 2026-03-13.',
        'Now, sweep the row against the facts the sheet ALREADY carries: Cara — named on slip 3; Pune — named on slips 1 and 3; drama — named on slip 2; 128 minutes — named on slip 2; Beta — slip 2; 8 pm — slip 2; 80 seats — slip 2; Joseph — slip 2. Eight hits already, and you have not reached the payment yet.',
        'So, eight of the row’s thirteen cells repeat a fact the club stored on an earlier slip. Only the amount 120, the fee’s own pair (m3, Ravan) with slip 4, and the date column are new information.',
        'Check the fee-own columns: 120 is a genuinely new fact. And 2026-03-13 happens to equal slip 3’s paid_on — but dates belong to fees, so the shared value is a coincidence of calendar, not a copied fact.',
        'Hence one ordinary slip carries eight redundant cells. The redundancy is not an edge case on this sheet. It is the shape of every row after the first.',
      ],
      answer: 'slip 4 repeats 8 facts the sheet already stores (Cara, Pune, drama, 128, Beta, 8 pm, 80, Joseph) — redundancy is every row’s shape, not an edge case',
    },
    { kind: 'heading', text: 'The Redundancy Census' },
    {
      kind: 'para',
      text: 'Here is the home version first. Your friend’s birthday is written in your notebook. It is also on the wall calendar. The birthday has not changed — but one day one of the two places will be wrong, and nothing will tell you which. That is the whole census in one scene: the wide sheet writes facts in many places at once. Now the arithmetic idea. For each column, compare the number of CELLS it spends (5 slips, so 5 cells per column) with the number of DISTINCT VALUES it actually holds. Every repeat beyond the first is a **fact-copy** — a copy the sheet pays for a second time, storage that carries no new information. The idea is deliberately dumb: no dependency theory yet, no keys, just cells minus distinct values. It is the count a careful office manager could run with a highlighter. And it is the number that makes the later theory feel like an explanation rather than an imposition.',
    },
    {
      kind: 'derivation',
      title: 'The fact-count arithmetic, column by column',
      statement: 'For each descriptive column of the season ledger: copies = cells − distinct values. Five slips put 5 cells in every column; the distinct counts come from the pinned instance.',
      steps: [
        { label: 'The member columns', explanation: 'mcity holds Pune, Delhi, Pune, Pune, Nashik — 5 cells, 3 distinct values: 2 copies. mname holds Ana, Bala, Cara, Cara, Divya — 5 cells, 4 distinct: 1 copy. The copy is Cara’s name, riding her second slip.' },
        { label: 'The film columns', explanation: 'fgenre holds classic, drama, drama, drama, classic — 5 cells, 2 distinct: 3 copies. fminutes holds 141, 128, 155, 128, 141 — 5 cells, 3 distinct: 2 copies.' },
        { label: 'The screening columns', explanation: 'hall holds Alpha, Beta, Gamma, Beta, Alpha — 5 cells, 3 distinct: 2 copies. hour holds 6, 8, 6, 8, 6 — 5 cells, 2 distinct: 3 copies. seats holds 120, 80, 150, 80, 120 — 5 cells, 3 distinct: 2 copies. cname holds Meera, Joseph, Leela, Joseph, Meera — 5 cells, 3 distinct: 2 copies.' },
        { label: 'The key and fee columns', explanation: 'slip and amount are 5-for-5 distinct. mid, ftitle and paid_on do repeat values (m3 twice, Sahib twice, 2026-03-13 twice). But they repeat as the fee’s key references and fee-owned facts, so they re-describe nothing — a repeated mid is a second fee by the same member, a new fact, not a copy of an old one.' },
        { label: 'Total the copies', explanation: 'city 2 + genre 3 + minutes 2 + hall 2 + hour 3 + seats 2 + caretaker 2 + name 1 = 17 redundant fact-copies. That is 17 of the sheet’s 65 cells, or 26.2% — cells holding facts the club already stores once elsewhere.' },
      ],
      result: 'copies = cells − distinct per column; the sheet carries $2+3+2+2+3+2+2+1 = 17$ redundant fact-copies of 65 cells',
    },
    {
      kind: 'table',
      caption: 'The redundancy census, column by column: five cells per column, copies = cells − distinct.',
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
      text: 'Notice what the census does NOT count. The omission is a design lesson in itself. The slip serial, the amount and the paid_on dates are the fee’s own property. No other table owns them, so writing them once per slip is not redundancy — it is the fee existing. The mid and ftitle columns repeat values too. But they repeat as POINTERS: each occurrence is one fee naming which member and which film it belongs to. That is the relational glue that makes joins possible. Delete the pointers and the fee stops referring. Delete the copies and the fee loses nothing. That is the working definition this chapter carries: a fact-copy is a stored value the club would not need if the split design already held it.',
    },
    {
      kind: 'para',
      text: 'And here is the honest note the cell arithmetic forces. At five slips, the wide sheet spends 65 cells where the split design spends 61 — a delta of 4 cells, roughly 6%. If raw storage were the whole story, the ledger would be a tolerable convenience. It is not the whole story. The next three sections price the real bill. Every one of those 17 copies is a promise a clerk must keep by hand on every update. It is a cell that must be born null on a careful insert. It is a fact that can be stolen by a careless delete. The delta in cells is small. The delta in RISK is the chapter.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Count facts, not cells',
      text: 'The naive audit counts cells. It finds the sheet only 4 cells heavier — a rounding error. The census counts FACT-COPIES. It finds 17 cells that repeat other cells’ work. The right unit for redundancy is copies of facts, because anomalies attack copies. An update must touch every copy. An insert must fill or null every copy. A delete can lose a fact whose last copy it removed. Cells measure size. Copies measure exposure.',
    },
    {
      kind: 'para',
      text: 'The 17 copies also explain why the sheet feels worse than it looks. Each copy is a silent instruction to a future clerk. It says: if this fact ever changes, come back here and change me too. And the sheet gives no list of where the copies live. The member table of ch.4 stores Pune once — exactly one place to edit. The ledger stores Pune four times across three members’ rows, and no index says so. Exposure is the census’s real output: 17 places where the sheet can be updated wrongly, born null, or deleted into loss.',
    },
    {
      kind: 'example',
      title: 'Price the mcity column by hand',
      steps: [
        'Sol. Split: cells first, then distinct, then copies.',
        'Take the cells: five slips, so the mcity column spends 5 cells — Pune, Pune, Pune, Pune, Nashik. Five cells, one column.',
        'Now, collapse to distinct values: Pune, Delhi, Nashik — 3 cities the club actually knows. Only three.',
        'So, the copies are $5 - 3 = 2$: Pune written on slips 3 and 4 beyond its first home on slip 1.',
        'Hence the city fact is stored 5 times to be known 3 times. Section 3 will show exactly what those 2 spare copies cost when Cara moves house.',
      ],
      answer: 'mcity: 5 cells, 3 distinct values, 2 fact-copies — the city is stored five times to be known three times',
    },
    { kind: 'heading', text: 'The Update Anomaly' },
    {
      kind: 'para',
      text: 'Try the home version before the machinery. You keep two notebooks. Both hold your friend’s address. You move flats, so you fix the address in the first notebook and close it, feeling done. The second notebook still holds the old address. The two notebooks now disagree, and nothing tells you. That is the wide sheet’s event, with Cara. She moves from Pune to Mumbai. In the split design of ch.4 this is one UPDATE on one row of the member table — mid m3 is the key, one row matches, one city changes, done. On the wide sheet the same event is a hunt: Cara’s city is written on every slip she rides, and the sheet carries two of them, slips 3 and 4. The honest update touches both rows. The cost is not one statement per member. It is one touch per COPY, and the census exists so the clerk knows how many copies to hunt.',
    },
    {
      kind: 'para',
      text: 'What happens when the hunt fails? Walk the missed-row case: the clerk updates slip 3 and never notices slip 4. Nothing errors. SQL happily rewrites one row and reports success. The sheet now holds Mumbai on slip 3 and Pune on slip 4, both stamped mid m3, both individually well-formed. The database has stored a contradiction and thanked the clerk for the input. This is the **update anomaly** — a multi-row edit that leaves the storage disagreeing with itself — in its purest form: not a crash, not an error message, but a lie the storage accepts silently because nothing in the sheet’s shape can refuse it.',
    },
    { kind: 'figure', caption: 'The update anomaly walked: one UPDATE on slip 3 moves Cara to Mumbai while slip 4 still says Pune. The sheet now asserts two cities for m3. No per-row check fires — the lie lives between rows.', svg: db5AFig2() },
    {
      kind: 'para',
      text: 'Why is the database silent? Because every correctness check the sheet can run row by row still passes. Take either mutated row alone: thirteen atomic cells, no nulls where values are required, every column within its domain — a perfectly valid tuple. The violated rule lives BETWEEN rows. The club’s business law says one member carries one city, and on the mutated sheet the two rows sharing mid m3 disagree. A law that quantifies over PAIRS of rows needs a cross-row check — a constraint scanned across the whole sheet on every write. Until 5.2 gives that law a name (functional dependency), the sheet has no way to even state it. The cheapest machine that enforces a between-rows law structurally is a design with one row per member: the split.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The quiet lie is the expensive one',
      text: 'Loud failures repair themselves: an error message forces the clerk to fix the input. The update anomaly’s danger is precisely that it is QUIET. The write succeeds. The receipt prints. Weeks later the contradiction surfaces — in a statement to Cara, or in a city-sorted mailing list. When you price a schema, price its silent failures hardest. They compound while nobody watches.',
    },
    {
      kind: 'para',
      text: 'Contrast Ana to see the true cost function. Ana also moves this season — say Pune to Mumbai with Cara. But Ana rides exactly one slip, so her city lives in one cell: one touch, no hunt, no missed-row risk. The lesson’s law falls out immediately: an update’s cost is the member’s copy count, not the member count. Members are not equal before a wide sheet. A member on k slips costs k touches and carries k−1 chances to be mis-updated. Ch.4’s member table flattens that inequality — every member costs exactly one touch — because it stores each member’s facts once.',
    },
    {
      kind: 'example',
      title: 'Update slip 4 instead and watch the same lie mirror itself',
      steps: [
        'Sol. Split: run the missed-row walk the other way round.',
        'Take the same move, opposite slip: the clerk updates slip 4 to Mumbai and misses slip 3. Mirror image, same trap.',
        'Now, audit: slip 3 says Pune, slip 4 says Mumbai — the same m3 carrying two cities, mirrored.',
        'So, the direction of the mistake changes nothing: either slip can be the missed one, and the sheet cannot tell the clerk which city is true.',
        'Hence the anomaly is a property of the SHAPE (two copies, one fact), not of the clerk’s diligence. No careful ordering of two manual touches removes the risk while the copies exist.',
      ],
      answer: 'updating slip 4 only mirrors the lie (Pune on slip 3, Mumbai on slip 4) — the risk is in the shape, not the clerk',
    },
    { kind: 'heading', text: 'The Insert Anomaly' },
    {
      kind: 'para',
      text: 'Try the home version first. Your school sends a form with twenty boxes. You need to add one new fact — the school’s new chess club. But the form only accepts full pages, so to record one line you must write something in every box. You do not know most of the answers yet. So you invent blanks, or worse, you copy a neighbour’s answers. That is the wide sheet’s problem with new facts. Next event: the club acquires a new film, Ranbhoomi — a drama, 133 minutes. In the split design the film table simply gains one row: (Ranbhoomi, drama, 133) joins (Sahib, classic, 141), (Ravan, drama, 128) and (Vastra, drama, 155), and when the season booking is signed the same row completes with its hall and hour — five clean cells, no gaps. Nothing else in the database stirs: no member is involved, no fee exists yet, and no other table needs to know.',
    },
    {
      kind: 'para',
      text: 'The wide sheet cannot receive the film that cleanly, because every row on the sheet is a FEE row. To record Ranbhoomi at all, the clerk must mint a row of thirteen cells, and most of them have no honest content yet. If the booking is not signed: only the film card fills — title, genre, minutes — and the other ten cells (slip, mid, mname, mcity, hall, hour, seats, cname, amount, paid_on) must be born null. Three filled cells, ten nulls, in a row that exists mostly to exist. If the booking is signed but no member has paid: the screening card fills too — hall, hour, seats, caretaker — and the row reaches seven filled cells with six nulls, all on the member and fee side. This half-empty creature is the **ghost row** — a row minted for one new fact, padded with nulls the world has not earned yet. The ghost row is the **insert anomaly**: the sheet’s shape forces new facts to enter wrapped in nulls.',
    },
    { kind: 'figure', caption: 'The insert anomaly priced: Ranbhoomi unscheduled fills 3 of 13 cells (10 red null voids). Scheduled with no fee it fills 7 of 13 (6 nulls). The BCNF film table takes the same film as a full 5-cell row with zero nulls once the booking is signed.', svg: db5AFig3() },
    {
      kind: 'para',
      text: 'Set the two designs side by side at the same moment — booking signed, no fee yet. The ledger row: seven filled, six null. The nulls are not information. They are padding shouting “not yet”. The split design: one full five-cell film row, zero nulls, and the fee table simply has NO row for Ranbhoomi. Why is that honest? Because absence of a fee is a fact about the world, and a missing row states it perfectly. This is the design insight the insert anomaly teaches: a well-split schema never uses null to mean “has not happened yet”, because “not yet” is expressed by the row not existing. The sheet is forced to keep every fact on one page. So it must store the waiting itself as nulls.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Nulls that mean “not yet” vs nulls that mean “does not exist”',
      text: 'Chapter 3’s null lesson drew the line: some nulls say a value is unknown or unrecorded, others say no value CAN exist. The ghost row’s ten nulls are the third kind the club now meets — “not yet”, a timestamp of waiting. They are the most corrosive, because they masquerade as data. A count over amount must skip them. An average over amount silently shifts. A mailing list joined on the sheet drops the film the row was minted for. When inserts must manufacture nulls, every aggregate downstream inherits the fiction.',
    },
    {
      kind: 'para',
      text: 'The aggregate damage deserves its own sentence, because it connects the anomaly to the club’s shipped history. Chapter 3’s fee census — sum 510, average 102, maximum 260, minimum 0 — was computed live from five honest rows. Now imagine the ghost row sitting in the sheet while that census runs. Sum is safe (null skips). But the average over COUNT(*) divides by six where five fees exist. Min/max stay lucky this time. And a count of “fees settled in March” reads a memberless, amountless phantom as one. Every null the insert anomaly manufactures is a small tax on every future query. And the tax scales with how many ghost rows the office mints while films wait for their season.',
    },
    {
      kind: 'example',
      title: 'Write the ghost row for unscheduled Ranbhoomi, naming every forced null',
      steps: [
        'Sol. Split: fill what the club knows, then walk the thirteen columns in order.',
        'Take the known card: ftitle = Ranbhoomi, fgenre = drama, fminutes = 133 — three cells with honest content.',
        'Now, the forced nulls, named: slip (no fee, so no serial), mid and mname and mcity (no member), hall and hour (no booking), seats and cname (no hall means no capacity or caretaker), amount and paid_on (no payment).',
        'So, the row is 3 filled cells and 10 nulls — 76.9% of the row is padding. Three facts of information, ten claims of nothing.',
        'Hence the sheet can only hold the new film by holding ten claims it cannot back, while the split design holds the same film as one complete row and holds nothing else at all.',
      ],
      answer: 'the ghost row: 3 filled (title, genre, minutes), 10 forced nulls (slip, mid, mname, mcity, hall, hour, seats, cname, amount, paid_on)',
    },
    { kind: 'heading', text: 'The Delete Anomaly' },
    {
      kind: 'para',
      text: 'The home version first. Grandma’s address is written on the jam jar’s sticker — the only place you wrote it. The jam is finished, so you peel the sticker off to reuse the jar. The address leaves with the sticker, and it is gone for good. Keep the only copy of a fact on a thing you will throw away, and the fact goes with it. The third event runs that trap backwards. Slip 5 is Divya’s fee for Sahib — the amount 0, the waived fee the club issued so the sheet would balance. Waived fees do not belong on a money ledger forever: the office decides to purge the zero-amount rows at season’s end and runs one DELETE on slip 5. One row, thirteen cells, gone. In the split design that is exactly what would happen — fee table loses one row of its five, and nothing else changes, because Divya’s facts live in the member table and Sahib’s live in the film table, untouched by fee housekeeping.',
    },
    {
      kind: 'para',
      text: 'On the wide sheet the same delete is a theft. Slip 5 was the ONLY row carrying Nashik — Divya is the club’s one Nashik member — so when her row leaves, the city leaves with it. The sheet’s city set collapses from Pune, Delhi, Nashik to Pune and Delhi, and no cell anywhere remembers the club has a presence in Nashik. Slip 5 was also Divya’s ONLY row, so her name vanishes too: the sheet now carries three members where it carried four, a quarter of its member census erased by one fee purge. This theft is the **delete anomaly** — removing one row destroys every fact whose last copy lived in it. What survives? The film: Sahib also rides slip 1 (Ana’s 60), so the title set keeps Sahib. The film had a second witness and the member did not.',
    },
    {
      kind: 'para',
      text: 'Generalize the theft and the pattern is grim. On a wide sheet, a member’s facts survive only while the member keeps paying. Membership facts become hostages of fee activity — a season of no payments erases a member from the club’s memory as surely as an expulsion would. The delete anomaly is the census’s third verdict. The sheet does not merely store facts redundantly. It stores SOME facts ONLY redundantly. And a fact with one copy is one delete away from not existing.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The delete anomaly is the update anomaly read backwards',
      text: 'The update anomaly says: one fact, many copies. Changing it costs a touch per copy, and a missed touch stores a lie. The delete anomaly says the same law in reverse: remove the row, and every fact whose LAST copy lived there is destroyed. Both are the single disease of storage shape. Copies spread writes thin and delete deep. One cure removes both: store each fact once. Remember the two notebooks and the torn sticker — one story told twice.',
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
        'Hence one delete of one fee stole one city and one member while sparing the film. Exactly the facts the sheet stored ONCE were the facts it lost.',
      ],
      answer: 'the delete removes 13 cells and 2 whole facts — Nashik and Divya — while Sahib survives via slip 1',
    },
    {
      kind: 'para',
      text: 'Rank the three anomalies for severity and the ordering is instructive. The update anomaly is the most likely. Members move, halls get re-seated, films re-grade — and its damage compounds silently. The insert anomaly is the most structural. It fires the moment a film arrives, and it cannot be dodged by clerk care — only by not recording facts, which is its own corruption. The delete anomaly is the most violent. One statement, permanent loss, no undo in the sheet — but it waits for housekeeping events like fee purges. None of the three can be fixed inside the sheet. Adding columns manages symptoms. So do validation and careful procedures. The disease is the shape, and the cure is a redesign.',
    },
    { kind: 'heading', text: 'The Scaling Law' },
    {
      kind: 'para',
      text: 'A five-slip snapshot makes the wide sheet look almost affordable, so the census must scale before it can judge. One Saturday is not a season. Let S be the number of fee slips in a season, with the same member, film and hall world behind them — the club does not gain a new member or film per slip. It gains FEES. The ledger’s cost is now easy to say. Each new slip is one new row of thirteen cells, so the sheet stores 13 × S cells. The question that decides the redesign: what does the split design store for the same S?',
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
    { kind: 'figure', caption: 'The scaling law: the ledger grows 13 cells per slip, the BCNF rebuild 36 + 5 per slip. The lines cross at S = 4.5, and the split wins every season of 5 slips or more — the gap widens 8 cells per slip, forever.', svg: db5AFig4() },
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
      text: 'Read the crossover honestly, because S = 4.5 is a surprisingly small number. The club crossed it in week one — five slips is one good Saturday. That means the wide sheet was never actually cheaper at any point in the club’s real history except its very first evening. The four-cell advantage the snapshot showed was the crossover’s last breath. And unlike most crossovers, this one never wobbles back. The 8-cells-per-slip gap is monotone, so every additional slip widens the rebuild’s lead. A season of 20 slips sees the sheet at double the rebuild’s storage. A 100-slip season sees it at 2.4 times.',
    },
    {
      kind: 'para',
      text: 'The deeper number is the ratio 13/5 = 2.6. It says the sheet pays 2.6 cells for every cell the rebuild pays ON EVERY INSERT — the sixth slip and the six-hundredth alike. Why? Because the copies that make the sheet wide are re-bought with each new row. This is the insert anomaly and the scaling law meeting: the forced-null ghost rows and the 2.6× storage rate are the same fact seen from two sides. A design that stores each fact once pays 5 cells per new fee (the fee’s own five columns) and never pays again for the member, film or hall facts the fee references.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The scaling law of the wide sheet',
      text: 'A wide sheet of L columns storing S slips costs L × S cells. The split design storing the same world costs F + B × S, where F is the fixed cost of the once-stored entity tables and B the per-slip cost of the fact table. The crossover is S* = F/(L − B); beyond it the split wins, and the per-slip storage ratio L/B is constant in S. For the club: L = 13, F = 36, B = 5 — S* = 4.5, ratio 2.6.',
    },
    { kind: 'formula', name: 'Scaling law and crossover', latex: 'L(S) = 13S, \\quad B(S) = 36 + 5S, \\quad S^{*} = \\frac{36}{13-5} = 4.5', note: 'the sheet wins only below 4.5 slips. The club crossed the crossover in week one, and the gap grows 8 cells per slip, forever' },
    { kind: 'formula', name: 'Per-new-slip storage ratio', latex: '\\frac{13}{5} = 2.6', note: 'every new slip writes 13 sheet cells vs 5 rebuild cells — the ratio is independent of S, the insert anomaly priced as a rate' },
    { kind: 'heading', text: 'The Redesign Preview' },
    {
      kind: 'para',
      text: 'Every census in this lesson points one direction. The fix is a SPLIT, not a bigger sheet. Giving the sheet a fourteenth column cannot un-store Pune four times, and no clerk discipline survives a season of manual hunting. The cure has a name: **decomposition** — breaking one wide table into several narrow tables, each holding its own facts once. The club already knows what the split looks like, because ch.4 built it by hand: member(mid, mname, mcity), the film table with its screening facts, hallinfo(hall, seats, cname), and fee(slip, mid, ftitle, amount, paid_on). The scaling law’s rebuild IS that design — 36 fixed cells plus 5 per fee. And every anomaly in sections 3 to 5 dissolves inside it: Cara’s move touches one row, Ranbhoomi enters as one full row with no fee row at all, and the purge of slip 5 removes a fee and only a fee.',
    },
    {
      kind: 'para',
      text: 'What ch.4 could not do was PROVE the split was forced. The whiteboard design was judgement — good judgement, but judgement. Chapter 5’s remaining lessons build the machinery that derives the same tables from data. 5.2 defines functional dependencies (the club’s six business rules, including the seasonal law one film, one screening) and the closure algorithm that computes everything a set of columns decides. 5.3 turns dependencies into keys and the normal forms — 2NF, 3NF, BCNF — that mechanically split the ledger exactly where the census showed the copies. 5.4 finishes the story with multi-valued dependencies and the honest tradeoffs (BCNF can lose a dependency; the circle witness shows when). The anomalies gave the reasons. The machinery gives the proof.',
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
      text: 'GATE’s CSE syllabus section 9 prices “Integrity constraints, normal forms” as its own line. UGC-NET’s Computer Science unit 4 prices “Normalization: functional dependencies, normal forms”. Both papers open their normalization questions exactly the way this lesson closes: given a wide relation, identify the update, insert and delete anomalies, then decompose. The anomaly census is the opening argument of the whole topic. Examiners reward answers that QUANTIFY the redundancy (17 copies, 65 cells, 2.6× per slip) before naming the normal form. The quantification proves the decomposition is needed, not recited.',
    },
    {
      kind: 'para',
      text: 'One habit closes the lesson: carry the census into every design meeting the club will ever run. Before accepting any wide table — a report export, a spreadsheet import, a legacy print — do three things. Count its cells. Count its distinct values per descriptive column. Price the three anomalies on one real row each. Ten minutes of highlighter arithmetic converts “this export feels fragile” into “this export carries 41 copies and loses a fact per delete”. That sentence, not intuition, is what sends a schema to the normal forms with confidence.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Redundancy', def: 'storing the same fact in more cells than one. The season ledger spends 65 cells to say what 61 cells say once each, with 17 of its cells repeating facts the club already stores.' },
        { term: 'Update anomaly', def: 'the multi-row edit trap. A fact with k copies costs k touches, and a missed touch stores a self-contradiction with no error message (Cara’s move: Mumbai on slip 3, Pune on slip 4).' },
        { term: 'Insert anomaly', def: 'the forced-null trap. A new fact with no fee yet must enter the wide sheet as a ghost row — 3 filled / 10 null unscheduled, 7 filled / 6 null scheduled — where the split design inserts with zero nulls.' },
        { term: 'Delete anomaly', def: 'the hostage trap. Deleting one fee row destroys every fact whose last copy lived in it (slip 5 takes Nashik and Divya; Sahib survives via slip 1).' },
        { term: 'Fact-copy', def: 'one redundant repeat of a stored fact. Count per column as cells − distinct values: city 2, genre 3, minutes 2, hall 2, hour 3, seats 2, caretaker 2, name 1 — 17 in total.' },
        { term: 'Storage scaling', def: 'how storage grows with season size: the ledger 13 × S cells vs the BCNF rebuild 36 + 5 × S. Crossover S = 4.5. Every new slip pays 13 vs 5 cells, a 2.6 ratio constant in S.' },
        { term: 'Atomic cell (1NF)', def: 'every cell holds exactly one value, no packed lists. The ledger is honest 1NF, which is why its disease is redundancy and not atomicity. Packing Ana’s two phones into one cell is the 1NF violation to refuse.' },
        { term: 'Decomposition', def: 'the fix for copies. Split the wide sheet into member, film, hallinfo and fee tables that store each fact once — 36 fixed cells plus 5 per fee. The design ch.4 built by hand and ch.5 derives mechanically.' },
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
          explain: 'the census is explicit: 65 cells, 17 of them repeats of facts stored once elsewhere — redundancy, not atomicity. Option 0 ignores the anomaly bill. Option 1 is exactly the packing anti-example (Ana’s two phones in one cell) that 1NF forbids. Options 3 and 4 misread both the schema and 1NF, which never limits column count and never objects to repeated values.',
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
          explain: 'the cost is the member’s copy count: Cara rides slips 3 and 4, so 2 touches. The missed-row walk leaves Mumbai on slip 3 and Pune on slip 4, and no per-row check fires because each row alone is valid. Ana’s move touches 1 — members are not the unit, copies are, which is why option 2’s per-member pricing is the trap.',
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
          explain: 'unscheduled, only the film card fills: 3 of 13. The other ten (slip, mid, mname, mcity, hall, hour, seats, cname, amount, paid_on) must be born null. Option 2 prices the SCHEDULED case (7/6). Option 4 prices the BCNF film row after the booking is signed. Option 0 describes a copy the sheet has nowhere to copy from, and option 1 is what a cross-row constraint might do — but nothing in the sheet can state one yet.',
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
          explain: 'slip 5 was the ONLY Nashik row and Divya’s ONLY row. So one delete steals a city and a member: the sheet’s members fall from four to three. Sahib survives because slip 1 still carries it. Options 2 and 3 invent second rows that do not exist. Option 0 forgets the sheet stores member and city facts only inside fee rows. Option 4 overstates — four slips survive.',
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
          explain: 'the integer check: at S = 4 the sheet holds 52 vs 56 (sheet ahead); at S = 5 it is 65 vs 61 (rebuild ahead), and the gap grows 8 cells per slip forever after. Option 2 stops reading at the fixed cost. Option 3 confuses the crossover slip count with a cell delta. Option 0 ignores the sheet’s genuine lead below the crossover. Option 4 denies a constant computed from the pinned world.',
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
                'Hence the sheet holds 65 cells. The census will show 17 of them are repeats of facts the club already stores.',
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
                'Hence fgenre carries 3 redundant fact-copies. It is tied with hour for the largest census in the sheet.',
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
                'Hence the delta is modest. The real bill is the 17 copies’ anomaly exposure (update lies, insert nulls, delete thefts), plus the 8-cells-per-slip scaling gap that the delta already belongs to.',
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
                'Hence any per-row INSERT/UPDATE check stays silent. Catching the lie needs a cross-row constraint, and the cheapest cross-row cure is the split itself, where m3 has one row and cannot disagree with itself.',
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
                'Hence the honest reading: from the 5th slip on the split wins every season. The club crossed the crossover in week one, and the 8-cells-per-slip gap never wobbles back.',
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
                'Hence validation manages one symptom of one anomaly. The SPLIT removes the copies themselves — the disease, not the symptom.',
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

// ===================== SEAT B — lesson 5.2 =====================

/* ==================================================================
 * seat B — lesson 5.2 'Functional Dependencies and Closure'
 * Database Management Systems ch.5 'Normalization'
 * (EXAM-GAP LANE RUN 38, job 3-b)
 *
 * Every number is recomputed by docs/research/dbms-ch05-wip/v-db5B.ts
 * (52 checks; the bulk closure walks, the 8191-subset lattice census,
 * the 720-order permutation study, the minimal-cover craft, the
 * seasonal probe, the format floors). STUDY-NEVER-REPRODUCE: every
 * figure, callout, quiz item and exercise below is OUR OWN; the SKS 7e
 * closure machinery and Armstrong's 1974 axiomatization are absorbed,
 * not copied (provenance: cs-db-sks7e-ch7, cs-db-gate-s9,
 * cs-db-ugcnet-u4).
 * ================================================================== */

const c5B = {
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
const f5B = 'ui-sans-serif, system-ui, sans-serif'
const r5B = (v: number): number => Math.round(v * 10) / 10

const db5BTxt = (
  x: number, y: number, s: string,
  size = 11.5, color = c5B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c5B.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5B(x)}" y="${r5B(y)}" font-family="${f5B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db5BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c5B.ink, w = 2, dash = '',
): string =>
  `<line x1="${r5B(x1)}" y1="${r5B(y1)}" x2="${r5B(x2)}" y2="${r5B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db5BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r5B(x)}" y="${r5B(y)}" width="${r5B(w)}" height="${r5B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const db5BDot = (x: number, y: number, r: number, fill: string): string =>
  `<circle cx="${r5B(x)}" cy="${r5B(y)}" r="${r}" fill="${fill}"/>`

const db5BArrow = (x1: number, y1: number, x2: number, y2: number, color = c5B.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 9, by = y2 - uy * 9
  const px = -uy, py = ux
  return db5BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r5B(x2)},${r5B(y2)} ${r5B(bx + px * 4)},${r5B(by + py * 4)} ${r5B(bx - px * 4)},${r5B(by - py * 4)}" fill="${color}"/>`
}

const db5BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the FD map: 13 attribute nodes in ledger-column order,
   the six rules as labeled arrow rows */
const db5BFig1 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(400, 26, 'THE FD MAP: THIRTEEN ATTRIBUTES, SIX RULES, THREE FAMILIES', 13, c5B.slate, 'middle', '700'))
  const chips = ['slip', 'mid', 'mname', 'mcity', 'ftitle', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on']
  const prime = ['slip', 'mid', 'ftitle']
  for (const [i, a] of chips.entries()) {
    const x = 19 + i * 59
    const isPrime = prime.includes(a)
    p.push(db5BRrect(x, 56, 54, 32, 6, isPrime ? c5B.panel : c5B.white, isPrime ? c5B.violet : c5B.sep, isPrime ? 2 : 1.4))
    p.push(db5BTxt(x + 27, 76, a, 11, isPrime ? c5B.violet : c5B.mid, 'middle', isPrime ? '700' : '600'))
  }
  p.push(db5BTxt(400, 106, 'violet outlines mark the PRIME attributes — the two candidate keys live among them', 11, c5B.violet))
  const rows: Array<[string, string, string, string, string]> = [
    ['F1', 'mid', 'mname, mcity', 'the member card', c5B.teal],
    ['F2', 'ftitle', 'fgenre, fminutes', 'the film card', c5B.teal],
    ['F3', 'hall', 'seats, cname', 'the hall card', c5B.teal],
    ['F4', '(mid, ftitle)', 'amount, paid_on, slip', 'the fee identity', c5B.amber],
    ['F5', 'slip', 'mid, ftitle', 'the print serial', c5B.amber],
    ['F6', 'ftitle', 'hall, hour', 'the seasonal rule', c5B.violet],
  ]
  rows.forEach(([id, lhs, rhs, gloss, col], i) => {
    const yL = 136 + i * 30
    p.push(db5BRrect(40, yL - 12, 120, 24, 6, c5B.white, col, 1.8))
    p.push(db5BTxt(100, yL + 4, lhs, 11, col, 'middle', '700'))
    p.push(db5BArrow(168, yL, 400, yL, col, 2.2))
    p.push(db5BTxt(284, yL - 7, id, 11.5, col, 'middle', '700'))
    p.push(db5BTxt(412, yL + 4, rhs, 11.5, c5B.ink, 'start', '600'))
    p.push(db5BTxt(560, yL + 4, gloss, 11.5, c5B.mid, 'start', '600'))
  })
  p.push(db5BTxt(400, 322, 'teal = entity cards (F1, F2, F3) · amber = the fee pair (F4, F5) · violet = the seasonal rule (F6)', 11.5, c5B.mid))
  return db5BSvg(800, 336,
    'The FD map: a strip of the thirteen ledger attributes in column order with prime attributes outlined, and six labeled arrow rows, one per rule, from each left-hand side to its right-hand attributes', p)
}

/* Fig 2 — the closure walkways: three rails with pinned pass sizes */
const db5BFig2 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(400, 26, 'THE CLOSURE WALKWAYS: THREE RAILS, EVERY PASS SIZED', 13, c5B.slate, 'middle', '700'))
  const rail = (yL: number, label: string, stations: Array<[number, string, boolean]>, ann: Array<[number, number, string, string]>) => {
    p.push(db5BTxt(50, yL - 26, label, 11.5, c5B.slate, 'start', '700'))
    p.push(db5BLine(90, yL, 720, yL, c5B.sep, 2))
    for (const [x, size, hot] of stations) {
      p.push(db5BDot(x, yL, 5, hot ? c5B.teal : c5B.ink))
      p.push(db5BTxt(x, yL - 12, size, 12, hot ? c5B.teal : c5B.ink, 'middle', '700'))
    }
    for (const [x, y, t, col] of ann) p.push(db5BTxt(x, y, t, 11, col))
  }
  rail(108, 'mid+ — the member card', [[140, '1', false], [400, '3', false], [640, '3', false]], [
    [400, 126, 'pass 1 · F1 fires — +mname, mcity', c5B.mid],
    [640, 142, 'pass 2 · nothing — converged', c5B.mid],
  ])
  rail(200, 'ftitle+ — the film card', [[140, '1', false], [300, '5', false], [480, '7', false], [660, '7', false]], [
    [300, 218, 'pass 1 · F2, F6 fire — +2 +2', c5B.mid],
    [480, 234, 'pass 2 · F3 fires — +seats, cname', c5B.mid],
    [660, 234, 'pass 3 · nothing — 7', c5B.mid],
  ])
  rail(292, '(mid, ftitle)+ — the fee identity', [[140, '2', false], [300, '11', false], [480, '13 = ALL', true], [660, '13', true]], [
    [300, 310, 'pass 1 · F1, F2, F4, F6 — +9', c5B.mid],
    [480, 326, 'pass 2 · F3 — 13 = ALL', c5B.teal],
    [660, 326, 'pass 3 · nothing', c5B.mid],
  ])
  p.push(db5BTxt(400, 340, 'the bulk census is order-free; the textbook sweep reshuffles pass boundaries across 720 orders — the closures never move', 11, c5B.mid))
  return db5BSvg(800, 352,
    'Three closure walkway rails with pass-by-pass sizes: mid plus growing 1 to 3, ftitle plus growing 1 to 5 to 7, and the pair mid ftitle growing 2 to 11 to 13, the last station marked ALL', p)
}

/* Fig 3 — the lattice key census */
const db5BFig3 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(400, 26, 'THE KEY CENSUS BY LATTICE: 8191 SUBSETS WALKED, EXACTLY 2 KEYS', 13, c5B.slate, 'middle', '700'))
  /* edges first (under the boxes) */
  p.push(db5BLine(386, 366, 160, 325, c5B.sep, 1.6))
  p.push(db5BLine(390, 360, 355, 325, c5B.sep, 1.6))
  p.push(db5BLine(410, 360, 530, 325, c5B.sep, 1.6))
  p.push(db5BLine(413, 365, 700, 325, c5B.sep, 1.6))
  p.push(db5BLine(360, 283, 420, 233, c5B.sep, 1.6))
  p.push(db5BLine(530, 283, 460, 233, c5B.sep, 1.6))
  p.push(db5BLine(700, 283, 685, 233, c5B.sep, 1.6))
  p.push(db5BLine(440, 193, 440, 138, c5B.sep, 1.6))
  p.push(db5BLine(170, 283, 363, 138, c5B.teal, 2, '5 4'))
  p.push(db5BTxt(268, 347, '+slip', 11, c5B.mid))
  p.push(db5BTxt(368, 344, '+mid', 11, c5B.mid))
  p.push(db5BTxt(468, 347, '+ftitle', 11, c5B.mid))
  p.push(db5BTxt(560, 344, '+hall', 11, c5B.mid))
  p.push(db5BTxt(390, 258, '+ftitle', 11, c5B.mid))
  p.push(db5BTxt(496, 258, '+mid', 11, c5B.mid))
  p.push(db5BTxt(695, 258, '+mid', 11, c5B.mid))
  p.push(db5BTxt(240, 210, 'slip+ = 13', 11, c5B.teal, 'middle', '700'))
  p.push(db5BTxt(240, 226, 'the F5 chain never stops', 11, c5B.teal))
  p.push(db5BTxt(470, 168, 'F4 imports slip — F5 closes the loop', 11, c5B.mid, 'start'))
  /* the ALL box */
  p.push(db5BRrect(350, 96, 180, 40, 8, c5B.white, c5B.teal, 2.4))
  p.push(db5BTxt(440, 112, 'ALL 13 ATTRS', 12.5, c5B.teal, 'middle', '700'))
  p.push(db5BTxt(440, 128, 'closure = everything', 11, c5B.mid))
  /* level 2 */
  p.push(db5BRrect(350, 193, 180, 40, 8, c5B.white, c5B.teal, 2.6))
  p.push(db5BTxt(440, 209, '{mid, ftitle}', 12, c5B.teal, 'middle', '700'))
  p.push(db5BTxt(440, 225, 'KEY · closure 13', 11, c5B.teal, 'middle', '700'))
  p.push(db5BRrect(610, 193, 160, 40, 8, c5B.white, c5B.sep, 1.6))
  p.push(db5BTxt(690, 209, '{mid, hall}', 11.5, c5B.ink, 'middle', '600'))
  p.push(db5BTxt(690, 225, 'closure 6 · fails', 11, c5B.red, 'middle', '600'))
  /* level 1 */
  p.push(db5BRrect(100, 283, 140, 40, 8, c5B.white, c5B.teal, 2.6))
  p.push(db5BTxt(170, 299, '{slip}', 12, c5B.teal, 'middle', '700'))
  p.push(db5BTxt(170, 315, 'KEY · closure 13', 11, c5B.teal, 'middle', '700'))
  p.push(db5BRrect(300, 283, 120, 40, 8, c5B.white, c5B.sep, 1.6))
  p.push(db5BTxt(360, 299, '{mid}', 11.5, c5B.ink, 'middle', '600'))
  p.push(db5BTxt(360, 315, 'closure 3 · fails', 11, c5B.red, 'middle', '600'))
  p.push(db5BRrect(470, 283, 130, 40, 8, c5B.white, c5B.sep, 1.6))
  p.push(db5BTxt(535, 299, '{ftitle}', 11.5, c5B.ink, 'middle', '600'))
  p.push(db5BTxt(535, 315, 'closure 7 · fails', 11, c5B.red, 'middle', '600'))
  p.push(db5BRrect(650, 283, 110, 40, 8, c5B.white, c5B.sep, 1.6))
  p.push(db5BTxt(705, 299, '{hall}', 11.5, c5B.ink, 'middle', '600'))
  p.push(db5BTxt(705, 315, 'closure 3 · fails', 11, c5B.red, 'middle', '600'))
  /* the empty set */
  p.push(`<circle cx="400" cy="372" r="16" fill="${c5B.white}" stroke="${c5B.sep}" stroke-width="2"/>`)
  p.push(db5BTxt(400, 377, '{ }', 12, c5B.ink, 'middle', '700'))
  p.push(db5BTxt(450, 377, 'the empty set — closure 0', 11, c5B.mid, 'start'))
  p.push(db5BTxt(620, 360, '+9 more singletons — all closure 1, all fail', 11, c5B.mid))
  p.push(db5BTxt(400, 406, 'exactly two MINIMAL sets reach all 13 — the print serial {slip} and the fee identity {mid, ftitle}', 11.5, c5B.slate, 'middle', '700'))
  return db5BSvg(800, 420,
    'The subset lattice at its informative corner: the empty set at the base, singletons slip mid ftitle and hall with their closure sizes and failures, the pair mid ftitle boxed as the second key, mid hall a dead end at 6, and the ALL 13 box at the top', p)
}

/* Fig 4 — the seasonal probe panel */
const db5BFig4 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(400, 26, 'THE SEASONAL PROBE: DROP F6, LET slip CARRY hall AND hour', 13, c5B.slate, 'middle', '700'))
  p.push(db5BRrect(30, 50, 340, 240, 10, c5B.panel, c5B.slate, 2.2))
  p.push(db5BRrect(430, 50, 340, 240, 10, c5B.white, c5B.violet, 2.4))
  p.push(db5BTxt(200, 74, 'WITH F6 — the ledger ships it', 12, c5B.slate, 'middle', '700'))
  p.push(db5BTxt(600, 74, 'WITHOUT F6 — slip → hall, hour', 12, c5B.violet, 'middle', '700'))
  const left = [
    [100, 'ftitle+ = 7 — the film card carries'],
    [118, 'hall, hour, seats, cname'],
    [142, 'slip+ walk: 1 → 3 → 11 → 13'],
    [160, 'pair+ walk: 2 → 11 → 13 = ALL'],
    [186, 'candidate keys: {slip}, {mid, ftitle}'],
    [204, 'partials: 3 FDs / 6 non-prime cols'],
  ] as Array<[number, string]>
  for (const [y, t] of left) p.push(db5BTxt(48, y, t, 11, c5B.slate, 'start', '600'))
  const right = [
    [100, 'ftitle+ = 3 — the film card keeps'],
    [118, 'only fgenre, fminutes'],
    [142, 'slip+ walk: 1 → 5 → 13'],
    [160, 'pair+ walk: 2 → 9 → 11 → 13'],
    [186, 'candidate keys HOLD: the same two'],
    [204, 'partials: 2 FDs / 4 non-prime cols'],
  ] as Array<[number, string]>
  for (const [y, t] of right) p.push(db5BTxt(448, y, t, 11, c5B.violet, 'start', '600'))
  p.push(db5BArrow(374, 170, 426, 170, c5B.amber, 2.4))
  p.push(db5BTxt(400, 146, 'F6', 11, c5B.amber, 'middle', '700'))
  p.push(db5BTxt(400, 162, 'dies', 11, c5B.amber, 'middle', '700'))
  p.push(db5BTxt(400, 310, 'the key census holds; the closures move — the FD set is the schema\u2019s argument', 11.5, c5B.slate, 'middle', '700'))
  return db5BSvg(800, 326,
    'The seasonal probe panel: the shipped world with ftitle plus at 7, slip plus walking 1 3 11 13 and two keys beside the no-season world with ftitle plus dropped to 3, slip plus walking 1 5 13 and the same two keys', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol Fig 1 — the slip+ walk rail */
const db5BSol1 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(50, 40, 'slip+ — the full walk, sized at every pass', 11.5, c5B.slate, 'start', '700'))
  p.push(db5BLine(90, 78, 740, 78, c5B.sep, 2))
  p.push(db5BDot(120, 78, 5, c5B.ink))
  p.push(db5BTxt(120, 66, '1', 12, c5B.ink, 'middle', '700'))
  p.push(db5BDot(300, 78, 5, c5B.ink))
  p.push(db5BTxt(300, 66, '3', 12, c5B.ink, 'middle', '700'))
  p.push(db5BDot(480, 78, 5, c5B.ink))
  p.push(db5BTxt(480, 66, '11', 12, c5B.ink, 'middle', '700'))
  p.push(db5BDot(660, 78, 5, c5B.teal))
  p.push(db5BTxt(660, 66, '13', 12, c5B.teal, 'middle', '700'))
  p.push(db5BTxt(300, 104, 'pass 1 · F5 → +mid, ftitle', 11, c5B.mid))
  p.push(db5BTxt(486, 104, 'pass 2 · F1, F2, F4, F6 → +8', 11, c5B.mid))
  p.push(db5BTxt(486, 136, 'the two cards, the fee, the seasonal pair', 11, c5B.mid))
  p.push(db5BTxt(660, 120, 'pass 3 · F3 → +seats, cname — ALL', 11, c5B.teal, 'middle', '700'))
  p.push(db5BTxt(400, 158, 'the serial bridges member, film, fee and screening — one attribute keys the whole ledger', 11, c5B.mid))
  return db5BSvg(800, 172,
    'The slip plus walk rail with four stations sized 1, 3, 11 and 13, each pass annotated with the rules that fired, ending at ALL in teal', p)
}

/* Sol Fig 2 — the extraneous-attribute test panel */
const db5BSol2 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(400, 26, 'THE EXTRANEOUS TEST: CAN ANY LHS ATTRIBUTE OF F4 LEAVE?', 13, c5B.slate, 'middle', '700'))
  p.push(db5BRrect(40, 48, 340, 120, 8, c5B.panel, c5B.slate, 2.2))
  p.push(db5BTxt(210, 72, 'probe A — drop mid', 12, c5B.slate, 'middle', '700'))
  p.push(db5BTxt(58, 94, '(ftitle)+ under the rules without F4:', 11, c5B.mid, 'start', '600'))
  p.push(db5BTxt(58, 112, 'the 7-attr film card — no fee facts in it', 11, c5B.mid, 'start', '600'))
  p.push(db5BTxt(58, 132, 'amount, paid_on, slip all absent — mid stays', 11, c5B.red, 'start', '700'))
  p.push(db5BRrect(430, 48, 340, 120, 8, c5B.white, c5B.slate, 2.2))
  p.push(db5BTxt(600, 72, 'probe B — drop ftitle', 12, c5B.slate, 'middle', '700'))
  p.push(db5BTxt(448, 94, '(mid)+ under the rules without F4:', 11, c5B.mid, 'start', '600'))
  p.push(db5BTxt(448, 112, 'the 3-attr member card — no fee facts in it', 11, c5B.mid, 'start', '600'))
  p.push(db5BTxt(448, 132, 'amount, paid_on, slip all absent — ftitle stays', 11, c5B.red, 'start', '700'))
  p.push(db5BTxt(400, 192, 'neither attribute is extraneous — the pair (mid, ftitle) is minimal', 12, c5B.teal, 'middle', '700'))
  return db5BSvg(800, 210,
    'The extraneous attribute test panel: probe A dropping mid finds ftitle plus at 7 attributes without the fee facts, probe B dropping ftitle finds mid plus at 3, and the verdict that neither attribute is extraneous', p)
}

/* Sol Fig 3 — the axiom ladder */
const db5BSol3 = (): string => {
  const p: string[] = []
  p.push(db5BTxt(400, 26, 'THE AXIOM LADDER: THREE RULES, THREE CLUB INSTANCES', 13, c5B.slate, 'middle', '700'))
  p.push(db5BRrect(30, 50, 740, 52, 8, c5B.panel, c5B.teal, 2))
  p.push(db5BTxt(54, 72, 'REFLEXIVITY', 11.5, c5B.teal, 'start', '700'))
  p.push(db5BTxt(54, 92, '(mid, ftitle) → mid — any attribute set determines its own parts', 11.5, c5B.ink, 'start', '600'))
  p.push(db5BRrect(60, 114, 710, 52, 8, c5B.white, c5B.amber, 2))
  p.push(db5BTxt(84, 136, 'AUGMENTATION', 11.5, c5B.amber, 'start', '700'))
  p.push(db5BTxt(84, 156, 'mid → mname stretched by ftitle gives (mid, ftitle) → (mname, ftitle)', 11.5, c5B.ink, 'start', '600'))
  p.push(db5BRrect(90, 178, 680, 52, 8, c5B.panel, c5B.violet, 2))
  p.push(db5BTxt(114, 200, 'TRANSITIVITY', 11.5, c5B.violet, 'start', '700'))
  p.push(db5BTxt(114, 220, 'slip → mid ∘ mid → mname gives slip → mname — the chain that feeds slip+', 11.5, c5B.ink, 'start', '600'))
  p.push(db5BTxt(400, 244, 'sound: no false FD derivable · complete: every implied FD reachable — 89088 implied pairs audited', 11, c5B.mid))
  return db5BSvg(800, 254,
    'The axiom ladder with three rungs, one per Armstrong axiom, each carrying its club instance, and the soundness and completeness note beneath', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonDb5B: Lesson = {
  id: 'db-functional-dependencies-closure',
  number: '5.2',
  title: 'Functional Dependencies and Closure',
  concepts: [
    'functional dependency', 'Armstrong\u2019s axioms', 'attribute closure',
    'candidate key', 'prime attribute', 'minimal cover',
    'the seasonal rule', 'key census',
  ],
  objectives: [
    'Define a functional dependency and verify or refute one against the ledger\u2019s shipped instance.',
    'Derive new FDs with reflexivity, augmentation and transitivity, plus the derived union and decomposition rules.',
    'Compute any attribute closure X+ pass by pass with pinned intermediate sizes.',
    'Brute-force the subset lattice to certify exactly two candidate keys and the 3/10 prime split.',
    'Re-run the no-season probe and state precisely which censuses move and which hold.',
    'Produce the minimal cover by right-splitting, extraneous tests and redundancy drops.',
  ],
  prerequisites: ['db-anomaly-census', 'db-relational-algebra-proved'],
  sources: ['cs-db-sks7e-ch7', 'cs-db-gate-s9', 'cs-db-ugcnet-u4'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 5.1 priced the symptoms. Seventeen redundant fact-copies sat on one five-row sheet. One update took two tries. One insert arrived nine cells short of a row. One delete erased Nashik. But a price list is not a cure. To cure the ledger we must name the disease — the FORCES that make the clerk copy the same facts again and again. Those forces are functional dependencies: the business rules that pin each attribute to certain others. Think of a rule like a family habit — every dog in the house has exactly one owner, so the owner\u2019s name rides with the dog. This lesson defines the rules formally, lists the club\u2019s six, builds the algebra that derives every consequence, and computes the two objects the whole chapter stands on: attribute closures and the candidate keys.',
    },
    {
      kind: 'para',
      text: 'The arena is the season ledger shipped in 5.1. Five fee slips. Thirteen columns in a fixed order: slip, mid, mname, mcity, ftitle, fgenre, fminutes, hall, hour, seats, cname, amount, paid_on. One row per fee slip. The clerk copies member facts, film facts and hall facts onto the print, so the door desk never needs a second page. Every number this lesson ships is recomputed by its engine — including the lattice walk over all 8191 nonempty attribute subsets. So the two keys, the three prime attributes and the thirteen right-hand slots you are about to meet are certified, not asserted. The plan runs in seven moves: define the dependency, list the six rules, build Armstrong\u2019s axioms, walk the closure algorithm, take the key census by lattice, probe what breaks when a rule dies, and finish the minimal cover.',
    },
    { kind: 'heading', text: 'From Symptoms to Laws' },
    {
      kind: 'para',
      text: 'A functional dependency is a statement about PAIRS of rows — and that is the whole subtlety. Not "every row has a name". Not "mid comes before mname". Instead: whenever two rows agree on the left-hand attributes, they must agree on the right-hand ones. Read it as a law the data must obey, not a summary of one printout. The arrow mid → mname says: the member id determines the member name. There is exactly one name per mid in any legal state of the club — past, present and future. Which rows the table holds today can REFUTE such a law: one contradicting pair kills it. But five rows can never fully PROVE one. Proof lives in the business, not in five rows.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Functional dependency — the formal object',
      text: 'A relation R with attribute sets X and Y satisfies the functional dependency X → Y if and only if every pair of tuples t1, t2 of R that agree on all attributes of X also agree on all attributes of Y — formally, t1[X] = t2[X] implies t1[Y] = t2[Y]. A dependency that holds for EVERY legal instance of the schema is a constraint of the business; one that holds for a single instance by luck is none. Trivial dependencies (Y ⊆ X, as in (mid, ftitle) → mid) hold in every relation whatsoever. In five-year-old words: if two children write the same dog tag on their sheets, the owner\u2019s name beside it must match — always, on every page, in every book the club will ever keep.',
    },
    {
      kind: 'para',
      text: 'Now verify one law against the shipped instance, pair by pair. Five rows give ten candidate pairs; almost all of them disagree on mid and are thereby exempt from the test. Exactly one pair of rows shares a mid: slips 3 and 4, both Cara, m3. The test therefore reduces to a single question — do the two Cara rows agree on mname? Both print Cara. The law mid → mname passes its only live examination. Notice what the instance did NOT check: Ana\u2019s name appears once, Bala\u2019s once, Divya\u2019s once — rows that appear once can never violate the dependency, which is why the m3 repetition is the whole exam.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'For example, mid → mname: the only repeated mid is m3, and slips 3 and 4 agree on Cara — the law survives its one live test.',
        'ftitle → fminutes: Sahib repeats on slips 1 and 5 — 141 and 141; Ravan repeats on slips 2 and 4 — 128 and 128: two live pairs, both agree.',
        'hall → hour: Alpha repeats on slips 1 and 5 — hour 6 and 6; Beta repeats on slips 2 and 4 — hour 8 and 8: the hall\u2019s screening time is stable on this sheet.',
        'ftitle → amount: Sahib repeats — amount 60 on slip 1 but 0 on slip 5 — the pair DISAGREES, so the instance refutes this dependency: fees belong to the member-film pair, not to the film.',
      ],
    },
    {
      kind: 'para',
      text: 'That last refutation is as informative as the verifications. The same film carried a 60 fee from Ana and a 0 fee from Divya, so ftitle → amount is not a law of this club — which is precisely why the fee table\u2019s key is the pair (mid, film) and not film alone, a fact chapter 3 declared and this lesson will re-derive from rules. The general discipline: an instance can kill a candidate law, and repeated agreement EVIDENCES one, but the law\u2019s authority comes from the business. When the clerk\u2019s sheet and the law disagree, it is the sheet that is wrong — a missed-row update, exactly the disease 5.1 priced.',
    },
    {
      kind: 'para',
      text: 'Here is the bridge from symptoms to cure. 5.1 counted seventeen redundant fact-copies on the ledger: two copies of each member\u2019s city, three of each film\u2019s genre, and so on. Each redundant copy exists BECAUSE a law forces it to agree — mcity is copied onto two Cara slips because mid → mcity says the copies must match. It is like writing your address on every party invitation: the copies must match because they are all the one true address. The redundancy census is the shadow cast by the dependency set; learning the dependencies is learning the disease, and the normal forms of 5.3 are the surgery. Nothing in this chapter moves until the six laws below are on the table.',
    },
    { kind: 'heading', text: 'The Six Business Rules' },
    {
      kind: 'para',
      text: 'The club\u2019s dependency set ships as six rules, and they come in three families. Three entity-card rules attach descriptive facts to a single identifier: the member card (F1), the film card (F2), the hall card (F3). Two fee-pair rules encode the fee\u2019s identity and its print artifact: the pair rule (F4) and the serial rule (F5). And one seasonal rule (F6) — the odd one out, an assumption about THIS season\u2019s schedule rather than a permanent fact of membership. The map below lays the thirteen attributes in ledger-column order and draws all six rules as arrows; keep it open while the rest of the lesson walks.',
    },
    { kind: 'figure', caption: 'The FD map: thirteen attribute nodes in ledger-column order, the six rules as labeled arrows. Teal rules build entity cards, amber rules wire the fee to its print, violet is the seasonal assumption. Violet-outlined chips are the prime attributes — where the keys will live.', svg: db5BFig1() },
    {
      kind: 'table',
      caption: 'The six business rules of the season ledger — the club\u2019s minimal cover, 6 FDs carrying 13 right-hand slots.',
      head: ['rule', 'the FD', 'club gloss', 'what it feeds'],
      rows: [
        ['F1', 'mid → mname, mcity', 'the member card: one mid prints one name and one city', 'mid+ = 3 attrs'],
        ['F2', 'ftitle → fgenre, fminutes', 'the film card: one genre and one runtime per title', 'ftitle+ (the first 2)'],
        ['F3', 'hall → seats, cname', 'the hall card: capacity and caretaker live with the hall', 'hall+ = 3 attrs'],
        ['F4', '(mid, ftitle) → amount, paid_on, slip', 'the fee identity: one fee per member-film pair; the slip is 1:1 with it', 'the pair+ → 13'],
        ['F5', 'slip → mid, ftitle', 'the print serial: each slip quotes exactly one fee', 'slip+ → 13'],
        ['F6', 'ftitle → hall, hour', 'THE SEASONAL RULE: one fixed screening per film this season', 'ftitle+ (the jump to 7)'],
      ],
    },
    {
      kind: 'para',
      text: 'Read each rule as a sentence the club\u2019s manager would sign. F1: a member id determines the member\u2019s name and city — names are not unique (two members may share one), so mid, not mname, is the identifier. F2: a title determines genre and runtime — the film card, our ch.5 extension pinning minutes onto the ch.1 films. F3: a hall determines its seat count and its caretaker — one caretaker per hall, the ch.4 N:1 CARES relationship turned into a dependency. F4: the pair (mid, ftitle) determines the amount, the payment date, and the slip number — the fee\u2019s shipped key plus the fact that the door desk prints one slip per fee. F5: the slip determines the pair back — the serial\u2019s whole job is to name one fee. F6: this season, each film screens once, at one hall and one hour, so the title determines the screening.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The seasonal rule is an assumption — hold it loosely',
      text: 'F6 is not a law of cinema; it is the club\u2019s scheduling decision for 2026. The day the club adds a second screening of Sahib in Alpha at hour 8, F6 is FALSE — and, as section 6 shows, the keys\u2019 neighbourhood changes with it. Treat the rule set as the schema\u2019s argument: every conclusion in this chapter is conditional on the six rules as stated. Lesson 5.4 revisits exactly this rule when independent fact sets come apart.',
    },
    {
      kind: 'para',
      text: 'Two structural notes before the algebra. First, the six rules are already a MINIMAL cover — no rule is derivable from the other five, and no left-hand attribute can be dropped; section 7 runs the full census. Second, the six rules carry thirteen right-hand slots in total (2 + 2 + 2 + 3 + 2 + 2), and thirteen is no accident: it is the ledger\u2019s width, because F4 makes slip 1:1 with the fee and F5 hands the pair back — between them the two rules tie every attribute to the pair (mid, ftitle) one way or the other. The closures will make that exact.',
    },
    { kind: 'heading', text: 'Armstrong\u2019s Axioms' },
    {
      kind: 'para',
      text: 'A rule set implies more rules than it lists. From slip → mid and mid → mname, nobody needs new data to conclude slip → mname — the conclusion is FORCED. The craft question is which conclusions are forced and how to reach them without re-auditing rows. Armstrong\u2019s axioms answer with three inference rules — small enough to memorize, strong enough to generate EVERYTHING implied. Think of them as the grammar of the arrow: reflexivity licenses trivial arrows, augmentation lets you carry passengers, transitivity chains hops into journeys.',
    },
    {
      kind: 'derivation',
      title: 'The three axioms, priced on the club as they are stated',
      statement: 'Let X, Y, Z range over attribute sets of the thirteen-column ledger and F over its rule set. Three inference rules generate the full consequence set; two derived rules make the bookkeeping humane. Each step below states the rule formally and prices it on the club.',
      steps: [
        { label: 'reflexivity', formula: 'Y \\subseteq X \\;\\Rightarrow\\; X \\rightarrow Y', explanation: 'any attribute set determines its own parts, in every relation whatsoever. For the club: (mid, ftitle) → mid needs no rule at all — the pair contains the member. Trivial arrows cost nothing and explain why the pair\u2019s closure can never lose mid or ftitle.' },
        { label: 'augmentation', formula: 'X \\rightarrow Y \\;\\Rightarrow\\; XZ \\rightarrow YZ', explanation: 'stretch both sides by the same attributes and the arrow survives. mid → mname stretched by ftitle gives (mid, ftitle) → (mname, ftitle): appending the film to both sides changes nothing about the member fact. Augmentation is how single-card rules apply inside wider rows.' },
        { label: 'transitivity', formula: 'X \\rightarrow Y \\wedge Y \\rightarrow Z \\;\\Rightarrow\\; X \\rightarrow Z', explanation: 'the chain rule. slip → mid (F5) with mid → mname (F1) yields slip → mname; a three-hop chain slip → mid → ftitle? No — the productive chain runs slip → (mid, ftitle) via F5, then the cards open, then F3 lands: slip → seats. Chains are what let slip+ reach all thirteen.' },
        { label: 'union (derived)', formula: 'X \\rightarrow A \\wedge X \\rightarrow B \\;\\Rightarrow\\; X \\rightarrow A, B', explanation: 'two arrows with the same tail merge into one. mid → mname and mid → mcity merge into F1 exactly as shipped; the union rule is the reason a cover may be written with compound right-hand sides.' },
        { label: 'decomposition (derived)', formula: 'X \\rightarrow A, B \\;\\Rightarrow\\; X \\rightarrow A \\;\\wedge\\; X \\rightarrow B', explanation: 'and split apart again. F4 decomposes into (mid, ftitle) → amount, (mid, ftitle) → paid_on, (mid, ftitle) → slip — the right-split that section 7\u2019s cover census counts slot by slot. Union and decomposition are why compound and split forms are interchangeable.' },
      ],
      result: '$Y \\subseteq X \\Rightarrow X \\rightarrow Y$ — reflexivity, the free arrow; with augmentation and transitivity (plus union and decomposition) the axioms generate every FD the six rules imply, 89088 implied pairs on this ledger',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Armstrong, 1974 — the arrow grammar gets its proof',
      text: 'William W. Armstrong\u2019s 1974 paper on dependency structures of data relationships (written for the 1974 IFIP Congress, printed in Information Processing 74) gave functional dependencies their axiomatization. Two properties made it famous: SOUNDNESS — the rules never derive a dependency the set does not imply — and COMPLETENESS — every dependency implied by F is derivable with them, so the axioms miss nothing. The closure algorithm of the next section is the completeness theorem turned into a loop.',
    },
    {
      kind: 'para',
      text: 'Price the derived rules on the club once more, because they will carry real weight in the census. Union rebuilds F1 from two single-attribute arrows — which is why the minimal-cover census counts thirteen single-attribute slots and still calls the six-rule form a cover. Decomposition splits F4 three ways, and the split pieces are what the extraneous-attribute tests examine one slot at a time. Transitivity is the heavy lifter: slip → mname needs it, slip → seats needs a three-hop version of it, and (mid, ftitle) → hall is reflexivity (the pair contains ftitle) composed with F6. Five rules of arithmetic, endlessly reused.',
    },
    {
      kind: 'para',
      text: 'What the axioms canNOT do is invent fees out of member ids. mid → amount looks plausible — a member pays fees — but it is NOT implied: no chain from mid reaches amount, because amount is pinned to the pair, and mid alone cannot summon ftitle. The closure test of the next section draws the line mechanically: amount ∉ mid+ = 3, so mid → amount is not in F+. The engine\u2019s census gives the scale of the frontier being policed: over thirteen attributes there are 8191 possible left sides and 13 candidate right sides — 106483 candidate arrows — and the rules imply 89088 of them. Armstrong\u2019s completeness says the three axioms reach all 89088; the closure loop is the practical way to ask about any single one.',
    },
    { kind: 'heading', text: 'The Closure Algorithm, Walked' },
    {
      kind: 'para',
      text: 'The attribute closure of X, written X+, is everything the rules FORCE from X: the set of attributes reachable by firing rules whose left sides the growing set already contains. It is the single most useful object in normalization theory, because it answers the two questions everything else reduces to. Is X a superkey? Compute X+ and compare with the full attribute set. Does the rule set imply X → A? Compute X+ and look for A. One loop, two verdicts — and no data examined at all, only the rule set. Picture the detective\u2019s clue chain: each clue in hand unlocks the next card, and the loop stops when no card can be unlocked.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Attribute closure — the formal object',
      text: 'Under a set F of functional dependencies, the closure X+ of an attribute set X is the set of attributes A such that F implies X → A. It is computed by iteration: start with X; repeatedly add the right-hand side of every FD whose left-hand side is contained in the current set; stop when a full pass adds nothing. The loop terminates because the attribute universe is finite and the set only grows; the result is independent of the order in which rules are applied. In five-year-old words: it is a treasure chain — start with one clue, and every time a rule\u2019s left side is already in your hand, the rule hands you more clues, until no rule adds anything new.',
    },
    {
      kind: 'algorithm',
      title: 'Attribute closure X+ — the pass loop',
      lines: [
        { code: 'result := X', note: 'seed with the starting set' },
        { code: 'repeat', note: 'one pass per iteration' },
        { code: '  for each FD lhs -> rhs in F do', note: 'sweep the whole rule set' },
        { code: '    if lhs subset of result then result := result union rhs', note: 'the only move the loop knows' },
        { code: 'until a full pass adds nothing', note: 'the halt signal — nothing new is forced' },
        { code: 'return result', note: 'that is X+, the forced set' },
      ],
      note: 'The lesson\u2019s rails use the BULK census — each pass fires every rule whose left side the pass-start set holds, so pass counts never depend on rule order. A left-to-right sweep variant lands the same final closure with pass boundaries that shift with the listing order; the engine walks all 720 orders and the closures never move.',
    },
    {
      kind: 'para',
      text: 'Walk the smallest rail first: mid+. Seed {mid} — one attribute. Pass 1 sweeps the six rules and exactly one fits: F1 (mid → mname, mcity) adds both attributes, taking the set to 3. Pass 2 sweeps again and finds nothing — F2 and F6 want ftitle, F3 wants hall, F4 wants the pair, F5 wants slip. Halt. So mid+ = {mid, mname, mcity}, three attributes, the member card. The size 3 is worth memorizing as the member card\u2019s signature: whenever a candidate key\u2019s fate depends on what mid can summon alone, the answer is these three columns and nothing more.',
    },
    {
      kind: 'para',
      text: 'The second rail has a wrinkle the pass loop must handle honestly: ftitle+. Seed {ftitle}. Pass 1 fires TWO rules at once — F2 (ftitle → fgenre, fminutes) and F6 (ftitle → hall, hour) — because both left sides are the seed itself; the set jumps to 5. Pass 2: hall is present now, so F3 (hall → seats, cname) fires and the set reaches 7. Pass 3 confirms nothing new. So ftitle+ = {ftitle, fgenre, fminutes, hall, hour, seats, cname} — seven attributes, the film card FUSED with the screening and the hall card, because F6 hands the film its screening and F3 hands the screening\u2019s hall its capacity and caretaker. The wrinkle: the seats and cname facts must WAIT one pass, because the hall fact they depend on lands mid-walk in pass 1 — the F6 → F3 chain is the walk\u2019s one place where a dependency queues behind another.',
    },
    { kind: 'figure', caption: 'The closure walkways: mid+ converges in one productive pass (3 attrs); ftitle+ takes two (5, then 7 — the F6 → F3 chain queues the hall facts); the pair (mid, ftitle)+ reaches 11 in pass 1 and finishes at 13 = ALL in pass 2. Every intermediate size is engine-pinned.', svg: db5BFig2() },
    {
      kind: 'para',
      text: 'The third rail is the fee identity: (mid, ftitle)+. Seed {mid, ftitle} — two attributes. Pass 1 fires four rules together: F1 (+mname, mcity → 4), F2 (+fgenre, fminutes → 6), F4 (+amount, paid_on, slip → 9), and F6 (+hall, hour → 11). Pass 2 fires F3 (+seats, cname → 13). Thirteen — the whole ledger, every column. The pair is a SUPERKEY. Watch what did the work: the two entity cards opened (F1, F2), the fee paid out (F4), the seasonal rule dragged in the screening (F6), and the hall card closed the set (F3). One rule per family, all four firing within two passes.',
    },
    {
      kind: 'para',
      text: 'The fourth rail belongs to the print serial: slip+. Seed {slip}. Pass 1: only F5 fits, adding mid and ftitle — 3 attributes. Pass 2: everything opens at once — F1 and F2 open the two cards (7), F4 pays the fee (9), F6 adds hall and hour (11). Pass 3: F3 finally fires, adding seats and cname — 13 = ALL. So slip+ = 1 → 3 → 11 → 13: the serial reaches everything in three passes. This is the 1:1 bridge at work: F5 hands the slip the pair, F4 handed the pair the slip, and the round trip means the slip inherits everything the pair owns.',
    },
    {
      kind: 'table',
      caption: 'The closure walks, pass by pass — the bulk census (each pass fires every rule whose LHS the pass-start set holds). Sizes are engine-pinned.',
      head: ['start set', 'pass 1', 'pass 2', 'pass 3', 'final'],
      rows: [
        ['{mid}', '3 — F1 fires', 'nothing — converged', '—', '3'],
        ['{ftitle}', '5 — F2, F6 fire', '7 — F3 fires', 'nothing', '7'],
        ['{mid, ftitle}', '11 — F1, F2, F4, F6', '13 — F3 fires', 'nothing', '13 = ALL'],
        ['{slip}', '3 — F5 fires', '11 — F1, F2, F4, F6', '13 — F3 fires', '13 = ALL'],
        ['{hall}', '3 — F3 fires', 'nothing — converged', '—', '3'],
      ],
    },
    {
      kind: 'example',
      title: 'Price the hall card and its composite neighbour: hall+ and (mid, hall)+',
      steps: [
        'Take the seed: {hall} — the hall\u2019s own identifier, one attribute.',
        'Now, pass 1 sweeps the six rules: only F3 has a fitting LHS — hall → seats, cname fires, taking the set to 3.',
        'So, pass 2 finds nothing: F1 needs mid, F2 and F6 need ftitle, F4 needs the pair, F5 needs slip — the loop halts with {hall, seats, cname}.',
        'Check the composite neighbour: seed {mid, hall} — pass 1 fires F1 and F3 (two cards, 5 attrs), pass 2 nothing: (mid, hall)+ = 6.',
        'Hence hall+ = 3 — the hall card — while (mid, hall)+ = 6 is still far short of 13: gluing mid onto hall buys the member card and nothing more.',
      ],
      answer: 'hall+ = {hall, seats, cname} (3); (mid, hall)+ = 6 — neither is a superkey',
    },
    {
      kind: 'para',
      text: 'Two habits make the closure loop trustworthy. First, know what a pass MEANS: in the bulk census used by this lesson\u2019s rails, a pass fires every rule whose left side the pass-start set already holds, so the census is a property of the rules alone — no listing order to argue about. The classic textbook variant sweeps the rules left to right and lets later rules see earlier additions; it lands the same final closure, but its pass boundaries are bookkeeping that depends on the listing. The engine walked all 720 orderings of the six rules: mid+ and hall+ keep their census in every one of them; ftitle+ takes two shapes; slip+ takes ten, including one sweep order (F5, F6, F3, F1, F2, F4) that reaches all 13 in a single pass. The final closures never moved. Second, always run one confirming pass: halting without one is how premature "closures" happen.',
    },
    {
      kind: 'para',
      text: 'And with the loop in hand, F+ stops being abstract. The consequence set of the six rules — every (X → A) pair with A in X+ — prices out at 89088 implied arrows, reachable by Armstrong\u2019s axioms in every case (completeness). The six rules are its generator: thirteen right-hand slots, six left sides, and a closure loop turn that seed into the full law of the ledger. The next section uses the loop to do the one job the whole chapter hangs on: finding the keys.',
    },
    { kind: 'heading', text: 'The Key Census by Lattice' },
    {
      kind: 'para',
      text: 'A key is a promise of uniqueness — and the closure loop just taught us how to test uniqueness without rows: X is a superkey exactly when X+ is the full thirteen-attribute set. No two legal rows can share X\u2019s values, because those values force every other column. Among superkeys we want the MINIMAL ones, the candidate keys: a superkey none of whose proper subsets is again a superkey. Think of a house key: the fewer teeth it has while still opening the door, the better — a key with a passenger tooth is not a better key. Candidate keys are what DDLs declare; superkeys are everything else — a superkey with a passenger attribute is still a superkey, never still a candidate.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Candidate key and prime attribute — the formal objects',
      text: 'A superkey of a schema is an attribute set X with X+ = all attributes. A candidate key is a superkey K such that no proper subset of K is a superkey (minimality). An attribute is PRIME if it belongs to at least one candidate key, non-prime otherwise. On the thirteen-column ledger the engine walks all 8191 nonempty subsets: 5120 are superkeys, exactly 2 are candidate keys, and the prime set has size 3. In five-year-old words: a superkey is any bag of clues that opens the whole door; a candidate key is the smallest bag that still opens it; a prime attribute is a clue that at least one smallest bag carries.',
    },
    { kind: 'figure', caption: 'The lattice at its informative corner: the empty set fails, four of thirteen singletons drawn with their closure sizes ({slip} alone reaches 13), the fee pair boxes as the second key, {mid, hall} dies at 6, and the two keys\u2019 supersets fill out all 5120 superkeys. Red text is a closure that falls short of 13.', svg: db5BFig3() },
    {
      kind: 'para',
      text: 'The brute-force census is almost embarrassingly direct: for each of the 8191 nonempty subsets of the thirteen attributes, compute the closure and compare with 13. The engine reports 5120 superkeys — but 5120 is the count of SUPERKEYS, and most are padded: every set containing slip is a superkey, and so is every set containing the pair. The census that matters is the minimal one, and it returns exactly TWO candidate keys: {slip} and {mid, ftitle}. Two keys, two readings of the same table: the print artifact\u2019s serial (the door desk\u2019s own numbering of slips) and the fee\u2019s identity (the member-film pair the fee table already declared as its key in chapter 3). The two are 1:1 — F4 gives the pair the slip, F5 gives the slip the pair — so either identifies a fee row completely.',
    },
    {
      kind: 'para',
      text: 'Certify minimality from both ends, because that is what an examiner will ask. From {slip}: its only proper subset is the empty set, whose closure is empty — the singleton is minimal by default, and it is a superkey because slip+ = 13 in three passes. From {mid, ftitle}: both removals fail, and the failures are the card signatures — mid+ = 3 (the member card) and ftitle+ = 7 (the fused film card). Neither alone reaches 13, so nothing inside the pair is a key, so the pair is minimal. And nothing ELSE can be minimal: any superkey must contain slip or the pair (those are the only generators), and any set strictly containing a key has a proper subset that is already a superkey — so the third candidate key cannot exist at ANY size. The two keys are the whole story.',
    },
    {
      kind: 'para',
      text: 'The lattice\u2019s small tiers make the shape vivid. Of the 8191 subsets, size one contributes exactly one superkey ({slip}); size two contributes thirteen (the twelve pairs that ride slip, plus {mid, ftitle}); size three contributes seventy-six; below size four, ninety subsets already reach everything — and every one of them contains a key, which is precisely why none of them is a new candidate. At the top, the thirteen-attribute set itself closes the lattice, a superkey the trivial way. Between the tiers, instructive failures abound: (mid, hall)+ = 6 — two cards glued together still miss the fee and the screening — and hour+ = 1, the loneliest closure on the sheet: a bare hour summons nothing.',
    },
    {
      kind: 'para',
      text: 'Split the thirteen attributes by the census. PRIME — appearing in some candidate key — are slip, mid and ftitle: three attributes, and notice both keys live entirely among them. NON-PRIME — in no key at all — are the other ten: mname, mcity, fgenre, fminutes, hall, hour, seats, cname, amount, paid_on. The prime/non-prime split is not decoration: the normal forms of 5.3 judge dependencies by where their right sides land, and only non-prime attributes count against 2NF and 3NF. The ledger\u2019s 3/10 split is the verdict those forms will read.',
    },
    {
      kind: 'para',
      text: 'One more census completes the section, and it foreshadows the ladder. Partial dependencies w.r.t. a key are rules whose LEFT side is a proper part of the key but whose right sides include non-prime attributes. Against {mid, ftitle} the six rules carry three: mid → mname, mcity; ftitle → fgenre, fminutes; and — thanks to the seasonal rule — ftitle → hall, hour: six non-prime columns total. Against {slip} there are none and can be none: nothing sits properly inside a singleton. The ledger is not 2NF, and the disease is concentrated on the pair side — that is 5.3\u2019s surgery, prepared by this census.',
    },
    { kind: 'heading', text: 'The Seasonal Probe' },
    {
      kind: 'para',
      text: 'How much of the census is one rule\u2019s doing? The probe answers by surgery: DROP F6 — the seasonal rule — and replace it with its no-season counterpart slip → hall, hour, letting each printed slip carry its own screening facts. This is not vandalism; it is the counterfactual the club might enact next season (a film too popular for one showing). The probe reruns every closure under the new six-rule set and diffs the rails. What moves — and what does not — is the deepest lesson of this chapter: the FD set is the schema\u2019s argument.',
    },
    {
      kind: 'para',
      text: 'What moves, first: the film card collapses. Under the probe rules, ftitle+ = 3 — pass 1 fires only F2, because F6 is gone and nothing else reads ftitle — so the film card keeps fgenre and fminutes and LOSES hall, hour, seats, cname: four attributes evicted. The hall facts do not vanish; they migrate to the slip\u2019s side, where the new rule delivers them. Second: slip+ = 1 → 5 → 13 — pass 1 now fires F5 AND the new slip rule together (both left sides are the seed), landing the pair plus hall and hour at 5; pass 2 fires F1, F2, F3, F4 — note F3 lands a pass EARLY, because hall already arrived — and the set completes at 13. Third: (mid, ftitle)+ = 2 → 9 → 11 → 13 — the pair reaches the screening the long way, through the slip bridge (F4 imports slip, the new rule hands slip the hall facts, F3 closes).',
    },
    { kind: 'figure', caption: 'The probe panel: with F6 the film card carries seven attributes and slip walks 1 → 3 → 11 → 13; without F6 the film card keeps three, slip walks 1 → 5 → 13 (F3 a pass early), and the pair still closes at 13 via the slip bridge. The two keys hold in both worlds.', svg: db5BFig4() },
    {
      kind: 'para',
      text: 'What HOLDS is the striking part. The key census survives intact: still exactly two candidate keys, {slip} and {mid, ftitle}, still 3 prime and 10 non-prime — the slip still reaches 13 (now faster), and the pair still reaches 13 through the bridge. The hall card is untouched: hall+ = 3 in both worlds, because F3 never depended on F6. What shrinks is the PARTIAL census: with ftitle no longer determining hall and hour, the pair-side partials drop from three rules (six non-prime columns) to two (four columns) — mid → mname, mcity and ftitle → fgenre, fminutes survive, the screening partial dies. The decomposition agenda of 5.3 changes shape accordingly: the screening facts would travel with the fee, not with the film.',
    },
    {
      kind: 'para',
      text: 'Draw the lesson out explicitly, because exams love it and designs need it. Nothing about a schema is known from its columns alone — the SAME thirteen-column table is a different database under a different rule set. Keys, closures, minimal covers, partial censuses: all are THEorems of the rule set, not properties of the column list. So when a stakeholder says "just add one more screening per film", the honest answer is a re-run of this section: the probe is a five-minute engine job, and it moves four closures, holds two keys, and shrinks one partial census. Schema design is rule design; the columns merely carry the rules\u2019 consequences.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — GATE S9 and UGC-NET U4 ask exactly this machinery',
      text: 'The closure-and-keys question bank is remarkably stable, and GATE\u2019s databases slot (S9) plus UGC-NET\u2019s unit 4 mine it every cycle: compute a closure of a 2–3 attribute set over a 4–6 rule system; decide superkey/candidate key; count prime attributes; test whether a specific FD is implied. The ledger gives you a trained instance of every template: ftitle+ = 7 with a queued chain, (mid, hall)+ = 6 as the classic non-key composite, 8191 subsets walked for 5120 superkeys and 2 keys, and 89088 implied FDs behind one six-rule cover. Practise on the ledger until the loop is reflexive; the exam variants are re-skins.',
    },
    { kind: 'heading', text: 'The Minimal Cover' },
    {
      kind: 'para',
      text: 'The six rules are tidy, but tidiness must be CERTIFIED — a rule set can hide a rule that another rule makes redundant, or a left-side attribute that pulls no weight. A minimal cover of F is an equivalent rule set (same closure consequences, same F+) with nothing extraneous: no right-hand attribute derivable from the rest of its own rule\u2019s right side, no left-hand attribute whose removal changes nothing, and no rule whose right side the remaining rules already imply. The craft runs in three sweeps: right-split every rule into single-attribute consequences, squeeze each left side, drop whatever repeats. Think of tidying a toy box: split every mixed bag into single toys, check whether each toy earns its spot, and give away whatever no one needs.',
    },
    {
      kind: 'para',
      text: 'Right-splitting is pure bookkeeping by decomposition: F4 becomes three rules — (mid, ftitle) → amount, (mid, ftitle) → paid_on, (mid, ftitle) → slip — and the whole set becomes thirteen single-attribute rules, one per right-hand slot (2 + 2 + 2 + 3 + 2 + 2). Nothing is lost: the union rule reglues them. The split form is the form the next two sweeps can audit slot by slot, because each rule now makes exactly one claim.',
    },
    {
      kind: 'para',
      text: 'The left-side sweep is the interesting one. Its question: inside a rule like (mid, ftitle) → amount, can either attribute leave without the claim dying? Test mid: compute (ftitle)+ under the rules WITHOUT F4 — the answer is the 7-attribute film card, which contains no amount, no paid_on, no slip; the claim dies, so mid is NOT extraneous. Test ftitle: (mid)+ is the 3-attribute member card — all three fee facts absent again. Even the full pair, computed without F4, closes to only 10 attributes: the fee facts come from nowhere else. And the right side gets the symmetric audit: drop amount from F4 and ask whether (mid, ftitle, paid_on, slip)+ still contains amount — it does not (10 attributes, amount never appears in any other rule\u2019s right side); likewise paid_on and slip. F4 survives all five probes intact — fully minimal, both sides.',
    },
    { kind: 'figure', caption: 'The extraneous test on F4\u2019s left side: probe A drops mid and finds (ftitle)+ = 7 with no fee facts; probe B drops ftitle and finds (mid)+ = 3, equally fee-blind. Both probes fail — the pair is minimal.', svg: db5BSol2() },
    {
      kind: 'para',
      text: 'Run the two remaining sweeps over all thirteen split rules. The left-side squeeze: no attribute drops anywhere — the three singleton left sides (mid, ftitle, hall, slip) cannot shrink further, and the pair rule passed its two probes above. The redundancy sweep: dropping any single split rule orphans its attribute — amount, for instance, appears in no other right side, so no alternative route reaches it — and the engine confirms none of the thirteen drops cleanly. The verdict: the computed minimal cover IS the thirteen split rules, and merging right sides back by shared left side yields — exactly — the six rules the ledger ships. One census footnote keeps it honest: F2 and F6 share the left side ftitle, so the union rule COULD glue them into one four-slot rule (ftitle → fgenre, fminutes, hall, hour) for a five-rule canonical reading; the ledger ships six because the seasonal rule is a separate business statement, and 5.4 will want to find it quickly. Six rules or five, the cover is the same thirteen slots, the same closures, the same keys.',
    },
    {
      kind: 'example',
      title: 'Test (mid, ftitle) → amount for extraneous attributes, both sides',
      steps: [
        'Take the probe discipline: one attribute out, closure recomputed, verdict from the RHS\u2019s presence.',
        'Now, the left side: (ftitle)+ under the rules without F4 is 7 attrs — no amount; (mid)+ is 3 attrs — no amount; both removals fail.',
        'So, the right side: drop amount from F4, compute (mid, ftitle, paid_on, slip)+ under the trimmed set — 10 attrs, amount absent: no alternative route exists.',
        'Check the whole rule: (mid, ftitle)+ under F without F4 is 10 — the fee facts are unreachable without F4, so the rule is not redundant either.',
        'Hence (mid, ftitle) → amount is minimal in every direction — as are its two siblings and the other ten split rules.',
      ],
      answer: 'no extraneous attribute on either side — F4 is fully minimal',
    },
    {
      kind: 'para',
      text: 'The census closes the lesson\u2019s books. Six rules, thirteen right-hand slots, no extraneous attribute anywhere, no redundant rule — a minimal cover that is also the schema\u2019s biography: three entity cards, one fee identity with its print serial, one seasonal assumption. From those thirteen slots the axioms generated 89088 implied arrows; the closure loop sorted 8191 subsets into 5120 superkeys and exactly 2 candidate keys; the probe showed which conclusions survive a rule\u2019s death. What remains is to let the keys judge the table — the normal-form ladder of 5.3, which reads the partial census this lesson already computed and starts cutting the ledger into cards.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'functional dependency', def: 'the schema\u2019s law: X → Y holds when every two rows agreeing on X agree on Y — a business rule every legal instance must obey, refutable but never provable by one instance.' },
        { term: 'attribute closure', def: 'X+ is every attribute the rule set forces from X, computed by the pass loop; it answers both "is X a superkey?" and "is X → A implied?" in one sweep.' },
        { term: 'superkey', def: 'any attribute set whose closure is the full attribute set — 5120 of the ledger\u2019s 8191 nonempty subsets qualify, most of them padded with passengers.' },
        { term: 'candidate key', def: 'a MINIMAL superkey: none of its proper subsets is a superkey. The ledger has exactly two: {slip} and {mid, ftitle}.' },
        { term: 'prime attribute', def: 'an attribute belonging to some candidate key — slip, mid, ftitle here; the other ten are non-prime, and the normal forms judge only those.' },
        { term: 'minimal cover', def: 'an equivalent rule set with nothing extraneous and nothing redundant — the ledger\u2019s ships as six rules carrying thirteen right-hand slots (canonical union glues F2 and F6 into a five-rule reading).' },
        { term: 'Armstrong\u2019s axioms', def: 'reflexivity, augmentation, transitivity — sound (never derive a false FD) and complete (every implied FD is derivable); union and decomposition are derived corollaries.' },
        { term: 'the seasonal rule', def: 'F6: ftitle → hall, hour — one fixed screening per film this season; an assumption, not a law of nature, and the probe shows exactly what moves when it dies.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Self-check 5.2',
      items: [
        {
          q: 'On the shipped ledger instance, which observation is EXACTLY the test the FD mid → mname passes?',
          options: [
            'every row has a non-null mname cell',
            'mid and mname are printed next to each other on the slip',
            'mname values never repeat across rows',
            'each mid appears exactly once in the table',
            'the only two rows sharing a mid (Cara, slips 3 and 4) agree on mname — and on mcity',
          ],
          answer: 4,
          explain: 'the FD quantifies over PAIRS of rows agreeing on the left side: only m3 repeats, and it agrees on both name and city, so the law passes its one live exam. Nulls, adjacency, uniqueness of names and single occurrences are none of them the test — mname repeats all over the sheet (Pune repeats too) and m3 appearing twice is precisely what the quantifier needs.',
        },
        {
          q: 'hall+ under the shipped six rules is which set?',
          options: [
            'all 13 attributes — every closure ends at 13',
            '{hall, seats, cname} — one productive pass fires F3, the second confirms',
            '{hall, hour, seats, cname} — the whole screening block',
            '{hall, seats, cname, mid, ftitle} — five attrs through F5',
            '{hall} alone — nothing determines seats and cname',
          ],
          answer: 1,
          explain: 'hall seeds at 1; pass 1 fires F3 (+seats, cname) = 3; pass 2 finds no fitting LHS and halts. Option 0 confuses hall+ with slip+ or the pair; option 2 borrows F6 backwards — hour rides ftitle → hall, not hall → hour; option 3 invents a rule (nothing leads from hall to mid or ftitle); option 4 denies the hall card the engine walks in one pass.',
        },
        {
          q: 'Why is {mid, ftitle} a candidate key rather than merely a superkey?',
          options: [
            'because it is the smallest set containing mid',
            'because ftitle+ alone already reaches 7 of 13 attrs — close enough',
            'because slip is a print artifact, not a real attribute',
            'because both proper subsets FAIL: mid+ = 3 and ftitle+ = 7 — nothing inside the pair reaches all 13',
            'because it contains only prime attributes',
          ],
          answer: 3,
          explain: 'candidate = minimal superkey, and minimality is exactly the failure of every single-attribute removal: mid+ = 3 and ftitle+ = 7 both fall short of 13. Option 0 is meaningless (there is no ordering of sets by containment of mid); option 1 mistakes near-miss for key; option 2 is folklore — the slip is a stored column like any other and the STRONGEST single key here; option 4 reverses cause and effect — prime membership is the consequence of being key attributes.',
        },
        {
          q: 'The seasonal probe drops F6 and lets slip → hall, hour. What moves?',
          options: [
            'the key census collapses to one key — {slip}',
            'ftitle+ grows — the film card absorbs the screening',
            'ftitle+ drops 7 → 3; hall and hour ride the slip\u2019s side; the two keys SURVIVE',
            'hall+ changes — the hall card loses seats and cname',
            'nothing moves — closures never depend on the rule set',
          ],
          answer: 2,
          explain: 'F6 was the ONLY rule feeding hall, hour from ftitle: kill it and the film card falls back to fgenre, fminutes (3 attrs). The slip imports the screening directly via the new rule, so slip+ still ends at 13 — the keys hold at exactly two. hall+ = 3 is untouched (F3 never read F6), and the probe exists precisely because closures DO depend on the rule set.',
        },
        {
          q: 'In the minimal-cover census, which LHS attribute of (mid, ftitle) → amount is extraneous?',
          options: [
            'mid — ftitle already names the film, so the fee follows',
            'ftitle — mid alone identifies the member who pays',
            'neither — (ftitle)+ = 7 and (mid)+ = 3 both lack amount, so no removal survives',
            'both — the FD should key on slip alone',
            'the test does not apply to composite LHS',
          ],
          answer: 2,
          explain: 'the extraneous test drops ONE attribute and recomputes: (ftitle)+ = 7 and (mid)+ = 3, neither containing amount — both removals kill the claim, so the pair is minimal. Option 3 trips a real subtlety: slip → amount IS implied (F5 then F4), but swapping the pair rule for slip-keyed rules would change the cover\u2019s shape, not refute this rule\u2019s minimality — the extraneous question concerns the pair\u2019s own two attributes. Option 5 is false: composite LHS are exactly where the test earns its keep.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.2 — graded from definition recall to the full lattice walk',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State what mid → mname claims, and verify it against the ledger\u2019s five rows.',
              solution: [
                'Sol. Split: read the definition, then test the only repeated LHS value.',
                'Take the claim: every two rows agreeing on mid must agree on mname.',
                'Now, scan the instance: m1, m2, m4 appear once each — exempt from the test; m3 (Cara) appears on slips 3 and 4, and both print Cara.',
                'Hence the FD passes its only live examination — Cara\u2019s pair agrees, and no other pair is even on trial.',
              ],
              answer: 'holds on the instance: the m3 pair agrees on Cara',
            },
            {
              q: 'Compute mcity+ and state what the result means for the member card.',
              solution: [
                'Sol. Split: run the pass loop from {mcity}.',
                'Take pass 1: no rule has mcity in its LHS — F1, F2, F3, F4, F5, F6 all want mid, ftitle, hall, the pair, or slip.',
                'Now, pass 2 confirms: nothing fired, nothing will — the loop halts with {mcity} alone.',
                'Hence mcity+ = 1: the city is a leaf of the dependency graph — it determines nothing, so it can never lead a key or anchor a chain.',
              ],
              answer: 'mcity+ = {mcity} — a leaf: it determines nothing',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Walk hall+ pass by pass and name the table card it draws.',
              solution: [
                'Sol. Split: seed the loop and sweep the six rules.',
                'Take pass 1 from {hall}: only F3 fits — hall → seats, cname fires, and the set reaches 3 attrs.',
                'Now, pass 2: no LHS fits {hall, seats, cname} — F1 needs mid, F2 and F6 need ftitle, F4 needs the pair, F5 needs slip — nothing fires.',
                'Hence hall+ = {hall, seats, cname}, converged in one productive pass: the hall card — capacity and caretaker are hall facts and nothing else.',
              ],
              answer: 'hall+ = {hall, seats, cname} (3) — the hall card',
            },
            {
              q: 'Use the decomposition rule on F4 and verify one piece by closure.',
              solution: [
                'Sol. Split: decomposition says a compound right side splits into single-attribute FDs.',
                'Take F4: (mid, ftitle) → amount, paid_on, slip splits three ways — one rule per slot.',
                'Now, verify the amount piece: amount ∈ (mid, ftitle)+ = 13 — the pair\u2019s closure contains it, so the split rule is implied.',
                'So, the split loses nothing: the union rule reglues the three pieces into F4 whenever the compound form is wanted.',
                'Hence decomposition is the bookkeeping that makes right-splitting safe — the cover census counts 13 single-RHS slots and calls it equivalent.',
              ],
              answer: '(mid, ftitle) → amount alone holds; the split is lossless',
            },
            {
              q: 'Show slip → mname by transitivity alone, naming every rule used.',
              solution: [
                'Sol. Split: transitivity chains X → Y → Z into X → Z.',
                'Take the first hop: slip → mid is F5 — the serial names its member.',
                'Now, the second hop: mid → mname is F1 — the member card.',
                'So, slip → mname follows by transitivity — and the closure test agrees: mname ∈ slip+ = 13.',
                'Hence two hops move the slip from the print world into the member card — the chain is the same move that carries slip+ to all thirteen in three passes.',
              ],
              answer: 'F5 then F1: slip → mname (mname ∈ slip+)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Compute ftitle+ in full and explain the one place the walk must wait.',
              solution: [
                'Sol. Split: seed {ftitle} and sweep pass by pass.',
                'Take pass 1: F2 fires (fgenre, fminutes) AND F6 fires — its LHS is the seed ftitle itself — so the set jumps to 5.',
                'Now, pass 2: hall is present, so F3 fires — seats, cname join: 7 attrs.',
                'So, pass 3 confirms nothing new: ftitle+ = {ftitle, fgenre, fminutes, hall, hour, seats, cname}.',
                'Hence the walk\u2019s one wait is the F6 → F3 chain: the hall fact lands mid-walk in pass 1, so capacity and caretaker ride a pass behind it — the fused film-plus-screening card, 7 attrs.',
              ],
              answer: 'ftitle+ = 7 — the F6 → F3 chain costs one extra pass',
            },
            {
              q: 'Walk slip+ all the way to 13, pass by pass, and say what the result makes slip.',
              figures: [{ caption: 'The slip+ rail: four stations sized 1, 3, 11, 13 with the firing rules annotated under each pass — the serial\u2019s three-pass journey to the whole ledger.', svg: db5BSol1() }],
              solution: [
                'Sol. Split: seed {slip} — the print serial.',
                'Take pass 1: F5 fires → +mid, ftitle: 3 attrs.',
                'Now, pass 2: the two cards open — F1 (+mname, mcity), F2 (+fgenre, fminutes) — the fee pays out — F4 (+amount, paid_on) — and F6 (+hall, hour): 3 + 8 = 11.',
                'So, pass 3: F3 finally fires (hall arrived last pass) → +seats, cname: 13 = ALL.',
                'Hence slip+ = 1 → 3 → 11 → 13 — the slip bridges member, film, fee and screening, which makes it a one-attribute candidate key.',
              ],
              answer: 'slip+: 1 → 3 → 11 → 13 — slip is a one-attribute key',
            },
            {
              q: 'Prove {mid, ftitle} is a candidate key: closure up, minimality down.',
              solution: [
                'Sol. Split: a candidate key needs superkey-ness AND minimality.',
                'Take the superkey half: (mid, ftitle)+ = 13 — pass 1 fires F1, F2, F4, F6 (11 attrs), pass 2 fires F3 (13).',
                'Now, the minimality half: mid+ = 3 (the member card) and ftitle+ = 7 (the fused film card) — both proper subsets fall short of 13.',
                'So, the pair reaches everything and nothing inside it does: minimal superkey = candidate key.',
                'Hence {mid, ftitle} is the ledger\u2019s fee-identity key — chapter 3\u2019s shipped fee key, re-derived from rules instead of declared.',
              ],
              answer: 'superkey (13) + both removals fail (3, 7) → candidate key',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Run the extraneous-attribute test on the LHS of (mid, ftitle) → amount, paid_on, slip.',
              figures: [{ caption: 'The extraneous test panel: probe A drops mid (ftitle+ = 7, no fee facts), probe B drops ftitle (mid+ = 3, equally fee-blind) — both probes fail, the pair is minimal.', svg: db5BSol2() }],
              solution: [
                'Sol. Split: test each LHS attribute by dropping it and recomputing the closure under the remaining rules.',
                'Take mid: (ftitle)+ without F4 is the 7-attr film card — amount, paid_on and slip are absent, so mid is NOT extraneous.',
                'Now, ftitle: (mid)+ is the 3-attr member card — all three fee facts absent again.',
                'So, even the pair itself, computed under F without F4, closes to only 10 — the fee facts come from nowhere else.',
                'Hence neither LHS attribute is extraneous: the pair is minimal, exactly as the engine\u2019s cover census certifies.',
              ],
              answer: 'neither — (ftitle)+ = 7 and (mid)+ = 3 both lack the fee facts',
            },
            {
              q: 'Verify that no singleton other than slip can key the ledger, using closures of three contrasting attributes.',
              solution: [
                'Sol. Split: a singleton {a} keys iff a+ = 13.',
                'Take slip: slip+ = 13 in three passes — the ONLY singleton key.',
                'Now, the contrasts: mid+ = 3 (the member card), ftitle+ = 7 (the fused film card), hour+ = 1 (a bare hour summons nothing).',
                'So, nine of the thirteen singletons are leaves with closure 1, and only mid, ftitle, hall even move the needle (3, 7, 3).',
                'Hence exactly one singleton key exists — the lattice\u2019s first tier holds a single survivor: {slip}.',
              ],
              answer: 'slip+ = 13 is the lone singleton key; every other closure falls short',
            },
            {
              q: 'Derive (mid, ftitle) → (mname, ftitle) and then (mid, ftitle) → hall by NAME, and check both by closure.',
              figures: [{ caption: 'The axiom ladder: reflexivity, augmentation and transitivity, each with its club instance — the three rules behind both derivations this exercise asks for.', svg: db5BSol3() }],
              solution: [
                'Sol. Split: two axioms, two derivations, then the closure audit.',
                'Take augmentation on F1: mid → mname stretched by ftitle gives (mid, ftitle) → (mname, ftitle).',
                'Now, reflexivity hands over (mid, ftitle) → ftitle for free — the right side sits inside the left.',
                'So, transitivity: (mid, ftitle) → ftitle (reflexivity) ∘ ftitle → hall, hour (F6) gives (mid, ftitle) → hall.',
                'Check by closure: mname and hall both sit in (mid, ftitle)+ = 13 — the axioms and the loop agree.',
                'Hence the axioms reproduce what the closure computes — derivability and membership in X+ are the same fact, which is completeness in action.',
              ],
              answer: 'augmentation, then reflexivity ∘ F6 — both land in (mid, ftitle)+',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Recompute the two headline closures under the no-season probe (F6 dead, slip → hall, hour) and state exactly what moved.',
              solution: [
                'Sol. Split: swap the rule set, rerun the loop, diff the rails.',
                'Take ftitle+: pass 1 fires only F2 (F6 is gone) → 3; pass 2 confirms — the film card shrinks from 7 to 3.',
                'Now, slip+: pass 1 fires F5 AND the new slip rule together (both LHS are the slip) → 5; pass 2 fires F1, F2, F3, F4 → 13 — F3 lands a pass EARLY because hall already arrived.',
                'So, (mid, ftitle)+ still ends at 13 (2 → 9 → 11 → 13): the pair reaches the screening through the slip bridge F4 → F5 → F6\u2019.',
                'Hence the keys survive (exactly two, prime still 3) while the cards move: hall/hour migrate from the film\u2019s side to the slip\u2019s side, and the partial census drops from 3 FDs to 2 (6 → 4 non-prime columns).',
              ],
              answer: 'ftitle+ 7 → 3; slip+ 1 → 5 → 13; keys hold at two',
            },
            {
              q: 'The probe world ships its own six-rule cover: F1, F2, F3, F4, F5, and slip → hall, hour. Produce its minimal cover and census it.',
              solution: [
                'Sol. Split: same craft, new rules — right-split, squeeze lefts, drop redundant.',
                'Take the right-split: 13 single-RHS FDs — the slot census is unchanged, because the probe swaps one 2-slot rule for another.',
                'Now, the left-side squeeze: the new rule\u2019s LHS is a singleton (slip), and F4\u2019s pair passes the same two probes as before — nothing drops.',
                'So, the redundancy sweep: dropping any split rule orphans its slot — the probe\u2019s cover = its six rules, 13 slots (the union rule glues F5 and the slip rule, both keyed on slip, into a 5-rule reading — same slots).',
                'Hence the probe world is cover-identical in shape to the ledger: 6 FDs / 13 slots — the seasonal rule moved sides without moving the count.',
              ],
              answer: 'probe cover: 6 FDs, 13 RHS slots, nothing extraneous — same shape as the ledger\u2019s',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The engine walked all 720 listing orders of the six rules under the textbook sweep. Report what varies, what cannot, and why the closure itself is order-proof.',
              solution: [
                'Sol. Split: separate the artifact (pass boundaries) from the object (the closure).',
                'Take the census: mid+ and hall+ keep [1, 3] in every order; ftitle+ takes [1, 5, 7] or [1, 7]; (mid, ftitle)+ takes [2, 11, 13] or [2, 13]; slip+ takes TEN shapes — one sweep order (F5, F6, F3, F1, F2, F4) lands all 13 in a single pass.',
                'Now, the invariant: across all 720 orders every final closure is identical — ftitle+ is 7 in each, slip+ is 13 in each.',
                'So, why: each pass only unions facts the rules force from the set it starts from; reordering changes WHEN a forced fact lands, never WHETHER it is forced — the bulk census makes this literal by firing every applicable rule per pass.',
                'Hence pass counts are bookkeeping, closures are law — quote sizes from a fixed census, never from an arbitrary sweep.',
              ],
              answer: 'pass shapes vary (ten for slip+), final closures never do',
            },
            {
              q: 'Derive the superkey census 5120 from the key lattice\u2019s shape, and prove no third candidate key can hide at any size.',
              solution: [
                'Sol. Split: count superkeys structurally, then sweep the small tiers.',
                'Take the structure: a subset is a superkey iff it contains {slip} or contains {mid, ftitle} — the keys are the only generators, and supersets of superkeys are superkeys.',
                'Now, inclusion-exclusion: 2 to the 12th + 2 to the 11th − 2 to the 10th = 4096 + 2048 − 1024 = 5120 of the 8191 nonempty subsets.',
                'So, the small tiers: size 1 gives exactly 1 ({slip}); size 2 gives 13 (twelve pairs riding slip plus the fee pair); size 3 gives 76 — 90 survivors below size 4, every one already containing a key.',
                'Hence no third candidate key exists: any superkey contains a key as a proper subset (or IS one), so minimality belongs to exactly {slip} and {mid, ftitle} — the census is structural, not anecdotal.',
              ],
              answer: '5120 = 4096 + 2048 − 1024; tiers 1 + 13 + 76; exactly two keys',
            },
          ],
        },
      ],
    },
  ],
}

// ===================== SEAT C — lesson 5.3 =====================

/* ==================================================================
 * seat C — lesson 5.3 'The Normal-Form Ladder'
 * Database Management Systems ch.5 'Normalization'
 * (the EXAM-GAP LANE RUN 38 whole-chapter swarm, job 3-c — authored
 * whole by the proven seat-A agent under the amendment-5 ladder).
 *
 * Every number below is recomputed by the seat-C engine
 * docs/research/dbms-ch05-wip/v-db5C.ts (48 checks) from the pinned
 * six-rule FD set: exactly 2 candidate keys ({slip}, {mid, ftitle}),
 * prime 3 / non-prime 10; the 2NF census of 3 partial rules carrying
 * 6 non-prime RHS columns; the split member2(3) + film2(7) + fee2(5)
 * with the lossless-join pairwise test computed per pair (member/fee
 * TRUE via mid, film/fee TRUE via ftitle, the direct member/film pair
 * FALSE — the fee bridge carries the union); the 3NF census (film2
 * exactly ONE violation: hall -> seats, cname) and the hallinfo split
 * lossless via hall; the BCNF audit (4 tables, 3+5+3+5 = 16 slots,
 * fee2's dual key, preservation 6 of 6); and the circle witness
 * (keys {mid, genre} + {mid, cid}, all attrs prime, one BCNF
 * violation, R1+R2 lossless via cid, preservation 1 of 2).
 *
 * STUDY-NEVER-REPRODUCE: every paragraph, figure, quiz item and
 * exercise below is OUR OWN; the SKS 7e ch.7 ground is absorbed, not
 * copied (provenance: cs-db-sks7e-ch7, cs-db-gate-s9, cs-db-ugcnet-u4).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c5C = {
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
const f5C = 'ui-sans-serif, system-ui, sans-serif'
const r5C = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* db5C SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const db5CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c5C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c5C.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5C(x)}" y="${r5C(y)}" font-family="${f5C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db5CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c5C.ink, w = 2, dash = '',
): string =>
  `<line x1="${r5C(x1)}" y1="${r5C(y1)}" x2="${r5C(x2)}" y2="${r5C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db5CRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${r5C(x)}" y="${r5C(y)}" width="${r5C(w)}" height="${r5C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db5CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* body figures                                                        */
/* ================================================================== */

/* Fig 1 — the four-rung ladder, stamped with the ledger's verdicts */
const db5CFig1 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(430, 24, 'THE FOUR-RUNG LADDER, STAMPED WITH THE LEDGER’S VERDICTS', 13, c5C.slate, 'middle', '700'))
  const rungs: [number, string, string, string, string, string, string][] = [
    [48, 'rung 4', 'BCNF', 'every FD’s LHS is a superkey of its table', 'PASS', c5C.teal, 'all four tables clean'],
    [138, 'rung 3', '3NF', 'no transitive dependence: X → A needs a superkey, a prime, or a key’s subset', 'SPLIT', c5C.amber, 'film2 → film3 + hallinfo'],
    [228, 'rung 2', '2NF', 'no partial dependency: non-prime attrs follow the WHOLE key', 'SPLIT', c5C.amber, '3 tables: 3 + 7 + 5'],
    [318, 'rung 1', '1NF', 'every cell atomic — one value of one type', 'PASS', c5C.teal, 'every cell atomic'],
  ]
  for (const [y, tag, name, law, verdict, vc, detail] of rungs) {
    p.push(db5CRect(60, y, 560, 76, c5C.panel, c5C.slate, 2))
    p.push(db5CTxt(100, y + 28, tag, 11, c5C.mid))
    p.push(db5CTxt(340, y + 28, name, 14, c5C.ink, 'middle', '700'))
    p.push(db5CTxt(340, y + 52, law, 11.5, c5C.mid))
    const cy = y + 38
    p.push(db5CLine(620, cy, 660, cy, c5C.slate, 1.5))
    p.push(db5CRect(660, cy - 28, 170, 56, c5C.white, vc, 2.2))
    p.push(db5CTxt(745, cy - 8, verdict, 12.5, vc, 'middle', '700'))
    p.push(db5CTxt(745, cy + 12, detail, 11, c5C.mid))
  }
  p.push(db5CLine(44, 394, 44, 64, c5C.ink, 2))
  p.push(`<polygon points="40,66 48,66 44,56" fill="${c5C.ink}"/>`)
  p.push(db5CTxt(28, 414, 'read bottom-up', 11.5, c5C.mid, 'start'))
  p.push(db5CTxt(430, 414, 'each rung is a law; each stamp is the ledger’s computed verdict', 12, c5C.mid))
  return db5CSvg(860, 432, 'The four-rung normal-form ladder read bottom-up: 1NF atomic cells passes, 2NF no partial dependency splits the ledger into three tables, 3NF no transitive dependence splits film2 into film3 plus hallinfo, and BCNF every LHS a superkey passes with all four tables clean', p)
}

/* Fig 2 — the 2NF partial map of the composite key */
const db5CFig2 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(430, 24, 'THE 2NF PARTIAL MAP: ONE COMPOSITE KEY, THREE PARTIAL ARROWS', 13, c5C.slate, 'middle', '700'))
  p.push(db5CRect(40, 150, 170, 64, c5C.panel, c5C.slate, 2.2))
  p.push(db5CTxt(125, 172, 'the composite key', 11.5, c5C.mid))
  p.push(db5CTxt(125, 196, '{mid, ftitle}', 13, c5C.ink, 'middle', '700'))
  p.push(db5CRect(40, 296, 170, 64, c5C.white, c5C.teal, 2))
  p.push(db5CTxt(125, 318, 'the other key', 11.5, c5C.mid))
  p.push(db5CTxt(125, 342, '{slip}', 13, c5C.teal, 'middle', '700'))
  const chips: [number, string, string][] = [
    [76, 'F1 → mname, mcity', c5C.teal],
    [166, 'F2 → fgenre, fminutes', c5C.blue],
    [256, 'F6 → hall, hour', c5C.violet],
  ]
  for (const [y, txt, col] of chips) {
    p.push(db5CRect(500, y, 220, 34, c5C.white, c5C.slate, 1.8))
    p.push(db5CTxt(610, y + 22, txt, 12, col, 'middle', '700'))
  }
  p.push(db5CLine(210, 172, 494, 96, c5C.teal, 2))
  p.push(`<polygon points="494,92 502,96 494,100" fill="${c5C.teal}"/>`)
  p.push(db5CLine(210, 192, 494, 186, c5C.blue, 2))
  p.push(`<polygon points="494,182 502,186 494,190" fill="${c5C.blue}"/>`)
  p.push(db5CLine(210, 196, 494, 270, c5C.violet, 2))
  p.push(`<polygon points="494,266 502,270 494,274" fill="${c5C.violet}"/>`)
  p.push(db5CTxt(228, 158, 'mid', 11, c5C.teal, 'start', '700'))
  p.push(db5CTxt(228, 212, 'ftitle', 11, c5C.blue, 'start', '700'))
  p.push(db5CTxt(230, 322, 'single-attribute — no proper subset exists, so no partial can even form', 11.5, c5C.mid, 'start'))
  p.push(db5CTxt(430, 370, 'the key columns and slip are PRIME — exempt from the partial ban', 11.5, c5C.mid))
  p.push(db5CTxt(430, 384, 'census: 3 partial rules, 6 non-prime RHS columns — the ledger is NOT 2NF', 12.5, c5C.red, 'middle', '700'))
  return db5CSvg(860, 400, 'The 2NF partial map: the composite key mid and ftitle fires three partial arrows to six non-prime columns — mname and mcity via F1, fgenre and fminutes via F2, hall and hour via F6 — while the single-attribute key slip can form no partial at all', p)
}

/* Fig 3 — the split tree: ledger to four tables, every edge lossless */
const db5CFig3 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(430, 24, 'THE SPLIT TREE: FOUR TABLES, EVERY EDGE LOSSLESS-COMPUTED', 13, c5C.slate, 'middle', '700'))
  p.push(db5CRect(30, 170, 180, 80, c5C.panel, c5C.slate, 2))
  p.push(db5CTxt(120, 192, 'season ledger', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(120, 214, '13 attrs', 11.5, c5C.mid))
  p.push(db5CTxt(120, 234, 'not 2NF', 11.5, c5C.red, 'middle', '700'))
  p.push(db5CTxt(120, 140, 'the union covers all 13', 11.5, c5C.mid))
  p.push(db5CRect(320, 56, 240, 76, c5C.white, c5C.teal, 2))
  p.push(db5CTxt(440, 78, 'member2', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(440, 100, 'mid, mname, mcity — 3 attrs', 11, c5C.mid))
  p.push(db5CTxt(440, 118, 'left via F1 (partial)', 11, c5C.teal))
  p.push(db5CRect(320, 152, 240, 96, c5C.white, c5C.blue, 2))
  p.push(db5CTxt(440, 174, 'film2', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(440, 196, 'ftitle, fgenre, fminutes,', 11, c5C.mid))
  p.push(db5CTxt(440, 214, 'hall, hour, seats, cname — 7 attrs', 11, c5C.mid))
  p.push(db5CTxt(440, 234, 'left via F2, F6 (F3 inside)', 11, c5C.blue))
  p.push(db5CRect(320, 268, 240, 76, c5C.white, c5C.slate, 2))
  p.push(db5CTxt(440, 290, 'fee2', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(440, 312, 'slip, mid, ftitle, amount, paid_on', 11, c5C.mid))
  p.push(db5CTxt(440, 330, '— 5 attrs; the fee bridge stays', 11, c5C.mid))
  p.push(db5CLine(210, 200, 312, 96, c5C.slate, 2))
  p.push(`<polygon points="312,90 320,96 312,102" fill="${c5C.slate}"/>`)
  p.push(db5CLine(210, 210, 312, 200, c5C.slate, 2))
  p.push(`<polygon points="312,194 320,200 312,206" fill="${c5C.slate}"/>`)
  p.push(db5CLine(210, 220, 312, 304, c5C.slate, 2))
  p.push(`<polygon points="312,298 320,304 312,310" fill="${c5C.slate}"/>`)
  p.push(db5CRect(640, 152, 190, 76, c5C.white, c5C.teal, 2))
  p.push(db5CTxt(735, 174, 'film3', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(735, 196, 'ftitle, fgenre, fminutes,', 11, c5C.mid))
  p.push(db5CTxt(735, 214, 'hall, hour — 5 attrs', 11, c5C.mid))
  p.push(db5CRect(640, 260, 190, 64, c5C.white, c5C.violet, 2))
  p.push(db5CTxt(735, 284, 'hallinfo', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(735, 306, 'hall, seats, cname — 3 attrs', 11, c5C.mid))
  p.push(db5CLine(560, 185, 634, 188, c5C.teal, 2))
  p.push(`<polygon points="634,183 642,188 634,193" fill="${c5C.teal}"/>`)
  p.push(db5CLine(560, 220, 634, 288, c5C.violet, 2))
  p.push(`<polygon points="633,282 641,289 631,294" fill="${c5C.violet}"/>`)
  p.push(db5CTxt(735, 140, 'the 3NF sweep, via hall', 11.5, c5C.slate, 'middle', '700'))
  p.push(db5CTxt(735, 344, 'lossless: TRUE — computed', 11.5, c5C.teal, 'middle', '700'))
  const chips: [number, string, string, string][] = [
    [30, 'member2 + fee2', 'common mid — lossless: TRUE', c5C.teal],
    [310, 'film2 + fee2', 'common ftitle — lossless: TRUE', c5C.teal],
    [590, 'member2 + film2', 'common empty — FALSE: fee bridges', c5C.red],
  ]
  for (const [x, name, verdict, col] of chips) {
    p.push(db5CRect(x, 380, 260, 48, c5C.panel, c5C.slate, 1.6))
    p.push(db5CTxt(x + 130, 398, name, 12, c5C.ink, 'middle', '700'))
    p.push(db5CTxt(x + 130, 416, verdict, 11, col, 'middle', '700'))
  }
  return db5CSvg(860, 440, 'The split tree: the 13-attribute season ledger splits into member2 with three attrs via F1, film2 with seven attrs via F2 and F6, and fee2 with five attrs staying as the fee bridge; film2 then sweeps into film3 with five attrs and hallinfo with three via hall; the pairwise lossless tests show member2 fee2 true via mid, film2 fee2 true via ftitle, and the direct member2 film2 pair false with the fee bridging', p)
}

/* Fig 4 — the circle witness: the BCNF split that loses an FD */
const db5CFig4 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(430, 24, 'THE CIRCLE WITNESS: BCNF WINS THE SPLIT, LOSES ONE FD', 13, c5C.slate, 'middle', '700'))
  p.push(db5CRect(40, 70, 200, 110, c5C.panel, c5C.slate, 2))
  p.push(db5CTxt(140, 96, 'circle', 13, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(140, 120, 'mid, genre, cid', 11.5, c5C.mid))
  p.push(db5CTxt(140, 142, '2 FDs · 3 attrs · 5 rows', 11, c5C.mid))
  p.push(db5CTxt(140, 162, 'all 3 attrs prime', 11, c5C.teal, 'middle', '700'))
  p.push(db5CRect(300, 70, 260, 110, c5C.white, c5C.slate, 2))
  p.push(db5CTxt(430, 96, 'candidate keys: exactly 2', 12, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(430, 120, '{mid, genre}', 12, c5C.teal, 'middle', '700'))
  p.push(db5CTxt(430, 142, '{mid, cid}', 12, c5C.violet, 'middle', '700'))
  p.push(db5CTxt(430, 162, 'cid alone: cid+ = 2 attrs — NOT a key', 11, c5C.mid))
  p.push(db5CRect(40, 206, 360, 92, c5C.white, c5C.slate, 1.8))
  p.push(db5CTxt(220, 228, 'G1: (mid, genre) → cid', 12, c5C.teal, 'middle', '700'))
  p.push(db5CLine(46, 233, 394, 233, c5C.red, 2.5))
  p.push(db5CTxt(444, 233, 'LOST by the split', 11.5, c5C.red, 'start', '700'))
  p.push(db5CTxt(220, 258, 'G2: cid → genre — the one BCNF violation', 12, c5C.red, 'middle', '700'))
  p.push(db5CTxt(220, 280, 'cid+ = {cid, genre} — 2 attrs, not a superkey', 11, c5C.mid))
  p.push(db5CRect(620, 60, 210, 64, c5C.white, c5C.teal, 2))
  p.push(db5CTxt(725, 82, 'R1', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(725, 104, 'cid, genre', 11.5, c5C.mid))
  p.push(db5CRect(620, 160, 210, 64, c5C.white, c5C.violet, 2))
  p.push(db5CTxt(725, 182, 'R2', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(725, 204, 'mid, cid', 11.5, c5C.mid))
  p.push(db5CLine(570, 130, 612, 92, c5C.ink, 2))
  p.push(`<polygon points="612,87 620,92 612,97" fill="${c5C.ink}"/>`)
  p.push(db5CLine(570, 130, 612, 192, c5C.ink, 2))
  p.push(`<polygon points="612,187 620,192 612,197" fill="${c5C.ink}"/>`)
  p.push(db5CTxt(548, 252, 'the BCNF split', 12, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(725, 252, 'common cid — cid → R1: LOSSLESS', 12, c5C.teal, 'middle', '700'))
  p.push(db5CRect(40, 320, 520, 84, c5C.panel, c5C.slate, 1.8))
  p.push(db5CTxt(300, 344, 'preservation census: 1 of 2', 13, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(300, 368, 'cid → genre survives — enforced inside R1', 11.5, c5C.teal, 'middle', '700'))
  p.push(db5CTxt(300, 388, '(mid, genre) → cid lives in no single table — LOST', 11.5, c5C.red, 'middle', '700'))
  p.push(db5CTxt(725, 350, 'the 3NF route keeps the', 12, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(725, 370, 'whole circle — at a price', 12, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(725, 390, 'genre repeats per membership', 11, c5C.mid))
  return db5CSvg(860, 420, 'The circle witness: the three-attribute relation circle with two candidate keys mid genre and mid cid, its FD G1 mid genre to cid struck red as lost by the BCNF split, G2 cid to genre marked as the one violation, the split into R1 cid genre and R2 mid cid lossless via cid, and the preservation census of 1 of 2', p)
}

/* ================================================================== */
/* solution figures                                                    */
/* ================================================================== */

/* Sol Fig 1 — film2's 3NF census: one violation, computed */
const db5CSol1 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(430, 24, 'FILM2’S 3NF CENSUS: ONE VIOLATION, COMPUTED', 13, c5C.slate, 'middle', '700'))
  const rows: [number, string, string, string, string][] = [
    [70, 'F2: ftitle → fgenre, fminutes', c5C.ink, 'ftitle+ covers all 7 — SUPERKEY: allowed', c5C.teal],
    [132, 'F6: ftitle → hall, hour', c5C.ink, 'same superkey LHS — allowed', c5C.teal],
    [194, 'F3: hall → seats, cname', c5C.red, 'hall+ = 3 of 7 — not a superkey; RHS non-prime', c5C.red],
  ]
  for (const [y, name, nc, verdict, vc] of rows) {
    p.push(db5CRect(40, y, 480, 52, c5C.white, c5C.slate, 1.8))
    p.push(db5CTxt(280, y + 20, name, 12, nc, 'middle', '700'))
    p.push(db5CTxt(280, y + 40, verdict, 11, vc, 'middle', '700'))
  }
  p.push(db5CRect(560, 70, 270, 176, c5C.panel, c5C.slate, 2))
  p.push(db5CTxt(695, 94, 'the superkey test on hall', 12, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(695, 118, 'hall+ = {hall, seats, cname}', 11, c5C.mid))
  p.push(db5CTxt(695, 140, '3 of film2’s 7 attrs — SHORT', 11, c5C.mid))
  p.push(db5CTxt(695, 162, 'seats, cname: non-prime', 11, c5C.mid))
  p.push(db5CTxt(695, 196, 'VERDICT: 3NF VIOLATION', 12.5, c5C.red, 'middle', '700'))
  p.push(db5CRect(40, 268, 780, 76, c5C.white, c5C.teal, 2))
  p.push(db5CTxt(430, 296, 'the split: film3(ftitle, fgenre, fminutes, hall, hour) + hallinfo(hall, seats, cname)', 11.5, c5C.ink))
  p.push(db5CTxt(430, 324, 'common hall — hall → hallinfo: LOSSLESS, computed', 12, c5C.teal, 'middle', '700'))
  return db5CSvg(860, 360, 'Film2 at 3NF: the three FDs living in film2 are tested clause by clause — F2 and F6 pass on the ftitle superkey, F3 fails because hall closes at only three of seven attributes with non-prime RHS — and the split into film3 and hallinfo is certified lossless via hall', p)
}

/* Sol Fig 2 — fee2's dual key: two doors into the same five cells */
const db5CSol2 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(430, 24, 'FEE2’S DUAL KEY: TWO DOORS INTO THE SAME FIVE CELLS', 13, c5C.slate, 'middle', '700'))
  p.push(db5CRect(60, 104, 190, 78, c5C.white, c5C.teal, 2))
  p.push(db5CTxt(155, 126, 'key 1', 11.5, c5C.mid))
  p.push(db5CTxt(155, 148, '{slip}', 13, c5C.teal, 'middle', '700'))
  p.push(db5CTxt(155, 168, 'slip+ = all 13 attrs', 11, c5C.mid))
  p.push(db5CRect(330, 96, 200, 94, c5C.panel, c5C.slate, 2))
  p.push(db5CTxt(430, 120, 'fee2', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(430, 142, 'slip, mid, ftitle,', 11, c5C.mid))
  p.push(db5CTxt(430, 158, 'amount, paid_on', 11, c5C.mid))
  p.push(db5CTxt(430, 176, '5 attrs', 11, c5C.mid))
  p.push(db5CRect(610, 104, 190, 78, c5C.white, c5C.violet, 2))
  p.push(db5CTxt(705, 126, 'key 2', 11.5, c5C.mid))
  p.push(db5CTxt(705, 148, '{mid, ftitle}', 13, c5C.violet, 'middle', '700'))
  p.push(db5CTxt(705, 168, 'pair+ = all 13 attrs', 11, c5C.mid))
  p.push(db5CLine(250, 143, 322, 143, c5C.teal, 2))
  p.push(`<polygon points="322,138 330,143 322,148" fill="${c5C.teal}"/>`)
  p.push(db5CLine(610, 143, 538, 143, c5C.violet, 2))
  p.push(`<polygon points="538,138 530,143 538,148" fill="${c5C.violet}"/>`)
  p.push(db5CRect(40, 216, 780, 96, c5C.white, c5C.slate, 1.8))
  p.push(db5CTxt(430, 244, 'both doors are superkeys: slip+ and (mid, ftitle)+ cover all 5 fee2 attrs', 11.5, c5C.ink))
  p.push(db5CTxt(430, 272, 'candidate keys of fee2: exactly {slip} and {mid, ftitle}', 12, c5C.teal, 'middle', '700'))
  p.push(db5CTxt(430, 298, 'F4 rides the pair; F5 rides the slip — BCNF clean from either door', 11, c5C.mid))
  return db5CSvg(860, 340, 'Fee2 holds a dual key: the slip door whose closure covers all five fee attributes and the pair door mid ftitle whose closure also covers them, making both LHS superkeys and the table BCNF-clean from either direction', p)
}

/* Sol Fig 3 — the preservation census bars: 6 of 6 vs 1 of 2 */
const db5CSol3 = (): string => {
  const p: string[] = []
  p.push(db5CTxt(380, 24, 'PRESERVATION CENSUS: 6 OF 6 VS 1 OF 2', 13, c5C.slate, 'middle', '700'))
  p.push(db5CTxt(200, 60, 'the ledger’s BCNF — 6 of 6 survive', 12, c5C.teal, 'middle', '700'))
  const bars: [string, string][] = [
    ['F1', 'member'], ['F2', 'film3'], ['F3', 'hallinfo'],
    ['F4', 'fee2'], ['F5', 'fee2'], ['F6', 'film3'],
  ]
  for (const [i, [fd, host]] of bars.entries()) {
    const x = 60 + i * 54
    p.push(db5CRect(x, 84, 40, 120, c5C.teal, c5C.slate, 1.5))
    p.push(db5CTxt(x + 20, 222, fd, 11, c5C.ink, 'middle', '700'))
    p.push(db5CTxt(x + 20, 238, host, 11, c5C.mid))
  }
  p.push(db5CTxt(565, 60, 'the circle’s BCNF split — 1 of 2', 12, c5C.red, 'middle', '700'))
  p.push(db5CRect(500, 84, 40, 120, c5C.white, c5C.red, 2, '5 4'))
  p.push(db5CTxt(520, 148, 'LOST', 11, c5C.red, 'middle', '700'))
  p.push(db5CTxt(520, 222, 'G1', 11, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(520, 238, 'in no table', 11, c5C.red))
  p.push(db5CRect(570, 84, 40, 120, c5C.teal, c5C.slate, 1.5))
  p.push(db5CTxt(590, 222, 'G2', 11, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(590, 238, 'in R1', 11, c5C.teal))
  p.push(db5CRect(40, 268, 680, 64, c5C.panel, c5C.slate, 1.8))
  p.push(db5CTxt(380, 294, 'BCNF: lossless always, preservation not guaranteed — 3NF: both, plus redundancy', 12.5, c5C.ink, 'middle', '700'))
  p.push(db5CTxt(380, 316, 'the exam trade, stated plainly — the circle is the witness', 11.5, c5C.mid))
  return db5CSvg(760, 344, 'The preservation census as bars: the ledger BCNF schema keeps all six rules alive one per table while the circle split loses G1 mid genre to cid which no single table can enforce and keeps only G2 cid to genre inside R1', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonDb5C: Lesson = {
  id: 'db-normal-form-ladder',
  number: '5.3',
  title: 'The Normal-Form Ladder',
  concepts: [
    'first normal form', 'second normal form', 'partial dependency', 'third normal form',
    'BCNF', 'lossless join', 'dependency preservation', 'the circle witness',
  ],
  objectives: [
    'State each rung’s law — 1NF, 2NF, 3NF and BCNF — and test the season ledger against it clause by clause, one rung at a time.',
    'Compute the partial-dependency census and split the ledger losslessly into member2, film2 and fee2, key kept with every card.',
    'Run the 3NF per-FD test (superkey, prime, or key-subset) and sweep film2 into film3 and hallinfo without dropping a fact.',
    'Audit the finished BCNF schema: four tables, 16 attribute slots, preservation 6 of 6 — every number computed.',
    'Price the circle witness: when BCNF is lossless but loses a rule, and why 3NF keeps it at the redundancy price. Say which failure hurts more.',
  ],
  prerequisites: ['db-functional-dependencies-closure'],
  sources: ['cs-db-sks7e-ch7', 'cs-db-gate-s9', 'cs-db-ugcnet-u4'],
  blocks: [
    {
      kind: 'para',
      text: 'Picture a tall ladder leaning against a wall. You climb it one rung at a time, and you never skip a rung. This lesson is that climb. Lesson 5.1 counted the wide sheet’s disease — 17 redundant fact-copies and three anomalies. Lesson 5.2 armed the club with the language the disease demands: functional dependencies, the closure algorithm, and the key census that found exactly two candidate keys, {slip} and {mid, ftitle}, with three prime attributes and ten non-prime ones. Now you get to treat the disease. A **normal form** is one rung of tidiness — a law your table must pass before it climbs higher. The ladder has four laws, one rung at a time. At each rung you test the ledger. You split only when the law demands it. Then you re-test, every split, every time. The climb ends at four small tables. And you have met their shape before: it is ch.4’s hand-built schema, rediscovered by machine.',
    },
    {
      kind: 'para',
      text: 'Two disciplines govern every split on the way up, and both are COMPUTED, never assumed. Discipline one: the split must be a **lossless join**. Imagine snapping a puzzle apart and back together. Every piece returns to its exact place — no lost facts and no phantom combinations. The pairwise test this lesson derives hands you the certificate. Discipline two: the split should be **dependency-preserving**. Every business rule must remain enforceable inside one table. A rule no table can check is a rule the database silently forgets. The ledger’s climb satisfies both to the end. But the lesson’s last section meets a small relation where the two finally conflict — the circle witness. There you will see what the examiners mean when they price BCNF against 3NF.',
    },
    { kind: 'figure', caption: 'The four-rung ladder, stamped with the ledger’s computed verdicts. You read it bottom-up, one rung at a time: 1NF passes, 2NF splits three ways, 3NF sweeps film2 into hallinfo, and BCNF passes with all four tables clean.', svg: db5CFig1() },
    { kind: 'heading', text: '1NF: The Atomic Domains' },
    {
      kind: 'para',
      text: 'The entry rung asks only about representation. Think of one fact per card. A relation is in first normal form when every attribute is **atomic** — each cell holds exactly one value of one type. No lists. No packed strings. No sub-tables hiding inside a cell. The season ledger clears this rung without breaking stride: its 65 cells (5 slips by 13 columns) each hold one clean value — one mid, one city, one amount, one date. Whatever else is wrong with the sheet, nothing is wrong with its cells. 5.1’s definition callout made the same point, and the census confirmed it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'First normal form (1NF)',
      text: 'A relation is in 1NF iff every attribute’s domain is atomic — each cell holds a single value of a single type. In five-year-old words: every cell is a little box, and the box holds one thing. One phone number, not two. One date, not a scribbled note. Symbolically: no cell of row t, column A contains a set, list or structure. 1NF is the relational model’s membership test: a table that fails it is not a proper relation at all.',
    },
    {
      kind: 'para',
      text: 'The anti-example shows what the rung refuses, and it comes straight from the club’s member records. Ana carries two phones — the landline 555-0101 and the mobile 555-0102. A lazy designer packs both into one member cell as the single string 555-0101, 555-0102. Two phones, one box. The packed cell breaks 1NF, and it breaks the query that mattered. The search where phone = 555-0102 can no longer find Ana by equality. No cell EQUALS 555-0102 — one cell merely contains it. Every equality predicate, every index, every join on that column now needs string surgery to work at all. The atomic-domain law is not bureaucracy. It is what makes the relational operators able to run.',
    },
    {
      kind: 'para',
      text: 'One honest clarification, because the club’s own history blurs it. The shipped loan table carries a genre column. Genre is atomic — one genre value per row — so the loan table is not a 1NF violation on genre’s account. Chapter 4 relocated genre to the film table for dependency reasons: the film decides the genre, not the loan. That repair is a 2NF-and-above concern wearing a 1NF disguise. The distinction matters, because students conflate the two repairs. Atomicity fixes HOW a value is stored. Dependency analysis fixes WHERE a value belongs. The ladder keeps them in that order.',
    },
    {
      kind: 'para',
      text: 'So the ledger passes 1NF and still lies. 5.1 counted seventeen redundant copies and three anomalies in those very cells. Tidy boxes can still hold copied facts. That is why the ladder has four rungs and not one: 1NF cures representation and nothing else. Each higher rung names one way a 1NF-legal table can still be structurally dishonest. This lesson walks the ledger up all four. The climb is monotone in effort and strictness. Each rung’s law implies the one below it. And each split the ladder performs is certified lossless before the club commits.',
    },
    {
      kind: 'example',
      title: 'You test the season ledger at 1NF',
      steps: [
        'Sol. Split: state the law, then sweep every cell.',
        'Take the law: every cell must hold exactly one atomic value of one type. One box, one thing.',
        'Now, sweep the instance: 5 slips × 13 columns = 65 cells. Each holds a single value — one mid, one mname, one city, one amount, one date string.',
        'So, the ledger PASSES 1NF. The packing anti-example (Ana’s two phones in one cell) is the violation the law refuses.',
        'Hence 1NF is the entry rung. The ledger clears it and still carries 17 redundant copies — the higher rungs exist precisely for what remains.',
      ],
      answer: 'the ledger is 1NF — 65 atomic cells; the disease is redundancy, not atomicity',
    },
    { kind: 'heading', text: '2NF: No Partial Dependency' },
    {
      kind: 'para',
      text: 'The second rung prices the composite key. Picture sorting toys into ever-tidier boxes: every toy needs the whole label on its box, never half of it. A relation is in second normal form when NO non-prime attribute depends on a PROPER SUBSET of any candidate key. The definition has three working parts, and 5.2 supplied every one. The candidate keys are {slip} and {mid, ftitle}. The prime attributes are those appearing in some key — mid, ftitle, slip, three of them. The non-prime ten are the attributes 2NF protects. A dependency of a non-prime attribute on a proper subset of a key is a PARTIAL DEPENDENCY. It is the disease of the wide sheet. Most of the sheet’s thirteen columns describe the member or the film. And the member or the film is already decided by HALF the fee key.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Partial dependency (the 2NF disease)',
      text: 'A non-prime attribute A is partially dependent on candidate key K when some PROPER SUBSET of K determines A. In five-year-old words: half a key is not the whole key. If half the label already tells you the toy, the toy is sitting in the wrong box. Partial dependencies are only possible under composite keys: a single-attribute key has no proper subsets, so it can carry no partials at all.',
    },
    {
      kind: 'para',
      text: 'Run the census on the ledger’s two keys. The slip key: single-attribute. Its only subset is itself, so no proper subset exists and no partial can even form. The composite key {mid, ftitle}: its proper subsets are {mid} and {ftitle}, and both lead rules the club declares. From {mid}: F1 says mid → mname, mcity — the member card rides half the fee key. From {ftitle}: F2 says ftitle → fgenre, fminutes (the film card). And F6 says ftitle → hall, hour (the season screening card). Three partial rules in the six-rule cover. Their RHS carries six non-prime columns — mname, mcity, fgenre, fminutes, hall, hour. One honesty note the census keeps straight. Seats and cname also follow ftitle, but only THROUGH F3 (hall → seats, cname) applied inside film2. They are hall’s dependents, not direct partials of the cover. The 3NF sweep will collect them in its own time.',
    },
    { kind: 'figure', caption: 'The 2NF partial map: the composite key {mid, ftitle} fires three partial arrows to six non-prime columns. Mid’s card rides F1; ftitle’s film card rides F2 and its screening card rides F6. Meanwhile {slip} forms no partial at all.', svg: db5CFig2() },
    {
      kind: 'para',
      text: 'The ledger therefore FAILS 2NF, and the repair is the decomposition discipline this lesson uses at every rung. Split each partial dependency into its own table, KEEPING the splitting key with it — never leave the key behind. The member card leaves with mid: member2(mid, mname, mcity) — 3 attributes. The film card and the screening card leave with ftitle: film2(ftitle, fgenre, fminutes, hall, hour, seats, cname) — 7 attributes, seats and cname riding along as hall’s dependents. The fee stays whole — slip, mid, ftitle, amount, paid_on — as fee2, 5 attributes. It is now a pure fee table whose key is the pair the club already knew. Three tables, 15 attribute slots. The union of their attributes covers all 13 of the ledger’s columns, with nothing orphaned.',
    },
    {
      kind: 'derivation',
      title: 'The lossless-join pairwise test, and the split sequence',
      statement: 'A split of R into R1 and R2 is LOSSLESS iff R1 ∩ R2 → R1 or R1 ∩ R2 → R2 — the shared columns must functionally decide one whole side. Every split the ladder makes carries this certificate, computed from the FD set.',
      steps: [
        { label: 'Test member2 against fee2', explanation: 'the common attribute is mid, and mid+ = {mid, mname, mcity} covers member2 entirely. The common column decides the member side: LOSSLESS. Ana’s row reattaches to her fees exactly — no duplicates invented.' },
        { label: 'Test film2 against fee2', explanation: 'the common attribute is ftitle, and ftitle+ = 7 attrs covers film2 entirely — LOSSLESS. Ravan’s card reattaches to every fee that names it, exactly once.' },
        { label: 'Test the DIRECT member2-film2 pair', explanation: 'member2 ∩ film2 = {} — the empty intersection determines nothing. So the pairwise test returns FALSE. The theorem says nothing here. The direct join is simply not certified.' },
        { label: 'Find the bridge', explanation: 'the fee2 table holds mid and ftitle TOGETHER, and (mid, ftitle)+ = all 13 attrs: the bridge is a key of the union. The three-way join of member2, fee2 and film2 rebuilds the ledger exactly. The certification runs through fee2, not around it.' },
        { label: 'The split sequence', explanation: 'each partial leaves with its key kept: mid’s card to member2 (lossless via mid), ftitle’s cards to film2 (lossless via ftitle), the fee whole in fee2. The result is 2NF. No non-prime attribute depends on a partial key anywhere.' },
      ],
      result: 'member2(3) + film2(7) + fee2(5); union = 13 attrs; lossless via mid and via ftitle — the direct member/film edge rides the fee bridge',
    },
    { kind: 'figure', caption: 'The split tree: the ledger divides into member2(3), film2(7) and fee2(5) at 2NF. Then film2 sweeps into film3(5) + hallinfo(3) at 3NF. The pairwise tests are computed on every edge, and the honest FALSE on the direct member/film pair shows why the fee bridge exists.', svg: db5CFig3() },
    {
      kind: 'para',
      text: 'The failed direct test deserves its honesty, because exams love it and the reasoning is subtle. The pairwise theorem certifies TWO-table splits. A three-table decomposition does not need every pair to pass. It needs the pieces to reassemble, and the assembly runs through the table that holds the participants together. fee2 is that table by construction. A fee IS a (member, film) pair with a price, so its key is exactly the bridge the join needs. Later you may ask whether member2 join film2 alone rebuilds anything. It rebuilds nothing sensible, and nothing sensible needs it to. The theorem applied honestly: test the pairs that exist. Use the bridge for the union.',
    },
    {
      kind: 'example',
      title: 'You run the pairwise test on all three pairs of the 2NF split',
      steps: [
        'Sol. Split: one certificate per pair, computed from closures.',
        'Take pair 1, member2 ∩ fee2 = {mid}: mid+ = 3 attrs covers member2. Certificate holds — LOSSLESS: TRUE.',
        'Now, pair 2, film2 ∩ fee2 = {ftitle}: ftitle+ = 7 attrs covers film2 — LOSSLESS: TRUE.',
        'So, pair 3, member2 ∩ film2 = {}: the empty common determines nothing. The test returns FALSE, honestly.',
        'Check the bridge: fee2’s key (mid, ftitle) closes at 13. The three-way join is the certified assembly.',
        'Hence the 2NF split stands on two TRUE certificates and one honest FALSE. The fee bridge answers the FALSE.',
      ],
      answer: 'member2/fee2 TRUE via mid; film2/fee2 TRUE via ftitle; member2/film2 FALSE directly — the fee bridge carries the union',
    },
    { kind: 'heading', text: '3NF: The Transitive Sweep' },
    {
      kind: 'para',
      text: 'The three tables pass 2NF — every non-prime attribute now follows a WHOLE key. Time for rung three. Picture every rule needing a signed permission slip, and three kinds of slip on offer. But 2NF watches only dependencies that start from PIECES of keys; it is silent about chains that run key → something → something else. The third rung closes that gap with a per-rule test: an FD X → A is allowed in a 3NF relation iff at least one of three clauses holds — X is a superkey of the relation (clause 1); OR A is prime (clause 2, the lenience for key attributes); OR X is contained in some candidate key (clause 3, the exam’s favourite subtlety). A relation is in 3NF when every rule it lives by passes. A rule failing all three clauses is a **transitive violation** — a non-key fact deciding another non-key fact through the side door.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Third normal form (3NF), the three-clause test',
      text: 'For EVERY non-trivial FD X → A holding in the relation: X → A is 3NF-allowed iff (1) X is a superkey, or (2) A is a prime attribute, or (3) X is a subset of some candidate key. In five-year-old words: a rule needs one of three permission slips — a superkey sign-off, a prime-attribute pass, or a key-subset pass. No slip, no rule. If any rule fails all three clauses, the relation is not in 3NF. Clause 3 is what lets a key’s own piece carry the facts it names — the fee pair (mid, ftitle) amount rule is the ledger’s natural example.',
    },
    {
      kind: 'para',
      text: 'Sweep the three tables clause by clause — the engine runs the lattice for each table’s own keys. member2: its one rule F1 has LHS mid, and mid is member2’s candidate key — a superkey, clause 1 passes. Clean. fee2: its rules F4 and F5 have LHS (mid, ftitle) and slip — both are fee2’s candidate keys, clause 1 again. Clean. film2: three rules live in it. F2 and F6 have LHS ftitle, and ftitle+ = all 7 of film2’s attributes — superkey, clause 1. F3 — hall → seats, cname — is the sweep’s catch. hall+ = {hall, seats, cname}, only 3 of film2’s 7 attributes, so hall is NOT a superkey (clause 1 fails). Seats and cname are non-prime in film2, whose only key is {ftitle} (clause 2 fails). And hall sits in no candidate key of film2 (clause 3 fails). Exactly ONE 3NF violation, pinned to one rule.',
    },
    {
      kind: 'para',
      text: 'The violation is the hall card hiding inside the film table. film2 says Ravan → Beta → 80 seats → Joseph — a chain where the middle link decides the tail without any key in sight. If Beta’s seat count changes, every film screening in Beta must be edited. That is the update anomaly reborn inside the split design, one level down. The repair follows the discipline: split the violator into its own table, keep the determinant. film3(ftitle, fgenre, fminutes, hall, hour) keeps the film and screening cards. hallinfo(hall, seats, cname) takes the hall card whole, keyed by hall itself. The common attribute is hall, and hall+ covers hallinfo exactly. The pairwise test returns TRUE: lossless, computed.',
    },
    {
      kind: 'example',
      title: 'You price film2 at 3NF and perform the sweep',
      steps: [
        'Sol. Split: test each living rule against the three clauses.',
        'Take film2’s rules: F2, F6 (LHS ftitle) and F3 (LHS hall).',
        'Now, F2 and F6: ftitle+ = 7 attrs — superkey, clause 1: allowed.',
        'So, F3: clause 1 fails (hall+ = 3 of 7). Clause 2 fails (seats, cname non-prime). Clause 3 fails (hall in no key) — ONE violation.',
        'Take the repair: film3(ftitle, fgenre, fminutes, hall, hour) + hallinfo(hall, seats, cname). The hall card leaves whole.',
        'Hence the certificate: common hall, hall+ covers hallinfo — LOSSLESS. The ledger now lands on four tables.',
      ],
      answer: 'film2 carries exactly one 3NF violation (hall → seats, cname); the sweep splits it losslessly via hall',
    },
    {
      kind: 'para',
      text: 'Worth pausing on clause 2 and clause 3, because they are 3NF’s deliberate lenience and the exam prices both. Clause 2 (A prime) permits a non-superkey to decide a key attribute. Without it, no relation could ever carry overlapping candidate keys at 3NF strictness. Clause 3 (X inside a key) permits a key’s own subset to carry its facts. Without it, fee2’s own rule (mid, ftitle) → amount would read as transitive. The ledger’s climb happens to satisfy 3NF through clause 1 alone on every surviving rule. But the club is about to meet a relation where clause 2 is the only thing standing between 3NF and a lost rule: the circle, in the penultimate section.',
    },
    { kind: 'heading', text: 'BCNF: Every LHS a Superkey' },
    {
      kind: 'para',
      text: 'The top rung deletes 3NF’s lenience. No more permission slips — ever. Boyce-Codd normal form demands ONE clause for EVERY non-trivial FD: the LHS must be a superkey of that relation — not partially excused by a prime RHS, not excused by sitting inside a key. Named for Raymond Boyce, who sharpened the normal forms that Codd’s 1971 and 1972 papers had introduced, BCNF is 3NF with the exceptions removed. Whatever 3NF forgives, BCNF refuses. A relation can be in 3NF and still fail BCNF — the circle below is the canonical witness — and the difference is always the same shape: a non-superkey determining something.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Boyce-Codd normal form (BCNF)',
      text: 'A relation is in BCNF iff for every non-trivial FD X → A that holds in it, X is a superkey of that relation. In five-year-old words: every rule must be signed by a full key of the table it lives in. No full-key signature, no rule. One clause, no exceptions. Named for Raymond Boyce; Codd’s 1971-1972 papers introduced the first three normal forms, and BCNF tightens 3NF by dropping its prime-attribute and key-subset excuses.',
    },
    {
      kind: 'para',
      text: 'Audit the four tables the climb has produced — member2(3), film3(5), hallinfo(3), fee2(5) — one superkey check per living rule. member2: F1’s LHS mid closes at exactly member2’s three attributes — superkey. film3: F2 and F6’s LHS ftitle closes at all five of film3’s attributes — superkey. Note the projection helped: hall’s dependents are gone, so ftitle+ covers film3 completely. hallinfo: F3’s LHS hall closes at hallinfo’s three attributes — superkey. The hall card finally sits under its own determinant. fee2: F4’s LHS (mid, ftitle) and F5’s LHS slip both close at all five of fee2’s attributes — BOTH are superkeys, the dual key that 5.2’s lattice found. Four tables, every rule passing, ZERO violations. The ledger has reached BCNF.',
    },
    {
      kind: 'para',
      text: 'The census line, with its arithmetic: four tables carrying 3 + 5 + 3 + 5 = 16 attribute slots for a 13-attribute world. Three slots are spent on the glue keys that make the joins lossless — mid and ftitle appear twice; hall appears twice. That is the top of the ladder, and two properties certify it. Lossless: every split edge was tested — member2 via mid, film3/hallinfo via hall, fee2 via its pair. Dependency-preserving: the next derivation walks all six rules and finds each one a single-table home. The wide sheet’s 17 copies are gone. The fee bridge is honest. The club’s rules are all machine-checkable.',
    },
    {
      kind: 'derivation',
      title: 'The preservation projection: where each rule lives after BCNF',
      statement: 'A decomposition preserves an FD when some single table holds its LHS and RHS together — the rule can be declared and checked there. Project each of the six rules onto the BCNF schema.',
      steps: [
        { label: 'F1: mid → mname, mcity', explanation: 'all three attributes sit in member2 — enforced there, one check per member row.' },
        { label: 'F2: ftitle → fgenre, fminutes', explanation: 'all three sit in film3 — enforced there.' },
        { label: 'F3: hall → seats, cname', explanation: 'all three sit in hallinfo — the swept rule finally lives under its own determinant.' },
        { label: 'F4: (mid, ftitle) → amount, paid_on, slip', explanation: 'all five sit in fee2 — the fee rule checks inside the fee table.' },
        { label: 'F5: slip → mid, ftitle', explanation: 'all three sit in fee2 — the slip bridge checks inside the same table.' },
        { label: 'F6: ftitle → hall, hour', explanation: 'all three sit in film3 — the seasonal rule rides the film card.' },
        { label: 'The census', explanation: 'six rules, six single-table homes, no rule left homeless: preservation 6 of 6. The BCNF schema is lossless AND dependency-preserving. Both properties computed, not hoped.' },
      ],
      result: 'preservation 6 of 6 — F1 member2, F2 film3, F3 hallinfo, F4 fee2, F5 fee2, F6 film3',
    },
    {
      kind: 'table',
      caption: 'The FD-preservation projection: each rule and its single-table home in the BCNF schema — one home per rule, six of six.',
      head: ['Rule', 'The business law', 'Enforced in'],
      rows: [
        ['F1', 'mid → mname, mcity', 'member2'],
        ['F2', 'ftitle → fgenre, fminutes', 'film3'],
        ['F3', 'hall → seats, cname', 'hallinfo'],
        ['F4', '(mid, ftitle) → amount, paid_on, slip', 'fee2'],
        ['F5', 'slip → mid, ftitle', 'fee2'],
        ['F6', 'ftitle → hall, hour', 'film3'],
      ],
    },
    {
      kind: 'para',
      text: 'And here is the verdict the whole climb was aimed at: the machine has REDISCOVERED ch.4’s hand-built design. member2 is the member table. film3 is the film table carrying its season screening. hallinfo is the hall table with its caretaker. fee2 is the fee table. What ch.4 produced by design judgement — rectangles, diamonds, honest cardinalities — the ladder produced by law: test, split, certify, re-test. That correspondence is the deepest argument for normalization. The two independent routes agree. So the design was never taste — it was the unique honest shape of the club’s rules. What the ladder cannot promise is that every relation ends so happily. The circle is next, precisely to show the one price BCNF can charge.',
    },
    {
      kind: 'example',
      title: 'Audit fee2 at BCNF through both of its doors',
      steps: [
        'Sol. Split: find the keys by lattice, then test every living rule.',
        'Take the lattice over fee2’s five attributes: slip+ covers all 5, and (mid, ftitle)+ covers all 5. No proper subset of either does.',
        'Now, the candidate keys: exactly {slip} and {mid, ftitle} — the dual key.',
        'So, every living rule’s LHS is a superkey: F4 rides the pair, F5 rides the slip. The clause is satisfied from either door.',
        'Hence fee2 is BCNF-clean with two keys, not one — the top rung’s strictest law, passed twice over.',
      ],
      answer: 'fee2’s keys are {slip} and {mid, ftitle}; both LHS are superkeys — BCNF-clean from either door',
    },
    { kind: 'heading', text: 'The Circle Witness: When BCNF Costs Preservation' },
    {
      kind: 'para',
      text: 'Every split so far carried both certificates — lossless AND preserving — so the top rung has looked free. It is not. One small relation shows exactly where the bill arrives. Meet the club’s film circles. Think of after-school fan clubs, one per genre. Each membership row records which genre’s circle a member belongs to, and which staff curator leads that circle. The curator is a cid, NOT a member id. Each curator leads exactly one genre’s circle. The relation is circle(mid, genre, cid) — three attributes, two rules. G1 says (mid, genre) → cid: each membership names its curator. G2 says cid → genre: each curator leads one genre. Its shipped instance holds five rows: Ana in the classic circle led by c1, Ana in the drama circle led by c2, Bala in drama under c2, Cara in classic under c1, Cara in drama under c2.',
    },
    {
      kind: 'table',
      caption: 'The circle instance, verbatim — every (mid, genre) pair names its curator, and every curator maps to one genre. Read a row like a fan-club sign-up card.',
      head: ['mid', 'genre', 'cid'],
      rows: [
        ['m1', 'classic', 'c1'],
        ['m1', 'drama', 'c2'],
        ['m2', 'drama', 'c2'],
        ['m3', 'classic', 'c1'],
        ['m3', 'drama', 'c2'],
      ],
    },
    {
      kind: 'para',
      text: 'Run the census with the same machinery. The closures: cid+ = {cid, genre} — two attributes, so cid is NOT a superkey. (mid, genre)+ = all three. (mid, cid)+ = all three, because cid hands over genre. And (cid, genre)+ stalls at two — mid never follows. The key lattice over the three attributes therefore finds EXACTLY two candidate keys, {mid, genre} and {mid, cid}. Since every attribute sits in some key, ALL THREE attributes are prime. Now the BCNF test. G1’s LHS (mid, genre) is a key — superkey, allowed. G2’s LHS cid closes at two attributes — not a superkey: EXACTLY ONE BCNF violation. And here is the subtle part: G2 still passes 3NF, because its RHS genre is PRIME — clause 2 fires. The circle as it stands is IN 3NF, one violation away from BCNF. No non-prime attribute anywhere is left to excuse or to protect.',
    },
    { kind: 'figure', caption: 'The circle witness: two keys, all attributes prime, and the one BCNF violation (cid → genre). The split makes R1(cid, genre) + R2(mid, cid) — lossless via cid. But the struck-through rule (mid, genre) → cid is enforceable in no single table: preservation 1 of 2.', svg: db5CFig4() },
    {
      kind: 'para',
      text: 'BCNF refuses the lenience, so the club splits at the violation. R1(cid, genre) carries the curator card. R2(mid, cid) carries the membership card. The lossless test: the common attribute is cid, and cid+ covers R1 exactly — TRUE, the join is safe. But now run the preservation projection on the two rules. G2 lives wholly in R1 — enforced, checked, alive. G1 needs mid, genre AND cid together. R1 holds two of the three. R2 holds two of the three. NO table holds all three, so (mid, genre) → cid can no longer be declared anywhere. The preservation census reads 1 of 2, and the lost rule is not a formality. It was the rule that stopped a membership from naming a curator who does not lead that genre. After the split, R2 happily stores (m1, c1) — Ana paired with the classic curator in the drama row. Each table looks locally perfect. Only the cross-table join could catch it, and joins do not fire on write.',
    },
    {
      kind: 'para',
      text: 'The 3NF route keeps the whole circle — one table, lossless by definition, because nothing was split. Both rules stay enforceable in one place. It pays the redundancy price instead. The genre is stored once per membership, so the instance writes five genre cells for two distinct values — three redundant copies, the familiar anomaly exposure in miniature. Here is the exam trade, stated plainly. BCNF is lossless ALWAYS — the pairwise certificate can always be earned — but dependency preservation is NOT guaranteed. 3NF is lossless AND dependency-preserving by construction, at the price of some redundancy. Which route a club ships is a business judgement about which failure hurts more. The circle’s club would rather repeat genres than store curators it cannot cross-check.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The exam trade: BCNF vs 3NF',
      text: 'BCNF: lossless always; preservation NOT guaranteed — a rule may span two tables and become undeclarable (the circle loses (mid, genre) → cid). 3NF: lossless AND dependency-preserving always; the price is tolerated redundancy wherever clause 2 or clause 3 excused a rule. The two rungs disagree exactly when a non-superkey LHS determines only prime attributes. In five-year-old words: BCNF never drops rows, but it may drop a rule; 3NF never drops a rule, but it may repeat a fact.',
    },
    {
      kind: 'example',
      title: 'Walk the circle’s census end to end',
      steps: [
        'Sol. Split: closures, keys, violations, split, preservation.',
        'Take the closures: cid+ = 2 attrs; (mid, genre)+ = 3; (mid, cid)+ = 3; (cid, genre)+ = 2.',
        'Now, the lattice: exactly two candidate keys, {mid, genre} and {mid, cid} — all three attributes prime.',
        'So, the BCNF test: G1 passes (its LHS is a key). G2 fails (cid+ = 2) — exactly one violation, which 3NF excuses because genre is prime.',
        'Take the split: R1(cid, genre) + R2(mid, cid); common cid, cid+ covers R1 — LOSSLESS.',
        'Hence preservation 1 of 2: G2 lives in R1; G1 lives nowhere. The BCNF split’s price, computed.',
      ],
      answer: 'two keys, three primes, one BCNF violation; the split is lossless via cid and costs the FD (mid, genre) → cid — preservation 1 of 2',
    },
    { kind: 'heading', text: 'The Ladder Read at a Glance' },
    {
      kind: 'para',
      text: 'The whole climb compresses into one table, and the table is the revision sheet the exam actually rewards. Each rung names its law, the ledger’s computed verdict at that rung, and the split that repaired the failure. Read it bottom-up for the climb. Read it top-down for the audit.',
    },
    {
      kind: 'table',
      caption: 'The ladder census: each rung’s law, the ledger’s verdict, and the split that carried it upward — one line per rung.',
      head: ['Rung', 'The law (one clause)', 'The ledger’s verdict', 'The split'],
      rows: [
        ['1NF', 'every cell atomic — one value of one type', 'PASS: 65 atomic cells', 'none needed'],
        ['2NF', 'no non-prime attr follows a proper subset of a composite key', 'FAIL: 3 partial rules, 6 columns', 'member2(3) + film2(7) + fee2(5)'],
        ['3NF', 'every rule: superkey, or prime RHS, or key-subset LHS', 'FAIL on film2: 1 violation', 'film3(5) + hallinfo(3), lossless via hall'],
        ['BCNF', 'every FD’s LHS a superkey of its table', 'PASS: all four tables clean', 'none — the climb ends'],
      ],
    },
    {
      kind: 'para',
      text: 'Here is the final census line, assembled from the engine’s numbers. The ledger enters 1NF clean. 2NF fails on three partial rules carrying six non-prime columns, and the split makes member2, film2 and fee2 — lossless via mid and ftitle. The direct member/film edge is honestly FALSE, and fee2 bridges it. 3NF fails exactly once, on film2’s hall rule, and the sweep produces film3 and hallinfo — lossless via hall. BCNF passes on all four tables, 3 + 5 + 3 + 5 = 16 attribute slots, with preservation 6 of 6. Then the circle prices the top rung’s only known cost: a relation where the BCNF split is lossless but drops preservation to 1 of 2, and where 3NF keeps everything at the price of three redundant genre copies. One ladder, one honest bill.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'compute the candidate keys by lattice — every later test is phrased against them (the ledger: {slip} and {mid, ftitle});',
        'test 2NF: scan the rules for non-prime RHS led by proper subsets of composite keys — split each partial into its own table, key kept;',
        'certify every split with the pairwise lossless test (R1 ∩ R2 → R1 or R2) before committing — an honest FALSE means find the bridge;',
        'sweep 3NF clause by clause per table: superkey, or prime RHS, or key-subset LHS — split at the rule that fails all three;',
        'check BCNF (every LHS a superkey of its own table) and audit preservation (each rule one single-table home) — and if preservation breaks, weigh the circle’s trade before shipping.',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the exams live',
      text: 'GATE’s CSE syllabus section 9 prices “Integrity constraints, normal forms”, and UGC-NET’s Computer Science unit 4 prices “Normalization: functional dependencies, normal forms” — the ladder IS that question bank’s spine. The recurring forms: test a given relation at 2NF/3NF/BCNF (the three-clause census, clause 3 the favourite trap); prove a split lossless by the pairwise test; decide 3NF vs BCNF on a small relation and justify with preservation. Examiners reward answers that COMPUTE the keys and closures before naming the rung. Reciting the laws earns half marks. Certifying the split earns all of them. Make the computation your habit: keys first, clauses next, verdict last.',
    },
    {
      kind: 'para',
      text: 'One habit closes the lesson, and it is the habit the whole chapter has been building: never name a normal form without a certificate. “It is in 3NF” is a hope. “Every rule passes — here are the keys, here are the clauses” is an answer. The club’s ladder produced four tables, sixteen slots, six enforced rules and zero lost rules. Every one of those numbers came from a computation you can re-run yourself. What remains for 5.4 is the rung the ladder hides: facts that repeat not by dependency but by independent multiplicity — Ana’s two phones and two companions — and the fourth normal form that prices them.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'First normal form', def: 'every cell holds one atomic value of one type — the ledger passes at 65 atomic cells. 1NF cures representation, not redundancy (the packed-phones anti-example is its refusal).' },
        { term: 'Second normal form', def: 'no non-prime attribute depends on a proper subset of a composite candidate key. The ledger fails with three partial rules carrying six non-prime RHS columns.' },
        { term: 'Partial dependency', def: 'a non-prime attribute determined by a proper subset of a composite key (mid alone already decides mname, mcity) — impossible under single-attribute keys like {slip}, which have no smaller piece.' },
        { term: 'Third normal form', def: 'every FD X → A allowed iff X is a superkey, OR A is prime, OR X lies inside some candidate key. The ledger’s film2 fails exactly once (hall → seats, cname).' },
        { term: 'Boyce-Codd normal form', def: 'the strictest rung: every non-trivial FD’s LHS is a superkey of its own table — named for Raymond Boyce, tightening the normal forms Codd introduced in 1971-1972 by dropping 3NF’s two excuses. The ledger passes on all four tables.' },
        { term: 'Lossless join', def: 'a decomposition that rejoins to exactly the original rows — certified pairwise by R1 ∩ R2 → R1 or R2. Every ladder split carries the certificate (member/fee via mid, film/fee via ftitle, hallinfo via hall).' },
        { term: 'Dependency preservation', def: 'every FD enforceable inside ONE table of the decomposition. The ledger’s BCNF keeps 6 of 6; the circle’s split only 1 of 2 — the property BCNF cannot promise.' },
        { term: 'Non-prime attribute', def: 'an attribute in no candidate key — 10 of the ledger’s 13. 2NF and 3NF exist to protect them, and the circle (all prime) shows why 3NF’s clause 2 exists.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The lossless-join pairwise test',
      latex: 'R_1 \\cap R_2 \\rightarrow R_1 \\;\\text{or}\\; R_1 \\cap R_2 \\rightarrow R_2',
      note: 'a split of R into R1 and R2 is lossless iff the common columns functionally decide one whole side — the certificate every ladder split carries. No certificate, no split.',
    },
    {
      kind: 'formula',
      name: 'The 3NF three-clause test',
      latex: 'X \\rightarrow A \\text{ allowed} \\iff X \\text{ superkey} \\;\\vee\\; A \\text{ prime} \\;\\vee\\; X \\subseteq \\text{some key}',
      note: 'one clause per excuse. BCNF deletes the second and third — which is exactly where the circle’s trade lives.',
    },
    {
      kind: 'formula',
      name: 'The BCNF law and the ladder’s output',
      latex: '\\forall\\, X \\rightarrow A:\\; X^+ = \\text{all attrs of its own table}; \\quad 3 + 5 + 3 + 5 = 16 \\text{ slots}',
      note: 'the top rung’s one clause, and the census line of the climb: four tables, lossless, preservation 6 of 6. Count the slots: 16.',
    },
    {
      kind: 'quiz',
      title: 'Self-check 5.3',
      items: [
        {
          q: 'The ladder’s second rung forbids what, exactly?',
          options: [
            'any attribute depending on the whole candidate key',
            'a non-prime attribute depending on a proper subset of a composite candidate key — a partial dependency',
            'any transitive chain between non-key attributes',
            'repeating groups and packed cells inside one column',
            'a candidate key carrying more than two attributes',
          ],
          answer: 1,
          explain: '2NF is defined against candidate keys. Full-key dependencies are healthy. Prime attributes are exempt. Single-attribute keys have no proper subsets. So the ban is precisely the partial dependency of non-prime attributes. Option 2 is 3NF’s law, option 3 is 1NF’s territory, option 0 describes the dependencies every key must have, and option 4 invents a width limit no law states.',
        },
        {
          q: 'The ledger’s 2NF census with respect to {mid, ftitle} counts what?',
          options: [
            'one partial rule: F1 only',
            'two partial rules carrying four columns',
            'six partial rules, one per non-prime attribute',
            'three partial rules — F1, F2, F6 — carrying six non-prime RHS columns',
            'none: {slip} is the only key the census needs',
          ],
          answer: 3,
          explain: 'the composite key’s proper subsets are {mid} and {ftitle}. The six-rule cover fires three partial rules — the member card, the film card, the screening card — whose RHS holds six non-prime columns: mname, mcity, fgenre, fminutes, hall, hour. Option 4 forgets 2NF is tested against EVERY candidate key; {slip} merely contributes zero partials. Options 0-2 miscount the cover’s rules.',
        },
        {
          q: 'Why is the DIRECT member2-film2 join not guaranteed lossless?',
          options: [
            'because the two tables carry too many columns between them',
            'because mid and ftitle are both varchar columns',
            'because the pairwise test only works on two-table decompositions',
            'because film2 still carried a 3NF violation at that point',
            'because their intersection is EMPTY — the test has nothing to examine; only the fee bridge, keyed by (mid, ftitle), carries the two cards together',
          ],
          answer: 4,
          explain: 'the pairwise theorem needs a common attribute set that functionally determines one side. member2 ∩ film2 = {}, so the test returns FALSE — nothing is certified on that edge. The 3-way assembly runs through fee2, whose pair key closes at all 13 attributes. Options 0-3 are folklore: column counts, types, decomposition size and the later 3NF state have no bearing on the test.',
        },
        {
          q: 'The circle’s BCNF split R1(cid, genre) + R2(mid, cid) is lossless — what does it cost?',
          options: [
            'the rule (mid, genre) → cid — enforceable in no single table, so preservation falls to 1 of 2',
            'the rule cid → genre, which dies with the split',
            'the candidate key {mid, cid}, which no longer closes',
            'losslessness itself — the join can now produce phantom rows',
            'nothing: with all three attributes prime, the split is free',
          ],
          answer: 0,
          explain: 'cid → genre lives wholly inside R1 and survives. The membership rule needs all three attributes, and no table holds them together — it becomes undeclarable, the preservation census reading 1 of 2. Losslessness is computed TRUE via cid. {mid, cid} remains R2’s key. Option 4 confuses prime attributes with rule survival — primeness is exactly why 3NF kept the circle whole.',
        },
        {
          q: 'State the exam trade exactly.',
          options: [
            'BCNF is lossless always but preservation is not guaranteed; 3NF is lossless AND dependency-preserving, at the price of some redundancy',
            '3NF is stricter than BCNF in every respect',
            'BCNF guarantees preservation but can lose rows in the join',
            'the two rungs always coincide on three-attribute relations',
            'losslessness and preservation are the same property under two names',
          ],
          answer: 0,
          explain: 'BCNF demands every LHS be a superkey — maximum decomposition, lossless by construction, but a rule can end up spanning two tables (the circle’s witness, preservation 1 of 2). 3NF’s second and third clauses deliberately keep such rules enforceable in one table — the circle stays whole — while tolerating the redundancy BCNF removes. Option 2 inverts the guarantee. Option 3 is refuted by exactly that three-attribute witness. Options 1 and 4 misstate both properties.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.3 — graded from first reading to design judgement',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State the 1NF law and test the season ledger against it.',
              solution: [
                'Sol. Split: state the law, then sweep the instance.',
                'Take the law: every cell holds exactly one atomic value of one type. No lists. No packed strings.',
                'Now, sweep: 5 slips × 13 columns = 65 cells, each holding one value — one mid, one city, one amount, one date.',
                'So, the ledger PASSES 1NF. Packing Ana’s two phones into one member cell is the violation the law refuses.',
                'Hence 1NF is the entry rung: the ledger clears it and still carries 17 redundant copies — the higher rungs exist for what remains.',
              ],
              answer: 'the ledger is 1NF — 65 atomic cells; the disease is redundancy, not atomicity',
            },
            {
              q: 'Name the four rungs in climbing order and give one clause of each rung’s law.',
              solution: [
                'Sol. Split: climb bottom-up, one clause per rung.',
                'Take rung 1 — 1NF: every cell atomic, one value of one type.',
                'Now, rung 2 — 2NF: no non-prime attribute depends on a proper subset of a composite candidate key.',
                'So, rung 3 — 3NF: every FD X → A needs X superkey, or A prime, or X inside some candidate key.',
                'Hence rung 4 — BCNF: every non-trivial FD’s LHS is a superkey of its own table.',
              ],
              answer: '1NF atomic cells; 2NF no partials; 3NF superkey-or-prime-or-key-subset; BCNF every LHS a superkey',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Explain why no partial dependency is possible with respect to the candidate key {slip}.',
              solution: [
                'Sol. Split: define the disease, then test the key’s shape.',
                'Take the definition: a partial dependency needs a PROPER SUBSET of a composite key determining a non-prime attribute.',
                'Now, {slip} has one attribute — its only subset is itself, and the empty set determines nothing the club declares.',
                'So, no proper subset exists, and no partial can even form: every rule touching slip involves the WHOLE key (F5 does exactly that).',
                'Hence single-attribute keys are 2NF-safe by construction — the ledger’s partials all belong to {mid, ftitle}.',
              ],
              answer: 'a single-attribute key has no proper subsets — {slip} contributes zero partials',
            },
            {
              q: 'List the partial dependencies with respect to {mid, ftitle} and count the non-prime RHS columns.',
              solution: [
                'Sol. Split: scan the six-rule cover for proper subsets of the key.',
                'Take the proper subsets: {mid} and {ftitle}.',
                'Now, the rules they lead: F1 (mid → mname, mcity), F2 (ftitle → fgenre, fminutes), F6 (ftitle → hall, hour) — three partial rules.',
                'So, their RHS carries six non-prime columns: mname, mcity, fgenre, fminutes, hall, hour.',
                'Check F3: seats and cname follow ftitle only THROUGH hall inside film2 — hall’s dependents, collected at 3NF, not direct partials.',
                'Hence the census: 3 partial rules, 6 non-prime RHS columns — the ledger is not 2NF.',
              ],
              answer: 'F1, F2, F6 — three partial rules carrying six non-prime columns',
            },
            {
              q: 'State the lossless-join pairwise theorem and apply it to the member2-fee2 split.',
              solution: [
                'Sol. Split: state the theorem, then compute both sides.',
                'Take the theorem: a split of R into R1 and R2 is lossless iff R1 ∩ R2 → R1 or R1 ∩ R2 → R2.',
                'Now, member2 ∩ fee2 = {mid} — the common attribute.',
                'So, compute mid+: {mid, mname, mcity} — it covers member2’s three attributes entirely.',
                'Hence the common column decides one whole side: the split is LOSSLESS, and the certificate is mid itself.',
              ],
              answer: 'R1 ∩ R2 → R1 or R2; mid+ covers member2 — lossless: TRUE',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Run the 3NF three-clause test on film2 and find its violation.',
              figures: [{ caption: 'Film2’s 3NF census: F2 and F6 pass on the ftitle superkey. F3 fails all three clauses — the one violation, computed.', svg: db5CSol1() }],
              solution: [
                'Sol. Split: collect the rules living in film2, then test each clause.',
                'Take film2 = (ftitle, fgenre, fminutes, hall, hour, seats, cname): F2, F6 live there (LHS ftitle) and F3 lives there (hall → seats, cname).',
                'Now, F2 and F6: ftitle+ = all 7 attrs — superkey, clause 1: allowed.',
                'So, F3: hall+ = {hall, seats, cname} — 3 of 7, not a superkey (clause 1 fails). Seats, cname are non-prime in film2, whose only key is {ftitle} (clause 2 fails). And hall sits in no candidate key (clause 3 fails).',
                'Hence film2 carries EXACTLY ONE 3NF violation — hall → seats, cname — and one split cures it.',
              ],
              answer: 'one violation: F3 (hall → seats, cname) — hall not a superkey, RHS non-prime, LHS in no key',
            },
            {
              q: 'Perform the 3NF split of film2 and certify it lossless.',
              solution: [
                'Sol. Split: split at the violator, keep the determinant, run the pairwise test.',
                'Take the split: film3(ftitle, fgenre, fminutes, hall, hour) + hallinfo(hall, seats, cname) — the hall card leaves whole.',
                'Now, the common attribute: film3 ∩ hallinfo = {hall}.',
                'So, hall+ = {hall, seats, cname} covers hallinfo exactly — the common column decides one side: LOSSLESS, computed TRUE.',
                'Hence the ledger lands on four tables: member2(3) + film3(5) + hallinfo(3) + fee2(5) — the sweep complete.',
              ],
              answer: 'film3(5) + hallinfo(3), lossless via hall — four tables now',
            },
            {
              q: 'The direct member2-film2 pairwise test returns FALSE. Explain why the 2NF decomposition is still lossless.',
              solution: [
                'Sol. Split: run the test honestly, then find the bridge.',
                'Take the direct pair: member2 ∩ film2 = {} — the empty intersection determines nothing, so the test returns FALSE.',
                'Now, that does NOT condemn the split: the theorem certifies pairs. The assembly of a three-table decomposition runs through the table holding the participants together.',
                'So, fee2 holds mid and ftitle together, and (mid, ftitle)+ = all 13 attrs — the bridge is a key of the union.',
                'Hence member2 joined with fee2 joined with film2 rebuilds the ledger exactly; the uncertified direct edge was never the assembly path.',
              ],
              answer: 'the direct test fails on the empty intersection — fee2, keyed by (mid, ftitle), is the certified bridge',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Audit fee2 at BCNF: find its candidate keys and check every rule’s LHS.',
              figures: [{ caption: 'Fee2’s dual key: slip+ and (mid, ftitle)+ both cover the five fee attributes — BCNF-clean from either door.', svg: db5CSol2() }],
              solution: [
                'Sol. Split: find the keys by lattice, then test each living rule.',
                'Take the lattice over fee2’s five attributes: slip+ covers all 5; (mid, ftitle)+ covers all 5; no proper subset of either closes.',
                'Now, the candidate keys: exactly {slip} and {mid, ftitle} — the dual key.',
                'So, the living rules: F4 ((mid, ftitle) → amount, paid_on, slip) and F5 (slip → mid, ftitle) — both LHS are candidate keys, hence superkeys.',
                'Hence fee2 is BCNF-clean through either door: the slip door and the pair door.',
              ],
              answer: 'keys {slip} and {mid, ftitle}; F4 and F5 both pass — fee2 is BCNF-clean from either door',
            },
            {
              q: 'Compute the FD-preservation projection of the BCNF schema and give the census.',
              solution: [
                'Sol. Split: for each of the six rules, find the one table holding LHS and RHS together.',
                'Take F1 (mid → mname, mcity): all three attrs sit in member2.',
                'Now, F2 and F6: ftitle’s film and screening cards sit wholly in film3.',
                'So, F3 sits in hallinfo, and F4 and F5 sit in fee2 — every rule lands in exactly one home.',
                'Hence the preservation census: 6 of 6. The BCNF schema is dependency-preserving; no rule needs a cross-table join to be enforced.',
              ],
              answer: '6 of 6 — F1 member2, F2 film3, F3 hallinfo, F4 fee2, F5 fee2, F6 film3',
            },
            {
              q: 'Reconcile the slot arithmetic: the ledger row carries 13 columns; the BCNF schema carries 3 + 5 + 3 + 5 = 16 slots. Why is the BCNF design still the storage win?',
              solution: [
                'Sol. Split: count both designs honestly, then price the difference.',
                'Take the ledger: one 13-column row shape — S slips cost 13 × S cells (5.1’s scaling law).',
                'Now, the BCNF schema: 16 slots — three MORE than 13, spent on the glue keys (mid and ftitle repeated, hall repeated) that make the joins lossless.',
                'So, the fixed entity tables cost 36 cells once and each fee costs 5: 36 + 5S — cheaper already at S = 5 (61 vs 65), the gap growing 8 cells per slip.',
                'Hence the +3 slots are the bargain of the chapter: they buy lossless joins, 6-of-6 preservation and zero fact-copies.',
              ],
              answer: '16 slots vs 13 columns — +3 glue slots buy losslessness and preservation; 36 + 5S beats 13S from 5 slips on',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Compute the circle’s key census: cid+, the lattice over its three attributes, and the prime census.',
              solution: [
                'Sol. Split: closures first, then the 7-subset lattice.',
                'Take the closures: cid+ = {cid, genre} (2 attrs — G2 fires); (mid, genre)+ = all 3; (mid, cid)+ = all 3 (cid hands over genre); (cid, genre)+ = 2 — mid never follows.',
                'Now, the superkeys: {mid, genre}, {mid, cid} and the full set; the minimal ones are the candidate keys.',
                'So, the keys are exactly {mid, genre} and {mid, cid} — and every attribute sits in some key: all 3 prime.',
                'Hence a 3-attribute relation with NO non-prime attribute — remember that for the 3NF verdict.',
              ],
              answer: 'keys {mid, genre} and {mid, cid}; cid+ = 2 attrs; all three attributes prime',
            },
            {
              q: 'Split the circle to BCNF and compute both the lossless test and the preservation census.',
              figures: [{ caption: 'The preservation census: the ledger keeps 6 of 6. The circle split keeps only G2 in R1, while G1 is enforceable in no table — 1 of 2.', svg: db5CSol3() }],
              solution: [
                'Sol. Split: split at the violation, test the join, count surviving rules.',
                'Take the violation: cid → genre (cid+ = 2, not a superkey) — BCNF demands R1(cid, genre) + R2(mid, cid).',
                'Now, the lossless test: common = {cid}, and cid+ covers R1 — TRUE, the rejoin is safe.',
                'So, preservation: G2 lives wholly in R1 and survives; G1 needs mid, genre AND cid — no table holds all three — LOST.',
                'Hence the census: preservation 1 of 2. BCNF bought the split with one rule’s enforceability; the 3NF route keeps both rules at the price of three redundant genre copies.',
              ],
              answer: 'split lossless via cid; preservation 1 of 2 — (mid, genre) → cid is lost',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove: a relation in which EVERY attribute is prime is automatically in 3NF — then show the circle satisfies the antecedent yet fails BCNF.',
              solution: [
                'Sol. Split: test the claim clause by clause, then apply the witness.',
                'Take 3NF’s test: X → A is allowed iff X is a superkey, OR A is prime, OR X lies inside some candidate key.',
                'Now, if EVERY attribute is prime, the middle clause fires unconditionally: every RHS is prime, so EVERY rule is allowed — the relation is 3NF whatever its rules say.',
                'So, the circle is the witness: all 3 attributes prime, so its one non-superkey rule (cid → genre) passes 3NF automatically — the relation IS 3NF.',
                'Hence the antecedent guarantees 3NF — but BCNF still demands each LHS be a superkey, and cid+ = 2 attrs: the circle fails BCNF, which is exactly the gap the two rungs disagree over.',
              ],
              answer: 'all-prime guarantees 3NF (clause 2 fires for every rule); BCNF still refuses cid → genre — the circle shows both facts',
            },
            {
              q: 'The club must ship the circle one way. Argue 3NF vs BCNF, and state the general condition under which the two rungs disagree.',
              solution: [
                'Sol. Split: price each route for the club, then generalize.',
                'Take the 3NF route: keep the whole circle — lossless (nothing split), preserving (both rules enforced in one table), at the redundancy price: 5 genre cells for 2 distinct values, 3 copies, the familiar anomaly exposure in miniature.',
                'Now, the BCNF route: R1 + R2 kills the copies but drops (mid, genre) → cid — a corrupt membership could then pair any curator with any genre, and no single table would refuse it.',
                'So, the club ships 3NF: a membership table that lies about curators is worse than a table that repeats genres.',
                'Hence the general condition: the rungs disagree exactly when a non-superkey LHS determines only PRIME attributes — clause 2’s territory; the exam trade: BCNF lossless always, preservation not guaranteed; 3NF both, plus redundancy.',
              ],
              answer: 'ship 3NF (preserve both rules, pay in copies); the rungs disagree iff a non-superkey LHS determines only prime attrs',
            },
          ],
        },
      ],
    },
  ],
}

// ===================== SEAT D — lesson 5.4 =====================

/* ==================================================================
 * seat D — lesson 5.4 'When to Stop Normalizing'
 * Database Management Systems ch.5 'Normalization'
 * (the EXAM-GAP LANE RUN 38 whole-chapter swarm, job 3-d; the part
 * file authored against the staged engine v-db5D.ts, whose F-bank
 * checks are the contract).
 *
 * Every number below is recomputed by docs/research/dbms-ch05-wip/
 * v-db5D.ts (45 checks) from COMMON_SPEC's pinned world:
 *   - Ana's sheet: member_sheet(mid, mname, phone, companion) folds
 *     2 phones (555-0101 landline, 555-0102 mobile) x 2 companions
 *     (Ria, Tavish) = 4 rows; 8 fact cells; 4 unearned pairing
 *     claims; the true facts are 2 + 2 = 4;
 *   - the MVD census: mid ->-> phone and mid ->-> companion hold and
 *     are INDEPENDENT; mid+ = {mid, mname} is not a superkey, so 4NF
 *     is violated; the split member_phone(mid, phone) +
 *     member_companion(mid, name) stores 2 + 2 = 4 rows with zero
 *     co-occurrence, rejoins losslessly, and RECOVERS the shipped
 *     ch.4 tables;
 *   - the growth law: rows k x m vs facts k + m = 4/4, 6/5, 9/6,
 *     16/8 (ratio to 2.0);
 *   - the 5NF sponsor witness: 9 pair facts, 4 witnessed triples,
 *     every pairwise join 5 rows with one phantom, the three-way
 *     join restoring exactly 4, no FD in disguise, the triple the
 *     only key;
 *   - the stopping rule's three branches, the arc census 13 ->
 *     3+5+3+5, the door-desk VIEW rebuilding the 5 x 13 ledger with
 *     zero drift, the 17 fact-copies, the anomalies, the 2.6x
 *     scaling, the seasonal probe, the 1NF anti-example echo.
 *
 * STUDY-NEVER-REPRODUCE: every paragraph, figure, quiz item and
 * exercise below is OUR OWN; the SKS 7e ch.7 ground is absorbed, not
 * copied (provenance: cs-db-sks7e-ch7, cs-db-gate-s9, cs-db-ugcnet-u4).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c5D = {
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
const f5D = 'ui-sans-serif, system-ui, sans-serif'
const r5D = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* db5D SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const db5DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c5D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c5D.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5D(x)}" y="${r5D(y)}" font-family="${f5D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db5DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c5D.ink, w = 2, dash = '',
): string =>
  `<line x1="${r5D(x1)}" y1="${r5D(y1)}" x2="${r5D(x2)}" y2="${r5D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db5DRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${r5D(x)}" y="${r5D(y)}" width="${r5D(w)}" height="${r5D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db5DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* body figures                                                        */
/* ================================================================== */

/* Fig 1 — Ana's 4-row sheet: the cartesian signature */
const db5DFig1 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(430, 24, 'ANA’S SHEET: TWO PHONES × TWO COMPANIONS = FOUR ROWS', 13, c5D.slate, 'middle', '700'))
  const rows: [string, string, boolean, boolean][] = [
    ['555-0101', 'Ria', true, true],
    ['555-0101', 'Tavish', true, false],
    ['555-0102', 'Ria', false, true],
    ['555-0102', 'Tavish', false, false],
  ]
  p.push(db5DRect(30, 64, 460, 222, c5D.white, c5D.slate, 2))
  for (const x of [90, 190, 330, 360, 490]) p.push(db5DLine(x, 64, x, 286, c5D.sep, 1.4))
  for (const y of [94, 142, 190, 238]) p.push(db5DLine(30, y, 490, y, c5D.sep, 1.4))
  p.push(db5DTxt(60, 82, 'mid', 11.5, c5D.mid, 'middle', '700'))
  p.push(db5DTxt(140, 82, 'mname', 11.5, c5D.mid, 'middle', '700'))
  p.push(db5DTxt(260, 82, 'phone', 11.5, c5D.mid, 'middle', '700'))
  p.push(db5DTxt(425, 82, 'companion', 11.5, c5D.mid, 'middle', '700'))
  for (const [i, [ph, co, phNew, coNew]] of rows.entries()) {
    const y = 94 + i * 48
    p.push(db5DTxt(60, y + 30, 'm1', 12, c5D.mid))
    p.push(db5DTxt(140, y + 30, 'Ana', 12, c5D.mid))
    p.push(db5DTxt(260, y + 30, ph, 12, phNew ? c5D.teal : c5D.ink, 'middle', phNew ? '700' : '600'))
    p.push(db5DTxt(425, y + 30, co, 12, coNew ? c5D.teal : c5D.ink, 'middle', coNew ? '700' : '600'))
    /* the unearned pairing claim: an amber diamond in the claim zone */
    p.push(`<polygon points="${345},${y + 15} ${352},${y + 24} ${345},${y + 33} ${338},${y + 24}" fill="${c5D.amber}"/>`)
  }
  p.push(db5DRect(530, 64, 300, 130, c5D.panel, c5D.teal, 2))
  p.push(db5DTxt(680, 90, 'the true facts: 2 + 2 = 4', 12.5, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(680, 116, 'phones: 555-0101 landline', 11.5, c5D.teal))
  p.push(db5DTxt(680, 136, '555-0102 mobile', 11.5, c5D.teal))
  p.push(db5DTxt(680, 158, 'companions: Ria and Tavish', 11.5, c5D.teal))
  p.push(db5DTxt(680, 180, 'four facts the club actually knows', 11, c5D.mid))
  p.push(db5DRect(530, 214, 300, 110, c5D.panel, c5D.amber, 2))
  p.push(db5DTxt(680, 240, 'the pairing claims: 4, none earned', 12.5, c5D.amber, 'middle', '700'))
  p.push(db5DTxt(680, 264, 'each row asserts a phone-companion', 11.5, c5D.mid))
  p.push(db5DTxt(680, 284, 'pairing nobody stated — the sheet', 11.5, c5D.mid))
  p.push(db5DTxt(680, 302, 'cannot even say which is true', 11.5, c5D.mid))
  p.push(db5DTxt(430, 320, '8 fact cells, 4 unearned pairing claims — the same 4 facts, forced into a pairing lie', 12, c5D.slate, 'middle', '700'))
  p.push(db5DRect(30, 340, 16, 16, c5D.teal, c5D.teal, 1.5))
  p.push(db5DTxt(52, 353, 'first stored copy — a true fact', 11.5, c5D.teal, 'start'))
  p.push(`<polygon points="320,341 327,348 320,355 313,348" fill="${c5D.amber}"/>`)
  p.push(db5DTxt(336, 353, 'a pairing claim the club never made', 11.5, c5D.amber, 'start'))
  return db5DSvg(860, 380, 'Ana sheet as a four-row grid: mid m1 and mname Ana repeat down every row while the two phone values pair with both companion values; teal marks the four first-stored true facts and an amber diamond on each row marks the unearned pairing claim between phone and companion', p)
}

/* Fig 2 — the MVD arrows and the split that recovers ch.4 */
const db5DFig2 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(430, 24, 'TWO INDEPENDENT FACT SETS, ONE SPLIT: THE 4NF MOVE', 13, c5D.slate, 'middle', '700'))
  p.push(db5DRect(30, 170, 190, 96, c5D.panel, c5D.slate, 2))
  p.push(db5DTxt(125, 196, 'member_sheet', 12.5, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(125, 218, 'mid, mname,', 11.5, c5D.mid))
  p.push(db5DTxt(125, 236, 'phone, companion', 11.5, c5D.mid))
  p.push(db5DTxt(125, 254, '4 rows — 4NF violated', 11.5, c5D.red, 'middle', '700'))
  p.push(db5DLine(224, 196, 366, 126, c5D.teal, 2))
  p.push(`<polygon points="366,126 355,129 361,118" fill="${c5D.teal}"/>`)
  p.push(`<polygon points="374,122 363,125 369,114" fill="${c5D.teal}"/>`)
  p.push(db5DLine(224, 240, 366, 244, c5D.violet, 2))
  p.push(`<polygon points="374,244 363,247 363,240" fill="${c5D.violet}"/>`)
  p.push(`<polygon points="366,247 355,241 361,236" fill="${c5D.violet}"/>`)
  p.push(db5DTxt(300, 152, 'mid →→ phone', 12, c5D.teal, 'middle', '700'))
  p.push(db5DTxt(300, 268, 'mid →→ companion', 12, c5D.violet, 'middle', '700'))
  p.push(db5DRect(380, 84, 220, 72, c5D.white, c5D.teal, 2))
  p.push(db5DTxt(490, 106, 'the phone facts', 12, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(490, 128, '555-0101, 555-0102', 11.5, c5D.mid))
  p.push(db5DTxt(490, 146, '2 facts — mid →→ phone', 11, c5D.teal))
  p.push(db5DRect(380, 208, 220, 72, c5D.white, c5D.violet, 2))
  p.push(db5DTxt(490, 230, 'the companion facts', 12, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(490, 252, 'Ria, Tavish', 11.5, c5D.mid))
  p.push(db5DTxt(490, 270, '2 facts — mid →→ companion', 11, c5D.violet))
  p.push(db5DTxt(490, 194, 'INDEPENDENT — neither set derives the other', 11.5, c5D.slate, 'middle', '700'))
  p.push(db5DLine(600, 120, 642, 118, c5D.teal, 2))
  p.push(`<polygon points="648,118 638,122 638,113" fill="${c5D.teal}"/>`)
  p.push(db5DLine(600, 244, 642, 248, c5D.violet, 2))
  p.push(`<polygon points="648,248 638,252 638,243" fill="${c5D.violet}"/>`)
  p.push(db5DRect(650, 70, 180, 96, c5D.white, c5D.teal, 2))
  p.push(db5DTxt(740, 94, 'member_phone', 12, c5D.teal, 'middle', '700'))
  p.push(db5DTxt(740, 116, '(mid, phone)', 11.5, c5D.mid))
  p.push(db5DTxt(740, 136, 'm1 · 555-0101', 11, c5D.ink))
  p.push(db5DTxt(740, 154, 'm1 · 555-0102', 11, c5D.ink))
  p.push(db5DRect(650, 200, 180, 96, c5D.white, c5D.violet, 2))
  p.push(db5DTxt(740, 224, 'member_companion', 12, c5D.violet, 'middle', '700'))
  p.push(db5DTxt(740, 246, '(mid, name)', 11.5, c5D.mid))
  p.push(db5DTxt(740, 266, 'm1 · Ria', 11, c5D.ink))
  p.push(db5DTxt(740, 284, 'm1 · Tavish', 11, c5D.ink))
  p.push(db5DTxt(430, 346, 'the split: 2 + 2 = 4 rows, zero pairing claims — the mid-join rebuilds the sheet exactly', 12, c5D.slate, 'middle', '700'))
  p.push(db5DTxt(430, 370, 'and these ARE the shipped ch.4 tables — the arc closes', 12, c5D.teal, 'middle', '700'))
  return db5DSvg(860, 400, 'The 4NF move: member_sheet emits two independent multivalued dependencies, mid two-arrow phone and mid two-arrow companion, into the phone fact set and the companion fact set; the split stores member_phone with two rows and member_companion with two rows, recovering the shipped chapter 4 tables', p)
}

/* Fig 3 — the stopping-rule flowchart with the door-desk VIEW loop */
const db5DFig3 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(430, 24, 'THE STOPPING RULE, AS A FLOWCHART THE CLUB CAN RUN', 13, c5D.slate, 'middle', '700'))
  p.push(db5DRect(30, 60, 150, 60, c5D.panel, c5D.slate, 2))
  p.push(db5DTxt(105, 84, 'the relation', 12, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(105, 104, 'to climb', 11.5, c5D.mid))
  const q = (y: number, l1: string, l2: string): void => {
    p.push(db5DRect(220, y, 230, 56, c5D.white, c5D.slate, 2))
    p.push(db5DTxt(335, y + 24, l1, 12, c5D.ink, 'middle', '700'))
    p.push(db5DTxt(335, y + 44, l2, 11.5, c5D.mid))
  }
  q(48, 'independent MVDs', 'present?')
  q(136, 'BCNF clean', 'after the climb?')
  q(224, 'all six rules', 'preserved?')
  p.push(db5DLine(180, 90, 214, 90, c5D.slate, 2))
  p.push(`<polygon points="214,85 222,90 214,95" fill="${c5D.slate}"/>`)
  p.push(db5DLine(335, 104, 335, 132, c5D.slate, 2))
  p.push(`<polygon points="330,132 335,140 340,132" fill="${c5D.slate}"/>`)
  p.push(db5DTxt(343, 122, 'no', 11, c5D.slate, 'start', '700'))
  p.push(db5DLine(335, 192, 335, 220, c5D.slate, 2))
  p.push(`<polygon points="330,220 335,228 340,220" fill="${c5D.slate}"/>`)
  p.push(db5DTxt(343, 210, 'no', 11, c5D.slate, 'start', '700'))
  p.push(db5DLine(450, 76, 502, 76, c5D.violet, 2))
  p.push(`<polygon points="502,71 510,76 502,81" fill="${c5D.violet}"/>`)
  p.push(db5DTxt(474, 68, 'yes', 11, c5D.violet, 'middle', '700'))
  p.push(db5DLine(450, 164, 502, 164, c5D.amber, 2))
  p.push(`<polygon points="502,159 510,164 502,169" fill="${c5D.amber}"/>`)
  p.push(db5DTxt(474, 156, 'no', 11, c5D.amber, 'middle', '700'))
  p.push(db5DLine(450, 240, 475, 240, c5D.amber, 2))
  p.push(db5DLine(475, 240, 475, 180, c5D.amber, 2))
  p.push(db5DLine(475, 180, 502, 180, c5D.amber, 2))
  p.push(`<polygon points="502,175 510,180 502,185" fill="${c5D.amber}"/>`)
  p.push(db5DTxt(461, 232, 'no', 11, c5D.amber, 'start', '700'))
  p.push(db5DLine(450, 260, 502, 260, c5D.teal, 2))
  p.push(`<polygon points="502,255 510,260 502,265" fill="${c5D.teal}"/>`)
  p.push(db5DTxt(474, 276, 'yes', 11, c5D.teal, 'middle', '700'))
  p.push(db5DRect(510, 40, 220, 72, c5D.white, c5D.violet, 2))
  p.push(db5DTxt(620, 62, 'the 4NF check', 12.5, c5D.violet, 'middle', '700'))
  p.push(db5DTxt(620, 84, 'split at each MVD', 11.5, c5D.mid))
  p.push(db5DTxt(620, 102, 'Ana’s sheet lands here', 11, c5D.ink))
  p.push(db5DRect(510, 128, 220, 72, c5D.white, c5D.amber, 2))
  p.push(db5DTxt(620, 150, 'STOP AT 3NF', 12.5, c5D.amber, 'middle', '700'))
  p.push(db5DTxt(620, 172, 'keep the whole relation', 11.5, c5D.mid))
  p.push(db5DTxt(620, 190, 'the circle lands here — 1 of 2', 11, c5D.ink))
  p.push(db5DRect(510, 224, 220, 72, c5D.white, c5D.teal, 2))
  p.push(db5DTxt(620, 246, 'STOP AT BCNF', 12.5, c5D.teal, 'middle', '700'))
  p.push(db5DTxt(620, 268, 'all rules enforced', 11.5, c5D.mid))
  p.push(db5DTxt(620, 286, 'the ledger lands here — 6 of 6', 11, c5D.ink))
  /* the door-desk VIEW loop */
  p.push(db5DLine(620, 296, 620, 336, c5D.teal, 2))
  p.push(db5DLine(620, 336, 105, 336, c5D.teal, 2, '6 4'))
  p.push(db5DLine(105, 336, 105, 128, c5D.teal, 2, '6 4'))
  p.push(`<polygon points="100,130 105,120 110,130" fill="${c5D.teal}"/>`)
  p.push(db5DTxt(140, 330, 'the door-desk VIEW: denormalize on demand — the print artifact, never the system of record', 11.5, c5D.teal, 'start', '700'))
  return db5DSvg(860, 372, 'The stopping rule flowchart: independent MVDs present leads to the 4NF check; otherwise BCNF clean is tested, and all six rules preserved leads to stop at BCNF for the ledger while a dropped rule leads to stop at 3NF for the circle; a dashed teal loop carries the door-desk view arrow back to the normalized tables', p)
}

/* Fig 4 — the chapter arc: four stations, one machine */
const db5DFig4 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(430, 24, 'THE CHAPTER’S ARC: FOUR LESSONS, ONE MACHINE', 13, c5D.slate, 'middle', '700'))
  const stations: [number, string, string, string, string][] = [
    [40, '5.1 the census', '17 copies, 3 anomalies', 'the disease counted', c5D.amber],
    [250, '5.2 the language', '6 rules, closures, keys', '2 candidate keys found', c5D.blue],
    [460, '5.3 the ladder', 'test, split, certify', 'preservation 6 of 6', c5D.violet],
    [670, '5.4 the stop', 'MVDs, 4NF, the VIEW', 'the honest ending', c5D.teal],
  ]
  for (const [x, name, l1, l2, col] of stations) {
    p.push(db5DRect(x, 90, 180, 96, c5D.panel, col, 2.2))
    p.push(db5DTxt(x + 90, 116, name, 12.5, c5D.ink, 'middle', '700'))
    p.push(db5DTxt(x + 90, 140, l1, 11.5, c5D.mid))
    p.push(db5DTxt(x + 90, 160, l2, 11, col, 'middle', '700'))
  }
  for (const x of [222, 432, 642]) {
    p.push(db5DLine(x, 138, x + 24, 138, c5D.slate, 2))
    p.push(`<polygon points="${x + 24},133 ${x + 32},138 ${x + 24},143" fill="${c5D.slate}"/>`)
  }
  p.push(db5DRect(60, 220, 160, 44, c5D.white, c5D.slate, 2))
  p.push(db5DTxt(140, 240, 'the ledger', 12, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(140, 258, '13 attrs', 11.5, c5D.mid))
  p.push(db5DLine(222, 242, 272, 242, c5D.slate, 2))
  p.push(`<polygon points="272,237 280,242 272,247" fill="${c5D.slate}"/>`)
  const bcnf: [number, string, string, string][] = [
    [280, 'member2', '3 attrs', c5D.teal],
    [400, 'film3', '5 attrs', c5D.blue],
    [520, 'hallinfo', '3 attrs', c5D.violet],
    [640, 'fee2', '5 attrs', c5D.amber],
  ]
  for (const [x, name, attrs, col] of bcnf) {
    p.push(db5DRect(x, 220, 110, 44, c5D.white, col, 1.8))
    p.push(db5DTxt(x + 55, 240, name, 11.5, col, 'middle', '700'))
    p.push(db5DTxt(x + 55, 258, attrs, 11, c5D.mid))
  }
  p.push(db5DTxt(430, 286, '13 attrs land as 3 + 5 + 3 + 5 = 16 slots — the union rejoins to the original 13', 11.5, c5D.mid))
  const chips: [number, string, string, string][] = [
    [60, 'cells at S = 5', '65 vs 61', c5D.teal],
    [320, 'per new slip', '13 vs 5 = 2.6x', c5D.amber],
    [580, 'crossover', 'S = 4.5', c5D.violet],
  ]
  for (const [x, l1, l2, col] of chips) {
    p.push(db5DRect(x, 300, 220, 46, c5D.panel, c5D.slate, 1.6))
    p.push(db5DTxt(x + 110, 320, l1, 11.5, c5D.mid))
    p.push(db5DTxt(x + 110, 338, l2, 12, col, 'middle', '700'))
  }
  p.push(db5DTxt(430, 368, 'the design now DERIVED, not just declared — and the door desk keeps its one-page print', 12, c5D.slate, 'middle', '700'))
  return db5DSvg(860, 388, 'The chapter arc as four stations: 5.1 counts seventeen copies and three anomalies, 5.2 finds two candidate keys with six rules, 5.3 climbs to BCNF with six of six rules preserved, 5.4 handles MVDs and the honest stop; below, the thirteen-attribute ledger lands as member2 film3 hallinfo and fee2 totalling sixteen slots, with the scaling numbers 65 versus 61, 2.6x per slip and crossover S equals 4.5', p)
}

/* ================================================================== */
/* solution figures                                                    */
/* ================================================================== */

/* Sol Fig 1 — the 4NF split's storage bars */
const db5DSol1 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(380, 24, 'THE 4NF SPLIT’S STORAGE: SAME 4 ROWS, HALF THE CLAIMS', 13, c5D.slate, 'middle', '700'))
  p.push(db5DTxt(150, 72, 'the sheet — 4 rows', 12, c5D.ink, 'start', '700'))
  p.push(db5DRect(150, 84, 320, 34, c5D.teal, c5D.slate, 1.5))
  p.push(db5DTxt(462, 106, '8 fact cells', 12, c5D.white, 'end', '700'))
  p.push(db5DRect(150, 128, 160, 34, c5D.amber, c5D.slate, 1.5))
  p.push(db5DTxt(302, 150, '4 pairing claims', 12, c5D.white, 'end', '700'))
  p.push(db5DTxt(140, 106, 'fact cells', 11.5, c5D.mid, 'end'))
  p.push(db5DTxt(140, 150, 'pairing claims', 11.5, c5D.mid, 'end'))
  p.push(db5DTxt(500, 106, 'every fact written twice', 11.5, c5D.mid, 'start'))
  p.push(db5DTxt(500, 150, 'every pairing invented', 11.5, c5D.amber, 'start', '700'))
  p.push(db5DTxt(150, 212, 'the split — 2 + 2 = 4 rows', 12, c5D.ink, 'start', '700'))
  p.push(db5DRect(150, 224, 160, 34, c5D.teal, c5D.slate, 1.5))
  p.push(db5DTxt(302, 246, '4 fact cells', 12, c5D.white, 'end', '700'))
  p.push(db5DRect(150, 268, 160, 34, c5D.white, c5D.red, 2, '5 4'))
  p.push(db5DTxt(230, 290, '0 pairing claims', 12, c5D.red, 'middle', '700'))
  p.push(db5DTxt(140, 246, 'fact cells', 11.5, c5D.mid, 'end'))
  p.push(db5DTxt(140, 290, 'pairing claims', 11.5, c5D.mid, 'end'))
  p.push(db5DTxt(500, 246, 'each fact written once', 11.5, c5D.mid, 'start'))
  p.push(db5DTxt(500, 290, 'zero invented pairings', 11.5, c5D.teal, 'start', '700'))
  p.push(db5DTxt(380, 320, 'bar length = cells the design writes — same scale, same row count, half the stored claims', 11.5, c5D.slate))
  return db5DSvg(760, 340, 'The 4NF split storage as paired bars: the sheet writes 8 fact cells and 4 invented pairing claims while the split writes 4 fact cells and zero pairing claims, at the same 4 rows and the same bar scale', p)
}

/* Sol Fig 2 — the sponsor-sheet 5NF witness */
const db5DSol2 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(430, 24, 'THE 5NF WITNESS: THREE PROJECTIONS, NO PAIR SUFFICES', 13, c5D.slate, 'middle', '700'))
  p.push(db5DRect(30, 64, 258, 164, c5D.white, c5D.slate, 2))
  for (const x of [116, 202]) p.push(db5DLine(x, 64, x, 228, c5D.sep, 1.4))
  for (const y of [92, 126, 160, 194]) p.push(db5DLine(30, y, 288, y, c5D.sep, 1.4))
  p.push(db5DTxt(73, 82, 'member', 11.5, c5D.mid, 'middle', '700'))
  p.push(db5DTxt(159, 82, 'hall', 11.5, c5D.mid, 'middle', '700'))
  p.push(db5DTxt(245, 82, 'sponsor', 11.5, c5D.mid, 'middle', '700'))
  const triples = [['m1', 'Beta', 's1'], ['m2', 'Alpha', 's1'], ['m2', 'Beta', 's1'], ['m2', 'Beta', 's2']]
  for (const [i, t] of triples.entries()) {
    const y = 92 + i * 34
    p.push(db5DTxt(73, y + 17, t[0], 12, c5D.ink))
    p.push(db5DTxt(159, y + 17, t[1], 12, c5D.ink))
    p.push(db5DTxt(245, y + 17, t[2], 12, c5D.ink))
  }
  p.push(db5DTxt(159, 250, 'the 4 witnessed triples', 11.5, c5D.ink, 'middle', '700'))
  const chips: [number, string][] = [
    [340, 'member-hall'], [510, 'hall-sponsor'], [680, 'member-sponsor'],
  ]
  for (const [x, name] of chips) {
    p.push(db5DRect(x, 64, 150, 56, c5D.panel, c5D.slate, 1.8))
    p.push(db5DTxt(x + 75, 86, name, 11.5, c5D.ink, 'middle', '700'))
    p.push(db5DTxt(x + 75, 106, '3 pair facts', 11, c5D.teal))
  }
  const phantoms: [number, string][] = [
    [144, 'join member-hall with member-sponsor → 5 rows: phantom (m2, Alpha, s2)'],
    [182, 'join hall-sponsor with hall-member → 5 rows: phantom (m1, Beta, s2)'],
    [220, 'join member-sponsor with member-hall → 5 rows: phantom (m1, Alpha, s1)'],
  ]
  for (const [y, txt] of phantoms) {
    p.push(db5DRect(340, y, 490, 30, c5D.white, c5D.red, 1.6))
    p.push(db5DTxt(585, y + 20, txt, 11.5, c5D.red))
  }
  p.push(db5DRect(30, 268, 800, 56, c5D.panel, c5D.slate, 1.8))
  p.push(db5DTxt(430, 290, 'each pairwise join adds exactly ONE phantom — a triple the club never witnessed', 12, c5D.red, 'middle', '700'))
  p.push(db5DTxt(430, 312, 'only the THREE-way join restores exactly the 4 witnessed rows — that is the join dependency', 12, c5D.teal, 'middle', '700'))
  p.push(db5DTxt(430, 352, 'no FD holds and the only key is the full triple — 5NF: every legal split is the whole JD', 12, c5D.slate))
  return db5DSvg(860, 372, 'The 5NF sponsor witness: the four witnessed member hall sponsor triples beside three pair projections of three facts each; every pairwise join returns five rows with one phantom triple, and only the three-way join restores exactly the four witnessed rows', p)
}

/* Sol Fig 3 — the denormalization trade panel */
const db5DSol3 = (): string => {
  const p: string[] = []
  p.push(db5DTxt(430, 24, 'THE DOOR-DESK TRADE: WHAT DENORMALIZATION COSTS AND BUYS', 13, c5D.slate, 'middle', '700'))
  p.push(db5DRect(30, 64, 400, 200, c5D.white, c5D.red, 2))
  p.push(db5DTxt(230, 90, 'the ledger as system of record COSTS', 12.5, c5D.red, 'middle', '700'))
  p.push(db5DTxt(230, 118, '17 fact-copies re-stored', 11.5, c5D.ink))
  p.push(db5DTxt(230, 140, 'Cara’s move: 2 touches, 1 missed = a lie', 11.5, c5D.ink))
  p.push(db5DTxt(230, 162, 'inserts force 10-null ghost rows', 11.5, c5D.ink))
  p.push(db5DTxt(230, 184, 'deletes steal Nashik and Divya', 11.5, c5D.ink))
  p.push(db5DTxt(230, 206, 'the bill grows 8 cells per slip', 11.5, c5D.ink))
  p.push(db5DRect(450, 64, 380, 200, c5D.white, c5D.teal, 2))
  p.push(db5DTxt(640, 90, 'the ledger as door-desk VIEW BUYS', 12.5, c5D.teal, 'middle', '700'))
  p.push(db5DTxt(640, 118, 'zero join latency at the desk', 11.5, c5D.ink))
  p.push(db5DTxt(640, 140, 'one page the clerk can read', 11.5, c5D.ink))
  p.push(db5DTxt(640, 162, 'rebuilt fresh from member2,', 11.5, c5D.ink))
  p.push(db5DTxt(640, 184, 'film3, hallinfo, fee2 — zero drift', 11.5, c5D.ink))
  p.push(db5DTxt(640, 206, 'storage stays normalized', 11.5, c5D.ink))
  p.push(db5DRect(30, 288, 800, 60, c5D.panel, c5D.slate, 1.8))
  p.push(db5DTxt(430, 312, 'the rule: denormalize as a CACHE with a rebuild path — never as the system of record', 12.5, c5D.ink, 'middle', '700'))
  p.push(db5DTxt(430, 334, 'the print artifact is free; the stored lie is not', 11.5, c5D.mid))
  return db5DSvg(860, 368, 'The denormalization trade: as a system of record the wide ledger costs seventeen fact copies, missed-row lies, forced nulls, stolen deletes and eight cells per slip of growth; as a door-desk view it buys zero join latency and one readable page, rebuilt with zero drift from the four normalized tables', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonDb5D: Lesson = {
  id: 'db-when-to-stop-normalizing',
  number: '5.4',
  title: 'When to Stop Normalizing',
  concepts: [
    'multivalued dependency', 'fourth normal form', 'join dependency', 'fifth normal form',
    'denormalization', 'the stopping rule', 'the door-desk view',
  ],
  objectives: [
    'Define the multivalued dependency X →→ Y — then test it like a toy: swap the rows, by hand, on a real instance.',
    'Read the cartesian signature on Ana’s sheet — 4 rows, 8 fact cells, 4 unearned pairing claims, 2 + 2 = 4 true facts.',
    'Apply the 4NF law and make the split that hands back the shipped ch.4 tables, lossless.',
    'Name 5NF and 6NF honestly — the join dependency priced on the sponsor sketch, the per-attribute split named.',
    'State the stopping rule’s three branches and argue the door-desk VIEW as denormalization done right.',
  ],
  prerequisites: ['db-normal-form-ladder', 'db-identification-craft'],
  sources: ['cs-db-sks7e-ch7', 'cs-db-gate-s9', 'cs-db-ugcnet-u4'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 5.3 ended in triumph. The ledger climbed to BCNF — four tables, all six rules preserved — and the machine rebuilt ch.4’s hand-made design. Time to declare the job done? Not yet. Picture Ana’s entryway at home. Two phones hang by the door. Two guests are coming to tonight’s screening. Two lists about one person — and neither list picks the other: a phone does not choose a guest, and a guest does not change a phone. The club keeps facts like that, and the ladder never looked at them. Functional dependencies are not the only kind of rule a database carries. Ana holds TWO phones — the shipped member_phone table has always carried two rows for m1 — and the club also knows her companions, the guests she brings to screenings. Neither fact determines the other. Neither is a copy of anything. The ladder’s machinery, built entirely on FDs, has a blind spot exactly the width of that independence.',
    },
    {
      kind: 'para',
      text: 'This lesson is the honest ending, in three movements. First, the **multivalued dependency** — a rule about whole SETS of facts, the constraint class FDs cannot see — priced on Ana’s own records. Fold two independent fact sets onto one sheet and the sheet manufactures rows nobody stated. Second, the rungs above BCNF, named and honestly bounded. **4NF** — the same superkey test, lifted to sets — cures Ana’s sheet by recovering the shipped design. 5NF and 6NF get their names, their definitions, and one small computed sketch, because the exam prices the name and the definition, not a case analysis. Third, the **stopping rule**: when to climb, when to halt at 3NF, and the reversal that closes the chapter’s oldest complaint. The door desk gets its one-page sheet BACK — as a **view** rebuilt on demand, never the **system of record**.',
    },
    { kind: 'heading', text: 'The Ladder’s Blind Spot' },
    {
      kind: 'para',
      text: 'A functional dependency says: fix X, and there is at most ONE value of Y. The multivalued dependency says: fix X, and there is a whole SET of Y values — and that set appears in full paired with every value of the rest of the row. Back home: every phone on Ana’s card goes with every guest. That is a set rule, not a one-value rule. Formally, X →→ Y holds in a relation R(X, Y, Z) when for any two tuples t1 and t2 that agree on X, the swapped tuples — t1’s Y paired with t2’s Z, and t2’s Y paired with t1’s Z — are also in R. The swap procedure is the MVD’s test, exactly as the closure algorithm was the FD’s. Nothing metaphysical — just an operation on rows. The club can run it by hand; the engine can run it by machine.',
    },
    {
      kind: 'para',
      text: 'The club’s shipped records supply the case. member_phone carries two rows for m1: the landline 555-0101 and the mobile 555-0102. The E-R drawing in ch.4 marked that multivalued fact with a double oval. The companion table carries the guests Ana brings — Ria and Tavish — another set-valued fact about the same mid. Each of these is a fact SET hanging off mid. And neither says anything about the other. The phones do not sort Ana’s companions. The companions do not change her phone numbers. FDs capture at-most-one; MVDs capture independent-many. The ladder of 5.3 tests only FD-shaped constraints, so it sails past them. The blind spot costs real rows — the next section shows it on the sheet the office actually prints.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Multivalued dependency (MVD)',
      text: 'X →→ Y holds in R iff for every pair of tuples agreeing on X, the Y-values of one pair with the Z-values of the other — both swap results, where Z is everything else — remain in R. In five-year-old words: fix X, and Y is a whole SET that rides with EVERY value of the rest of the row — Ana’s two phones ride with both guests. Trivial cases: Y a subset of X, or Y plus X the whole header. Every FD is an MVD (an at-most-one set), but MVDs reach facts FDs cannot express.',
    },
    {
      kind: 'example',
      title: 'Run the swap test on Ana’s shipped facts',
      steps: [
        'Sol. Split: name the two tuples, swap, check membership.',
        'Take t1 = (m1, Ana, 555-0101, Ria) and t2 = (m1, Ana, 555-0102, Tavish) — two rows agreeing on mid.',
        'Now, swap the phone sets: (m1, Ana, 555-0102, Ria) and (m1, Ana, 555-0101, Tavish) — if mid →→ phone holds, both must be in the relation.',
        'So, on Ana’s own sheet both swapped rows ARE present. Her phone set pairs in full with every companion.',
        'Hence mid →→ phone holds — and the same walk proves mid →→ companion. The engine’s swap checker passes both, row by row.',
      ],
      answer: 'both swaps land back in the sheet — mid →→ phone and mid →→ companion hold, tested like a closure, not asserted',
    },
    { kind: 'heading', text: 'Ana’s Sheet: The Cartesian Signature' },
    {
      kind: 'para',
      text: 'Watch the disease form. The office loves the door desk’s one-page idea, so it folds BOTH set-valued facts onto one sheet: member_sheet(mid, mname, phone, companion). One row per phone-companion combination — and a combination is FORCED whenever a relation holds two independent sets about the same key. Ana has 2 phones and 2 companions, so the sheet must carry 2 × 2 = 4 rows. Each phone co-occurs with each companion. The instance is small and completely pinned: the landline with Ria, the landline with Tavish, the mobile with Ria, the mobile with Tavish.',
    },
    {
      kind: 'table',
      caption: 'Ana’s sheet, verbatim: 2 phones × 2 companions = 4 rows — the cartesian signature of two independent fact sets.',
      head: ['mid', 'mname', 'phone', 'companion'],
      rows: [
        ['m1', 'Ana', '555-0101', 'Ria'],
        ['m1', 'Ana', '555-0101', 'Tavish'],
        ['m1', 'Ana', '555-0102', 'Ria'],
        ['m1', 'Ana', '555-0102', 'Tavish'],
      ],
    },
    { kind: 'figure', caption: 'Ana’s sheet as a grid: mid and mname repeat down every row. Teal marks the four first-stored true facts (2 phones, 2 companions). An amber diamond on each row marks the unearned pairing claim between phone and companion.', svg: db5DFig1() },
    {
      kind: 'para',
      text: 'Now count what the sheet stores against what the club knows — the census habit of 5.1, run at miniature scale. The club’s TRUE facts: 2 phone facts (m1 has 555-0101; m1 has 555-0102) plus 2 companion facts (m1 brings Ria; m1 brings Tavish) — 2 + 2 = 4 facts in total. The sheet writes 4 rows × 2 fact cells (phone and companion per row) = 8 fact cells. And every one of the 4 rows asserts a PAIRING: this phone goes with this companion. Four pairing claims, and not one is earned. Nothing in the club’s records says which phone belongs with which companion, because NO such fact exists. The sheet does not merely repeat facts; it manufactures a relationship. That is the cartesian signature: two independent sets, folded into one relation, multiplying into k × m rows that quietly pair every left value with every right value.',
    },
    {
      kind: 'derivation',
      title: 'The growth law: rows multiply where facts merely add',
      statement: 'Two independent fact sets of sizes k and m about one key: the folded sheet stores k × m rows; the truth needs only k + m facts. Walk the sizes.',
      steps: [
        { label: 'Ana’s case (k = 2, m = 2)', explanation: 'the sheet carries 4 rows for 4 true facts — ratio 1.0, no damage YET. The pairing claims exist but happen not to outnumber the facts.' },
        { label: 'Ana gains a phone (k = 3, m = 2)', explanation: 'the sheet jumps to 6 rows for 5 facts — one spare row, two spare claims. The phone itself is ONE fact; the sheet pays TWO more rows for it.' },
        { label: 'Both sets grow (k = 3, m = 3)', explanation: '9 rows for 6 facts — the sheet now stores half again the truth. Every new phone multiplies across every companion.' },
        { label: 'The general shape (k = 4, m = 4)', explanation: '16 rows for 8 facts — ratio 2.0 and climbing: the folded sheet’s cost is the PRODUCT of the set sizes while the truth is their SUM.' },
        { label: 'Read the law', explanation: 'rows = k × m vs facts = k + m: the gap widens without bound as the sets grow, and every extra row carries a pairing claim nobody earned. The 1NF sheet was legal; it was never honest.' },
      ],
      result: 'rows $k \\times m$ vs facts $k + m$: 4/4, 6/5, 9/6, 16/8 — the product outruns the sum forever',
    },
    {
      kind: 'para',
      text: 'Notice what the sheet does NOT do, because the fairness matters: it does not lie about any single fact. Both phone values are present. Both companion values are present. Ana’s name is spelled correctly on every row. The corruption is subtler — the sheet asserts COMBINATIONS the club never witnessed, and it cannot even say which combinations it means. Ask “which phone does Ana use when Tavish comes?” and the sheet offers both, with no way to choose. Redundancy that manufactures structure is worse than redundancy that copies it. The MVD is exactly the constraint that names this shape.',
    },
    { kind: 'heading', text: '4NF and the Split That Recovers ch.4' },
    {
      kind: 'para',
      text: 'The **fourth normal form** is the MVD echo of BCNF — the same one-clause shape, with sharper teeth. A relation is in 4NF when every NON-TRIVIAL multivalued dependency has a superkey for its LHS. (Trivial MVDs are exempt, as always — the right side sits inside the left, or the two cover the whole header.) The ladder’s BCNF test asked every FD for a superkey LHS. 4NF asks the same of every MVD. And since every FD IS an MVD, 4NF implies BCNF — the rung sits one step above, testing the constraint class BCNF could not see.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Fourth normal form (4NF)',
      text: 'A relation is in 4NF iff for every non-trivial MVD X →→ Y that holds in it, X is a superkey of the relation. In five-year-old words: if a table carries set facts, the thing you fix must boss the whole row — otherwise the sets multiply and the table starts guessing. 4NF = BCNF lifted from functional to multivalued dependencies: where BCNF kills transitive FD chains, 4NF kills independent fact sets folded into cartesian products.',
    },
    {
      kind: 'para',
      text: 'Run the census on Ana’s sheet. The MVDs: mid →→ phone and mid →→ companion both hold — the swap test passed them in section 1. And they are INDEPENDENT; neither implies the other. Two worlds can share every companion fact and differ on the phones — the engine constructs such worlds. And two can share every phone fact and differ on the companions. Independence is what makes the MVD non-trivial and the damage real. The 4NF test: mid is the only candidate for the LHS, and mid+ = {mid, mname} — two attributes of the sheet’s four. So mid is NOT a superkey. Both non-trivial MVDs violate 4NF: the sheet fails the rung it never knew existed.',
    },
    {
      kind: 'para',
      text: 'The cure is the move the whole chapter has taught: split each independent fact set into its own table, keeping the key. member_phone(mid, phone) takes the phone facts — 2 rows. member_companion(mid, name) takes the companion facts — 2 rows. The split stores 2 + 2 = 4 rows for the club’s 4 true facts, with ZERO co-occurrence claims. No table anywhere asserts which phone pairs with which companion, because no such fact exists. And the split is lossless. Join member_phone with member_companion on mid and the cartesian re-forms: exactly the 4-row sheet returns, every original row present, nothing lost. Losslessness here is not a virtue of the split; it is a property of the disease. The MVD is precisely the licence to decompose, the same way an FD licensed 5.3’s splits.',
    },
    {
      kind: 'para',
      text: 'And the arc closes with a click you can hear. member_phone with its two rows for m1 IS the shipped ch.4 table — the one 4.2 promised when it reduced the multivalued phone oval to its own relation. member_companion keyed (mid, name) IS the shipped companion table, the weak entity COMPANION’s reduction. The machine did not invent a new design for Ana. It RE-DERIVED the one the hand craft had already built — this time from the constraint class the hand craft could only see as a double oval. 4NF is not an exotic peak. For this club, it is home.',
    },
    { kind: 'figure', caption: 'The 4NF move: two independent MVD arrows leave member_sheet. The phone facts and the companion facts land in their own tables. The split — 2 + 2 = 4 rows, zero pairing claims — recovers the shipped ch.4 tables exactly.', svg: db5DFig2() },
    {
      kind: 'example',
      title: 'Perform the split and check it three ways',
      steps: [
        'Sol. Split: separate the sets, then certify rows, claims and losslessness.',
        'Take the split: member_phone(mid, phone) — m1 with 555-0101, m1 with 555-0102; member_companion(mid, name) — m1 with Ria, m1 with Tavish.',
        'Now, the storage: 2 + 2 = 4 rows for 4 true facts, and zero pairing claims anywhere.',
        'So, the lossless test: the mid-join of the two tables returns exactly the 4-row sheet — every original row, nothing extra.',
        'Hence the 4NF verdict: each split table carries one fact set, no non-trivial MVD remains, and the design is BCNF-clean AND 4NF-clean — the shipped ch.4 tables, derived.',
      ],
      answer: 'the split: 4 rows, 0 claims, lossless on the mid-join — 4NF clean, and the shipped ch.4 design recovered',
    },
    {
      kind: 'para',
      text: 'The growth law prices why the rung matters, not just that it exists. Ana at 2 × 2 is the benign case: 4 rows, 4 facts, ratio 1.0. Give her a third phone and the sheet pays 6 rows for 5 facts. Grow both sets to three and the sheet carries 9 rows for 6 facts. At four each it is 16 rows for 8 — the product outrunning the sum, forever. Every extra row is a fresh pairing claim the club never made and must never trust. If you remember one line from this section, remember the ratio’s direction: folding independent sets does not add cost. It MULTIPLIES it.',
    },
    { kind: 'heading', text: '5NF Named, Not Labored' },
    {
      kind: 'para',
      text: 'One constraint class sits above the MVD, and this lesson treats it the honest way: named, defined, sketched — not labored. A **join dependency** generalizes the MVD to three or more projections at once: a relation R satisfies the JD when R is EXACTLY the join of its projections — no more, no less. The MVD was the two-projection case. **5NF** — also called project-join normal form, PJNF — demands that every JD holding in a relation follows from its candidate keys. The sponsor sketch — reproduced as the Sol. figure of this section’s exercise — is the smallest honest witness: a relation that splits losslessly into THREE projections but into NO pair.',
    },
    {
      kind: 'para',
      text: 'The club’s sketch: a sponsorship sheet records which member volunteers at which hall under which sponsor’s banner. The club’s business rule is genuinely three-party — like a sleepover that needs three yeses: you say yes, your friend says yes, the grown-up driving says yes. Miss one yes and nobody goes. A sponsorship (member, hall, sponsor) is legitimate iff ALL THREE pair facts hold: the member volunteers at that hall, the hall carries that sponsor’s banner, AND that sponsor deals with that member. The club knows 9 pair facts: 3 member-hall pairs (m1-Beta, m2-Alpha, m2-Beta), 3 hall-sponsor pairs (Beta-s1, Alpha-s1, Beta-s2), 3 member-sponsor pairs (m1-s1, m2-s1, m2-s2). Applying the rule, exactly 4 triples are witnessed: (m1, Beta, s1), (m2, Alpha, s1), (m2, Beta, s1), (m2, Beta, s2).',
    },
    {
      kind: 'table',
      caption: 'The sponsor sheet’s witnessed triples: 9 pair facts combine through the three-party rule into exactly 4 legitimate rows.',
      head: ['member', 'hall', 'sponsor'],
      rows: [
        ['m1', 'Beta', 's1'],
        ['m2', 'Alpha', 's1'],
        ['m2', 'Beta', 's1'],
        ['m2', 'Beta', 's2'],
      ],
    },
    {
      kind: 'para',
      text: 'Now run the projections — the engine’s computation, worth reading twice. Each projection holds 3 pair facts (3 + 3 + 3 = 9, the club’s whole knowledge, nothing lost). Join any TWO of them and the result is 5 triples: the 4 witnessed rows PLUS one phantom. Join member-hall with member-sponsor and the phantom is (m2, Alpha, s2) — a row whose pair facts all exist (m2 volunteers at Alpha; m2 deals with s2) but whose three-way fact the club never witnessed, because Alpha does not carry s2’s banner. A phantom is a ghost row: every piece looks real, but the whole never happened. The other two pairwise joins each add their own phantom: (m1, Beta, s2) through the hall join, (m1, Alpha, s1) through the sponsor join. Only the THREE-way join — all three projections at once — restores exactly the 4 witnessed rows. The Sol. figure of this section’s exercise draws the whole failure mode: the witness grid, the three projections, and the three phantoms, computed.',
    },
    {
      kind: 'para',
      text: 'The sketch also proves the witness is genuine. No non-trivial FD holds on the 4 triples — all six single-attribute determinations fail: members appear with two halls, halls with two members, and so on. And the only candidate key is the full triple, because every attribute pair collides across rows. So the JD is not an FD in disguise, and no pair of projections can be the storage: the relation genuinely needs all three. THAT is what 5NF formalizes. When a JD follows from the keys, the key-projections suffice. Here the JD follows from the three-party RULE, not from any key, so the honest storage is the three projections plus the rule that recombines them.',
    },
    {
      kind: 'para',
      text: 'The honest note the exam needs: GATE prices 5NF by NAME and DEFINITION — “a relation is in 5NF when every join dependency is implied by its candidate keys” — and the case analysis beyond that is graduate-course material, not question-bank material. **6NF** gets the same treatment, one line further up: it is the per-attribute split — each table carries ONE non-key attribute beside its key — the atomic decomposition at which nothing further can be split. Home picture: a room tidied SO hard that every sock lives in its own tiny labeled box. You can’t find anything without opening ten boxes. Split past what the data needs, and storage turns tidy and useless at once. 6NF exists for temporal systems that version every attribute’s history independently, and the club meets it nowhere. Name both correctly, define both in one clause, sketch the 5NF witness if asked for depth — and stop. The ladder above BCNF is real, but the exam’s weight lives on the rungs below.',
    },
    { kind: 'heading', text: 'The Stopping Rule, Stated Honestly' },
    {
      kind: 'para',
      text: 'Every rung so far came with a test; the last lesson of the chapter comes with a JUDGEMENT. Remember porridge. Too hot: the wide sheet, drowning in its own copies. Too cold: the maximal split, every fact alone in its own cold little table. Just right: stop at the rung the data actually needs. The **stopping rule** has three branches, and the engine runs all three as plain boolean logic. Branch one: independent MVDs present? Then the 4NF check is mandatory, whatever else holds — Ana’s sheet lands here, and the split recovers ch.4. Branch two: BCNF clean AND every FD preserved? Then stop at BCNF — the ledger lands here: 6 of 6 rules enforced, nothing more to buy. Branch three: otherwise — BCNF reachable only by dropping an enforceable FD — stop at 3NF, keep the whole relation, and pay the redundancy. The circle lands here, preservation 1 of 2, and 5.3 already priced that trade.',
    },
    {
      kind: 'para',
      text: 'The branches are worth restating as the club would say them at a design review. “Does the relation carry independent set facts?” — check 4NF first; BCNF underneath is necessary but not sufficient. “Does the BCNF split keep every rule in one table?” — if yes, the climb is over; splitting further buys nothing and costs joins. “If the split drops a rule, can the club afford the enforcement gap?” — if no, 3NF is the honest stop. The tolerated redundancy is the PRICE of the rules, not a failure of the design. Note what the rule refuses: climbing for its own sake. Each rung above the one the data needs costs joins on every read and buys nothing the constraints demand.',
    },
    {
      kind: 'para',
      text: 'And now the reversal the whole chapter owes the door desk. Lesson 5.1 opened with the office printing one wide sheet; lessons 5.2 and 5.3 dismantled it as storage. The sheet’s comeback is this: the door-desk ledger EXISTS — as a VIEW. A view is a named query, not a stored table. The club declares the 4-way join of member2, film3, hallinfo and fee2 — fees joined to members on mid, to films on ftitle, to halls on hall. Every time the desk opens the page, the engine rebuilds the thirteen columns fresh. The engine ran the rebuild against the pinned instance: all 5 rows × 13 columns return with ZERO drift against the ledger of 5.1 — every cell identical, cell by cell. The wide sheet was never wrong about CONTENT. It was wrong about PERMANENCE.',
    },
    {
      kind: 'para',
      text: 'The **denormalization** census prices both sides of the reversal — deliberately re-folding facts for read speed — using nothing the chapter has not already computed. What the stored sheet would cost: 17 fact-copies, Cara’s two-touch update with its missed-row lie, 10-null ghost rows on insert, Nashik and Divya stolen by one delete, 8 extra cells per slip forever. What the VIEW buys instead: zero join latency at the desk (the page is assembled on open), one page the clerk can actually read, and a system of record — the BCNF tables — that never disagrees with itself. The rule that separates engineering from superstition: denormalize as a CACHE with a rebuild path, never as the system of record. If the desk needs the page instantly and the join is too slow at scale, MATERIALIZE the view — store the join result, refresh it from the tables — and the rebuild path remains the source of truth. The stored copy then owns speed; the normalized tables still own truth.',
    },
    { kind: 'figure', caption: 'The stopping rule as a flowchart: independent MVDs force the 4NF check. A clean BCNF with all rules preserved stops the climb. A dropped rule stops it at 3NF. The dashed teal loop is the door-desk VIEW, denormalized on demand, looping back to the normalized tables that remain the system of record.', svg: db5DFig3() },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The cache rule, and the one honest exception',
      text: 'A denormalized copy without a rebuild path is a second system of record. It will drift, and the drift is the missed-row lie of 5.1 wearing a new badge. Declare the BCNF tables canonical. Build the wide page as a VIEW. Materialize it only under measured read pressure — with the refresh defined, never hand-edited. The exception that proves the rule: nobody denormalizes to store NEW facts. Denormalization can only re-serve facts the normalized design already owns.',
    },
    {
      kind: 'example',
      title: 'Run the stopping rule on all three of the chapter’s relations',
      steps: [
        'Sol. Split: three relations, three verdicts, one rule.',
        'Take the ledger: no independent MVDs, BCNF clean, all 6 FDs preserved — branch two: STOP AT BCNF.',
        'Now, the circle: no MVDs, BCNF reachable only by dropping (mid, genre) → cid — branch three: STOP AT 3NF and keep the whole relation.',
        'So, Ana’s sheet: independent MVDs present — branch one: the 4NF CHECK, which splits it into the shipped tables.',
        'Hence the rule is a judgement procedure, not a race: the verdict depends on the CONSTRAINTS the relation carries, not on how far the ladder reaches.',
      ],
      answer: 'ledger → BCNF; circle → 3NF; Ana’s sheet → the 4NF check — three relations, three honest stops',
    },
    {
      kind: 'para',
      text: 'One thread from 5.2 deserves its final knot: the seasonal rule. The FD set was always an ARGUMENT, and arguments move. Drop the seasonal law (F6: ftitle → hall, hour) and let each slip carry its own screening. The engine re-ran the whole census under that probe: ftitle+ collapses to 3 attributes, slip+ reaches all 13 (the slip now bridges the screening), the two candidate keys HOLD ({slip} and {mid, ftitle} — the fee is still the fee), and the partial census drops to 2. The redesign that follows is different — hall and hour migrate to the fee’s side — and the club’s design MOVES WITH the assumption, mechanically. That is the deepest sense in which the FD set is a living argument: change the business rule, re-run the ladder, and the schema re-derives itself.',
    },
    { kind: 'heading', text: 'The Chapter’s Arc, Closed' },
    {
      kind: 'para',
      text: 'Read the chapter as one machine and the parts finally click together. 5.1 counted the disease — 17 fact-copies, three anomalies, 65 cells doing 61 cells’ work with a 2.6× tax on every new slip. 5.2 built the language — six business rules, the closure algorithm, the key lattice that found exactly two candidate keys. 5.3 climbed the ladder — 2NF’s three-way split, 3NF’s hall sweep, BCNF’s clean audit, preservation 6 of 6. And 5.4 tested the constraint classes the ladder missed, ran the honest stop, and gave the door desk its sheet back as a VIEW. At every step the numbers came from computations you can re-run, and the destination — member2, film3, hallinfo, fee2, member_phone, member_companion — is not a taste judgement but a derivation.',
    },
    { kind: 'figure', caption: 'The chapter’s arc as four stations — census, language, ladder, stop — with the ledger’s 13 attributes landing as member2(3) + film3(5) + hallinfo(3) + fee2(5) = 16 slots. The scaling numbers stamped: 65 vs 61 at S = 5, 2.6× per new slip, crossover S = 4.5.', svg: db5DFig4() },
    {
      kind: 'table',
      caption: 'The five forms at a glance — the law in one clause, and the club’s computed verdict at each.',
      head: ['Form', 'The law (one clause)', 'The club’s verdict'],
      rows: [
        ['1NF', 'every cell atomic — one value, one type', 'PASS: 65 atomic cells'],
        ['2NF', 'no partial dependency on a composite key', 'FAIL → member2 + film2 + fee2'],
        ['3NF', 'superkey, or prime RHS, or key-subset LHS', 'FAIL on film2 → film3 + hallinfo'],
        ['BCNF', 'every FD’s LHS a superkey of its table', 'PASS: 4 tables, 6 of 6 preserved'],
        ['4NF', 'every non-trivial MVD’s LHS a superkey', 'Ana’s sheet FAIL → the shipped split'],
        ['5NF / 6NF', 'every JD implied by the keys / the per-attribute split', 'named + sketched — the honest boundary'],
      ],
    },
    {
      kind: 'para',
      text: 'The exam corner, and it is the widest in the book: GATE’s CSE syllabus section 9 prices “Integrity constraints, normal forms” and UGC-NET’s Computer Science unit 4 prices “Normalization: functional dependencies, normal forms”. By this point the club has met every shape those papers ask: closure walks, key lattices, lossless-join certificates, the 3NF-vs-BCNF trade, MVD definitions and 4NF splits, with 5NF/6NF named. The question forms repeat: compute the highest normal form of a given relation; decide whether a decomposition is lossless; state the MVD and test it; choose the stop. Every one is a chapter exercise in new clothing.',
    },
    {
      kind: 'para',
      text: 'The club closes the chapter the way it opened it — at the door desk, queue forming, one page needed. The difference is that the page is now a VIEW over four honest tables, the phones live in member_phone, the companions in member_companion, and every anomaly the census once priced has a mechanical cure with a computed certificate. Normalization, the club learned, was never about tidy tables; it was about knowing exactly which facts exist, which constraints bind them, and when to stop paying for structure the data does not need. That knowledge is the chapter’s real cargo, and the reader now carries all of it.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Multivalued dependency', def: 'X →→ Y: fixing X, the Y-values pair with EVERY value of the rest of the row — independent sets, tested by the swap procedure. Ana’s mid →→ phone and mid →→ companion are the club’s examples.' },
        { term: 'Fourth normal form', def: 'every non-trivial MVD’s LHS is a superkey — BCNF lifted to MVDs. Ana’s sheet violates it (mid+ = 2 of 4 attrs), and the split into member_phone + member_companion cures it.' },
        { term: 'Join dependency', def: 'a relation equals EXACTLY the join of its projections — the general constraint class. The sponsor sheet needs all three pairwise projections rejoined, and no pair suffices.' },
        { term: 'Fifth normal form', def: 'every join dependency is implied by the candidate keys (PJNF) — named and defined here, priced on the sponsor sketch: 9 pair facts, 4 witnessed triples, one phantom per pairwise join.' },
        { term: 'Denormalization', def: 'deliberately re-folding facts for read speed — the door-desk ledger as a VIEW. The price is 5.1’s census (17 copies, the anomalies), which is why it is done on demand, not in storage.' },
        { term: 'System of record', def: 'the one storage the club treats as true — the BCNF tables. Any denormalized copy that disagrees with it is a bug, not a fact.' },
        { term: 'Materialized view', def: 'a view whose join result is physically stored and refreshed from the source tables — the honest way to keep the door-desk page fast while the normalized design keeps the truth.' },
        { term: 'The stopping rule', def: 'independent MVDs → the 4NF check; BCNF clean with every rule preserved → stop at BCNF; otherwise → stop at 3NF — then denormalize only as a cache with a rebuild path.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The MVD swap test',
      latex: 'X \\rightarrow\\rightarrow Y \\iff \\text{every swap of } Y \\text{-values between rows agreeing on } X \\text{ stays in } R',
      note: 'the MVD’s closure-algorithm: an operation on rows, run by hand or by engine. Ana’s sheet passes both of its MVDs',
    },
    {
      kind: 'formula',
      name: 'The growth law of folded sets',
      latex: 'k \\times m \\text{ rows} \\;\\text{vs}\\; k + m \\text{ facts}',
      note: '4/4, 6/5, 9/6, 16/8 — the product outruns the sum forever; the cartesian signature priced',
    },
    {
      kind: 'formula',
      name: 'The stopping rule',
      latex: '\\text{independent MVDs} \\Rightarrow \\text{4NF check}; \\quad \\text{BCNF} + \\text{preserved} \\Rightarrow \\text{stop}; \\quad \\text{else} \\Rightarrow \\text{stop at 3NF}',
      note: 'three branches as boolean logic — the ledger, the circle and Ana’s sheet each land on a different one',
    },
    {
      kind: 'quiz',
      title: 'Self-check 5.4',
      items: [
        {
          q: 'On Ana’s sheet, what does the multivalued dependency mid →→ phone actually assert?',
          options: [
            'that each phone value determines exactly one companion',
            'that mid functionally determines a single phone',
            'that the phones are stored in landline-then-mobile order',
            'that Ana’s phone SET appears in full with every companion value — each phone co-occurs with each companion',
            'that the sheet must always carry exactly two phone rows',
          ],
          answer: 3,
          explain: 'the MVD quantifies over SETS: fixing mid, the phone values pair with every companion value — no functional tie, no order. Option 1 is the FD reading the sheet refutes: two phones for one mid. Options 0 and 2 invent structure the club never declared. Option 4 pins a count the law never states — the MVD would hold at three phones too.',
        },
        {
          q: 'State the fourth normal form’s law.',
          options: [
            'every MVD’s right side must be a single attribute',
            'every MVD must also hold as an FD',
            'every non-trivial MVD’s LHS must be a superkey of its relation',
            'multivalued facts are forbidden once a relation reaches BCNF',
            '4NF requires 5NF to hold first',
          ],
          answer: 2,
          explain: '4NF is BCNF lifted to multivalued dependencies — the same one-clause shape (LHS a superkey) applied to the MVD class, non-trivial cases only. Option 1 is backwards: MVDs generalize FDs, not the reverse. Option 0 invents a width limit. Option 3 denies the phenomenon Ana’s sheet exhibits. Option 4 reverses the ladder’s order.',
        },
        {
          q: 'Why does the 4NF split count as the chapter’s arc closing?',
          options: [
            'member_phone(mid, phone) with two rows for m1 and companion keyed (mid, name) ARE the shipped ch.4 tables — the machine lands exactly where the hand design stood',
            'because the split deletes Ana’s companion facts as redundant',
            'because 4NF tables cannot be joined back together',
            'because ch.4 never stored phones or companions at all',
            'because the split stores fewer rows than there are facts',
          ],
          answer: 0,
          explain: 'the split stores 2 phone rows and 2 companion rows — 4 rows for the club’s 4 true facts, zero pairing claims — and those are precisely the shipped member_phone and companion tables of ch.4, with the weak entity’s (mid, name) key. Options 1-3 misstate the arithmetic and the history. Option 4 confuses rows with facts — the counts match exactly.',
        },
        {
          q: 'The sponsor sheet: why does NO pairwise split suffice?',
          options: [
            'because each projection holds too few pair facts to be useful',
            'because the pairwise joins lose witnessed rows',
            'because sponsors refuse two-party contracts',
            'because a hidden functional dependency needs the full triple',
            'because each pairwise join returns 5 rows — one phantom triple the club never witnessed — and only the three-way join restores exactly the 4 witnessed rows',
          ],
          answer: 4,
          explain: 'the three projections hold 9 pair facts; any two joined give 5 triples with exactly one phantom — (m2, Alpha, s2), (m1, Beta, s2) or (m1, Alpha, s1) — while the three-way join returns exactly the 4 witnessed rows. Option 1 inverts the failure mode: rows are ADDED, never lost. Option 3 is refuted by the engine — no nontrivial FD holds on the witness; the join dependency itself is the whole content.',
        },
        {
          q: 'What is the honest stop for the ledger — and what happens to the door desk’s sheet?',
          options: [
            'keep climbing to 5NF, since extra joins are cheap',
            'stop at 3NF, because BCNF would drop an enforceable rule',
            'keep the wide sheet as the system of record, guarded by triggers',
            'check 4NF first, since Ana’s phones might hide an MVD',
            'no independent MVDs, BCNF clean, all six rules preserved — stop at BCNF, and the door desk’s sheet returns as a VIEW rebuilt on demand',
          ],
          answer: 4,
          explain: 'the ledger’s census gives branch two: no independent MVDs, BCNF clean, 6 of 6 FDs preserved — the climb is over, and further rungs buy nothing the constraints demand. The wide sheet survives as the print artifact: a VIEW rebuilt from member2, film3, hallinfo and fee2 with zero drift, denormalized on demand and never the system of record. Options 1-3 misapply the other branches. Option 0 confuses cheap joins with a reason to split.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises 5.4 — graded from first reading to design judgement',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Define the multivalued dependency and give the club’s own example.',
              solution: [
                'Sol. Split: state the definition, then price it on the club.',
                'Take the definition: X →→ Y holds iff, for any two rows agreeing on X, the swapped Y-values pair with the other row’s remaining values and BOTH swaps stay in the relation.',
                'Now, the club’s case: mid →→ phone — Ana’s phone set (555-0101, 555-0102) pairs in full with every companion value.',
                'So, mid →→ companion holds the same way: the two fact sets are independent-many about one key.',
                'Hence an MVD is the constraint of independent sets — exactly what FDs (at-most-one) cannot express.',
              ],
              answer: 'X →→ Y: the Y-set pairs with every remaining value — Ana’s phones and companions are the club’s two examples',
            },
            {
              q: 'Count Ana’s sheet: rows, fact cells, pairing claims, true facts.',
              solution: [
                'Sol. Split: 2 phones × 2 companions, then the census.',
                'Take the shape: 2 × 2 = 4 rows — each phone co-occurs with each companion.',
                'Now, the cells: 4 rows × 2 fact columns = 8 fact cells (phone and companion per row).',
                'So, the claims: each of the 4 rows asserts a phone-companion pairing — 4 claims, none earned.',
                'Hence the truth: 2 phone facts + 2 companion facts = 4 — the sheet carries the same 4 facts twice over and invents the pairings.',
              ],
              answer: '4 rows, 8 fact cells, 4 unearned pairing claims, 2 + 2 = 4 true facts',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Walk the swap test by hand on Ana’s sheet and state what it proves.',
              solution: [
                'Sol. Split: pick two rows, swap, check both results.',
                'Take t1 = (m1, Ana, 555-0101, Ria) and t2 = (m1, Ana, 555-0102, Tavish) — agreeing on mid.',
                'Now, swap the phone values across the rows: (m1, Ana, 555-0102, Ria) and (m1, Ana, 555-0101, Tavish).',
                'So, both swapped rows are present on the sheet — the swap test passes for mid →→ phone.',
                'Hence the MVD holds as a matter of ROWS, not of reading: the sheet’s very shape makes the phone set travel with every companion.',
              ],
              answer: 'both swaps stay in the sheet — mid →→ phone holds, tested on rows like a closure',
            },
            {
              q: 'State the 4NF law and test member_sheet against it.',
              solution: [
                'Sol. Split: state the law, then run the superkey check.',
                'Take the law: every non-trivial MVD’s LHS must be a superkey of its relation.',
                'Now, the sheet’s MVDs: mid →→ phone and mid →→ companion — both non-trivial.',
                'So, the check: mid+ = {mid, mname} — 2 of the sheet’s 4 attributes — so mid is NOT a superkey.',
                'Hence member_sheet violates 4NF on both MVDs: the rung above BCNF catches what the FD-only ladder missed.',
              ],
              answer: 'mid+ = 2 of 4 attributes — not a superkey; the sheet violates 4NF on both non-trivial MVDs',
            },
            {
              q: 'Explain why the phone facts are NOT derivable from the companion facts, and vice versa.',
              solution: [
                'Sol. Split: construct two worlds that share one fact set and differ on the other.',
                'Take world 1: rows carrying companion Ria with phone 555-0101 AND with 555-0102 — same companion facts, two phone facts.',
                'Now, world 2: only (Ria, 555-0101) — the same single companion fact, one phone fact.',
                'So, identical companion knowledge supports different phone knowledge: the phone set is not a function of the companion set.',
                'Hence the reverse construction works too (same phones, companions differing) — the two sets are INDEPENDENT, which is what makes the MVD non-trivial and the fold dishonest.',
              ],
              answer: 'same companions can ride different phones and vice versa — the sets are independent, neither derives the other',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Perform the 4NF split of Ana’s sheet and compare the storage against the sheet.',
              figures: [{ caption: 'The 4NF split’s storage: the sheet writes 8 fact cells and 4 invented pairing claims. The split writes 4 fact cells and zero claims — same 4 rows.', svg: db5DSol1() }],
              solution: [
                'Sol. Split: separate the fact sets, then price both designs.',
                'Take the split: member_phone(mid, phone) — 2 rows; member_companion(mid, name) — 2 rows.',
                'Now, the sheet’s bill: 4 rows carrying 8 fact cells plus 4 pairing claims nobody earned.',
                'So, the split’s bill: 4 rows carrying exactly 4 fact cells and zero pairing claims — the same 4 rows, half the cells, no inventions.',
                'Hence the split is the honest storage: every fact once, no claim the club cannot back.',
              ],
              answer: 'sheet: 8 fact cells + 4 invented claims; split: 4 fact cells + 0 claims — same 4 rows',
            },
            {
              q: 'Prove the 4NF split is lossless by the join test.',
              solution: [
                'Sol. Split: run the mid-join, then compare row by row.',
                'Take the join: member_phone joined with member_companion on mid — m1 meets m1.',
                'Now, each of the 2 phone rows pairs with each of the 2 companion rows: 2 × 2 = 4 result rows.',
                'So, the result is exactly the sheet: (0101, Ria), (0101, Tavish), (0102, Ria), (0102, Tavish) — nothing lost, nothing extra.',
                'Hence the split is lossless — and that is the MVD’s licence: the independence the sheet abused is precisely the right to decompose.',
              ],
              answer: 'the mid-join returns exactly the 4-row sheet — lossless, by the MVD’s own licence',
            },
            {
              q: 'State and verify the growth law of folded fact sets.',
              solution: [
                'Sol. Split: rows multiply, facts add — walk the sizes.',
                'Take (k, m) = (2, 2): 4 rows for 4 facts — the benign case, ratio 1.0.',
                'Now, (3, 2): 6 rows for 5 facts; (3, 3): 9 rows for 6 — the sheet storing half again the truth.',
                'So, (4, 4): 16 rows for 8 facts — ratio 2.0: the folded sheet’s cost is the PRODUCT of the set sizes while the truth is their SUM.',
                'Hence the law: every new phone multiplies across every companion — folding independent sets multiplies cost where the truth merely adds it.',
              ],
              answer: 'rows k × m vs facts k + m: 4/4, 6/5, 9/6, 16/8 — the product outruns the sum',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Run the sponsor sketch: from the 9 pair facts to the witnessed triples to the pairwise-join failure.',
              figures: [{ caption: 'The 5NF witness: three projections of 3 pair facts each. Every pairwise join returns 5 rows with one phantom. The three-way join restores the 4 witnessed rows.', svg: db5DSol2() }],
              solution: [
                'Sol. Split: apply the three-party rule, project, then test the pairs.',
                'Take the rule: a sponsorship needs all three pair facts — member-hall, hall-sponsor, member-sponsor.',
                'Now, the 9 pair facts witness exactly 4 triples: (m1, Beta, s1), (m2, Alpha, s1), (m2, Beta, s1), (m2, Beta, s2).',
                'So, the projections: 3 + 3 + 3 = 9 pair facts — but any TWO joined give 5 triples with one phantom: (m2, Alpha, s2), (m1, Beta, s2) or (m1, Alpha, s1).',
                'Hence only the THREE-way join restores exactly the 4 witnessed rows: the relation needs all three projections — the join dependency’s whole content.',
              ],
              answer: '9 pair facts → 4 witnessed triples; each pairwise join 5 rows with one phantom — three projections or none',
            },
            {
              q: 'Show that the sponsor witness is not an FD story in disguise.',
              solution: [
                'Sol. Split: test all six determinations, then the keys.',
                'Take the FD test on the 4 triples: m appears with Beta and Alpha; h appears with m1 and m2; s appears with m1 and m2 — all six single-attribute determinations fail.',
                'Now, no composite determination saves it either: each attribute pair collides across rows ((m1, Beta) and (m1, s1) each appear with two values of the third).',
                'So, the only candidate key is the full triple — and all three attributes are prime.',
                'Hence the JD is genuine: no functional shortcut encodes the three-party rule, which is why 5NF exists as its own rung.',
              ],
              answer: 'all six single-attribute FDs fail and every pair collides — the triple is the only key; the JD is genuine',
            },
            {
              q: 'Name 5NF and 6NF honestly: definitions, and where each matters.',
              solution: [
                'Sol. Split: one clause each, then the honest boundary.',
                'Take 5NF (PJNF): every join dependency holding in the relation is implied by its candidate keys — the sponsor sketch is the witness of a JD that is NOT key-implied.',
                'Now, 6NF: the per-attribute split — each relation carries ONE non-key attribute beside its key; nothing further can be split.',
                'So, the boundary: GATE prices the names and the definitions; 5NF’s case analysis is graduate material, and 6NF belongs to temporal systems that version each attribute’s history.',
                'Hence the club’s honest reach: BCNF and 4NF are worked rungs; 5NF is named, defined and sketched; 6NF is named — and the climb stops where the data stops needing it.',
              ],
              answer: '5NF: every JD key-implied (PJNF); 6NF: the per-attribute split for temporal systems — named, not labored',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Run the stopping rule on the ledger, the circle and Ana’s sheet, and justify each verdict.',
              solution: [
                'Sol. Split: three relations, three branches, one rule.',
                'Take the ledger: no independent MVDs; BCNF clean; all 6 FDs preserved — branch two: STOP AT BCNF.',
                'Now, the circle: no MVDs, but the BCNF split preserves only 1 of 2 FDs — branch three: STOP AT 3NF and keep the whole relation.',
                'So, Ana’s sheet: independent MVDs present — branch one: the 4NF CHECK, which splits it into the shipped member_phone and companion tables.',
                'Hence the verdicts are constraint-driven, not ambition-driven: each relation stops at the rung its own dependencies demand.',
              ],
              answer: 'ledger → stop at BCNF; circle → stop at 3NF; Ana’s sheet → the 4NF check — three branches, three verdicts',
            },
            {
              q: 'Argue the door-desk reversal: what the VIEW buys, what denormalization would cost, and the cache rule.',
              figures: [{ caption: 'The door-desk trade: as system of record the wide ledger costs 17 copies, the missed-row lie, forced nulls and stolen deletes. As a VIEW it buys zero join latency, rebuilt with zero drift.', svg: db5DSol3() }],
              solution: [
                'Sol. Split: price the stored sheet, price the view, then state the rule.',
                'Take the stored sheet’s bill: 17 fact-copies, Cara’s 2-touch update with the missed-row lie, 10-null ghost rows, deletes that steal Nashik and Divya, 8 extra cells per slip.',
                'Now, the VIEW’s price: nothing stored — the 4-way join of member2, film3, hallinfo and fee2 rebuilds the 13 columns on demand with ZERO drift against the pinned instance.',
                'So, the buy: zero join latency at the desk, one page the clerk can read, and a system of record that never disagrees with itself.',
                'Hence the cache rule: denormalize as a cache with a rebuild path — materialize only under measured read pressure — never as the system of record.',
              ],
              answer: 'the sheet returns as a VIEW: zero drift, zero stored copies — denormalize on demand, never in the system of record',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The seasonal probe as the living argument: drop F6 (ftitle → hall, hour), add slip → hall, hour. Recompute the census and argue what it proves.',
              solution: [
                'Sol. Split: re-run the machinery under the new rule, then read the lesson.',
                'Take the probe’s closures: ftitle+ collapses to 3 attributes (the film card only); slip+ reaches all 13 — the slip now bridges the screening.',
                'Now, the keys: both candidate keys HOLD — {slip} and {mid, ftitle} — the fee is still the fee.',
                'So, the partial census drops to 2 (F1 and F2): hall and hour have migrated to the fee’s side, and the redesign follows mechanically.',
                'Hence the proof: the FD set is a living argument — change a business rule, re-run the ladder, and the schema re-derives itself; no design is pinned above its assumptions.',
              ],
              answer: 'ftitle+ = 3, slip+ = 13, keys hold at two, partials drop to 2 — the design moves with the assumption',
            },
            {
              q: 'Close the chapter: argue why the BCNF schema plus the on-demand VIEW dominates both extremes — the wide sheet and the maximal split.',
              solution: [
                'Sol. Split: price the three designs against the club’s real workload.',
                'Take the wide sheet: fastest single-table reads, but 17 copies, three anomalies, 2.6 cells per slip of growth — it fails as the system of record.',
                'Now, the maximal split (6NF thinking): every attribute its own table — the too-tidy room: no redundancy anywhere, but every desk query opens every box (a four-way-plus join) and the clerk’s one page disappears into machinery.',
                'So, the honest middle: BCNF tables (4 tables, 16 slots, 6 of 6 rules enforced) as the system of record, plus the door-desk VIEW rebuilt on demand with zero drift — porridge just right.',
                'Hence the chapter’s last law: normalize until the constraints stop demanding splits, denormalize only where the READS demand it — and keep the rebuild path so truth and speed never have to argue.',
              ],
              answer: 'BCNF as the system of record + the VIEW as the print artifact — the honest middle dominates both extremes',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter5: Chapter = {
  number: 5,
  slug: 'normalization',
  title: 'Normalization',
  summary: 'Why some tables lie: this chapter teaches you to hear the lie in a table the way you hear a copied birthday go wrong. The season ledger gets priced — the door desk’s 5-row by 13-column sheet, the 17 redundant fact-copies, the update/insert/delete anomalies walked to their witnesses. Then the cure, in four small lessons: functional dependencies named as the family rules the clerk keeps re-copying (six rules, thirteen right-hand slots), Armstrong’s axioms as the grammar of the arrow, the closure loop as a treasure chain from one clue to all the clues it forces, the key census by lattice sorting all 8191 subsets into 5120 superkeys and exactly two candidate keys ({slip} and the fee pair) with the 3/10 prime split, the no-season probe showing which conclusions die with a rule, and the minimal cover certified with nothing extraneous. Then the ladder: 1NF’s atomic cells, 2NF’s no-partial rule, 3NF’s no-transitive rule, BCNF’s every-decisive-arrow law — each rung with its home-first picture and its honest cost. And the stop sign: when the just-right amount of tidiness beats the too-tidy room — MVDs, 4NF, join dependencies, 5NF, 6NF, denormalization, and the system-of-record honesty. Every number recomputed by the engines, never transcribed.',
  status: 'complete',
  lessons: [
    lessonDb5A,
    lessonDb5B,
    lessonDb5C,
    lessonDb5D,
  ],
}
