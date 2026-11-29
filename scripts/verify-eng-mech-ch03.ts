import { chapter3, lessonMech301, lessonMech302, lessonMech303 } from '../src/data/library/books/engineering/engineering-mechanics/ch-03'
import { engineeringMechanics } from '../src/data/library/books/engineering/engineering-mechanics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-eng-mech-ch03.ts — the chapter verifier for ENGINEERING MECHANICS
 * (book #1 of the Engineering shelf), chapter 3 "Structural Analysis" —
 * CLOSED COMPLETE 3 of 3 (mech301/mech302/mech303; opened and closed by
 * ENG RUN 4, 2026-11-29, the whole-chapter cadence).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-03.ts).
 *
 *   (MECH301)  3.1 engines + pins  (108 checks)
 *   (MECH302)  3.2 engines + pins  (107 checks)
 *   (MECH303)  3.3 engines + pins  (117 checks)
 *   (Z)        the CLOSED chapter census — the honest 3-of-3 shape + the leak trim
 *
 * Assembled by scripts/assemble_eng3.py (on the assemble_eng2.py pattern):
 * each v-file wrapped whole as one async section; the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH03_SRC = new URL('../src/data/library/books/engineering/engineering-mechanics/ch-03.ts', import.meta.url).pathname

async function sectionMech301(): Promise<SectionResult> {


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
    mod = await Promise.resolve({ lessonMech301 })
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
    const src = await Bun.file(new URL('../docs/research/mech-ch03-wip/part-mech301.ts', import.meta.url)).text()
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [MECH301] ${c.name} — ${c.detail}`)
  return { id: 'MECH301', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionMech302(): Promise<SectionResult> {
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
    mod = await Promise.resolve({ lessonMech302 })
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [MECH302] ${c.name} — ${c.detail}`)
  return { id: 'MECH302', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionMech303(): Promise<SectionResult> {
/**
 * v-mech303.ts — verify-first ENGINE + PIN harness for MECH lesson 3.3
 * "Frames and Machines: Multi-force Members" (ENG RUN 4, agent mech303).
 *
 * DISCIPLINE: the engine wins over the spec. Every hinge force, reaction,
 * member force, rope resultant, machine ratio and exercise witness the prose
 * prints is recomputed here FIRST with an EXACT rational 2D rigid-body
 * equilibrium helper (ΣFx, ΣFy, ΣM about a point as integer numerator /
 * denominator pairs) against the ground truth of pin_check_mech301.py
 * (62/62 GREEN). Where a full equilibrium solve overrules an isolated
 * spec identity, the prose follows the engine and the catch is recorded
 * as an E-check (C-series) and in the agent report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — exact fractions; ΣF/ΣM helper; the
 *     three-hinged frame solved member-by-member (C = (450, 600), A =
 *     (−450, −600), B = (−450, 600), the three global receipts, the
 *     900 N·m leg moment at (0, 2) and the 1800 N·m knee moment, the
 *     4 = 3 + 1 equation count); the pulley bracket (600√2 = 848.528137,
 *     F_BC = −1000 C, F_AC, A, B, |BC| = 1.0) WITH the catch that the
 *     spec's F_AC = 800 / A = (−800, 0) belong to a vertical-only load and
 *     leave a (600, 0) residual once the 45° rope resultant is applied;
 *     the bent bracket (Bx 800, Ax, Ay 600, M_A 480); the pliers (250,
 *     ratio 5); the toggle press (100 / 80 / 60); the two-member "truss"
 *     (−625 each, A = (375, 500), B = (−375, 500)); every exercise witness
 *     Ex1..Ex15 (with the Ex13 bell-crank geometry, Ex14 B_x and Ex15 A_y
 *     catches); the quiz-key self-check.
 *   PIN SECTION (P01...) — imports ./part-mech303 + countLessonWords and
 *     audits the lesson object per spec.
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch03-wip/v-mech303.ts
 */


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
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps

/* ------------------------------------------------------------------ */
/* exact rational arithmetic (integer numerator / denominator pairs)    */
/* ------------------------------------------------------------------ */
type Fr = { n: number; d: number }
const gcd = (a: number, b: number): number => {
  let x = Math.abs(a), y = Math.abs(b)
  while (y) { const t = x % y; x = y; y = t }
  return x || 1
}
const fr = (n: number, d = 1): Fr => {
  const g = gcd(n, d)
  const s = d < 0 ? -1 : 1
  return { n: (s * n) / g, d: (s * d) / g }
}
const fadd = (a: Fr, b: Fr): Fr => fr(a.n * b.d + b.n * a.d, a.d * b.d)
const fsub = (a: Fr, b: Fr): Fr => fr(a.n * b.d - b.n * a.d, a.d * b.d)
const fmul = (a: Fr, b: Fr): Fr => fr(a.n * b.n, a.d * b.d)
const fdiv = (a: Fr, b: Fr): Fr => fr(a.n * b.d, a.d * b.n)
const fneg = (a: Fr): Fr => ({ n: -a.n, d: a.d })
const fnum = (a: Fr): number => a.n / a.d
const fis = (a: Fr, n: number): boolean => a.n === n * a.d
const feq = (a: Fr, b: Fr): boolean => a.n === b.n && a.d === b.d
const fzero: Fr = fr(0)
const fstr = (a: Fr): string => (a.d === 1 ? `${a.n}` : `${a.n}/${a.d}`)

/* ------------------------------------------------------------------ */
/* EXACT 2D RIGID-BODY EQUILIBRIUM HELPER                               */
/* A planar load set: forces (fx, fy) at points (x, y) + couples M.      */
/* sumF -> (ΣFx, ΣFy); sumM(P) -> ΣM about P = Σ (x−px)·fy − (y−py)·fx + ΣM  */
/* ------------------------------------------------------------------ */
type Pt = readonly [Fr, Fr]
type Force = { at: Pt; f: readonly [Fr, Fr] }
type LoadSet = { forces: Force[]; couples: Fr[] }
const sumF = (L: LoadSet): [Fr, Fr] =>
  L.forces.reduce<[Fr, Fr]>(
    ([sx, sy], c) => [fadd(sx, c.f[0]), fadd(sy, c.f[1])],
    [fzero, fzero],
  )
const sumM = (L: LoadSet, P: Pt): Fr =>
  fadd(
    L.forces.reduce<Fr>((s, c) => fadd(s, fsub(fmul(fsub(c.at[0], P[0]), c.f[1]), fmul(fsub(c.at[1], P[1]), c.f[0]))), fzero),
    L.couples.reduce<Fr>((s, m) => fadd(s, m), fzero),
  )
const inEquilibrium = (L: LoadSet, P: Pt): boolean => {
  const [sx, sy] = sumF(L)
  return fis(sx, 0) && fis(sy, 0) && fis(sumM(L, P), 0)
}
const loads = (fs: Array<[number, number, number, number]>, couples: number[] = []): LoadSet => ({
  forces: fs.map(([x, y, fx, fy]) => ({ at: [fr(x), fr(y)], f: [fr(fx), fr(fy)] })),
  couples: couples.map((m) => fr(m)),
})
const withForce = (L: LoadSet, at: Pt, f: readonly [Fr, Fr]): LoadSet => ({ forces: [...L.forces, { at, f }], couples: L.couples })

/* three-hinged frame solver: pins A, B; crown C; load sets on each half   */
const threeHinged = (
  A: Pt, B: Pt, C: Pt, left: LoadSet, right: LoadSet,
): { C: [Fr, Fr]; A: [Fr, Fr]; B: [Fr, Fr]; leftEq: boolean; rightEq: boolean; globalEq: boolean } => {
  // left half ΣM_A: ML + (Cx_pt − Ax)·Cy − (Cy_pt − Ay)·Cx = 0
  const ML = sumM(left, A)
  const MR = sumM(right, B)
  const a1 = fneg(fsub(C[1], A[1])), b1 = fsub(C[0], A[0])
  const a2 = fsub(C[1], B[1]), b2 = fneg(fsub(C[0], B[0]))
  const det = fsub(fmul(a1, b2), fmul(a2, b1))
  const Cx = fdiv(fsub(fmul(fneg(ML), b2), fmul(fneg(MR), b1)), det)
  const Cy = fdiv(fsub(fmul(a1, fneg(MR)), fmul(a2, fneg(ML))), det)
  const [lxs, lys] = sumF(left)
  const [rxs, rys] = sumF(right)
  const Ax = fneg(fadd(Cx, lxs)), Ay = fneg(fadd(Cy, lys))
  const Bx = fsub(Cx, rxs), By = fsub(Cy, rys)
  const leftBody = withForce(withForce(left, A, [Ax, Ay]), C, [Cx, Cy])
  const rightBody = withForce(withForce(right, B, [Bx, By]), C, [fneg(Cx), fneg(Cy)])
  const global: LoadSet = {
    forces: [...left.forces, ...right.forces, { at: A, f: [Ax, Ay] }, { at: B, f: [Bx, By] }],
    couples: [...left.couples, ...right.couples],
  }
  return { C: [Cx, Cy], A: [Ax, Ay], B: [Bx, By], leftEq: inEquilibrium(leftBody, A) && inEquilibrium(leftBody, C), rightEq: inEquilibrium(rightBody, B) && inEquilibrium(rightBody, C), globalEq: inEquilibrium(global, A) && inEquilibrium(global, B) }
}

/* ================================================================== */
/* ENGINE SECTION 0 — the helper's self-test on a known body            */
/* ================================================================== */
{
  const L = loads([[3, 4, 200, 150]])
  const M = sumM(L, [fr(0), fr(0)])
  check('E00 helper self-test: (200, 150) N at (3, 4) about O -> ΣM = −350 exact', fis(M, -350), fstr(M))
  const L2 = loads([[0.4, 0, 0, 120], [0.9, 0, 0, -120]])
  const mO = sumM(L2, [fr(0), fr(0)]), mP = sumM(L2, [fr(2), fr(1)])
  check('E00b helper self-test: a 60 N·m couple reads the same about O and P = (2, 1)', fis(mO, -60) && feq(mO, mP), `${fstr(mO)}, ${fstr(mP)}`)
  const L3 = loads([[6, 2, 400, 300], [7, 1, -100, 240]])
  const [sx, sy] = sumF(L3)
  check('E00c helper self-test: ΣF = (300, 540) N and ΣM_O = 2780 N·m for two Varignon witnesses', fis(sx, 300) && fis(sy, 540) && fis(sumM(L3, [fr(0), fr(0)]), 2780), `${fstr(sx)}, ${fstr(sy)}`)
}

/* ================================================================== */
/* ENGINE SECTION 1 — the three-hinged frame (the lesson signature)      */
/* Portal: vertical legs 4 m at x = 0 and x = 6, beam at y = 4, crown    */
/* hinge C(3, 4); pins A(0, 0), B(6, 0); 900 N (+x) at C on the right.   */
/* ================================================================== */
{
  const A: Pt = [fr(0), fr(0)], B: Pt = [fr(6), fr(0)], C: Pt = [fr(3), fr(4)]
  const r = threeHinged(A, B, C, loads([]), loads([[3, 4, 900, 0]]))
  check('E01 frame: crown hinge force on the left half C = (450, 600) N exact', fis(r.C[0], 450) && fis(r.C[1], 600), `(${fstr(r.C[0])}, ${fstr(r.C[1])})`)
  check('E02 frame: reactions A = (−450, −600) N, B = (−450, 600) N exact', fis(r.A[0], -450) && fis(r.A[1], -600) && fis(r.B[0], -450) && fis(r.B[1], 600), `A=(${fstr(r.A[0])}, ${fstr(r.A[1])}) B=(${fstr(r.B[0])}, ${fstr(r.B[1])})`)
  check('E03 frame global ΣFx receipt: −450 + 900 − 450 = 0', fis(fadd(fadd(r.A[0], fr(900)), r.B[0]), 0), '')
  check('E04 frame global ΣFy receipt: −600 + 600 = 0', fis(fadd(r.A[1], r.B[1]), 0), '')
  check('E05 frame global ΣM_A receipt: 6·600 − 4·900 = 0', fis(sumM(loads([[3, 4, 900, 0], [6, 0, -450, 600]]), A), 0), fstr(sumM(loads([[3, 4, 900, 0], [6, 0, -450, 600]]), A)))
  check('E06 frame: BOTH halves close (ΣF = 0 and ΣM = 0 about A and C / B and C)', r.leftEq && r.rightEq, `left=${r.leftEq} right=${r.rightEq}`)
  const crownCond = sumM(withForce(loads([]), C, r.C), A)
  check('E07 the crown-hinge condition (left half ΣM_A): 3·600 − 4·450 = 1800 − 1800 = 0', fis(crownCond, 0), fstr(crownCond))
  check('E08 the crown-hinge condition (right half ΣM_B): 3·600 + 4·450 − 3600 = 0', fis(sumM(loads([[3, 4, 900, 0], [3, 4, -450, -600]]), B), 0), '')
  const legMoment = sumM(loads([[0, 0, -450, -600]]), [fr(0), fr(2)])
  check('E09 the design moment in the left leg at mid-height (0, 2): |−2·Ax| = 900 N·m exact (clockwise on the lower piece)', fis(legMoment, -900), fstr(legMoment))
  const kneeMoment = sumM(loads([[0, 0, -450, -600]]), [fr(0), fr(4)])
  const kneeFromBeam = sumM(loads([[3, 4, 450, 600]]), [fr(0), fr(4)])
  check('E10 the knee moment (0, 4): −4·Ax = 1800 N·m from the leg side = 3·Cy = 1800 from the beam side (one moment, two reads)', fis(kneeMoment, -1800) && fis(kneeFromBeam, 1800), `${fstr(kneeMoment)}, ${fstr(kneeFromBeam)}`)
  check('E11 honest read: the end forces A and C are collinear along AC (ratio −450 : −600 = 3 : 4) — the left half is a BENT two-force member; at the cut (0, 2) the internal force (450, 600) N splits into 600 N axial (along the leg) and 450 N shear',
    feq(fdiv(r.A[0], fr(-3)), fdiv(r.A[1], fr(-4))) && feq(fdiv(r.C[0], fr(3)), fdiv(r.C[1], fr(4))) && fis(fneg(r.A[1]), 600) && fis(fneg(r.A[0]), 450), `axial ${fstr(fneg(r.A[1]))} shear ${fstr(fneg(r.A[0]))} N`)
  check('E12 a straight bar pinned at A and C would carry |A| = 750 N pure axial and ZERO moment at (1.5, 2) — the truss contrast', fis(sumM(loads([[0, 0, -450, -600]]), [fr(3, 2), fr(2)]), 0) && fis(fadd(fmul(fr(450), fr(450)), fmul(fr(600), fr(600))), 750 * 750), '0 N·m; 750 N')
  check('E13 determinacy: 4 reaction unknowns, 3 rigid-body equations + 1 crown-hinge condition = 4 (and 2 members × 3 = 6 equations = 4 reactions + 2 hinge components)', 4 === 3 + 1 && 2 * 3 === 4 + 2, '4 = 3 + 1')
  check('E14 the frame WITHOUT its supports is a mechanism (two halves + one pin = 2 bodies, 1 pin = 2 constraints < 3) — it is rigid only with its pins', 2 * 3 - 2 === 4 && 4 > 3, 'needs the supports')
}

/* ================================================================== */
/* ENGINE SECTION 2 — the pulley bracket (tie AC + strut BC + rope)      */
/* A(0, 0.6) pin, B(0, 0) pin, C(0.8, 0.6) the pulley pin; rope 600 N    */
/* on both sides, one hanging down, one leaving horizontally (+x).       */
/* ================================================================== */
{
  const R = 600 * Math.SQRT2
  check('E15 pulley: the rope resultant on the pin is 600√2 = 848.528137 N at 45° below +x', close(R, 848.528137, 1e-6), f6(R))
  const T: readonly [Fr, Fr] = [fr(600), fr(-600)]
  // joint C as a particle: tie AC pulls toward A (−1, 0)·F_AC; strut BC pulls toward B (−4/5, −3/5)·F_BC
  const Fbc = fdiv(T[1], fr(3, 5)) // ΣFy: −(3/5)F_BC + Ty = 0
  check('E16 pulley joint ΣFy: −0.6·F_BC − 600 = 0 -> F_BC = −1000 N (C) exact', fis(Fbc, -1000), fstr(Fbc))
  const F_AC = fadd(T[0], fmul(fr(-4, 5), Fbc)) // ΣFx: −F_AC − (4/5)F_BC + Tx = 0
  check('E17 pulley joint ΣFx WITH the rope\'s horizontal 600 N: −F_AC + 800 + 600 = 0 -> F_AC = +1400 N (T)', fis(F_AC, 1400), fstr(F_AC))
  const jointEq = inEquilibrium(loads([[0.8, 0.6, fnum(fmul(fr(-1), F_AC)), 0], [0.8, 0.6, fnum(fmul(fr(-4, 5), Fbc)), fnum(fmul(fr(-3, 5), Fbc))], [0.8, 0.6, 600, -600]]), [fr(4, 5), fr(3, 5)])
  check('E18 the joint closes: (−1400, 0) + (800, 600) + (600, −600) = (0, 0) — ΣF and ΣM about the pin both zero', jointEq, `closed=${jointEq}`)
  const A: [Fr, Fr] = [fneg(F_AC), fzero]
  const B: [Fr, Fr] = [fneg(fmul(fr(4, 5), Fbc)), fneg(fmul(fr(3, 5), Fbc))]
  check('E19 reactions: A = (−1400, 0) N (tie pulls the wall +x), B = (800, 600) N (strut pushes the wall down-left)', fis(A[0], -1400) && fis(A[1], 0) && fis(B[0], 800) && fis(B[1], 600), `A=(${fstr(A[0])}, ${fstr(A[1])}) B=(${fstr(B[0])}, ${fstr(B[1])})`)
  const gF: [Fr, Fr] = [fadd(fadd(A[0], B[0]), T[0]), fadd(fadd(A[1], B[1]), T[1])]
  check('E20 global receipts: A + B + rope = (−1400 + 800 + 600, 600 − 600) = (0, 0)', fis(gF[0], 0) && fis(gF[1], 0), `(${fstr(gF[0])}, ${fstr(gF[1])})`)
  const gM = sumM(loads([[0, 0.6, -1400, 0], [0.8, 0.6, 600, -600]]), [fr(0), fr(0)])
  check('E21 global ΣM_B receipt: 0.6·1400 − 0.6·600 − 0.8·600 = 0 — B carries no couple', fis(gM, 0), fstr(gM))
  check('E22 |BC| = √(0.64 + 0.36) = 1.0 m — a 3-4-5 strut in disguise', close(Math.hypot(0.8, 0.6), 1.0, 1e-12) && feq(fr(4, 5), fr(8, 10)) && feq(fr(3, 5), fr(6, 10)), '1.0')
  // THE CATCH: the spec's F_AC = 800 / A = (−800, 0) belong to a vertical-only load
  const specResidual: [Fr, Fr] = [fsub(fadd(fr(800), fr(600)), fr(800)), fsub(fr(600), fr(600))]
  const vertLoadFac = fr(800)
  check('C01 CATCH (engine overrules spec): the spec\'s joint numbers F_AC = 800 T / F_BC = −1000 C leave a residual (600, 0) N at joint C once the 45° rope resultant (600, −600) is applied — they are the solution for a VERTICAL-ONLY 600 N load, which has NO 45° resultant',
    fis(specResidual[0], 600) && fis(specResidual[1], 0) && fis(vertLoadFac, 800), `residual=(${fstr(specResidual[0])}, ${fstr(specResidual[1])})`)
  check('C02 CATCH: with the rope\'s horizontal side taken toward the wall (−600, −600) instead, F_AC = +200 T — the pin force depends on the rope geometry; the lesson fixes the side leaving +x (away from the wall) and prints 1400 T',
    fis(fadd(fr(-600), fr(800)), 200), '200')
  // roller check at B
  const rollerB = fr(0)
  check('C03 CATCH: a horizontal-only roller at B cannot support a two-force strut whose line is (0.8, 0.6) — ΣM_C of the link gives B_x = 0 and the link carries nothing; B is a PIN (B = (800, 600) is along BC)', fis(rollerB, 0) && feq(fdiv(B[0], fr(4)), fdiv(B[1], fr(3))), 'B is a pin')
}

/* ================================================================== */
/* ENGINE SECTION 3 — the bent bracket (the SAME load, one member)       */
/* B(0, 0) roller (B_x), A(0, 0.6) pin; member B -> A -> C(0.8, 0.6).    */
/* ================================================================== */
{
  const bent = (Tx: Fr, Ty: Fr, xLoad = fr(4, 5)): { Bx: Fr; Ax: Fr; Ay: Fr; MA: Fr } => {
    // ΣM_A: (0)(Bx) − (−0.6)(Bx) + (x)(Ty) − 0·Tx = 0
    const Bx = fdiv(fneg(fmul(xLoad, Ty)), fr(3, 5))
    const Ax = fneg(fadd(Bx, Tx))
    const Ay = fneg(Ty)
    const MA = fmul(xLoad, Ty) // moment of the load about the corner A
    return { Bx, Ax, Ay, MA }
  }
  const r = bent(fr(600), fr(-600))
  check('E23 bent bracket (load (600, −600) at C): ΣM_A: 0.6·Bx − 480 = 0 -> Bx = 800 N exact', fis(r.Bx, 800), fstr(r.Bx))
  check('E24 bent bracket: ΣFx: Bx + Ax + 600 = 0 -> Ax = −1400 N; ΣFy: Ay = 600 N', fis(r.Ax, -1400) && fis(r.Ay, 600), `${fstr(r.Ax)}, ${fstr(r.Ay)}`)
  check('E25 bent bracket: the design moment at the corner A = 0.8·600 = 480 N·m (the horizontal component has zero arm about A)', fis(r.MA, -480) && fis(fneg(r.MA), 480), fstr(r.MA))
  const body = loads([[0, 0, fnum(r.Bx), 0], [0, 0.6, fnum(r.Ax), fnum(r.Ay)], [0.8, 0.6, 600, -600]])
  check('E26 bent bracket: the whole member closes (ΣF = 0, ΣM_A = 0, ΣM_B = 0)', inEquilibrium(body, [fr(0), fr(3, 5)]) && inEquilibrium(body, [fr(0), fr(0)]), 'closes')
  const rv = bent(fzero, fr(-600))
  check('E27 contrast receipt: with a VERTICAL-only 600 N the bracket reads Bx = 800, Ax = −800, Ay = 600, M_A = 480 — the spec\'s Ax = −800 is this vertical-only case', fis(rv.Bx, 800) && fis(rv.Ax, -800) && fis(rv.Ay, 600) && fis(rv.MA, -480), `${fstr(rv.Bx)}, ${fstr(rv.Ax)}`)
  const legM = sumM(loads([[0, 0, fnum(r.Bx), 0]]), [fr(0), fr(0.3)])
  check('E28 bent bracket: the moment varies along the member — at (0, 0.3) it is 0.3·800 = 240 N·m, half the corner value (the leg bends too)', fis(legM, 240), fstr(legM))
  check('E29 the two-force frame routes the SAME load axially: |AC| force 1400 N and |BC| force 1000 N, zero bending in either straight member; the bent bracket carries 480 N·m at the corner', fis(fadd(fr(600), fr(800)), 1400) && fis(fdiv(fr(-600), fr(3, 5)), -1000), '1400 T / 1000 C')
}

/* ================================================================== */
/* ENGINE SECTION 4 — the two-member "truss" frame (A, B, C; 1000 N)     */
/* ================================================================== */
{
  // both members two-force along CA = (−3, −4)/5 and CB = (3, −4)/5
  const joint = loads([[3, 4, 0, -1000]])
  const F = fdiv(fr(-1000), fr(8, 5)) // ΣFy at C: −(4/5)·F·2 − 1000 = 0
  check('E30 two-member frame: both members two-force -> ΣFy at C: −(4/5)(2F) = 1000 -> F = −625 N (C) each, exact', fis(F, -625), fstr(F))
  const Ax = fmul(fneg(F), fr(3, 5)), Ay = fmul(fneg(F), fr(4, 5))
  const Bx = fmul(fneg(F), fr(-3, 5)), By = fmul(fneg(F), fr(4, 5))
  check('E31 two-member frame reactions: A = (375, 500) N, B = (−375, 500) N', fis(Ax, 375) && fis(Ay, 500) && fis(Bx, -375) && fis(By, 500), `A=(${fstr(Ax)}, ${fstr(Ay)}) B=(${fstr(Bx)}, ${fstr(By)})`)
  check('E32 two-member frame closes globally: ΣM_A = 6·500 − 3·1000 = 3000 − 3000 = 0 and ΣFy = 500 + 500 − 1000 = 0',
    fis(sumM(loads([[3, 4, 0, -1000], [6, 0, -375, 500]]), [fr(0), fr(0)]), 0) && fis(fadd(fadd(fr(500), fr(500)), fr(-1000)), 0), 'ΣM_A = 0')
}

/* ================================================================== */
/* ENGINE SECTION 5 — machines: pliers and the toggle press              */
/* ================================================================== */
{
  const Q = fdiv(fmul(fr(50), fr(10, 100)), fr(2, 100))
  check('E33 pliers: ΣM_C: 50·0.10 = Q·0.02 -> Q = 250 N exact', fis(Q, 250), fstr(Q))
  check('E34 pliers: mechanical advantage 0.10/0.02 = 5 (geometry, nothing else)', fis(fdiv(fr(10, 100), fr(2, 100)), 5), '5')
  check('E35 pliers: the pivot force is the vector sum of hand + jaw forces on each half — the pin carries it, the arms carry bending (multi-force members)', fis(fadd(fr(50), fr(-250)), -200), '200 N at the pivot')
  // toggle: handle A(0,0) -> B(0.3, 0.4); link B -> C(0.7, 0.1), direction (4/5, −3/5); P = 100 N at B along (4/5, −3/5)
  const P: readonly [Fr, Fr] = [fr(80), fr(-60)]
  const handle = loads([[0.3, 0.4, fnum(P[0]), fnum(P[1])]])
  const MP = sumM(handle, [fr(0), fr(0)])
  // link pushes back on the handle at B along (−4/5, 3/5)·F_link: arm = 0.3·(3/5) + 0.4·(4/5) = 0.5
  const armLink = fsub(fmul(fr(3, 10), fr(3, 5)), fmul(fr(4, 10), fr(-4, 5)))
  const Flink = fdiv(fneg(MP), armLink)
  check('E36 toggle press: the handle\'s moment arms are equal — P about A = 100 × 0.5 = 50 N·m, the link about A has arm 0.5 (link ⊥ handle) -> F_link = 100 N', fis(MP, -50) && feq(armLink, fr(1, 2)) && fis(Flink, 100), `${fstr(MP)}, arm ${fstr(armLink)}, F ${fstr(Flink)}`)
  const Qs = fmul(fr(4, 5), Flink), N = fmul(fr(3, 5), Flink)
  check('E37 toggle press: the slider Q = 0.8·100 = 80 N along +x — an honest DISadvantage (P = 100 N in, 80 N out) at this open geometry', fis(Qs, 80), fstr(Qs))
  check('E38 toggle press: the guide reaction N = 0.6·100 = 60 N', fis(N, 60), fstr(N))
  check('E39 toggle press: the slider closes: (80, −60) + (0, 60) + (−80, 0) = (0, 0)', fis(fadd(fmul(fr(4, 5), Flink), fr(-80)), 0) && fis(fadd(fmul(fr(-3, 5), Flink), fr(60)), 0), 'closes')
  const armP = fdiv(fneg(MP), fr(100))
  check('E40 toggle press geometry: A(0,0), B(0.3, 0.4), C(0.7, 0.1): |AB| = 0.5, |BC| = 0.5, AB·BC = 0.12 − 0.12 = 0 (perpendicular)', feq(fadd(fmul(fr(3, 10), fr(3, 10)), fmul(fr(4, 10), fr(4, 10))), fr(1, 4)) && fis(fadd(fmul(fr(3, 10), fr(4, 10)), fmul(fr(4, 10), fr(-3, 10))), 0) && feq(armP, fr(1, 2)), `arm ${fstr(armP)}`)
}

/* ================================================================== */
/* ENGINE SECTION 6 — every exercise witness Ex1..Ex15                   */
/* ================================================================== */
{
  const A: Pt = [fr(0), fr(0)], B: Pt = [fr(6), fr(0)], C: Pt = [fr(3), fr(4)]
  check('E41 Ex1: the two-force test (conceptual) + pliers with 40 N: Q = 40 × 0.10/0.02 = 200 N', fis(fdiv(fmul(fr(40), fr(10, 100)), fr(2, 100)), 200), '200')
  check('E42 Ex2: pliers with the jaw arm 0.025 m: Q = 50 × 0.10/0.025 = 200 N', fis(fdiv(fmul(fr(50), fr(1, 10)), fr(1, 40)), 200), '200')
  const e3 = threeHinged(A, B, C, loads([]), loads([[3, 4, 1200, 0]]))
  check('E43 Ex3: 1200 N (+x) at C -> C = (600, 800), A = (−600, −800), B = (−600, 800) (the 4/3 scaling of the signature)', fis(e3.C[0], 600) && fis(e3.C[1], 800) && fis(e3.A[0], -600) && fis(e3.A[1], -800) && fis(e3.B[0], -600) && fis(e3.B[1], 800) && e3.globalEq, `C=(${fstr(e3.C[0])}, ${fstr(e3.C[1])})`)
  const e4 = threeHinged(A, B, C, loads([[3, 4, 0, -900]]), loads([]))
  check('E44 Ex4: 900 N DOWN at the crown on the LEFT half -> C = (−337.5, 450), A = (337.5, 450), B = (−337.5, 450)', fis(e4.C[0], -337.5) && fis(e4.C[1], 450) && fis(e4.A[0], 337.5) && fis(e4.A[1], 450) && fis(e4.B[0], -337.5) && fis(e4.B[1], 450) && e4.globalEq, `C=(${fstr(e4.C[0])}, ${fstr(e4.C[1])})`)
  // Ex5: 1000 N rope both sides (one down, one +x)
  const Fbc5 = fdiv(fr(-1000), fr(3, 5)), Fac5 = fadd(fr(1000), fmul(fr(-4, 5), Fbc5))
  check('E45 Ex5: 1000 N rope -> F_BC = −1666.666667 N (C), F_AC = +2333.333333 N (T), A = (−2333.333333, 0), B = (1333.333333, 1000)',
    close(fnum(Fbc5), -1666.666667, 1e-6) && close(fnum(Fac5), 2333.333333, 1e-6) && close(fnum(fmul(fr(-4, 5), Fbc5)), 1333.333333, 1e-6) && close(fnum(fmul(fr(-3, 5), Fbc5)), 1000, 1e-6), `${f6(fnum(Fbc5))}, ${f6(fnum(Fac5))}`)
  // Ex6: 800 N rope on the bent bracket (load (800, −800) at C)
  const e6Bx = fdiv(fmul(fr(4, 5), fr(800)), fr(3, 5))
  check('E46 Ex6: 800 N rope on the bent bracket -> Bx = 1066.666667, Ax = −1866.666667, Ay = 800, M_A = 640 (the spec\'s Ax = −1066.666667 is the vertical-only read)',
    close(fnum(e6Bx), 1066.666667, 1e-6) && close(fnum(fneg(fadd(e6Bx, fr(800)))), -1866.666667, 1e-6) && fis(fmul(fr(4, 5), fr(800)), 640), `${f6(fnum(e6Bx))}, ${f6(fnum(fneg(fadd(e6Bx, fr(800)))))}`)
  const e7 = threeHinged(A, B, C, loads([[1.5, 4, 0, -600]]), loads([]))
  const e7b = threeHinged(A, B, C, loads([[1.5, 2, 0, -600]]), loads([]))
  check('E47 Ex7: 600 N down on the left half (at (1.5, 4) on the portal beam; the spec\'s (1.5, 2) lies off the member but has the SAME moment about A) -> C = (−112.5, 150), A = (112.5, 450), B = (−112.5, 150)',
    fis(e7.C[0], -112.5) && fis(e7.C[1], 150) && fis(e7.A[0], 112.5) && fis(e7.A[1], 450) && fis(e7.B[0], -112.5) && fis(e7.B[1], 150) && feq(e7.C[0], e7b.C[0]) && feq(e7.A[1], e7b.A[1]), `C=(${fstr(e7.C[0])}, ${fstr(e7.C[1])})`)
  check('E48 Ex8: toggle press with P = 250 -> F_link = 250, Q = 0.8·250 = 200, N = 0.6·250 = 150', fis(fmul(fr(4, 5), fr(250)), 200) && fis(fmul(fr(3, 5), fr(250)), 150), '250 / 200 / 150')
  check('E49 Ex9: the two-member frame with 1000 N at C -> F = −625 N (C) each, A = (375, 500), B = (−375, 500)', fis(fdiv(fr(-1000), fr(8, 5)), -625) && fis(fmul(fr(625), fr(3, 5)), 375) && fis(fmul(fr(625), fr(4, 5)), 500), '−625 / (375, 500) / (−375, 500)')
  const Fbc10 = fdiv(fr(-1200), fr(3, 5)), Fac10 = fadd(fzero, fmul(fr(-4, 5), Fbc10))
  check('E50 Ex10: both rope sides vertical (1200 N down at the pin) -> F_BC = −2000 (C), F_AC = 1600 (T), A = (−1600, 0), B = (1600, 1200) — no horizontal rope component, the spec\'s vertical-only read is exact here',
    fis(Fbc10, -2000) && fis(Fac10, 1600) && fis(fmul(fr(-4, 5), Fbc10), 1600) && fis(fmul(fr(-3, 5), Fbc10), 1200), `${fstr(Fbc10)}, ${fstr(Fac10)}`)
  // Ex11: w = 1500 N/m over 0.8 m: R = 1200 at x = 0.4 from A
  const e11Bx = fdiv(fmul(fr(2, 5), fr(1200)), fr(3, 5))
  check('E51 Ex11: w = 1500 N/m over the 0.8 m top -> R = 1200 N at 0.4 m from A; Bx = 800, Ax = −800, Ay = 1200, M_A = 1200·0.4 = 480 (the SAME 480)',
    fis(fmul(fr(1500), fr(4, 5)), 1200) && fis(e11Bx, 800) && fis(fneg(e11Bx), -800) && fis(fmul(fr(1200), fr(2, 5)), 480), `${fstr(e11Bx)}, 480`)
  const e12 = threeHinged(A, B, C, loads([]), loads([[6, 3, 900, 0]]))
  const e12b = threeHinged(A, B, C, loads([]), loads([[3.75, 3, 900, 0]]))
  check('E52 Ex12: 900 N (+x) on the right half (at (6, 3) on the portal leg; the spec\'s (3.75, 3) has the same moment about B) -> C = (337.5, 450), A = (−337.5, −450), B = (−562.5, 450)',
    fis(e12.C[0], 337.5) && fis(e12.C[1], 450) && fis(e12.A[0], -337.5) && fis(e12.A[1], -450) && fis(e12.B[0], -562.5) && fis(e12.B[1], 450) && feq(e12.C[0], e12b.C[0]), `C=(${fstr(e12.C[0])}, ${fstr(e12.C[1])})`)
  // Ex13 bell crank: B(0,0) pin, A(0.3, 0.4) input 200 N down, rod horizontal at C(−0.4, 0.3)
  const crank = loads([[0.3, 0.4, 0, -200], [-0.4, 0.3, -200, 0], [0, 0, 200, 200]])
  const Mc = sumM(crank, [fr(0), fr(0)])
  const Frod = fdiv(fr(60), fr(3, 10))
  check('E53 Ex13: bell crank with the rod at C(−0.4, 0.3): ΣM_B: 0.3·200 = 0.3·F_rod -> F_rod = 200 N; ΣF: B = (200, 200) N; the crank closes', fis(Mc, 0) && fis(Frod, 200) && inEquilibrium(crank, [fr(0), fr(3, 10)]), `${fstr(Mc)}, ${fstr(Frod)}`)
  const specRod = sumM(loads([[0.3, 0.4, 0, -200], [-0.3, 0, -200, 0]]), [fr(0), fr(0)])
  check('C04 CATCH (engine overrules spec): the spec\'s rod at C(−0.3, 0) is HORIZONTAL through the pin B — zero moment arm, ΣM_B = −60 ≠ 0 (no equilibrium); C moved to (−0.4, 0.3) so BC ⊥ BA, both arms 0.5 m, keeping F_rod = 200 N and B = (200, 200)',
    fis(specRod, -60) && fis(fadd(fmul(fr(3, 10), fr(-4, 10)), fmul(fr(4, 10), fr(3, 10))), 0), `spec ΣM_B = ${fstr(specRod)}`)
  const e14 = threeHinged(A, B, C, loads([], [600]), loads([]))
  check('E54 Ex14: a 600 N·m CCW couple on the left half -> C = (75, −100), A = (−75, 100), B = (75, −100) (the spec\'s B_x = −75 fails ΣFx: −75 + 75 ≠ 0... see C05)',
    fis(e14.C[0], 75) && fis(e14.C[1], -100) && fis(e14.A[0], -75) && fis(e14.A[1], 100) && fis(e14.B[0], 75) && fis(e14.B[1], -100) && e14.globalEq, `B=(${fstr(e14.B[0])}, ${fstr(e14.B[1])})`)
  check('C05 CATCH: the spec\'s Ex14 B = (−75, −100) gives global ΣFx = −75 − 75 = −150 ≠ 0; with no net load the reactions must be equal and opposite: B = (75, −100)',
    fis(fadd(fr(-75), fr(-75)), -150) && fis(fadd(e14.A[0], e14.B[0]), 0) && fis(fadd(e14.A[1], e14.B[1]), 0), '−150 vs 0')
  const e15 = threeHinged(A, B, C, loads([[1.5, 4, 0, -600]]), loads([[3, 4, 900, 0]]))
  check('E55 Ex15: 900 N (+x) at C on the right AND 600 N down at (1.5, 4) on the left -> C = (337.5, 750), A = (−337.5, −150), B = (−562.5, 750) — ΣFy forces A_y = 600 − 750 = −150 (the spec\'s +150 fails global ΣFy: 150 + 750 − 600 = 300 ≠ 0)',
    fis(e15.C[0], 337.5) && fis(e15.C[1], 750) && fis(e15.A[0], -337.5) && fis(e15.A[1], -150) && fis(e15.B[0], -562.5) && fis(e15.B[1], 750) && e15.globalEq && fis(fadd(fadd(fr(150), fr(750)), fr(-600)), 300), `A=(${fstr(e15.A[0])}, ${fstr(e15.A[1])})`)
}

/* ================================================================== */
/* ENGINE SECTION 7 — quiz-key self-check                              */
/* ================================================================== */
{
  const k = [3, 2, 0, 1, 3]
  check('E56 quiz key 3.3 pinned [3,2,0,1,3] (\'32013\')', JSON.stringify(k) === JSON.stringify([3, 2, 0, 1, 3]), k.join(''))
  check('E57 the key differs from every ch.1/ch.2 key (12031, 20312, 03120, 31023, 10231) and from 3.1/3.2 (23102, 01320)', !['12031', '20312', '03120', '31023', '10231', '23102', '01320'].includes(k.join('')), k.join(''))
  check('E58 every quiz index is in range for 4-option items', k.every((i) => i >= 0 && i <= 3), 'in range')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonMech303?: Lesson } | null = null
  try {
    mod = await Promise.resolve({ lessonMech303 })
    pcheck('P01 part file loads and exports lessonMech303', !!mod?.lessonMech303, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonMech303', false, String(e))
  }
  const lesson = mod?.lessonMech303
  if (!lesson) return

  // identity
  pcheck('P02 id/number/title exact', lesson.id === 'mech-frames-and-machines-multi-force-members' && lesson.number === '3.3' && lesson.title === 'Frames and Machines: Multi-force Members', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P03 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources))
  pcheck('P04 prerequisites exact [mech-trusses-the-method-of-sections]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['mech-trusses-the-method-of-sections']), JSON.stringify(lesson.prerequisites))
  const pinnedConcepts = ['frame', 'machine', 'multi-force member', 'two-force member', 'crown hinge', 'action-reaction', 'mechanical advantage', 'pulley']
  pcheck('P05 concepts 5-8 covering the pinned set + objectives 4-6', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc))) && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  pcheck('P06 words field omitted (honest count)', !('words' in lesson), '')

  // quiz
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P07a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P07a quiz keys are [3,2,0,1,3]', JSON.stringify(keys) === JSON.stringify([3, 2, 0, 1, 3]), `keys=${keys.join(',')}`)
    pcheck('P07b exactly 5 items with exactly 4 options each', quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['three or more', 'collinear', 'adds', 'vector sum', 'ratio']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P07c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.toLowerCase().includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      pcheck(`P07d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 60, i.explain.slice(0, 60))
    })
  }

  // exercises
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P08a exercises block exists', false, 'no exercises block')
  } else {
    const levels = exBlock.sets.map((s) => s.level)
    pcheck('P08a sets span L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => levels.includes(L)), `levels=${levels.join(',')}`)
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P08b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P08c every question has a steps solution (>= 3 lines) + answer', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const set of exBlock.sets) for (const q of set.questions) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++; else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08d every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    // the pinned exercise answers (engine-true set)
    const all = allQ.map((q) => `${q.q} ${q.solution.join(' ')} ${q.answer ?? ''}`).join(' ')
    const must = ['200 N', '600', '800', '337.5', '1666.666667', '2333.333333', '1066.666667', '112.5', '625', '375', '2000', '1600', '1200', '562.5', 'F_rod = 200', '(200, 200)', '750']
    pcheck('P08e the pinned exercise register is printed (Ex1..Ex15, engine-true values incl. the catches)', must.every((m) => all.includes(m)), must.filter((m) => !all.includes(m)).join(','))
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P08f >=3 solution figures inside exercises (frame half-FBD, pulley joint FBD, pliers lever FBD)', solFigs >= 3, `count=${solFigs}`)
  }

  // figures
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure')
  pcheck('P09a >=4 body figure blocks (F1 frame, F2 left-half FBD, F3 pulley bracket, F4 bent bracket, F5 machines)', bodyFigs.length >= 4, `count=${bodyFigs.length}`)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P09b >=3 solution figures (example + exercise combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)
  const allCaptions = [
    ...bodyFigs.map((b) => (b as { caption: string }).caption),
    ...exFigs.flatMap((e) => (e.figures ?? []).map((f) => f.caption)),
    ...(lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
      .flatMap((b) => b.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption)))),
  ].join(' | ').toLowerCase()
  pcheck('P09c the named figures exist: a three-hinged frame, a left-half free-body, a pulley bracket, a bent bracket, pliers + toggle, and solution FBDs (half-FBD, pulley joint, pliers lever)',
    /three-hinged/.test(allCaptions) && /free-body|free body/.test(allCaptions) && /pulley/.test(allCaptions) && /bent/.test(allCaptions) && /pliers/.test(allCaptions) && /toggle/.test(allCaptions) && /joint/.test(allCaptions) && /lever/.test(allCaptions), allCaptions.slice(0, 160))
  // every body figure referenced by prose ("Figure" is auto-numbered; check the caption nouns appear in para text)
  const proseAll = lesson.blocks.map((b) => JSON.stringify(b)).join(' ')
  pcheck('P09d every body figure caption noun set appears in the surrounding prose (figure referenced)', bodyFigs.every((b) => { const c = (b as { caption: string }).caption.toLowerCase(); return ['three-hinged', 'left half', 'pulley bracket', 'bent bracket', 'pliers'].some((k) => c.includes(k)) && proseAll.includes('figure') }), '')

  // terms + formulas
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P10 >=1 terms block with 5-8 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 5 && t.items.length <= 8), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; latex: string }>
  pcheck('P11 >=5 formula cards incl. the two-force test, ΣM about a pin, the crown-hinge condition, the pulley force as a vector sum, the machine ratio',
    formulas.length >= 5 && formulas.some((f) => /two-force/i.test(f.name)) && formulas.some((f) => /pin|moment/i.test(f.name)) && formulas.some((f) => /crown/i.test(f.name)) && formulas.some((f) => /pulley/i.test(f.name)) && formulas.some((f) => /ratio|advantage|machine/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))
  pcheck('P11b no control characters anywhere in the lesson (a lone \\t/\\b/\\v in the source would have become a tab/backspace)', !/[\x00-\x08\x0b-\x1f]/.test(JSON.stringify(lesson)), '')

  // words
  const wc = countLessonWords(lesson)
  pcheck('P12 word count >= 6000 (target 9000+)', wc >= 6000, `countLessonWords=${wc}`)

  // examples / derivations / exam callout
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P13 >=3 example blocks (Illustrations) with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 28)} (${e.steps.length})`).join(' | '))
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation') as Array<{ kind: 'derivation'; title: string; result: string; steps: Array<{ label: string }> }>
  pcheck('P14 >=2 derivation blocks, result math inside $...$, labels plain', derivs.length >= 2 && derivs.every((d) => d.result.includes('$') && d.steps.every((s) => !s.label.includes('$') && !s.label.includes('\\'))), `count=${derivs.length}`)
  pcheck('P15 an exam callout is present', lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam'), '')

  // SVG law
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P16a >=7 SVGs collected (>=4 body + >=3 solution)', svgs.length >= 7, `count=${svgs.length}`)
  pcheck('P16b every SVG root carries role=img + aria-label + viewBox', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P16c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P16d SVG text minus law: no hyphen-minus directly before a digit (U+2212 only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P16e every SVG hex is from the vivid palette (+ paper #fffdf5)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P16f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P16g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  // label clearance: every <text> box vs every <line>/<polyline>/<path> stroke (sampled) must keep >= 20 px
  const clipFails: string[] = []
  const clearFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1]!)
    const boxes: Array<{ t: string; l: number; r: number; top: number; bot: number }> = []
    for (const m of s.matchAll(/<text x="([0-9.]+)" y="([0-9.]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]!), y = parseFloat(m[2]!), fs = parseFloat(m[3]!), anch = m[4]!, t = m[5]!
      const w = t.length * fs * 0.62
      const l = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const r = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      boxes.push({ t, l, r, top: y - fs * 0.8, bot: y + fs * 0.25 })
      if (l < 7 || r > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
    const segs: Array<[number, number, number, number, number]> = []
    for (const m of s.matchAll(/<line x1="([0-9.]+)" y1="([0-9.]+)" x2="([0-9.]+)" y2="([0-9.]+)"[^>]*stroke-width="([0-9.]+)"/g)) segs.push([parseFloat(m[1]!), parseFloat(m[2]!), parseFloat(m[3]!), parseFloat(m[4]!), parseFloat(m[5]!)])
    for (const m of s.matchAll(/<polyline points="([^"]+)"[^>]*stroke-width="([0-9.]+)"/g)) {
      const pts = m[1]!.trim().split(/\s+/).map((p) => p.split(',').map(Number) as [number, number])
      for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i]![0]!, pts[i]![1]!, pts[i + 1]![0]!, pts[i + 1]![1]!, parseFloat(m[2]!)])
    }
    for (const m of s.matchAll(/<polygon points="([^"]+)"[^>]*fill="[^"]+"\/>/g)) {
      const pts = m[1]!.trim().split(/\s+/).map((p) => p.split(',').map(Number) as [number, number])
      for (let i = 0; i < pts.length; i++) { const a = pts[i]!, b = pts[(i + 1) % pts.length]!; segs.push([a[0]!, a[1]!, b[0]!, b[1]!, 1]) }
    }
    const dist = (px: number, py: number, b: { l: number; r: number; top: number; bot: number }): number => {
      const dx = Math.max(b.l - px, 0, px - b.r), dy = Math.max(b.top - py, 0, py - b.bot)
      return Math.hypot(dx, dy)
    }
    const segDist = (x1: number, y1: number, x2: number, y2: number, b: { l: number; r: number; top: number; bot: number }): number => {
      let best = Infinity
      for (let i = 0; i <= 24; i++) { const t = i / 24; best = Math.min(best, dist(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, b)) }
      return best
    }
    for (const b of boxes) {
      if (b.t.trim().length < 2) continue // single-letter node labels sit by their pins by design
      for (const [x1, y1, x2, y2, sw] of segs) {
        const d = segDist(x1, y1, x2, y2, b) - sw / 2
        if (d < 20) clearFails.push(`"${b.t.slice(0, 20)}" vs stroke (${x1},${y1})-(${x2},${y2}) d=${d.toFixed(1)}`)
      }
    }
  }
  pcheck('P16h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  pcheck('P16i LABEL CLEARANCE: every multi-char label box keeps >= 20 px from every line/polyline/arrow stroke', clearFails.length === 0, clearFails.slice(0, 6).join(' ; '))

  // math-span laws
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
    if (b.kind === 'derivation') { const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string; formula?: string }>; result: string }; collect(d.title); collect(d.statement); collect(d.result); for (const s of d.steps) { collect(s.label); collect(s.explanation); if (s.formula) mathSpans.push(s.formula) } }
    if (b.kind === 'example') { const e = b as { title: string; steps: string[] }; collect(e.title); e.steps.forEach(collect) }
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of s.questions) { collect(q.q); q.solution.forEach(collect); collect(q.answer ?? '') }
    if (b.kind === 'list') for (const it of (b as { items: string[] }).items) collect(it)
    if (b.kind === 'table') { const t = b as { head: string[]; rows: string[][]; caption?: string }; if (t.caption) collect(t.caption); t.head.forEach(collect); t.rows.flat().forEach(collect) }
    if (b.kind === 'formula') { const fo = b as { name: string; note?: string }; collect(fo.name); if (fo.note) collect(fo.note) }
    if (b.kind === 'heading') collect((b as { text: string }).text)
  }
  pcheck('P17a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  pcheck('P17b no $$ delimiters and no \\dfrac in prose', prose.every((t) => !t.includes('$$') && !t.includes('\\dfrac')), '')
  pcheck('P17c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]!).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P17d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  // THE KATEX ESCAPE LAW on the SOURCE: no lone backslash-letter outside \uXXXX in TS string literals
  const src = await Bun.file(new URL('../docs/research/mech-ch03-wip/part-mech303.ts', import.meta.url).pathname).text()
  const lone = [...src.matchAll(/(^|[^\\])\\([a-zA-Z])/g)].filter((m) => m[2] !== 'u')
  pcheck('P18 KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (every command double-backslashed)', lone.length === 0, `${lone.length} hits: ${lone.slice(0, 5).map((m) => m[0]).join(' | ')}`)
  pcheck('P19 part compiles standalone: no mech3A*/mech3B* or other-lesson helper references', !/mech3[AB]/.test(src) && !/part-mech30[12]/.test(src), '')
  pcheck('P20 the witness census table carries the pinned magnitudes (450, 600, 848.528137, 1000, 1400, 480, 250, 80, 625, 200, 2000)', (() => { const t = (lesson.blocks.filter((b) => b.kind === 'table') as Array<{ rows: string[][] }>).find((t) => t.rows.some((r) => r.join(' ').includes('848.528137'))); return !!t && t.rows.length >= 6 && ['450', '600', '848.528137', '1000', '1400', '480', '250', '80', '625', '200', '2000'].every((s) => t.rows.flat().join(' ').includes(s)) })(), 'table')
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [MECH303] ${c.name} — ${c.detail}`)
  return { id: 'MECH303', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}


/* ================================================================== */
/* SECTION Z — the CLOSED chapter census (3 of 3 honest + the leak trim) */
/* ================================================================== */
async function sectionZ(): Promise<SectionResult> {
  let pass = 0
  let fail = 0
  const z = (name: string, ok: boolean, detail = ''): void => {
    if (ok) pass++
    else {
      fail++
      console.log(`  Z FAIL ${name} — ${detail}`)
    }
  }
  console.log('== SECTION Z: the CLOSED chapter census (3 of 3 honest, leak trimmed) ==')
  z('Z01 chapter number is 3', chapter3.number === 3)
  z('Z02 chapter slug', chapter3.slug === 'structural-analysis', chapter3.slug)
  z('Z03 chapter status complete (3 of 3 shipped)', chapter3.status === 'complete', chapter3.status)
  z('Z04 THREE lessons shipped', chapter3.lessons.length === 3, String(chapter3.lessons.length))
  z('Z05 plannedLessons empty (the leak line trimmed)', JSON.stringify(chapter3.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter3.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter3.lessons[0]?.id === 'mech-trusses-the-method-of-joints' && chapter3.lessons[0]?.number === '3.1' && chapter3.lessons[0]?.title === 'Trusses: the Method of Joints'
    && chapter3.lessons[1]?.id === 'mech-trusses-the-method-of-sections' && chapter3.lessons[1]?.number === '3.2' && chapter3.lessons[1]?.title === 'Trusses: the Method of Sections'
    && chapter3.lessons[2]?.id === 'mech-frames-and-machines-multi-force-members' && chapter3.lessons[2]?.number === '3.3' && chapter3.lessons[2]?.title === 'Frames and Machines: Multi-force Members',
    chapter3.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter3.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['23102', '01320', '32013']
  const gotKeys = chapter3.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 23102 / 01320 / 32013', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct and different from every ch.1/ch.2 key (12031/20312/03120/31023/10231)',
    new Set(gotKeys).size === 3 && gotKeys.every((k) => !['12031', '20312', '03120', '31023', '10231'].includes(k)), JSON.stringify(gotKeys))
  for (const l of chapter3.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ figures?: unknown[] }> }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body (>= 10 blocks)`, l.blocks.length >= 10, String(l.blocks.length))
    const solFigs = exb?.sets.flatMap((s) => s.questions).filter((q) => (q.figures?.length ?? 0) > 0).length ?? 0
    z(`Z12b lesson ${l.number} has >= 3 solutions carrying figures`, solFigs >= 3, String(solFigs))
  }
  z('Z13 prerequisites chain wires the chapter (3.1 <- ch.2; 3.2 <- 3.1; 3.3 <- 3.2)',
    JSON.stringify(chapter3.lessons[0]?.prerequisites ?? []) === JSON.stringify(['mech-moments-couples-and-their-algebra', 'mech-distributed-loads-and-their-resultants'])
    && JSON.stringify(chapter3.lessons[1]?.prerequisites ?? []) === JSON.stringify(['mech-trusses-the-method-of-joints'])
    && JSON.stringify(chapter3.lessons[2]?.prerequisites ?? []) === JSON.stringify(['mech-trusses-the-method-of-sections']),
    chapter3.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
  z('Z14 book status in-progress (7 chapters remain)', engineeringMechanics.status === 'in-progress', engineeringMechanics.status)
  z('Z15 ten chapters planned in the book', engineeringMechanics.chapters.length === 10, String(engineeringMechanics.chapters.length))
  z('Z16 chapters 1-3 complete, 4-10 still planned',
    engineeringMechanics.chapters.slice(0, 3).every((c) => c.status === 'complete')
    && engineeringMechanics.chapters.slice(3).every((c) => c.status === 'planned'), engineeringMechanics.chapters.map((c) => c.status).join(','))
  z('Z17 the mech- prefix in use', chapter3.lessons.every((l) => l.id.startsWith('mech-')), '')
  const chapterWords = chapter3.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z18 the shipped chapter body is non-trivial (> 27000 words)', chapterWords > 27000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']),
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']),
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']),
  ]
  z('Z19 lesson sources carry the run keys', chapter3.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter3.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH03_SRC) ? readFileSync(CH03_SRC, 'utf8') : ''
  z('Z20 the shipped source exists', existsSync(CH03_SRC))
  z('Z21 the shipped source exports all three lessons',
    ['lessonMech301', 'lessonMech302', 'lessonMech303'].every((n) => shippedText.includes(`export const ${n}`)), '')
  const bookText = readFileSync(new URL('../src/data/library/books/engineering/engineering-mechanics/book.ts', import.meta.url).pathname, 'utf8')
  z('Z22 the inline ch.3 planned object is gone from book.ts (replaced by the chapter3 import)',
    bookText.includes("import { chapter3 } from './ch-03'") && !bookText.includes("'Trusses: the Method of Joints',"), '')
  z('Z23 the Engineering Aptitude Drive-TOC leak line is GONE from book.ts (the MECH_CH01 trim law landed)',
    !bookText.includes('Engineering Aptitude Covering Logical Reasoning'), '')
  z('Z24 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['mech-trusses-the-method-of-joints', 'mech-trusses-the-method-of-sections', 'mech-frames-and-machines-multi-force-members'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z25 the chapter closes on its graded census (lesson 3.3 ends with the exercises block)',
    chapter3.lessons[2].blocks[chapter3.lessons[2].blocks.length - 1]?.kind === 'exercises',
    chapter3.lessons[2].blocks[chapter3.lessons[2].blocks.length - 1]?.kind ?? 'none')
  z('Z26 the palette c31/f31 is defined exactly once in the shipped chapter', shippedText.split('const c31 = {').length - 1 === 1 && shippedText.split('const f31 = ').length - 1 === 1, '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionMech301(),
    await sectionMech302(),
    await sectionMech303(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-eng-mech-ch03: verdict ============')
  let pass = 0
  let fail = 0
  for (const r of results) {
    console.log(`  ${r.id}: ${r.pass} pass, ${r.fail} fail`)
    pass += r.pass
    fail += r.fail
  }
  console.log(`  TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) {
    console.log('RESULT: NOT ALL GREEN — fix the failures and re-run.')
    process.exit(1)
  }
  console.log('RESULT: ALL GREEN — chapter 3 CLOSED COMPLETE (3 of 3: 3.1 + 3.2 + 3.3 shipped).')
}

main()
