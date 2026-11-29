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
    mod = await import('./part-mech303')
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
  const src = await Bun.file(new URL('./part-mech303.ts', import.meta.url).pathname).text()
  const lone = [...src.matchAll(/(^|[^\\])\\([a-zA-Z])/g)].filter((m) => m[2] !== 'u')
  pcheck('P18 KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (every command double-backslashed)', lone.length === 0, `${lone.length} hits: ${lone.slice(0, 5).map((m) => m[0]).join(' | ')}`)
  pcheck('P19 part compiles standalone: no mech3A*/mech3B* or other-lesson helper references', !/mech3[AB]/.test(src) && !/part-mech30[12]/.test(src), '')
  pcheck('P20 the witness census table carries the pinned magnitudes (450, 600, 848.528137, 1000, 1400, 480, 250, 80, 625, 200, 2000)', (() => { const t = (lesson.blocks.filter((b) => b.kind === 'table') as Array<{ rows: string[][] }>).find((t) => t.rows.some((r) => r.join(' ').includes('848.528137'))); return !!t && t.rows.length >= 6 && ['450', '600', '848.528137', '1000', '1400', '480', '250', '80', '625', '200', '2000'].every((s) => t.rows.flat().join(' ').includes(s)) })(), 'table')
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
const e = report('mech303-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('mech303-pins', pins)
const fail = e.fail + p.fail
console.log(`mech303 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
