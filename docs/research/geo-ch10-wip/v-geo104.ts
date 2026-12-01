import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * v-geo104.ts — verify-first ENGINE + PIN harness for GEO lesson 10.4
 * "Spheres, Hemispheres and Combinations of Solids" (RUN 141, seat D).
 *
 * ENGINE: recomputes EVERY pinned number of the 10.4 block by brute force
 * (true π; the engine wins over any spec typo — the toy TSA and the tent
 * volume are the two the spec itself marks ENGINE WINS).
 * PINS: audit the part file — identity, quiz key [2,3,4,1,0], census,
 * word floor, figure laws, caption law, TeX double-backslash law.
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
const near = (x: number, target: number, tol = 5e-7): boolean => Math.abs(x - target) < tol
const f7 = (x: number): string => x.toFixed(7)

/* ---------------- ENGINE (pure math) ---------------- */
console.log('ENGINE — 10.4 sphere machines (true π)')
const P = Math.PI
{
  // sphere r = 14 — the census anchor
  const SA = 4 * P * 14 * 14 // 784π
  const V = (4 / 3) * P * 14 * 14 * 14 // 10976π/3
  chk('sphere r=14 SA = 784π = 2463.0086404', near(SA, 2463.0086404) && f7(SA) === '2463.0086404', f7(SA))
  chk('sphere r=14 V = 10976π/3 = 11494.0403219', near(V, 11494.0403219) && f7(V) === '11494.0403219', f7(V))
  chk('sphere r=14: 14³ = 2744 and 4×2744/3·π shape', 14 ** 3 === 2744 && near((4 * 2744 * P) / 3, V, 1e-9))
  // the 22/7 quick-check canon, named honestly with its error
  const cSA = 784 * (22 / 7)
  const cV = (4 / 3) * (22 / 7) * 2744
  chk('22/7 canon SA = 2464 exact', cSA === 2464, cSA)
  chk('22/7 canon V = 34496/3 = 11498.6666667', near(cV, 11498.6666667) && near(3 * cV, 34496, 1e-9), f7(cV))
  chk('canon SA error = 2464 − 784π = 0.9913596 (over)', near(2464 - 784 * P, 0.9913596), f7(2464 - 784 * P))
  chk('canon V error = 11498⅔ − 11494.0403219 = 4.6263447 (over)', near(34496 / 3 - (10976 * P) / 3, 4.6263447), f7(34496 / 3 - (10976 * P) / 3))
  // the great-circle sanity: the skin costs exactly four great circles
  const gc = P * 14 * 14 // one great disc = 196π
  chk('great circle r=14 = 196π = 615.7521601', near(gc, 615.7521601), f7(gc))
  chk('4 × great circle = sphere skin (exact identity)', 4 * gc === SA)
  chk('great circumference r=14 = 28π = 87.9645943', near(28 * P, 87.9645943), f7(28 * P))
}
{
  // hemisphere r = 6 — three measures + the face census
  const r = 6
  const V = (2 / 3) * P * r ** 3
  const CSA = 2 * P * r * r
  const flat = P * r * r
  const TSA = CSA + flat
  chk('hemi r=6 V = 144π = 452.3893421', near(V, 452.3893421) && f7(V) === '452.3893421', f7(V))
  chk('hemi r=6 CSA = 72π = 226.1946711', near(CSA, 226.1946711), f7(CSA))
  chk('hemi r=6 flat face = 36π = 113.0973355', near(flat, 113.0973355), f7(flat))
  chk('hemi r=6 TSA = 108π = 339.2920066', near(TSA, 339.2920066), f7(TSA))
  chk('hemi TSA census: 72π + 36π = 108π (exact)', near(2 * P * 36 + P * 36, 108 * P, 1e-9) && 72 + 36 === 108)
  chk('hemi V is half the sphere\u2019s: (2/3)r³ = half of (4/3)r³', near(V, 0.5 * (4 / 3) * P * 216, 1e-12))
}
{
  // the Archimedes certificate — sphere vs circumscribing cylinder, R = 3 witness
  const R = 3
  const Vs = (4 / 3) * P * R ** 3
  const Vc = P * R * R * 2 * R
  const Ss = 4 * P * R * R
  const TSAc = 2 * P * R * (2 * R) + 2 * (P * R * R)
  chk('R=3: V sphere = 36π = 113.0973355', near(Vs, 113.0973355), f7(Vs))
  chk('R=3: V cyl = 54π = 169.6460033', near(Vc, 169.6460033), f7(Vc))
  chk('R=3: SA sphere = 36π and TSA cyl = 54π (same numbers)', near(Ss, 113.0973355) && near(TSAc, 169.6460033))
  chk('R=3: 3 × V sphere = 2 × V cyl (ratio 2:3 EXACT)', 3 * Vs === 2 * Vc)
  chk('R=3: 3 × SA sphere = 2 × TSA cyl (ratio 2:3 EXACT)', 3 * Ss === 2 * TSAc)
  // the certificate is general in R: verify at R = 1, 2, 5, 7 by brute force
  for (const R of [1, 2, 5, 7]) {
    const vs = (4 / 3) * P * R ** 3, vc = 2 * P * R ** 3
    const ss = 4 * P * R * R, tsc = 6 * P * R * R
    chk(`certificate at R=${R}: 3·Vs = 2·Vc and 3·Ss = 2·TSAc`, near(3 * vs, 2 * vc, 1e-9) && near(3 * ss, 2 * tsc, 1e-9))
  }
}

{
  // combinations: capsule r=3 h=10, toy (cone r3 h5 on hemi r3), tent (cyl r3 h5 + cone r3 h4 l5)
  const capsuleV = P * 9 * 10 + 2 * ((2 / 3) * P * 27) // 90π + 36π
  chk('capsule V = 126π = 395.8406744', near(capsuleV, 395.8406744) && f7(capsuleV) === '395.8406744', f7(capsuleV))
  chk('capsule parts: 90π = 282.7433388 and 36π = 113.0973355', near(90 * P, 282.7433388) && near(36 * P, 113.0973355))
  const capsuleT = 2 * P * 3 * 10 + 2 * (2 * P * 9) // 60π + 36π
  chk('capsule TSA = 96π = 301.5928947', near(capsuleT, 301.5928947) && f7(capsuleT) === '301.5928947', f7(capsuleT))
  chk('capsule wall 60π = 188.4955592', near(60 * P, 188.4955592))
  chk('capsule naive audit: 132π − 36π = 96π (exact π-multiples)', 132 - 36 === 96 && near(132 * P - 36 * P, 96 * P, 1e-9))
  const toyV = (1 / 3) * P * 9 * 5 + (2 / 3) * P * 27 // 15π + 18π
  chk('toy V = 33π = 103.6725576', near(toyV, 103.6725576) && f7(toyV) === '103.6725576', f7(toyV))
  chk('toy parts: 15π = 47.1238898 and 18π = 56.5486678', near(15 * P, 47.1238898) && near(18 * P, 56.5486678))
  const l34 = Math.sqrt(34)
  chk('toy slant l = √34 = 5.8309519', f7(l34) === '5.8309519', f7(l34))
  chk('toy cone skin 3√34π = 54.9554269', near(3 * l34 * P, 54.9554269), f7(3 * l34 * P))
  const toyT = (18 + 3 * l34) * P
  chk('toy TSA = π(18+3√34) = 111.5040947 (ENGINE WINS over spec\u2019s 111.5003714)', f7(toyT) === '111.5040947', f7(toyT))
  chk('toy naive audit: π(36+3√34) − 18π = π(18+3√34)', near((36 + 3 * l34) * P - 18 * P, toyT, 1e-9))
  chk('toy naive closed-sum π(36+3√34) = 168.0527624', near((36 + 3 * l34) * P, 168.0527624), f7((36 + 3 * l34) * P))
  const tentV = P * 9 * 5 + (1 / 3) * P * 9 * 4 // 45π + 12π
  chk('tent V = 57π = 179.0707813 (ENGINE WINS over spec\u2019s 179.0697180)', f7(tentV) === '179.0707813', f7(tentV))
  chk('tent parts: 45π = 141.3716694 and 12π = 37.6991118', near(45 * P, 141.3716694) && near(12 * P, 37.6991118))
  chk('tent slant l = 5 exact (3-4-5)', 3 * 3 + 4 * 4 === 5 * 5)
  const tentC = 2 * P * 3 * 5 + P * 3 * 5 // 30π + 15π
  chk('tent canvas = 45π = 141.3716694 (and 30π, 15π parts)', f7(tentC) === '141.3716694' && near(30 * P, 94.2477796) && near(15 * P, 47.1238898), f7(tentC))
}
{
  // the joined-cubes trap
  chk('cube side 4: V = 64, SA = 96', 4 ** 3 === 64 && 6 * 16 === 96)
  chk('naive 192; two hidden 4×4 faces = 32 die; 192 − 32 = 160', 2 * 96 === 192 && 2 * 16 === 32 && 192 - 32 === 160)
  chk('cuboid 8×4×4: TSA = 2(32 + 32 + 16) = 160', 2 * (8 * 4 + 8 * 4 + 4 * 4) === 160)
  chk('per-cube audit: 5 × 16 + 5 × 16 = 160', 5 * 16 + 5 * 16 === 160)
  chk('joined V = 128 (volume adds)', 64 + 64 === 128)
  chk('three cubes in a row: 288 − 64 = 224', 3 * 96 - 2 * 32 === 224)
}
{
  // conservation + displacement
  chk('4.2³ = 74.088 (exact in decimal; float-true to 1e-9)', near(4.2 ** 3, 74.088, 1e-9), 4.2 * 4.2 * 4.2)
  chk('×4/3 = 98.784 (exact in decimal; float-true to 1e-9)', near((4 / 3) * 74.088, 98.784, 1e-9), (4 / 3) * 74.088)
  const h = 98.784 / 36
  chk('h = 98.784/36 = 2.744 EXACT', h === 2.744, h)
  chk('round-trip: 36π × 2.744 = 98.784π', near(36 * P * 2.744, 98.784 * P, 1e-9))
  chk('melt sphere V = 98.784π = 310.3390887', near(98.784 * P, 310.3390887), f7(98.784 * P))
  const rise = (36 * P) / 400
  chk('water rise = 36π/400 = 0.09π = 0.2827433', f7(rise) === '0.2827433', f7(rise))
  chk('rise in π-form: 0.09π', near(0.09 * P, 0.2827433), f7(0.09 * P))
}
{
  // ratio laws + inverse ladder
  chk('radii 2:3 → skins 4:9 and flesh 8:27 (exact integer ratios)', 2 * 2 === 4 && 3 * 3 === 9 && 2 * 2 * 2 === 8 && 3 * 3 * 3 === 27)
  chk('witness quantities: 16π = 50.2654825, 36π = 113.0973355, 32π/3 = 33.5103216', near(16 * P, 50.2654825) && near(36 * P, 113.0973355) && near((32 * P) / 3, 33.5103216))
  chk('ratio census r=1: 4π = 12.5663706, 4π/3 = 4.1887902', near(4 * P, 12.5663706) && near((4 * P) / 3, 4.1887902))
  chk('inverse ladder: SA 1:2 → r 1:√2 → V 1:2√2', near(Math.SQRT2, 1.4142136) && f7(2 * Math.SQRT2) === '2.8284271' && f7(1 / (2 * Math.SQRT2)) === '0.3535534')
  chk('ladder witness: (1/√2)² = 1/2 and (1/√2)³ = 1/(2√2)', near(1 / Math.SQRT2 ** 2, 0.5, 1e-12) && near(1 / Math.SQRT2 ** 3, 1 / (2 * Math.SQRT2), 1e-12))
  chk('ladder witness quantities: 32π = 100.5309649, 64√2π/3 = 94.7815027', near(32 * P, 100.5309649) && near((64 * Math.SQRT2 * P) / 3, 94.7815027))
  chk('general rung: SA 1:3 → V 1:3√3 = 5.1961524', f7(3 * Math.sqrt(3)) === '5.1961524' && f7(Math.sqrt(3)) === '1.7320508')
}
{
  // exercise-set values (L1–L6)
  chk('E1 r=7: SA 196π = 615.7521601', f7(196 * P) === '615.7521601', f7(196 * P))
  chk('E1 r=7: V 1372π/3 = 1436.7550402', f7((1372 * P) / 3) === '1436.7550402', f7((1372 * P) / 3))
  chk('E1 22/7 canon: SA 616 (over 0.2478399), V 4312/3 = 1437⅓ (over 0.5782931)', 616 - 196 * P > 0 && near(616 - 196 * P, 0.2478399) && near(4312 / 3 - (1372 * P) / 3, 0.5782931), [f7(616 - 196 * P), f7(4312 / 3 - (1372 * P) / 3)])
  chk('E2 hemi r=2: V 16π/3 = 16.7551608, CSA 8π = 25.1327412, TSA 12π = 37.6991118, disc 4π = 12.5663706', f7((16 * P) / 3) === '16.7551608' && f7(8 * P) === '25.1327412' && f7(12 * P) === '37.6991118' && f7(4 * P) === '12.5663706')
  chk('E3 d=10 r=5: V 500π/3 = 523.5987756, SA 100π = 314.1592654; d-plug errors ×4 and ×8', f7((500 * P) / 3) === '523.5987756' && f7(100 * P) === '314.1592654' && 4 * 100 * P === 400 * P && 8 * ((500 * P) / 3) === (4000 * P) / 3)
  chk('E5 hemi r=10: V 2000π/3 = 2094.3951024, TSA 300π = 942.4777961, dome 200π, disc 100π', f7((2000 * P) / 3) === '2094.3951024' && f7(300 * P) === '942.4777961' && f7(200 * P) === '628.3185307' && f7(100 * P) === '314.1592654')
  chk('E6 tank 10×10 marble r=2: V 32π/3 = 33.5103216, rise 8π/75 = 0.3351032', f7((32 * P) / 3) === '33.5103216' && f7((32 * P) / 300) === '0.3351032', f7((32 * P) / 300))
  chk('E10 R=5: Vcyl 250π = 785.3981634, TSAcyl 150π = 471.2388980, Vsph 500π/3 = 523.5987756, SAsph 100π = 314.1592654', f7(250 * P) === '785.3981634' && f7(150 * P) === '471.2388980' && near(3 * ((500 * P) / 3), 2 * (250 * P), 1e-9) && near(3 * (100 * P), 2 * (150 * P), 1e-9))
  chk('E11 rise hemi r=6: 144π/400 = 0.36π = 1.1309734 (= 4 × the 0.09π rise)', f7((144 * P) / 400) === '1.1309734' && f7(0.36 * P) === '1.1309734' && near((144 * P) / 400, 4 * 0.09 * P, 1e-9))
  chk('E13 polish: 2 × 96π = 192π = 603.1857895', f7(192 * P) === '603.1857895', f7(192 * P))
  chk('E14 band law endpoints: h=2R → 4πR², h=R → 2πR² (identities); band R=5 h=2 → 20π = 62.8318531', near(2 * P * 5 * 10, 4 * P * 25, 1e-9) && near(2 * P * 5 * 5, 2 * P * 25, 1e-9) && f7(20 * P) === '62.8318531')
  chk('E15 chain: overflow 36π = 113.0973355; cylinder r=2 → h = 36π/4π = 9 EXACT', near(36 * P, 113.0973355) && 36 / 4 === 9)
  chk('great disc r=14 = 196π and 22/7 canon disc 616 — over by 0.2478399', near(196 * P, 615.7521601) && near(616 - 196 * P, 0.2478399))
  chk('22/7 itself: 3.1428571…, over π by 0.0012645', f7(22 / 7) === '3.1428571' && near(22 / 7 - P, 0.0012645), f7(22 / 7 - P))
}

/* -- ENGINE APPEND TAIL (more machines land above this line) -- */

/* ---------------- PINS (audit the part file) ---------------- */
console.log('PINS — part-geo104.ts')
const PART = new URL('./part-geo104.ts', import.meta.url).pathname
if (existsSync(PART)) {
  const src = readFileSync(PART, 'utf8')
  chk('identity id', src.includes("id: 'geo-spheres-hemispheres-and-combinations-of-solids'"))
  chk("identity number '10.4'", src.includes("number: '10.4'"))
  chk('identity title', src.includes('Spheres, Hemispheres and Combinations of Solids'))
  chk('export name', src.includes('export const lessonGeo104: Lesson'))
  chk('prerequisites exact chain', src.includes("['geo-prisms-and-cylinders', 'geo-pyramids-cones-and-frustums', 'geo-cross-sections-and-solids-of-revolution']"))
  chk('sources key', src.includes("'geo-ch10-master-plan'"))
  chk('concepts census (all 7)', ['sphere', 'hemisphere', 'circumscribing cylinder', 'Archimedes certificate', 'combination of solids', 'volume conservation', 'displacement'].every((k) => src.includes(`'${k}'`)))
  chk('palette header comment', src.includes('// mid rose — axes, shapes, structure'))
  chk('quiz key [2,3,4,1,0]', /answer: 2,[\s\S]*?answer: 3,[\s\S]*?answer: 4,[\s\S]*?answer: 1,[\s\S]*?answer: 0,/.test(src))
  chk('5 quiz items with 5 options each', (src.match(/kind: 'quiz'/g) || []).length === 1 && (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
  const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
  const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
  chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
  chk('15 exercises', (src.slice(src.indexOf("kind: 'exercises'")).match(/q: '/g) || []).length === 15, (src.slice(src.indexOf("kind: 'exercises'")).match(/q: '/g) || []).length)
  const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
  chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
  chk('every exercise has a solution', (src.match(/solution: \[/g) || []).length === 15)
  const svgAll = (src.match(/svg: geo104/g) || []).length
  const svgSol = (src.match(/svg: geo104Sol/g) || []).length
  chk('10 body figures + 4 solution figures', (src.match(/kind: 'figure'/g) || []).length === 10 && svgAll === 14 && svgSol === 4, [(src.match(/kind: 'figure'/g) || []).length, svgAll, svgSol])
  chk('svg law: helper ships role + title + desc', src.includes('role="img"') && src.includes('<title>') && src.includes('<desc>'))
  chk('terms block present', src.includes("kind: 'terms'"))
  chk('formula cards present (4+)', (src.match(/kind: 'formula'/g) || []).length >= 4, (src.match(/kind: 'formula'/g) || []).length)
  chk('table present (2+)', (src.match(/kind: 'table'/g) || []).length >= 2, (src.match(/kind: 'table'/g) || []).length)
  chk('equation with tag 10.4', /\\tag\{10\.4\}/.test(src))
  chk('2+ examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2)
  chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2)
  chk('exam-shape callout present', /tone: 'exam'/.test(src))
  chk('engine-wins values shipped (toy TSA, tent V)', src.includes('111.5040947') && src.includes('179.0707813'))
  chk('22/7 honesty note shipped', src.includes('2464') && src.includes('11498.6666667'))
  chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
  chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
  chk('no junk strings', !/NaN|TODO|XXX/.test(src) && !/undefined/.test(src))
  // word floor: strip code roughly, count words in single-quoted strings
  const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
  const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
  chk('word floor >= 8000 (proxy)', words >= 8000, words)
  console.log(`      (word count proxy: ${words})`)
} else {
  chk('part file exists', false, PART)
}

console.log(`\n=== v-geo104: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
if (fail > 0) process.exit(1)
