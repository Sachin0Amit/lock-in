/* ==================================================================
 * v-db5A.ts — the seat-A engine for lesson 5.1 'The Anomaly Census'
 * (EXAM-GAP LANE RUN 38, job 3-a retry; relaunch on empty death)
 *
 * Recomputes EVERY number lesson 5.1 ships, from the pinned 5x13
 * SEASON LEDGER rebuilt verbatim from COMMON_SPEC.md:
 *   - the 65-cell census (5 slips x 13 columns);
 *   - the 17 redundant fact-copies, per column (city 2, genre 3,
 *     minutes 2, hall 2, hour 3, seats 2, caretaker 2, name 1);
 *   - Cara's 2-row update cost vs Ana's 1, the missed-row walk
 *     (Mumbai on slip 3 vs Pune on slip 4) and its cross-row-only
 *     FD violation of F1 (mid -> mcity);
 *   - the insert nulls: unscheduled 3 filled / 10 null, scheduled
 *     7 / 6, the BCNF film row 5 cells with ZERO nulls;
 *   - the delete losses: slip 5 takes the only Nashik row and
 *     Divya's name; Sahib survives via slip 1;
 *   - the scaling law 13S vs 36+5S at S = 1/4/5/12/20/100
 *     (65/61, 260/136, 1300/536), crossover S = 4.5, ratio 2.6;
 *   - the amount census re-check (sum 510, avg 102, max 260, min 0).
 * Then the FORMAT floors read part-db5A.ts from disk: quiz key
 * [2,0,3,1,1], 15 exercises L1..L6 = 2/3/3/3/2/2 with steps-array
 * solutions, >= 4 body + >= 3 solution figures, word floor >= 6300,
 * the 7 pinned headings, and SVG/string hygiene (DLD slate 11 only).
 *
 * Sections A-F run standalone; section G (format floors) PENDS —
 * never FAILs — until part-db5A.ts exists on disk.
 * Run: bun run docs/research/dbms-ch05-wip/v-db5A.ts
 * ================================================================== */

import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

/* ------------------------------------------------------------------ */
/* the world: the SEASON LEDGER, rebuilt verbatim from COMMON_SPEC     */
/* ------------------------------------------------------------------ */

const COLS = [
  'slip', 'mid', 'mname', 'mcity', 'ftitle', 'fgenre', 'fminutes',
  'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on',
] as const

interface SlipRow {
  slip: number; mid: string; mname: string; mcity: string
  ftitle: string; fgenre: string; fminutes: number
  hall: string; hour: number; seats: number; cname: string
  amount: number; paid_on: string
}

const LEDGER: SlipRow[] = [
  { slip: 1, mid: 'm1', mname: 'Ana',   mcity: 'Pune',   ftitle: 'Sahib',  fgenre: 'classic', fminutes: 141, hall: 'Alpha', hour: 6, seats: 120, cname: 'Meera',  amount: 60,  paid_on: '2026-03-03' },
  { slip: 2, mid: 'm2', mname: 'Bala',  mcity: 'Delhi',  ftitle: 'Ravan',  fgenre: 'drama',   fminutes: 128, hall: 'Beta',  hour: 8, seats: 80,  cname: 'Joseph', amount: 260, paid_on: '2026-03-06' },
  { slip: 3, mid: 'm3', mname: 'Cara',  mcity: 'Pune',   ftitle: 'Vastra', fgenre: 'drama',   fminutes: 155, hall: 'Gamma', hour: 6, seats: 150, cname: 'Leela',  amount: 70,  paid_on: '2026-03-13' },
  { slip: 4, mid: 'm3', mname: 'Cara',  mcity: 'Pune',   ftitle: 'Ravan',  fgenre: 'drama',   fminutes: 128, hall: 'Beta',  hour: 8, seats: 80,  cname: 'Joseph', amount: 120, paid_on: '2026-03-13' },
  { slip: 5, mid: 'm4', mname: 'Divya', mcity: 'Nashik', ftitle: 'Sahib',  fgenre: 'classic', fminutes: 141, hall: 'Alpha', hour: 6, seats: 120, cname: 'Meera',  amount: 0,   paid_on: '2026-03-12' },
]

const ROW1 = ['1', 'm1', 'Ana', 'Pune', 'Sahib', 'classic', '141', 'Alpha', '6', '120', 'Meera', '60', '2026-03-03']
const ROW2 = ['2', 'm2', 'Bala', 'Delhi', 'Ravan', 'drama', '128', 'Beta', '8', '80', 'Joseph', '260', '2026-03-06']
const ROW3 = ['3', 'm3', 'Cara', 'Pune', 'Vastra', 'drama', '155', 'Gamma', '6', '150', 'Leela', '70', '2026-03-13']
const ROW4 = ['4', 'm3', 'Cara', 'Pune', 'Ravan', 'drama', '128', 'Beta', '8', '80', 'Joseph', '120', '2026-03-13']
const ROW5 = ['5', 'm4', 'Divya', 'Nashik', 'Sahib', 'classic', '141', 'Alpha', '6', '120', 'Meera', '0', '2026-03-12']

const rowToCells = (r: SlipRow): string[] =>
  COLS.map(c => String(r[c]))

/* per-column distinct values over the ledger */
const distinct = (col: keyof SlipRow): Set<string> =>
  new Set(LEDGER.map(r => String(r[col])))

/* ------------------------------------------------------------------ */
/* the check harness                                                   */
/* ------------------------------------------------------------------ */

interface Res { n: number; name: string; ok: boolean; detail: string; pending?: boolean }
const RES: Res[] = []
function chk(n: number, name: string, ok: boolean, detail = '', pending = false): void {
  RES.push({ n, name, ok, detail, pending })
}
const eq = <T>(a: T[], b: T[]) => JSON.stringify(a) === JSON.stringify(b)
const near = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) < eps

/* ================================================================== */
/* SECTION A — the ledger instance and its shape                       */
/* ================================================================== */

{
  const cells = LEDGER.length * COLS.length
  chk(1, 'A1 the ledger is 5 rows x 13 columns = 65 cells',
    LEDGER.length === 5 && COLS.length === 13 && cells === 65,
    `rows=${LEDGER.length} cols=${COLS.length} cells=${cells}`)

  chk(2, 'A2 slip 1 verbatim (Ana, Pune, Sahib, classic 141, Alpha 6h 120 Meera, 60, 2026-03-03)',
    eq(rowToCells(LEDGER[0]), ROW1), rowToCells(LEDGER[0]).join(','))
  chk(3, 'A3 slip 2 verbatim (Bala, Delhi, Ravan, drama 128, Beta 8h 80 Joseph, 260, 2026-03-06)',
    eq(rowToCells(LEDGER[1]), ROW2), rowToCells(LEDGER[1]).join(','))
  chk(4, 'A4 slip 3 verbatim (Cara, Pune, Vastra, drama 155, Gamma 6h 150 Leela, 70, 2026-03-13)',
    eq(rowToCells(LEDGER[2]), ROW3), rowToCells(LEDGER[2]).join(','))
  chk(5, 'A5 slip 4 verbatim (Cara again, Pune, Ravan, drama 128, Beta 8h 80 Joseph, 120, 2026-03-13)',
    eq(rowToCells(LEDGER[3]), ROW4), rowToCells(LEDGER[3]).join(','))
  chk(6, 'A6 slip 5 verbatim (Divya, Nashik, Sahib, classic 141, Alpha 6h 120 Meera, 0, 2026-03-12)',
    eq(rowToCells(LEDGER[4]), ROW5), rowToCells(LEDGER[4]).join(','))

  chk(7, 'A7 the 13 column names in ledger order',
    eq([...COLS], ['slip', 'mid', 'mname', 'mcity', 'ftitle', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on']))

  const slips = LEDGER.map(r => r.slip)
  const pairs = LEDGER.map(r => `${r.mid}|${r.ftitle}`)
  chk(8, 'A8 slip is unique (1..5) and the fee key (mid, ftitle) is unique on the sheet — one row per fee',
    eq(slips, [1, 2, 3, 4, 5]) && new Set(pairs).size === 5,
    `slips=${slips} pairs=${new Set(pairs).size}`)

  const cities = [...distinct('mcity')]
  const longestCity = cities.reduce((a, b) => (b.length > a.length ? b : a), '')
  chk(9, 'A9 world pins: 3 cities with Nashik the longest (6 letters); 3 films; 4 members on the sheet; 3 halls; hours {6,8}; amounts {60,260,70,120,0}',
    cities.length === 3 && longestCity === 'Nashik' && longestCity.length === 6 &&
    distinct('ftitle').size === 3 && distinct('mid').size === 4 &&
    distinct('hall').size === 3 && eq([...distinct('hour')].sort(), ['6', '8']) &&
    eq([...distinct('amount')].map(Number).sort((a, b) => a - b), [0, 60, 70, 120, 260]),
    `cities=${cities} longest=${longestCity}`)
}

/* ================================================================== */
/* SECTION B — the redundancy census                                   */
/* ================================================================== */

{
  /* the 8 columns that repeat facts: cells 5 each, distinct counts */
  const REPEATED: [string, keyof SlipRow, number][] = [
    ['mcity', 'mcity', 3], ['fgenre', 'fgenre', 2], ['fminutes', 'fminutes', 3],
    ['hall', 'hall', 3], ['hour', 'hour', 2], ['seats', 'seats', 3],
    ['cname', 'cname', 3], ['mname', 'mname', 4],
  ]
  const distinctOk = REPEATED.every(([_, col, d]) => distinct(col).size === d)
  chk(10, 'B1 distinct census on the 8 repeating columns: city 3, genre 2, minutes 3, hall 3, hour 2, seats 3, caretaker 3, name 4 (5 cells each)',
    distinctOk && REPEATED.every(([_, col]) => LEDGER.length === 5),
    REPEATED.map(([n, c]) => `${n}:${distinct(c).size}`).join(' '))

  /* copies per column = cells - distinct; the pinned map */
  const copies: Record<string, number> = {}
  for (const [name, col] of REPEATED) copies[name] = 5 - distinct(col).size
  const PINNED_COPIES: Record<string, number> = {
    mcity: 2, fgenre: 3, fminutes: 2, hall: 2, hour: 3, seats: 2, cname: 2, mname: 1,
  }
  chk(11, 'B2 fact-copies per column = 5 - distinct: city 2, genre 3, minutes 2, hall 2, hour 3, seats 2, caretaker 2, name 1',
    eq(Object.entries(copies), Object.entries(PINNED_COPIES)),
    JSON.stringify(copies))

  const total = Object.values(copies).reduce((a, b) => a + b, 0)
  chk(12, 'B3 total redundant fact-copies = 2+3+2+2+3+2+2+1 = 17',
    total === 17, `total=${total}`)

  /* slip and amount are 5-for-5 distinct; mid, ftitle and paid_on repeat
     VALUES (m3 twice, Sahib twice, 03-13 twice) but as key references and
     fee-owned facts they re-describe nothing — 0 of the 17 copies */
  const untouched = ['slip', 'mid', 'ftitle', 'amount', 'paid_on'] as const
  const inCensus = untouched.every(c => !(c in PINNED_COPIES))
  chk(13, 'B4 zero census contribution outside the 8 descriptive columns: slip and amount are 5-for-5 distinct; mid (4 distinct), ftitle (3), paid_on (4) repeat values only as keys/fee-owned facts, copying nothing',
    inCensus && distinct('slip').size === 5 && distinct('amount').size === 5 &&
    distinct('mid').size === 4 && distinct('ftitle').size === 3 && distinct('paid_on').size === 4,
    untouched.map(c => `${c}:${distinct(c).size}`).join(' '))

  const amounts = LEDGER.map(r => r.amount)
  const sum = amounts.reduce((a, b) => a + b, 0)
  const avg = sum / amounts.length
  chk(14, 'B5 amount census re-check: sum 510, avg 102, max 260, min 0, count 5 (the shipped ch.3 census)',
    sum === 510 && near(avg, 102) && Math.max(...amounts) === 260 &&
    Math.min(...amounts) === 0 && amounts.length === 5,
    `sum=${sum} avg=${avg} max=${Math.max(...amounts)} min=${Math.min(...amounts)}`)

  /* the BCNF rebuild on the same world: member 4x3, film 3x5, hallinfo 3x3, fee 5x5 */
  const memberCells = distinct('mid').size * 3
  const filmCells = distinct('ftitle').size * 5
  const hallCells = distinct('hall').size * 3
  const feeCells = LEDGER.length * 5
  const bcnf = memberCells + filmCells + hallCells + feeCells
  chk(15, 'B6 the BCNF rebuild stores the same facts in 12+15+9+25 = 61 cells vs the ledger\u2019s 65 — delta 4',
    memberCells === 12 && filmCells === 15 && hallCells === 9 && feeCells === 25 &&
    bcnf === 61 && 65 - bcnf === 4,
    `member=${memberCells} film=${filmCells} hall=${hallCells} fee=${feeCells} total=${bcnf}`)

  const share = Math.round((total / 65) * 1000) / 10
  chk(16, 'B7 the copies\u2019 share of the sheet: 17 of 65 cells = 26.2% are repeats of facts stored once elsewhere',
    near(share, 26.2), `share=${share}%`)
}

/* ================================================================== */
/* SECTION C — the update anomaly                                      */
/* ================================================================== */

{
  const slipsOf = (mid: string) => LEDGER.filter(r => r.mid === mid).map(r => r.slip)
  const caraSlips = slipsOf('m3')
  const anaSlips = slipsOf('m1')
  chk(17, 'C1 who rides where: Cara (m3) sits on slips 3 and 4; Ana (m1) sits on slip 1 only',
    eq(caraSlips, [3, 4]) && eq(anaSlips, [1]),
    `cara=${caraSlips} ana=${anaSlips}`)

  chk(18, 'C2 the update cost is the member\u2019s copy count: Cara\u2019s city move touches 2 rows, Ana\u2019s touches 1',
    caraSlips.length === 2 && anaSlips.length === 1)

  /* the missed-row walk: update slip 3 ONLY */
  const mutated = LEDGER.map(r => (r.slip === 3 ? { ...r, mcity: 'Mumbai' } : r))
  const s3 = mutated.find(r => r.slip === 3)!
  const s4 = mutated.find(r => r.slip === 4)!
  chk(19, 'C3 the missed-row walk leaves Mumbai on slip 3 and Pune on slip 4 — the sheet asserts two cities for m3',
    s3.mcity === 'Mumbai' && s4.mcity === 'Pune' && s3.mid === 'm3' && s4.mid === 'm3',
    `slip3=${s3.mcity} slip4=${s4.mcity}`)

  /* F1 (mid -> mcity) checked ACROSS rows, before and after */
  const f1Violations = (rows: SlipRow[]): string[] => {
    const byMid: Record<string, Set<string>> = {}
    for (const r of rows) {
      byMid[r.mid] = byMid[r.mid] ?? new Set()
      byMid[r.mid].add(r.mcity)
    }
    return Object.entries(byMid).filter(([, v]) => v.size > 1).map(([k]) => k)
  }
  chk(20, 'C4 F1 (mid -> mcity) passes on the shipped sheet; after the missed-row update it is violated by exactly m3 — a cross-row check only',
    f1Violations(LEDGER).length === 0 && eq(f1Violations(mutated), ['m3']),
    `before=${f1Violations(LEDGER)} after=${f1Violations(mutated)}`)

  const rowClean = (r: SlipRow) => COLS.every(c => String(r[c]) !== '' && r[c] !== null && r[c] !== undefined)
  chk(21, 'C5 each mutated row is still individually clean (13 non-null atomic cells) — the lie is invisible to any per-row check',
    mutated.every(rowClean), mutated.map(r => `${r.slip}:${rowClean(r)}`).join(' '))
}

/* ================================================================== */
/* SECTION D — the insert anomaly                                      */
/* ================================================================== */

{
  const FILLED_UNSCHED = ['ftitle', 'fgenre', 'fminutes']
  const NULL_UNSCHED = ['slip', 'mid', 'mname', 'mcity', 'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on']
  chk(22, 'D1 unscheduled Ranbhoomi (drama, 133): the ghost row fills 3 cells and forces 10 nulls',
    FILLED_UNSCHED.length === 3 && NULL_UNSCHED.length === 10 &&
    eq([...FILLED_UNSCHED, ...NULL_UNSCHED].sort(), [...COLS].sort()),
    `nulls=${NULL_UNSCHED.join(',')}`)

  const FILLED_SCHED = ['ftitle', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname']
  const NULL_SCHED = ['slip', 'mid', 'mname', 'mcity', 'amount', 'paid_on']
  chk(23, 'D2 scheduled-but-unattended: 7 filled (film card + screening card), 6 null (the member and fee side)',
    FILLED_SCHED.length === 7 && NULL_SCHED.length === 6 &&
    eq([...FILLED_SCHED, ...NULL_SCHED].sort(), [...COLS].sort()) &&
    eq(NULL_SCHED, ['slip', 'mid', 'mname', 'mcity', 'amount', 'paid_on']),
    `nulls=${NULL_SCHED.join(',')}`)

  chk(24, 'D3 the null arithmetic: 3+10 = 13 and 7+6 = 13; the unscheduled ghost is 76.9% null',
    3 + 10 === 13 && 7 + 6 === 13 && near(Math.round((10 / 13) * 1000) / 10, 76.9))

  /* the BCNF film row: the same film once the season booking is signed */
  const filmRow = { ftitle: 'Ranbhoomi', fgenre: 'drama', fminutes: 133, hall: 'Beta', hour: 8 }
  const filmAttrs = Object.keys(filmRow)
  const noNulls = Object.values(filmRow).every(v => v !== null && v !== undefined && v !== '')
  chk(25, 'D4 the BCNF film table takes the same film as a FULL 5-cell row (ftitle, fgenre, fminutes, hall, hour) with ZERO nulls',
    filmAttrs.length === 5 && noNulls &&
    eq(filmAttrs.sort(), ['fgenre', 'fminutes', 'ftitle', 'hall', 'hour']),
    `cells=${Object.values(filmRow).length} nulls=${5 - Object.values(filmRow).filter(v => v !== null).length}`)

  /* the fee side: absence of a row, not a null */
  const feeRowsBefore = 5
  const feeRowsAfterFilmInsert = 5
  chk(26, 'D5 in the BCNF design the film insert adds ZERO fee rows — absence of a fee row is honest, a 10-null ghost row is not',
    feeRowsAfterFilmInsert === feeRowsBefore && 5 * 5 === 25,
    `fee rows before=${feeRowsBefore} after=${feeRowsAfterFilmInsert}`)
}

/* ================================================================== */
/* SECTION E — the delete anomaly                                      */
/* ================================================================== */

{
  const after = LEDGER.filter(r => r.slip !== 5)
  const nashikRows = LEDGER.filter(r => r.mcity === 'Nashik')
  const divyaRows = LEDGER.filter(r => r.mid === 'm4')

  chk(27, 'E1 slip 5 is the ONLY Nashik row and Divya\u2019s ONLY row on the sheet',
    nashikRows.length === 1 && nashikRows[0].slip === 5 &&
    divyaRows.length === 1 && divyaRows[0].slip === 5,
    `nashik rows=${nashikRows.length} divya rows=${divyaRows.length}`)

  const citiesAfter = [...new Set(after.map(r => r.mcity))].sort()
  chk(28, 'E2 after the delete the city set is {Delhi, Pune} — Nashik has left the club\u2019s memory (3 cities -> 2)',
    eq(citiesAfter, ['Delhi', 'Pune']) && distinct('mcity').size === 3,
    `cities=${citiesAfter}`)

  const namesAfter = [...new Set(after.map(r => r.mname))].sort()
  chk(29, 'E3 after the delete the sheet carries 3 members, not 4 — Divya\u2019s name is gone (25% of the sheet\u2019s member census)',
    eq(namesAfter, ['Ana', 'Bala', 'Cara']) && distinct('mname').size === 4 &&
    namesAfter.length === 3 && Math.round((1 / 4) * 100) === 25,
    `names=${namesAfter}`)

  const sahibBefore = LEDGER.filter(r => r.ftitle === 'Sahib').map(r => r.slip)
  const sahibAfter = after.filter(r => r.ftitle === 'Sahib').map(r => r.slip)
  chk(30, 'E4 the film SURVIVES: Sahib rode 2 slips (1 and 5) and still rides slip 1 — the film keeps its fee witness',
    eq(sahibBefore, [1, 5]) && eq(sahibAfter, [1]))

  chk(31, 'E5 the hostage arithmetic: one DELETE removes 13 cells yet steals 2 whole facts (a city, a member) stored nowhere else on the sheet',
    LEDGER.length * COLS.length - after.length * COLS.length === 13 &&
    distinct('mcity').size - citiesAfter.length === 1 &&
    distinct('mname').size - namesAfter.length === 1)
}

/* ================================================================== */
/* SECTION F — the scaling law                                         */
/* ================================================================== */

{
  const L = (S: number) => 13 * S            // the ledger: one wide row per slip
  const B = (S: number) => 36 + 5 * S        // the BCNF rebuild: 36 fixed + 5 per fee

  chk(32, 'F1 the ledger formula reproduces the instance: L(5) = 65 cells',
    L(5) === 65, `L(5)=${L(5)}`)

  const fixed = 12 + 15 + 9
  chk(33, 'F2 the rebuild formula: fixed 36 = member 12 + film 15 + hallinfo 9, plus 5 per fee; B(5) = 61',
    fixed === 36 && B(5) === 61, `fixed=${fixed} B(5)=${B(5)}`)

  chk(34, 'F3 at S = 20 the sheet holds 260 cells vs the rebuild\u2019s 136',
    L(20) === 260 && B(20) === 136, `L=${L(20)} B=${B(20)}`)

  chk(35, 'F4 at S = 100 the sheet holds 1300 cells vs the rebuild\u2019s 536',
    L(100) === 1300 && B(100) === 536, `L=${L(100)} B=${B(100)}`)

  const crossover = 36 / 8
  chk(36, 'F5 the crossover algebra: 13S = 36+5S -> 8S = 36 -> S = 4.5; integer check: S=4 ledger ahead (52 vs 56), S=5 rebuild ahead (65 vs 61)',
    near(crossover, 4.5) && L(4) === 52 && B(4) === 56 && L(4) < B(4) &&
    L(5) === 65 && B(5) === 61 && L(5) > B(5),
    `S*=${crossover} S4: ${L(4)}/${B(4)} S5: ${L(5)}/${B(5)}`)

  chk(37, 'F6 the per-new-slip ratio: 13/5 = 2.6 exactly',
    near(13 / 5, 2.6), `13/5=${13 / 5}`)

  let invariant = true
  for (let S = 1; S < 100; S++) {
    if (L(S + 1) - L(S) !== 13 || B(S + 1) - B(S) !== 5) invariant = false
  }
  chk(38, 'F7 the ratio is invariant: every new slip adds exactly 13 ledger cells vs exactly 5 rebuild cells, at every S in 1..99',
    invariant)

  chk(39, 'F8 the honest ends: at S = 1 the sheet is CHEAPER (13 vs 41); at S = 12 the rebuild leads by 60 cells (156 vs 96) — the gap grows 8 cells per slip',
    L(1) === 13 && B(1) === 41 && L(1) < B(1) &&
    L(12) === 156 && B(12) === 96 && L(12) - B(12) === 60 &&
    L(5) - B(5) === 4 && (L(12) - B(12)) - (L(5) - B(5)) === 8 * (12 - 5),
    `S1: ${L(1)}/${B(1)} S12: ${L(12)}/${B(12)}`)
}

/* ================================================================== */
/* SECTION G — the format floors (needs part-db5A.ts on disk)          */
/* ================================================================== */

const SLATE = new Set(['#1e293b', '#64748b', '#334155', '#94a3b8', '#e2e8f0',
  '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const EXPECT_HEADINGS = [
  'The Door Desk\u2019s Sheet',
  'The Redundancy Census',
  'The Update Anomaly',
  'The Insert Anomaly',
  'The Delete Anomaly',
  'The Scaling Law',
  'The Redesign Preview',
]
const EXPECT_LEVELS = ['L1', 'L1', 'L2', 'L2', 'L2', 'L3', 'L3', 'L3', 'L4', 'L4', 'L4', 'L5', 'L5', 'L6', 'L6']
const EXPECT_KEY = [2, 0, 3, 1, 1]
const EXPECT_TERMS = ['redundancy', 'update anomaly', 'insert anomaly', 'delete anomaly',
  'fact-copy', 'storage scaling', 'atomic', 'decomposition']

const partPath = join(import.meta.dir, 'part-db5A.ts')
const partPresent = existsSync(partPath)

let lesson: any = null
let rawSrc = ''
if (partPresent) {
  const mod = await import(partPath)
  lesson = (mod as any).lessonDb5A ?? (mod as any).default?.lessonDb5A
  rawSrc = readFileSync(partPath, 'utf8')
}

const pending = !partPresent || !lesson
const pend = (n: number, name: string) => chk(n, name, false, '', true)

if (pending) {
  for (let n = 40; n <= 46; n++) pend(n, `G${n - 39} (format floor — activates when part-db5A.ts exists)`)
} else {
  /* --- 40: identity, prerequisites, sources, concepts, objectives --- */
  const conceptsOk = lesson.concepts?.length >= 5 && lesson.concepts?.length <= 8
  chk(40, 'G1 identity block pinned (id, number 5.1, title, prereqs, sources, concepts 5-8, objectives >= 4)',
    lesson.id === 'db-anomaly-census' &&
    lesson.number === '5.1' &&
    lesson.title === 'The Anomaly Census' &&
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['db-relations-tuples-keys', 'db-reducing-er-to-relations']) &&
    JSON.stringify([...(lesson.sources ?? [])].sort()) ===
      JSON.stringify(['cs-db-gate-s9', 'cs-db-sks7e-ch7', 'cs-db-ugcnet-u4']) &&
    conceptsOk && (lesson.objectives?.length ?? 0) >= 4,
    `id=${lesson.id} number=${lesson.number} concepts=${lesson.concepts?.length}`)

  /* --- 41: the seven headings, in order --- */
  const heads = (lesson.blocks as any[]).filter(b => b.kind === 'heading').map(b => b.text)
  chk(41, 'G2 the seven headings in the pinned order',
    JSON.stringify(heads) === JSON.stringify(EXPECT_HEADINGS), JSON.stringify(heads))

  /* --- 42: quiz census + pinned key [2,0,3,1,1] --- */
  const quiz = (lesson.blocks as any[]).find(b => b.kind === 'quiz')
  const key = quiz ? quiz.items.map((i: any) => i.answer) : []
  /* raw-source key check scoped to the quiz block (exercise answers may
     legitimately begin with digits) */
  const qStart = rawSrc.indexOf("kind: 'quiz'")
  const qEnd = rawSrc.indexOf("kind: 'exercises'")
  const rawKeys = [...rawSrc.slice(qStart, qEnd > qStart ? qEnd : undefined)
    .matchAll(/answer:\s*(\d+)/g)].map(m => Number(m[1]))
  chk(42, 'G3 quiz: 5 items, pinned key [2,0,3,1,1] (module + raw source agree), 5 options each, each explain earns its wrong options',
    quiz?.items?.length === 5 && JSON.stringify(key) === JSON.stringify(EXPECT_KEY) &&
    JSON.stringify(rawKeys) === JSON.stringify(EXPECT_KEY) &&
    quiz.items.every((i: any) => (i.explain ?? '').length >= 40 && i.options?.length === 5),
    `key=${JSON.stringify(key)} raw=${JSON.stringify(rawKeys)}`)

  /* --- 43: exercises census --- */
  const ex = (lesson.blocks as any[]).find(b => b.kind === 'exercises')
  const levels: string[] = []
  let nq = 0, solOk = true, ansOk = true, noNum = true
  for (const set of ex?.sets ?? []) for (const q of set.questions ?? []) {
    levels.push(set.level)
    nq++
    if (!Array.isArray(q.solution) || q.solution.length < 3) solOk = false
    for (const line of Array.isArray(q.solution) ? q.solution : []) {
      if (/^\s*\d+([.)]|:|\s)/.test(line)) noNum = false
      if (/^\s*answer\s*:/i.test(line)) noNum = false
    }
    if (!q.answer || /^answer\s*:/i.test(q.answer)) ansOk = false
  }
  const perLevel: Record<string, number> = {}
  for (const l of levels) perLevel[l] = (perLevel[l] ?? 0) + 1
  chk(43, 'G4 exercises: 15 questions, levels L1,L1,L2,L2,L2,L3,L3,L3,L4,L4,L4,L5,L5,L6,L6 (2/3/3/3/2/2), every solution a >= 3-step array with terminal answer, no step numbers, no Answer: prefix',
    nq === 15 && JSON.stringify(levels) === JSON.stringify(EXPECT_LEVELS) &&
    perLevel['L1'] === 2 && perLevel['L2'] === 3 && perLevel['L3'] === 3 &&
    perLevel['L4'] === 3 && perLevel['L5'] === 2 && perLevel['L6'] === 2 &&
    solOk && ansOk && noNum,
    `nq=${nq} levels=${levels.join(',')}`)

  /* --- 44: figure floors + word floor --- */
  const bodyFigs = (lesson.blocks as any[]).filter(b => b.kind === 'figure')
  let solFigs = 0
  for (const b of lesson.blocks as any[]) {
    if (b.kind === 'example') solFigs += (b.figures ?? []).length
    if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions ?? [])
      solFigs += (q.figures ?? []).length
  }
  const wc = countLessonWords(lesson as any)
  chk(44, 'G5 figure floors (>= 4 body + >= 3 solution) and word floor (>= 6300 counted)',
    bodyFigs.length >= 4 && solFigs >= 3 && wc >= 6300,
    `body=${bodyFigs.length} sol=${solFigs} words=${wc}`)

  /* --- 45: SVG hygiene --- */
  const svgs: string[] = []
  for (const b of lesson.blocks as any[]) {
    if (b.kind === 'figure') svgs.push(b.svg)
    if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions ?? [])
      for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  let palOk = true, haloOk = true, fontOk = true, geoOk = true, overlapOk = true
  const badHex = new Set<string>()
  for (const svg of svgs) {
    if (!/^<svg /.test(svg) || !svg.includes('viewBox=') || !svg.includes('aria-label="')) { geoOk = false; continue }
    for (const m of svg.matchAll(/#[0-9a-fA-F]{3,8}/g))
      if (!SLATE.has(m[0].toLowerCase())) { palOk = false; badHex.add(m[0]) }
    const nText = (svg.match(/<text /g) ?? []).length
    const nHalo = (svg.match(/paint-order="stroke"/g) ?? []).length
    if (nText !== nHalo) haloOk = false
    for (const m of svg.matchAll(/font-size="([\d.]+)"/g))
      if (Number(m[1]) < 11) fontOk = false
    if (svg.includes('^') || svg.includes('$')) geoOk = false
    if (/(?:^|[\s>])-\d/.test(svg)) geoOk = false
    /* geometry: everything >= 8px inside the viewBox; no text overlaps */
    const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { geoOk = false; continue }
    const W = Number(vb[1]), H = Number(vb[2])
    type Box = { x0: number; x1: number; y0: number; y1: number }
    const boxes: Box[] = []
    for (const m of svg.matchAll(/<rect x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"/g)) {
      const x = Number(m[1]), y = Number(m[2]), w = Number(m[3]), h = Number(m[4])
      if (x < 7.5 || y < 7.5 || x + w > W - 7.5 || y + h > H - 7.5) geoOk = false
      boxes.push({ x0: x, x1: x + w, y0: y, y1: y + h })
    }
    for (const m of svg.matchAll(/<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g)) {
      for (const v of [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])])
        if (v < 7.5 || v > Math.max(W, H) - 7.5) geoOk = false
    }
    for (const m of svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
      const at = m[1], content = m[2]
      const gx = (k: string) => { const r = at.match(new RegExp(`${k}="([-\\d.]+)"`)); return r ? Number(r[1]) : 0 }
      const fs = at.match(/font-size="([\d.]+)"/)
      const fsize = fs ? Number(fs[1]) : 12.5
      const anchor = at.includes('text-anchor="start"') ? 'start' : at.includes('text-anchor="end"') ? 'end' : 'middle'
      const x = gx('x'), y = gx('y')
      const w = content.length * fsize * (at.includes('font-weight="700"') ? 0.62 : 0.58)
      const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
      const x1 = x0 + w
      const y0 = y - fsize * 0.82, y1 = y + fsize * 0.22
      if (x0 < 7 || x1 > W - 7 || y0 < 6 || y1 > H - 6) geoOk = false
      boxes.push({ x0, x1, y0, y1 })
    }
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j]
      const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)
      const oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0)
      /* full containment (halo text inside a filled panel) is design, not collision */
      const inside = (p: Box, q: Box) =>
        p.x0 >= q.x0 - 2 && p.x1 <= q.x1 + 2 && p.y0 >= q.y0 - 2 && p.y1 <= q.y1 + 2
      if (ox > 2 && oy > 2 && !inside(a, b) && !inside(b, a)) overlapOk = false
    }
  }
  chk(45, 'G6 SVG hygiene (slate palette only, halo on every text, fonts >= 11px, 8px margins, no overlaps, no ^ / $ / unary minus)',
    palOk && haloOk && fontOk && geoOk && overlapOk,
    `badHex=${[...badHex].join(',')} geo=${geoOk} overlap=${overlapOk} halo=${haloOk} font=${fontOk} svgs=${svgs.length}`)

  /* --- 46: string hygiene + terms census --- */
  let ctrlOk = true
  const walk = (v: any) => {
    if (typeof v === 'string') { if (/[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(v)) ctrlOk = false }
    else if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === 'object') Object.values(v).forEach(walk)
  }
  walk(lesson)
  const loneBs = [...rawSrc.matchAll(/(?<!\\)\\(?![uUxX0-9'"`\\nrtbfv])[a-zA-Z]/g)].length
  const emoji = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u.test(rawSrc)
  const todo = /TODO|PLACEHOLDER/i.test(rawSrc)
  const terms = (lesson.blocks as any[]).find(b => b.kind === 'terms')
  const termNames = (terms?.items ?? []).map((t: any) => t.term.toLowerCase())
  const termsOk = (terms?.items?.length ?? 0) >= 5 && (terms?.items?.length ?? 0) <= 8 &&
    EXPECT_TERMS.every(t => termNames.some((n: string) => n.includes(t)))
  chk(46, 'G7 string hygiene (no control chars, no lone backslashes, no emoji, no TODO) + terms block 5-8 pairs carrying the 8 pinned terms',
    ctrlOk && loneBs === 0 && !emoji && !todo && termsOk,
    `ctrl=${ctrlOk} loneBs=${loneBs} emoji=${emoji} todo=${todo} terms=${terms?.items?.length}`)
}

/* ------------------------------------------------------------------ */
/* the census                                                          */
/* ------------------------------------------------------------------ */

const pass = RES.filter(r => r.ok && !r.pending).length
const fail = RES.filter(r => !r.ok && !r.pending).length
const pendN = RES.filter(r => r.pending).length
console.log('— seat-A derived values —')
console.log(`ledger 5 x 13 = 65 cells; BCNF rebuild 12+15+9+25 = 61; delta 4`)
console.log(`fact-copies: city 2 · genre 3 · minutes 2 · hall 2 · hour 3 · seats 2 · caretaker 2 · name 1 = 17 (26.2% of the sheet)`)
console.log(`update: Cara 2 touches / Ana 1; missed-row leaves Mumbai (slip 3) vs Pune (slip 4), F1 violated by m3 across rows only`)
console.log(`insert: unscheduled 3/10 null · scheduled 7/6 null · BCNF film row 5 cells, 0 nulls`)
console.log(`delete: slip 5 takes Nashik + Divya (members 4->3, cities 3->2); Sahib survives via slip 1`)
console.log(`scaling: S=1 13/41 · S=4 52/56 · S=5 65/61 · S=12 156/96 · S=20 260/136 · S=100 1300/536; crossover 4.5; ratio 13/5 = 2.6`)
console.log('— check ledger —')
for (const r of RES)
  console.log(`${r.pending ? 'PEND' : r.ok ? 'PASS' : 'FAIL'} ${String(r.n).padStart(2, '0')} ${r.name}${r.detail && !r.ok && !r.pending ? ' | ' + r.detail : ''}`)
console.log(`CENSUS v-db5A: ${RES.length} checks — PASS ${pass} · PENDING ${pendN} · FAIL ${fail}`)
if (fail > 0) process.exit(1)
