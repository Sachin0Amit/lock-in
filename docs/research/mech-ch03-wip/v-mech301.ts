import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-mech301.ts — verify-first ENGINE + PIN harness for MECH lesson 3.1
 * "Trusses: the Method of Joints" (ENG RUN 4, agent mech301).
 *
 * DISCIPLINE: the engine wins over the spec. Every member force, reaction,
 * closure, census and design read the prose prints is recomputed here FIRST,
 * against the ground truth of pin_check_mech301.py (62/62 GREEN); where engine
 * and prose disagree, the prose is fixed to the engine's value and the catch
 * is flagged.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — an EXACT plane-truss joint solver in
 *     rational arithmetic (integer numerator/denominator pairs; every member
 *     of the king post, the Pratt bridge and the overhang has integer length —
 *     the 3-4-5 family and the axis-aligned chords). It recomputes: the
 *     starter triangle by hand with √13 (F_AC = −360.555128, F_AB = +200, all
 *     three joint closures); the king post apex-only (R 600/600, AD = CD =
 *     −750, AB = BC = +450, the post BD = 0) and with +600 at B (900/900,
 *     −1125, +675, BD = +600 T); the Pratt bridge S02 census and the overhang
 *     O02 census (every force an exact integer); the determinacy census
 *     m + 3 = 2j; the zero-force rules' structural checks (rule 2 at B, the
 *     Pratt joints E and F qualifying for NEITHER rule); the tripod (600 C);
 *     every exercise witness Ex1..Ex15 (the 900 N and 1500 N rescales, the
 *     900-at-B case, the horizontal-load triangle, the isoceles, the
 *     three-load king post, the 300-at-C king post, the 1920 N design read);
 *     the quiz-key self-check [2,3,1,0,2].
 *   PIN SECTION (P01...) — imports ./part-mech301 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     6000, quiz key [2,3,1,0,2], 15 exercises L1..L6 with full steps
 *     solutions, >= 4 body + >= 3 solution figures, terms + formula cards,
 *     >= 3 Illustrations with >= 4 steps, >= 2 derivations, SVG + math-span
 *     hygiene laws incl. THE KATEX ESCAPE LAW (no lone backslash-letter TeX
 *     command in the part source), the witness census table).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch03-wip/v-mech301.ts
 */

/* ------------------------------------------------------------------ */
/* check harness (copied from v-mech201.ts)                            */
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
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps

/* ------------------------------------------------------------------ */
/* exact rational arithmetic — integer numerator/denominator pairs     */
/* ------------------------------------------------------------------ */
type Fr = [number, number] // [numerator, denominator], denominator > 0, reduced
const gcd = (a: number, b: number): number => {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) {
    const t = a % b
    a = b
    b = t
  }
  return a || 1
}
const fr = (n: number, d = 1): Fr => {
  if (d < 0) {
    n = -n
    d = -d
  }
  const g = gcd(n, d)
  return [n / g, d / g]
}
const fadd = (a: Fr, b: Fr): Fr => fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1])
const fsub = (a: Fr, b: Fr): Fr => fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1])
const fmul = (a: Fr, b: Fr): Fr => fr(a[0] * b[0], a[1] * b[1])
const fdiv = (a: Fr, b: Fr): Fr => fr(a[0] * b[1], a[1] * b[0])
const fnum = (a: Fr): number => a[0] / a[1]
const feq = (a: Fr, n: number): boolean => a[1] === 1 && a[0] === n // exact integer equality
const fEqN = (a: Fr, x: number): boolean => close(fnum(a), x, 1e-12) // rational vs float pin

/* ------------------------------------------------------------------ */
/* the EXACT plane-truss joint solver (port of pin_check_mech301.py)   */
/* every member must have INTEGER length — asserted, never assumed     */
/* ------------------------------------------------------------------ */
type Joint = [number, number]
type Load = [number, number]
type Support = 'pin' | 'roller_y'

function solveTruss(
  joints: Record<string, Joint>,
  members: [string, string][],
  supports: Record<string, Support>,
  loads: Record<string, Load>,
): Record<string, Fr> {
  const names = Object.keys(joints)
  const m = members.length
  const unknowns: string[] = []
  for (let i = 0; i < m; i++) unknowns.push(`F${i}`)
  for (const [j, kind] of Object.entries(supports)) {
    if (kind === 'pin') {
      unknowns.push(`Rx${j}`)
      unknowns.push(`Ry${j}`)
    } else {
      unknowns.push(`Ry${j}`)
    }
  }
  const idx = new Map(unknowns.map((u, i) => [u, i]))
  const n = unknowns.length
  const rows: Fr[][] = []
  const rhs: Fr[] = []
  for (const j of names) {
    const rx: Fr[] = Array.from({ length: n }, () => [0, 1])
    const ry: Fr[] = Array.from({ length: n }, () => [0, 1])
    for (let i = 0; i < m; i++) {
      const [a, b] = members[i]!
      if (a !== j && b !== j) continue
      const other = a === j ? b : a
      const dx = joints[other]![0] - joints[j]![0]
      const dy = joints[other]![1] - joints[j]![1]
      const L2 = dx * dx + dy * dy
      const L = Math.sqrt(L2)
      if (!Number.isInteger(L)) throw new Error(`member ${a}-${b} has irrational length √${L2}`)
      const ux = fr(dx, L)
      const uy = fr(dy, L)
      const fi = idx.get(`F${i}`)!
      rx[fi] = fadd(rx[fi]!, ux)
      ry[fi] = fadd(ry[fi]!, uy)
    }
    for (const u of unknowns) {
      if (u === `Rx${j}`) rx[idx.get(u)!] = fadd(rx[idx.get(u)!]!, [1, 1])
      if (u === `Ry${j}`) ry[idx.get(u)!] = fadd(ry[idx.get(u)!]!, [1, 1])
    }
    const [lx, ly] = loads[j] ?? [0, 0]
    rows.push(rx)
    rhs.push(fr(-lx, 1))
    rows.push(ry)
    rhs.push(fr(-ly, 1))
  }
  const A = rows.map((r, i) => [...r, rhs[i]!])
  let rank = 0
  const pivCols: number[] = []
  for (let c = 0; c < n; c++) {
    let piv = -1
    for (let r = rank; r < A.length; r++) {
      if (A[r]![c]![0] !== 0) {
        piv = r
        break
      }
    }
    if (piv < 0) continue
    const tmp = A[rank]!
    A[rank] = A[piv]!
    A[piv] = tmp
    const pv = A[rank]![c]!
    A[rank] = A[rank]!.map((v) => fdiv(v, pv))
    for (let r = 0; r < A.length; r++) {
      if (r !== rank && A[r]![c]![0] !== 0) {
        const fct = A[r]![c]!
        A[r] = A[r]!.map((v, k) => fsub(v, fmul(fct, A[rank]![k]!)))
      }
    }
    pivCols.push(c)
    rank++
  }
  for (let r = rank; r < A.length; r++) {
    if (A[r]![n]![0] !== 0) throw new Error(`inconsistent system at row ${r}`)
  }
  const sol: Record<string, Fr> = {}
  for (let i = 0; i < n; i++) {
    const pc = pivCols.indexOf(i)
    if (pc < 0) throw new Error(`unknown ${unknowns[i]} is free — the truss is a mechanism`)
    sol[unknowns[i]!] = A[pc]![n]!
  }
  return sol
}

/* independent receipt: re-sum every force acting at one joint from the solved values */
const jointResidual = (
  sol: Record<string, Fr>,
  joints: Record<string, Joint>,
  members: [string, string][],
  supports: Record<string, Support>,
  loads: Record<string, Load>,
  j: string,
): [number, number] => {
  let sx = 0
  let sy = 0
  for (let i = 0; i < members.length; i++) {
    const [a, b] = members[i]!
    if (a !== j && b !== j) continue
    const other = a === j ? b : a
    const dx = joints[other]![0] - joints[j]![0]
    const dy = joints[other]![1] - joints[j]![1]
    const L = Math.sqrt(dx * dx + dy * dy)
    const F = fnum(sol[`F${i}`]!)
    sx += (F * dx) / L
    sy += (F * dy) / L
  }
  if (supports[j] === 'pin') {
    sx += fnum(sol[`Rx${j}`]!)
    sy += fnum(sol[`Ry${j}`]!)
  }
  if (supports[j] === 'roller_y') sy += fnum(sol[`Ry${j}`]!)
  const ld = loads[j]
  if (ld) {
    sx += ld[0]
    sy += ld[1]
  }
  return [sx, sy]
}
const allJointsClose = (
  sol: Record<string, Fr>,
  joints: Record<string, Joint>,
  members: [string, string][],
  supports: Record<string, Support>,
  loads: Record<string, Load>,
): boolean =>
  Object.keys(joints).every((j) => {
    const [sx, sy] = jointResidual(sol, joints, members, supports, loads, j)
    return close(sx, 0, 1e-9) && close(sy, 0, 1e-9)
  })

/* ================================================================== */
/* ENGINE SECTION 1 — the starter triangle, by hand with √13            */
/* A(0,0) B(4,0) C(2,3); 600 N down at C; pin A, roller B.              */
/* ================================================================== */
const r13 = Math.sqrt(13)
const FAC1 = (-300 * r13) / 3
const FAB1 = -FAC1 * (2 / r13)
const FBC1 = (-300 * r13) / 3
check('E01 direction cosines of the starter triangle: 2/√13 = 0.554700 and 3/√13 = 0.832050 (6-dp pins)', close(2 / r13, 0.554700, 1e-6) && close(3 / r13, 0.832050, 1e-6), `${f6(2 / r13)}, ${f6(3 / r13)}`)
check('E02 100√13 = 360.555128 N (6-dp pin)', close(100 * r13, 360.555128, 1e-6), f6(100 * r13))
check('E03 starter triangle: R_Ay = R_By = 300 N by symmetry (600/2), R_Ax = 0', 600 / 2 === 300, '300, 300, 0')
check('E04 F_AC = −300√13/3 = −100√13 = −360.555128 N (C)', close(FAC1, -100 * r13, 1e-9) && close(FAC1, -360.555128, 1e-6), f6(FAC1))
check('E05 F_AB = −F_AC·(2/√13) = +200 N (T) — the √13 cancels exactly', close(FAB1, 200, 1e-9), f6(FAB1))
check('E06 F_BC = −100√13 = −360.555128 N (C)', close(FBC1, -360.555128, 1e-6), f6(FBC1))
{
  const Cx = -FAC1 * (2 / r13) + FBC1 * (2 / r13)
  const Cy = -FAC1 * (3 / r13) - FBC1 * (3 / r13) - 600
  check('E07 joint C closes: (200, 300) + (−200, 300) + (0, −600) = (0, 0)', close(Cx, 0) && close(Cy, 0), `(${f6(Cx)}, ${f6(Cy)})`)
  const Bx = -FAB1 - (FBC1 * 2) / r13
  const By = (FBC1 * 3) / r13 + 300
  check('E08 joint B closes: −200 + 200 = 0 and −300 + 300 = 0', close(Bx, 0) && close(By, 0), `(${f6(Bx)}, ${f6(By)})`)
  const Ax = FAB1 + (FAC1 * 2) / r13
  const Ay = (FAC1 * 3) / r13 + 300
  check('E09 joint A closes: 200 − 200 = 0 and −300 + 300 = 0', close(Ax, 0) && close(Ay, 0), `(${f6(Ax)}, ${f6(Ay)})`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — the king post, EXACT rational solver              */
/* A(0,0) B(3,0) C(6,0) D(3,4); pin A, roller_y C.                      */
/* ================================================================== */
const JB: Record<string, Joint> = { A: [0, 0], B: [3, 0], C: [6, 0], D: [3, 4] }
const MB: [string, string][] = [['A', 'B'], ['B', 'C'], ['A', 'D'], ['B', 'D'], ['C', 'D']] // F0 AB, F1 BC, F2 AD, F3 BD, F4 CD
const SB: Record<string, Support> = { A: 'pin', C: 'roller_y' }
const sB1 = solveTruss(JB, MB, SB, { D: [0, -1200] })
check('E10 K01 king post (apex 1200 only): R_Ay = R_Cy = 600 N and R_Ax = 0 (exact integers)', feq(sB1.RyA!, 600) && feq(sB1.RyC!, 600) && feq(sB1.RxA!, 0), `${fnum(sB1.RyA!)}, ${fnum(sB1.RyC!)}, ${fnum(sB1.RxA!)}`)
check('E11 K02 king post: AD = CD = −750 N (C)', feq(sB1.F2!, -750) && feq(sB1.F4!, -750), `${fnum(sB1.F2!)}, ${fnum(sB1.F4!)}`)
check('E12 K03 king post: AB = BC = +450 N (T)', feq(sB1.F0!, 450) && feq(sB1.F1!, 450), `${fnum(sB1.F0!)}, ${fnum(sB1.F1!)}`)
check('E13 K04 king post: the post BD = 0 N — the zero-force member', feq(sB1.F3!, 0), String(fnum(sB1.F3!)))
check('E14 K08 every joint of the apex-only king post closes to (0, 0) (independent re-summation)', allJointsClose(sB1, JB, MB, SB, { D: [0, -1200] }), 'A, B, C, D')
{
  // rule 2 structural check at B: AB and BC collinear (both horizontal), no load at B
  const dirsAtB: [string, [number, number]][] = [
    ['A', [-1, 0]],
    ['C', [1, 0]],
    ['D', [0, 1]],
  ]
  const cross = (u: [number, number], v: [number, number]): number => u[0] * v[1] - u[1] * v[0]
  const collinearPair = cross(dirsAtB[0]![1], dirsAtB[1]![1]) === 0
  const noLoadAtB = true
  check('E15 Z02 rule 2 at B: AB ∥ BC (cross = 0), no load at B → the third member BD is PREDICTED zero and the solver AGREES (BD = 0)', collinearPair && noLoadAtB && feq(sB1.F3!, 0), 'structural + solver agree')
}
const sB2 = solveTruss(JB, MB, SB, { D: [0, -1200], B: [0, -600] })
check('E16 K05 king post (+600 at B): R_Ay = R_Cy = 900 N', feq(sB2.RyA!, 900) && feq(sB2.RyC!, 900), `${fnum(sB2.RyA!)}, ${fnum(sB2.RyC!)}`)
check('E17 K06 king post (+600 at B): AD = CD = −1125 N, AB = BC = +675 N', feq(sB2.F2!, -1125) && feq(sB2.F4!, -1125) && feq(sB2.F0!, 675) && feq(sB2.F1!, 675), `${fnum(sB2.F2!)}, ${fnum(sB2.F0!)}`)
check('E18 K07 king post (+600 at B): the post BD = +600 N (T) — the same member now working', feq(sB2.F3!, 600), String(fnum(sB2.F3!)))
check('E19 every joint of the two-load king post closes to (0, 0)', allJointsClose(sB2, JB, MB, SB, { D: [0, -1200], B: [0, -600] }), 'A, B, C, D')

/* ================================================================== */
/* ENGINE SECTION 3 — the Pratt bridge + the overhang, EXACT            */
/* A(0,0) B(3,0) C(6,0) D(9,0), E(3,4), F(6,4).                         */
/* ================================================================== */
const JP: Record<string, Joint> = { A: [0, 0], B: [3, 0], C: [6, 0], D: [9, 0], E: [3, 4], F: [6, 4] }
const MP: [string, string][] = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['E', 'F'], ['A', 'E'], ['E', 'B'], ['B', 'F'], ['F', 'C'], ['F', 'D']] // F0 AB, F1 BC, F2 CD, F3 EF, F4 AE, F5 EB, F6 BF, F7 FC, F8 FD
const SP: Record<string, Support> = { A: 'pin', D: 'roller_y' }
const loadP: Record<string, Load> = { B: [0, -600], C: [0, -1200] }
const sP = solveTruss(JP, MP, SP, loadP)
check('E20 S01 Pratt bridge: R_D = 1000 N, R_Ay = 800 N, R_Ax = 0', feq(sP.RyD!, 1000) && feq(sP.RyA!, 800) && feq(sP.RxA!, 0), `${fnum(sP.RyD!)}, ${fnum(sP.RyA!)}, ${fnum(sP.RxA!)}`)
const wantP = [600, 750, 750, -600, -1000, 800, -250, 1200, -1250]
check('E21 S02 the Pratt full-joints census: AB 600 T, BC 750 T, CD 750 T, EF 600 C, AE 1000 C, EB 800 T, BF 250 C, FC 1200 T, FD 1250 C', wantP.every((w, i) => feq(sP[`F${i}`]!, w)), wantP.map((w, i) => `${fnum(sP[`F${i}`]!)}`).join(','))
check('E22 S10 every Pratt force is an exact integer (the rational solver receipt)', wantP.every((_, i) => sP[`F${i}`]![1] === 1), 'all denominators 1')
check('E23 every joint of the Pratt bridge closes to (0, 0)', allJointsClose(sP, JP, MP, SP, loadP), 'A..F')
const SO: Record<string, Support> = { A: 'pin', C: 'roller_y' }
const loadO: Record<string, Load> = { D: [0, -1800] }
const sO = solveTruss(JP, MP, SO, loadO)
check('E24 O01 overhang: R_C = 2700 N and R_Ay = −900 N (the hold-down)', feq(sO.RyC!, 2700) && feq(sO.RyA!, -900), `${fnum(sO.RyC!)}, ${fnum(sO.RyA!)}`)
const wantO = [-675, -1350, -1350, 675, 1125, -900, 1125, -2700, 2250]
check('E25 O02 the overhang full census: AB 675 C, BC 1350 C, CD 1350 C, EF 675 T, AE 1125 T, EB 900 C, BF 1125 T, FC 2700 C, FD 2250 T', wantO.every((w, i) => feq(sO[`F${i}`]!, w)), wantO.map((w, i) => `${fnum(sO[`F${i}`]!)}`).join(','))
check('E26 every joint of the overhang closes to (0, 0)', allJointsClose(sO, JP, MP, SO, loadO), 'A..F')

/* ================================================================== */
/* ENGINE SECTION 4 — the zero-force rules' structural checks           */
/* ================================================================== */
{
  const cross = (u: [number, number], v: [number, number]): number => u[0] * v[1] - u[1] * v[0]
  // rule 1 predicate: exactly two members, non-collinear, unloaded
  const rule1Applies = (dirs: [number, number][], loaded: boolean): boolean => dirs.length === 2 && !loaded && cross(dirs[0]!, dirs[1]!) !== 0
  check('E27 Z01 rule 1 predicate: two non-collinear members + no load → both zero; a collinear pair or any load voids it', rule1Applies([[1, 0], [0, 1]], false) && !rule1Applies([[1, 0], [-1, 0]], false) && !rule1Applies([[1, 0], [0, 1]], true), 'predicate verified')
  // rule 2 predicate: exactly three members, exactly one collinear pair, unloaded
  const rule2Applies = (dirs: [number, number][], loaded: boolean): boolean => {
    if (dirs.length !== 3 || loaded) return false
    let pairs = 0
    for (let i = 0; i < 3; i++) for (let k = i + 1; k < 3; k++) if (cross(dirs[i]!, dirs[k]!) === 0) pairs++
    return pairs === 1
  }
  check('E28 Z02 rule 2 predicate: three members with exactly one collinear pair + no load → the third is zero', rule2Applies([[-1, 0], [1, 0], [0, 1]], false) && !rule2Applies([[1, 0], [0, 1], [1, 1]], false) && !rule2Applies([[-1, 0], [1, 0], [0, 1]], true), 'predicate verified')
  // Ex7 — the Pratt joints E and F under lesson 3.2's load qualify for NEITHER rule
  const dEA: [number, number] = [-0.6, -0.8] // E toward A
  const dEB: [number, number] = [0, -1] // E toward B
  const dEF: [number, number] = [1, 0] // E toward F
  const cE = [cross(dEA, dEB), cross(dEA, dEF), cross(dEB, dEF)]
  check('E29 Ex7 at joint E: three members (AE, EB, EF), no two collinear (pair cross products 0.6, 0.8, 1 — all non-zero) and E unloaded → rule 2 does NOT apply', cE.every((c) => Math.abs(c) > 1e-12) && !rule2Applies([dEA, dEB, dEF], false), `crosses=${cE.map((c) => f6(c)).join(',')}`)
  check('E30 Ex7 at joint E: rule 1 needs exactly TWO members — E has three → does NOT apply; the solved forces AE = −1000, EB = +800, EF = −600 are ALL non-zero', !rule1Applies([dEA, dEB, dEF], false) && feq(sP.F4!, -1000) && feq(sP.F5!, 800) && feq(sP.F3!, -600), 'no zero-force member at E')
  const dirsAtF = MP.filter(([a, b]) => a === 'F' || b === 'F')
  check('E31 Ex7 at joint F: FOUR members (EF, BF, FC, FD) — beyond both rules; all four solve non-zero (−600, −250, +1200, −1250)', dirsAtF.length === 4 && !rule1Applies([[1, 0], [0, 1], [1, 1], [1, -1]], false) && !rule2Applies([[1, 0], [0, 1], [1, 1]], false) && feq(sP.F3!, -600) && feq(sP.F6!, -250) && feq(sP.F7!, 1200) && feq(sP.F8!, -1250), 'no zero-force member at F')
}

/* ================================================================== */
/* ENGINE SECTION 5 — the determinacy census                            */
/* ================================================================== */
const classify = (m: number, j: number): string => (m + 3 === 2 * j ? 'determinate' : m + 3 < 2 * j ? 'mechanism' : 'indeterminate')
check('E32 C01/C02 the census: the king post 5 + 3 = 8 = 2·4 and the starter triangle 3 + 3 = 6 = 2·3', 5 + 3 === 2 * 4 && 3 + 3 === 2 * 3, '8 = 8, 6 = 6')
check('E33 C03/O05 the census: the Pratt 9 + 3 = 12 = 2·6', 9 + 3 === 2 * 6, '12 = 12')
check('E34 O06 compound read: adding a joint with two members keeps m + 3 = 2j', 9 + 2 + 3 === 2 * (6 + 1), '14 = 14')
check('E35 Ex11: (9,6) D, (13,8) D, (11,7) D, (10,7) a mechanism (unstable), (12,7) indeterminate of degree 1', classify(9, 6) === 'determinate' && classify(13, 8) === 'determinate' && classify(11, 7) === 'determinate' && classify(10, 7) === 'mechanism' && classify(12, 7) === 'indeterminate' && 12 + 3 - 2 * 7 === 1, 'the five classifications')

/* ================================================================== */
/* ENGINE SECTION 6 — the tripod (space trusses)                        */
/* ================================================================== */
{
  const legF = 300 / Math.cos(Math.PI / 3)
  check('E36 the tripod: 900 N over three symmetric legs → 300 N vertical each → F = 300/cos60° = 600 N compression', close(legF, 600, 1e-12), f6(legF))
  const hx = 600 * Math.sin(Math.PI / 3)
  const sum = hx * Math.cos(0) + hx * Math.cos((2 * Math.PI) / 3) + hx * Math.cos((4 * Math.PI) / 3)
  const sumy = hx * Math.sin(0) + hx * Math.sin((2 * Math.PI) / 3) + hx * Math.sin((4 * Math.PI) / 3)
  check('E37 the leg horizontal components cancel: 3 × 519.615242 N at 120° apart → Σ = (0, 0)', close(sum, 0, 1e-9) && close(sumy, 0, 1e-9) && close(hx, 519.615242, 1e-6), `(${f6(sum)}, ${f6(sumy)})`)
  check('E38 the space census: 3j = 9 equations and m + 6 = 3 + 6 = 9 unknowns → the tripod is determinate', 3 * 3 === 3 + 6, '9 = 9')
}

/* ================================================================== */
/* ENGINE SECTION 7 — every exercise witness Ex1..Ex15                  */
/* ================================================================== */
{
  // Ex1 — the triangle with 900 N at C
  const RA1 = 900 / 2
  const FACe1 = (-RA1 * r13) / 3
  const FABe1 = -FACe1 * (2 / r13)
  check('E39 Ex1: R = 450/450; F_AC = F_BC = −150√13 = −540.832691 N (C); F_AB = +300 N (T)', RA1 === 450 && close(FACe1, -150 * r13, 1e-9) && close(FACe1, -540.832691, 1e-6) && close(FABe1, 300, 1e-9), `${f6(FACe1)}, ${f6(FABe1)}`)
  const c1x = -FACe1 * (2 / r13) + FACe1 * (2 / r13) // AC and BC symmetric at C
  const c1y = -2 * FACe1 * (3 / r13) - 900
  check('E40 Ex1: joint C closes with the 900 N load: (300, 450) + (−300, 450) + (0, −900) = (0, 0)', close(c1x, 0) && close(c1y, 0), `(${f6(c1x)}, ${f6(c1y)})`)
  // Ex2 — the two-member joint with the oblique 500 N load
  const Txe2 = 500 * (3 / 5)
  const Tye2 = 500 * (4 / 5)
  check('E41 Ex2: ΣFx = 0 → the +x member carries 300 N (T); ΣFy = 0 → the +y member carries 400 N (T)', Txe2 === 300 && Tye2 === 400 && close(Txe2 - 300, 0) && close(Tye2 - 400, 0), '300 T, 400 T')
  // Ex3 — the king post apex-only census (fresh solve)
  const sB3 = solveTruss(JB, MB, SB, { D: [0, -1200] })
  check('E42 Ex3: the fresh apex-only solve reproduces R 600/600, AD = CD = −750 C, AB = BC = 450 T, BD = 0', feq(sB3.RyA!, 600) && feq(sB3.RyC!, 600) && feq(sB3.F2!, -750) && feq(sB3.F4!, -750) && feq(sB3.F0!, 450) && feq(sB3.F1!, 450) && feq(sB3.F3!, 0), 'the K01–K04 census')
  // Ex4 — the king post with 900 N at B only
  const sB4 = solveTruss(JB, MB, SB, { B: [0, -900] })
  check('E43 Ex4: R = 450/450; AD = CD = −562.5 C (exactly −1125/2); AB = BC = 337.5 T (675/2); the post BD = +900 T', feq(sB4.RyA!, 450) && feq(sB4.RyC!, 450) && fEqN(sB4.F2!, -562.5) && sB4.F2![0] === -1125 && sB4.F2![1] === 2 && fEqN(sB4.F0!, 337.5) && feq(sB4.F3!, 900), `${fnum(sB4.F2!)}, ${fnum(sB4.F0!)}, ${fnum(sB4.F3!)}`)
  check('E44 Ex4: every joint closes (the 900-at-B case)', allJointsClose(sB4, JB, MB, SB, { B: [0, -900] }), 'A..D')
  // Ex5 — the king post with 1500 N at D
  const sB5 = solveTruss(JB, MB, SB, { D: [0, -1500] })
  check('E45 Ex5: R = 750/750; AD = CD = −937.5 C; AB = BC = 562.5 T; BD = 0', feq(sB5.RyA!, 750) && feq(sB5.RyC!, 750) && fEqN(sB5.F2!, -937.5) && fEqN(sB5.F0!, 562.5) && feq(sB5.F3!, 0), `${fnum(sB5.F2!)}, ${fnum(sB5.F0!)}`)
  // Ex6 — the Pratt full census (fresh solve)
  const sP6 = solveTruss(JP, MP, SP, { B: [0, -600], C: [0, -1200] })
  check('E46 Ex6: the fresh Pratt solve reproduces reactions 1000/800 and the nine-force census S02', feq(sP6.RyD!, 1000) && feq(sP6.RyA!, 800) && wantP.every((w, i) => feq(sP6[`F${i}`]!, w)), 'S02 register')
  // Ex8 — the triangle with the 300 N (+x) load at C (by hand, √13)
  const RBy8 = (3 * 300) / 4
  const RAy8 = -RBy8
  const FAC8 = (225 * r13) / 3
  const FAB8 = 300 - 75 * 2
  const FBC8 = -FAC8
  check('E47 Ex8: ΣFx → R_Ax = −300; ΣM_A → R_By = 225; ΣFy → R_Ay = −225', RBy8 === 225 && RAy8 === -225, 'R_A = (−300, −225), R_By = 225')
  check('E48 Ex8: F_AC = 75√13 = 270.416346 N (T); F_AB = 150 N (T); F_BC = −75√13 = −270.416346 N (C)', close(FAC8, 75 * r13, 1e-9) && close(FAC8, 270.416346, 1e-6) && FAB8 === 150 && close(FBC8, -270.416346, 1e-6), `${f6(FAC8)}, ${FAB8}, ${f6(FBC8)}`)
  const a8x = FAB8 + (FAC8 * 2) / r13 - 300
  const a8y = (FAC8 * 3) / r13 - 225
  const c8x = (-FAC8 * 2) / r13 + (FBC8 * 2) / r13 + 300
  const c8y = (-FAC8 * 3) / r13 - (FBC8 * 3) / r13
  const b8x = -FAB8 - (FBC8 * 2) / r13
  const b8y = (FBC8 * 3) / r13 + 225
  check('E49 Ex8: joints A, B and C all close with the horizontal load', close(a8x, 0) && close(a8y, 0) && close(b8x, 0) && close(b8y, 0) && close(c8x, 0) && close(c8y, 0), 'three closures')
  // Ex9 — the right isoceles triangle (by hand, √2)
  const FAC9 = -400 * Math.SQRT2
  const FAB9 = 400
  check('E50 Ex9: R = 400/400; F_AC = F_BC = −400√2 = −565.685425 N (C); F_AB = +400 N (T)', close(FAC9, -565.685425, 1e-6) && FAB9 === 400, `${f6(FAC9)}, ${FAB9}`)
  const c9x = -FAC9 * (2 / (2 * Math.SQRT2)) + FAC9 * (2 / (2 * Math.SQRT2))
  const c9y = -2 * FAC9 * (2 / (2 * Math.SQRT2)) - 800
  check('E51 Ex9: joint C closes: (400, 400) + (−400, 400) + (0, −800) = (0, 0)', close(c9x, 0) && close(c9y, 0), `(${f6(c9x)}, ${f6(c9y)})`)
  // Ex10 — the overhang census (fresh solve)
  const sO10 = solveTruss(JP, MP, SO, { D: [0, -1800] })
  check('E52 Ex10: the fresh overhang solve reproduces R_C = 2700, R_Ay = −900 and the nine-force census O02', feq(sO10.RyC!, 2700) && feq(sO10.RyA!, -900) && wantO.every((w, i) => feq(sO10[`F${i}`]!, w)), 'O02 register')
  // Ex12 — the three-load king post
  const load12: Record<string, Load> = { D: [300, -1200], B: [0, -600] }
  const sB12 = solveTruss(JB, MB, SB, load12)
  check('E53 Ex12: R_A = (−300, 700), R_C = 1100; AD = 875 C, DC = 1375 C, AB = BC = 825 T, BD = 600 T', feq(sB12.RxA!, -300) && feq(sB12.RyA!, 700) && feq(sB12.RyC!, 1100) && feq(sB12.F2!, -875) && feq(sB12.F4!, -1375) && feq(sB12.F0!, 825) && feq(sB12.F1!, 825) && feq(sB12.F3!, 600), 'the asymmetric case')
  check('E54 Ex12: every joint closes (the three-load case)', allJointsClose(sB12, JB, MB, SB, load12), 'A..D')
  // Ex14 — the 300 N (+x) load at the roller C
  const load14: Record<string, Load> = { D: [0, -1200], C: [300, 0] }
  const sB14 = solveTruss(JB, MB, SB, load14)
  check('E55 Ex14: R_A = (−300, 600), R_C = 600; AD = DC = 750 C; AB = BC = 750 T; BD = 0', feq(sB14.RxA!, -300) && feq(sB14.RyA!, 600) && feq(sB14.RyC!, 600) && feq(sB14.F2!, -750) && feq(sB14.F4!, -750) && feq(sB14.F0!, 750) && feq(sB14.F1!, 750) && feq(sB14.F3!, 0), 'the horizontal-load case')
  check('E56 Ex14: every joint closes', allJointsClose(sB14, JB, MB, SB, load14), 'A..D')
  // Ex15 — the design read
  const sB900 = solveTruss(JB, MB, SB, { D: [0, -900] })
  const ratio1 = fdiv(sB1.F2!, fr(-1200))
  const ratio2 = fdiv(sB5.F2!, fr(-1500))
  const ratio3 = fdiv(sB900.F2!, fr(-900))
  const Pmax = 1200 / (5 / 8)
  check('E57 Ex15: AD/P = 5/8 exactly in three independent cases (750/1200, 937.5/1500, 562.5/900) and BD = 0 at apex loads 900, 1200, 1500', ratio1[0] === 5 && ratio1[1] === 8 && ratio2[0] === 5 && ratio2[1] === 8 && ratio3[0] === 5 && ratio3[1] === 8 && feq(sB900.F3!, 0) && feq(sB1.F3!, 0) && feq(sB5.F3!, 0), 'the ratio 5/8, the post always idle')
  check('E58 Ex15: the design read — AD rated 1200 N (C) → the max apex load is 1200 × 8/5 = 1920 N', Pmax === 1920 && close(Pmax, 1920, 1e-12), `${Pmax}`)
  const sB1920 = solveTruss(JB, MB, SB, { D: [0, -1920] })
  check('E59 Ex15: at the 1920 N design load AD = −1200 N (exactly the rating), AB = BC = 720 N (T) and BD = 0 still', feq(sB1920.F2!, -1200) && feq(sB1920.F0!, 720) && feq(sB1920.F1!, 720) && feq(sB1920.F3!, 0), `${fnum(sB1920.F2!)}, ${fnum(sB1920.F0!)}, ${fnum(sB1920.F3!)}`)
}

/* ================================================================== */
/* ENGINE SECTION 8 — quiz-key self-check                               */
/* ================================================================== */
{
  const k = [2, 3, 1, 0, 2]
  check('E60 Q01 quiz key 3.1 pinned [2,3,1,0,2] (\'23102\')', JSON.stringify(k) === JSON.stringify([2, 3, 1, 0, 2]), k.join(''))
  check('E61 Q05 the key differs from every ch.1/ch.2 key (12031, 20312, 03120, 31023, 10231)', !['12031', '20312', '03120', '31023', '10231'].includes(k.join('')), k.join(''))
  check('E62 Q06 every quiz index is in range for 4-option items', k.every((i) => i >= 0 && i <= 3), 'in range')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonMech301?: Lesson } | null = null
  try {
    mod = await import('./part-mech301')
    pcheck('P01 part file loads and exports lessonMech301', !!mod?.lessonMech301, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonMech301', false, String(e))
  }
  const lesson = mod?.lessonMech301
  if (!lesson) return

  // P02 — quiz keys [2,3,1,0,2], 4 options each, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [2,3,1,0,2]', JSON.stringify(keys) === JSON.stringify([2, 3, 1, 0, 2]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 4 options', quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['two equilibrium equations', 'compression', 'third member', 'determinate', '600 N']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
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
    pcheck('P04b >=3 solution figures inside exercises (the triangle closure, a joint FBD, the zero-force rule at B)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4; plan: 5)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=4 body figure blocks (starter triangle, king post ×2, joint order, zero-force rules)', bodyFigs >= 4, `count=${bodyFigs}`)
  // P04c — solution figures (example + exercise)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >=3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 >=1 terms block with >=6 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >=3 formula cards incl. the joint equilibrium set, the determinacy census and the zero-force rules',
    formulas.length >= 3 &&
    formulas.some((f) => /joint/i.test(f.name)) &&
    formulas.some((f) => /determin|census/i.test(f.name)) &&
    formulas.some((f) => /zero/i.test(f.name)),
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
    for (const m of s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = m[1]!
      const t = m[2]!
      const xm = /x="([0-9.]+)"/.exec(attrs)
      const fm = /font-size="([0-9.]+)"/.exec(attrs)
      const am = /text-anchor="(start|middle|end)"/.exec(attrs)
      if (!xm || !fm) { clipFails.push(`unparsed text "${t.slice(0, 20)}"`); continue }
      const x = parseFloat(xm[1]!), fs = parseFloat(fm[1]!), anch = am?.[1] ?? 'start'
      const w = t.length * fs * 0.62
      const left = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const right = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      if (left < 7 || right > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
  }
  pcheck('P09h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  // P09i — LABEL CLEARANCE: every pair of label boxes in the same SVG stays disjoint
  // (boxes from x/y/font-size/anchor; the RUN 3 VLM round caught 9 collisions)
  const collisionFails: string[] = []
  for (const s of svgs) {
    const labels = [...s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => {
      const attrs = m[1]!
      const t = m[2]!
      const x = parseFloat(/x="([0-9.]+)"/.exec(attrs)![1]!)
      const y = parseFloat(/y="([0-9.]+)"/.exec(attrs)![1]!)
      const fs = parseFloat(/font-size="([0-9.]+)"/.exec(attrs)![1]!)
      const anch = /text-anchor="(start|middle|end)"/.exec(attrs)?.[1] ?? 'start'
      const w = t.length * fs * 0.62
      const l = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const r = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      return { l, r, top: y - fs, bot: y + fs * 0.25, t }
    })
    for (let i = 0; i < labels.length; i++) for (let k = i + 1; k < labels.length; k++) {
      const a = labels[i]!, b = labels[k]!
      const hit = a.l - 2 < b.r + 2 && b.l - 2 < a.r + 2 && a.top - 2 < b.bot + 2 && b.top - 2 < a.bot + 2
      if (hit) collisionFails.push(`"${a.t.slice(0, 18)}" × "${b.t.slice(0, 18)}"`)
    }
  }
  pcheck('P09i label clearance: no two SVG label boxes collide (RUN 3 caught 9)', collisionFails.length === 0, collisionFails.slice(0, 6).join(' ; '))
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
  // P10e — THE KATEX ESCAPE LAW on the part SOURCE: no lone backslash-letter
  // TeX command in a TS string literal (genuine \uXXXX escapes excluded)
  try {
    const src = await Bun.file(new URL('./part-mech301.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P10e KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
  } catch (e) {
    pcheck('P10e KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'mech-trusses-the-method-of-joints' && lesson.number === '3.1' && lesson.title === 'Trusses: the Method of Joints', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [beer-johnston-9e-toc, hibbeler-14e-statics, nptel-noc-engmech]', JSON.stringify(lesson.sources) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [mech-moments-couples-and-their-algebra, mech-distributed-loads-and-their-resultants]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['mech-moments-couples-and-their-algebra', 'mech-distributed-loads-and-their-resultants']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['truss', 'two-force member', 'pin joint', 'tension', 'compression', 'method of joints', 'zero-force member', 'static determinacy']
  const conceptsOk = pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc.split(' ')[0]!.toLowerCase())))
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
  // P19 — the witness census table carries the pinned magnitudes
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const witnessTable = tables.find((t) => t.rows.some((r) => r.join(' ').includes('360.555128')))
  pcheck('P19 the witness census table exists with the pinned magnitudes (360.555128, 200, −750, 450, 0, −1125, 675, 600)',
    !!witnessTable && witnessTable.rows.length >= 4 &&
    ['360.555128', '200', '750', '450', '1125', '675', '600'].every((s) => witnessTable.rows.flat().join(' ').includes(s)),
    witnessTable ? `${witnessTable.rows.length} rows` : 'missing')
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
const e = report('mech301-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('mech301-pins', pins)
const fail = e.fail + p.fail
console.log(`mech301 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
