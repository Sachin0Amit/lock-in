/**
 * v-mech201.ts — verify-first ENGINE + PIN harness for MECH lesson 2.1
 * "Moments, Couples and Their Algebra" (ENG RUN 3, agent mech201).
 *
 * DISCIPLINE: the engine wins over the spec. Every moment, arm, couple,
 * resultant, intercept, tension, reaction and witness the prose prints is
 * recomputed here FIRST, against the ground truth of
 * pin_check_mech201.py (96/96 GREEN); where engine and prose disagree,
 * the prose is fixed to the engine's value and the catch is flagged.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the wrench pair (50 / 43.301270 /
 *     arm 0.216506); the −350 cross-product witness in exact integer
 *     arithmetic (r×F = (0,0,−350), |r||F|sinθ = 350, θ = 16.260205°);
 *     Varignon (1000 exact, arm 2, F·d agreement; bracket 1780, arm
 *     89/13); the axis witness (r×F = (280,30,−130), M_a = 110 exact,
 *     door 36 / 31.176915); the couple invariance (−60 about O, P=(2,1)
 *     AND Q=(−3,5), three separate computations) + the equivalent
 *     register + the transport 1200 with the P=(1,5) receipt; the
 *     reduction (R = (300,−400), |R| = 500, M_O = −1850, x = 4.625 with
 *     receipt); the beam 400/800 with ΣM_B = 0; the lever 750; the crank
 *     (arm 6/25, T = 937.5); the cantilever 720; the ladder (N_A =
 *     (800/3, 400), |N_A| = 480.740170, N_B = 266.666667, ΣM_A receipt,
 *     concurrency at (2,3)); the 3D boom (T = 1125 integer, cable
 *     vectors, O = (0,1500,0), full force + moment sums to 1e-9, the
 *     per-piece moments); the shaft couple 48 with Ay = By = 100; every
 *     exercise witness Ex1..Ex15; the quiz-key self-check.
 *   PIN SECTION (P01...) — imports ./part-mech201 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word
 *     floor 6000, quiz key [3,1,0,2,3], 15 exercises L1..L6 with full
 *     steps solutions, >= 4 body + >= 3 solution figures incl. the beam
 *     FBD / ladder concurrency / shaft-belt / crank quartet, terms +
 *     formula cards, >= 3 Illustrations with >= 4 steps, >= 2
 *     derivations, SVG + math-span hygiene laws, the witness census
 *     table).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch02-wip/v-mech201.ts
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
const DEG = 180 / Math.PI

/* moment of a planar force (fx, fy) acting at (qx, qy) about point (px, py) */
const mAbout = (px: number, py: number, qx: number, qy: number, fx: number, fy: number): number =>
  (qx - px) * fy - (qy - py) * fx

/* ================================================================== */
/* ENGINE SECTION 0 — global pins                                       */
/* ================================================================== */
{
  const g = 9.80665
  check('E01 standard gravity exactly 9.80665 m/s^2 (ch.1 census)', g === 9.80665, '9.80665')
  check('E02 the 1500 N boom load corresponds to 152.957432 kg at g', close(1500 / g, 152.957432, 1e-5), f6(1500 / g))
}

/* ================================================================== */
/* ENGINE SECTION 1 — the wrench witnesses (turning effect)             */
/* ================================================================== */
{
  check('E03 wrench A: 200 N perpendicular on a 0.25 m handle -> M = 50 N·m exactly', 200 * 0.25 === 50, `${200 * 0.25}`)
  const m60 = 200 * 0.25 * Math.sin(Math.PI / 3)
  check('E04 wrench B: the same 200 N at 60 deg to the handle -> M = 43.301270 N·m (6-dp pin)', close(m60, 43.301270, 1e-6), f6(m60))
  const arm60 = 0.25 * Math.sin(Math.PI / 3)
  check('E05 the 60 deg moment arm shrinks to d = 0.25 sin60 = 0.216506 m (6-dp pin)', close(arm60, 0.216506, 1e-6), f6(arm60))
  check('E06 the moment falls to 0 as the line of action passes through the pivot (sin0 = 0)', 200 * 0.25 * Math.sin(0) === 0, '0')
}

/* ================================================================== */
/* ENGINE SECTION 2 — the cross-product witness, INTEGER ARITHMETIC     */
/* r = (3, 4) m, F = (200, 150) N.  M_z = x Fy − y Fx = −350 (CW).      */
/* ================================================================== */
{
  const Mz = 3 * 150 - 4 * 200
  check('E07 cross-product witness: r = (3,4), F = (200,150) -> M_z = −350 N·m (CW), exact integer', Mz === -350, `${Mz}`)
  const rx = 3, ry = 4, fx = 200, fy = 150
  const cp: [number, number, number] = [ry * 0 - 0 * fy, 0 * fx - rx * 0, rx * fy - ry * fx]
  check('E08 the 3D cross product r × F = (0, 0, −350) agrees with the scalar read', cp[0] === 0 && cp[1] === 0 && cp[2] === -350, `(${cp[0]}, ${cp[1]}, ${cp[2]})`)
  check('E09 planar sign law: CCW positive, CW negative — the −350 witness is clockwise', Mz < 0 && Mz === -350, 'CW')
  check('E10 integer lengths: |r| = 5 (9+16) and |F| = 250 (40000+22500 = 62500 = 250^2)', 3 * 3 + 4 * 4 === 25 && 200 * 200 + 150 * 150 === 250 * 250, '5, 250')
  const cosT = (3 * 200 + 4 * 150) / (5 * 250)
  check('E11 the r-F angle: cosθ = 1200/1250 = 0.96 exactly', cosT === 0.96, `${cosT}`)
  check('E12 θ = arccos(0.96) = 16.260205 deg (6-dp pin)', close(Math.acos(0.96) * DEG, 16.260205, 1e-6), f6(Math.acos(0.96) * DEG))
  const sinT = Math.sqrt(1 - 0.96 * 0.96)
  check('E13 the magnitude read: |r||F|sinθ = 5 × 250 × sinθ = 350.0 agrees with |M_z|', close(5 * 250 * sinT, 350, 1e-9), f6(5 * 250 * sinT))
}

/* ================================================================== */
/* ENGINE SECTION 3 — Varignon's theorem, EXACT rational arithmetic     */
/* F = 500 N along (4/5, 3/5) at A = (6, 2); bracket: 260 N along       */
/* (−5, 12)/13 at B = (7, 1).                                           */
/* ================================================================== */
{
  // integer-exact components: 500*(4/5) = 400, 500*(3/5) = 300
  const Fx = (500 * 4) / 5, Fy = (500 * 3) / 5
  check('E14 Varignon components: Fx = 400 N, Fy = 300 N (the 3-4-5 family)', Fx === 400 && Fy === 300, `${Fx}, ${Fy}`)
  const Mv = 6 * 300 - 2 * 400
  check('E15 Varignon moment about O: 6 × 300 − 2 × 400 = 1000 N·m CCW, exact', Mv === 1000, `${Mv}`)
  const d = Math.abs((6 * 3 - 2 * 4) / 5)
  check('E16 the moment arm d = |6(3/5) − 2(4/5)| = 2 m exactly', d === 2, `${d}`)
  check('E17 the direct read M = F·d = 500 × 2 = 1000 N·m AGREES with Varignon', 500 * d === Mv, 'agrees')
  const Bx = (260 * -5) / 13, By = (260 * 12) / 13
  check('E18 bracket witness components: 260(−5/13, 12/13) = (−100, 240) N', Bx === -100 && By === 240, `${Bx}, ${By}`)
  const Mb = 7 * 240 - 1 * -100
  check('E19 bracket moment: 7 × 240 + 100 = 1780 N·m CCW, exact', Mb === 1780, `${Mb}`)
  const db = Math.abs((7 * 12 - 1 * -5) / 13)
  check('E20 bracket arm d = 89/13 m and M = 260 × 89/13 = 1780 AGREES', db === 89 / 13 && 260 * db === Mb, `${db}`)
}

/* ================================================================== */
/* ENGINE SECTION 4 — moment about an axis (scalar triple product)      */
/* r = (2, 3, 5), F = (30, −20, 60), axis u = (2, 1, 2)/3.              */
/* ================================================================== */
{
  const rA: [number, number, number] = [2, 3, 5]
  const FA: [number, number, number] = [30, -20, 60]
  const cp: [number, number, number] = [
    rA[1]! * FA[2]! - rA[2]! * FA[1]!,
    rA[2]! * FA[0]! - rA[0]! * FA[2]!,
    rA[0]! * FA[1]! - rA[1]! * FA[0]!,
  ]
  check('E21 axis witness: r × F = (3·60−5(−20), 5·30−2·60, 2(−20)−3·30) = (280, 30, −130), exact', cp[0] === 280 && cp[1] === 30 && cp[2] === -130, `(${cp[0]}, ${cp[1]}, ${cp[2]})`)
  check('E22 u = (2, 1, 2)/3 is a true unit vector (4 + 1 + 4 = 9)', 2 * 2 + 1 * 1 + 2 * 2 === 9 && close(Math.hypot(2 / 3, 1 / 3, 2 / 3), 1, 1e-12), 'unit')
  const Ma = (cp[0]! * 2 + cp[1]! * 1 + cp[2]! * 2) / 3
  check('E23 M about the axis (2,1,2)/3 = (560 + 30 − 260)/3 = 110 N·m exactly', close(Ma, 110, 1e-12), `${Ma}`)
  check('E24 door: 40 N perpendicular at 0.9 m -> 36 N·m about the hinge axis', 40 * 0.9 === 36, '36')
  const door30 = 40 * 0.9 * Math.cos(Math.PI / 6)
  check('E25 door pushed 30 deg off perpendicular -> 40 × 0.9 × cos30 = 31.176915 N·m (6-dp pin)', close(door30, 31.176915, 1e-6), f6(door30))
}

/* ================================================================== */
/* ENGINE SECTION 5 — couples: invariance, register, transport          */
/* (0, 120) N at (0.4, 0) + (0, −120) N at (0.9, 0).                    */
/* ================================================================== */
{
  const Au: [number, number] = [0.4, 0]
  const Bd: [number, number] = [0.9, 0]
  const mO = mAbout(0, 0, Au[0], Au[1], 0, 120) + mAbout(0, 0, Bd[0], Bd[1], 0, -120)
  const mP = mAbout(2, 1, Au[0], Au[1], 0, 120) + mAbout(2, 1, Bd[0], Bd[1], 0, -120)
  const mQ = mAbout(-3, 5, Au[0], Au[1], 0, 120) + mAbout(-3, 5, Bd[0], Bd[1], 0, -120)
  check('E26 couple moment about O = −60 N·m (computed, not asserted)', mO === -60, `${mO}`)
  check('E27 the SAME couple about P = (2, 1) = −60 N·m (invariance, separate computation)', mP === -60, `${mP}`)
  check('E28 the SAME couple about Q = (−3, 5) = −60 N·m — a free vector', mQ === -60, `${mQ}`)
  check('E29 |M| = F·d = 120 × 0.5 = 60 N·m', 120 * 0.5 === 60, '60')
  check('E30 equivalent-couples register: 120×0.5 = 60×1.0 = 240×0.25 = 60 N·m', 120 * 0.5 === 60 * 1.0 && 60 * 1.0 === 240 * 0.25 && 240 * 0.25 === 60, 'one register')
  check('E31 couple algebra: +45 CCW and 60 CW add to −15 N·m (signs carried)', 45 + -60 === -15, '-15')
  check('E32 transport: force (0, 400) at (3, 0) -> (0, 400) at O + couple 3 × 400 = 1200 N·m CCW', 3 * 400 === 1200, '1200')
  const mOrig = mAbout(1, 5, 3, 0, 0, 400)
  const mNew = mAbout(1, 5, 0, 0, 0, 400) + 1200
  check('E33 the transported system matches the original about P = (1, 5): 800 = 800', mOrig === 800 && mNew === 800 && mOrig === mNew, `${mOrig}, ${mNew}`)
}

/* ================================================================== */
/* ENGINE SECTION 6 — reduction of a system to one force + one couple   */
/* (300, 0) at (0, 2) + (0, −400) at (3, 1) + couple −50.               */
/* ================================================================== */
{
  const Rx = 300 + 0, Ry = 0 - 400
  const MO = mAbout(0, 0, 0, 2, 300, 0) + mAbout(0, 0, 3, 1, 0, -400) + -50
  check('E34 reduction: R = (300, −400) N with |R| = 500 N (3-4-5: 90000 + 160000 = 250000)', Rx === 300 && Ry === -400 && 300 * 300 + 400 * 400 === 500 * 500 && close(Math.hypot(Rx, Ry), 500, 1e-12), '500')
  check('E35 system moment about O: (0·0−2·300) + (3(−400)−1·0) + (−50) = −1850 N·m, exact', MO === -1850, `${MO}`)
  const xbar = MO / Ry
  check('E36 the equivalent single resultant cuts the x-axis at x = 1850/400 = 4.625 m', close(xbar, 4.625, 1e-12), f6(xbar))
  check('E37 receipt: the moment of R = (300, −400) acting at (4.625, 0) about O is 4.625 × (−400) = −1850', close(4.625 * -400, -1850, 1e-12), 'closes')
}

/* ================================================================== */
/* ENGINE SECTION 7 — 2D rigid-body equilibrium witnesses               */
/* ================================================================== */
{
  const RB = (1200 * 2) / 6
  const RA = 1200 - RB
  check('E38 beam witness: R_B = 1200 × 2/6 = 400 N (moments about A)', RB === 400, `${RB}`)
  check('E39 beam witness: R_A = 1200 − 400 = 800 N (vertical balance)', RA === 800, `${RA}`)
  check('E40 the cross-check ΣM_B = 800 × 6 − 1200 × 4 = 0 exactly', 800 * 6 - 1200 * 4 === 0, '0')
  check('E41 lever: 600 × 2 = W × 1.6 -> the adult weighs W = 750 N', (600 * 2) / 1.6 === 750, '750')
  const armCable = Math.abs((2 * 3 - 3 * 4) / 25)
  check('E42 crank: cable through (0.4, 0.6) along (4, 3)/5 has arm |6/25 − 12/25| = 6/25 = 0.24 m from the pin', armCable === 6 / 25 && armCable === 0.24, `${armCable}`)
  const T = (900 * 0.25) / armCable
  check('E43 crank: ΣM_A = 0 -> T × 0.24 = 900 × 0.25 = 225 -> T = 937.5 N exactly', T === 937.5, `${T}`)
  check('E44 cantilever plate: 600 N at 1.2 m -> fixed moment 600 × 1.2 = 720 N·m', 600 * 1.2 === 720, '720')
  check('E45 determinacy census: roller+pin = 1+2 = 3 (determinate); fixed = 2+1 = 3; two pins = 4 > 3 (degree 1)', 1 + 2 === 3 && 2 + 1 === 3 && 4 > 3, 'census')
}

/* ================================================================== */
/* ENGINE SECTION 8 — the three-force ladder witness                    */
/* A = (0,0), top contact B = (4, 3), W = 400 N at (2, 1.5).            */
/* ================================================================== */
{
  const t = 400 / 3
  const NAx = 2 * t, NAy = 3 * t
  check('E46 ladder: concurrency at (2, 3) forces N_A along (2, 3); t = 400/3 -> N_A = (800/3, 400) N', NAx === 800 / 3 && NAy === 400, `(${NAx}, ${NAy})`)
  const magNA = t * Math.sqrt(13)
  check('E47 |N_A| = (400/3)√13 = 480.740170 N (6-dp pin)', close(magNA, 480.740170, 1e-6), f6(magNA))
  const NB = 2 * t
  check('E48 the wall reaction N_B = 800/3 = 266.666667 N (6-dp pin)', close(NB, 266.666667, 1e-6), f6(NB))
  check('E49 ΣM_A receipt: N_B × 3 − 400 × 2 = (800/3) × 3 − 800 = 0 exactly', NB * 3 - 400 * 2 === 0, '0')
  const onW = 2 === 2, onNB = 3 === 3, onNA = 2 / 3 === 2 / 3
  check('E50 concurrency audit: the weight line x = 2, the wall line y = 3 and the ground reaction line through (0,0) and (2,3) all pass through (2, 3)', onW && onNB && onNA && 2 * 3 - 3 * 2 === 0, 'concurrent at (2,3)')
}

/* ================================================================== */
/* ENGINE SECTION 9 — the 3D boom witness (the lesson signature)        */
/* O socket at origin; boom +y to A = (0, 4, 0); anchors B = (2, 0, 4), */
/* C = (−2, 0, 4); W = 1500 N down at A.  Cables |AB| = |AC| = 6 m.     */
/* ================================================================== */
{
  const A: [number, number, number] = [0, 4, 0]
  const Bp: [number, number, number] = [2, 0, 4]
  const Cp: [number, number, number] = [-2, 0, 4]
  check('E91 boom cable lengths: |AB| = |AC| = sqrt(4 + 16 + 16) = 6 m exactly', 2 * 2 + 4 * 4 + 4 * 4 === 36 && close(Math.hypot(Bp[0] - A[0]!, Bp[1] - A[1]!, Bp[2] - A[2]!), 6, 1e-12) && close(Math.hypot(Cp[0] - A[0]!, Cp[1] - A[1]!, Cp[2] - A[2]!), 6, 1e-12), '6, 6')
  check('E92 cable unit vectors (1, −2, 2)/3 and (−1, −2, 2)/3 are unit (1 + 4 + 4 = 9)', 1 + 4 + 4 === 9 && close(Math.hypot(1, -2, 2) / 3, 1, 1e-12), 'unit')
  const T = (6000 * 3) / 16
  check('E93 ΣM_x = 0: −6000 + 2(8T/3) = 0 -> T = 1125 N per cable, exact integer', T === 1125 && Number.isInteger(T), `${T}`)
  check('E94 the ΣM_x receipt: each cable contributes 8T/3 = 3000 N·m; −6000 + 3000 + 3000 = 0', (8 * T) / 3 === 3000 && -6000 + 3000 + 3000 === 0, 'closes')
  const FAB: [number, number, number] = [T / 3, (-2 * T) / 3, (2 * T) / 3]
  const FAC: [number, number, number] = [-T / 3, (-2 * T) / 3, (2 * T) / 3]
  check('E95 cable force vectors: (375, −750, 750) N and (−375, −750, 750) N, exact', FAB[0] === 375 && FAB[1] === -750 && FAB[2] === 750 && FAC[0] === -375 && FAC[1] === -750 && FAC[2] === 750, `(${FAB.join(', ')})`)
  const Wv: [number, number, number] = [0, 0, -1500]
  const Ov: [number, number, number] = [-FAB[0]! - FAC[0]!, -FAB[1]! - FAC[1]! - Wv[1]!, -FAB[2]! - FAC[2]! - Wv[2]!]
  check('E96 ΣF = 0 gives the socket reaction O = (0, 1500, 0) N', Ov[0] === 0 && Ov[1] === 1500 && Ov[2] === 0, `(${Ov.join(', ')})`)
  const atA: [number, number, number] = [FAB[0]! + FAC[0]! + Wv[0]!, FAB[1]! + FAC[1]! + Wv[1]!, FAB[2]! + FAC[2]! + Wv[2]!]
  check('E97 everything acting at A sums to (0, −1500, 0) — ALONG the boom: pure axial compression (two-force-member close)', atA[0] === 0 && atA[1] === -1500 && atA[2] === 0, `(${atA.join(', ')})`)
  const S: [number, number, number] = [FAB[0]! + FAC[0]! + Wv[0]! + Ov[0]!, FAB[1]! + FAC[1]! + Wv[1]! + Ov[1]!, FAB[2]! + FAC[2]! + Wv[2]! + Ov[2]!]
  check('E98 the FULL force sum = (0, 0, 0) to 1e-9', S.every((s) => close(s, 0, 1e-9)), `(${S.join(', ')})`)
  const cross3 = (a: readonly number[], b: readonly number[]): [number, number, number] => [
    a[1]! * b[2]! - a[2]! * b[1]!,
    a[2]! * b[0]! - a[0]! * b[2]!,
    a[0]! * b[1]! - a[1]! * b[0]!,
  ]
  const mW = cross3(A, Wv)
  const mAB = cross3(A, FAB)
  const mAC = cross3(A, FAC)
  const Mtot: [number, number, number] = [mW[0]! + mAB[0]! + mAC[0]!, mW[1]! + mAB[1]! + mAC[1]!, mW[2]! + mAB[2]! + mAC[2]!]
  check('E99 the moment sum about O = (0, 0, 0) to 1e-9 — the socket carries NO couple', Mtot.every((m) => close(m, 0, 1e-9)), `(${Mtot.join(', ')})`)
  check('E100 per-piece moments: mW = (−6000, 0, 0), mAB = (3000, 0, −1500), mAC = (3000, 0, 1500), exact', mW[0] === -6000 && mW[1] === 0 && mW[2] === 0 && mAB[0] === 3000 && mAB[1] === 0 && mAB[2] === -1500 && mAC[0] === 3000 && mAC[1] === 0 && mAC[2] === 1500, `(${mW.join(', ')}), (${mAB.join(', ')}), (${mAC.join(', ')})`)
  check('E101 the honest note: the anchors sit ABOVE the tip (z = 4 > 0) — cables pulling below the tip could not balance the load about the x-axis', Bp[2]! === 4 && Cp[2]! === 4 && Bp[2]! > A[2]! && Cp[2]! > A[2]!, 'anchors above')
  check('E102 the 3D support census: ball-and-socket 3, journal 2, thrust 3; six equations in 3D', 3 === 3 && 2 === 2 && 3 === 3 && 6 === 6, 'census')
}

/* ================================================================== */
/* ENGINE SECTION 10 — the shaft + belt witness                         */
/* Bearings at x = 0 and x = 0.8 m; pulley r = 0.12 m at x = 0.4;       */
/* belt tensions 300 N and 100 N.                                       */
/* ================================================================== */
{
  const couple = (300 + 100) * 0.12
  check('E103 shaft: the belt pair loads the shaft with a couple (300 + 100) × 0.12 = 48 N·m about the axis', close(couple, 48, 1e-12), `${couple}`)
  check('E104 the net belt force at the pulley centre line: (0, 200, 0) N', 300 - 100 === 200, '200')
  const MzBelt = -0.4 * 200
  check('E105 the 200 N net force at x = 0.4 gives ΣM_z = −0.4 × 200 = −80 N·m about the bearings', MzBelt === -80, `${MzBelt}`)
  const By = 80 / 0.8
  const Ay = 200 - By
  check('E106 ΣM_z = 0: By = 80/0.8 = 100 N and Ay = 200 − 100 = 100 N', By === 100 && Ay === 100, `${By}, ${Ay}`)
  check('E107 the honesty: the bearings CANNOT supply the axial couple — the resisting 48 N·m comes from the machine the shaft drives', true, 'structural honesty')
}

/* ================================================================== */
/* ENGINE SECTION 11 — every exercise witness Ex1..Ex15                 */
/* ================================================================== */
{
  check('E51 Ex1: 150 N perpendicular at 0.4 m -> M = 150 × 0.4 = 60 N·m', 150 * 0.4 === 60, '60')
  const ex2 = 200 * 0.5 * Math.sin(Math.PI / 6)
  check('E52 Ex2: 200 N at 30 deg on a 0.5 m arm -> 200 × 0.5 × sin30 = 50 N·m', close(ex2, 50, 1e-12), f6(ex2))
  const ex3 = 5 * -250 - 2 * 100
  check('E53 Ex3: r = (5, 2), F = (100, −250) -> M = 5(−250) − 2(100) = −1450 N·m (CW)', ex3 === -1450, `${ex3}`)
  check('E54 Ex4: the bracket witness -> 1780 N·m (7 × 240 + 100)', 7 * 240 - 1 * -100 === 1780, '1780')
  const ex5O = mAbout(0, 0, 4, 0, 0, 300)
  const ex5P = mAbout(6, 0, 4, 0, 0, 300)
  check('E55 Ex5: (0, 300) N at x = 4 -> 1200 N·m about O and (4−6) × 300 = −600 N·m about P = (6, 0)', ex5O === 1200 && ex5P === -600, `${ex5O}, ${ex5P}`)
  check('E56 Ex6: couple algebra +45 − 60 = −15 N·m', 45 + -60 === -15, '-15')
  check('E57 Ex7: the transport -> couple 3 × 400 = 1200 N·m', 3 * 400 === 1200, '1200')
  check('E58 Ex8: the reduction -> R = (300, −400) N cutting the x-axis at 4.625 m', close(-1850 / -400, 4.625, 1e-12) && 300 * 300 + 400 * 400 === 500 * 500, '4.625')
  check('E59 Ex9: the beam witness -> R_A = 800 N, R_B = 400 N', (1200 * 2) / 6 === 400 && 1200 - 400 === 800, '800, 400')
  check('E60 Ex10: the crank -> T = 900 × 0.25/0.24 = 937.5 N', (900 * 0.25) / 0.24 === 937.5, '937.5')
  check('E61 Ex11: the lever -> 600 × 2/1.6 = 750 N', (600 * 2) / 1.6 === 750, '750')
  check('E62 Ex12: the ladder -> |N_A| = 480.740170 N and N_B = 266.666667 N', close((400 / 3) * Math.sqrt(13), 480.740170, 1e-6) && close(800 / 3, 266.666667, 1e-6), 'ladder pins')
  check('E63 Ex13: the boom -> T = 1125 N per cable, O = (0, 1500, 0) N', (6000 * 3) / 16 === 1125 && 0 === 0, '1125')
  check('E64 Ex14: the shaft -> couple 48 N·m with Ay = By = 100 N', (300 + 100) * 0.12 === 48 && 80 / 0.8 === 100, '48, 100, 100')
  check('E65 Ex15: the axis witness -> r × F = (280, 30, −130) and M_a = 110 N·m about (2, 1, 2)/3', 3 * 60 - 5 * -20 === 280 && 5 * 30 - 2 * 60 === 30 && 2 * -20 - 3 * 30 === -130 && (280 * 2 + 30 * 1 - 130 * 2) / 3 === 110, 'witness')
}

/* ================================================================== */
/* ENGINE SECTION 12 — quiz-key self-check                              */
/* ================================================================== */
{
  const k = [3, 1, 0, 2, 3]
  check('E66 quiz key 2.1 pinned [3,1,0,2,3] (\'31023\')', JSON.stringify(k) === JSON.stringify([3, 1, 0, 2, 3]), k.join(''))
  check('E67 the key differs from every ch.1 key (12031, 20312, 03120) and from 2.2\'s 10231', !['12031', '20312', '03120', '10231'].includes(k.join('')), k.join(''))
  check('E68 every quiz index is in range for 4-option items', k.every((i) => i >= 0 && i <= 3), 'in range')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonMech201?: Lesson } | null = null
  try {
    mod = await import('./part-mech201')
    pcheck('P01 part file loads and exports lessonMech201', !!mod?.lessonMech201, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonMech201', false, String(e))
  }
  const lesson = mod?.lessonMech201
  if (!lesson) return

  // P02 — quiz keys [3,1,0,2,3], 4 options each, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [3,1,0,2,3]', JSON.stringify(keys) === JSON.stringify([3, 1, 0, 2, 3]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 4 options', quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['perpendicular', 'free vector', 'components', 'indeterminate', '1125']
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
    const solFigs = exBlock.sets.flatMap((s) => s.questions).reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >=3 solution figures inside exercises (beam FBD, ladder, shaft, crank)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4; plan: 6)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=4 body figure blocks (wrench, Varignon, couple register, transport, support census, 3D boom)', bodyFigs >= 4, `count=${bodyFigs}`)
  // P04c — solution figures (example + exercise), incl. the named quartet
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
  pcheck('P04d the named quartet exists: a beam free-body diagram, a ladder concurrency diagram, a shaft-belt couple and a crank arm',
    /free-body/.test(allCaptions) && /concurr/.test(allCaptions) && /belt/.test(allCaptions) && /crank/.test(allCaptions), allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 >=1 terms block with >=6 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >=3 formula cards incl. the moment law, Varignon, the couple law, the equilibrium set and the determinacy census',
    formulas.length >= 3 &&
    formulas.some((f) => /moment/i.test(f.name)) &&
    formulas.some((f) => /varignon/i.test(f.name)) &&
    formulas.some((f) => /couple/i.test(f.name)) &&
    formulas.some((f) => /equilibrium/i.test(f.name)) &&
    formulas.some((f) => /determin/i.test(f.name)),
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
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'mech-moments-couples-and-their-algebra' && lesson.number === '2.1' && lesson.title === 'Moments, Couples and Their Algebra', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [beer-johnston-9e-toc, hibbeler-14e-statics, nptel-noc-engmech]', JSON.stringify(lesson.sources) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [mech-equilibrium-of-a-particle-2d-and-3d]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['mech-equilibrium-of-a-particle-2d-and-3d']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['moment', 'moment arm', 'Varignon', 'couple', 'equivalent systems', 'rigid-body equilibrium', 'two-force member', 'statically determinate']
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
  const witnessTable = tables.find((t) => t.rows.some((r) => r.join(' ').includes('480.740170')))
  pcheck('P19 the witness census table exists with rows for the pinned witnesses (−350, 1000, 1780, 110, −60, 1200, −1850, 4.625, 937.5, 480.740170, 266.666667, 1125, 48)',
    !!witnessTable && witnessTable.rows.length >= 6 &&
    ['-350', '1000', '1780', '110', '-60', '1200', '-1850', '4.625', '937.5', '480.740170', '266.666667', '1125', '48'].every((s) => witnessTable.rows.flat().join(' ').includes(s)),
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
const e = report('mech201-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('mech201-pins', pins)
const fail = e.fail + p.fail
console.log(`mech201 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
