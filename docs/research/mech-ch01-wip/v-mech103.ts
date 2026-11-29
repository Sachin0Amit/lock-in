/**
 * v-mech103.ts — verify-first ENGINE + PIN harness for MECH lesson 1.3
 * "Equilibrium of a Particle: 2D and 3D" (ENG RUN 1, agent mech103).
 *
 * DISCIPLINE: the engine wins over the spec. Every tension, component,
 * magnitude, identity and witness the prose prints is recomputed here FIRST;
 * where engine and prose disagree, the prose is fixed to the engine's value
 * and the catch is flagged in the report.
 *
 * ONE MASTER-PLAN CATCH, APPLIED (engine E-block 4): the plan's prose line
 * for the integer 3D witness prints "p = 102.051282, q = 306.153846,
 * r = 2275/6 = 375.416667". The authoritative pin_check_mech101.py prints
 * p=102.083333, q=306.250000, r=2275/6 = 379.166667 — the plan's decimals
 * are transcription slips. The engine below re-derives the exact rationals
 * (p = 1225/12, q = 1225/4, r = 2275/6) with BigInt arithmetic and the
 * lesson prints the ENGINE values. (Also: 100*sqrt(6) = 244.948974, not
 * 244.948975 — honest 6-dp rounding.)
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the exact 2D witness solved and
 *     verified with pure integer arithmetic (TA = (-288, 384) -> 480 N,
 *     TB = (288, 216) -> 360 N, both sums exactly zero, Cramer integer
 *     solve, the hidden perpendicularity (cable directions dot to zero),
 *     the right-angled force triangle 480^2 + 360^2 = 600^2); the radical
 *     3D witness (a = 100*sqrt(5) = 223.606798, c = 100*sqrt(6) =
 *     244.948974; EXACT integer components (100,0,200)/(0,100,200)/
 *     (-100,-100,200); numeric equilibrium to 1e-9); the integer 3D
 *     witness solved EXACTLY with BigInt rationals (p = 1225/12,
 *     q = 1225/4, r = 2275/6, all positive, equilibrium to 1e-9); the
 *     direction-cosine identity for every witness direction; the pulley
 *     and two-force structural witnesses; Lami's-theorem ratios for the
 *     capstone exercise; every exercise witness.
 *   PIN SECTION (P01...) — imports ./part-mech103 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     6000, quiz key [0,3,1,2,0], 15 exercises L1..L6 with full steps
 *     solutions, >= 4 body figures + >= 3 solution figures incl. the
 *     FBD / force-triangle / 3D-cage trio, terms + formula cards, >= 3
 *     Illustrations with >= 4 steps, >= 2 derivations, SVG + math-span
 *     hygiene laws, the witness census table).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch01-wip/v-mech103.ts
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

/* ================================================================== */
/* ENGINE SECTION 0 — global pins (gravity, weight)                    */
/* ================================================================== */
{
  const g = 9.80665
  check('E01 standard gravity exactly 9.80665 m/s^2', g === 9.80665, '9.80665')
  check('E02 weight of 80 kg = 784.532 N (the pulley exercise)', close(80 * g, 784.532, 1e-9), f6(80 * g))
  check('E03 a 600 N load corresponds to 61.182973 kg', close(600 / g, 61.182973, 1e-5), f6(600 / g))
  check('E04 weight of 75 kg = 735.49875 N', close(75 * g, 735.49875, 1e-9), f6(75 * g))
}

/* ================================================================== */
/* ENGINE SECTION 1 — the exact 2D witness, INTEGER ARITHMETIC ONLY     */
/* W = 600 N down; cable A direction (-3, 4), cable B direction (4, 3). */
/* Multipliers of the raw direction vectors: s, t solve                 */
/*   -3s + 4t = 0   (sum Fx)                                            */
/*    4s + 3t = 600 (sum Fy, clearing the /5 unit factors)              */
/* ================================================================== */
{
  // Cramer solve in exact integers
  const det = -3 * 3 - 4 * 4 // -25
  const s = (0 * 3 - 4 * 600) / det // = 96 exactly
  const t = (-3 * 600 - 0 * 4) / det // = 72 exactly
  check('E05 integer Cramer solve: s = 96, t = 72 exactly', s === 96 && t === 72 && Number.isInteger(s) && Number.isInteger(t), `s=${s}, t=${t}, det=${det}`)
  check('E06 the integer system is satisfied: -3*96 + 4*72 = 0 and 4*96 + 3*72 = 600',
    -3 * s + 4 * t === 0 && 4 * s + 3 * t === 600, `${-3 * s + 4 * t}, ${4 * s + 3 * t}`)

  const TA: [number, number] = [s * -3, s * 4] // (-288, 384)
  const TB: [number, number] = [t * 4, t * 3] // (288, 216)
  check('E07 TA = 96*(-3, 4) = (-288, 384) exactly', TA[0] === -288 && TA[1] === 384, `(${TA[0]}, ${TA[1]})`)
  check('E08 TB = 72*(4, 3) = (288, 216) exactly', TB[0] === 288 && TB[1] === 216, `(${TB[0]}, ${TB[1]})`)
  check('E09 sum Fx = -288 + 288 = 0 EXACTLY', TA[0] + TB[0] === 0, `${TA[0] + TB[0]}`)
  check('E10 sum Fy = 384 + 216 - 600 = 0 EXACTLY', TA[1] + TB[1] - 600 === 0, `${TA[1] + TB[1] - 600}`)

  // magnitudes: |(-3,4)| = |(4,3)| = 5, so |TA| = 5s, |TB| = 5t — integer Pythagoras
  check('E11 |TA| = 5*96 = 480 N exactly (288^2 + 384^2 = 230400 = 480^2)',
    5 * s === 480 && 288 * 288 + 384 * 384 === 480 * 480, `5s=${5 * s}`)
  check('E12 |TB| = 5*72 = 360 N exactly (288^2 + 216^2 = 129600 = 360^2)',
    5 * t === 360 && 288 * 288 + 216 * 216 === 360 * 360, `5t=${5 * t}`)
  check('E13 float agreement: hypot(288, 384) = 480 and hypot(288, 216) = 360 to 1e-12',
    close(Math.hypot(TA[0], TA[1]), 480, 1e-12) && close(Math.hypot(TB[0], TB[1]), 360, 1e-12), '')

  // unit-vector rebuild: 480*(-3/5, 4/5) = TA exactly, 360*(4/5, 3/5) = TB exactly
  check('E14 unit-vector rebuild: 480*(-3/5, 4/5) = (-288, 384) and 360*(4/5, 3/5) = (288, 216) exactly',
    480 * -3 === -288 * 5 && 480 * 4 === 384 * 5 && 360 * 4 === 288 * 5 && 360 * 3 === 216 * 5, 'cross-multiplied integers equal')

  // the hidden structure: the cables are PERPENDICULAR
  const dotDir = -3 * 4 + 4 * 3 // (-3,4) . (4,3)
  const dotForce = TA[0] * TB[0] + TA[1] * TB[1]
  check('E15 the cable directions are PERPENDICULAR: (-3,4) . (4,3) = -12 + 12 = 0 and TA . TB = 0 exactly',
    dotDir === 0 && dotForce === 0, `dot=${dotDir}, ${dotForce}`)

  // the force triangle is right-angled with W as hypotenuse: 480^2 + 360^2 = 600^2
  check('E16 the force triangle: 480^2 + 360^2 = 230400 + 129600 = 360000 = 600^2 (3-4-5 scaled by 120)',
    480 * 480 + 360 * 360 === 600 * 600, `sum=${480 * 480 + 360 * 360}`)
  check('E17 force-triangle closure: TA + TB + W = (0, 0) EXACTLY',
    TA[0] + TB[0] + 0 === 0 && TA[1] + TB[1] - 600 === 0, 'head-to-tail closed')

  // triangle inequality + the 3-4-5 angle from Lesson 1.2
  check('E18 triangle inequality: 480 + 360 > 600 (the triangle is non-degenerate)', 480 + 360 > 600, `${480 + 360}`)
  check('E19 cable B makes the 3-4-5 angle atan2(3, 4) = 36.869898 deg with the horizontal (Lesson 1.2 continuity)',
    close(Math.atan2(3, 4) * DEG, 36.869898, 1e-5), f6(Math.atan2(3, 4) * DEG))
  check('E20 angles between forces: TA-TB = 90 deg, TB-W = 126.869898 deg, TA-W = 143.130102 deg',
    close(Math.acos(0) * DEG, 90, 1e-9) &&
    close(Math.acos(-3 / 5) * DEG, 126.869898, 1e-5) && close(Math.acos(-4 / 5) * DEG, 143.130102, 1e-5),
    f6(Math.acos(-3 / 5) * DEG) + ', ' + f6(Math.acos(-4 / 5) * DEG))
}

/* ================================================================== */
/* ENGINE SECTION 2 — the radical 3D witness                            */
/* W = 600 N down -z; T1 = a(1,0,2)/sqrt5, T2 = a(0,1,2)/sqrt5,         */
/* T3 = c(-1,-1,2)/sqrt6. Symmetry in x/y forces a/√5 = c/√6 = k;       */
/* z: 4k + 2k = 600 -> k = 100 -> a = 100√5, c = 100√6.                 */
/* The components are EXACT INTEGERS: T1 = (100, 0, 200) etc.           */
/* ================================================================== */
{
  const a = 100 * Math.sqrt(5)
  const c = 100 * Math.sqrt(6)
  check('E21 a = 100*sqrt(5) = 223.606798 N (6-dp pin)', close(a, 223.606798, 1e-6), f6(a))
  check('E22 c = 100*sqrt(6) = 244.948974 N (6-dp pin — the honest rounding)', close(c, 244.948974, 1e-6), f6(c))
  check('E23 T1 = T2 in magnitude (the symmetric-axes insight)', close(a, c * Math.sqrt(5 / 6), 1e-9) || close(a / Math.sqrt(5), c / Math.sqrt(6), 1e-9), 'a/sqrt5 = c/sqrt6 = 100')

  // numeric equilibrium to 1e-9
  const Sx = a / Math.sqrt(5) - c / Math.sqrt(6)
  const Sy = a / Math.sqrt(5) - c / Math.sqrt(6)
  const Sz = 2 * a / Math.sqrt(5) + 2 * a / Math.sqrt(5) + 2 * c / Math.sqrt(6) - 600
  check('E24 numeric equilibrium: Sx, Sy = 0 and Sz-deficit = 0 to 1e-9', close(Sx, 0, 1e-9) && close(Sy, 0, 1e-9) && close(Sz, 0, 1e-9), `Sx=${Sx}, Sz=${600 + Sz}`)

  // EXACT integer components: a/sqrt5 = 100, c/sqrt6 = 100 (verified to 1e-9 then rounded)
  const k1 = a / Math.sqrt(5), k3 = c / Math.sqrt(6)
  check('E25 the radical hides in the magnitudes only: a/sqrt5 = 100 and c/sqrt6 = 100 exactly',
    close(k1, 100, 1e-9) && close(k3, 100, 1e-9), `k1=${f6(k1)}, k3=${f6(k3)}`)
  const T1 = [100, 0, 200], T2 = [0, 100, 200], T3 = [-100, -100, 200]
  check('E26 integer components: T1 = (100, 0, 200), T2 = (0, 100, 200), T3 = (-100, -100, 200)',
    T1[0] + T2[0] + T3[0] === 0 && T1[1] + T2[1] + T3[1] === 0 && T1[2] + T2[2] + T3[2] === 600,
    `sum = (${T1[0] + T2[0] + T3[0]}, ${T1[1] + T2[1] + T3[1]}, ${T1[2] + T2[2] + T3[2]})`)
  check('E27 |T1| = hypot(100, 0, 200) = sqrt(50000) = 100*sqrt(5) and |T3| = hypot(100, 100, 200) = sqrt(60000) = 100*sqrt(6)',
    close(Math.hypot(100, 0, 200), a, 1e-9) && close(Math.hypot(100, 100, 200), c, 1e-9), f6(Math.hypot(100, 0, 200)) + ', ' + f6(Math.hypot(100, 100, 200)))
  check('E28 z-share: each cable lifts exactly 200 N of the 600 N load', T1[2] === 200 && T2[2] === 200 && T3[2] === 200, '200 + 200 + 200 = 600')
}

/* ================================================================== */
/* ENGINE SECTION 3 — the integer 3D witness, EXACT BigInt RATIONALS    */
/* T1 = p(2,3,6)/7, T2 = q(2,-3,6)/7, T3 = r(-4,3,12)/13, W = 700 N.    */
/* Clearing denominators (x91): 26p+26q-28r = 0; 39p-39q+21r = 0;       */
/* 78p+78q+84r = 63700. Cramer with BigInt — NO floats in the solve.    */
/* ================================================================== */
{
  const bg = (n: number | bigint): bigint => BigInt(n)
  const gcd = (x: bigint, y: bigint): bigint => { let a = x < 0n ? -x : x, b = y < 0n ? -y : y; while (b) { const t = a % b; a = b; b = t } return a }
  type Rat = { n: bigint; d: bigint }
  const rat = (n: bigint, d: bigint): Rat => { if (d < 0n) { n = -n; d = -d } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g } }
  const det3 = (m: bigint[][]): bigint =>
    m[0][0]! * (m[1][1]! * m[2][2]! - m[1][2]! * m[2][1]!) -
    m[0][1]! * (m[1][0]! * m[2][2]! - m[1][2]! * m[2][0]!) +
    m[0][2]! * (m[1][0]! * m[2][1]! - m[1][1]! * m[2][0]!)
  // rows: [26, 26, -28], [39, -39, 21], [78, 78, 84]; rhs = [0, 0, 63700]
  const M: bigint[][] = [[26n, 26n, -28n], [39n, -39n, 21n], [78n, 78n, 84n]]
  const R = [0n, 0n, 63700n]
  const D = det3(M)
  const swap = (m: bigint[][], col: number): bigint[][] => m.map((row, i) => row.map((v, j) => (j === col ? R[i]! : v)))
  const pR = rat(det3(swap(M, 0)), D)
  const qR = rat(det3(swap(M, 1)), D)
  const rR = rat(det3(swap(M, 2)), D)
  check('E29 exact Cramer: p = 1225/12, q = 1225/4, r = 2275/6 (BigInt, no floats)',
    pR.n === 1225n && pR.d === 12n && qR.n === 1225n && qR.d === 4n && rR.n === 2275n && rR.d === 6n,
    `p=${pR.n}/${pR.d}, q=${qR.n}/${qR.d}, r=${rR.n}/${rR.d}, det=${D}`)
  const p = Number(pR.n) / Number(pR.d)
  const q = Number(qR.n) / Number(qR.d)
  const r = Number(rR.n) / Number(rR.d)
  check('E30 the master-plan catch: engine decimals are p = 102.083333, q = 306.250000, r = 379.166667',
    close(p, 102.083333, 1e-6) && close(q, 306.25, 1e-9) && close(r, 379.166667, 1e-6), `${f6(p)}, ${f6(q)}, ${f6(r)}`)
  check('E31 all tensions positive', p > 0 && q > 0 && r > 0, 'yes')
  check('E32 the symmetric relation q = 3p holds exactly', qR.n * pR.d === 3n * pR.n * qR.d, 'q = 3p')
  check('E33 r is the exact fraction 2275/6 = 379.166667 N (6-dp pin)', rR.n === 2275n && rR.d === 6n && close(r, 379.166667, 1e-6), f6(r))

  // numeric equilibrium to 1e-9
  const Sx2 = (2 * p + 2 * q) / 7 - (4 * r) / 13
  const Sy2 = (3 * p - 3 * q) / 7 + (3 * r) / 13
  const Sz2 = (6 * p + 6 * q) / 7 + (12 * r) / 13 - 700
  check('E34 numeric equilibrium: Sx, Sy = 0 and Sz-deficit = 0 to 1e-9',
    close(Sx2, 0, 1e-9) && close(Sy2, 0, 1e-9) && close(Sz2, 0, 1e-9), `Sx=${Sx2}, Sy=${Sy2}, Sz=${700 + Sz2}`)

  // z-share bookkeeping: T1 + T2 carry 350 N of z, T3 carries 350 N
  const z12 = (6 * p + 6 * q) / 7, z3 = (12 * r) / 13
  check('E35 the z-share: T1 + T2 lift 350 N and T3 lifts 350 N of the 700 N load (exact halves)',
    close(z12, 350, 1e-9) && close(z3, 350, 1e-9) && close(z12 + z3, 700, 1e-9), `${f6(z12)} + ${f6(z3)}`)
  // magnitudes: |T1| = p because (2,3,6)/7 is a unit vector; same for q, r
  check('E36 |T1| = p, |T2| = q, |T3| = r (the direction triples are unit vectors)',
    close(Math.hypot(2 * p / 7, 3 * p / 7, 6 * p / 7), p, 1e-9) &&
    close(Math.hypot(2 * q / 7, -3 * q / 7, 6 * q / 7), q, 1e-9) &&
    close(Math.hypot(4 * r / 13, 3 * r / 13, 12 * r / 13), r, 1e-9), 'unit-direction magnitudes')
}

/* ================================================================== */
/* ENGINE SECTION 4 — direction-cosine identity for EVERY witness       */
/* direction, plus the pulley + two-force structural witnesses          */
/* ================================================================== */
{
  const vecs: Array<[number, number, number?]> = [[-3, 4], [4, 3], [1, 0, 2], [0, 1, 2], [-1, -1, 2], [2, 3, 6], [2, -3, 6], [-4, 3, 12]]
  for (const v of vecs) {
    const m = Math.hypot(...(v as number[]))
    const s = v.reduce<number>((acc, x) => acc + ((x ?? 0) / m) ** 2, 0)
    check(`E37 cos^2 identity holds for (${v.join(', ')}) (|v| = ${m.toFixed(4)})`, close(s, 1, 1e-12), f6(s))
  }
  check('E38 (2,3,6)/7: cosines are 2/7, 3/7, 6/7 and 4/49 + 9/49 + 36/49 = 49/49 = 1 exactly',
    close(4 / 49 + 9 / 49 + 36 / 49, 1, 1e-15), '1')
  check('E39 (-4,3,12)/13: 16/169 + 9/169 + 144/169 = 169/169 = 1 exactly', close(16 / 169 + 9 / 169 + 144 / 169, 1, 1e-15), '1')

  // pulley: ideal pulley changes direction, not tension — witness: 80 kg (784.532 N) held by 784.532 N pull
  const g = 9.80665
  const W80 = 80 * g
  check('E40 pulley witness: an 80 kg load hangs in equilibrium; the pull on the free side is the same 784.532 N (uniform tension)',
    close(W80, 784.532, 1e-9), f6(W80))
  // two-force particle: a body under exactly two forces carries them equal/opposite/collinear — witness: any (F, -F)
  check('E41 two-force witness: F + (-F) = 0 for every F; the pair is equal, opposite, collinear (structural)',
    [1, 250, 784.532].every((F) => close(F + -F, 0, 1e-15)), 'structural')
}

/* ================================================================== */
/* ENGINE SECTION 5 — every exercise witness                            */
/* ================================================================== */
{
  // Ex1: 300 N east + 400 N north -> balance (-300, -400), |.| = 500 (3-4-5)
  check('E42 Ex1: balance of (300, 0) + (0, 400) is (-300, -400), magnitude 500 N',
    300 + 0 - 300 === 0 && 0 + 400 - 400 === 0 && 300 * 300 + 400 * 400 === 500 * 500, '3-4-5')

  // Ex4: W = 500 N, symmetric cables (-4,3)/5 and (4,3)/5: 6T/5 = 500 -> T = 1250/3 = 416.666667
  const T4 = 1250 / 3
  check('E43 Ex4: symmetric cables at (-4,3) and (4,3), W = 500: T = 1250/3 = 416.666667 N each; y-parts 250 + 250 = 500',
    close(T4, 416.666667, 1e-6) && close(2 * (3 * T4) / 5, 500, 1e-9) && close((4 * T4) / 5 - (4 * T4) / 5, 0, 1e-15), f6(T4))

  // Ex5: perpendicular 300/400 pair -> balancing force 500; triangle right
  check('E44 Ex5: 300^2 + 400^2 = 250000 = 500^2 — the balancing force is 500 N', 300 * 300 + 400 * 400 === 500 * 500, 'yes')

  // Ex6: 80 kg over an ideal pulley: pull = 784.532 N
  check('E45 Ex6: pull = 80 * 9.80665 = 784.532 N (uniform tension)', close(80 * 9.80665, 784.532, 1e-9), f6(80 * 9.80665))

  // Ex7: same geometry as the witness, W = 800: A = 640, B = 480; components integer
  check('E46 Ex7: W = 800 on (-3,4)/(4,3) cables: TA = 640*(-3/5, 4/5) = (-384, 512), TB = 480*(4/5, 3/5) = (384, 288); sums 0 and 800; 640^2 + 480^2 = 800^2',
    -384 + 384 === 0 && 512 + 288 === 800 && 640 * 640 + 480 * 480 === 800 * 800, 'integer exact')

  // Ex8: two cables at 60 deg to the horizontal, W = 200: T = 100/sin60 = 115.470054
  const T8 = 100 / Math.sin(Math.PI / 3)
  check('E47 Ex8: T = 100/sin(60 deg) = 115.470054 N; horizontal squeeze 57.735027 N',
    close(T8, 115.470054, 1e-6) && close(T8 * Math.cos(Math.PI / 3), 57.735027, 1e-6) && close(2 * T8 * Math.sin(Math.PI / 3), 200, 1e-9), f6(T8))

  // Ex9: crate on a frictionless 30 deg incline, rope parallel, W = 400: T = 200, N = 200*sqrt(3) = 346.410162
  check('E48 Ex9: T = 400 sin30 = 200 N; N = 400 cos30 = 200*sqrt(3) = 346.410162 N; N^2 + T^2 = 400^2',
    close(400 * Math.sin(Math.PI / 6), 200, 1e-9) && close(400 * Math.cos(Math.PI / 6), 346.410162, 1e-6) &&
    close((200 * Math.sqrt(3)) ** 2 + 200 ** 2, 160000, 1e-6), f6(400 * Math.cos(Math.PI / 6)))

  // Ex10: perpendicular cables (-4,3)/(3,4), W = 1000: A = 600, B = 800; components integer
  check('E49 Ex10: TA = 600*(-4/5, 3/5) = (-480, 360), TB = 800*(3/5, 4/5) = (480, 640); sums 0 and 1000; directions perpendicular (-4)(3) + (3)(4) = 0; 600^2 + 800^2 = 1000^2',
    -480 + 480 === 0 && 360 + 640 === 1000 && -4 * 3 + 3 * 4 === 0 && 600 * 600 + 800 * 800 === 1000 * 1000, 'integer exact')

  // Ex11: two 3D cables (2,3,6)/7 and (-2,-3,6)/7, W = 480: T = 280 each, components (80, 120, 240) / (-80, -120, 240)
  check('E50 Ex11: T1 = T2 = 280 N; components (80, 120, 240) + (-80, -120, 240) = (0, 0, 480) exactly',
    80 + -80 === 0 && 120 + -120 === 0 && 240 + 240 === 480 && 280 * 7 === 1960 && 2 * 280 / 7 === 80, 'integer exact')

  // Ex12: F = 210 N along (2,3,6)/7 = (60, 90, 180); G = (-60, -90, -60); balance (0, 0, -120), mag 120
  check('E51 Ex12: 210*(2,3,6)/7 = (60, 90, 180); F + G = (0, 0, 120); balance = (0, 0, -120), magnitude 120 N',
    210 / 7 * 2 === 60 && 210 / 7 * 3 === 90 && 210 / 7 * 6 === 180 && 60 - 60 === 0 && 90 - 90 === 0 && 180 - 60 === 120, 'integer exact')

  // Ex13: radical variant W = 900: k = 150 -> a = 150*sqrt(5) = 335.410197, c = 150*sqrt(6) = 367.423461; components (150,0,300) etc.
  const a13 = 150 * Math.sqrt(5), c13 = 150 * Math.sqrt(6)
  check('E52 Ex13: a = 150*sqrt(5) = 335.410197, c = 150*sqrt(6) = 367.423461; components (150, 0, 300) + (0, 150, 300) + (-150, -150, 300) = (0, 0, 900)',
    close(a13, 335.410197, 1e-6) && close(c13, 367.423461, 1e-6) && 150 - 150 === 0 && 0 + 150 - 150 === 0 && 300 * 3 === 900, f6(a13) + ', ' + f6(c13))

  // Ex14: W = 840, cables (2,3,6)/7 & (-2,3,6)/7 & horizontal tie (0,-1,0): p = 490, r = 420
  check('E53 Ex14: T1 = 490*(2,3,6)/7 = (140, 210, 420), T2 = (-140, 210, 420), T3 = (0, -420, 0); sums (0, 0, 840)',
    140 - 140 === 0 && 210 + 210 - 420 === 0 && 420 + 420 === 840 && 490 / 7 * 2 === 140 && 420 === 6 * 490 / 7 + 0, 'integer exact')

  // Ex15: Lami ratios on the 2D witness: sines 4/5, 3/5, 1 (exact from integer crosses); ratios all 600
  const sinTBW = Math.abs(4 * -1 - 3 * 0) / (5 * 1) // 4/5
  const sinTAW = Math.abs(-3 * -1 - 4 * 0) / (5 * 1) // 3/5
  const sinTATB = Math.abs(-3 * 3 - 4 * 4) / (5 * 5) // 1
  check('E54 Ex15: exact sines 4/5, 3/5, 1 and Lami ratios 480/(4/5) = 360/(3/5) = 600/1 = 600',
    sinTBW === 0.8 && sinTAW === 0.6 && sinTATB === 1 && close(480 / sinTBW, 600, 1e-9) && close(360 / sinTAW, 600, 1e-9) && close(600 / sinTATB, 600, 1e-12),
    `${f6(480 / sinTBW)}, ${f6(360 / sinTAW)}, ${f6(600 / sinTATB)}`)
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonMech103?: Lesson } | null = null
  try {
    mod = await import('./part-mech103')
    pcheck('P01 part file loads and exports lessonMech103', !!mod?.lessonMech103, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonMech103', false, String(e))
  }
  const lesson = mod?.lessonMech103
  if (!lesson) return

  // P02 — quiz keys [0,3,1,2,0], 4 options each, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [0,3,1,2,0]', JSON.stringify(keys) === JSON.stringify([0, 3, 1, 2, 0]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 4 options', quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['collinear', 'unchanged', '480 N', 'equals 1', 'round once']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]!), `correct=${JSON.stringify(correct)}`)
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
    pcheck('P04b >=2 solution figures inside exercises', solFigs >= 2, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=4 body figure blocks (FBD, force triangle, pulley, 3D cage, closed polygon)', bodyFigs >= 4, `count=${bodyFigs}`)
  // P04c — solution figures (example + exercise), incl. the named trio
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
  pcheck('P04d the named trio exists: a free-body diagram, a force triangle and a 3D cage figure',
    /free-body/.test(allCaptions) && /force triangle/.test(allCaptions) && /cage/.test(allCaptions), allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 >=1 terms block with >=6 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >=3 formula cards including the equilibrium equations, the two-force fact and the cosine identity',
    formulas.length >= 3 &&
    formulas.some((f) => /equilibrium/i.test(f.name)) &&
    formulas.some((f) => /two-force/i.test(f.name)) &&
    formulas.some((f) => /cos/i.test(f.name)),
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
  pcheck('P09a >=7 SVGs collected (4 body + 3 solution)', svgs.length >= 7, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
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
  pcheck('P11 id/number/title exact', lesson.id === 'mech-equilibrium-of-a-particle-2d-and-3d' && lesson.number === '1.3' && lesson.title === 'Equilibrium of a Particle: 2D and 3D', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [beer-johnston-9e-toc, hibbeler-14e-statics, nptel-noc-engmech]', JSON.stringify(lesson.sources) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [mech-force-vectors-and-their-resultants]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['mech-force-vectors-and-their-resultants']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['equilibrium', 'free-body diagram', 'two-force member', 'force triangle', 'concurrent forces', 'spatial equilibrium', 'pulley', 'tension']
  const conceptsOk = pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc.split(' ')[0]!)))
  pcheck('P14 concepts 5-8 covering the pinned eight + objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && conceptsOk && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the witness census table carries the pinned magnitudes
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const witnessTable = tables.find((t) => t.rows.some((r) => r.join(' ').includes('223.606798')))
  pcheck('P19 the witness census table exists with rows for all three witnesses (480/360, 223.606798, 379.166667)',
    !!witnessTable && witnessTable.rows.length >= 3 &&
    ['480', '360', '223.606798', '244.948974', '102.083333', '306.25', '379.166667'].every((s) => witnessTable.rows.flat().join(' ').includes(s)),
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
const e = report('mech103-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('mech103-pins', pins)
const fail = e.fail + p.fail
console.log(`mech103 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
