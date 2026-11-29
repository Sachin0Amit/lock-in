/**
 * v-mech302.ts — verify-first ENGINE + PIN harness for MECH lesson 3.2
 * "Trusses: the Method of Sections" (ENG RUN 4, agent mech302).
 *
 * DISCIPLINE: the engine wins over the spec. Every reaction, census force,
 * section force, receipt, degeneracy rank, influence coefficient and exercise
 * witness the prose prints is recomputed here FIRST — with EXACT rational
 * arithmetic (integer numerator/denominator pairs; every member of the Pratt
 * and the overhang has integer length) — against the ground truth of
 * pin_check_mech301.py (62/62 GREEN). Where engine and prose disagree, the
 * prose is fixed to the engine's value and the catch is flagged in the report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — an exact plane-truss joint solver over
 *     rationals (Gaussian elimination, consistency asserted); a SECTION
 *     evaluator that assembles the left-body free-body diagrams (ΣM about a
 *     chosen centre, ΣFx, ΣFy) as exact linear rows in the cut forces and
 *     solves them; then every pin: the Pratt reactions (1000/800), the
 *     nine-integer census S02, the section (EF −600, BC 750, BF −250) with the
 *     ΣFx and right-body receipts; the overhang (2700/−900, the O02 census,
 *     the section 675 T / −1350 C / 1125 T with all four receipts); the
 *     4-member-cut degeneracies (rank 3 for 4 unknowns; the mid-panel
 *     dependency 6000 = 6000 and the left-panel dependency 2400 = 2400); the
 *     influence coefficients (−1/2, −1/4, −1/2) and the −600 reconstruction;
 *     every exercise witness Ex1..Ex15; the quiz-key self-check.
 *   PIN SECTION (P01...) — imports ./part-mech302 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     6000, quiz key [0,1,3,2,0], 15 exercises L1..L6 with full steps
 *     solutions, >= 4 body + >= 3 solution figures incl. the left-body
 *     section FBD / moment-centre diagram / overhang section, terms +
 *     formula cards, >= 3 Illustrations with >= 4 steps, >= 2 derivations,
 *     SVG + math-span hygiene laws incl. the lone-TeX-command source scan).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch03-wip/v-mech302.ts
 */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/* ------------------------------------------------------------------ */
/* check harness                                                       */
/* ------------------------------------------------------------------ */
type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
function check(name: string, ok: boolean, detail = ''): void {
  engine.push({ name, ok, detail })
}
function pcheck(name: string, ok: boolean, detail = ''): void {
  pins.push({ name, ok, detail })
}
const f6 = (x: number): string => x.toFixed(6)

/* ------------------------------------------------------------------ */
/* EXACT rational arithmetic — integer numerator/denominator pairs      */
/* ------------------------------------------------------------------ */
type Frac = { n: number; d: number }
const fZero: Frac = { n: 0, d: 1 }
const gcd = (a: number, b: number): number => {
  let x = Math.abs(a)
  let y = Math.abs(b)
  while (y) {
    const t = x % y
    x = y
    y = t
  }
  return x === 0 ? 1 : x
}
const fr = (n: number, d = 1): Frac => {
  if (d < 0) {
    n = -n
    d = -d
  }
  const g = gcd(n, d)
  return { n: n / g, d: d / g }
}
const fAdd = (a: Frac, b: Frac): Frac => fr(a.n * b.d + b.n * a.d, a.d * b.d)
const fSub = (a: Frac, b: Frac): Frac => fAdd(a, fr(-b.n, b.d))
const fMul = (a: Frac, b: Frac): Frac => fr(a.n * b.n, a.d * b.d)
const fDiv = (a: Frac, b: Frac): Frac => fr(a.n * b.d, a.d * b.n)
const fNeg = (a: Frac): Frac => fr(-a.n, a.d)
const fIs0 = (a: Frac): boolean => a.n === 0
const fEq = (a: Frac, b: Frac): boolean => a.n === b.n && a.d === b.d
const fNum = (a: Frac): number => a.n / a.d
const fStr = (a: Frac): string => (a.d === 1 ? `${a.n}` : `${a.n}/${a.d}`)
const fIsInt = (a: Frac): boolean => a.d === 1

/* ------------------------------------------------------------------ */
/* THE TRUSS — the Pratt bridge (and the overhang: same shape, roller C) */
/* A(0,0) B(3,0) C(6,0) D(9,0), E(3,4) F(6,4); 3 m panels, 4 m height.   */
/* ------------------------------------------------------------------ */
type TrussSpec = {
  joints: Record<string, [number, number]>
  members: Array<[string, string]>
}
const T3: TrussSpec = {
  joints: { A: [0, 0], B: [3, 0], C: [6, 0], D: [9, 0], E: [3, 4], F: [6, 4] },
  members: [
    ['A', 'B'], // 0 AB
    ['B', 'C'], // 1 BC
    ['C', 'D'], // 2 CD
    ['E', 'F'], // 3 EF
    ['A', 'E'], // 4 AE
    ['E', 'B'], // 5 EB
    ['B', 'F'], // 6 BF
    ['F', 'C'], // 7 FC
    ['F', 'D'], // 8 FD
  ],
}
const memName = (i: number): string => T3.members[i]!.join('')

/** exact member length — every member must be an integer (asserted) */
const memberLen = (i: number): number => {
  const [a, b] = T3.members[i]!
  const dx = T3.joints[b]![0] - T3.joints[a]![0]
  const dy = T3.joints[b]![1] - T3.joints[a]![1]
  const L = Math.sqrt(dx * dx + dy * dy)
  if (Math.abs(L - Math.round(L)) > 1e-12) throw new Error(`member ${memName(i)} has irrational length`)
  return Math.round(L)
}

/** exact unit vector from joint `from` toward joint `to` (rational pair) */
const unitAB = (from: string, to: string): [Frac, Frac] => {
  const dx = T3.joints[to]![0] - T3.joints[from]![0]
  const dy = T3.joints[to]![1] - T3.joints[from]![1]
  const L = Math.sqrt(dx * dx + dy * dy)
  return [fr(dx, L), fr(dy, L)]
}

/* ------------------------------------------------------------------ */
/* exact linear algebra over Frac                                      */
/* ------------------------------------------------------------------ */
type Eq = { coeffs: Frac[]; rhs: Frac }

function gauss(A: Frac[][], b: Frac[]): { rank: number; consistent: boolean; sol: Frac[] | null } {
  const n = A.length
  const w = A[0]!.length
  const M = A.map((row, i) => [...row, b[i]!])
  let rank = 0
  const pivCols: number[] = []
  for (let c = 0; c < w && rank < n; c++) {
    let piv = -1
    for (let r = rank; r < n; r++) if (!fIs0(M[r]![c]!)) { piv = r; break }
    if (piv < 0) continue
    const tmp = M[rank]!
    M[rank] = M[piv]!
    M[piv] = tmp
    const pv = M[rank]![c]!
    M[rank] = M[rank]!.map((v) => fDiv(v, pv))
    for (let r = 0; r < n; r++) {
      if (r !== rank && !fIs0(M[r]![c]!)) {
        const fct = M[r]![c]!
        M[r] = M[r]!.map((v, k) => fSub(v, fMul(fct, M[rank]![k]!)))
      }
    }
    pivCols.push(c)
    rank++
  }
  let consistent = true
  for (let r = rank; r < n; r++) if (!fIs0(M[r]![w]!)) consistent = false
  let sol: Frac[] | null = null
  if (rank === w && consistent) {
    sol = Array.from({ length: w }, () => fZero)
    pivCols.forEach((c, i) => {
      sol![c] = M[i]![w]!
    })
  }
  return { rank, consistent, sol }
}
const rankF = (A: Frac[][]): number => gauss(A, A.map(() => fZero)).rank

/* ------------------------------------------------------------------ */
/* THE EXACT PLANE-TRUSS JOINT SOLVER                                  */
/* unknowns: m member forces (tension +) + the reaction components;     */
/* 2 equations per joint; Gauss over Frac; consistency asserted.        */
/* ------------------------------------------------------------------ */
function solveTruss(
  supports: Record<string, 'pin' | 'roller_y' | 'roller_x'>,
  loads: Record<string, [number, number]>,
): Record<string, Frac> {
  const jnames = Object.keys(T3.joints)
  const m = T3.members.length
  const unknowns: string[] = []
  for (let i = 0; i < m; i++) unknowns.push(`F${i}`)
  for (const [j, kind] of Object.entries(supports)) {
    if (kind === 'pin') {
      unknowns.push(`Rx${j}`, `Ry${j}`)
    } else if (kind === 'roller_y') {
      unknowns.push(`Ry${j}`)
    } else {
      unknowns.push(`Rx${j}`)
    }
  }
  const idx = new Map(unknowns.map((u, i) => [u, i]))
  const n = unknowns.length
  const rows: Frac[][] = []
  const rhs: Frac[] = []
  for (const j of jnames) {
    const rx: Frac[] = Array.from({ length: n }, () => fZero)
    const ry: Frac[] = Array.from({ length: n }, () => fZero)
    for (let i = 0; i < m; i++) {
      const [a, b] = T3.members[i]!
      if (a === j || b === j) {
        const other = b === j ? a : b
        const [ux, uy] = unitAB(j, other)
        rx[idx.get(`F${i}`)!] = fAdd(rx[idx.get(`F${i}`)!], ux)
        ry[idx.get(`F${i}`)!] = fAdd(ry[idx.get(`F${i}`)!], uy)
      }
    }
    for (const u of unknowns) {
      if (u === `Rx${j}`) rx[idx.get(u)!] = fAdd(rx[idx.get(u)!], fr(1))
      if (u === `Ry${j}`) ry[idx.get(u)!] = fAdd(ry[idx.get(u)!], fr(1))
    }
    const [lx, ly] = loads[j] ?? [0, 0]
    rows.push(rx)
    rhs.push(fNeg(fr(lx)))
    rows.push(ry)
    rhs.push(fNeg(fr(ly)))
  }
  const res = gauss(rows, rhs)
  if (!res.consistent) throw new Error('inconsistent truss system')
  if (!res.sol) throw new Error('singular truss system')
  const out: Record<string, Frac> = {}
  unknowns.forEach((u, i) => {
    out[u] = res.sol![i]!
  })
  return out
}

/* ------------------------------------------------------------------ */
/* THE SECTION EVALUATOR — exact left/right-body FBD rows               */
/* A cut member's force on the KEPT body is F·u(kept joint -> other),    */
/* tension positive (pulling away from the body), applied at the kept   */
/* joint. Rows: ΣM about a chosen centre, ΣFx, ΣFy.                     */
/* ------------------------------------------------------------------ */
function fbdEq(
  bodySet: Set<string>,
  cutIdx: number[],
  knowns: Array<{ j: string; fx: Frac; fy: Frac }>,
  kind: 'M' | 'Fx' | 'Fy',
  centre?: [number, number],
): Eq {
  const coeffs = cutIdx.map(() => fZero)
  let known = fZero
  for (const k of knowns) {
    const [x, y] = T3.joints[k.j]!
    if (kind === 'M') known = fAdd(known, fSub(fMul(fr(x - centre![0]), k.fy), fMul(fr(y - centre![1]), k.fx)))
    else if (kind === 'Fx') known = fAdd(known, k.fx)
    else known = fAdd(known, k.fy)
  }
  cutIdx.forEach((i, c) => {
    const [a, b] = T3.members[i]!
    const from = bodySet.has(a) ? a : b
    const to = bodySet.has(a) ? b : a
    if (bodySet.has(a) === bodySet.has(b)) throw new Error(`member ${memName(i)} is not cut by this body`)
    const [ux, uy] = unitAB(from, to)
    const [x, y] = T3.joints[from]!
    if (kind === 'M') coeffs[c] = fSub(fMul(fr(x - centre![0]), uy), fMul(fr(y - centre![1]), ux))
    else if (kind === 'Fx') coeffs[c] = ux
    else coeffs[c] = uy
  })
  return { coeffs, rhs: fNeg(known) }
}
const evalEq = (e: Eq, vals: Frac[]): Frac => {
  let s = fZero
  e.coeffs.forEach((c, i) => {
    s = fAdd(s, fMul(c, vals[i]!))
  })
  return fSub(s, e.rhs) // 0 <-> the equation holds (total moment/force is zero)
}
const combineEq = (eqs: Eq[], ks: Frac[]): Eq => ({
  coeffs: eqs[0]!.coeffs.map((_, i) => eqs.reduce((acc, e, j) => fAdd(acc, fMul(ks[j]!, e.coeffs[i]!)), fZero)),
  rhs: eqs.reduce((acc, e, j) => fAdd(acc, fMul(ks[j]!, e.rhs)), fZero),
})
const eqIsZero = (e: Eq): boolean => e.coeffs.every(fIs0) && fIs0(e.rhs)

/* boundary members of a joint subset (the honest section through it) */
const boundary = (body: Set<string>): string[] =>
  T3.members.map(([a, b], i) => (body.has(a) !== body.has(b) ? memName(i) : '')).filter(Boolean).sort()

/* reaction + load knowns for a solved truss */
const reactKnowns = (sol: Record<string, Frac>, supports: Record<string, string>): Array<{ j: string; fx: Frac; fy: Frac }> => {
  const out: Array<{ j: string; fx: Frac; fy: Frac }> = []
  for (const j of Object.keys(supports)) {
    out.push({ j, fx: sol[`Rx${j}`] ?? fZero, fy: sol[`Ry${j}`] ?? fZero })
  }
  return out
}
const loadKnowns = (loads: Record<string, [number, number]>, body: Set<string>): Array<{ j: string; fx: Frac; fy: Frac }> =>
  Object.entries(loads)
    .filter(([j]) => body.has(j))
    .map(([j, [lx, ly]]) => ({ j, fx: fr(lx), fy: fr(ly) }))

/* ================================================================== */
/* ENGINE SECTION 0 — rational core                                    */
/* ================================================================== */
{
  const a = fr(2, -4)
  check('E01 Frac normalizes: 2/(-4) = (-1)/2 with a positive denominator', a.n === -1 && a.d === 2, fStr(a))
  check('E02 exact arithmetic: 1/3 + 1/6 = 1/2 and (3/5)(5/3) = 1', fEq(fAdd(fr(1, 3), fr(1, 6)), fr(1, 2)) && fEq(fMul(fr(3, 5), fr(5, 3)), fr(1)), '')
}

/* ================================================================== */
/* ENGINE SECTION 1 — the Pratt bridge solved by joints (exact)        */
/* ================================================================== */
let pratt: Record<string, Frac>
{
  const lens = T3.members.map((_, i) => memberLen(i))
  check('E03 every member length is an integer: AB 3, BC 3, CD 3, EF 3, AE 5, EB 4, BF 5, FC 4, FD 5',
    JSON.stringify(lens) === JSON.stringify([3, 3, 3, 3, 5, 4, 5, 4, 5]), lens.join(','))
  pratt = solveTruss({ A: 'pin', D: 'roller_y' }, { B: [0, -600], C: [0, -1200] })
  check('E04 Pratt reactions: R_D = (600·3 + 1200·6)/9 = 1000 N, R_Ay = 800 N, R_Ax = 0',
    fEq(pratt['RyD']!, fr(1000)) && fEq(pratt['RyA']!, fr(800)) && fIs0(pratt['RxA']!),
    `${fStr(pratt['RyD']!)}, ${fStr(pratt['RyA']!)}, ${fStr(pratt['RxA']!)}`)
  const want = [600, 750, 750, -600, -1000, 800, -250, 1200, -1250]
  const got = T3.members.map((_, i) => pratt[`F${i}`]!)
  check('E05 Pratt full-joints census S02: AB 600 T, BC 750 T, CD 750 T, EF 600 C, AE 1000 C, EB 800 T, BF 250 C, FC 1200 T, FD 1250 C',
    got.every((g, i) => fEq(g, fr(want[i]!))), got.map(fStr).join(','))
  check('E06 the census count: m = 9, j = 6 -> m + 3 = 12 = 2j (determinate)', T3.members.length + 3 === 2 * Object.keys(T3.joints).length, '')
  check('E07 every Pratt force is an integer (the honesty receipt)', got.every(fIsInt), got.map(fStr).join(','))
}

/* ================================================================== */
/* ENGINE SECTION 2 — the Pratt SECTION (cut EF, BF, BC; left body)    */
/* ================================================================== */
const CUT: [number, number, number] = [3, 1, 6] // EF, BC, BF
const LEFT = new Set(['A', 'B', 'E'])
{
  const knowns = [...reactKnowns(pratt, { A: 'pin' }), ...loadKnowns({ B: [0, -600], C: [0, -1200] }, LEFT)]
  const MB = fbdEq(LEFT, [...CUT], knowns, 'M', [3, 0])
  const MF = fbdEq(LEFT, [...CUT], knowns, 'M', [6, 4])
  const FY = fbdEq(LEFT, [...CUT], knowns, 'Fy')
  const FX = fbdEq(LEFT, [...CUT], knowns, 'Fx')
  check('E08 ΣM_B row: −4·F_EF = 2400 -> F_EF = −600 N (C) — EF acts 4 m above B',
    fEq(MB.coeffs[0]!, fr(-4)) && fIs0(MB.coeffs[1]!) && fIs0(MB.coeffs[2]!) && fEq(fDiv(MB.rhs, MB.coeffs[0]!), fr(-600)),
    `coeffs (${MB.coeffs.map(fStr).join(', ')}) rhs ${fStr(MB.rhs)}`)
  check('E09 ΣM_F row: 4·F_BC = 3000 -> F_BC = +750 N (T) — BC acts 4 m below F',
    fIs0(MF.coeffs[0]!) && fEq(MF.coeffs[1]!, fr(4)) && fIs0(MF.coeffs[2]!) && fEq(fDiv(MF.rhs, MF.coeffs[1]!), fr(750)),
    `coeffs (${MF.coeffs.map(fStr).join(', ')}) rhs ${fStr(MF.rhs)}`)
  check('E10 ΣFy row: (4/5)·F_BF = −200 -> F_BF = −250 N (C)',
    fEq(FY.coeffs[2]!, fr(4, 5)) && fEq(fDiv(FY.rhs, FY.coeffs[2]!), fr(-250)),
    `coeffs (${FY.coeffs.map(fStr).join(', ')}) rhs ${fStr(FY.rhs)}`)
  const solved = gauss([MB.coeffs, MF.coeffs, FY.coeffs], [MB.rhs, MF.rhs, FY.rhs])
  check('E11 the 3×3 section solve is exact and equals the joint solver (EF −600, BC 750, BF −250)',
    !!solved.sol && fEq(solved.sol[0]!, pratt['F3']!) && fEq(solved.sol[1]!, pratt['F1']!) && fEq(solved.sol[2]!, pratt['F6']!),
    solved.sol ? solved.sol.map(fStr).join(',') : 'singular')
  const v = [pratt['F3']!, pratt['F1']!, pratt['F6']!]
  check('E12 the section receipts: ΣM_B, ΣM_F, ΣFy all close on the solved forces',
    fIs0(evalEq(MB, v)) && fIs0(evalEq(MF, v)) && fIs0(evalEq(FY, v)), '')
  const fxReceipt = fAdd(fAdd(pratt['F3']!, pratt['F1']!), fMul(pratt['F6']!, fr(3, 5)))
  check('E13 ΣFx receipt: −600 + 750 + (−250)(3/5) = −600 + 750 − 150 = 0', fIs0(fxReceipt) && fIs0(evalEq(FX, v)), fStr(fxReceipt))
  // right body {C, D, F}: same unknowns, tension pulls the right body toward the left
  const RIGHT = new Set(['C', 'D', 'F'])
  const rKnowns = [...reactKnowns(pratt, { D: 'roller_y' }), ...loadKnowns({ B: [0, -600], C: [0, -1200] }, RIGHT)]
  const FXR = fbdEq(RIGHT, [...CUT], rKnowns, 'Fx')
  const FYR = fbdEq(RIGHT, [...CUT], rKnowns, 'Fy')
  check('E14 right-body ΣFx receipt: +600 (EF) + 150 (BF) − 750 (BC) = 0',
    fIs0(evalEq(FXR, v)) && fEq(fMul(pratt['F3']!, fr(-1)), fr(600)) && fEq(fMul(pratt['F6']!, fr(-3, 5)), fr(150)), fStr(evalEq(FXR, v)))
  check('E15 right-body ΣFy receipt: 1000 − 1200 + 200 = 0',
    fIs0(evalEq(FYR, v)) && fEq(fMul(pratt['F6']!, fr(4, 5)), fr(-200)), fStr(evalEq(FYR, v)))
  check('E16 the arms from the coordinates: EF acts |4 − 0| = 4 m above B, BC |0 − 4| = 4 m below F',
    Math.abs(T3.joints['E']![1] - T3.joints['B']![1]) === 4 && Math.abs(T3.joints['B']![1] - T3.joints['F']![1]) === 4, '4, 4')
}

/* ================================================================== */
/* ENGINE SECTION 3 — the OVERHANG truss (roller at C, 1800 N at D)    */
/* ================================================================== */
let over: Record<string, Frac>
{
  over = solveTruss({ A: 'pin', C: 'roller_y' }, { D: [0, -1800] })
  check('E17 overhang reactions: R_C = 1800·9/6 = 2700 N, R_Ay = −900 N (the hold-down)',
    fEq(over['RyC']!, fr(2700)) && fEq(over['RyA']!, fr(-900)) && fIs0(over['RxA']!), `${fStr(over['RyC']!)}, ${fStr(over['RyA']!)}`)
  const wantO = [-675, -1350, -1350, 675, 1125, -900, 1125, -2700, 2250]
  const gotO = T3.members.map((_, i) => over[`F${i}`]!)
  check('E18 overhang full census O02: AB 675 C, BC 1350 C, CD 1350 C, EF 675 T, AE 1125 T, EB 900 C, BF 1125 T, FC 2700 C, FD 2250 T',
    gotO.every((g, i) => fEq(g, fr(wantO[i]!))), gotO.map(fStr).join(','))
  const knowns = [...reactKnowns(over, { A: 'pin' }), ...loadKnowns({ D: [0, -1800] }, LEFT)]
  const MB = fbdEq(LEFT, [...CUT], knowns, 'M', [3, 0])
  const MF = fbdEq(LEFT, [...CUT], knowns, 'M', [6, 4])
  const FY = fbdEq(LEFT, [...CUT], knowns, 'Fy')
  const FX = fbdEq(LEFT, [...CUT], knowns, 'Fx')
  const solved = gauss([MB.coeffs, MF.coeffs, FY.coeffs], [MB.rhs, MF.rhs, FY.rhs])
  check('E19 overhang section (EF, BF, BC): EF 675 T, BC −1350 C, BF 1125 T — exact 3×3 solve = joint solver',
    !!solved.sol && fEq(solved.sol[0]!, fr(675)) && fEq(solved.sol[1]!, fr(-1350)) && fEq(solved.sol[2]!, fr(1125))
      && fEq(solved.sol[0]!, over['F3']!) && fEq(solved.sol[1]!, over['F1']!) && fEq(solved.sol[2]!, over['F6']!),
    solved.sol ? solved.sol.map(fStr).join(',') : 'singular')
  const v = [over['F3']!, over['F1']!, over['F6']!]
  const rMB = fSub(fr(2700), fMul(fr(4), over['F3']!))
  const rMF = fAdd(fMul(fr(4), over['F1']!), fr(5400))
  const rFY = fAdd(fr(-900), fMul(fr(4, 5), over['F6']!))
  const rFX = fAdd(fAdd(over['F3']!, over['F1']!), fMul(over['F6']!, fr(3, 5)))
  check('E20 overhang receipts: ΣM_B 2700 − 4·675 = 0; ΣM_F 4·(−1350) + 5400 = 0; ΣFy −900 + 0.8·1125 = 0; ΣFx 675 − 1350 + 675 = 0',
    fIs0(rMB) && fIs0(rMF) && fIs0(rFY) && fIs0(rFX)
      && fIs0(evalEq(MB, v)) && fIs0(evalEq(MF, v)) && fIs0(evalEq(FY, v)) && fIs0(evalEq(FX, v)),
    `${fStr(rMB)}, ${fStr(rMF)}, ${fStr(rFY)}, ${fStr(rFX)}`)
}

/* ================================================================== */
/* ENGINE SECTION 4 — the 4-member-cut degeneracies (rank 3 of 4)      */
/* ================================================================== */
{
  // (a) the honest boundary of the left body {A, B, E} — the spec's claimed
  // 4-set {EF, BF, FC, BC} is NOT a section: FC is internal to the right body.
  const bLeft = boundary(LEFT)
  check('E21 the section through {A, B, E} cuts exactly {EF, BF, BC} — FC is internal to the right body, so "EF/BF/FC/BC" is not a cut',
    JSON.stringify(bLeft) === JSON.stringify(['BC', 'BF', 'EF']), bLeft.join(','))
  // (b) the mid-panel 4-member cut {EF, BF, FC, CD}, body {A, B, C, E}
  const MID = new Set(['A', 'B', 'C', 'E'])
  const cutMid = [3, 6, 7, 2] // EF, BF, FC, CD
  const bMid = boundary(MID)
  check('E22 the section through {A, B, C, E} cuts exactly {EF, BF, FC, CD} — a true 4-member cut',
    JSON.stringify(bMid) === JSON.stringify(['BF', 'CD', 'EF', 'FC']), bMid.join(','))
  const knownsMid = [...reactKnowns(pratt, { A: 'pin' }), ...loadKnowns({ B: [0, -600], C: [0, -1200] }, MID)]
  const MB = fbdEq(MID, cutMid, knownsMid, 'M', [3, 0])
  const MF = fbdEq(MID, cutMid, knownsMid, 'M', [6, 4])
  const FX = fbdEq(MID, cutMid, knownsMid, 'Fx')
  const FY = fbdEq(MID, cutMid, knownsMid, 'Fy')
  const rankMid = rankF([MB.coeffs, MF.coeffs, FX.coeffs, FY.coeffs])
  check('E23 the mid-panel 4-member cut: rank 3 for 4 unknowns — three independent equations only (indeterminate)',
    rankMid === 3, `rank=${rankMid}`)
  check('E24 ΣM_F still works (EF, BF, FC are concurrent at F): 4·F_CD = 3000 -> F_CD = +750 N (the bottom chord)',
    fEq(MF.coeffs[3]!, fr(4)) && fEq(fDiv(MF.rhs, MF.coeffs[3]!), fr(750)) && fEq(fDiv(MF.rhs, MF.coeffs[3]!), pratt['F2']!),
    `coeffs (${MF.coeffs.map(fStr).join(', ')}) rhs ${fStr(MF.rhs)}`)
  const vMid = [pratt['F3']!, pratt['F6']!, pratt['F7']!, pratt['F2']!]
  const depMid = combineEq([MB, MF, FX, FY], [fr(1), fr(-1), fr(4), fr(-3)])
  const mbVal = evalEq(MB, vMid)
  const rhsMid = fAdd(fSub(fZero, fr(0)), MB.rhs)
  check('E25 the mid-panel dependency: ΣM_B = ΣM_F − 4ΣFx + 3ΣFy — an identity (coefficients AND rhs zero); with the true forces −4(−600) + 3(1200) = 6000 = 6000',
    eqIsZero(depMid) && fIs0(mbVal) && fEq(rhsMid, fr(6000)) && fEq(fAdd(fMul(fr(-4), pratt['F3']!), fMul(fr(3), pratt['F7']!)), fr(6000)),
    `dep=(${depMid.coeffs.map(fStr).join(',')} | ${fStr(depMid.rhs)})`)
  check('E26 the mid-panel cut with all four true forces satisfies every row (the system is consistent, merely rank-deficient)',
    fIs0(evalEq(MB, vMid)) && fIs0(evalEq(MF, vMid)) && fIs0(evalEq(FX, vMid)) && fIs0(evalEq(FY, vMid)), '')
  // (c) the left-panel 4-member cut {AE, EB, BF, BC}, body {A, B}
  const LP = new Set(['A', 'B'])
  const cutLP = [4, 5, 6, 1] // AE, EB, BF, BC
  const bLP = boundary(LP)
  check('E27 the section through {A, B} cuts exactly {AE, EB, BF, BC} — the left-panel 4-member cut',
    JSON.stringify(bLP) === JSON.stringify(['AE', 'BC', 'BF', 'EB']), bLP.join(','))
  const knownsLP = [...reactKnowns(pratt, { A: 'pin' }), ...loadKnowns({ B: [0, -600], C: [0, -1200] }, LP)]
  const MB2 = fbdEq(LP, cutLP, knownsLP, 'M', [3, 0])
  const ME = fbdEq(LP, cutLP, knownsLP, 'M', [3, 4])
  const FX2 = fbdEq(LP, cutLP, knownsLP, 'Fx')
  const FY2 = fbdEq(LP, cutLP, knownsLP, 'Fy')
  const rankLP = rankF([MB2.coeffs, ME.coeffs, FX2.coeffs, FY2.coeffs])
  check('E28 the left-panel 4-member cut: rank 3 for 4 unknowns — indeterminate',
    rankLP === 3, `rank=${rankLP}`)
  check('E29 ΣM_B kills EB, BF, BC (all through B): −(12/5)·F_AE = 2400 -> F_AE = −1000 N (C)',
    fEq(MB2.coeffs[0]!, fr(-12, 5)) && fEq(fDiv(MB2.rhs, MB2.coeffs[0]!), fr(-1000)) && fEq(pratt['F4']!, fr(-1000)),
    `coeffs (${MB2.coeffs.map(fStr).join(', ')}) rhs ${fStr(MB2.rhs)}`)
  const depLP = combineEq([ME, MB2, FX2], [fr(1), fr(-1), fr(-4)])
  check('E30 the left-panel dependency: ΣM_E = ΣM_B + 4ΣFx — an identity; with the true forces (12/5)(−250) + 4(750) = 2400 = 2400',
    eqIsZero(depLP) && fEq(ME.rhs, fr(2400)) && fEq(fAdd(fMul(fr(12, 5), pratt['F6']!), fMul(fr(4), pratt['F1']!)), fr(2400)),
    `dep=(${depLP.coeffs.map(fStr).join(',')} | ${fStr(depLP.rhs)})`)
  const vLP = [pratt['F4']!, pratt['F5']!, pratt['F6']!, pratt['F1']!]
  check('E31 the left-panel cut with all four true forces satisfies every row (consistent, rank-deficient)',
    fIs0(evalEq(MB2, vLP)) && fIs0(evalEq(ME, vLP)) && fIs0(evalEq(FX2, vLP)) && fIs0(evalEq(FY2, vLP)), '')
}

/* ================================================================== */
/* ENGINE SECTION 5 — influence coefficients for EF (unit loads)       */
/* ================================================================== */
{
  const efOf = (loads: Record<string, [number, number]>): Frac => solveTruss({ A: 'pin', D: 'roller_y' }, loads)['F3']!
  const iB = efOf({ B: [0, -1] })
  const iC = efOf({ C: [0, -1] })
  const iE = efOf({ E: [0, -1] })
  check('E32 influence coefficient of EF for a unit load at B: ΣM_B with R_A = 2/3 -> F_EF = −1/2 per unit',
    fEq(iB, fr(-1, 2)), fStr(iB))
  check('E33 influence coefficient of EF for a unit load at C: R_A = 1/3 -> F_EF = −1/4 per unit',
    fEq(iC, fr(-1, 4)), fStr(iC))
  check('E34 influence coefficient of EF for a unit load at E (directly above B, zero arm about B): F_EF = −1/2 per unit — the engine overrules the spec’s −0.375 (that is the OVERHANG’s value)',
    fEq(iE, fr(-1, 2)), fStr(iE))
  const recon = fAdd(fMul(fr(600), iB), fMul(fr(1200), iC))
  check('E35 the reconstruction: 600·(−1/2) + 1200·(−1/4) = −300 − 300 = −600 N = the witness EF',
    fEq(recon, fr(-600)) && fEq(recon, pratt['F3']!), fStr(recon))
  const reconE = fAdd(fAdd(fMul(fr(600), iB), fMul(fr(1200), iC)), fMul(fr(600), iE))
  check('E36 linearity cross-check: + 600 at E -> −900 N, exactly Ex10’s EF',
    fEq(reconE, fr(-900)), fStr(reconE))
  const ovE = solveTruss({ A: 'pin', C: 'roller_y' }, { E: [0, -1] })['F3']!
  check('E37 the OVERHANG’s unit-at-E coefficient is −3/8 = −0.375 (R_A = 1/2 there) — the source of the spec’s slip',
    fEq(ovE, fr(-3, 8)), fStr(ovE))
}

/* ================================================================== */
/* ENGINE SECTION 6 — every exercise witness Ex1..Ex15                 */
/* ================================================================== */
{
  const section = (sol: Record<string, Frac>, loads: Record<string, [number, number]>, sup: Record<string, string>): [Frac, Frac, Frac] => {
    void loads
    void sup
    return [sol['F3']!, sol['F1']!, sol['F6']!]
  }
  // Ex1 — doubled loads
  const s1 = solveTruss({ A: 'pin', D: 'roller_y' }, { B: [0, -1200], C: [0, -2400] })
  const [e1, b1, f1] = section(s1, {}, {})
  check('E38 Ex1 (1200 at B, 2400 at C): R_A = 1600, R_D = 2000; EF = −1200 C, BC = +1500 T, BF = −500 C',
    fEq(s1['RyA']!, fr(1600)) && fEq(s1['RyD']!, fr(2000)) && fEq(e1, fr(-1200)) && fEq(b1, fr(1500)) && fEq(f1, fr(-500)),
    `${fStr(s1['RyA']!)}, ${fStr(s1['RyD']!)}, ${fStr(e1)}, ${fStr(b1)}, ${fStr(f1)}`)
  // Ex2 — overhang, 1200 at D
  const s2 = solveTruss({ A: 'pin', C: 'roller_y' }, { D: [0, -1200] })
  const [e2, b2, f2] = [s2['F3']!, s2['F1']!, s2['F6']!]
  check('E39 Ex2 (overhang, 1200 at D): R_C = 1800, R_Ay = −600; EF = 450 T, BC = −900 C, BF = 750 T',
    fEq(s2['RyC']!, fr(1800)) && fEq(s2['RyA']!, fr(-600)) && fEq(e2, fr(450)) && fEq(b2, fr(-900)) && fEq(f2, fr(750)),
    `${fStr(s2['RyC']!)}, ${fStr(s2['RyA']!)}, ${fStr(e2)}, ${fStr(b2)}, ${fStr(f2)}`)
  // Ex3 — 1800 at B, 900 at C (the spec’s register is overruled: it is internally inconsistent)
  const s3 = solveTruss({ A: 'pin', D: 'roller_y' }, { B: [0, -1800], C: [0, -900] })
  const [e3, b3, f3] = [s3['F3']!, s3['F1']!, s3['F6']!]
  check('E40 Ex3 (1800 at B, 900 at C): R_A = 1500, R_D = 1200; EF = −1125 C, BC = +900 T, BF = +375 T — the engine overrules the spec’s (1200/1200, −900/450/750), which no load set can produce',
    fEq(s3['RyA']!, fr(1500)) && fEq(s3['RyD']!, fr(1200)) && fEq(e3, fr(-1125)) && fEq(b3, fr(900)) && fEq(f3, fr(375)),
    `${fStr(s3['RyA']!)}, ${fStr(s3['RyD']!)}, ${fStr(e3)}, ${fStr(b3)}, ${fStr(f3)}`)
  check('E41 Ex3 audit: ΣFy on the left body — 1500 − 1800 + (4/5)(375) = 0 and ΣM_B — −3(1500) − 4(−1125) = 0',
    fIs0(fAdd(fSub(fr(1500), fr(1800)), fMul(fr(4, 5), f3))) && fIs0(fAdd(fMul(fr(-3), fr(1500)), fMul(fr(-4), e3))), '')
  // Ex4 — the overhang right-body two-member cut {FD, CD}, body {D}
  const BODY_D = new Set(['D'])
  const knowns4 = [...reactKnowns(over, {}), ...loadKnowns({ D: [0, -1800] }, BODY_D)]
  const cut4 = [8, 2] // FD, CD
  const FX4 = fbdEq(BODY_D, cut4, knowns4, 'Fx')
  const FY4 = fbdEq(BODY_D, cut4, knowns4, 'Fy')
  const sol4 = gauss([FX4.coeffs, FY4.coeffs], [FX4.rhs, FY4.rhs])
  check('E42 Ex4 (right-body two-member cut FD, CD on {D}): FD = 2250 T, CD = −1350 C — two non-parallel members, two equations, determined',
    !!sol4.sol && fEq(sol4.sol[0]!, fr(2250)) && fEq(sol4.sol[1]!, fr(-1350))
      && fEq(sol4.sol[0]!, over['F8']!) && fEq(sol4.sol[1]!, over['F2']!),
    sol4.sol ? sol4.sol.map(fStr).join(',') : 'singular')
  // Ex5 — the added horizontal load leaves the cut unchanged
  const s5 = solveTruss({ A: 'pin', D: 'roller_y' }, { B: [300, -600], C: [0, -1200] })
  check('E43 Ex5 (+300 N horizontal at B): R_Ax = −300, R_Ay = 800, R_D = 1000; the cut UNCHANGED — EF −600, BC +750, BF −250',
    fEq(s5['RxA']!, fr(-300)) && fEq(s5['RyA']!, fr(800)) && fEq(s5['RyD']!, fr(1000))
      && fEq(s5['F3']!, fr(-600)) && fEq(s5['F1']!, fr(750)) && fEq(s5['F6']!, fr(-250)),
    `${fStr(s5['RxA']!)}, ${fStr(s5['F3']!)}, ${fStr(s5['F1']!)}, ${fStr(s5['F6']!)}`)
  const LEFT5 = new Set(['A', 'B', 'E'])
  const k5 = [...reactKnowns(s5, { A: 'pin' }), ...loadKnowns({ B: [300, -600], C: [0, -1200] }, LEFT5)]
  const MB5 = fbdEq(LEFT5, [...CUT], k5, 'M', [3, 0])
  const MF5 = fbdEq(LEFT5, [...CUT], k5, 'M', [6, 4])
  const v5 = [s5['F3']!, s5['F1']!, s5['F6']!]
  check('E44 Ex5 receipts: the +300 load at B and the −300 reaction at A cancel about both B and F (ΣM_B, ΣM_F close on the unchanged forces)',
    fIs0(evalEq(MB5, v5)) && fIs0(evalEq(MF5, v5)), `${fStr(evalEq(MB5, v5))}, ${fStr(evalEq(MF5, v5))}`)
  // Ex6 — overhang, 2400 at D
  const s6 = solveTruss({ A: 'pin', C: 'roller_y' }, { D: [0, -2400] })
  check('E45 Ex6 (overhang, 2400 at D): R_C = 3600, R_Ay = −1200; EF = 900 T, BC = −1800 C, BF = 1500 T',
    fEq(s6['RyC']!, fr(3600)) && fEq(s6['RyA']!, fr(-1200)) && fEq(s6['F3']!, fr(900)) && fEq(s6['F1']!, fr(-1800)) && fEq(s6['F6']!, fr(1500)),
    `${fStr(s6['RyC']!)}, ${fStr(s6['RyA']!)}, ${fStr(s6['F3']!)}, ${fStr(s6['F1']!)}, ${fStr(s6['F6']!)}`)
  // Ex7 / Ex8 — the two censuses (S02 / O02) are E05 / E18; restate as the exercise witnesses
  check('E46 Ex7 (the Pratt full census) = S02: the nine integers of E05, exact',
    T3.members.map((_, i) => fEq(pratt[`F${i}`]!, fr([600, 750, 750, -600, -1000, 800, -250, 1200, -1250][i]!))).every(Boolean), '')
  check('E47 Ex8 (the overhang full census) = O02: the nine integers of E18, exact',
    T3.members.map((_, i) => fEq(over[`F${i}`]!, fr([-675, -1350, -1350, 675, 1125, -900, 1125, -2700, 2250][i]!))).every(Boolean), '')
  // Ex9 — the left-panel cut degenerates to joint A
  const BODY_A = new Set(['A'])
  const knowns9 = [...reactKnowns(pratt, { A: 'pin' }), ...loadKnowns({ B: [0, -600], C: [0, -1200] }, BODY_A)]
  const cut9 = [4, 0] // AE, AB
  const FX9 = fbdEq(BODY_A, cut9, knowns9, 'Fx')
  const FY9 = fbdEq(BODY_A, cut9, knowns9, 'Fy')
  const sol9 = gauss([FX9.coeffs, FY9.coeffs], [FX9.rhs, FY9.rhs])
  check('E48 Ex9 (the left-panel cut AE, EB, AB on {A} — a section through a panel’s end is a joint): F_AE = −1000 C, F_AB = +600 T',
    !!sol9.sol && fEq(sol9.sol[0]!, fr(-1000)) && fEq(sol9.sol[1]!, fr(600))
      && fEq(sol9.sol[0]!, pratt['F4']!) && fEq(sol9.sol[1]!, pratt['F0']!),
    sol9.sol ? sol9.sol.map(fStr).join(',') : 'singular')
  // Ex10 — three loads, one of them at E
  const s10 = solveTruss({ A: 'pin', D: 'roller_y' }, { B: [0, -600], C: [0, -1200], E: [0, -600] })
  check('E49 Ex10 (600 at B, 1200 at C, 600 at E): R_A = R_D = 1200; EF = −900 C, BC = +900 T, BF = 0 — a zero by the section',
    fEq(s10['RyA']!, fr(1200)) && fEq(s10['RyD']!, fr(1200)) && fEq(s10['F3']!, fr(-900)) && fEq(s10['F1']!, fr(900)) && fIs0(s10['F6']!),
    `${fStr(s10['RyA']!)}, ${fStr(s10['RyD']!)}, ${fStr(s10['F3']!)}, ${fStr(s10['F1']!)}, ${fStr(s10['F6']!)}`)
  // Ex11 — 900 at B, C and E (the spec’s register is the vertical-arm error; the engine overrules)
  const s11 = solveTruss({ A: 'pin', D: 'roller_y' }, { B: [0, -900], C: [0, -900], E: [0, -900] })
  check('E50 Ex11 (900 at B, C and E): R_A = 1500, R_D = 1200; EF = −1125 C, BC = +900 T, BF = +375 T — the engine overrules the spec’s (2200/500, −1650/1950/−500), which needs the E-load’s arm about A to be 4 m instead of 3 m',
    fEq(s11['RyA']!, fr(1500)) && fEq(s11['RyD']!, fr(1200)) && fEq(s11['F3']!, fr(-1125)) && fEq(s11['F1']!, fr(900)) && fEq(s11['F6']!, fr(375)),
    `${fStr(s11['RyA']!)}, ${fStr(s11['RyD']!)}, ${fStr(s11['F3']!)}, ${fStr(s11['F1']!)}, ${fStr(s11['F6']!)}`)
  check('E51 Ex11 audit: the load at E is 3 m (not 4 m) from A — ΣM_A: 9·1200 = 3·900 + 6·900 + 3·900 = 10800',
    fEq(fMul(fr(9), s11['RyD']!), fr(3 * 900 + 6 * 900 + 3 * 900)), fStr(fMul(fr(9), s11['RyD']!)))
  // Ex12 — overhang with 1800 at D AND 900 at C: the cut unchanged
  const s12 = solveTruss({ A: 'pin', C: 'roller_y' }, { D: [0, -1800], C: [0, -900] })
  check('E52 Ex12 (overhang, 1800 at D + 900 at C): R_C = 3600, R_Ay = −900; the cut UNCHANGED — EF 675 T, BC −1350 C, BF 1125 T',
    fEq(s12['RyC']!, fr(3600)) && fEq(s12['RyA']!, fr(-900)) && fEq(s12['F3']!, fr(675)) && fEq(s12['F1']!, fr(-1350)) && fEq(s12['F6']!, fr(1125)),
    `${fStr(s12['RyC']!)}, ${fStr(s12['RyA']!)}, ${fStr(s12['F3']!)}, ${fStr(s12['F1']!)}, ${fStr(s12['F6']!)}`)
  // Ex13 — the degeneracy: E23–E31 carry the full proof; restate the two identities
  check('E53 Ex13 (the 4-member cut): rank 3 for 4 unknowns on BOTH honest cuts; ΣM_F still yields the bottom chord 750 and ΣM_B the tie −1000; the dependencies are 6000 = 6000 (mid-panel) and 2400 = 2400 (left-panel)',
    rankF([fbdEq(new Set(['A', 'B', 'C', 'E']), [3, 6, 7, 2], [...reactKnowns(pratt, { A: 'pin' }), ...loadKnowns({ B: [0, -600], C: [0, -1200] }, new Set(['A', 'B', 'C', 'E']))], 'M', [3, 0]).coeffs,
      fbdEq(new Set(['A', 'B', 'C', 'E']), [3, 6, 7, 2], [...reactKnowns(pratt, { A: 'pin' }), ...loadKnowns({ B: [0, -600], C: [0, -1200] }, new Set(['A', 'B', 'C', 'E']))], 'M', [6, 4]).coeffs,
      fbdEq(new Set(['A', 'B', 'C', 'E']), [3, 6, 7, 2], [...reactKnowns(pratt, { A: 'pin' }), ...loadKnowns({ B: [0, -600], C: [0, -1200] }, new Set(['A', 'B', 'C', 'E']))], 'Fx').coeffs,
      fbdEq(new Set(['A', 'B', 'C', 'E']), [3, 6, 7, 2], [...reactKnowns(pratt, { A: 'pin' }), ...loadKnowns({ B: [0, -600], C: [0, -1200] }, new Set(['A', 'B', 'C', 'E']))], 'Fy').coeffs]) === 3
      && fEq(fAdd(fMul(fr(-4), pratt['F3']!), fMul(fr(3), pratt['F7']!)), fr(6000))
      && fEq(fAdd(fMul(fr(12, 5), pratt['F6']!), fMul(fr(4), pratt['F1']!)), fr(2400)), '')
  // Ex14 — the influence coefficients (E32–E37); restate the reconstruction
  check('E54 Ex14 (influence coefficients for EF): −1/2 at B, −1/4 at C, −1/2 at E per unit -> 600(−1/2) + 1200(−1/4) = −600 = the witness',
    fEq(solveTruss({ A: 'pin', D: 'roller_y' }, { B: [0, -1] })['F3']!, fr(-1, 2))
      && fEq(solveTruss({ A: 'pin', D: 'roller_y' }, { C: [0, -1] })['F3']!, fr(-1, 4))
      && fEq(solveTruss({ A: 'pin', D: 'roller_y' }, { E: [0, -1] })['F3']!, fr(-1, 2))
      && fEq(fAdd(fMul(fr(600), fr(-1, 2)), fMul(fr(1200), fr(-1, 4))), fr(-600)), '')
  // Ex15 — the design read: F_EF = −0.75P; rated 1200 N -> P_max = 1600 N
  const coef = fAdd(fr(-1, 2), fr(-1, 4))
  check('E55 Ex15 (the design read): equal loads P at B and C -> F_EF = −0.75P; rated 1200 N -> P_max = 1600 N',
    fEq(coef, fr(-3, 4)) && fEq(fDiv(fr(-1200), coef), fr(1600)) && fEq(fMul(fr(1600), coef), fr(-1200)),
    `${fStr(coef)}, P_max=${fStr(fDiv(fr(-1200), coef))}`)
  const s15 = solveTruss({ A: 'pin', D: 'roller_y' }, { B: [0, -1600], C: [0, -1600] })
  check('E56 Ex15 audit: with P = 1600 N at B and C the solved EF is exactly −1200 N (the rating)',
    fEq(s15['F3']!, fr(-1200)), fStr(s15['F3']!))
}

/* ================================================================== */
/* ENGINE SECTION 7 — quiz-key self-check                              */
/* ================================================================== */
{
  const k = [0, 1, 3, 2, 0]
  check('E57 quiz key 3.2 pinned [0,1,3,2,0] (\'01320\')', JSON.stringify(k) === JSON.stringify([0, 1, 3, 2, 0]), k.join(''))
  check('E58 the key differs from every ch.1/ch.2 key (12031, 20312, 03120, 31023, 10231) and from 3.1\'s 23102 and 3.3\'s 32013',
    !['12031', '20312', '03120', '31023', '10231', '23102', '32013'].includes(k.join('')), k.join(''))
  check('E59 every quiz index is in range for 4-option items', k.every((i) => i >= 0 && i <= 3), 'in range')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonMech302?: Lesson } | null = null
  try {
    mod = await import('./part-mech302')
    pcheck('P01 part file loads and exports lessonMech302', !!mod?.lessonMech302, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonMech302', false, String(e))
  }
  const lesson = mod?.lessonMech302
  if (!lesson) return

  // P02 — quiz keys [0,1,3,2,0], 4 options each, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [0,1,3,2,0]', JSON.stringify(keys) === JSON.stringify([0, 1, 3, 2, 0]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 4 options', quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['three', 'B', 'down', 'concurrent', '600']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.toLowerCase().includes(tokens[idx]!.toLowerCase()), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 60, i.explain.slice(0, 60))
    })
  }

  // P03 — exercises: exactly 15 questions spanning L1..L6, full steps + answers
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P03a exercises block exists', false, 'no exercises block')
  } else {
    const levels = exBlock.sets.map((s) => s.level)
    const spanned = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => levels.includes(L))
    pcheck('P03a sets span L1..L6', spanned, `levels=${levels.join(',')}`)
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P03b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P03c every question has a non-empty steps solution + answer',
      allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const set of exBlock.sets) for (const q of set.questions) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++; else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08 every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >=3 solution figures inside exercises (left-body FBD, moment-centre diagram, overhang section, 4-member cut, influence panel)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4; plan: 5)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=4 body figure blocks (census, section cut, moment arms, overhang, valid-cut rules)', bodyFigs >= 4, `count=${bodyFigs}`)
  // P04c — solution figures (example + exercise)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >=3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)
  const allCaptions = [
    ...lesson.blocks.filter((b) => b.kind === 'figure').map((b) => (b as { caption: string }).caption),
    ...exFigs.flatMap((e) => (e.figures ?? []).map((f) => f.caption)),
    ...(lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
      .flatMap((b) => b.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption)))),
  ].join(' | ').toLowerCase()
  pcheck('P04d the named solution figures exist: a left-body section free-body diagram, a moment-centre diagram, an overhang section',
    /free-body/.test(allCaptions) && /moment.cent/.test(allCaptions) && /overhang/.test(allCaptions), allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 >=1 terms block with >=6 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >=4 formula cards incl. the three section equations, the moment-centre rule, the three-member rule and the influence coefficient',
    formulas.length >= 4 &&
    formulas.some((f) => /section/i.test(f.name)) &&
    formulas.some((f) => /moment/i.test(f.name)) &&
    formulas.some((f) => /three/i.test(f.name)) &&
    formulas.some((f) => /influence/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))
  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 6000 (target 9000+)', wc >= 6000, `countLessonWords=${wc}`)
  // P09 — SVG law
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P09a >=7 SVGs collected (>=4 body + >=3 solution)', svgs.length >= 7, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the vivid palette (+ paper plate #fffdf5)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  const clipFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1]!)
    for (const m of s.matchAll(/<text x="([0-9.]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]!), fs = parseFloat(m[2]!), anch = m[3]!, t = m[4]!
      const w = t.length * fs * 0.62
      const left = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const right = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      if (left < 7 || right > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
  }
  pcheck('P09h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  // P09i — label-vs-label collisions (computed text boxes must not overlap)
  const collide: string[] = []
  for (const s of svgs) {
    const boxes: Array<{ l: number; r: number; t: number; b: number; s: string }> = []
    for (const m of s.matchAll(/<text x="([0-9.]+)"[^>]*y="([0-9.]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]!), y = parseFloat(m[2]!), fs = parseFloat(m[3]!), anch = m[4]!, t = m[5]!
      const w = t.length * fs * 0.62
      const l = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      boxes.push({ l, r: l + w, t: y - fs, b: y + fs * 0.35, s: t })
    }
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i]!, b2 = boxes[j]!
      if (a.l < b2.r && b2.l < a.r && a.t < b2.b && b2.t < a.b) collide.push(`"${a.s}" x "${b2.s}"`)
    }
  }
  pcheck('P09i no two SVG labels collide (computed boxes)', collide.length === 0, collide.slice(0, 4).join(' ; '))
  // P10 — math-span laws
  const mathSpans: string[] = []
  const prose: string[] = []
  const collect = (s: string): void => {
    for (const m of s.matchAll(/\$([^$]*)\$/g)) mathSpans.push(m[1]!)
    prose.push(s.replace(/\$[^$]*\$/g, ''))
  }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    for (const key of ['text', 'title', 'statement', 'result', 'note', 'caption', 'name', 'q', 'answer']) {
      const v = b[key]
      if (typeof v === 'string') collect(v)
    }
    if (b.kind === 'callout') { const c = b as { title: string; text: string }; collect(c.title); collect(c.text) }
    if (b.kind === 'quiz') for (const it of (b as { items: Array<{ q: string; options: string[]; explain: string }> }).items) { collect(it.q); it.options.forEach(collect); collect(it.explain) }
    if (b.kind === 'terms') for (const t of (b as { items: Array<{ term: string; def: string }> }).items) { collect(t.term); collect(t.def) }
    if (b.kind === 'derivation') { const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string }>; result: string }; collect(d.title); collect(d.statement); collect(d.result); for (const s of d.steps) { collect(s.label); collect(s.explanation) } }
    if (b.kind === 'example') { const e = b as { title: string; steps: string[] }; collect(e.title); e.steps.forEach(collect) }
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of s.questions) { collect(q.q); q.solution.forEach(collect); collect(q.answer ?? '') }
    if (b.kind === 'list') for (const it of (b as { items: string[] }).items) collect(it)
    if (b.kind === 'table') { const t = b as { head: string[]; rows: string[][]; caption?: string }; if (t.caption) collect(t.caption); t.head.forEach(collect); t.rows.flat().forEach(collect) }
    if (b.kind === 'formula') { const fo = b as { name: string; note?: string }; collect(fo.name); if (fo.note) collect(fo.note) }
    if (b.kind === 'heading') collect((b as { text: string }).text)
  }
  pcheck('P10a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  pcheck('P10b no $$ delimiters and no \\dfrac in prose', prose.every((t) => !t.includes('$$') && !t.includes('\\dfrac')), '')
  pcheck('P10c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]!).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P10d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  // P10e — THE KATEX ESCAPE LAW: scan the part SOURCE for lone backslash-letter
  // sequences (a lone \S, \v, \t, \b is a JS escape; every TeX command must be \\)
  let lone: string[] = []
  try {
    const { readFileSync } = await import('node:fs')
    const src = readFileSync('docs/research/mech-ch03-wip/part-mech302.ts', 'utf8')
    const stripped = src.replace(/\\\\/g, '').replace(/\\u[0-9a-fA-F]{4}/g, '').replace(/\\'/g, '').replace(/\\"/g, '')
    lone = [...stripped.matchAll(/\\([a-zA-Z])/g)].map((m) => m[1]!)
  } catch (e) {
    pcheck('P10e part source readable for the TeX-escape scan', false, String(e))
  }
  pcheck('P10e THE KATEX ESCAPE LAW: no lone backslash-letter TeX command in TS string literals (every TeX command double-backslashed)', lone.length === 0, lone.slice(0, 8).join(','))
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'mech-trusses-the-method-of-sections' && lesson.number === '3.2' && lesson.title === 'Trusses: the Method of Sections', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [beer-johnston-9e-toc, hibbeler-14e-statics, nptel-noc-engmech]', JSON.stringify(lesson.sources) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [mech-trusses-the-method-of-joints]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['mech-trusses-the-method-of-joints']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['method of sections', 'section cut', 'moment centre', 'three-member rule', 'compound truss', 'influence coefficient', 'hold-down reaction', 'chord force']
  const conceptsOk = pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc)))
  pcheck('P14 concepts 5-8 covering the pinned eight + objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && conceptsOk && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 28)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the census tables carry the pinned nine + nine
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const flat = tables.map((t) => t.rows.flat().join(' ')).join(' | ')
  pcheck('P19 the census tables exist with all eighteen pinned member forces (600, 750, 750, −600, 1000, 800, 250, 1200, 1250 and 675, 1350, 1350, 675, 1125, 900, 1125, 2700, 2250)',
    tables.length >= 2 && ['600', '750', '1000', '800', '250', '1200', '1250', '675', '1350', '1125', '900', '2700', '2250'].every((s) => flat.includes(s)),
    `tables=${tables.length}`)
  // P20 — every pinned exercise number appears somewhere in the exercises block
  const exText = JSON.stringify(lesson.blocks.filter((b) => b.kind === 'exercises'))
  const need = ['1600', '2000', '1500', '1200', '1125', '375', '2250', '1350', '2700', '3600', '900', '600', '750', '250', '450', '1800', '1600', '6000', '2400', '0.75', '1600 N']
  const missing = need.filter((s) => !exText.includes(s))
  pcheck('P20 the pinned exercise register appears in the exercises block (1600, 2000, 1125, 375, 2250, 2700, 3600, 0.75 …)', missing.length === 0, missing.join(','))
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('mech302-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('mech302-pins', pins)
const fail = e.fail + p.fail
console.log(`mech302 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
