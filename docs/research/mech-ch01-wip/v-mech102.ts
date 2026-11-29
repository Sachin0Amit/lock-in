/**
 * v-mech102.ts — verify-first ENGINE + PIN harness for MECH lesson 1.2
 * "Force Vectors and Their Resultants" (ENG RUN 1 whole-chapter swarm,
 * agent mech102, task 1-b; written on the run-126 geo203 pattern).
 *
 * DISCIPLINE: the engine wins over the spec. Every resultant, component
 * pair, honest angle, direction-cosine, dot/cross identity and Pythagorean
 * witness the prose prints is recomputed here by brute force FIRST; where
 * engine and prose (or the master-plan register) disagree, the prose is
 * fixed to the engine's value and the catch is flagged in the report.
 *
 * ONE REGISTER CATCH, APPLIED (engine check E17): the master plan prints
 * the component-sum resultant as |R| = sqrt(381600) = 20*sqrt(954) =
 * 617.737835 N. The true 6-decimal value is 617.737808 N (the register's
 * last two digits drifted). Every downstream number (theta = 60.945396
 * deg) is unaffected. The lesson prints 617.737808 N.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the law-of-cosines resultant
 *     (R^2 = 7600, R = 87.177979, alpha = 36.586776, law-of-sines agreement,
 *     the 120-degree twin); the Pythagorean family census (all six triples)
 *     and the 3-4-5 / 5-12-13 component families with the honest angles
 *     36.869898 / 67.380135; the component-sum resultant (400,300) +
 *     (-100,240) -> (300,540), |R| = 617.737808, theta = 60.945396, plus the
 *     exact law-of-cosines cross-check (cos between = 16/65); the (2,6,9)
 *     direction-cosine census (identity exact, angles 79.524318 / 56.944269
 *     / 35.096801); the dot census (62, 62/63, 10.222179, a.a = 49, the
 *     perpendicular witness); the cross census (a x b = (0,-10,5),
 *     5*sqrt(5) = 11.180340, the two-identity agreement, anticommutativity,
 *     a x a = 0, the parallel witness, the unit normal, the area reading);
 *     the Illustration/Exercise witnesses (sled projection 672/196, the
 *     700 N collinear family sum, the 550 N force along (2,6,9), the 780 N
 *     three-cable resultant, the lambda = 5 perpendicularity puzzle); quiz
 *     key self-check.
 *   PIN SECTION (P01...) — imports ./part-mech102 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     6000, quiz key [2,0,3,1,2], 15 exercises L1..L6 with full steps
 *     solutions, >= 4 body figures + >= 3 solution figures incl. the
 *     component-diagram / 3D-cage / right-hand trio, terms + formula cards,
 *     >= 3 Illustrations with >= 4 steps, >= 2 derivations, the Pythagorean
 *     + component-census + direction-cosine tables, SVG + math-span
 *     hygiene laws).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch01-wip/v-mech102.ts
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
const f4 = (x: number): string => x.toFixed(4)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
const deg = (x: number): number => (x * 180) / Math.PI
const rad = (x: number): number => (x * Math.PI) / 180
const dot3 = (u: number[], v: number[]): number => u[0] * v[0] + u[1] * v[1] + u[2] * v[2]
const cross3 = (u: number[], v: number[]): number[] => [
  u[1] * v[2] - u[2] * v[1],
  u[2] * v[0] - u[0] * v[2],
  u[0] * v[1] - u[1] * v[0],
]

/* ================================================================== */
/* ENGINE SECTION 1 — the parallelogram law / law-of-cosines resultant */
/* P = 40 N, Q = 60 N, 60 deg between them: the pinned witness pair     */
/* ================================================================== */
{
  const P = 40, Q = 60
  const th = rad(60)
  const R2 = P * P + Q * Q + 2 * P * Q * Math.cos(th)
  check('E01 R\u00b2 = P\u00b2 + Q\u00b2 + 2PQcos60\u00b0 = 1600 + 3600 + 2400 = 7600', close(R2, 7600, 1e-6), f4(R2))
  const R = Math.sqrt(R2)
  check('E02 R = \u221a7600 = 20\u221a19 = 87.177979 N', close(R, Math.sqrt(7600)) && close(R, 20 * Math.sqrt(19)) && close(R, 87.177979, 1e-5), f4(R))
  const alpha = deg(Math.asin((Q * Math.sin(th)) / R))
  check('E03 the direction of R from P: alpha = asin(Q\u00b7sin60\u00b0/R) = 36.586776\u00b0', close(alpha, 36.586776, 1e-5), f4(alpha))
  check('E04 law-of-sines agreement: sin(alpha)/Q = sin(60\u00b0)/R (exact to float)',
    close(Math.sin(rad(alpha)) / Q, Math.sin(th) / R, 1e-12), '')
  const beta = 60 - alpha
  check('E05 the angle of R from Q is theta \u2212 alpha = 23.413224\u00b0 and the force triangle closes: alpha + (180\u00b0 \u2212 60\u00b0) + (theta \u2212 alpha) = 180\u00b0',
    close(beta, 23.413224, 1e-5) && close(alpha + 120 + beta, 180, 1e-9), f4(beta))
  // sanity sweep: the resultant lives between |Q − P| and P + Q
  const Rof = (t: number): number => Math.sqrt(P * P + Q * Q + 2 * P * Q * Math.cos(rad(t)))
  check('E06 sweep: R(0\u00b0) = 100 (collinear same sense), R(90\u00b0) = \u221a5200 = 72.111026, R(180\u00b0) = 20 (opposite) \u2014 R lives in [20, 100] and grows as the angle closes',
    close(Rof(0), 100) && close(Rof(90), Math.sqrt(5200)) && close(Rof(180), 20), `R(90\u00b0) = ${f4(Rof(90))}`)

  // the 120-degree twin (Exercise witness): same forces, obtuse angle
  const R2b = P * P + Q * Q + 2 * P * Q * Math.cos(rad(120))
  check('E07 the 120\u00b0 twin: R\u00b2 = 1600 + 3600 \u2212 2400 = 2800, R = \u221a2800 = 20\u221a7 = 52.915026 N',
    close(R2b, 2800, 1e-6) && close(Math.sqrt(R2b), 20 * Math.sqrt(7)) && close(Math.sqrt(R2b), 52.915026, 1e-5), f4(Math.sqrt(R2b)))
  const alphaB = deg(Math.asin((Q * Math.sin(rad(120))) / Math.sqrt(R2b)))
  check('E08 its direction from P: alpha = asin(60\u00b7sin120\u00b0/R) = 79.106605\u00b0; law of sines holds here too',
    close(alphaB, 79.106605, 1e-5) && close(Math.sin(rad(alphaB)) / Q, Math.sin(rad(120)) / Math.sqrt(R2b), 1e-12), f4(alphaB))
}

/* ================================================================== */
/* ENGINE SECTION 2 — resolution into components: the Pythagorean      */
/* family census (all six triples) + the 3-4-5 and 5-12-13 witnesses   */
/* ================================================================== */
{
  const tris: Array<[number, number, number]> = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]
  check('E09 the six-triple Pythagorean census: x\u00b2 + y\u00b2 = z\u00b2 for (3,4,5), (5,12,13), (8,15,17), (7,24,25), (20,21,29), (9,40,41)',
    tris.every(([x, y, z]) => x * x + y * y === z * z), tris.map((t) => t.join('-')).join(', '))
  check('E10 the six register triples are exactly the PRIMITIVE Pythagorean triples with hypotenuse <= 41 except 12-35-37 (the brute sweep also finds that seventh; the register drills the six workhorse families, and every register entry is primitive with gcd(a, b) = 1)',
    (() => {
      const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))
      const found: string[] = []
      for (let a = 1; a <= 41; a++) for (let b = a + 1; b <= 41; b++) {
        const c = Math.round(Math.hypot(a, b))
        if (c <= 41 && a * a + b * b === c * c && gcd(a, b) === 1) found.push(`${a}-${b}-${c}`)
      }
      const six = ['3-4-5', '5-12-13', '8-15-17', '7-24-25', '20-21-29', '9-40-41']
      return found.length === 7 && found.includes('12-35-37') && six.every((t) => found.includes(t))
    })(), 'sweep = six workhorses + 12-35-37')

  const fam: Array<[number, number, number]> = [[300, 240, 180], [400, 320, 240], [500, 400, 300]]
  fam.forEach(([Fm, ex, ey], i) => {
    check(`E1${1 + i} ${Fm} N at the 3-4-5 angle: Fx = ${Fm}\u00b74/5 = ${ex} N and Fy = ${Fm}\u00b73/5 = ${ey} N, EXACTLY`,
      close((Fm * 4) / 5, ex, 1e-12) && close((Fm * 3) / 5, ey, 1e-12), `(${(Fm * 4) / 5}, ${(Fm * 3) / 5})`)
  })
  const th345 = deg(Math.atan2(3, 4))
  check('E13 the honest 3-4-5 angle = atan2(3,4) = 36.869898\u00b0 \u2014 NOT 37\u00b0 (the rounded label is a trap)',
    close(th345, 36.869898, 1e-5) && Math.abs(th345 - 37) > 0.1, f4(th345))
  check('E14 260 N at the 5-12-13 angle: (100, 240) N exactly (260\u00b75/13 = 100, 260\u00b712/13 = 240)',
    close((260 * 5) / 13, 100, 1e-12) && close((260 * 12) / 13, 240, 1e-12), `(${(260 * 5) / 13}, ${(260 * 12) / 13})`)
  const th513 = deg(Math.atan2(12, 5))
  check('E15 the honest 5-12-13 angle = atan2(12,5) = 67.380135\u00b0', close(th513, 67.380135, 1e-5), f4(th513))
  check('E16 the mirrored 5-12-13 direction (x < 0): (-100, 240) N sits at 180\u00b0 \u2212 67.380135\u00b0 = 112.619865\u00b0',
    close(deg(Math.atan2(240, -100)), 112.619865, 1e-5), f4(deg(Math.atan2(240, -100))))
}

/* ================================================================== */
/* ENGINE SECTION 3 — addition by summing components (the signature    */
/* chain): F1 = 500 N (3-4-5, Q1) + F2 = 260 N (5-12-13 mirrored)      */
/* ================================================================== */
{
  const f1 = [(500 * 4) / 5, (500 * 3) / 5] // (400, 300)
  const f2 = [(-260 * 5) / 13, (260 * 12) / 13] // (-100, 240)
  check('E17 F1 = (400, 300) N and F2 = (\u2212100, 240) N', close(f1[0], 400) && close(f1[1], 300) && close(f2[0], -100) && close(f2[1], 240), `f2 = (${f2[0]}, ${f2[1]})`)
  const Rx = f1[0] + f2[0], Ry = f1[1] + f2[1]
  check('E18 the component sum: R = (300, 540) N \u2014 no angles touched', close(Rx, 300) && close(Ry, 540), `(${f4(Rx)}, ${f4(Ry)})`)
  const mag = Math.hypot(Rx, Ry)
  check('E19 THE REGISTER CATCH: |R| = \u221a381600 = 20\u221a954 = 617.737808 N \u2014 the master plan\u2019s 617.737835 is wrong in the last two digits (high-precision check: 617.737808459\u2026)',
    close(mag, 617.737808, 1e-5) && close(mag, 20 * Math.sqrt(954)) && close(mag, 617.7378084592, 1e-8), f4(mag))
  const thR = deg(Math.atan2(Ry, Rx))
  check('E20 theta_R = 60.945396\u00b0 (first quadrant \u2014 atan2 honest)', close(thR, 60.945396, 1e-5), f4(thR))
  const cosBetween = (-5 / 13) * (4 / 5) + (12 / 13) * (3 / 5)
  check('E21 cross-check by the law of cosines: the angle between F1 and F2 has cos = 16/65 EXACTLY, and R\u00b2 = 500\u00b2 + 260\u00b2 + 2\u00b7500\u00b7260\u00b7(16/65) = 317600 + 64000 = 381600 \u2014 both routes agree',
    close(cosBetween, 16 / 65, 1e-15) && close(500 * 500 + 260 * 260 + 2 * 500 * 260 * cosBetween, 381600, 1e-6), `cos = ${f4(cosBetween)}`)
}

/* ================================================================== */
/* ENGINE SECTION 4 — forces in 3D: the (2,6,9) direction-cosine       */
/* census + the cos^2 identity                                         */
/* ================================================================== */
{
  const v = [2, 6, 9]
  const m = Math.hypot(v[0], v[1], v[2])
  check('E22 |(2, 6, 9)| = \u221a(4 + 36 + 81) = \u221a121 = 11 exactly', close(m, 11, 1e-12), f4(m))
  const cosv = v.map((c) => c / 11)
  check('E23 the direction cosines are (2/11, 6/11, 9/11)',
    close(cosv[0], 2 / 11, 1e-15) && close(cosv[1], 6 / 11, 1e-15) && close(cosv[2], 9 / 11, 1e-15), cosv.map(f4).join(', '))
  check('E24 the identity: cos\u00b2\u03b1 + cos\u00b2\u03b2 + cos\u00b2\u03b3 = (4 + 36 + 81)/121 = 121/121 = 1 EXACT',
    close(cosv.reduce((s, c) => s + c * c, 0), 1, 1e-12), f4(cosv.reduce((s, c) => s + c * c, 0)))
  const angs = cosv.map((c) => deg(Math.acos(c)))
  check('E25 the axis angles: 79.524318\u00b0 / 56.944269\u00b0 / 35.096801\u00b0',
    close(angs[0], 79.524318, 1e-5) && close(angs[1], 56.944269, 1e-5) && close(angs[2], 35.096801, 1e-5), angs.map(f4).join(' / '))
  check('E26 the identity holds for EVERY witness direction of the chapter (brute over nine vectors)',
    [[2, 3, 6], [2, -3, 6], [-4, 3, 12], [1, 0, 2], [0, 1, 2], [-1, -1, 2], [4, 3], [-3, 4], [3, 4, 12]]
      .every((w) => { const mw = Math.hypot(...w); return close(w.map((c) => c / mw).reduce((s, c) => s + c * c, 0), 1, 1e-12) }),
    '9/9 vectors green')
  check('E27 a force of 550 N along AB with AB = (2, 6, 9): 550/11 = 50, so F = 50\u00b7(2, 6, 9) = (100, 300, 450) N exactly',
    close(550 / 11, 50) && [100, 300, 450].every((c, i) => close((550 * v[i]) / 11, c)), '(100, 300, 450)')
}

/* ================================================================== */
/* ENGINE SECTION 5 — the dot-product census                           */
/* a = (2,3,6) |a| = 7; b = (1,4,8) |b| = 9                            */
/* ================================================================== */
{
  const a = [2, 3, 6], b = [1, 4, 8]
  const d = dot3(a, b)
  check('E28 a\u00b7b = 2\u00b71 + 3\u00b74 + 6\u00b78 = 2 + 12 + 48 = 62', d === 62, String(d))
  const ma = Math.hypot(...a), mb = Math.hypot(...b)
  check('E29 |a| = \u221a49 = 7 and |b| = \u221a81 = 9, exactly', close(ma, 7, 1e-12) && close(mb, 9, 1e-12), `${f4(ma)}, ${f4(mb)}`)
  const cosT = d / (ma * mb)
  check('E30 cos theta = 62/63 and theta = 10.222179\u00b0 (a shallow angle between nearly aligned vectors)',
    close(cosT, 62 / 63, 1e-15) && close(deg(Math.acos(cosT)), 10.222179, 1e-5), f4(deg(Math.acos(cosT))))
  check('E31 a\u00b7a = 4 + 9 + 36 = 49 = |a|\u00b2 \u2014 the self-dot is the squared magnitude', dot3(a, a) === 49, String(dot3(a, a)))
  const c = [4, 1, -3], w = [1, 2, 2]
  check('E32 the perpendicular witness: (4, 1, \u22123)\u00b7(1, 2, 2) = 4 + 2 \u2212 6 = 0 \u2014 dot zero ⟺ perpendicular',
    dot3(c, w) === 0, String(dot3(c, w)))
  check('E33 commutative + distributive spot-checks: a\u00b7b = b\u00b7a = 62; a\u00b7(b + a) = 62 + 49 = 111 = a\u00b7b + a\u00b7a',
    dot3(b, a) === 62 && dot3(a, [b[0] + a[0], b[1] + a[1], b[2] + a[2]]) === 111, '111 = 62 + 49')
  check('E34 the projection reading: the projection of b on a is (a\u00b7b)/|a| = 62/7 = 8.857143 units of a-length',
    close(62 / 7, 8.857143, 1e-5), f4(62 / 7))
}

/* ================================================================== */
/* ENGINE SECTION 6 — the cross-product census                         */
/* ================================================================== */
{
  const a = [2, 3, 6], b = [1, 4, 8]
  const axb = cross3(a, b)
  check('E35 a\u00d7b = (3\u00b78 \u2212 6\u00b74, 6\u00b71 \u2212 2\u00b78, 2\u00b74 \u2212 3\u00b71) = (0, \u221210, 5)',
    axb[0] === 0 && axb[1] === -10 && axb[2] === 5, `(${axb.join(', ')})`)
  const mc = Math.hypot(...axb)
  check('E36 |a\u00d7b| = \u221a(0 + 100 + 25) = \u221a125 = 5\u221a5 = 11.180340',
    close(mc, Math.sqrt(125), 1e-12) && close(mc, 5 * Math.sqrt(5)) && close(mc, 11.18034, 1e-5), f4(mc))
  const cosT = 62 / 63
  check('E37 THE TWO IDENTITIES AGREE: |a||b|sin(theta) = 63\u00b7\u221a(1 \u2212 (62/63)\u00b2) = \u221a125 exactly \u2014 geometric and component routes meet',
    close(63 * Math.sqrt(1 - cosT * cosT), Math.sqrt(125), 1e-9), f4(63 * Math.sqrt(1 - cosT * cosT)))
  const bxa = cross3(b, a)
  check('E38 anticommutative: b\u00d7a = (0, 10, \u22125) = \u2212(a\u00d7b)',
    bxa[0] === 0 && bxa[1] === 10 && bxa[2] === -5, `(${bxa.join(', ')})`)
  check('E39 a\u00d7a = (0, 0, 0) \u2014 parallel to itself, zero torque arm', JSON.stringify(cross3(a, a)) === '[0,0,0]', '')
  const e = [3, 6, 9], f = [1, 2, 3]
  check('E40 the parallel witness: (3, 6, 9)\u00d7(1, 2, 3) = (0, 0, 0) because (3, 6, 9) = 3\u00b7(1, 2, 3)',
    JSON.stringify(cross3(e, f)) === '[0,0,0]', '')
  const n = axb.map((c) => c / mc)
  check('E41 the unit normal: (a\u00d7b)/|a\u00d7b| = (0, \u22122, 1)/\u221a5 and it is a unit vector (squared length (4 + 1)/5 = 1)',
    close(n[1], -2 / Math.sqrt(5), 1e-12) && close(n[2], 1 / Math.sqrt(5), 1e-12) && close(n.reduce((s, c) => s + c * c, 0), 1, 1e-12), `(${n.map(f4).join(', ')})`)
  check('E42 the normal is perpendicular to BOTH spanners: (0, \u22122, 1)\u00b7a = \u22126 + 6 = 0 and (0, \u22122, 1)\u00b7b = \u22128 + 8 = 0',
    dot3([0, -2, 1], a) === 0 && dot3([0, -2, 1], b) === 0, '0 and 0')
  check('E43 the parallelogram AREA spanned by a and b = |a\u00d7b| = 11.180340 (the cross is a vector; its magnitude is the area)',
    close(mc, 11.18034, 1e-5), f4(mc))
  check('E44 cross vs dot temperaments: dot(a, b) = 62 grows as the vectors ALIGN; |a\u00d7b| = 11.180340 grows as they TILT \u2014 complementary instruments',
    close(dot3(a, b), 62) && close(mc, 11.18034, 1e-5), 'dot 62 vs cross 11.18 for the same pair')
}

/* ================================================================== */
/* ENGINE SECTION 7 — Illustration / Exercise witnesses + quiz key     */
/* ================================================================== */
{
  // Illustration 3 (the sled): pull along (4,3)/5, track along (3,4)/5
  const cosS = (4 / 5) * (3 / 5) + (3 / 5) * (4 / 5)
  check('E45 sled geometry: cos between the pull (4,3)/5 and the track (3,4)/5 = 24/25 EXACTLY; the angle = 16.260205\u00b0',
    close(cosS, 24 / 25, 1e-15) && close(deg(Math.acos(cosS)), 16.260205, 1e-5), f4(deg(Math.acos(cosS))))
  const drive = 700 * cosS, waste = 700 * Math.sqrt(1 - cosS * cosS)
  check('E46 sled projection: drive = 700\u00b724/25 = 672 N along the track; waste = 700\u00b77/25 = 196 N across it; 672\u00b2 + 196\u00b2 = 700\u00b2 (the 7-24-25 family at work)',
    close(drive, 672, 1e-9) && close(waste, 196, 1e-9) && close(672 * 672 + 196 * 196, 490000, 1e-9), `${f4(drive)} / ${f4(waste)}`)
  // Exercise: the collinear family sum (240,180) + (320,240)
  const Rx2 = 240 + 320, Ry2 = 180 + 240
  check('E47 the collinear family sum: (240, 180) + (320, 240) = (560, 420), |R| = \u221a490000 = 700 N at the SAME 36.869898\u00b0 angle \u2014 same-family forces stay in family',
    close(Math.hypot(Rx2, Ry2), 700) && close(deg(Math.atan2(Ry2, Rx2)), 36.869898, 1e-5), `700 at ${f4(deg(Math.atan2(Ry2, Rx2)))}`)
  // Exercise: perpendicularity puzzle lambda
  check('E48 (2, \u03bb, 1) \u22a5 (1, \u22121, 3) ⟺ 2 \u2212 \u03bb + 3 = 0 ⟺ \u03bb = 5',
    2 * 1 + 5 * -1 + 1 * 3 === 0 && 2 * 1 + 4 * -1 + 1 * 3 !== 0, '\u03bb = 5')
  // Exercise: the three-cable resultant
  const R3 = [180, 240, 720]
  const m3 = Math.hypot(...R3)
  check('E49 the three-cable resultant R = (180, 240, 720) N: |R| = \u221a(32400 + 57600 + 518400) = \u221a608400 = 780 N exactly',
    close(m3, 780, 1e-12), f4(m3))
  const cos3 = R3.map((c) => c / 780)
  check('E50 its direction cosines are (3/13, 4/13, 12/13) \u2014 the (3, 4, 12, 13) quadruple \u2014 and (9 + 16 + 144)/169 = 1 EXACT',
    close(cos3[0], 3 / 13, 1e-15) && close(cos3[1], 4 / 13, 1e-15) && close(cos3[2], 12 / 13, 1e-15) && close(cos3.reduce((s, c) => s + c * c, 0), 1, 1e-12), cos3.map(f4).join(', '))
  const angs3 = cos3.map((c) => deg(Math.acos(c)))
  check('E51 its axis angles: 76.657636\u00b0 / 72.079787\u00b0 / 22.619865\u00b0 (the last is exactly the 5-12-13 complement 90\u00b0 \u2212 67.380135\u00b0)',
    close(angs3[0], 76.657636, 1e-5) && close(angs3[1], 72.079787, 1e-5) && close(angs3[2], 22.619865, 1e-5) && close(angs3[2], 90 - 67.380135, 1e-5), angs3.map(f4).join(' / '))
  // the AB line from two points (Illustration 4)
  const A = [1, 2, 3], B = [3, 8, 12]
  const AB = [B[0] - A[0], B[1] - A[1], B[2] - A[2]]
  check('E52 A = (1, 2, 3), B = (3, 8, 12): AB = (2, 6, 9), |AB| = 11, unit lambda = (2/11, 6/11, 9/11) \u2014 the pinned direction rebuilt from two points',
    JSON.stringify(AB) === '[2,6,9]' && close(Math.hypot(...AB), 11, 1e-12), `AB = (${AB.join(', ')})`)

  // quiz-key self-check (pinned [2,0,3,1,2] + intended tokens)
  const QUIZ_KEY = [2, 0, 3, 1, 2]
  const QUIZ_TOKENS = ['7600', '(240, 180)', '121/121', '62/63', '(0, -10, 5)']
  check('E53 quiz key [2,0,3,1,2]: 5 entries, each an index in 0..3, each with a pinned intended-option token',
    QUIZ_KEY.length === 5 && QUIZ_KEY.every((k) => Number.isInteger(k) && k >= 0 && k <= 3) && QUIZ_TOKENS.every((t) => t.length >= 4),
    QUIZ_TOKENS.join(' | '))
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)    */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonMech102?: Lesson } | null = null
  try {
    mod = await import('./part-mech102')
    pcheck('P01 part file loads and exports lessonMech102', !!mod?.lessonMech102, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonMech102', false, String(e))
  }
  const lesson = mod?.lessonMech102
  if (!lesson) return

  // P02 — quiz keys [2,0,3,1,2], 4 options each, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [2,0,3,1,2]', JSON.stringify(keys) === JSON.stringify([2, 0, 3, 1, 2]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 4 options', quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['7600', '(240, 180)', '121/121', '62/63', '(0, -10, 5)']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]), `correct=${JSON.stringify(correct)}`)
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
  pcheck('P04a >=4 body figure blocks', bodyFigs >= 4, `count=${bodyFigs}`)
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
  pcheck('P04d the named solution trio exists: a component diagram, a 3D cage and a right-hand read',
    /component diagram/.test(allCaptions) && /3d cage/.test(allCaptions) && /right-hand/.test(allCaptions), allCaptions.slice(0, 140))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 >=1 terms block with >=6 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards (the must-recall identities)
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  const fNames = formulas.map((f) => f.name.toLowerCase())
  pcheck('P06 >=6 formula cards: law of cosines, components, unit vector, the cos^2 identity, dot, cross',
    formulas.length >= 6 &&
    fNames.some((n) => n.includes('law of cosines')) &&
    fNames.some((n) => n.includes('component')) &&
    fNames.some((n) => n.includes('unit vector')) &&
    fNames.some((n) => n.includes('identity')) &&
    fNames.some((n) => n.includes('dot')) &&
    fNames.some((n) => n.includes('cross')),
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
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the vivid palette (+ paper plate #fffdf5)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  pcheck('P09f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  pcheck('P09g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  const clipFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1])
    for (const m of s.matchAll(/<text x="([0-9.]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]), fs = parseFloat(m[2]), anch = m[3], t = m[4]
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
    for (const m of s.matchAll(/\$([^$]*)\$/g)) mathSpans.push(m[1])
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
  pcheck('P10c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P10d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'mech-force-vectors-and-their-resultants' && lesson.number === '1.2' && lesson.title === 'Force Vectors and Their Resultants', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [beer-johnston-9e-toc, hibbeler-14e-statics]', JSON.stringify(lesson.sources) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [mech-the-free-body-diagram-the-engineers-first-instrument]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['mech-the-free-body-diagram-the-engineers-first-instrument']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8, objectives 4-6
  pcheck('P14 concepts 5-8 and objectives 4-6', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks (law of cosines; cos^2 identity; dot component form)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the Pythagorean family table carries all six triples
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const triTable = tables.find((t) => t.rows.join(' ').includes('8-15-17'))
  pcheck('P19 the Pythagorean family table exists with all six triples',
    !!triTable && ['3-4-5', '5-12-13', '8-15-17', '7-24-25', '20-21-29', '9-40-41'].every((s) => triTable.rows.join(' ').includes(s)),
    triTable ? `${triTable.rows.length} rows` : 'missing')
  // P20 — the component census table carries 300/400/500/260 + the honest angles
  const compTable = tables.find((t) => t.rows.join(' ').includes('(240, 180)'))
  pcheck('P20 the component census table carries 300, 400, 500, 260 N and the honest angles 36.869898 / 67.380135',
    !!compTable && ['300', '400', '500', '260', '36.869898', '67.380135'].every((s) => compTable.rows.join(' ').includes(s)),
    compTable ? `${compTable.rows.length} rows` : 'missing')
  // P21 — the direction-cosine census table
  const dcTable = tables.find((t) => t.rows.join(' ').includes('2/11'))
  pcheck('P21 the direction-cosine table carries the (2,6,9) census: cosines 2/11, 6/11, 9/11 and the axis angles',
    !!dcTable && ['79.524318', '56.944269', '35.096801'].every((s) => dcTable.rows.join(' ').includes(s)),
    dcTable ? `${dcTable.rows.length} rows` : 'missing')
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
const e = report('mech102-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('mech102-pins', pins)
const fail = e.fail + p.fail
console.log(`mech102 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
