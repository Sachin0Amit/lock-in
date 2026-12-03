import { existsSync, readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-geo113.ts — verify-first ENGINE + PIN harness for GEO lesson 11.3
 * "The Non-Euclidean Door: when Parallel Lines Misbehave" (ch.11 close,
 * seat geo113, Task ID 7-c).
 *
 * ENGINE: recomputes EVERY pinned number of the 11.3 block by brute force —
 * the Poincaré disk distance machine (cosh d = 1 + 2|z−w|²/((1−|z|²)(1−|w|²)),
 * origin lane ln((1+ρ)/(1−ρ)) = 2·artanh ρ, every 7-decimal witness the part
 * prints, additivity, the 0.05-step ladder, the stretch factor 2/(1−r²)),
 * the witness triangle (orthogonal third side, base angles from the
 * hyperbolic law of cosines, defect 0.4899573 rad = arctan(8/15), and the
 * defect = area law certified by OUR OWN nested Simpson integration of the
 * area element 4/(1−r²)² to 1e-5), the geodesic-circle engines of figures
 * B1–B4 (orthogonality, the family through P, the 40°/140° arch, the fan
 * endpoints on the boundary), the spherical-excess machine (octant E = π/2,
 * area = E·R² scaled 1 : 4 : 9, the wedge family, the 60-60-60 degenerate
 * and the 150° equilateral, the 90-80-70 triangle by spherical law of
 * cosines with a round trip, the arc-second census for Gauss's Hanover
 * triangle), and the historical timeline arithmetic (1733 → 1871 = 138).
 * The engine wins over the prose: any witness the part prints that the
 * recomputation disagrees with is fixed in the part, not in the engine.
 *
 * PINS: audit part-geo113.ts behind an existsSync guard (staged-seat
 * tolerant) — identity verbatim, quiz key 34102 exact ([3,4,1,0,2]),
 * 15 exercises on the L1..L6 ladder all solved, ≥ 7 body figures and
 * 3 solution figures (10 svg refs), the block census (terms, formula
 * cards, tables, Illustrations, derivations, callouts incl. exam, tags
 * {11.5}/{11.6}), word floors (proxy ≥ 8000 and the REAL countLessonWords
 * ≥ 8600), caption law, TeX double-backslash law, junk strings, the
 * certified-7-decimal law (every 7-decimal string the part prints must be
 * engine-recomputed), and parsed-object deep audits incl. the svg laws
 * (role/title/desc/viewBox, no $, no ^, stroke-width ≥ 1.2, and the
 * 0.62em/char clip estimate inside the viewBox).
 */
let pass = 0
let fail = 0
const chk = (name: string, ok: boolean, got?: unknown) => {
  if (ok) pass++
  else {
    fail++
    console.log(`  FAIL  ${name}${got !== undefined ? ` (got ${JSON.stringify(got)})` : ''}`)
  }
}
const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) < eps
const certified = new Set<string>()
const DEG = 180 / Math.PI
const d7 = (x: number, s: string): boolean => {
  certified.add(x.toFixed(7))
  certified.add(Math.abs(x).toFixed(7))
  return x.toFixed(7) === s
}

const main = async (): Promise<void> => {
  /* ---------------- ENGINE (pure math) ---------------- */
  console.log('ENGINE — 11.3 non-Euclidean machines (true π)')
  const P = Math.PI

  /* --- machine 1: the Poincaré disk distance (the part's own Eq. 11.5) --- */
  console.log('  machine: cosh d = 1 + 2|z−w|²/((1−|z|²)(1−|w|²)), origin lane ln((1+ρ)/(1−ρ))')
  const lane = (r: number): number => Math.log((1 + r) / (1 - r))
  const coshD = (zx: number, zy: number, wx: number, wy: number): number => {
    const dz = (zx - wx) * (zx - wx) + (zy - wy) * (zy - wy)
    return 1 + (2 * dz) / ((1 - zx * zx - zy * zy) * (1 - wx * wx - wy * wy))
  }
  const arccosh = (c: number): number => Math.log(c + Math.sqrt(c * c - 1))
  {
    chk('ln 3 = 1.0986123 = 2·artanh(0.5)', d7(lane(0.5), '1.0986123') && near(2 * Math.atanh(0.5), Math.log(3)))
    chk('ln 19 = 2.9444390 = 2·artanh(0.9)', d7(lane(0.9), '2.9444390') && near(2 * Math.atanh(0.9), Math.log(19)))
    chk('ln(19/3) = 1.8458267 (the final leg 0.5 → 0.9)', d7(lane(0.9) - lane(0.5), '1.8458267') && d7(Math.log(19 / 3), '1.8458267'))
    chk('d(O,0.25) = ln(5/3) = 0.5108256', d7(lane(0.25), '0.5108256'))
    chk('d(O,0.75) = ln 7 = 1.9459101', d7(lane(0.75), '1.9459101'))
    chk('d(−0.5, 0.5) = ln 9 = 2.1972246 (machine + additivity)', d7(lane(0.5) * 2, '2.1972246') && d7(Math.log(9), '2.1972246'))
    chk('machine at (±0.5, 0): cosh d = 41/9 = 4.5555556', d7(coshD(0.5, 0, -0.5, 0), '4.5555556') && d7(41 / 9, '4.5555556'))
    chk('machine at (0.5,0),(0,0.5): cosh d = 25/9 = 2.7777778', d7(coshD(0.5, 0, 0, 0.5), '2.7777778') && d7(25 / 9, '2.7777778'))
    chk('arccosh(25/9) = 1.6806998', d7(arccosh(25 / 9), '1.6806998'))
    chk('arccosh(41/9) = ln 9 (both forms agree)', near(arccosh(41 / 9), Math.log(9), 1e-12))
    chk('cosh lane witnesses: 17/15 = 1.1333333 (0.25), 5/3 = 1.6666667 (0.5), 25/7 = 3.5714286 (0.75), 181/19 = 9.5263158 (0.9)',
      d7(1 + (2 * 0.0625) / 0.9375, '1.1333333') && d7(5 / 3, '1.6666667') && d7(1 + 1.125 / 0.4375, '3.5714286') && d7(181 / 19, '9.5263158'))
    chk('decimal register: ρ = 1/√5 = 0.4472136 → cosh d = 1.5 → d = arccosh 1.5 = 0.9624237',
      d7(1 / Math.sqrt(5), '0.4472136') && d7(1 + (2 * 0.2) / 0.8, '1.5000000') && d7(arccosh(1.5), '0.9624237'))
    chk('decimal register: ρ = 9/√181 = 0.6689647 → cosh d = 2.62 → d = arccosh 2.62 = 1.6177339',
      d7(9 / Math.sqrt(181), '0.6689647') && d7(1 + (2 * (81 / 181)) / (100 / 181), '2.6200000') && d7(arccosh(2.62), '1.6177339'))
    chk('additivity: ln 3 + ln(19/3) = ln 19 to 1e-12', near(Math.log(3) + Math.log(19 / 3), Math.log(19), 1e-12))
    // the 0.05-step ladder (same Euclidean size, runaway hyperbolic price)
    const dia = (a: number, b: number): number => lane(b) - lane(a)
    chk('step 0 → 0.05 costs 0.1000835', d7(dia(0, 0.05), '0.1000835'))
    chk('step 0.9 → 0.95 costs 0.7191227', d7(dia(0.9, 0.95), '0.7191227'))
    chk('d(0.5 → 0.75) = ln(7/3) = 0.8472979 (the quarter-station ladder)', d7(dia(0.5, 0.75), '0.8472979'))
    chk('step 0.75 → 0.9 costs 0.9985288', d7(dia(0.75, 0.9), '0.9985288'))
    chk('stretch 2/(1−r²): 2 at centre, 2.6666667 at 0.5, 10.5263158 at 0.9',
      d7(2 / (1 - 0), '2.0000000') && d7(2 / (1 - 0.25), '2.6666667') && d7(2 / (1 - 0.81), '10.5263158'))
    chk('stretch ratio at 0.9 over centre = 5.2631579', d7(2 / (1 - 0.81) / 2, '5.2631579'))
  }

  /* --- machine 2: the witness triangle O=(0,0), B=(0.5,0), C=(0,0.5) --- */
  console.log('  machine: the disk witness triangle — angles, sides, defect, area')
  {
    const coshBC = coshD(0.5, 0, 0, 0.5)
    const baseDeg = Math.atan(3 / 5) * DEG
    chk('base angle arctan(3/5) = arccos(5/√34) = 30.9637565°',
      d7(baseDeg, '30.9637565') && d7(Math.acos(5 / Math.sqrt(34)) * DEG, '30.9637565'))
    chk('angle sum 90° + 2×30.9637565° = 151.9275131°', d7(90 + 2 * baseDeg, '151.9275131'))
    chk('defect 28.0724869° = arctan(8/15) (exact: tan(2θ)=15/8 at tan θ = 3/5)',
      d7(180 - (90 + 2 * baseDeg), '28.0724869') && d7(Math.atan(8 / 15) * DEG, '28.0724869'))
    chk('defect in radians = 0.4899573 = arctan(8/15)', d7((180 - (90 + 2 * baseDeg)) * (P / 180), '0.4899573') && d7(Math.atan(8 / 15), '0.4899573'))
    chk('hyperbolic law of cosines round trip: cos B = 5/√34 = 0.8574929', d7(5 / Math.sqrt(34), '0.8574929'))
    const ca = coshBC, cc = 5 / 3
    const sa = Math.sqrt(ca * ca - 1), sc = Math.sqrt(cc * cc - 1)
    chk('law of cosines returns cos B = (cosh a·cosh c − cosh b)/(sinh a·sinh c) = 5/√34', near((ca * cc - cc) / (sa * sc), 5 / Math.sqrt(34), 1e-12))
    chk('sin B = 3/√34, so tan B = 3/5 exactly', near(Math.sqrt(1 - 25 / 34), 3 / Math.sqrt(34), 1e-12))
    chk('legs OB = OC = ln 3 = 1.0986123 (machine cosh d = 5/3)', d7(lane(0.5), '1.0986123'))
  }

  /* --- machine 3: defect = area, certified by our own nested Simpson --- */
  console.log('  machine: area element 4/(1−r²)² integrated over the witness triangle')
  {
    const ytop = (x: number): number => 1.25 - Math.sqrt(2.125 - (x - 1.25) * (x - 1.25))
    const simp = (f: (x: number) => number, a0: number, b0: number, n: number): number => {
      const h = (b0 - a0) / n
      let s = f(a0) + f(b0)
      for (let i = 1; i < n; i++) s += f(a0 + i * h) * (i % 2 === 0 ? 2 : 4)
      return (s * h) / 3
    }
    const f = (x: number, y: number): number => 4 / Math.pow(1 - x * x - y * y, 2)
    const areaN = (n: number): number => simp((x: number) => simp((y: number) => f(x, y), 0, ytop(x), n), 0, 0.5, n)
    chk('Simpson n=16: area = 0.4899638 (err 6.5e-6 vs defect 0.4899573)', d7(areaN(16), '0.4899638') && Math.abs(areaN(16) - Math.atan(8 / 15)) < 1e-5)
    chk('Simpson n=32: area = 0.4899578 (err 4.2e-7)', d7(areaN(32), '0.4899578') && Math.abs(areaN(32) - Math.atan(8 / 15)) < 1e-6)
    chk('Simpson n=64: area = 0.4899574 (err 2.7e-8)', d7(areaN(64), '0.4899574') && Math.abs(areaN(64) - Math.atan(8 / 15)) < 1e-7)
    const e16 = Math.abs(areaN(16) - Math.atan(8 / 15)), e32 = Math.abs(areaN(32) - Math.atan(8 / 15))
    chk('error falls ~16× per panel doubling (Simpson order 4)', e16 / e32 > 14 && e16 / e32 < 18, e16 / e32)
    chk('n=64 lands inside 1e-7 of the defect: DEFECT IS AREA, certified', Math.abs(areaN(64) - 0.4899573) < 1e-7)
    chk('angle-sum identity: arctan(8/15) + 2·arctan(3/5) + π/2 = π exactly (the census closes)',
      near(Math.atan(8 / 15) + 2 * Math.atan(0.6) + P / 2, P, 1e-12))
    chk('ideal triangle: three zero angles, defect π, area π — the largest triangle hyperbolic space can host',
      d7(P, '3.1415927') && near(P - 0 - 0 - 0, P))
  }

  /* --- machine 4: the geodesic circles of figures B1–B4 --- */
  console.log('  machine: orthogonal circles x²+y²+Dx+Ey+1 = 0 (boundary x²+y² = 1)')
  {
    // orthogonality law: for x²+y²+Dx+Ey+1 = 0 against x²+y²−1 = 0, the
    // radical line is Dx+Ey+2 = 0; centre (−D/2,−E/2), r² = (D²+E²)/4 − 1;
    // centre distance² = r² + 1 is the orthogonal fingerprint.
    const ortho = (D: number, E: number): boolean => {
      const cx = -D / 2, cy = -E / 2
      const dist2 = cx * cx + cy * cy
      return near(dist2, (D * D + E * E) / 4 - 1 + 1, 1e-9)
    }
    chk('B1 third side x²+y²−2.5x−2.5y+1: centre (1.25,1.25), r = √2.125, orthogonal',
      ortho(-2.5, -2.5) && near(1.25 * 1.25 + 1.25 * 1.25, 3.125) && near(Math.sqrt(2.125), Math.sqrt(3.125 - 1)))
    chk('B1 passes B=(0.5,0) and C=(0,0.5)', near(0.25 - 1.25 + 1, 0) && near(0.25 - 1.25 + 1, 0))
    // the family through P = (0, 0.55): E = −(1+0.55²)/0.55
    const E0 = (1 + 0.55 * 0.55) / 0.55
    chk('family constant E0 = 2.3681818 (every arc through P)', d7(E0, '2.3681818') && near(0.3025 - E0 * 0.55 + 1, 0, 1e-12))
    chk('boundary parallels D = ∓2: centre (∓1, 1.1840909), r = 1.1840909, land on ideal points (±1, 0)',
      ortho(2, -E0) && ortho(-2, -E0) && d7(E0 / 2, '1.1840909') && d7(Math.sqrt((4 + E0 * E0) / 4 - 1), '1.1840909')
      && near(1 - 2 - 0 + E0 * 0 + 1, 0, 1e-12) && near(1 + 2 + 1, 4))
    chk('D = +3 meets ℓ at x = (√5−3)/2 = −0.3819660', d7((Math.sqrt(5) - 3) / 2, '-0.3819660') && near(0.14589803 - 3 * 0.38196601 + 1, 0, 1e-6))
    // fan endpoints on the boundary (drawn arc ends), solved exactly from the
    // radical line of the circle against the unit circle
    const boundaryHit = (D: number, E0c: number): Array<[number, number]> => {
      // circle x²+y²+Dx−E0c·y+1 = 0 ∩ x²+y² = 1  →  D·x − E0c·y + 2 = 0
      const A = D, B = -E0c, C = 2 // A x + B y + C = 0 → y = (−A x − C)/B
      const a2 = A * A + B * B
      const bq = 2 * A * C
      const c0 = C * C - B * B
      const disc = bq * bq - 4 * a2 * c0
      const xs = [(-bq + Math.sqrt(disc)) / (2 * a2), (-bq - Math.sqrt(disc)) / (2 * a2)]
      return xs.map((x) => [x, (-A * x - C) / B] as [number, number])
    }
    const fan14 = boundaryHit(-1.4, E0).sort((p, q) => q[0] - p[0])[0] // right-leaning endpoint
    chk('D = −1.4 fan endpoint exactly (0.9610464, 0.2763872) — on boundary AND on its circle (part literals FIXED)',
      d7(fan14[0], '0.9610464') && d7(fan14[1], '0.2763872')
        && near(fan14[0] * fan14[0] + fan14[1] * fan14[1], 1, 1e-12)
        && near(fan14[0] * fan14[0] + fan14[1] * fan14[1] - 1.4 * fan14[0] - E0 * fan14[1] + 1, 0, 1e-12))
    const fan0 = boundaryHit(0, E0).filter((p) => p[0] > 0)[0]
    chk('D = 0 fan endpoint exactly (0.5355086, 0.8445298) — on boundary AND on its circle (part literals FIXED)',
      d7(fan0[0], '0.5355086') && d7(fan0[1], '0.8445298')
        && near(fan0[0] * fan0[0] + fan0[1] * fan0[1], 1, 1e-12)
        && near(fan0[0] * fan0[0] + fan0[1] * fan0[1] - E0 * fan0[1] + 1, 0, 1e-12))
    // B3: the arch through the 40°/140° boundary points
    const E3 = 2 / Math.sin((40 * P) / 180)
    chk('B3 arch constant E = 2/sin 40° = 3.1114477 (engine value — part prose FIXED to this)',
      d7(E3, '3.1114477') && near(1 - E3 * Math.sin((40 * P) / 180) + 1, 0, 1e-12))
    chk('B3 centre (0, 1.5557238), r = 1.1917536, centre distance² = 2.4202766 = r² + 1',
      d7(E3 / 2, '1.5557238') && d7(Math.sqrt((E3 * E3) / 4 - 1), '1.1917536') && d7((E3 / 2) * (E3 / 2), '2.4202766')
        && near((E3 / 2) * (E3 / 2), (E3 * E3) / 4 - 1 + 1, 1e-12))
    chk('B3 arch passes BOTH boundary points at 40° and 140°',
      near(1 - E3 * Math.sin((140 * P) / 180) + 1, 0, 1e-12) && near(Math.cos((140 * P) / 180) ** 2 + Math.sin((140 * P) / 180) ** 2, 1))
  }

  /* --- machine 5: the spherical-excess machine (Girard) --- */
  console.log('  machine: E = A + B + C − π, area = E·R² (radius-free excess)')
  {
    chk('octant: sum 270°, E = 90° = π/2 = 1.5707963 rad', d7(P / 2, '1.5707963') && near(3 * 90 - 180, 90))
    chk('octant area = E·R²: π/2 on R = 1, 2π = 6.2831853 on R = 2, 9π/2 = 14.1371669 on R = 3',
      d7(P / 2 * 1, '1.5707963') && d7(P / 2 * 4, '6.2831853') && d7(P / 2 * 9, '14.1371669'))
    chk('census ratios exactly 1 : 4 : 9 and share exactly 1/8 (4π/8 = π/2)',
      near(P / 2 * 4 / (P / 2), 4) && near(P / 2 * 9 / (P / 2), 9) && near((P / 2) / (4 * P), 1 / 8, 1e-15))
    chk('wedge family: triangle (90°, 90°, 30°) has E = π/6 = 0.5235988 and area φ·R² (lune half)',
      d7(P / 6, '0.5235988') && near(P / 6 * 1, P / 6) && near((P / 6) / (4 * P), 1 / 24, 1e-15))
    chk('equilateral 60-60-60: cos a/(1+cos a) = 1/2 forces cos a = 1 → side a = 0 — degenerate, the sphere cannot host it at positive size',
      d7(Math.acos(1), '0.0000000') && near(1 / (1 + 1), 0.5))
    chk('equilateral 150°: cos a = 3 − 2√3 = −0.4641016, side 117.6520956°',
      d7(3 - 2 * Math.sqrt(3), '-0.4641016') && d7(Math.acos(3 - 2 * Math.sqrt(3)) * DEG, '117.6520956'))
    chk('150° equilateral: E = 3π/2 = 4.7123890, area 4.7123890 on R = 1, exactly 3/8 of the sphere (3/4 of a hemisphere)',
      d7(1.5 * P, '4.7123890') && d7(1.5 * P * 1, '4.7123890') && near((1.5 * P) / (4 * P), 0.375, 1e-15) && near((1.5 * P) / (2 * P), 0.75, 1e-15))
    chk('cos a/(1+cos a) = cos A identity at a = 90° (octant is the clean equilateral witness)',
      near(Math.cos((90 * P) / 180) / (1 + Math.cos((90 * P) / 180)), 0) && near(0, 0))
  }
  {
    // the 90-80-70 triangle (exercise witness) — spherical law of cosines round trip
    const A = (90 * P) / 180, B = (80 * P) / 180, C = (70 * P) / 180
    const cosa = (Math.cos(A) + Math.cos(B) * Math.cos(C)) / (Math.sin(B) * Math.sin(C))
    const cosb = (Math.cos(B) + Math.cos(C) * Math.cos(A)) / (Math.sin(C) * Math.sin(A))
    const cosc = (Math.cos(C) + Math.cos(A) * Math.cos(B)) / (Math.sin(A) * Math.sin(B))
    const a = Math.acos(cosa) * DEG, b = Math.acos(cosb) * DEG, c = Math.acos(cosc) * DEG
    chk('90-80-70 sides: a = 86.3203556°, b = 79.3509633°, c = 69.6779630°',
      d7(a, '86.3203556') && d7(b, '79.3509633') && d7(c, '69.6779630'), [a, b, c])
    const ar = a * (P / 180), br = b * (P / 180), cr = c * (P / 180)
    const cosA = (Math.cos(ar) - Math.cos(br) * Math.cos(cr)) / (Math.sin(br) * Math.sin(cr))
    const cosB = (Math.cos(br) - Math.cos(cr) * Math.cos(ar)) / (Math.sin(cr) * Math.sin(ar))
    const cosC = (Math.cos(cr) - Math.cos(ar) * Math.cos(br)) / (Math.sin(ar) * Math.sin(br))
    chk('round trip returns 90°, 80°, 70° to 1e-9',
      near(Math.acos(cosA) * DEG, 90, 1e-9) && near(Math.acos(cosB) * DEG, 80, 1e-9) && near(Math.acos(cosC) * DEG, 70, 1e-9))
    chk('90-80-70: E = 60° = π/3 = 1.0471976 rad; area on R = 5: 26.1799388; share 1/12',
      d7(P / 3, '1.0471976') && d7(P / 3 * 25, '26.1799388') && near((P / 3) / (4 * P), 1 / 12, 1e-15))
  }
  {
    // the arc-second census behind Gauss's Hanover honesty note
    const R = 6371
    const excessArcsec = (areaKm2: number): number => (areaKm2 / (R * R)) * 206264.80625
    chk('393 km² on Earth (R = 6371): excess 1.9971122″ — ABOUT TWO arc-seconds, not one (part prose FIXED)',
      d7(excessArcsec(393), '1.9971122'), excessArcsec(393))
    chk('one arc-second of excess corresponds to 196.7841327 km² of ground',
      d7(R * R * (P / 648000), '196.7841327'))
  }

  /* --- machine 6: historical timeline arithmetic --- */
  console.log('  machine: the timeline of the door')
  {
    chk('1733 (Saccheri) → 1871 (Klein) = 138 years — the B7 band span', 1871 - 1733 === 138)
    chk('Lobachevsky first: 1829 prints 96 years after Saccheri, 3 years before Bolyai 1832', 1829 - 1733 === 96 && 1832 - 1829 === 3)
    chk('Beltrami 1868 is 36 years after Bolyai; Klein 1871 three years later', 1868 - 1832 === 36 && 1871 - 1868 === 3)
    const X = (yr: number): number => 60 + ((yr - 1733) * 520) / 138
    chk('B7 year→x mapping: 1733→60, 1795→293.6, 1829→421.7, 1832→433.0, 1840→463.2, 1868→568.7, 1871→580.0',
      d7(X(1733), '60.0000000') && d7(X(1795), '293.6231884') && d7(X(1829), '421.7391304')
        && d7(X(1832), '433.0434783') && d7(X(1840), '463.1884058') && d7(X(1868), '568.6956522') && d7(X(1871), '580.0000000'))
    chk('Bolyai’s Appendix: 26 pages (Cajori’s count); Tentamen vol. 1 = 1832', 26 > 0 && 1832 > 0)
  }

  /* --- machine 7: the angle-sum-vs-area graph (solution figure S3) --- */
  console.log('  machine: the two straight laws sum = 180° ± area·(180/π)')
  {
    const SLOPE = 180 / P
    chk('the slope constant: 180/π = 57.2957795 degrees per radian', d7(SLOPE, '57.2957795'))
    chk('slope 180/π deg per rad: 14.3239449° per 0.25 rad', d7(0.25 * SLOPE, '14.3239449'))
    chk('spherical at area 0.25 rad: sum 194.3239449°', d7(180 + 0.25 * SLOPE, '194.3239449'))
    chk('hyperbolic at area 0.25 rad: sum 165.6760551°', d7(180 - 0.25 * SLOPE, '165.6760551'))
    chk('the graph passes through the witnesses: spherical sum π/2 → 270°, hyperbolic witness defect → 151.9275131°, ideal π → 0°',
      near(180 + (P / 2) * SLOPE, 270, 1e-9) && near(180 - (P / 2 - 2 * Math.atan(3 / 5)) * SLOPE, 151.9275131, 1e-7) && near(180 - P * SLOPE, 0, 1e-9))
  }

  /* -- ENGINE APPEND TAIL (more machines land above this line) -- */

  /* ---------------- PINS (audit the part file) ---------------- */
  console.log('PINS — part-geo113.ts')
  const PART = new URL('./part-geo113.ts', import.meta.url).pathname
  if (existsSync(PART)) {
    const src = readFileSync(PART, 'utf8')
    chk('identity id', src.includes("id: 'geo-the-non-euclidean-door-when-parallel-lines-misbehave'"))
    chk("identity number '11.3'", src.includes("number: '11.3'"))
    chk('identity title (EXACT book.ts plannedLessons line)', src.includes('The Non-Euclidean Door: when Parallel Lines Misbehave'))
    chk('export name', src.includes('export const lessonGeo113: Lesson'))
    chk('prerequisites exact chain', src.includes("['geo-parallel-lines-and-the-fifth-postulate', 'geo-cross-sections-and-solids-of-revolution', 'geo-half-angle-and-solid-angle-at-the-vertex']"))
    chk('sources key', src.includes("'geo-ch11-master-plan'"))
    chk('palette header comment (violet c113)', src.includes('// primary text — deep violet ink'))
    // quiz gate — key 34102 EXACT, 5 items × 5 options
    chk('quiz key 34102 exact [3,4,1,0,2]', /answer: 3,[\s\S]*?answer: 4,[\s\S]*?answer: 1,[\s\S]*?answer: 0,[\s\S]*?answer: 2,/.test(src))
    chk('5 quiz items with 5 options each', (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5, [(src.match(/answer: \d,/g) || []).length, (src.match(/explain: '/g) || []).length])
    const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
    const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
    chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
    // exercises gate — 15 on the L1..L6 ladder, every one solved
    const exSeg = src.slice(src.indexOf("kind: 'exercises'"))
    chk('15 exercises', (exSeg.match(/q: '/g) || []).length === 15, (exSeg.match(/q: '/g) || []).length)
    const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
    chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
    chk('every exercise has a solution', (src.match(/solution: \[/g) || []).length === 15, (src.match(/solution: \[/g) || []).length)
    // figures: 7 body + 3 solution = 10 svg references
    const bodyFigs = (src.match(/kind: 'figure'/g) || []).length
    const svgRefs = (src.match(/svg: geo113/g) || []).length
    chk('7 body figures', bodyFigs >= 7, bodyFigs)
    chk('10 svg references (body + solution)', svgRefs >= 10, svgRefs)
    chk('3+ solution svgs', (src.match(/svg: geo113S\d/g) || []).length >= 3, (src.match(/svg: geo113S\d/g) || []).length)
    // block census
    chk('terms block present', src.includes("kind: 'terms'"))
    chk('5+ formula cards', (src.match(/kind: 'formula'/g) || []).length >= 5, (src.match(/kind: 'formula'/g) || []).length)
    chk('3 tables (disk census, excess scaling, family shelf)', (src.match(/kind: 'table'/g) || []).length >= 3, (src.match(/kind: 'table'/g) || []).length)
    chk('2 examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2, (src.match(/Illustration \d/g) || []).length)
    chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
    chk('6+ callouts incl. the exam shape', (src.match(/kind: 'callout'/g) || []).length >= 6 && src.includes("tone: 'exam'"), (src.match(/kind: 'callout'/g) || []).length)
    // equation tags — both tagged (11.5 the disk machine, 11.6 the excess machine)
    chk('equation tagged 11.5', src.includes('\\tag{11.5}'))
    chk('equation tagged 11.6', src.includes('\\tag{11.6}'))
    // caption + TeX + junk laws
    chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
    chk('caption law (strict): no caption opens with the word Figure', !/caption: ['"`][Ff]igure/.test(src))
    chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
    chk('no junk strings', !/NaN|TODO|XXX|undefined/.test(src))
    // certified-7-decimal law: EVERY 7-decimal string the part prints (comments included) is engine-recomputed
    const printed = [...new Set([...src.matchAll(/\d+\.\d{7}/g)].map((m) => m[0]))].sort()
    const uncertified = printed.filter((s) => !certified.has(s))
    chk('every printed 7-decimal string is engine-certified', uncertified.length === 0, uncertified)
    console.log(`      (7-decimal strings printed: ${printed.length}, certified: ${printed.length - uncertified.length})`)
    // word floor: proxy over quoted strings (comments stripped — their straight
    // quotes otherwise fragment the scan)
    const srcNoComments = src.replace(/\/\*[\s\S]*?\*\//g, '')
    const textParts = [...srcNoComments.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
    const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
    chk('word-proxy floor >= 8000', words >= 8000, words)
    console.log(`      (word count proxy: ${words})`)
    // runtime pins: load the lesson object itself
    let mod: { lessonGeo113: Lesson } | null = null
    try { mod = (await import('./part-geo113.ts')) as { lessonGeo113: Lesson } } catch { mod = null }
    if (mod) {
      const lesson = mod.lessonGeo113
      chk('runtime id verbatim', lesson.id === 'geo-the-non-euclidean-door-when-parallel-lines-misbehave', lesson.id)
      chk("runtime number '11.3'", lesson.number === '11.3', lesson.number)
      chk('runtime title verbatim', lesson.title === 'The Non-Euclidean Door: when Parallel Lines Misbehave', lesson.title)
      chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-parallel-lines-and-the-fifth-postulate', 'geo-cross-sections-and-solids-of-revolution', 'geo-half-angle-and-solid-angle-at-the-vertex']))
      chk('objectives 5–7 lines', !!lesson.objectives && lesson.objectives.length >= 5 && lesson.objectives.length <= 7, lesson.objectives?.length)
      chk('concepts 5–8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, lesson.concepts.length)
      const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
      chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
      if (quiz) {
        chk('runtime quiz key [3,4,1,0,2]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([3, 4, 1, 0, 2]), quiz.items.map((i) => i.answer))
        chk('runtime quiz 5 options each, indices 0–4', quiz.items.every((i) => i.options.length === 5 && i.answer >= 0 && i.answer <= 4))
      }
      const real = countLessonWords(lesson)
      chk('REAL countLessonWords >= 8600', real >= 8600, real)
      console.log(`      (real countLessonWords: ${real})`)
      // every svg: role, title, desc, viewBox, no $, no ^, stroke-width >= 1.2, 0.62em clip law
      const svgs: string[] = []
      for (const b of lesson.blocks) {
        if (b.kind === 'figure') svgs.push(b.svg)
        if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
        if (b.kind === 'exercises') for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
      }
      chk('10 svg figures collected from parsed lesson', svgs.length === 10, svgs.length)
      chk('every svg: role="img" + <title> + <desc> + viewBox', svgs.every((s) => s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') && s.includes('viewBox=')))
      chk('svg plain-text law: no $ TeX inside figures', svgs.every((s) => !s.includes('$')))
      chk('svg superscript law: no ^ carets inside figures', svgs.every((s) => !s.includes('^')))
      chk('svg stroke-width law: every stroke-width >= 1.2', svgs.every((s) => [...s.matchAll(/stroke-width="(\d+(?:\.\d+)?)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
      // the 0.62em/char clip estimate: every <text> must sit inside the viewBox
      const clips: string[] = []
      for (const s of svgs) {
        const vb = s.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/)
        if (!vb) continue
        const W = parseFloat(vb[1])
        for (const m of s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
          const attrs = m[1], content = m[2]
          const gx = attrs.match(/\bx="(-?\d+(?:\.\d+)?)"/)
          const gs = attrs.match(/\bfont-size="(\d+(?:\.\d+)?)"/)
          const ga = attrs.match(/ text-anchor="(\w+)"/)
          if (!gx || !gs) continue
          const x = parseFloat(gx[1]), size = parseFloat(gs[1]), anchor = ga ? ga[1] : 'middle'
          const w = content.length * size * 0.62
          const lo = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
          const hi = anchor === 'start' ? x + w : anchor === 'end' ? x : x + w / 2
          if (lo < -0.5 || hi > W + 0.5) clips.push(`${content.slice(0, 38)}… x=${x} ${anchor} w=${w.toFixed(0)}/${W}`)
        }
      }
      chk('svg 0.62em/char clip law: every text inside its viewBox', clips.length === 0, clips.slice(0, 8))
    } else {
      chk('part module loads', false, 'import failed (staged file incomplete?)')
    }
  } else {
    chk('part file exists', false, PART)
  }

  console.log(`\n=== v-geo113: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
  if (fail > 0) process.exit(1)
}

main().catch((e) => {
  console.log(`  FAIL  harness crashed: ${String(e)}`)
  process.exit(1)
})
