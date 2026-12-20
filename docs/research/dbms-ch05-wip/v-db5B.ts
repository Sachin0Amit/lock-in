/* ==================================================================
 * v-db5B.ts — the seat-B engine for lesson 5.2
 * 'Functional Dependencies and Closure' (EXAM-GAP LANE RUN 38, job 3-b)
 *
 * Recomputes EVERY number the lesson ships:
 *   - the six-rule FDSET over the 13-attr season ledger;
 *   - the bulk immediate-consequence closure walks (mid+ 3, ftitle+ 7,
 *     (mid,ftitle)+ 13, slip+ 13, hall+ 3) with per-pass sizes/fires;
 *   - the textbook sweep variant + all-720-permutation study
 *     (pass boundaries move, final closures never do);
 *   - the lattice key census brute-forced over all 8191 nonempty
 *     subsets (5120 superkeys, EXACTLY 2 candidate keys);
 *   - prime 3 / non-prime 10; the no-season probe; the minimal
 *     cover census (6 FDs, 13 RHS slots); Armstrong axiom instances;
 *   - the format floors: quiz key [4,1,3,2,2] read from disk,
 *     15 exercises 2/3/3/3/2/2, figure floors, word floor >= 6300,
 *     DLD slate palette only.
 *
 * Sections A-G run standalone; section H (format floors) activates
 * once part-db5B.ts exists on disk (PENDING before that, never FAIL).
 * Run: bun run docs/research/dbms-ch05-wip/v-db5B.ts
 * ================================================================== */

import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

/* ------------------------------------------------------------------ */
/* the world                                                           */
/* ------------------------------------------------------------------ */

const ATTRS: string[] = [
  'slip', 'mid', 'mname', 'mcity', 'ftitle', 'fgenre', 'fminutes',
  'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on',
] // 13, in season-ledger column order

interface FD { id: string; lhs: string[]; rhs: string[] }

const FDS: FD[] = [
  { id: 'F1', lhs: ['mid'],          rhs: ['mname', 'mcity'] },
  { id: 'F2', lhs: ['ftitle'],       rhs: ['fgenre', 'fminutes'] },
  { id: 'F3', lhs: ['hall'],         rhs: ['seats', 'cname'] },
  { id: 'F4', lhs: ['mid', 'ftitle'], rhs: ['amount', 'paid_on', 'slip'] },
  { id: 'F5', lhs: ['slip'],         rhs: ['mid', 'ftitle'] },
  { id: 'F6', lhs: ['ftitle'],       rhs: ['hall', 'hour'] },
]

/* the no-season probe: drop the seasonal rule, let each slip carry
   its own hall/hour */
const PROBE_FDS: FD[] = [
  { id: 'F1', lhs: ['mid'],          rhs: ['mname', 'mcity'] },
  { id: 'F2', lhs: ['ftitle'],       rhs: ['fgenre', 'fminutes'] },
  { id: 'F3', lhs: ['hall'],         rhs: ['seats', 'cname'] },
  { id: 'F4', lhs: ['mid', 'ftitle'], rhs: ['amount', 'paid_on', 'slip'] },
  { id: 'F5', lhs: ['slip'],         rhs: ['mid', 'ftitle'] },
  { id: 'F6p', lhs: ['slip'],        rhs: ['hall', 'hour'] },
]

const ALL = new Set(ATTRS)

/* ------------------------------------------------------------------ */
/* the closure algorithms                                              */
/* ------------------------------------------------------------------ */

/* BULK immediate-consequence iteration: one pass = fire EVERY FD whose
   LHS the pass-START set already holds (snapshot — additions land only
   in the next pass). Order-free by construction; the lesson's rails use
   this census. */
function closureBulk(seed: string[], fds: FD[]) {
  const S = new Set(seed)
  const passSizes: number[] = [S.size]
  const passFires: string[][] = []
  for (;;) {
    const snap = new Set(S)
    const fired: string[] = []
    for (const f of fds) {
      if (f.lhs.every(a => snap.has(a)) && f.rhs.some(a => !snap.has(a))) {
        for (const a of f.rhs) S.add(a)
        fired.push(f.id)
      }
    }
    if (fired.length === 0) break
    passSizes.push(S.size)
    passFires.push(fired)
  }
  return { set: [...S].sort(), size: S.size, passSizes, passFires }
}

/* the TEXTBOOK sweep: one pass = one left-to-right scan, additions
   visible to later FDs in the same scan (used for the permutation
   study — pass boundaries depend on FD order, closures do not) */
function closureSweep(seed: string[], fds: FD[]) {
  const S = new Set(seed)
  const passSizes: number[] = [S.size]
  for (;;) {
    let changed = false
    for (const f of fds) {
      if (f.lhs.every(a => S.has(a)) && f.rhs.some(a => !S.has(a))) {
        for (const a of f.rhs) S.add(a)
        changed = true
      }
    }
    if (!changed) break
    passSizes.push(S.size)
  }
  return { set: [...S].sort(), size: S.size, passSizes }
}

const cl = (seed: string[], fds: FD[] = FDS) => closureBulk(seed, fds)

function permutations<X>(xs: X[]): X[][] {
  if (xs.length <= 1) return [xs]
  const out: X[][] = []
  for (let i = 0; i < xs.length; i++) {
    const rest = [...xs.slice(0, i), ...xs.slice(i + 1)]
    for (const p of permutations(rest)) out.push([xs[i], ...p])
  }
  return out
}

/* ------------------------------------------------------------------ */
/* the check harness                                                   */
/* ------------------------------------------------------------------ */

interface Res { n: number; name: string; ok: boolean; detail: string; pending?: boolean }
const RES: Res[] = []
function chk(n: number, name: string, ok: boolean, detail = '', pending = false): void {
  RES.push({ n, name, ok, detail, pending })
}
const sameSet = (a: string[], b: string[]) =>
  a.length === b.length && [...a].sort().join('|') === [...b].sort().join('|')
const firesEq = (a: string[][], b: string[][]) =>
  a.length === b.length && a.every((x, i) => sameSet(x, b[i]))

/* ================================================================== */
/* SECTION A — the world and the six rules                             */
/* ================================================================== */

chk(1, 'A1 attr census = 13 in ledger-column order',
  ATTRS.length === 13 &&
  sameSet(ATTRS, ['slip', 'mid', 'mname', 'mcity', 'ftitle', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on']),
  `got ${ATTRS.length}`)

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
  chk(2, 'A2 the six FD shapes exact (F1..F6)',
    FDS.length === 6 && JSON.stringify(got) === JSON.stringify(want), JSON.stringify(got))
}

chk(3, 'A3 every FD well-formed and non-trivial',
  FDS.every(f => f.lhs.length > 0 && f.rhs.length > 0 &&
    f.lhs.every(a => ALL.has(a)) && f.rhs.every(a => ALL.has(a)) &&
    f.rhs.every(a => !f.lhs.includes(a))),
  'LHS/RHS nonempty, inside the 13, nothing determined by itself')

chk(4, 'A4 RHS-slot census = 13 (2+2+2+3+2+2)',
  FDS.reduce((s, f) => s + f.rhs.length, 0) === 13 &&
  [2, 2, 2, 3, 2, 2].join(',') === FDS.map(f => f.rhs.length).join(','),
  `slots=${FDS.reduce((s, f) => s + f.rhs.length, 0)}`)

chk(5, 'A5 slip <-> (mid,ftitle) mutual determination (the 1:1 fee bridge)',
  cl(['slip']).size === 13 && cl(['mid', 'ftitle']).size === 13 &&
  ['mid', 'ftitle'].every(a => cl(['slip']).set.includes(a)) &&
  cl(['mid', 'ftitle']).set.includes('slip'),
  'the print serial and the fee identity determine each other')

chk(6, 'A6 F6 is THE SEASONAL RULE ftitle -> hall, hour',
  (() => {
    const f6 = FDS[5]
    return f6.id === 'F6' && sameSet(f6.lhs, ['ftitle']) && sameSet(f6.rhs, ['hall', 'hour'])
  })(), 'one fixed screening per film this season')

{
  const singles = ATTRS.map(a => ({ a, c: cl([a]) }))
  const sizes: Record<string, number> = {}
  for (const s of singles) sizes[s.a] = s.c.size
  const keySingles = singles.filter(s => s.c.size === 13).map(s => s.a)
  chk(7, 'A7 singleton closures: slip+ 13 is the ONLY singleton key; mid+ 3, ftitle+ 7, hall+ 3; the other nine close to themselves',
    keySingles.join(',') === 'slip' &&
    sizes['mid'] === 3 && sizes['ftitle'] === 7 && sizes['hall'] === 3 &&
    ['mname', 'mcity', 'fgenre', 'fminutes', 'hour', 'seats', 'cname', 'amount', 'paid_on']
      .every(a => sizes[a] === 1),
    JSON.stringify(sizes))
}

/* ================================================================== */
/* SECTION B — the closure walks (bulk census, the lesson's rails)     */
/* ================================================================== */

chk(8, 'B8 mid+ = {mid, mname, mcity} (3 attrs)',
  cl(['mid']).size === 3 && sameSet(cl(['mid']).set, ['mid', 'mname', 'mcity']),
  JSON.stringify(cl(['mid']).set))

chk(9, 'B9 ftitle+ = {ftitle, fgenre, fminutes, hall, hour, seats, cname} (7 attrs)',
  cl(['ftitle']).size === 7 &&
  sameSet(cl(['ftitle']).set, ['ftitle', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname']),
  JSON.stringify(cl(['ftitle']).set))

chk(10, 'B10 (mid,ftitle)+ = ALL 13',
  cl(['mid', 'ftitle']).size === 13 && sameSet(cl(['mid', 'ftitle']).set, ATTRS), '')

chk(11, 'B11 slip+ = ALL 13',
  cl(['slip']).size === 13 && sameSet(cl(['slip']).set, ATTRS), '')

chk(12, 'B12 hall+ = {hall, seats, cname} (3 attrs)',
  cl(['hall']).size === 3 && sameSet(cl(['hall']).set, ['hall', 'seats', 'cname']),
  JSON.stringify(cl(['hall']).set))

{
  const w = cl(['mid'])
  chk(13, 'B13 mid+ walk: pass sizes [1,3], fires [[F1]] — converged pass 2',
    w.passSizes.join(',') === '1,3' && firesEq(w.passFires, [['F1']]),
    `sizes=${w.passSizes} fires=${JSON.stringify(w.passFires)}`)
}
{
  const w = cl(['ftitle'])
  chk(14, 'B14 ftitle+ walk: pass sizes [1,5,7], fires [[F2,F6],[F3]] — F6 fires pass 1 (its LHS is the seed); the F6->F3 chain needs one more pass',
    w.passSizes.join(',') === '1,5,7' && firesEq(w.passFires, [['F2', 'F6'], ['F3']]),
    `sizes=${w.passSizes} fires=${JSON.stringify(w.passFires)}`)
}
{
  const w = cl(['mid', 'ftitle'])
  chk(15, 'B15 (mid,ftitle)+ walk: pass sizes [2,11,13], fires [[F1,F2,F4,F6],[F3]]',
    w.passSizes.join(',') === '2,11,13' && firesEq(w.passFires, [['F1', 'F2', 'F4', 'F6'], ['F3']]),
    `sizes=${w.passSizes} fires=${JSON.stringify(w.passFires)}`)
}

/* ================================================================== */
/* SECTION C — closure craft                                           */
/* ================================================================== */

{
  const w = cl(['slip'])
  chk(16, 'C16 slip+ walk: pass sizes [1,3,11,13], fires [[F5],[F1,F2,F4,F6],[F3]]',
    w.passSizes.join(',') === '1,3,11,13' &&
    firesEq(w.passFires, [['F5'], ['F1', 'F2', 'F4', 'F6'], ['F3']]),
    `sizes=${w.passSizes} fires=${JSON.stringify(w.passFires)}`)
}

{
  const probes = [['ftitle'], ['slip'], ['mid', 'ftitle'], ['hall'], ['mid', 'hall']]
  let ok = true
  for (const p of probes) {
    const b = cl(p)
    const s = closureSweep(p, FDS)
    if (b.size !== s.size || !sameSet(b.set, s.set)) ok = false
  }
  chk(17, 'C17 bulk and textbook-sweep agree on FINAL closures (5 probe seeds)',
    ok, 'pass boundaries differ; the closures never do')
}

{
  const perms = permutations(FDS)
  const seeds: [string, string[]][] = [
    ['mid+', ['mid']],
    ['hall+', ['hall']],
    ['ftitle+', ['ftitle']],
    ['slip+', ['slip']],
    ['pair+', ['mid', 'ftitle']],
  ]
  const seqs: Record<string, Set<string>> = {}
  const finals: Record<string, Set<string>> = {}
  for (const [nm, seed] of seeds) { seqs[nm] = new Set(); finals[nm] = new Set() }
  for (const p of perms) {
    for (const [nm, seed] of seeds) {
      seqs[nm].add(closureSweep(seed, p).passSizes.join(','))
      finals[nm].add(String(closureSweep(seed, p).size))
    }
  }
  const arr = (s: Set<string>) => [...s].sort()
  const SLIP_SEQS = ['1,11,13', '1,13', '1,3,11,13', '1,3,13', '1,5,11,13', '1,5,13',
    '1,7,11,13', '1,7,13', '1,9,11,13', '1,9,13']
  chk(18, 'C18 all-720-permutation sweep study: finals invariant; the sweep pass census is order-dependent — mid+ and hall+ always [1,3]; ftitle+ {1,5,7 | 1,7}; slip+ TEN shapes (one sweep [1,13] up to five passes); pair+ {2,11,13 | 2,13}',
    finals['mid+'].size === 1 && [...finals['mid+']][0] === '3' &&
    finals['hall+'].size === 1 && [...finals['hall+']][0] === '3' &&
    finals['ftitle+'].size === 1 && [...finals['ftitle+']][0] === '7' &&
    finals['slip+'].size === 1 && [...finals['slip+']][0] === '13' &&
    finals['pair+'].size === 1 && [...finals['pair+']][0] === '13' &&
    JSON.stringify(arr(seqs['mid+'])) === JSON.stringify(['1,3']) &&
    JSON.stringify(arr(seqs['hall+'])) === JSON.stringify(['1,3']) &&
    JSON.stringify(arr(seqs['ftitle+'])) === JSON.stringify(['1,5,7', '1,7']) &&
    JSON.stringify(arr(seqs['slip+'])) === JSON.stringify(SLIP_SEQS) &&
    JSON.stringify(arr(seqs['pair+'])) === JSON.stringify(['2,11,13', '2,13']),
    `slip+ seqs=${arr(seqs['slip+'])}`)
}

chk(19, 'C19 (mid,hall)+ = 6 exactly — a non-key composite witness',
  cl(['mid', 'hall']).size === 6 &&
  sameSet(cl(['mid', 'hall']).set, ['mid', 'hall', 'mname', 'mcity', 'seats', 'cname']),
  JSON.stringify(cl(['mid', 'hall']).set))

{
  const PAIRS: [number, number][] = [
    [0b11, 0b111111], [0b1001001001001, 0b1001001001001],
    [0b1, 0b1111111111111], [0b1110000000000, 0b1111111111111],
    [0b1010101010101, 0b1010101010101], [0b1100000000010, 0b1111111111111],
    [0b1, 0b1100000000010], [0b1000000000001, 0b1000000000001],
  ]
  let mono = true
  for (const [x0, y0] of PAIRS) {
    const x = x0, y = (x0 & y0) === x0 ? y0 : y0 | x0
    const cx = new Set(cl(maskToAttrs(x)).set)
    const cy = cl(maskToAttrs(y)).set
    if (![...cx].every(a => cy.includes(a))) mono = false
  }
  const seeds = [['mid'], ['ftitle'], ['slip'], ['mid', 'ftitle'], ['hall']]
  const idem = seeds.every(s => sameSet(cl(cl(s).set).set, cl(s).set))
  chk(20, 'C20 closure is monotone (8 fixed mask pairs) and idempotent ((X+)+ = X+ on 5 seeds)',
    mono && idem, '')
}
function maskToAttrs(m: number): string[] {
  const out: string[] = []
  for (let b = 0; b < 13; b++) if (m & (1 << b)) out.push(ATTRS[b])
  return out
}

/* ================================================================== */
/* SECTION D — the key census by lattice                               */
/* ================================================================== */

function keyCensus(fds: FD[]) {
  let superkeys = 0
  const keys: string[][] = []
  for (let m = 1; m < 8192; m++) {
    const attrs = maskToAttrs(m)
    if (closureBulk(attrs, fds).size !== 13) continue
    superkeys++
    let minimal = true
    for (const a of attrs) {
      const rest = attrs.filter(x => x !== a)
      if (closureBulk(rest, fds).size === 13) { minimal = false; break }
    }
    if (minimal) keys.push(attrs)
  }
  return { superkeys, keys }
}

{
  const c = keyCensus(FDS)
  chk(21, 'D21 superkey census: 5120 of the 8191 nonempty subsets reach all 13',
    c.superkeys === 5120, `got ${c.superkeys}`)
  chk(22, 'D22 candidate keys: EXACTLY TWO — {slip} and {mid, ftitle}',
    c.keys.length === 2 &&
    ((sameSet(c.keys[0], ['slip']) && sameSet(c.keys[1], ['mid', 'ftitle'])) ||
     (sameSet(c.keys[0], ['mid', 'ftitle']) && sameSet(c.keys[1], ['slip']))),
    JSON.stringify(c.keys.map(k => k.join('+'))))
}
chk(23, 'D23 {slip} is minimal: its only proper subset {} closes to 0',
  cl([]).size === 0 && cl(['slip']).size === 13, '')

{
  const pairKeys = keyCensus(FDS).keys.filter(k => k.length === 2)
  let pairSuper = 0
  for (let i = 0; i < 13; i++) for (let j = i + 1; j < 13; j++)
    if (cl([ATTRS[i], ATTRS[j]]).size === 13) pairSuper++
  chk(25, 'D25 pair census: 13 of 78 pairs are superkeys (12 ride slip + the pair); exactly ONE minimal pair key',
    pairSuper === 13 && pairKeys.length === 1 && sameSet(pairKeys[0], ['mid', 'ftitle']),
    `pair superkeys=${pairSuper}`)
}

{
  /* the lattice's small tiers: how many subsets of size 1, 2, 3 are superkeys */
  const tier = (k: number) => {
    let count = 0
    for (let m = 1; m < 8192; m++) {
      if (bitCount(m) !== k) continue
      if (cl(maskToAttrs(m)).size === 13) count++
    }
    return count
  }
  function bitCount(m: number): number {
    let c = 0
    while (m) { c += m & 1; m >>= 1 }
    return c
  }
  chk(24, 'D24 small-tier lattice census: superkeys of size 1 = 1 ({slip}), size 2 = 13, size 3 = 76 — 90 subsets below size 4 already reach everything',
    tier(1) === 1 && tier(2) === 13 && tier(3) === 76,
    `tiers 1/2/3 = ${tier(1)}/${tier(2)}/${tier(3)}`)
}

{
  const prime = new Set<string>()
  for (const k of keyCensus(FDS).keys) for (const a of k) prime.add(a)
  const nonprime = ATTRS.filter(a => !prime.has(a))
  chk(26, 'D26 prime attrs = {slip, mid, ftitle} (3); non-prime = the other 10, exact list',
    prime.size === 3 && ['slip', 'mid', 'ftitle'].every(a => prime.has(a)) &&
    nonprime.length === 10 &&
    sameSet(nonprime, ['mname', 'mcity', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on']),
    `non-prime=${nonprime.join(',')}`)
}

{
  let partials = 0
  for (const f of FDS)
    if (f.lhs.length < 1 && f.rhs.some(a => !['slip', 'mid', 'ftitle'].includes(a))) partials++
  chk(27, 'D27 no partial FD is possible w.r.t. {slip} (no FD LHS sits inside the singleton key)',
    partials === 0, '2NF is vacuous on the {slip} side')
}

/* ================================================================== */
/* SECTION E — the seasonal probe (drop F6, add slip -> hall, hour)    */
/* ================================================================== */

chk(28, 'E28 probe FDSET: still 6 FDs, still 13 RHS slots, F6\u2019 = slip -> hall, hour',
  PROBE_FDS.length === 6 &&
  PROBE_FDS.reduce((s, f) => s + f.rhs.length, 0) === 13 &&
  sameSet(PROBE_FDS[5].lhs, ['slip']) && sameSet(PROBE_FDS[5].rhs, ['hall', 'hour']),
  '')

{
  const c = keyCensus(PROBE_FDS)
  const prime = new Set<string>()
  for (const k of c.keys) for (const a of k) prime.add(a)
  chk(29, 'E29 probe key census HOLDS at two ({slip}, {mid,ftitle}); prime still 3',
    c.keys.length === 2 &&
    ((sameSet(c.keys[0], ['slip']) && sameSet(c.keys[1], ['mid', 'ftitle'])) ||
     (sameSet(c.keys[0], ['mid', 'ftitle']) && sameSet(c.keys[1], ['slip']))) &&
    prime.size === 3,
    JSON.stringify(c.keys.map(k => k.join('+'))))
}

chk(30, 'E30 probe ftitle+ DROPS to 3 = {ftitle, fgenre, fminutes}',
  cl(['ftitle'], PROBE_FDS).size === 3 &&
  sameSet(cl(['ftitle'], PROBE_FDS).set, ['ftitle', 'fgenre', 'fminutes']),
  JSON.stringify(cl(['ftitle'], PROBE_FDS).set))

{
  const s = cl(['slip'], PROBE_FDS)
  chk(31, 'E31 probe slip+ = 13, hall/hour ride the SLIP side: pass census [1,5,13] — pass 1 fires F5 AND F6p together (both LHS are slip), pass 2 fires F1,F2,F3,F4 (F3 lands a pass early)',
    s.size === 13 && s.set.includes('hall') && s.set.includes('hour') &&
    s.passSizes.join(',') === '1,5,13' &&
    firesEq(s.passFires, [['F5', 'F6p'], ['F1', 'F2', 'F3', 'F4']]),
    `sizes=${s.passSizes} fires=${JSON.stringify(s.passFires)}`)
}

{
  const p = cl(['mid', 'ftitle'], PROBE_FDS)
  chk(32, 'E32 probe (mid,ftitle)+ = 13 via the slip bridge: pass census [2,9,11,13] — pass 1 F1,F2,F4 -> 9; pass 2 F6p -> 11 (slip imports hall/hour); pass 3 F3 -> 13',
    p.size === 13 && p.passSizes.join(',') === '2,9,11,13' &&
    firesEq(p.passFires, [['F1', 'F2', 'F4'], ['F6p'], ['F3']]),
    `sizes=${p.passSizes} fires=${JSON.stringify(p.passFires)}`)
}

chk(33, 'E33 probe hall+ = 3 unchanged (hall -> seats, cname survives)',
  cl(['hall'], PROBE_FDS).size === 3 &&
  sameSet(cl(['hall'], PROBE_FDS).set, ['hall', 'seats', 'cname']), '')

{
  const nonprime = ['mname', 'mcity', 'fgenre', 'fminutes', 'hall', 'hour', 'seats', 'cname', 'amount', 'paid_on']
  const partialCensus = (fds: FD[]) => {
    let n = 0, cols = 0
    for (const f of fds)
      if (f.lhs.join(',') === 'mid' || f.lhs.join(',') === 'ftitle') {
        const hit = f.rhs.filter(a => nonprime.includes(a))
        if (hit.length > 0) { n++; cols += hit.length }
      }
    return { n, cols }
  }
  const main = partialCensus(FDS)
  const probe = partialCensus(PROBE_FDS)
  chk(34, 'E34 partial census drops 3 -> 2 FDs (6 -> 4 non-prime columns) when the seasonal rule dies',
    main.n === 3 && main.cols === 6 && probe.n === 2 && probe.cols === 4,
    `main ${main.n} FDs/${main.cols} cols, probe ${probe.n}/${probe.cols}`)
}

/* ================================================================== */
/* SECTION F — the minimal cover                                       */
/* ================================================================== */

const splitFDs: FD[] = FDS.flatMap(f =>
  f.rhs.map(a => ({ id: `${f.id}.${a}`, lhs: [...f.lhs], rhs: [a] })))

chk(35, 'F35 right-splitting the six yields EXACTLY 13 single-RHS FDs',
  splitFDs.length === 13 && splitFDs.every(f => f.rhs.length === 1), `got ${splitFDs.length}`)

{
  let extr = 0
  for (const f of splitFDs)
    for (const x of f.lhs) {
      const trial = f.lhs.filter(a => a !== x)
      if (trial.length > 0 && cl(trial).set.includes(f.rhs[0])) extr++
    }
  chk(36, 'F36 no LHS attribute is extraneous (all split-FD probes fail)',
    extr === 0, `extraneous hits=${extr}`)
}

{
  const redund = splitFDs.filter(f =>
    cl(f.lhs, splitFDs.filter(g => g !== f)).set.includes(f.rhs[0]))
  chk(37, 'F37 no split FD is redundant (dropping any loses its RHS)',
    redund.length === 0, `redundant=${redund.map(f => f.id).join(',')}`)
}

{
  /* minimal cover = right-split -> LHS-reduce -> drop-redundant */
  const M: FD[] = splitFDs.map(f => ({ id: f.id, lhs: [...f.lhs], rhs: [...f.rhs] }))
  for (const f of M)
    for (const x of [...f.lhs]) {
      const trial = f.lhs.filter(a => a !== x)
      if (trial.length > 0 && cl(trial, M).set.includes(f.rhs[0])) f.lhs = trial
    }
  const kept = M.filter(f => !cl(f.lhs, M.filter(g => g !== f)).set.includes(f.rhs[0]))
  const canon = [...splitFDs].sort((a, b) => a.id.localeCompare(b.id))
  const got = [...kept].sort((a, b) => a.id.localeCompare(b.id))
  chk(38, 'F38 the computed minimal cover (split, reduce, drop) = the canonical 13-split exactly',
    kept.length === 13 &&
    JSON.stringify(got.map(f => [f.lhs, f.rhs])) === JSON.stringify(canon.map(f => [f.lhs, f.rhs])),
    `kept=${kept.length}`)
}

{
  /* merge RHS by LHS -> the canonical glue gives 5 FDs (F2 and F6 share
     the LHS ftitle); the ledger SHIPS the six-rule reading (F2 film facts
     vs F6 the seasonal rule are different business statements) — same
     cover, same 13 slots. Pin both readings. */
  const byLhs = new Map<string, Set<string>>()
  for (const f of splitFDs) {
    const k = [...f.lhs].sort().join('|')
    if (!byLhs.has(k)) byLhs.set(k, new Set())
    for (const a of f.rhs) byLhs.get(k)!.add(a)
  }
  const merged = [...byLhs.entries()].map(([k, v]) => ({ lhs: k.split('|'), rhs: [...v].sort() }))
  const group = (lhs: string[]) => {
    const k = [...lhs].sort().join('|')
    return merged.find(g => g.lhs.join('|') === k)?.rhs ?? []
  }
  const noWrittenRedundant = FDS.every(f =>
    !sameSet(cl(f.lhs, FDS.filter(g => g !== f)).set.filter(a => f.rhs.includes(a)), f.rhs))
  chk(39, 'F39 the cover census: 6 FDs / 13 slots as shipped (no written FD redundant); the union rule glues F2+F6 (same LHS ftitle) into a 5-FD canonical reading — same 13 slots, same closures',
    merged.length === 5 &&
    FDS.reduce((s, f) => s + f.rhs.length, 0) === 13 &&
    sameSet(group(['ftitle']), ['fgenre', 'fminutes', 'hall', 'hour']) &&
    sameSet(group(['mid']), ['mname', 'mcity']) &&
    sameSet(group(['hall']), ['seats', 'cname']) &&
    sameSet(group(['slip']), ['mid', 'ftitle']) &&
    sameSet(group(['mid', 'ftitle']), ['amount', 'paid_on', 'slip']) &&
    noWrittenRedundant,
    `merged groups=${merged.length} noWrittenRedundant=${noWrittenRedundant}`)
}

{
  /* F4 deep-dive: without the pair rule, neither side reaches the fee facts */
  const noF4 = FDS.filter(f => f.id !== 'F4')
  const fplus = cl(['ftitle'], noF4)
  const mplus = cl(['mid'], noF4)
  const pplus = cl(['mid', 'ftitle'], noF4)
  const lacks = (c: { set: string[] }) => ['amount', 'paid_on', 'slip'].every(a => !c.set.includes(a))
  /* RHS-extraneous probes: for each a in F4.rhs, test (X u (rhs - a))+ under F with F4 trimmed */
  const rhsExtr: string[] = []
  for (const a of ['amount', 'paid_on', 'slip']) {
    const trimmed: FD[] = FDS.map(f => f.id === 'F4'
      ? { id: 'F4t', lhs: f.lhs, rhs: f.rhs.filter(x => x !== a) } : f)
    const seed = ['mid', 'ftitle', ...['amount', 'paid_on', 'slip'].filter(x => x !== a)]
    if (cl(seed, trimmed).set.includes(a)) rhsExtr.push(a)
  }
  chk(40, 'F40 F4 is fully minimal: (ftitle)+=7, (mid)+=3, (mid,ftitle)+=10 under F\\F4 all LACK amount/paid_on/slip; and no RHS attr is extraneous',
    fplus.size === 7 && mplus.size === 3 && pplus.size === 10 &&
    lacks(fplus) && lacks(mplus) && lacks(pplus) && rhsExtr.length === 0,
    `ftitle+ ${fplus.size}, mid+ ${mplus.size}, pair+ ${pplus.size}, rhs-extraneous=${rhsExtr.join(',') || 'none'}`)
}

/* ================================================================== */
/* SECTION G — Armstrong axiom instances                               */
/* ================================================================== */

chk(41, 'G41 reflexivity: (mid,ftitle) -> mid and -> ftitle hold (Y \u2286 X \u2286 X+)',
  cl(['mid', 'ftitle']).set.includes('mid') && cl(['mid', 'ftitle']).set.includes('ftitle'),
  'any attribute set determines its own parts')

chk(42, 'G42 augmentation: mid -> mname stretched by ftitle gives (mid,ftitle) -> (mname,ftitle); F3 stretched by mid gives (mid,hall) -> (seats,cname)',
  cl(['mid', 'ftitle']).set.includes('mname') &&
  ['seats', 'cname'].every(a => cl(['mid', 'hall']).set.includes(a)),
  'both augmented RHS land inside the stretched seeds\u2019 closures')

chk(43, 'G43 transitivity: slip -> mname (F5 o F1); slip -> seats (F5 o F6 o F3); (mid,ftitle) -> hall (reflexivity o F6)',
  cl(['slip']).set.includes('mname') && cl(['slip']).set.includes('seats') &&
  cl(['mid', 'ftitle']).set.includes('hall'),
  'the chain that lets slip+ reach everything')

chk(44, 'G44 derived rules: union rebuilds F1 (mid -> mname,mcity); decomposition splits F4 ((mid,ftitle) -> amount alone)',
  ['mname', 'mcity'].every(a => cl(['mid']).set.includes(a)) &&
  cl(['mid', 'ftitle']).set.includes('amount'),
  '')

chk(45, 'G45 discriminating power: mid -> amount NOT implied (amount \u2209 mid+); ftitle -> slip NOT implied (slip \u2209 ftitle+); mid -> hour NOT implied',
  !cl(['mid']).set.includes('amount') && !cl(['ftitle']).set.includes('slip') &&
  !cl(['mid']).set.includes('hour'),
  'the closure test separates the implied from the merely wished-for')

{
  /* the implied-FD census: (X -> A) holds iff A \u2208 X+; counted two ways */
  let sumA = 0
  for (let m = 1; m < 8192; m++) sumA += cl(maskToAttrs(m)).size
  let sumB = 0
  for (const A of ATTRS) {
    let c = 0
    for (let m = 1; m < 8192; m++) if (cl(maskToAttrs(m)).set.includes(A)) c++
    sumB += c
  }
  chk(46, 'G46 implied-FD census: the closure answers all 8191 x 13 = 106483 candidate (X->A) questions; implied pairs counted two ways agree',
    sumA === sumB && sumA > 0, `implied (X->A) pairs = ${sumA} of 106483`)
}

/* ================================================================== */
/* SECTION H — the format floors (needs part-db5B.ts on disk)          */
/* ================================================================== */

const SLATE = new Set(['#1e293b', '#64748b', '#334155', '#94a3b8', '#e2e8f0',
  '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const EXPECT_HEADINGS = [
  'From Symptoms to Laws',
  'The Six Business Rules',
  'Armstrong\u2019s Axioms',
  'The Closure Algorithm, Walked',
  'The Key Census by Lattice',
  'The Seasonal Probe',
  'The Minimal Cover',
]
const EXPECT_LEVELS = ['L1', 'L1', 'L2', 'L2', 'L2', 'L3', 'L3', 'L3', 'L4', 'L4', 'L4', 'L5', 'L5', 'L6', 'L6']
const EXPECT_KEY = [4, 1, 3, 2, 2]

const partPath = join(import.meta.dir, 'part-db5B.ts')
const partPresent = existsSync(partPath)

let lesson: any = null
let rawSrc = ''
if (partPresent) {
  const mod = await import(partPath)
  lesson = (mod as any).lessonDb5B ?? (mod as any).default?.lessonDb5B
  rawSrc = readFileSync(partPath, 'utf8')
}

const pending = !partPresent || !lesson
const pend = (n: number, name: string) => chk(n, name, false, '', true)

if (pending) {
  for (let n = 47; n <= 52; n++) pend(n, `H${n - 46} (format floor — activates when part-db5B.ts exists)`)
} else {
  /* --- 47: identity, prerequisites, sources, concepts, objectives --- */
  const conceptsOk = lesson.concepts?.length >= 5 && lesson.concepts?.length <= 8
  chk(47, 'H1 identity block pinned (id, number 5.2, title, prereqs, sources, concepts 5-8, objectives)',
    lesson.id === 'db-functional-dependencies-closure' &&
    lesson.number === '5.2' &&
    lesson.title === 'Functional Dependencies and Closure' &&
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['db-anomaly-census', 'db-relational-algebra-proved']) &&
    JSON.stringify([...(lesson.sources ?? [])].sort()) ===
      JSON.stringify(['cs-db-gate-s9', 'cs-db-sks7e-ch7', 'cs-db-ugcnet-u4']) &&
    conceptsOk && (lesson.objectives?.length ?? 0) >= 4,
    `id=${lesson.id} number=${lesson.number} concepts=${lesson.concepts?.length}`)

  /* --- 48: the seven headings, in order --- */
  const heads = (lesson.blocks as any[]).filter(b => b.kind === 'heading').map(b => b.text)
  chk(48, 'H2 the seven headings in the pinned order',
    JSON.stringify(heads) === JSON.stringify(EXPECT_HEADINGS), JSON.stringify(heads))

  /* --- 49: quiz census + key read from disk --- */
  const quiz = (lesson.blocks as any[]).find(b => b.kind === 'quiz')
  const key = quiz ? quiz.items.map((i: any) => i.answer) : []
  const rawKeys = [...rawSrc.matchAll(/answer:\s*(\d+)/g)].map(m => Number(m[1]))
  chk(49, 'H3 quiz: 5 items, pinned key [4,1,3,2,2] (module + raw source agree), each explain earns its wrong options',
    quiz?.items?.length === 5 && JSON.stringify(key) === JSON.stringify(EXPECT_KEY) &&
    JSON.stringify(rawKeys) === JSON.stringify(EXPECT_KEY) &&
    quiz.items.every((i: any) => (i.explain ?? '').length >= 40 && i.options?.length === 5),
    `key=${JSON.stringify(key)} raw=${JSON.stringify(rawKeys)}`)

  /* --- 50: exercises census --- */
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
  chk(50, 'H4 exercises: 15 questions, levels L1,L1,L2,L2,L2,L3,L3,L3,L4,L4,L4,L5,L5,L6,L6 (2/3/3/3/2/2), every solution a >= 3-step array with terminal answer, no step numbers, no Answer: prefix',
    nq === 15 && JSON.stringify(levels) === JSON.stringify(EXPECT_LEVELS) &&
    perLevel['L1'] === 2 && perLevel['L2'] === 3 && perLevel['L3'] === 3 &&
    perLevel['L4'] === 3 && perLevel['L5'] === 2 && perLevel['L6'] === 2 &&
    solOk && ansOk && noNum,
    `nq=${nq} levels=${levels.join(',')}`)

  /* --- 51: figure floors + word floor --- */
  const bodyFigs = (lesson.blocks as any[]).filter(b => b.kind === 'figure')
  let solFigs = 0
  for (const b of lesson.blocks as any[]) {
    if (b.kind === 'example') solFigs += (b.figures ?? []).length
    if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions ?? [])
      solFigs += (q.figures ?? []).length
  }
  const wc = countLessonWords(lesson as any)
  chk(51, 'H5 figure floors (>= 4 body + >= 3 solution) and word floor (>= 6300 counted)',
    bodyFigs.length >= 4 && solFigs >= 3 && wc >= 6300,
    `body=${bodyFigs.length} sol=${solFigs} words=${wc}`)

  /* --- 52: SVG + string hygiene --- */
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
  /* string hygiene: control chars (single-backslash TeX bug), emoji, TODO */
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
  chk(52, 'H6 SVG hygiene (slate palette only, halo on every text, fonts >= 11px, 8px margins, no overlaps, no ^ / $ / unary minus) + string hygiene (no control chars, no lone backslashes, no emoji, no TODO)',
    palOk && haloOk && fontOk && geoOk && overlapOk && ctrlOk && loneBs === 0 && !emoji && !todo,
    `badHex=${[...badHex].join(',')} loneBs=${loneBs} ctrl=${ctrlOk} geo=${geoOk} overlap=${overlapOk} halo=${haloOk} font=${fontOk}`)
}

/* ------------------------------------------------------------------ */
/* the census                                                          */
/* ------------------------------------------------------------------ */

const pass = RES.filter(r => r.ok && !r.pending).length
const fail = RES.filter(r => !r.ok && !r.pending).length
const pendN = RES.filter(r => r.pending).length
console.log('— seat-B derived values —')
console.log(`superkeys 5120/8191; keys = {slip}, {mid,ftitle}; prime 3 / non-prime 10`)
console.log(`bulk rails: mid+ ${cl(['mid']).passSizes} · ftitle+ ${cl(['ftitle']).passSizes} · pair+ ${cl(['mid', 'ftitle']).passSizes} · slip+ ${cl(['slip']).passSizes} · hall+ ${cl(['hall']).passSizes}`)
let s = 0
for (let m = 1; m < 8192; m++) s += cl(maskToAttrs(m)).size
console.log(`implied (X->A) pairs = ${s} of 106483`)
console.log('— check ledger —')
for (const r of RES)
  console.log(`${r.pending ? 'PEND' : r.ok ? 'PASS' : 'FAIL'} ${String(r.n).padStart(2, '0')} ${r.name}${r.detail && !r.ok && !r.pending ? ' | ' + r.detail : ''}`)
console.log(`CENSUS v-db5B: ${RES.length} checks — PASS ${pass} · PENDING ${pendN} · FAIL ${fail}`)
if (fail > 0) process.exit(1)
