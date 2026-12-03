import { existsSync, readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-geo112.ts — verify-first ENGINE + PIN harness for GEO lesson 11.2
 * "Hilbert’s Axioms: the Full Rulebook" (chapter 11, seat geo112).
 *
 * ENGINE: recomputes EVERY pinned number of the 11.2 block by brute force —
 * the axiom-group census arithmetic (1902 Townsend listing 7 + 5 + 1 + 6 + 1
 * = 20; modern regrouping 8 + 4 + 6 + 1 + 2 = 21; the split/delete/completeness
 * ledger 20 + 1 − 1 + 1 = 21 and the cancellation 7 + 5 = 12 = 8 + 4; the
 * enumerated axiom labels I.1–I.7, II.1–II.5, IV.1–IV.6), the Pasch geometry
 * on all three drawn witnesses (entry betweenness, the exit parameter t and
 * point, the shut-door parameter s — 1.4090909, 1.3, 0.5 — and the reversed
 * witness where the exit lands on the midpoint of BC), the Archimedean ladder
 * (minimal n = floor(B/s) + 1 at s = 1, 0.5, 2 against B = 7.3; the bound
 * line at x = 537.2 against the 8th rung at 582), the congruence transports
 * (B5’s rotated triangle and ghost, S3’s 120-160-200 copy — rotation
 * preserves what IV.1 and IV.4 lay off), the arithmetic model Ω (2 = 1 + 1,
 * (√2)² = 2, incidence as algebra, the finite-depth enumeration that makes
 * Ω countable, sampled minimal polynomials backing the π-absence flag), the
 * B2/B3/B6/B9 bar-and-midpoint drawing arithmetic, and the timeline
 * arithmetic (1482 print, c. 300 BC, 1882 Pasch, 1899 Grundlagen, 1900
 * French completeness, 1902 Townsend + Moore, 1903 second edition).
 * The engine wins over the prose: any witness the part prints that the
 * recomputation disagrees with is fixed in the part, not in the engine.
 *
 * PINS: audit part-geo112.ts behind an existsSync guard (staged-seat
 * tolerant) — identity verbatim, quiz key 12043 exact ([1,2,0,4,3]), 15
 * exercises on the L1..L6 ladder all solved, ≥ 8 body figures with ≥ 3
 * solution SVGs, terms + ≥ 5 formula cards + ≥ 3 tables + ≥ 2 illustrations
 * + ≥ 2 derivations + ≥ 6 callouts incl. the exam shape, both equation tags
 * (11.3 the census, 11.4 the model), caption law, TeX double-backslash law,
 * junk strings (string-aware: prose may say “undefined terms”; code may not
 * leak the token), the certified-7-decimal law (every 7-decimal string the
 * part prints must be engine-certified), word floors (proxy ≥ 8000 and the
 * REAL countLessonWords ≥ 8600), and parsed-object deep audits incl. the
 * 0.62em/char clip law on every <text> of every figure.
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
const d7 = (x: number, s: string): boolean => x.toFixed(7) === s
const certified = new Set<string>()
const cert = (x: number): void => {
  certified.add(x.toFixed(7))
  certified.add(Math.abs(x).toFixed(7))
}

const main = async (): Promise<void> => {
  /* ---------------- ENGINE (pure math) ---------------- */
  console.log('ENGINE — 11.2 census, Pasch, ladder, transports, model Ω')

  {
    // the 1902 Townsend census: read as I, 1–7; II, 1–5; III; IV, 1–6; V
    const c1902 = [7, 5, 1, 6, 1]
    chk('1902 group counts are [7, 5, 1, 6, 1]', JSON.stringify(c1902) === JSON.stringify([7, 5, 1, 6, 1]))
    chk('census total 7 + 5 + 1 + 6 + 1 = 20', c1902.reduce((a, b) => a + b, 0) === 20)
    chk('running sum lands 12, 13, 19, 20', [7, 12, 13, 19, 20].every((v, i) => c1902.slice(0, i + 1).reduce((a, b) => a + b, 0) === v))
    chk('enumerated labels I.1–I.7 number 7', Array.from({ length: 7 }, (_, i) => `I.${i + 1}`).length === 7)
    chk('enumerated labels II.1–II.5 number 5', Array.from({ length: 5 }, (_, i) => `II.${i + 1}`).length === 5)
    chk('enumerated labels IV.1–IV.6 number 6', Array.from({ length: 6 }, (_, i) => `IV.${i + 1}`).length === 6)
    chk('with the completeness remark: 20 + 1 = 21', c1902.reduce((a, b) => a + b, 0) + 1 === 21)
  }
  {
    // the modern regrouping and its ledger
    const modern = [8, 4, 6, 1, 2]
    chk('modern group counts are [8, 4, 6, 1, 2]', JSON.stringify(modern) === JSON.stringify([8, 4, 6, 1, 2]))
    chk('modern total 8 + 4 + 6 + 1 + 2 = 21', modern.reduce((a, b) => a + b, 0) === 21)
    chk('incidence split: 7 + 1 = 8', 7 + 1 === 8)
    chk('order deletion: 5 − 1 = 4 (Moore 1902)', 5 - 1 === 4)
    chk('cancellation: 7 + 5 = 12 = 8 + 4', 7 + 5 === 12 && 8 + 4 === 12)
    chk('ledger: 20 + 1 (split) − 1 (delete) + 1 (completeness) = 21', 20 + 1 - 1 + 1 === 21)
    chk('group III/IV swap: both registers carry 1 parallel + 6 congruence', 1 + 6 === 6 + 1)
  }
  {
    // Pasch witness 1 — the drawn lesson triangle
    const A: [number, number] = [100, 320], B: [number, number] = [520, 320], C: [number, number] = [300, 90]
    const px = 210
    chk('entry P(210, 320) is genuine betweenness: 100 < 210 < 520', A[0] < px && px < B[0])
    const t = (px - A[0]) / (C[0] - A[0]) // (210−100)/200
    chk('AC exit parameter t = 0.55', d7(t, '0.5500000') && near(t, 0.55))
    const Qy = A[1] + t * (C[1] - A[1]) // 320 − 230·0.55
    chk('exit point Q = (210, 193.5) — computed, not sketched', d7(Qy, '193.5000000') && near(Qy, 193.5))
    chk('t strictly inside the side: 0 < 0.55 < 1', 0 < t && t < 1)
    const sBC = (B[0] - px) / (B[0] - C[0]) // 310/220
    chk('LINE BC door: s = 310/220 = 1.4090909 > 1 — beyond C, shut', d7(sBC, '1.4090909') && sBC > 1)
    chk('the LINE BC crossing point is B + s(C−B) at that s', near(B[0] + sBC * (C[0] - B[0]), px))
    // the companion teal line ℓ′: enters at 380, exits ON side BC at its midpoint
    chk('entry P′(380, 320) is genuine betweenness: 100 < 380 < 520', A[0] < 380 && 380 < B[0])
    const Qx = (B[0] + C[0]) / 2, Qy2 = (B[1] + C[1]) / 2
    chk('the BC midpoint exit Q′ = (410, 205)', d7(Qx, '410.0000000') && d7(Qy2, '205.0000000') && near(Qx, 410) && near(Qy2, 205))
    // ℓ′ meets LINE AC at parameter t2 — solve 380 + 30u = 100 + 200t, 320 − 115u = 320 − 230t
    const t2 = (380 - 100) / (200 - 30 * 2) // from 115u = 230t ⇒ u = 2t: 380 + 60t = 100 + 200t
    chk('ℓ′ crosses LINE AC at t = 2 — beyond C, that door shut too', near(t2, 2) && t2 > 1)
    cert(t); cert(Qy); cert(sBC); cert(Qx); cert(Qy2)
  }
  {
    // Pasch witness 2 — the L3 exercise triangle (doors computed fresh)
    const A: [number, number] = [80, 360], B: [number, number] = [560, 360], C: [number, number] = [320, 120]
    const px = 248
    chk('witness 2 entry: 80 < 248 < 560', A[0] < px && px < B[0])
    const t = (px - A[0]) / (C[0] - A[0]) // 168/240
    chk('witness 2: t = 168/240 = 0.7 exactly', near(t, 0.7) && 168 / 240 === 0.7)
    const Q: [number, number] = [px, A[1] + t * (C[1] - A[1])]
    chk('witness 2: exit Q = (248, 192) on AC', near(Q[1], 192) && 0 < t && t < 1)
    const s = (B[0] - px) / (B[0] - C[0]) // 312/240
    chk('witness 2: s = 312/240 = 1.3 > 1 — the BC door is shut', near(s, 1.3) && 312 / 240 === 1.3 && s > 1)
    chk('witness 2: the shut door’s LINE crossing sits at (248, 48), above C', near(B[1] + s * (C[1] - B[1]), 48) && 48 < C[1])
    cert(t); cert(s)
  }
  {
    // Pasch witness 3 — the L5 exercise triangle (doors reversed)
    const A: [number, number] = [60, 320], B: [number, number] = [540, 320], C: [number, number] = [300, 60]
    const px = 420
    chk('witness 3 entry: 60 < 420 < 540', A[0] < px && px < B[0])
    const t = (px - A[0]) / (C[0] - A[0]) // 360/240
    chk('witness 3: t = 360/240 = 1.5 > 1 — the AC door is shut', near(t, 1.5) && t > 1)
    const s = (B[0] - px) / (B[0] - C[0]) // 120/240
    chk('witness 3: s = 120/240 = 0.5 — exit ON side BC', near(s, 0.5) && 0 < s && s < 1)
    const Q: [number, number] = [B[0] + s * (C[0] - B[0]), B[1] + s * (C[1] - B[1])]
    chk('witness 3: exit at the midpoint (420, 190)', near(Q[0], 420) && near(Q[1], 190))
    cert(t); cert(s)
  }
  {
    // the Archimedean ladder (body figure B7 and the L3 exercise)
    const minimal = (s: number, B: number): number => {
      let n = 0
      let x = 0
      while (x <= B) { x += s; n++ }
      return n
    }
    chk('s = 1, B = 7.3: 7 < 7.3 < 8 → minimal n = 8', 7 < 7.3 && 7.3 < 8 && minimal(1, 7.3) === 8)
    chk('s = 0.5, B = 7.3: 7.0 ≤ 7.3 < 7.5 → minimal n = 15', 7.0 <= 7.3 && 7.3 < 7.5 && minimal(0.5, 7.3) === 15)
    chk('s = 2, B = 7.3: 6 ≤ 7.3 < 8 → minimal n = 4', 6 <= 7.3 && 7.3 < 8 && minimal(2, 7.3) === 4)
    chk('the pattern holds: minimal n = floor(B/s) + 1 in all three cases', minimal(1, 7.3) === Math.floor(7.3 / 1) + 1 && minimal(0.5, 7.3) === Math.floor(7.3 / 0.5) + 1 && minimal(2, 7.3) === Math.floor(7.3 / 2) + 1)
    chk('drawn bound line at x = 70 + 7.3·64 = 537.2', d7(70 + 7.3 * 64, '537.2000000'))
    chk('the 8th rung (x = 582) passes the bound, the 7th (518) does not', 70 + 8 * 64 > 537.2 && 70 + 7 * 64 < 537.2)
    cert(70 + 7.3 * 64)
  }
  {
    // congruence transport — B5’s rotated triangle and its ghost
    const A: [number, number] = [90, 300], B: [number, number] = [260, 300], C: [number, number] = [90, 150]
    const A2: [number, number] = [430, 290]
    const rot = (25 * Math.PI) / 180
    const B2: [number, number] = [A2[0] + 170 * Math.cos(-rot), A2[1] + 170 * Math.sin(-rot)]
    const C2: [number, number] = [A2[0] + 150 * Math.cos((-115 * Math.PI) / 180), A2[1] + 150 * Math.sin((-115 * Math.PI) / 180)]
    const gh: [number, number] = [A[0] + (B2[0] - A2[0]), A[1] + (B2[1] - A2[1])]
    const gc: [number, number] = [A[0] + (C2[0] - A2[0]), A[1] + (C2[1] - A2[1])]
    const dist = (p: [number, number], q: [number, number]): number => Math.hypot(p[0] - q[0], p[1] - q[1])
    chk('B5 original legs: AB = 170, AC = 150 exactly', dist(A, B) === 170 && dist(A, C) === 150)
    chk('B5 copy legs: |A′B′| = 170, |A′C′| = 150 — rotation preserves what IV.1 lays off', near(dist(A2, B2), 170, 1e-6) && near(dist(A2, C2), 150, 1e-6))
    chk('B5 included angles: 90° at A and at A′ (dot products zero)', near((B[0] - A[0]) * (C[0] - A[0]) + (B[1] - A[1]) * (C[1] - A[1]), 0) && near((B2[0] - A2[0]) * (C2[0] - A2[0]) + (B2[1] - A2[1]) * (C2[1] - A2[1]), 0, 1e-6))
    chk('B5 ghost slide: the dashed copy carries the same legs (170, 150)', near(dist(A, gh), 170, 1e-6) && near(dist(A, gc), 150, 1e-6))
  }
  {
    // congruence transport — S3’s 120-160-200 copy
    const A: [number, number] = [80, 300], B: [number, number] = [200, 300], C: [number, number] = [80, 140]
    const A2: [number, number] = [400, 290]
    const B2: [number, number] = [A2[0] + 120 * Math.cos(-Math.PI / 6), A2[1] + 120 * Math.sin(-Math.PI / 6)]
    const C2: [number, number] = [A2[0] + 160 * Math.cos((-120 * Math.PI) / 180), A2[1] + 160 * Math.sin((-120 * Math.PI) / 180)]
    const dist = (p: [number, number], q: [number, number]): number => Math.hypot(p[0] - q[0], p[1] - q[1])
    chk('S3 original: legs 120 and 160, right angle at A', dist(A, B) === 120 && dist(A, C) === 160)
    chk('S3 arithmetic: 120² + 160² = 14400 + 25600 = 40000 = 200²', 120 * 120 + 160 * 160 === 40000 && Math.sqrt(40000) === 200)
    chk('S3 copy: legs laid off at −30° and −120° turn 90°; hypotenuse measures 200', near((B2[0] - A2[0]) * (C2[0] - A2[0]) + (B2[1] - A2[1]) * (C2[1] - A2[1]), 0, 1e-6) && near(dist(B2, C2), 200, 1e-4))
    chk('cos 30° = 0.8660254 (the laid-off leg’s abscissa factor)', d7(Math.cos(Math.PI / 6), '0.8660254'))
    cert(Math.cos(Math.PI / 6)); cert(200)
  }
  {
    // B2’s primitives: the exact midpoint and the twin segments
    const ax = 80, ay = 246, bx = 310, by = 148
    chk('B2 between-point P is the exact midpoint (195, 197)', (ax + bx) / 2 === 195 && (ay + by) / 2 === 197)
    chk('B2 twin segments: both offsets (130, −60), equal drawn lengths √20500', near(Math.hypot(130, 60), Math.sqrt(20500)) && d7(Math.sqrt(20500), '143.1782106'))
    cert(Math.sqrt(20500))
  }
  {
    // the census bars: B3 at 26 px/axiom, B6 at 14 px/axiom, B9’s badges
    const counts = [7, 5, 1, 6, 1]
    chk('B3 bar widths at 26 px/axiom: 182, 130, 26, 156, 26 — drawn widths ARE the counts', JSON.stringify(counts.map((n) => n * 26)) === JSON.stringify([182, 130, 26, 156, 26]))
    chk('B6 bar widths at 14 px/axiom: 98, 70, 14, 84, 14', JSON.stringify(counts.map((n) => n * 14)) === JSON.stringify([98, 70, 14, 84, 14]))
    chk('B6 highlights exactly one amber bar (group III, count 1)', counts[2] === 1)
  }
  {
    // the arithmetic model Ω — spot witnesses and the countability structure
    chk('2 = 1 + 1 ∈ Ω (one addition)', 1 + 1 === 2)
    chk('1/2 ∈ Ω (one division: 1 ÷ 2)', 1 / 2 === 0.5)
    chk('√2 ∈ Ω (one root, ω = 2) and (√2)² = 2 — closed under what built it', near(Math.sqrt(2) ** 2, 2, 1e-12))
    chk('incidence is algebra: (1, 1) and (√2, √2) on x − y = 0; (1, 2) off it', near(1 - 1, 0) && near(Math.sqrt(2) - Math.sqrt(2), 0) && near(1 - 2, -1))
    // finite-depth enumeration: Ω₀ = {1}; each Ωₙ finite ⇒ Ω = ∪Ωₙ countable
    const ops = (set: number[]): number[] => {
      const out = new Set<string>()
      for (const a of set) for (const b of set) {
        if (a + b >= 0) out.add((a + b).toFixed(9))
        out.add((a - b).toFixed(9))
        out.add((a * b).toFixed(9))
        if (b !== 0) out.add((a / b).toFixed(9))
      }
      for (const a of set) if (a >= 0) out.add(Math.sqrt(a).toFixed(9))
      return [...out].map((s) => parseFloat(s))
    }
    const om0 = [1]
    const om1 = ops(om0)
    chk('Ω₁ from 1 is exactly {0, 1, 2} (one operation each)', om1.length === 3 && [0, 1, 2].every((v) => om1.includes(v)))
    const om2 = ops(om1)
    chk('Ω₂ is finite and exactly 9 values: {−2,−1,0,½,1,√2,2,3,4} — each depth finite ⇒ Ω countable', om2.length === 9, om2.length)
    // every sampled element is algebraic — the structural fact behind “π is missing”
    const poly = (coeffs: number[], x: number): number => coeffs.reduce((acc, c) => acc * x + c, 0)
    const r2 = Math.sqrt(2)
    chk('√2 is a root of x² − 2; 1/2 of 2x − 1; 2 of x − 2', near(poly([1, 0, -2], r2), 0, 1e-9) && near(poly([2, -1], 0.5), 0, 1e-9) && near(poly([1, -2], 2), 0, 1e-9))
    chk('1 + √2 is a root of x² − 2x − 1; 2 − √2 of x² − 4x + 2 (algebraic at depth 3)', near(poly([1, -2, -1], 1 + r2), 0, 1e-9) && near(poly([1, -4, 2], 2 - r2), 0, 1e-9))
    cert(r2)
  }
  {
    // the timeline arithmetic
    chk('first printed Elements 1482 → Grundlagen 1899: 417 years of printings', 1899 - 1482 === 417)
    chk('c. 300 BC → 1899: 2199 years ≈ 22 centuries', 1899 + 300 === 2199 && Math.ceil(2199 / 100) === 22)
    chk('Pasch names the rule 1882 — 17 years before the Grundlagen', 1899 - 1882 === 17)
    chk('Moore’s deletion 1902 — within three years of publication (1902 − 1899 = 3)', 1902 - 1899 === 3 && 1902 - 1899 <= 3)
    chk('completeness: French 1900, German text 1903 (second edition)', 1900 - 1899 === 1 && 1903 - 1899 === 4)
  }

  /* -- ENGINE APPEND TAIL (more machines land above this line) -- */

  /* ---------------- PINS (audit the part file) ---------------- */
  console.log('PINS — part-geo112.ts')
  const PART = new URL('./part-geo112.ts', import.meta.url).pathname
  if (existsSync(PART)) {
    const src = readFileSync(PART, 'utf8')
    chk('identity id', src.includes("id: 'geo-hilberts-axioms-the-full-rulebook'"))
    chk("identity number '11.2'", src.includes("number: '11.2'"))
    chk('identity title (EXACT as the part prints it)', src.includes('Hilbert’s Axioms: the Full Rulebook'))
    chk('export name', src.includes('export const lessonGeo112: Lesson'))
    chk('prerequisites exact chain', src.includes("['geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-parallel-lines-and-the-fifth-postulate']"))
    chk('sources key', src.includes("'geo-ch11-master-plan'"))
    chk('palette header comment', src.includes('// mid violet — axiom groups, structure'))
    // quiz gate — key 12043 EXACT, 5 items × 5 options + 5 explains
    chk('quiz key 12043 exact', /answer: 1,[\s\S]*?answer: 2,[\s\S]*?answer: 0,[\s\S]*?answer: 4,[\s\S]*?answer: 3,/.test(src))
    chk('5 quiz items with 5 options + 5 explains each', (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
    const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
    const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
    chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
    // exercises gate — 15 on the L1..L6 ladder, every one solved in steps
    const exSeg = src.slice(src.indexOf("kind: 'exercises'"))
    chk('15 exercises', (exSeg.match(/q: '/g) || []).length === 15, (exSeg.match(/q: '/g) || []).length)
    const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
    chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
    chk('every exercise has a steps solution', (src.match(/solution: \[/g) || []).length === 15, (src.match(/solution: \[/g) || []).length)
    chk('every exercise has an answer field', (src.match(/answer: '/g) || []).length >= 15, (src.match(/answer: '/g) || []).length)
    // figures: 9 body + 2 illustration + 3 solution = 14 svg references
    const bodyFigs = (src.match(/kind: 'figure'/g) || []).length
    const svgRefs = (src.match(/svg: geo112/g) || []).length
    chk('8+ body figures (floor 8)', bodyFigs >= 8, bodyFigs)
    chk('11+ svg references (body + illustration + solution)', svgRefs >= 11, svgRefs)
    chk('3+ solution svgs geo112S1/S2/S3', (src.match(/svg: geo112S\d/g) || []).length >= 3, (src.match(/svg: geo112S\d/g) || []).length)
    for (const s of ['geo112S1', 'geo112S2', 'geo112S3']) chk(`solution svg ${s} present`, src.includes(`svg: ${s}(`))
    // block census
    chk('terms block present', src.includes("kind: 'terms'"))
    chk('5+ formula cards', (src.match(/kind: 'formula'/g) || []).length >= 5, (src.match(/kind: 'formula'/g) || []).length)
    chk('3 tables (census groups, patch map, edition register)', (src.match(/kind: 'table'/g) || []).length >= 3, (src.match(/kind: 'table'/g) || []).length)
    chk('2 examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2, (src.match(/Illustration \d/g) || []).length)
    chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
    chk('6+ callouts incl. the exam shape', (src.match(/kind: 'callout'/g) || []).length >= 6 && src.includes("tone: 'exam'"), (src.match(/kind: 'callout'/g) || []).length)
    // equation tags — both tagged (11.3 the census, 11.4 the model)
    chk('equation tagged 11.3 (the census, byte-exact)', src.includes('= 20 \\\\tag{11.3}'))
    chk('equation tagged 11.4 (the model)', src.includes('\\\\Omega^{2} \\\\tag{11.4}'))
    // pinned census strings, byte-exact
    chk('pinned: 7 + 5 + 1 + 6 + 1 = 20', src.includes('7 + 5 + 1 + 6 + 1 = 20'))
    chk('pinned: 8 + 4 + 6 + 1 + 2 = 21', src.includes('8 + 4 + 6 + 1 + 2 = 21'))
    chk('pinned: the shut-door witness 1.4090909', src.includes('1.4090909'))
    chk('pinned: the ladder pattern floor(B/s) + 1', src.includes('\\\\lfloor B/s \\\\rfloor + 1'))
    // caption + TeX + junk laws
    chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
    chk('caption law (strict): no caption opens with the word Figure', !/caption: ['"`][Ff]igure/.test(src))
    chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
    chk('no junk strings (NaN/TODO/XXX)', !/NaN|TODO|XXX/.test(src))
    // junk law, string-aware: prose may say “undefined terms” (in strings and
    // section comments); CODE may not leak the token. Strip comments, then
    // string literals, then demand a clean code skeleton.
    const srcNoStrings = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '').replace(/'(?:[^'\\]|\\.)*'/g, "''")
    chk('no code-level undefined leaks', !/undefined/.test(srcNoStrings), (srcNoStrings.match(/.{0,30}undefined.{0,30}/g) || []).slice(0, 3))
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
    let mod: { lessonGeo112: Lesson } | null = null
    try { mod = (await import('./part-geo112.ts')) as { lessonGeo112: Lesson } } catch { mod = null }
    if (mod) {
      const lesson = mod.lessonGeo112
      chk('runtime id verbatim', lesson.id === 'geo-hilberts-axioms-the-full-rulebook', lesson.id)
      chk("runtime number '11.2'", lesson.number === '11.2', lesson.number)
      chk('runtime title verbatim', lesson.title === 'Hilbert’s Axioms: the Full Rulebook', lesson.title)
      chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-parallel-lines-and-the-fifth-postulate']))
      chk('runtime sources verbatim', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ch11-master-plan']), lesson.sources)
      chk('objectives 5–7 lines', !!lesson.objectives && lesson.objectives.length >= 5 && lesson.objectives.length <= 7, lesson.objectives?.length)
      chk('concepts 5–8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, lesson.concepts.length)
      const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
      chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
      if (quiz) {
        chk('runtime quiz key [1,2,0,4,3]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([1, 2, 0, 4, 3]), quiz.items.map((i) => i.answer))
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
      chk('14 svg figures collected from parsed lesson', svgs.length === 14, svgs.length)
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

  console.log(`\n=== v-geo112: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
  if (fail > 0) process.exit(1)
}

main().catch((e) => {
  console.log(`  FAIL  harness crashed: ${String(e)}`)
  process.exit(1)
})
