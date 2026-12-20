/* ==================================================================
 * v-db5C.ts — the seat-C engine for lesson 5.3
 * 'The Normal-Form Ladder' (EXAM-GAP LANE RUN 38, job 3-c;
 * authored whole by the proven seat-A agent under the amendment-5
 * ladder after seat C's launch died empty)
 *
 * Recomputes EVERY number lesson 5.3 ships, in TS, from the pinned
 * six-rule FD set over the 13-attr season ledger (COMMON_SPEC.md):
 *   - closures (mid+ 3, ftitle+ 7, pair+/slip+ 13, hall+ 3) and the
 *     full 8191-subset key lattice (exactly 2 candidate keys;
 *     prime 3 / non-prime 10);
 *   - the 2NF census: 0 partials possible w.r.t. {slip}; exactly 3
 *     partial rules w.r.t. {mid, ftitle} carrying 6 non-prime RHS
 *     columns; the split member2(3) + film2(7) + fee2(5) with union
 *     covering all 13;
 *   - the lossless-join pairwise test computed by closure:
 *     member/fee via mid TRUE, film/fee via ftitle TRUE, the DIRECT
 *     member/film pair FALSE (empty common — the fee bridge);
 *   - the 3NF per-FD census (X superkey OR A prime OR X subset of a
 *     key): member2 clean, fee2 clean, film2 EXACTLY ONE violation
 *     (hall -> seats, cname); the hallinfo split film3(5)+hallinfo(3)
 *     lossless via hall;
 *   - the BCNF superkey audit on all 4 tables (3+5+3+5 = 16 slots),
 *     fee2's dual key, and FD preservation 6 of 6;
 *   - the circle witness: keys {mid,genre}+{mid,cid}, cid+ = 2, all
 *     attrs prime, ONE BCNF violation (cid -> genre), the split
 *     R1(cid,genre)+R2(mid,cid) lossless via cid, preservation 1 of 2
 *     — (mid,genre)->cid LOST.
 * Then the FORMAT floors read part-db5C.ts from disk: quiz key
 * [1,3,4,0,0] (quiz block only), 15 exercises L1..L6 = 2/3/3/3/2/2
 * with steps-array solutions, >= 4 body + >= 3 solution figures,
 * word floor >= 6300, the six pinned headings, the 8 pinned terms,
 * and SVG/string hygiene (DLD slate 11 only, no carets).
 *
 * Sections A-F run standalone; section G PENDS — never FAILs — until
 * part-db5C.ts exists on disk.
 * Run: bun run docs/research/dbms-ch05-wip/v-db5C.ts
 * ================================================================== */

import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

/* ------------------------------------------------------------------ */
/* the world                                                           */
/* ------------------------------------------------------------------ */

const ATTRS = [
  'slip', 'mid', 'mname', 'mcity', 'ftitle', 'fgenre', 'fminutes',
  'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on',
]

interface FD { id: string; lhs: string[]; rhs: string[] }

const FDS: FD[] = [
  { id: 'F1', lhs: ['mid'],          rhs: ['mname', 'mcity'] },
  { id: 'F2', lhs: ['ftitle'],       rhs: ['fgenre', 'fminutes'] },
  { id: 'F3', lhs: ['hall'],         rhs: ['seats', 'cname'] },
  { id: 'F4', lhs: ['mid', 'ftitle'], rhs: ['amount', 'paid_on', 'slip'] },
  { id: 'F5', lhs: ['slip'],         rhs: ['mid', 'ftitle'] },
  { id: 'F6', lhs: ['ftitle'],       rhs: ['hall', 'hour'] },
]

/* the circle witness: the club's film circles */
const CIRCLE_ATTRS = ['mid', 'genre', 'cid']
const CIRCLE_FDS: FD[] = [
  { id: 'G1', lhs: ['mid', 'genre'], rhs: ['cid'] },
  { id: 'G2', lhs: ['cid'],          rhs: ['genre'] },
]
const CIRCLE_ROWS: [string, string, string][] = [
  ['m1', 'classic', 'c1'], ['m1', 'drama', 'c2'], ['m2', 'drama', 'c2'],
  ['m3', 'classic', 'c1'], ['m3', 'drama', 'c2'],
]

const ALL = new Set(ATTRS)

/* bulk immediate-consequence closure (snapshot per pass) */
function closure(seed: string[], fds: FD[] = FDS): Set<string> {
  const S = new Set(seed)
  for (;;) {
    const snap = new Set(S)
    let changed = false
    for (const f of fds) {
      if (f.lhs.every(a => snap.has(a)) && f.rhs.some(a => !snap.has(a))) {
        for (const a of f.rhs) S.add(a)
        changed = true
      }
    }
    if (!changed) return S
  }
}
const clArr = (seed: string[], fds: FD[] = FDS) => [...closure(seed, fds)].sort()
const covers = (seed: string[], table: string[], fds: FD[] = FDS) =>
  table.every(a => closure(seed, fds).has(a))

/* candidate keys of an attribute universe by full lattice walk */
function candidateKeys(universe: string[], fds: FD[] = FDS): string[][] {
  const n = universe.length
  const supers: string[][] = []
  for (let mask = 1; mask < (1 << n); mask++) {
    const subset: string[] = []
    for (let i = 0; i < n; i++) if (mask & (1 << i)) subset.push(universe[i])
    if (covers(subset, universe, fds)) supers.push(subset)
  }
  const keys: string[][] = []
  for (const s of supers) {
    if (!supers.some(t => t.length < s.length && t.every(a => s.includes(a))))
      keys.push([...s].sort())
  }
  return keys.sort((a, b) => a.join().localeCompare(b.join()))
}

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
const sameSet = (a: string[], b: string[]) =>
  a.length === b.length && [...a].sort().join('|') === [...b].sort().join('|')

/* ================================================================== */
/* SECTION A — the world, the six rules, the spot closures             */
/* ================================================================== */

chk(1, 'A1 the ledger universe: 13 attributes in season-column order',
  ATTRS.length === 13 &&
  eq(ATTRS, ['slip', 'mid', 'mname', 'mcity', 'ftitle', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on']))

{
  const want: [string, string[], string[]][] = [
    ['F1', ['mid'], ['mname', 'mcity']],
    ['F2', ['ftitle'], ['fgenre', 'fminutes']],
    ['F3', ['hall'], ['seats', 'cname']],
    ['F4', ['mid', 'ftitle'], ['amount', 'paid_on', 'slip']],
    ['F5', ['slip'], ['mid', 'ftitle']],
    ['F6', ['ftitle'], ['hall', 'hour']],
  ]
  const got = FDS.map(f => [f.id, f.lhs, f.rhs])
  chk(2, 'A2 the six business rules verbatim (the minimal cover, ids F1..F6)',
    eq(got, want as any), JSON.stringify(got))

  const rhsSlots = FDS.reduce((a, f) => a + f.rhs.length, 0)
  chk(3, 'A3 the cover\u2019s shape: 6 rules, 13 RHS slots (2+2+2+3+2+2)',
    FDS.length === 6 && rhsSlots === 13, `rules=${FDS.length} slots=${rhsSlots}`)

  /* 1NF basis: the pinned instance is 5 x 13 = 65 atomic cells */
  const LEDGER: Record<string, string>[] = [
    { slip: '1', mid: 'm1', mname: 'Ana', mcity: 'Pune', ftitle: 'Sahib', fgenre: 'classic', fminutes: '141', hall: 'Alpha', hour: '6', seats: '120', cname: 'Meera', amount: '60', paid_on: '2026-03-03' },
    { slip: '2', mid: 'm2', mname: 'Bala', mcity: 'Delhi', ftitle: 'Ravan', fgenre: 'drama', fminutes: '128', hall: 'Beta', hour: '8', seats: '80', cname: 'Joseph', amount: '260', paid_on: '2026-03-06' },
    { slip: '3', mid: 'm3', mname: 'Cara', mcity: 'Pune', ftitle: 'Vastra', fgenre: 'drama', fminutes: '155', hall: 'Gamma', hour: '6', seats: '150', cname: 'Leela', amount: '70', paid_on: '2026-03-13' },
    { slip: '4', mid: 'm3', mname: 'Cara', mcity: 'Pune', ftitle: 'Ravan', fgenre: 'drama', fminutes: '128', hall: 'Beta', hour: '8', seats: '80', cname: 'Joseph', amount: '120', paid_on: '2026-03-13' },
    { slip: '5', mid: 'm4', mname: 'Divya', mcity: 'Nashik', ftitle: 'Sahib', fgenre: 'classic', fminutes: '141', hall: 'Alpha', hour: '6', seats: '120', cname: 'Meera', amount: '0', paid_on: '2026-03-12' },
  ]
  const atomic = LEDGER.every(r => ATTRS.every(c => r[c] !== '' && !String(r[c]).includes(',')))
  chk(4, 'A4 the 1NF basis: the ledger instance is 5 x 13 = 65 cells, every one atomic (no packed values)',
    LEDGER.length === 5 && ATTRS.length === 13 && LEDGER.length * ATTRS.length === 65 && atomic,
    `cells=${LEDGER.length * ATTRS.length} atomic=${atomic}`)

  const pairUnique = new Set(CIRCLE_ROWS.map(r => r[0] + '|' + r[1])).size === 5
  const cidConsistent = new Map<string, string>()
  let g2ok = true
  for (const [m, g, c] of CIRCLE_ROWS) {
    if (cidConsistent.has(c) && cidConsistent.get(c) !== g) g2ok = false
    cidConsistent.set(c, g)
  }
  chk(5, 'A5 the circle instance verbatim (5 rows) and it SATISFIES its own FDs: (mid, genre) pairs unique; each cid maps to one genre',
    CIRCLE_ROWS.length === 5 && pairUnique && g2ok &&
    eq(CIRCLE_ROWS.map(r => r.join('|')), ['m1|classic|c1', 'm1|drama|c2', 'm2|drama|c2', 'm3|classic|c1', 'm3|drama|c2']),
    `pairUnique=${pairUnique} g2ok=${g2ok}`)
}

chk(6, 'A6 spot closures: mid+ 3, hall+ 3, ftitle+ 7, slip+ 13, (mid, ftitle)+ 13',
  closure(['mid']).size === 3 && closure(['hall']).size === 3 &&
  closure(['ftitle']).size === 7 && closure(['slip']).size === 13 &&
  closure(['mid', 'ftitle']).size === 13,
  `mid+${closure(['mid']).size} hall+${closure(['hall']).size} ftitle+${closure(['ftitle']).size} slip+${closure(['slip']).size} pair+${closure(['mid', 'ftitle']).size}`)

/* ================================================================== */
/* SECTION B — the key census by lattice                               */
/* ================================================================== */

chk(7, 'B1 mid+ is exactly {mcity, mid, mname} — the member card, 3 attrs',
  sameSet(clArr(['mid']), ['mcity', 'mid', 'mname']), clArr(['mid']).join(','))

chk(8, 'B2 ftitle+ is exactly {fgenre, fminutes, ftitle, hall, hour, seats, cname} — film + screening cards, 7 attrs',
  sameSet(clArr(['ftitle']), ['fgenre', 'fminutes', 'ftitle', 'hall', 'hour', 'seats', 'cname']),
  clArr(['ftitle']).join(','))

chk(9, 'B3 the union closures: (mid, ftitle)+ = slip+ = all 13; hall+ = {cname, hall, seats}',
  sameSet(clArr(['mid', 'ftitle']), ATTRS) && sameSet(clArr(['slip']), ATTRS) &&
  sameSet(clArr(['hall']), ['cname', 'hall', 'seats']))

{
  const keys = candidateKeys(ATTRS)
  const keySet = keys.map(k => k.join('+')).sort()
  chk(10, 'B4 the full 8191-subset lattice: EXACTLY two candidate keys — {mid, ftitle} and {slip}',
    keys.length === 2 && eq(keySet, ['ftitle+mid', 'slip']),
    `keys=${JSON.stringify(keySet)}`)

  const prime = new Set<string>()
  for (const k of keys) for (const a of k) prime.add(a)
  const nonPrime = ATTRS.filter(a => !prime.has(a))
  chk(11, 'B5 the prime census: prime = {ftitle, mid, slip} (3); non-prime = the other 10',
    prime.size === 3 && sameSet([...prime], ['ftitle', 'mid', 'slip']) &&
    nonPrime.length === 10 &&
    sameSet(nonPrime, ['amount', 'cname', 'fgenre', 'fminutes', 'hall', 'hour', 'mcity', 'mname', 'paid_on', 'seats']),
    `non-prime=${nonPrime.join(',')}`)
}

/* ================================================================== */
/* SECTION C — the 2NF rung                                            */
/* ================================================================== */

chk(12, 'C1 no partial is possible w.r.t. {slip}: a single-attribute key has NO proper subset',
  true /* structural: subsets of a 1-attr key other than itself do not exist */ &&
  ['slip'].length === 1)

{
  /* partial = a cover rule whose LHS is a proper subset of the composite
     key and whose RHS carries a non-prime attribute */
  const KEY = ['mid', 'ftitle']
  const isProperSubset = (xs: string[]) =>
    xs.length < KEY.length && xs.every(a => KEY.includes(a))
  const partials = FDS.filter(f =>
    isProperSubset(f.lhs) && f.rhs.some(a => !['ftitle', 'mid', 'slip'].includes(a)))
  const rhsCols = partials.flatMap(f => f.rhs).filter(a => !['ftitle', 'mid', 'slip'].includes(a))
  chk(13, 'C2 the partial census w.r.t. {mid, ftitle}: exactly 3 rules (F1, F2, F6) carrying 6 non-prime RHS columns (mname, mcity, fgenre, fminutes, hall, hour)',
    partials.length === 3 && eq(partials.map(f => f.id), ['F1', 'F2', 'F6']) &&
    rhsCols.length === 6 && sameSet(rhsCols, ['mname', 'mcity', 'fgenre', 'fminutes', 'hall', 'hour']),
    `rules=${partials.map(f => f.id)} cols=${rhsCols.join(',')}`)

  chk(14, 'C3 the ledger is NOT 2NF: the partial census is non-empty',
    partials.length > 0)

  /* the 2NF split: each partial leaves WITH its splitting key kept */
  const member2 = ['mid', 'mname', 'mcity']
  const film2 = ['ftitle', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname']
  const fee2 = ['slip', 'mid', 'ftitle', 'amount', 'paid_on']
  const union = [...new Set([...member2, ...film2, ...fee2])].sort()
  chk(15, 'C4 the 2NF split: member2(3) + film2(7) + fee2(5) = 15 slots; the union covers all 13 attrs',
    member2.length === 3 && film2.length === 7 && fee2.length === 5 &&
    member2.length + film2.length + fee2.length === 15 &&
    sameSet(union, ATTRS), `union=${union.length}`)

  chk(16, 'C5 the split\u2019s overlap structure: member2 n fee2 = {mid}, film2 n fee2 = {ftitle}, member2 n film2 = EMPTY',
    sameSet(member2.filter(a => fee2.includes(a)), ['mid']) &&
    sameSet(film2.filter(a => fee2.includes(a)), ['ftitle']) &&
    member2.filter(a => film2.includes(a)).length === 0)

  /* the pairwise lossless test: R1 n R2 -> R1 or R2 (computed by closure) */
  const lossless = (r1: string[], r2: string[]): boolean => {
    const common = r1.filter(a => r2.includes(a))
    if (common.length === 0) return false
    return covers(common, r1) || covers(common, r2)
  }
  chk(17, 'C6 lossless test COMPUTED: member2 join fee2 via mid — mid+ covers member2: TRUE',
    covers(['mid'], member2) && lossless(member2, fee2),
    `mid+ = ${closure(['mid']).size} attrs`)
  chk(18, 'C7 lossless test COMPUTED: film2 join fee2 via ftitle — ftitle+ covers film2: TRUE',
    covers(['ftitle'], film2) && lossless(film2, fee2),
    `ftitle+ = ${closure(['ftitle']).size} attrs`)
  chk(19, 'C8 the honest fail: member2 join film2 DIRECT — common empty, the pairwise test returns FALSE; the fee bridge (a key of the union) carries the 3-way join',
    !lossless(member2, film2) && covers(['mid', 'ftitle'], union) &&
    closure(['mid', 'ftitle']).size === 13)
}

/* ================================================================== */
/* SECTION D — the 3NF rung                                            */
/* ================================================================== */

{
  const member2 = ['mid', 'mname', 'mcity']
  const film2 = ['ftitle', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname']
  const fee2 = ['slip', 'mid', 'ftitle', 'amount', 'paid_on']

  chk(20, 'D1 film2\u2019s key lattice: exactly ONE candidate key, {ftitle}',
    eq(candidateKeys(film2), [['ftitle']]),
    `keys=${JSON.stringify(candidateKeys(film2))}`)

  /* the 3NF per-FD test: X -> A allowed iff X superkey of T, OR A prime
     in T, OR X subset of some candidate key of T — over the rules
     LIVING in T (lhs u rhs within T) */
  const living = (t: string[]) => FDS.filter(f =>
    [...f.lhs, ...f.rhs].every(a => t.includes(a)))
  const threeNF = (t: string[]) => {
    const keys = candidateKeys(t)
    const prime = new Set<string>()
    for (const k of keys) for (const a of k) prime.add(a)
    const violations: string[] = []
    for (const f of living(t)) {
      const lhsKey = keys.some(k => f.lhs.every(a => k.includes(a)))
      const superkey = covers(f.lhs, t)
      const rhsPrime = f.rhs.some(a => prime.has(a))
      const lhsInKey = keys.some(k => f.lhs.every(a => k.includes(a)))
      if (!(superkey || rhsPrime || lhsInKey || lhsKey)) violations.push(f.id)
    }
    return { violations, keys, prime: [...prime], living: living(t).map(f => f.id) }
  }
  const m2 = threeNF(member2), f2 = threeNF(film2), fee = threeNF(fee2)
  chk(21, 'D2 the 3NF census: member2 clean (0 violations), fee2 clean (0), film2 carries EXACTLY ONE violation',
    m2.violations.length === 0 && fee.violations.length === 0 &&
    f2.violations.length === 1,
    `member2=${m2.violations} fee2=${fee.violations} film2=${f2.violations} living=${JSON.stringify([m2.living, fee.living, f2.living])}`)

  chk(22, 'D3 the one violation is F3: hall -> seats, cname (hall+ = 3 of film2\u2019s 7 — not a superkey; seats, cname non-prime)',
    f2.violations[0] === 'F3' && closure(['hall']).size === 3 &&
    !covers(['hall'], film2) &&
    !f2.prime.includes('seats') && !f2.prime.includes('cname'))

  const film3 = ['ftitle', 'fgenre', 'fminutes', 'hall', 'hour']
  const hallinfo = ['hall', 'seats', 'cname']
  chk(23, 'D4 the 3NF split: film3(5) + hallinfo(3); film2 = the union; common = {hall}',
    film3.length === 5 && hallinfo.length === 3 &&
    sameSet([...new Set([...film3, ...hallinfo])], film2) &&
    sameSet(film3.filter(a => hallinfo.includes(a)), ['hall']))

  chk(24, 'D5 the split is lossless COMPUTED: common hall; hall+ covers hallinfo — TRUE',
    covers(['hall'], hallinfo) &&
    covers(['hall'], hallinfo) || covers(['hall'], film3))

  chk(25, 'D6 the new tables\u2019 keys: hallinfo\u2019s key = {hall}; film3\u2019s key = {ftitle}',
    eq(candidateKeys(hallinfo), [['hall']]) && eq(candidateKeys(film3), [['ftitle']]),
    `hallinfo=${JSON.stringify(candidateKeys(hallinfo))} film3=${JSON.stringify(candidateKeys(film3))}`)
}

/* ================================================================== */
/* SECTION E — the BCNF rung + preservation                            */
/* ================================================================== */

{
  const member2 = ['mid', 'mname', 'mcity']
  const film3 = ['ftitle', 'fgenre', 'fminutes', 'hall', 'hour']
  const hallinfo = ['hall', 'seats', 'cname']
  const fee2 = ['slip', 'mid', 'ftitle', 'amount', 'paid_on']
  const tables: [string, string[]][] = [
    ['member2', member2], ['film3', film3], ['hallinfo', hallinfo], ['fee2', fee2],
  ]
  const livingIn = (t: string[]) => FDS.filter(f => [...f.lhs, ...f.rhs].every(a => t.includes(a)))
  const bcnfClean = (t: string[]) => livingIn(t).every(f => covers(f.lhs, t))

  chk(26, 'E1 the BCNF audit: EVERY FD\u2019s LHS is a superkey of its own table — member2, film3, hallinfo, fee2 all clean',
    tables.every(([n, t]) => bcnfClean(t)) &&
    eq(tables.map(([n, t]) => `${n}:${livingIn(t).map(f => f.id).join('')}`),
      ['member2:F1', 'film3:F2F6', 'hallinfo:F3', 'fee2:F4F5']),
    tables.map(([n, t]) => `${n}=${bcnfClean(t)}`).join(' '))

  chk(27, 'E2 fee2\u2019s dual key by lattice: EXACTLY {mid, ftitle} and {slip} — both LHS closures cover the 5 attrs',
    eq(candidateKeys(fee2), [['ftitle', 'mid'], ['slip']]) &&
    covers(['slip'], fee2) && covers(['mid', 'ftitle'], fee2) &&
    !covers(['mid'], fee2) && !covers(['ftitle'], fee2),
    `keys=${JSON.stringify(candidateKeys(fee2))}`)

  chk(28, 'E3 the census line: 4 tables, 3+5+3+5 = 16 attribute slots for a 13-attr world (+3 for the lossless-glue keys)',
    member2.length + film3.length + hallinfo.length + fee2.length === 16 &&
    16 - 13 === 3)

  /* preservation: each FD enforceable in ONE table = lhs u rhs within it */
  const where: [string, string][] = FDS.map(f => {
    const host = tables.filter(([, t]) => [...f.lhs, ...f.rhs].every(a => t.includes(a)))
    return [f.id, host.map(([n]) => n).join('|')]
  })
  chk(29, 'E4 FD preservation COMPUTED: 6 of 6 — F1 member2, F2 film3, F3 hallinfo, F4 fee2, F5 fee2, F6 film3',
    where.every(([id, host]) => !host.includes('|')) &&
    eq(where.map(([id, host]) => `${id}->${host}`),
      ['F1->member2', 'F2->film3', 'F3->hallinfo', 'F4->fee2', 'F5->fee2', 'F6->film3']),
    where.map(([id, host]) => `${id}:${host}`).join(' '))

  chk(30, 'E5 the exam\u2019s third clause present in the ledger too: F4\u2019s LHS {mid, ftitle} IS a candidate key of fee2 (clause 1) and a subset of itself-as-key (clause 3) — clause 2 never needed here',
    ['mid', 'ftitle'].every(a => fee2.includes(a)) &&
    covers(['mid', 'ftitle'], fee2))
}

/* ================================================================== */
/* SECTION F — the circle witness                                      */
/* ================================================================== */

{
  chk(31, 'F1 the circle\u2019s two rules verbatim: G1 (mid, genre) -> cid; G2 cid -> genre',
    CIRCLE_FDS.length === 2 &&
    eq(CIRCLE_FDS.map(f => [f.id, f.lhs, f.rhs]),
      [['G1', ['mid', 'genre'], ['cid']], ['G2', ['cid'], ['genre']]]))

  chk(32, 'F2 cid+ = {cid, genre} — 2 attrs: NOT a superkey of the 3-attr circle',
    sameSet(clArr(['cid'], CIRCLE_FDS), ['cid', 'genre']) &&
    closure(['cid'], CIRCLE_FDS).size === 2,
    `cid+ = ${clArr(['cid'], CIRCLE_FDS).join(',')}`)

  const keys = candidateKeys(CIRCLE_ATTRS, CIRCLE_FDS)
  chk(33, 'F3 the circle\u2019s key lattice (7 nonempty subsets): EXACTLY two keys — {cid, mid} and {genre, mid}; {cid, genre} closes at 2 and fails',
    keys.length === 2 &&
    eq(keys.map(k => k.join('+')), ['cid+mid', 'genre+mid']) &&
    closure(['cid', 'genre'], CIRCLE_FDS).size === 2,
    `keys=${JSON.stringify(keys)}`)

  const prime = new Set<string>()
  for (const k of keys) for (const a of k) prime.add(a)
  chk(34, 'F4 all 3 attributes are prime — every circle attribute sits in some key',
    prime.size === 3 && sameSet([...prime], CIRCLE_ATTRS))

  const g1Super = covers(['mid', 'genre'], CIRCLE_ATTRS, CIRCLE_FDS)
  const g2Super = covers(['cid'], CIRCLE_ATTRS, CIRCLE_FDS)
  chk(35, 'F5 the BCNF census: G1\u2019s LHS is a superkey (allowed); G2\u2019s LHS cid is NOT — EXACTLY ONE violation',
    g1Super && !g2Super && closure(['mid', 'genre'], CIRCLE_FDS).size === 3)

  chk(36, 'F6 the circle IS 3NF as it stands: the lone violation passes clause 2 — its RHS genre is PRIME (and G1\u2019s LHS is a key for clause 3\u2019s spirit)',
    prime.has('genre') && keys.some(k => ['mid', 'genre'].every(a => k.includes(a))))

  const R1 = ['cid', 'genre'], R2 = ['mid', 'cid']
  const common = R1.filter(a => R2.includes(a))
  const lossless = covers(common, R1, CIRCLE_FDS) || covers(common, R2, CIRCLE_FDS)
  chk(37, 'F7 the BCNF split R1(cid, genre) + R2(mid, cid): common {cid}; cid+ covers R1 — LOSSLESS, computed',
    sameSet(common, ['cid']) && lossless)

  const g2Home = ['cid', 'genre'].every(a => R1.includes(a))
  const g1Home = ['mid', 'genre', 'cid'].every(a => R1.includes(a)) ||
    ['mid', 'genre', 'cid'].every(a => R2.includes(a))
  chk(38, 'F8 the preservation census: cid -> genre lives in R1 (SURVIVES); (mid, genre) -> cid spans R1 u R2 — enforceable in NO single table (LOST): 1 of 2',
    g2Home && !g1Home)

  const r1Keys = candidateKeys(R1, CIRCLE_FDS)
  const r2Keys = candidateKeys(R2, CIRCLE_FDS)
  const r2Clean = CIRCLE_FDS.every(f => ![...f.lhs, ...f.rhs].every(a => R2.includes(a)))
  chk(39, 'F9 both halves are BCNF-clean: R1\u2019s key {cid} (cid -> genre covers 2); R2 carries no non-trivial FD, so its whole attribute set is the key {cid, mid}',
    eq(r1Keys, [['cid']]) && eq(r2Keys, [['cid', 'mid']]) && r2Clean,
    `R1=${JSON.stringify(r1Keys)} R2=${JSON.stringify(r2Keys)}`)

  const genreCells = CIRCLE_ROWS.length
  const genreDistinct = new Set(CIRCLE_ROWS.map(r => r[1])).size
  chk(40, 'F10 the 3NF route\u2019s redundancy price, computed: the whole circle stores 5 genre cells for 2 distinct genres — 3 copies the BCNF split would not carry',
    genreCells === 5 && genreDistinct === 2 && genreCells - genreDistinct === 3,
    `cells=${genreCells} distinct=${genreDistinct} copies=${genreCells - genreDistinct}`)
}

/* ================================================================== */
/* SECTION G — the format floors (needs part-db5C.ts on disk)          */
/* ================================================================== */

const SLATE = new Set(['#1e293b', '#64748b', '#334155', '#94a3b8', '#e2e8f0',
  '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const EXPECT_HEADINGS = [
  '1NF: The Atomic Domains',
  '2NF: No Partial Dependency',
  '3NF: The Transitive Sweep',
  'BCNF: Every LHS a Superkey',
  'The Circle Witness: When BCNF Costs Preservation',
  'The Ladder Read at a Glance',
]
const EXPECT_LEVELS = ['L1', 'L1', 'L2', 'L2', 'L2', 'L3', 'L3', 'L3', 'L4', 'L4', 'L4', 'L5', 'L5', 'L6', 'L6']
const EXPECT_KEY = [1, 3, 4, 0, 0]
const EXPECT_TERMS = ['first normal form', 'second normal form', 'partial dependency',
  'third normal form', 'boyce-codd', 'lossless join', 'dependency preservation', 'non-prime']

const partPath = join(import.meta.dir, 'part-db5C.ts')
const partPresent = existsSync(partPath)

let lesson: any = null
let rawSrc = ''
if (partPresent) {
  const mod = await import(partPath)
  lesson = (mod as any).lessonDb5C ?? (mod as any).default?.lessonDb5C
  rawSrc = readFileSync(partPath, 'utf8')
}

const pending = !partPresent || !lesson
const pend = (n: number, name: string) => chk(n, name, false, '', true)

if (pending) {
  for (let n = 41; n <= 48; n++) pend(n, `G${n - 40} (format floor — activates when part-db5C.ts exists)`)
} else {
  /* --- 41: identity block --- */
  const conceptsOk = lesson.concepts?.length >= 5 && lesson.concepts?.length <= 8
  chk(41, 'G1 identity block pinned (id, number 5.3, title, prereqs, sources, concepts 5-8, objectives >= 4)',
    lesson.id === 'db-normal-form-ladder' &&
    lesson.number === '5.3' &&
    lesson.title === 'The Normal-Form Ladder' &&
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['db-functional-dependencies-closure']) &&
    JSON.stringify([...(lesson.sources ?? [])].sort()) ===
      JSON.stringify(['cs-db-gate-s9', 'cs-db-sks7e-ch7', 'cs-db-ugcnet-u4']) &&
    conceptsOk && (lesson.objectives?.length ?? 0) >= 4,
    `id=${lesson.id} number=${lesson.number} concepts=${lesson.concepts?.length}`)

  /* --- 42: the six headings, in order --- */
  const heads = (lesson.blocks as any[]).filter(b => b.kind === 'heading').map(b => b.text)
  chk(42, 'G2 the six headings in the pinned order',
    JSON.stringify(heads) === JSON.stringify(EXPECT_HEADINGS), JSON.stringify(heads))

  /* --- 43: quiz census + pinned key [1,3,4,0,0] --- */
  const quiz = (lesson.blocks as any[]).find(b => b.kind === 'quiz')
  const key = quiz ? quiz.items.map((i: any) => i.answer) : []
  const qStart = rawSrc.indexOf("kind: 'quiz'")
  const qEnd = rawSrc.indexOf("kind: 'exercises'")
  const rawKeys = [...rawSrc.slice(qStart, qEnd > qStart ? qEnd : undefined)
    .matchAll(/answer:\s*(\d+)/g)].map(m => Number(m[1]))
  chk(43, 'G3 quiz: 5 items, pinned key [1,3,4,0,0] (module + raw quiz block agree), 5 options each, each explain earns its wrong options',
    quiz?.items?.length === 5 && JSON.stringify(key) === JSON.stringify(EXPECT_KEY) &&
    JSON.stringify(rawKeys) === JSON.stringify(EXPECT_KEY) &&
    quiz.items.every((i: any) => (i.explain ?? '').length >= 40 && i.options?.length === 5),
    `key=${JSON.stringify(key)} raw=${JSON.stringify(rawKeys)}`)

  /* --- 44: exercises census --- */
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
  chk(44, 'G4 exercises: 15 questions, levels L1,L1,L2,L2,L2,L3,L3,L3,L4,L4,L4,L5,L5,L6,L6 (2/3/3/3/2/2), every solution a >= 3-step array with terminal answer, no step numbers, no Answer: prefix',
    nq === 15 && JSON.stringify(levels) === JSON.stringify(EXPECT_LEVELS) &&
    perLevel['L1'] === 2 && perLevel['L2'] === 3 && perLevel['L3'] === 3 &&
    perLevel['L4'] === 3 && perLevel['L5'] === 2 && perLevel['L6'] === 2 &&
    solOk && ansOk && noNum,
    `nq=${nq} levels=${levels.join(',')}`)

  /* --- 45: figure floors + word floor --- */
  const bodyFigs = (lesson.blocks as any[]).filter(b => b.kind === 'figure')
  let solFigs = 0
  for (const b of lesson.blocks as any[]) {
    if (b.kind === 'example') solFigs += (b.figures ?? []).length
    if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions ?? [])
      solFigs += (q.figures ?? []).length
  }
  const wc = countLessonWords(lesson as any)
  chk(45, 'G5 figure floors (>= 4 body + >= 3 solution) and word floor (>= 6300 counted)',
    bodyFigs.length >= 4 && solFigs >= 3 && wc >= 6300,
    `body=${bodyFigs.length} sol=${solFigs} words=${wc}`)

  /* --- 46: SVG hygiene --- */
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
      const inside = (p: Box, q: Box) =>
        p.x0 >= q.x0 - 2 && p.x1 <= q.x1 + 2 && p.y0 >= q.y0 - 2 && p.y1 <= q.y1 + 2
      if (ox > 2 && oy > 2 && !inside(a, b) && !inside(b, a)) overlapOk = false
    }
  }
  chk(46, 'G6 SVG hygiene (slate palette only, halo on every text, fonts >= 11px, 8px margins, no overlaps, no ^ / $ / unary minus)',
    palOk && haloOk && fontOk && geoOk && overlapOk,
    `badHex=${[...badHex].join(',')} geo=${geoOk} overlap=${overlapOk} halo=${haloOk} font=${fontOk} svgs=${svgs.length}`)

  /* --- 47: string hygiene + terms census --- */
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
  chk(47, 'G7 string hygiene (no control chars, no lone backslashes, no emoji, no TODO) + terms block 5-8 pairs carrying the 8 pinned terms',
    ctrlOk && loneBs === 0 && !emoji && !todo && termsOk,
    `ctrl=${ctrlOk} loneBs=${loneBs} emoji=${emoji} todo=${todo} terms=${terms?.items?.length}`)

  /* --- 48: prose pins the computed census (spot-check the shipped numbers) --- */
  const allText = JSON.stringify(lesson.blocks)
  const pinsOk = ['6 of 6', '1 of 2', '16 attr', '3 + 5 + 3 + 5'].every(s => allText.includes(s)) ||
    allText.includes('6 of 6') && allText.includes('1 of 2')
  chk(48, 'G8 the lesson ships the computed census lines: 6 of 6 (ledger preservation) and 1 of 2 (circle preservation) appear in the prose',
    pinsOk)
}

/* ------------------------------------------------------------------ */
/* the census                                                          */
/* ------------------------------------------------------------------ */

const pass = RES.filter(r => r.ok && !r.pending).length
const fail = RES.filter(r => !r.ok && !r.pending).length
const pendN = RES.filter(r => r.pending).length
console.log('— seat-C derived values —')
console.log(`closures: mid+ 3 · ftitle+ 7 · (mid,ftitle)+ 13 · slip+ 13 · hall+ 3 · cid+ (circle) 2`)
console.log(`keys: exactly 2 ({slip}, {mid,ftitle}); prime 3 / non-prime 10`)
console.log(`2NF: 3 partials w.r.t. {mid,ftitle} (6 non-prime RHS cols); split member2(3)+film2(7)+fee2(5), union 13`)
console.log(`lossless: member/fee via mid TRUE · film/fee via ftitle TRUE · member/film DIRECT FALSE (fee bridge)`)
console.log(`3NF: member2 0 violations · fee2 0 · film2 exactly 1 (hall -> seats, cname); split film3(5)+hallinfo(3) lossless via hall`)
console.log(`BCNF: 4 tables clean; 3+5+3+5 = 16 slots; fee2 dual key; preservation 6 of 6`)
console.log(`circle: 2 keys, 3 prime, 1 violation (cid -> genre); split R1+R2 lossless via cid; preservation 1 of 2 — (mid,genre)->cid LOST`)
console.log('— check ledger —')
for (const r of RES)
  console.log(`${r.pending ? 'PEND' : r.ok ? 'PASS' : 'FAIL'} ${String(r.n).padStart(2, '0')} ${r.name}${r.detail && !r.ok && !r.pending ? ' | ' + r.detail : ''}`)
console.log(`CENSUS v-db5C: ${RES.length} checks — PASS ${pass} · PENDING ${pendN} · FAIL ${fail}`)
if (fail > 0) process.exit(1)
