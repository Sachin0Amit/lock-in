/* ==================================================================
 * v-db5D.ts — the seat-D engine for lesson 5.4 'When to Stop Normalizing'
 * (EXAM-GAP LANE RUN 38, job 555249, whole-chapter swarm 3-d).
 *
 * Recomputes EVERY derived number lesson 5.4 ships, per COMMON_SPEC.md
 * + spec-db5D.md. 45 numbered checks in three banks:
 *   M1-M13  the 4NF MVD echo (Ana's sheet, the split, the growth law)
 *   J1-J9   the 5NF sponsor-sheet witness (3 projections, pairwise joins
 *           that lose the triple, the three-way join that restores it)
 *   S1-S14  the stopping rule (three branches as boolean logic), the arc
 *           census 13 -> 3+5+3+5, the door-desk VIEW rebuild, the 17
 *           fact-copies, the anomalies, the 2.6x scaling, the seasonal
 *           probe, the 1NF anti-example echo
 *   F1-F9   format floors against part-db5D.ts (conditional: SKIP until
 *           the part file exists; run again after it is written)
 *
 * Run: bun run docs/research/dbms-ch05-wip/v-db5D.ts
 * Engine wins over prose: if a check fails, fix the PROSE PLAN.
 * ================================================================== */

import type { Lesson } from '../../../src/data/library/types'
import { readFileSync, existsSync } from 'node:fs'

let pass = 0
let fail = 0
let skip = 0
let n = 0
const failures: string[] = []

function chk(name: string, cond: boolean, note = ''): void {
  n++
  if (cond) {
    pass++
    console.log(`  PASS db5D#${String(n).padStart(2, '0')} ${name}${note ? '  [' + note + ']' : ''}`)
  } else {
    fail++
    failures.push(name)
    console.log(`  FAIL db5D#${String(n).padStart(2, '0')} ${name}${note ? '  [' + note + ']' : ''}`)
  }
}
function skipChk(name: string, note = ''): void {
  n++
  skip++
  console.log(`  SKIP db5D#${String(n).padStart(2, '0')} ${name}${note ? '  [' + note + ']' : ''}`)
}

/* ------------------------------------------------------------------ */
/* shared mini-machinery                                               */
/* ------------------------------------------------------------------ */

type FD = { lhs: string[]; rhs: string[] }
type Row = Record<string, string | number | null>

function closure(attrs: Iterable<string>, fds: FD[]): Set<string> {
  const cl = new Set(attrs)
  let changed = true
  while (changed) {
    changed = false
    for (const fd of fds) {
      if (fd.lhs.every((a) => cl.has(a))) {
        for (const b of fd.rhs) if (!cl.has(b)) { cl.add(b); changed = true }
      }
    }
  }
  return cl
}

function allKeys(attrList: string[], fds: FD[]): string[][] {
  const nA = attrList.length
  const subsets: string[][] = []
  for (let mask = 1; mask < 1 << nA; mask++) {
    subsets.push(attrList.filter((_, i) => mask & (1 << i)))
  }
  subsets.sort((a, b) => a.length - b.length)
  const keys: string[][] = []
  for (const sub of subsets) {
    if (keys.some((k) => k.every((a) => sub.includes(a)))) continue
    if (closure(sub, fds).size === attrList.length) keys.push(sub)
  }
  return keys
}

const sameSet = (a: Set<string>, b: Set<string>): boolean =>
  a.size === b.size && [...a].every((x) => b.has(x))

/* the MVD swap checker: X ->-> Y holds iff for every pair of tuples t1,t2
   agreeing on X, both swapped tuples (t1[Y]+t2[Z]) and (t2[Y]+t1[Z]) are
   in the relation (Z = the complement of X∪Y). */
function mvdHolds(rows: Row[], x: string[], y: string[]): boolean {
  const attrs = Object.keys(rows[0])
  const z = attrs.filter((a) => !x.includes(a) && !y.includes(a))
  const present = new Set(rows.map((r) => attrs.map((a) => String(r[a])).join('\u0001')))
  const agree = (t1: Row, t2: Row): boolean => x.every((a) => String(t1[a]) === String(t2[a]))
  for (const t1 of rows) {
    for (const t2 of rows) {
      if (!agree(t1, t2)) continue
      for (const flip of [false, true]) {
        const s: Row = {}
        for (const a of x) s[a] = t1[a]
        for (const a of y) s[a] = (flip ? t2 : t1)[a]
        for (const a of z) s[a] = (flip ? t1 : t2)[a]
        if (!present.has(attrs.map((a) => String(s[a])).join('\u0001'))) return false
      }
    }
  }
  return true
}

function joinOn(rows: Row[], other: Row[], on: string): Row[] {
  const out: Row[] = []
  for (const r of rows) for (const o of other) {
    if (String(r[on]) === String(o[on])) out.push({ ...r, ...o })
  }
  return out
}

/* ------------------------------------------------------------------ */
/* THE PINNED WORLD (COMMON_SPEC verbatim — never invent a digit)      */
/* ------------------------------------------------------------------ */

const LEDGER_COLS = ['slip', 'mid', 'mname', 'mcity', 'ftitle', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on']
const LEDGER: Row[] = [
  { slip: 1, mid: 'm1', mname: 'Ana', mcity: 'Pune', ftitle: 'Sahib', fgenre: 'classic', fminutes: 141, hall: 'Alpha', hour: 6, seats: 120, cname: 'Meera', amount: 60, paid_on: '2026-03-03' },
  { slip: 2, mid: 'm2', mname: 'Bala', mcity: 'Delhi', ftitle: 'Ravan', fgenre: 'drama', fminutes: 128, hall: 'Beta', hour: 8, seats: 80, cname: 'Joseph', amount: 260, paid_on: '2026-03-06' },
  { slip: 3, mid: 'm3', mname: 'Cara', mcity: 'Pune', ftitle: 'Vastra', fgenre: 'drama', fminutes: 155, hall: 'Gamma', hour: 6, seats: 150, cname: 'Leela', amount: 70, paid_on: '2026-03-13' },
  { slip: 4, mid: 'm3', mname: 'Cara', mcity: 'Pune', ftitle: 'Ravan', fgenre: 'drama', fminutes: 128, hall: 'Beta', hour: 8, seats: 80, cname: 'Joseph', amount: 120, paid_on: '2026-03-13' },
  { slip: 5, mid: 'm4', mname: 'Divya', mcity: 'Nashik', ftitle: 'Sahib', fgenre: 'classic', fminutes: 141, hall: 'Alpha', hour: 6, seats: 120, cname: 'Meera', amount: 0, paid_on: '2026-03-12' },
]

const FD_SET: FD[] = [
  { lhs: ['mid'], rhs: ['mname', 'mcity'] },                    // F1
  { lhs: ['ftitle'], rhs: ['fgenre', 'fminutes'] },             // F2
  { lhs: ['hall'], rhs: ['seats', 'cname'] },                   // F3
  { lhs: ['mid', 'ftitle'], rhs: ['amount', 'paid_on', 'slip'] }, // F4
  { lhs: ['slip'], rhs: ['mid', 'ftitle'] },                    // F5
  { lhs: ['ftitle'], rhs: ['hall', 'hour'] },                   // F6 (the seasonal rule)
]

/* the BCNF schema the arc lands on (member2/film3/hallinfo/fee2) */
const MEMBER2: Row[] = [
  { mid: 'm1', mname: 'Ana', mcity: 'Pune' },
  { mid: 'm2', mname: 'Bala', mcity: 'Delhi' },
  { mid: 'm3', mname: 'Cara', mcity: 'Pune' },
  { mid: 'm4', mname: 'Divya', mcity: 'Nashik' },
  { mid: 'm5', mname: 'Esha', mcity: 'Delhi' },
  { mid: 'm6', mname: 'Farid', mcity: null },
]
const FILM3: Row[] = [
  { ftitle: 'Sahib', fgenre: 'classic', fminutes: 141, hall: 'Alpha', hour: 6 },
  { ftitle: 'Ravan', fgenre: 'drama', fminutes: 128, hall: 'Beta', hour: 8 },
  { ftitle: 'Vastra', fgenre: 'drama', fminutes: 155, hall: 'Gamma', hour: 6 },
]
const HALLINFO: Row[] = [
  { hall: 'Alpha', seats: 120, cname: 'Meera' },
  { hall: 'Beta', seats: 80, cname: 'Joseph' },
  { hall: 'Gamma', seats: 150, cname: 'Leela' },
]
const FEE2: Row[] = [
  { slip: 1, mid: 'm1', ftitle: 'Sahib', amount: 60, paid_on: '2026-03-03' },
  { slip: 2, mid: 'm2', ftitle: 'Ravan', amount: 260, paid_on: '2026-03-06' },
  { slip: 3, mid: 'm3', ftitle: 'Vastra', amount: 70, paid_on: '2026-03-13' },
  { slip: 4, mid: 'm3', ftitle: 'Ravan', amount: 120, paid_on: '2026-03-13' },
  { slip: 5, mid: 'm4', ftitle: 'Sahib', amount: 0, paid_on: '2026-03-12' },
]
const BCNF_TABLES: { name: string; attrs: string[]; rows: number }[] = [
  { name: 'member2', attrs: ['mid', 'mname', 'mcity'], rows: 4 },
  { name: 'film3', attrs: ['ftitle', 'fgenre', 'fminutes', 'hall', 'hour'], rows: 3 },
  { name: 'hallinfo', attrs: ['hall', 'seats', 'cname'], rows: 3 },
  { name: 'fee2', attrs: ['slip', 'mid', 'ftitle', 'amount', 'paid_on'], rows: 5 },
]

console.log('== bank M — the 4NF MVD echo: Ana\'s sheet ==')

/* M1 — the sheet: 2 phones x 2 companions = 4 rows */
const PHONES = ['555-0101', '555-0102'] // landline + mobile (shipped: two rows for m1)
const COMPS = ['Ria', 'Tavish']
const SHEET: Row[] = []
for (const p of PHONES) for (const c of COMPS) SHEET.push({ mid: 'm1', mname: 'Ana', phone: p, companion: c })
chk('M1 Ana\'s sheet forces 2 x 2 = 4 rows', SHEET.length === 4, '4 rows')

/* M2 — the cartesian signature: 4 distinct (phone, companion) co-occurrence pairs */
const coPairs = new Set(SHEET.map((r) => `${r.phone}-${r.companion}`))
chk('M2 the 4 co-occurrence pairs are distinct (each phone pairs each companion)',
  coPairs.size === 4 && PHONES.length * COMPS.length === 4, '4 pairs')

/* M3 — the true facts are exactly 2 + 2 = 4 */
const phoneFacts = new Set(SHEET.map((r) => `${r.mid}->${r.phone}`))
const compFacts = new Set(SHEET.map((r) => `${r.mid}->${r.companion}`))
chk('M3 the true facts are 2 phone + 2 companion = 4',
  phoneFacts.size === 2 && compFacts.size === 2 && phoneFacts.size + compFacts.size === 4, '2+2=4')

/* M4 — the sheet carries 8 fact cells and 4 unearned pairing claims */
const factCells = SHEET.length * 2
const pairingClaims = SHEET.length
chk('M4 the sheet carries 8 fact cells and states 4 pairing claims, none earned',
  factCells === 8 && pairingClaims === 4, '8 cells, 4 claims')

/* M5/M6 — both MVDs hold on the sheet (the swap checker) */
chk('M5 mid ->-> phone HOLDS on the sheet (swap test passes)', mvdHolds(SHEET, ['mid'], ['phone']))
chk('M6 mid ->-> companion HOLDS on the sheet (swap test passes)', mvdHolds(SHEET, ['mid'], ['companion']))

/* M7/M8 — the two FACT SETS are independent: same companions, different phones (and vice versa) */
const ixA = [{ mid: 'm1', phone: '555-0101', companion: 'Ria' }, { mid: 'm1', phone: '555-0102', companion: 'Ria' }]
const ixA2 = [{ mid: 'm1', phone: '555-0101', companion: 'Ria' }]
const compsA = (rs: Row[]) => new Set(rs.map((r) => String(r.companion)))
const phonesA = (rs: Row[]) => new Set(rs.map((r) => String(r.phone)))
chk('M7 same companion facts, different phone facts exist -> phone facts not derivable from companions',
  compsA(ixA).size === 1 && compsA(ixA2).size === 1 && compsA(ixA).size === compsA(ixA2).size
    && phonesA(ixA).size === 2 && phonesA(ixA2).size === 1 && phonesA(ixA).size !== phonesA(ixA2).size)
const ixB = [{ mid: 'm1', phone: '555-0101', companion: 'Ria' }]
const ixB2 = [{ mid: 'm1', phone: '555-0101', companion: 'Ria' }, { mid: 'm1', phone: '555-0101', companion: 'Tavish' }]
chk('M8 same phone facts, different companion facts exist -> companion facts not derivable from phones',
  phonesA(ixB).size === 1 && phonesA(ixB2).size === 1 && phonesA(ixB).size === phonesA(ixB2).size
    && compsA(ixB).size === 1 && compsA(ixB2).size === 2 && compsA(ixB).size !== compsA(ixB2).size)

/* M9 — the 4NF verdict: nontrivial MVD present, LHS not a superkey */
const sheetFDs: FD[] = [{ lhs: ['mid'], rhs: ['mname'] }]
const midClosure = closure(new Set(['mid']), sheetFDs)
const sheetAttrs = new Set(['mid', 'mname', 'phone', 'companion'])
const midIsSuperkey = midClosure.size === sheetAttrs.size
chk('M9 mid is NOT a superkey of member_sheet (mid+ = {mid, mname}) while a nontrivial MVD holds -> 4NF violated',
  !midIsSuperkey && midClosure.size === 2 && mvdHolds(SHEET, ['mid'], ['phone']), 'mid+ = 2 of 4')

/* M10 — the split: 2 + 2 = 4 rows, zero co-occurrence claims */
const MEMBER_PHONE = [{ mid: 'm1', phone: '555-0101' }, { mid: 'm1', phone: '555-0102' }]
const MEMBER_COMPANION = [{ mid: 'm1', name: 'Ria' }, { mid: 'm1', name: 'Tavish' }]
chk('M10 the split stores 2 + 2 = 4 rows with zero co-occurrence claims',
  MEMBER_PHONE.length + MEMBER_COMPANION.length === 4
  && MEMBER_PHONE.length === PHONES.length && MEMBER_COMPANION.length === COMPS.length
  && !('companion' in MEMBER_PHONE[0]) && !('phone' in MEMBER_COMPANION[0]), '2+2=4, 0 claims')

/* M11 — the split is lossless: the mid-join rebuilds the sheet exactly */
const rejoined = joinOn(MEMBER_PHONE as Row[], MEMBER_COMPANION as Row[], 'mid')
const rejoinedPairs = new Set(rejoined.map((r) => `${r.phone}-${r.name}`))
chk('M11 the split is lossless: member_phone JOIN member_companion on mid = the 4-row sheet exactly',
  rejoined.length === 4 && rejoinedPairs.size === 4
  && [...coPairs].every((p) => rejoinedPairs.has(p)), '4 = 4')

/* M12 — the arc closes: the split recovers the SHIPPED ch.4 tables */
const ch4Path = 'src/data/library/books/computer-science/database-management-systems/ch-04.ts'
const ch4 = existsSync(ch4Path) ? readFileSync(ch4Path, 'utf8') : ''
chk('M12 the arc closes: member_phone + companion keyed (mid, name) live in shipped ch-04',
  ch4.includes('member_phone') && ch4.includes('companion') && ch4.includes('(mid, name)'), 'ch-04 shipped')

/* M13 — the growth law: sheet rows multiply where facts merely add */
const growth: [number, number, number][] = []
for (const [k, m] of [[2, 2], [3, 2], [3, 3], [4, 4]] as [number, number][]) {
  growth.push([k * m, k + m, (k * m) / (k + m)])
}
chk('M13 growth law: rows k*m vs facts k+m = 4/4, 6/5, 9/6, 16/8 (ratio grows to 2.0)',
  growth[0][0] === 4 && growth[0][1] === 4 && growth[1][0] === 6 && growth[1][1] === 5
  && growth[2][0] === 9 && growth[2][1] === 6 && growth[3][0] === 16 && growth[3][1] === 8
  && Math.abs(growth[3][2] - 2.0) < 1e-9, '4/4 6/5 9/6 16/8')

console.log('== bank J — the 5NF sponsor-sheet witness ==')

/* the club's rule: a sponsorship (member, hall, sponsor) is listed iff ALL
   THREE pair-facts hold: the member volunteers at the hall, the hall
   carries the sponsor's banner, the sponsor deals with the member.
   The 9 pair facts the club knows: */
const PAIR_MH = [['m1', 'Beta'], ['m2', 'Alpha'], ['m2', 'Beta']]
const PAIR_HS = [['Beta', 's1'], ['Alpha', 's1'], ['Beta', 's2']]
const PAIR_MS = [['m1', 's1'], ['m2', 's1'], ['m2', 's2']]
const hasPair = (set: string[][], a: string, b: string) => set.some((p) => p[0] === a && p[1] === b)

/* J1 — the rule builds exactly 4 witnessed triples (the sheet) */
const SHEET5: string[][] = []
for (const [m, h] of PAIR_MH) for (const [h2, s] of PAIR_HS) {
  if (h !== h2) continue
  for (const [m2, s2] of PAIR_MS) if (m === m2 && s === s2) SHEET5.push([m, h, s])
}
const uniq5 = new Set(SHEET5.map((t) => t.join('|')))
chk('J1 the club rule witnesses exactly 4 sponsor triples', uniq5.size === 4 && SHEET5.length === 4,
  [...uniq5].map((t) => '(' + t.split('|').join(', ') + ')').join(' '))

/* J2 — the three projections hold 3 pair facts each (9 total) */
const projMH = new Set(SHEET5.map((t) => t[0] + '-' + t[1]))
const projHS = new Set(SHEET5.map((t) => t[1] + '-' + t[2]))
const projMS = new Set(SHEET5.map((t) => t[0] + '-' + t[2]))
chk('J2 the three projections hold 3 + 3 + 3 = 9 pair facts',
  projMH.size === 3 && projHS.size === 3 && projMS.size === 3, '3/3/3')

/* helper: pairwise join of two projections over a shared attribute index */
function joinPairOver(T: string[][], shared: number, i: number, j: number): Set<string> {
  const p1 = new Map<string, Set<string>>()
  const p2 = new Map<string, Set<string>>()
  for (const t of T) {
    if (!p1.has(t[shared])) p1.set(t[shared], new Set())
    p1.get(t[shared])!.add(t[i])
    if (!p2.has(t[shared])) p2.set(t[shared], new Set())
    p2.get(t[shared])!.add(t[j])
  }
  const out = new Set<string>()
  for (const [s, xs] of p1) for (const [s2, ys] of p2) {
    if (s !== s2) continue
    for (const xx of xs) for (const yy of ys) {
      const t: (string | null)[] = [null, null, null]
      t[shared] = s; t[i] = xx; t[j] = yy
      out.add(t.join('|'))
    }
  }
  return out
}
const T3 = [...uniq5].map((s) => s.split('|'))

/* J3-J5 — each pairwise join returns 5 rows with exactly one phantom */
const jM = joinPairOver(T3, 0, 1, 2) // over member: member-hall JOIN member-sponsor
const jH = joinPairOver(T3, 1, 0, 2) // over hall: hall-member JOIN hall-sponsor
const jS = joinPairOver(T3, 2, 0, 1) // over sponsor: sponsor-member JOIN sponsor-hall
const phantomM = [...jM].find((t) => !uniq5.has(t))
const phantomH = [...jH].find((t) => !uniq5.has(t))
const phantomS = [...jS].find((t) => !uniq5.has(t))
chk('J3 pairwise join over member = 5 rows; phantom (m2, Alpha, s2) — the (Alpha, s2) banner pair fact is absent',
  jM.size === 5 && phantomM === 'm2|Alpha|s2' && !hasPair(PAIR_HS, 'Alpha', 's2'), phantomM ?? '')
chk('J4 pairwise join over hall = 5 rows; phantom (m1, Beta, s2) — the (m1, s2) deal pair fact is absent',
  jH.size === 5 && phantomH === 'm1|Beta|s2' && !hasPair(PAIR_MS, 'm1', 's2'), phantomH ?? '')
chk('J5 pairwise join over sponsor = 5 rows; phantom (m1, Alpha, s1) — the (m1, Alpha) volunteer pair fact is absent',
  jS.size === 5 && phantomS === 'm1|Alpha|s1' && !hasPair(PAIR_MH, 'm1', 'Alpha'), phantomS ?? '')

/* J6 — the three-way join restores exactly the 4 witnessed rows */
function join3(T: string[][]): Set<string> {
  const out = new Set<string>()
  for (const mh of projMH) for (const hs of projHS) {
    const [m, h] = mh.split('-')
    const [h2, s] = hs.split('-')
    if (h !== h2) continue
    if (projMS.has(m + '-' + s)) out.add([m, h, s].join('|'))
  }
  return out
}
chk('J6 the three-way join restores exactly the 4 witnessed rows (lossless)',
  join3(T3).size === 4 && [...join3(T3)].every((t) => uniq5.has(t)), '4 = 4')

/* J7 — no pair suffices: all three pairwise joins miss the sheet */
chk('J7 no pair suffices (each pairwise join != the sheet) — three suffice: the JD\'s whole content',
  jM.size !== 4 && jH.size !== 4 && jS.size !== 4
  && ![...jM].every((t) => uniq5.has(t)) && ![...jH].every((t) => uniq5.has(t))
  && ![...jS].every((t) => uniq5.has(t)), '5/5/5 vs 4')

/* J8 — no nontrivial FD holds on the witness (the JD is not an FD in disguise) */
const fdViolated = (lhs: string, rhs: string): boolean => {
  const groups = new Map<string, Set<string>>()
  for (const t of T3) {
    const k = lhs === 'm' ? t[0] : lhs === 'h' ? t[1] : t[2]
    const v = rhs === 'm' ? t[0] : rhs === 'h' ? t[1] : t[2]
    if (!groups.has(k)) groups.set(k, new Set())
    groups.get(k)!.add(v)
  }
  return [...groups.values()].some((s) => s.size > 1)
}
chk('J8 no nontrivial FD holds on the sponsor witness (all six single-attribute determinations fail)',
  fdViolated('m', 'h') && fdViolated('m', 's') && fdViolated('h', 'm')
  && fdViolated('h', 's') && fdViolated('s', 'm') && fdViolated('s', 'h'), '6 of 6 fail')

/* J9 — the only candidate key is the full triple (every pair collides) */
const pairKeysCollide = (i: number, j: number): boolean => {
  const seen = new Map<string, Set<string>>()
  for (const t of T3) {
    const k = t[i] + '-' + t[j]
    const v = t[0] + '|' + t[1] + '|' + t[2]
    if (!seen.has(k)) seen.set(k, new Set())
    seen.get(k)!.add(v)
  }
  return [...seen.values()].some((s) => s.size > 1)
}
chk('J9 the only candidate key is the full triple (pairs (m,h), (h,s), (m,s) all collide; all 3 attrs prime)',
  pairKeysCollide(0, 1) && pairKeysCollide(1, 2) && pairKeysCollide(0, 2), 'key = the triple')

console.log('== bank S — the stopping rule, the arc, the VIEW ==')

/* S1-S3 — the stopping rule's three branches as boolean logic */
function stopVerdict(hasIndependentMvds: boolean, bcnfClean: boolean, preservesAll: boolean): string {
  if (hasIndependentMvds) return 'check-4NF'
  if (bcnfClean && preservesAll) return 'stop-at-BCNF'
  return 'stop-at-3NF'
}
const vLedger = stopVerdict(false, true, true)
const vCircle = stopVerdict(false, true, false)
const vAna = stopVerdict(true, false, true)
chk('S1 branch 1: the ledger (no MVDs, BCNF clean, 6 of 6 FDs preserved) -> STOP AT BCNF',
  vLedger === 'stop-at-BCNF', vLedger)
chk('S2 branch 2: the circle (no MVDs, BCNF clean, only 1 of 2 FDs preserved) -> STOP AT 3NF',
  vCircle === 'stop-at-3NF', vCircle)
chk('S3 branch 3: Ana\'s sheet (independent MVDs present) -> the 4NF CHECK, whatever else holds',
  vAna === 'check-4NF' && stopVerdict(true, true, true) === 'check-4NF', vAna)

/* S4 — the ledger's preservation census recomputed: 6 of 6 */
const bcnfAttrSets = BCNF_TABLES.map((t) => new Set(t.attrs))
let preserved = 0
for (const fd of FD_SET) {
  if (bcnfAttrSets.some((s) => fd.lhs.every((a) => s.has(a)) && fd.rhs.every((a) => s.has(a)))) preserved++
}
chk('S4 the ledger\'s BCNF projection preserves all 6 FDs (branch 1\'s witness)',
  preserved === 6, '6 of 6')

/* S5 — the circle's preservation census recomputed: 1 of 2 */
const R1 = new Set(['cid', 'genre'])
const R2 = new Set(['mid', 'cid'])
const circleFDs: FD[] = [
  { lhs: ['mid', 'genre'], rhs: ['cid'] },
  { lhs: ['cid'], rhs: ['genre'] },
]
let circlePreserved = 0
for (const fd of circleFDs) {
  if ([R1, R2].some((s) => fd.lhs.every((a) => s.has(a)) && fd.rhs.every((a) => s.has(a)))) circlePreserved++
}
chk('S5 the circle\'s BCNF split preserves 1 of 2 FDs (cid -> genre survives in R1; (mid, genre) -> cid is lost)',
  circlePreserved === 1 && R1.has('cid') && R1.has('genre') && !R2.has('genre'), '1 of 2')

/* S6 — the arc census: 13 attrs land as 3+5+3+5 */
const widths = BCNF_TABLES.map((t) => t.attrs.length)
const unionAttrs = new Set(BCNF_TABLES.flatMap((t) => t.attrs))
const ledgerAttrs = new Set(LEDGER_COLS)
chk('S6 the arc census: 13 ledger attrs land as 3 + 5 + 3 + 5 = 16 slots, union back to 13',
  widths.length === 4 && widths[0] === 3 && widths[1] === 5 && widths[2] === 3 && widths[3] === 5
  && widths.reduce((a, b) => a + b, 0) === 16 && sameSet(unionAttrs, ledgerAttrs), '3+5+3+5')

/* S7 — the door-desk VIEW: the 4-way join rebuilds the pinned ledger exactly */
const byMid = new Map(MEMBER2.map((r) => [String(r.mid), r]))
const byTitle = new Map(FILM3.map((r) => [String(r.ftitle), r]))
const byHall = new Map(HALLINFO.map((r) => [String(r.hall), r]))
const rebuilt: Row[] = []
for (const f of FEE2) {
  const mem = byMid.get(String(f.mid))!
  const film = byTitle.get(String(f.ftitle))!
  const hall = byHall.get(String(film.hall))!
  rebuilt.push({
    slip: f.slip, mid: f.mid, mname: mem.mname, mcity: mem.mcity,
    ftitle: f.ftitle, fgenre: film.fgenre, fminutes: film.fminutes,
    hall: film.hall, hour: film.hour, seats: hall.seats, cname: hall.cname,
    amount: f.amount, paid_on: f.paid_on,
  })
}
const rebuiltEq = rebuilt.length === LEDGER.length
  && rebuilt.every((r, i) => LEDGER_COLS.every((c) => String(r[c]) === String(LEDGER[i][c])))
chk('S7 the door-desk VIEW rebuilds the pinned 5 x 13 ledger with ZERO drift (the reversal is computed)',
  rebuiltEq, '5 x 13 rebuilt')

/* S8 — the denormalization census: the 17 fact-copies of the 8 copied columns */
const copiedCols = ['mname', 'mcity', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname']
const copies: Record<string, number> = {}
for (const c of copiedCols) {
  const distinct = new Set(LEDGER.map((r) => String(r[c]))).size
  copies[c] = LEDGER.length - distinct
}
const totalCopies = Object.values(copies).reduce((a, b) => a + b, 0)
chk('S8 the wide sheet\'s fact-copy census: city 2, name 1, genre 3, minutes 2, hall 2, hour 3, seats 2, caretaker 2 = 17',
  totalCopies === 17 && copies['mcity'] === 2 && copies['mname'] === 1 && copies['fgenre'] === 3
  && copies['fminutes'] === 2 && copies['hall'] === 2 && copies['hour'] === 3 && copies['seats'] === 2
  && copies['cname'] === 2, '17')

/* S9 — the update anomaly the VIEW avoids: Cara's move touches 2 ledger rows vs 1 BCNF row */
const caraLedgerRows = LEDGER.filter((r) => r.mid === 'm3').length
const anaLedgerRows = LEDGER.filter((r) => r.mid === 'm1').length
const caraBcnfRows = MEMBER2.filter((r) => r.mid === 'm3').length
const drifted = { r3: 'Mumbai', r4: 'Pune' } // a missed-row update leaves two cities for one member
chk('S9 Cara\'s city move touches 2 ledger rows (Ana\'s 1) vs 1 BCNF row; the missed-row drift is real',
  caraLedgerRows === 2 && anaLedgerRows === 1 && caraBcnfRows === 1
  && drifted.r3 !== drifted.r4, '2 vs 1')

/* S10 — the insert anomaly: unscheduled film 3 cells / 10 nulls; scheduled-no-fee 7 / 6; film3 row 5 / 0 */
const insertNulls = (filled: number) => LEDGER_COLS.length - filled
chk('S10 insert anomalies: unscheduled film fills 3 of 13 (10 null), scheduled-no-fee fills 7 (6 null); film3 takes the film in 5 cells, 0 null',
  insertNulls(3) === 10 && insertNulls(7) === 6 && FILM3 ? Object.keys(FILM3[0]).length === 5 : false, '3/10, 7/6, 5/0')

/* S11 — the delete anomaly: dropping slip 5 loses Nashik + Divya; BCNF keeps them */
const minusSlip5 = LEDGER.filter((r) => r.slip !== 5)
const citiesAfter = new Set(minusSlip5.map((r) => String(r.mcity)))
const namesAfter = new Set(minusSlip5.map((r) => String(r.mname)))
const sahibSurvives = minusSlip5.some((r) => r.ftitle === 'Sahib')
const bcnfKeepsM4 = MEMBER2.some((r) => r.mid === 'm4' && r.mcity === 'Nashik')
chk('S11 delete anomaly: dropping slip 5 loses the ONLY Nashik row and Divya\'s name; Sahib survives via slip 1; the BCNF member row never noticed',
  !citiesAfter.has('Nashik') && !namesAfter.has('Divya') && sahibSurvives && bcnfKeepsM4, 'Nashik lost')

/* S12 — the scaling law re-check: 13S vs 36+5S */
const ledgerCells = (s: number) => 13 * s
const bcnfCells = (s: number) => 36 + 5 * s
chk('S12 scaling: S=5 -> 65 vs 61; S=20 -> 260 vs 136; S=100 -> 1300 vs 536; per-new-slip 13/5 = 2.6x; crossover S = 4.5',
  ledgerCells(5) === 65 && bcnfCells(5) === 61 && ledgerCells(20) === 260 && bcnfCells(20) === 136
  && ledgerCells(100) === 1300 && bcnfCells(100) === 536
  && Math.abs(13 / 5 - 2.6) < 1e-9 && Math.abs(36 / 8 - 4.5) < 1e-9, '2.6x, crossover 4.5')

/* S13 — the seasonal probe re-priced: drop F6, add slip -> hall, hour */
const PROBE: FD[] = [
  FD_SET[0], FD_SET[1], FD_SET[2], FD_SET[3], FD_SET[4],
  { lhs: ['slip'], rhs: ['hall', 'hour'] },
]
const probeAttrs = LEDGER_COLS
const ftitlePlusProbe = closure(new Set(['ftitle']), PROBE)
const slipPlusProbe = closure(new Set(['slip']), PROBE)
const probeKeys = allKeys(probeAttrs, PROBE)
const probeKeySets = probeKeys.map((k) => [...k].sort().join(',')).sort()
const probePartials = PROBE.filter((fd) => {
  const key = new Set(['mid', 'ftitle'])
  return fd.lhs.length < 2 && fd.lhs.every((a) => key.has(a)) && fd.lhs.length < key.size
})
chk('S13 the seasonal probe: ftitle+ drops to 3, slip+ = 13 (the slip bridges), keys HOLD at two ({slip}, {mid, ftitle}), partials drop to 2',
  ftitlePlusProbe.size === 3 && slipPlusProbe.size === 13
  && probeKeys.length === 2 && probeKeySets.join(' ') === 'ftitle,mid slip'
  && probePartials.length === 2, 'ftitle+ = 3, keys 2, partials 2')

/* S14 — the 1NF anti-example echo: the packed cell defeats the equality search */
const packed: string = '555-0101, 555-0102'
const eqOnPacked = packed === '555-0102'
const eqOnSplit = MEMBER_PHONE.some((r) => r.phone === '555-0102')
chk('S14 the packed-phone cell defeats where phone = \'555-0102\'; the split\'s own row answers it',
  !eqOnPacked && eqOnSplit, 'packed fails, split answers')

/* ------------------------------------------------------------------ */
/* bank F — format floors against part-db5D.ts (conditional)           */
/* ------------------------------------------------------------------ */

const PART = 'docs/research/dbms-ch05-wip/part-db5D.ts'
const partExists = existsSync(PART)

const DLD = new Set(['#1e293b', '#64748b', '#334155', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])

function countWords(l: Lesson): number {
  const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length
  const clean = (s: string) => s.replace(/\$[^$]*\$/g, ' M ')
  let nW = 0
  for (const b of l.blocks) {
    switch (b.kind) {
      case 'para': case 'heading':
        nW += words(clean(b.text)); break
      case 'callout': nW += words(clean(b.title)) + words(clean(b.text)); break
      case 'terms':
        for (const t of b.items) nW += words(clean(t.term)) + words(clean(t.def)); break
      case 'equation': nW += b.note ? words(clean(b.note)) : 0; break
      case 'derivation':
        nW += words(clean(b.title)) + words(clean(b.statement))
        for (const s of b.steps) nW += words(clean(s.label)) + words(clean(s.explanation))
        nW += words(clean(b.result)); break
      case 'example':
        nW += words(clean(b.title))
        for (const s of b.steps) nW += words(clean(s))
        for (const f of b.figures ?? []) nW += words(clean(f.caption)); break
      case 'figure': nW += words(clean(b.caption)); break
      case 'image': nW += words(clean(b.caption)); break
      case 'table':
        nW += b.caption ? words(clean(b.caption)) : 0
        for (const h of b.head) nW += words(clean(h))
        for (const r of b.rows) for (const c of r) nW += words(clean(c)); break
      case 'list': for (const i of b.items) nW += words(clean(i)); break
      case 'quiz':
        for (const it of b.items) {
          nW += words(clean(it.q)) + words(clean(it.explain))
          for (const o of it.options) nW += words(clean(o))
        } break
      case 'exercises':
        for (const set of b.sets) for (const q of set.questions) {
          const sol = Array.isArray(q.solution) ? q.solution.join(' ') : q.solution
          nW += words(clean(q.q)) + words(clean(sol)) + (q.answer ? words(clean(q.answer)) : 0)
          for (const f of q.figures ?? []) nW += words(clean(f.caption))
        } break
      case 'formula': nW += words(clean(b.name)) + (b.note ? words(clean(b.note)) : 0); break
      case 'algorithm':
        nW += words(clean(b.title))
        for (const l of b.lines) nW += words(l.code) + (l.note ? words(l.note) : 0)
        nW += b.note ? words(clean(b.note)) : 0; break
    }
  }
  return nW
}

function svgAudit(svg: string): string[] {
  const errs: string[] = []
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)
  if (!vb) { errs.push('no viewBox'); return errs }
  const W = parseFloat(vb[1]); const H = parseFloat(vb[2])
  const inXY = (x: number, y: number, tag: string) => {
    if (!(x >= 8 && x <= W - 8 && y >= 8 && y <= H - 8)) errs.push(`${tag} out of margin x=${x} y=${y} (W=${W} H=${H})`)
  }
  for (const m of svg.matchAll(/<text[^>]*?x="(-?[\d.]+)" y="(-?[\d.]+)"/g)) inXY(parseFloat(m[1]), parseFloat(m[2]), 'text')
  for (const m of svg.matchAll(/font-size="([\d.]+)"/g)) if (parseFloat(m[1]) < 11) errs.push('font-size < 11: ' + m[1])
  for (const m of svg.matchAll(/<rect[^>]*?x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)) {
    const x = parseFloat(m[1]); const y = parseFloat(m[2]); const w = parseFloat(m[3]); const h = parseFloat(m[4])
    if (!(x >= 8 && x + w <= W - 8 && y >= 8 && y + h <= H - 8)) errs.push(`rect out of margin x=${x} y=${y} w=${w} h=${h}`)
  }
  for (const m of svg.matchAll(/<ellipse[^>]*?cx="(-?[\d.]+)" cy="(-?[\d.]+)" rx="([\d.]+)" ry="([\d.]+)"/g)) {
    const cx = parseFloat(m[1]); const cy = parseFloat(m[2]); const rx = parseFloat(m[3]); const ry = parseFloat(m[4])
    if (!(cx - rx >= 8 && cx + rx <= W - 8 && cy - ry >= 8 && cy + ry <= H - 8)) errs.push(`ellipse out of margin cx=${cx} cy=${cy}`)
  }
  for (const m of svg.matchAll(/<line[^>]*?x1="(-?[\d.]+)" y1="(-?[\d.]+)" x2="(-?[\d.]+)" y2="(-?[\d.]+)"/g)) {
    inXY(parseFloat(m[1]), parseFloat(m[2]), 'line'); inXY(parseFloat(m[3]), parseFloat(m[4]), 'line')
  }
  for (const m of svg.matchAll(/<polygon[^>]*?points="([^"]+)"/g)) {
    for (const pt of m[1].split(' ')) {
      const [x, y] = pt.split(',').map(Number)
      inXY(x, y, 'polygon')
    }
  }
  return errs
}

function collectStrings(l: Lesson): string[] {
  const out: string[] = []
  out.push(l.id, l.number, l.title, ...l.concepts)
  if (l.objectives) out.push(...l.objectives)
  for (const b of l.blocks) {
    switch (b.kind) {
      case 'para': case 'heading': out.push(b.text); break
      case 'callout': out.push(b.title, b.text); break
      case 'terms': for (const t of b.items) out.push(t.term, t.def); break
      case 'equation': if (b.note) out.push(b.note); break
      case 'derivation': out.push(b.title, b.statement, b.result); for (const s of b.steps) out.push(s.label, s.explanation); break
      case 'example': out.push(b.title, ...b.steps, ...(b.figures ?? []).map((f) => f.caption)); break
      case 'figure': case 'image': out.push(b.caption); break
      case 'table': if (b.caption) out.push(b.caption); out.push(...b.head, ...b.rows.flat()); break
      case 'list': out.push(...b.items); break
      case 'quiz': for (const it of b.items) out.push(it.q, ...it.options, it.explain); break
      case 'exercises': for (const s of b.sets) for (const q of s.questions) {
        out.push(q.q, ...(Array.isArray(q.solution) ? q.solution : [q.solution]), q.answer ?? '', ...(q.figures ?? []).map((f) => f.caption))
      } break
      case 'formula': out.push(b.name, b.note ?? ''); break
      case 'algorithm': out.push(b.title, ...b.lines.map((ln) => ln.code + ' ' + (ln.note ?? '')), b.note ?? ''); break
    }
  }
  return out.filter(Boolean)
}

function collectSvgs(l: Lesson): string[] {
  const out: string[] = []
  for (const b of l.blocks) {
    if (b.kind === 'figure') out.push(b.svg)
    if (b.kind === 'example' && b.figures) for (const f of b.figures) out.push(f.svg)
    if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) out.push(f.svg)
  }
  return out
}

if (partExists) {
  console.log('== bank F — format floors against part-db5D.ts ==')
  try {
    const mod = await import('./part-db5D' + '.ts')
    const l: Lesson = (mod as { lessonDb5D: Lesson }).lessonDb5D

    /* F1-F2 identity pins */
    chk('F1 the part file imports and exports lessonDb5D', !!l && typeof l === 'object', 'imported')
    chk('F2 identity pins: id db-when-to-stop-normalizing, number 5.4, title, prerequisites, sources',
      l.id === 'db-when-to-stop-normalizing' && l.number === '5.4'
      && l.title === 'When to Stop Normalizing'
      && JSON.stringify(l.prerequisites) === JSON.stringify(['db-normal-form-ladder', 'db-identification-craft'])
      && JSON.stringify([...(l.sources ?? [])].sort()) === JSON.stringify(['cs-db-gate-s9', 'cs-db-sks7e-ch7', 'cs-db-ugcnet-u4'])
      && l.concepts.length >= 5 && l.concepts.length <= 8, l.id)

    /* F3 quiz: 5 items, pinned key [3,2,0,4,4] */
    const quizBlocks = l.blocks.filter((b) => b.kind === 'quiz') as Extract<Lesson['blocks'][number], { kind: 'quiz' }>[]
    const quiz = quizBlocks[0]
    const key = quiz ? quiz.items.map((it) => it.answer) : []
    const keyOk = JSON.stringify(key) === JSON.stringify([3, 2, 0, 4, 4])
    const explainsOk = quiz ? quiz.items.every((it) => it.options.length === 5 && it.explain.trim().split(/\s+/).length >= 12) : false
    chk('F3 quiz: exactly 5 items with 5 options each, key == [3, 2, 0, 4, 4], explanations ≥ 12 words',
      quizBlocks.length === 1 && quiz.items.length === 5 && keyOk && explainsOk, 'key ' + JSON.stringify(key))

    /* F4 exercises: 15, levels 2/3/3/3/2/2, steps-array solutions */
    const exBlocks = l.blocks.filter((b) => b.kind === 'exercises') as { kind: 'exercises'; title?: string; sets: { level: string; questions: { q: string; solution: unknown; answer?: string }[] }[] }[]
    /* one level entry per QUESTION (the pinned 15-entry sequence), not per set */
    const levels = exBlocks.flatMap((b) => b.sets.flatMap((s) => s.questions.map(() => s.level)))
    const qCount = exBlocks.reduce((a, b) => a + b.sets.reduce((x, s) => x + s.questions.length, 0), 0)
    const levelSeq = ['L1', 'L1', 'L2', 'L2', 'L2', 'L3', 'L3', 'L3', 'L4', 'L4', 'L4', 'L5', 'L5', 'L6', 'L6']
    let solOk = true
    for (const b of exBlocks) for (const s of b.sets) for (const q of s.questions) {
      if (!Array.isArray(q.solution) || (q.solution as string[]).length < 3) solOk = false
      if (!q.answer || q.answer.trim().length < 5) solOk = false
    }
    chk('F4 exercises: 15 questions, levels exactly L1,L1,L2,L2,L2,L3,L3,L3,L4,L4,L4,L5,L5,L6,L6, every solution a ≥3-step array with an answer',
      qCount === 15 && JSON.stringify(levels) === JSON.stringify(levelSeq) && solOk, qCount + ' questions')

    /* F5 figures: >= 4 body + >= 3 solution, svg shape */
    const bodyFigs = l.blocks.filter((b) => b.kind === 'figure') as { svg: string; caption: string }[]
    const exFigs: string[] = []
    for (const b of l.blocks) {
      if (b.kind === 'example' && b.figures) for (const f of b.figures) exFigs.push(f.svg)
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) exFigs.push(f.svg)
    }
    const allSvgs = [...bodyFigs.map((f) => f.svg), ...exFigs]
    const svgShapeOk = allSvgs.length > 0 && allSvgs.every((s) =>
      s.includes('viewBox="0 0') && /aria-label="[^"]+"/.test(s) && s.includes('xmlns="http://www.w3.org/2000/svg"')
      && s.includes('font-family="ui-sans-serif, system-ui, sans-serif"')
      && (s.match(/<text/g) ?? []).length === (s.match(/font-family=/g) ?? []).length)
    chk('F5 figures: >= 4 body figures, >= 3 solution figures, every svg self-contained (viewBox, aria-label, xmlns, halo font on every text)',
      bodyFigs.length >= 4 && exFigs.length >= 3 && svgShapeOk, `${bodyFigs.length} body + ${exFigs.length} solution`)

    /* F6 palette + plain-text laws */
    const hexes = allSvgs.flatMap((s) => [...s.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase()))
    const paletteOk = hexes.length > 0 && hexes.every((h) => DLD.has(h))
    const plainOk = allSvgs.every((s) => !s.includes('$') && !s.includes('^'))
    const strings = collectStrings(l)
    const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u
    const noEmoji = strings.every((s) => !emoji.test(s))
    const src = readFileSync(PART, 'utf8')
    chk('F6 palette: every svg hex is one of the 11 DLD slate hexes; no $ or ^ in svg text; no emoji; no TODO',
      paletteOk && plainOk && noEmoji && !src.includes('TODO'), hexes.length + ' hex refs')

    /* F7 the word floor */
    const counted = countWords(l)
    chk('F7 counted words >= 6300', counted >= 6300, String(counted) + ' counted words')

    /* F8 svg margins + label floor */
    const marginErrs = allSvgs.flatMap((s, i) => svgAudit(s).map((e) => `svg${i + 1}: ${e}`))
    chk('F8 svg margins >= 8px on every element, every label >= 11px', marginErrs.length === 0, marginErrs.slice(0, 3).join(' | ') || 'all in bounds')

    /* F9 source hygiene: TeX double-backslashed, no lone backslash-letter, no caret anywhere */
    const loneBackslash = /(^|[^\\])\\[a-zA-Z]/.test(src)
    chk('F9 hygiene: no lone backslash-letter (TeX double-backslashed), no caret anywhere in the file',
      !loneBackslash && !src.includes('^'), 'clean')
  } catch (e) {
    for (const name of ['F1 import', 'F2 identity', 'F3 quiz', 'F4 exercises', 'F5 figures', 'F6 palette', 'F7 words', 'F8 margins', 'F9 hygiene']) {
      chk(name, false, String(e).slice(0, 120))
    }
  }
} else {
  console.log('== bank F — SKIPPED (part-db5D.ts not written yet; run again after it exists) ==')
  skipChk('F1 import', 'part file pending')
  skipChk('F2 identity', 'part file pending')
  skipChk('F3 quiz', 'part file pending')
  skipChk('F4 exercises', 'part file pending')
  skipChk('F5 figures', 'part file pending')
  skipChk('F6 palette', 'part file pending')
  skipChk('F7 words', 'part file pending')
  skipChk('F8 margins', 'part file pending')
  skipChk('F9 hygiene', 'part file pending')
}

/* ------------------------------------------------------------------ */
console.log('')
console.log(`CENSUS: ${pass} PASS / ${fail} FAIL / ${skip} SKIP of ${n} checks`)
if (failures.length) console.log('  failed: ' + failures.join(', '))
process.exit(fail === 0 ? 0 : 1)
