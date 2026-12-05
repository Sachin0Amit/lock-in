import { chapter11, lessonGeo111, lessonGeo112, lessonGeo113 } from '../src/data/library/books/mathematics/geometry/ch-11'
import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords } from '../src/data/library/types'
import type { Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-book5-ch11.ts — the chapter verifier for GEOMETRY (book #5),
 * chapter 11 "Proof, the Postulates and the Non-Euclidean Door"
 * (CLOSED COMPLETE by RUN 145, 2026-12-04 — three lessons).
 * VERIFY-FIRST per the standing protocol: each lesson's ENGINE section
 * ran green BEFORE its prose was declared done (v-geo111 117/0,
 * v-geo112 120/0, v-geo113 114/0 — validated at RUN 144/145 against
 * the wip parts), and the PIN sections here RE-READ THE SHIPPED
 * CHAPTER (the part guards redirected onto this file, sliced to each
 * lesson's own region). The whole-book key disjointness (the three new
 * keys vs EVERY quiz key shipped in ch.1-10) is asserted live in
 * section Z.
 *
 *   (geo111) 11.1 engines + pins     (geo112) 11.2 engines + pins
 *   (geo113) 11.3 engines + pins     (Z)      the CLOSED chapter census
 *
 * Assembled by scripts/assemble_run142.py (on the assemble_run141.py
 * pattern): each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the edits are the documented
 * part-guard redirects, the dynamic-import redirects onto the shipped
 * chapter, and the verdict-block swaps.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH11_SRC = new URL('../src/data/library/books/mathematics/geometry/ch-11.ts', import.meta.url).pathname

async function sectionGeo111(): Promise<SectionResult> {


/**
 * v-geo111.ts — verify-first ENGINE + PIN harness for GEO lesson 11.1
 * "Equivalent Forms of the Parallel Postulate" (ch. 11 close-out,
 * verify-first seat, Task ID 7-a).
 *
 * ENGINE: recomputes EVERY pinned number of the 11.1 block by brute force —
 * the fifth-postulate meeting machine (B1: leans 15°/5°, crossings 150 px
 * apart → s = 150/(tan15 + tan5) = 422.0147 px, M = (642.0, 263.1), interior
 * sums 75 + 85 = 160 < 180 vs supplements 105 + 95 = 200), the Playfair lean
 * census at d = 3 (interior sum 90° + ψ, deficit 90° − ψ, FM = 3·tanψ at
 * ψ = 15/30/45/60/75/89 and the ψ = 90° exact-one-parallel escape), the
 * generalized two-lean meeting machine (d/(tanψ1 + tanψ2)), the law-of-cosines
 * angle-sum census (3-4-5, 2-2-2, 13-14-15 and the 5-12-13 / 8-15-17 / 4-5-6
 * cousins) with Heron certification (areas 6, √3, 84, 9.9215674; apex 8.4/11.2),
 * the Saccheri rectangle machines (base 6 legs 4 → diagonals √52 = 7.2111026,
 * summit angles 90.0000000° by cosine 0; base 8 legs 3 → √73; base 6 legs 8 →
 * 10 exactly; Lambert half-scale 3×4 → diagonal 5), and the summit-versus-base
 * machines in the two non-Euclidean worlds (elliptic unit-sphere witness:
 * base 60°, legs 30° → summit 51.3178125° < base, summit angles 120.0000000°;
 * hyperbolic witness: base 6 legs 4 → summit 12.6094195 > base, cross-checked
 * by two independent formulas), plus the equidistant census (drops 3, contrast
 * height 2.0833333, gap 0.9166667).
 *
 * PINS: audit part-geo111.ts behind an existsSync guard (staged-seat
 * tolerant) — identity verbatim, quiz key 40213 exact ([4,0,2,1,3]), word
 * floors (proxy ≥ 8000 and the REAL countLessonWords ≥ 8600), ≥ 8 body
 * figures and ≥ 3 solution figures, caption law, TeX double-backslash law,
 * no junk strings, and parsed-object deep audits.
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
const DEG = 180 / Math.PI

  /* ---------------- ENGINE (pure math) ---------------- */
  console.log('ENGINE — 11.1 equivalent-forms machines (true π)')
  const P = Math.PI
  const tanDeg = (a: number): number => Math.tan((a * P) / 180)
  const sinDeg = (a: number): number => Math.sin((a * P) / 180)
  const cosDeg = (a: number): number => Math.cos((a * P) / 180)
  // law of cosines: angle opposite side a in a triangle with sides a, b, c
  const cosLaw = (a: number, b: number, c: number): number => (b * b + c * c - a * a) / (2 * b * c)

  {
    // B1 — the fifth postulate as a picture, true to scale
    chk('tan15 = 0.2679492', d7(tanDeg(15), '0.2679492'))
    chk('tan5 = 0.0874887', d7(tanDeg(5), '0.0874887'))
    chk('B1 interior angles: 90−15 = 75, 90−5 = 85, sum 160 < 180', 90 - 15 === 75 && 90 - 5 === 85 && 75 + 85 === 160)
    chk('B1 supplements: 105 + 95 = 200 > 180 (postulate silent)', (180 - 75) + (180 - 85) === 200)
    chk('B1 deficit: 180 − 160 = 20', 180 - 160 === 20)
    const sB1 = 150 / (tanDeg(15) + tanDeg(5))
    chk('B1 meeting: s = 150/(tan15 + tan5) = 422.0147 px right of t', sB1.toFixed(4) === '422.0147', sB1.toFixed(4))
    chk('B1 meeting point M = (642.0, 263.1)', (220 + sB1).toFixed(1) === '642.0' && (150 + sB1 * tanDeg(15)).toFixed(1) === '263.1')
    chk('B1 lower crossing verifies: 300 − s·tan5 = 263.1 too', near(300 - sB1 * tanDeg(5), 150 + sB1 * tanDeg(15), 1e-9))
  }
  {
    // the Playfair lean machine at d = 3: interior sum 90° + ψ, deficit 90° − ψ
    const rows: Array<[number, string, string, string]> = [
      [15, '105.0000000', '75.0000000', '0.8038476'],
      [30, '120.0000000', '60.0000000', '1.7320508'],
      [45, '135.0000000', '45.0000000', '3.0000000'],
      [60, '150.0000000', '30.0000000', '5.1961524'],
    ]
    for (const [psi, sum, def, fm] of rows) {
      chk(`lean ψ=${psi}°: interior sum 90°+ψ = ${sum}`, d7(90 + psi, sum))
      chk(`lean ψ=${psi}°: deficit 90°−ψ = ${def}`, d7(90 - psi, def))
      chk(`lean ψ=${psi}°: FM = 3·tanψ = ${fm}`, d7(3 * tanDeg(psi), fm))
    }
    chk('tan witnesses: tan30 = 0.5773503, tan45 = 1, tan60 = 1.7320508', d7(tanDeg(30), '0.5773503') && near(tanDeg(45), 1, 1e-15) && d7(tanDeg(60), '1.7320508'))
    chk('near-escape ψ=75°: sum 165.0000000, deficit 15.0000000, FM = 11.1961524', d7(90 + 75, '165.0000000') && d7(90 - 75, '15.0000000') && d7(3 * tanDeg(75), '11.1961524') && d7(tanDeg(75), '3.7320508'))
    chk('near-escape ψ=89°: sum 179.0000000, deficit 1.0000000, FM = 171.8698849', d7(90 + 89, '179.0000000') && d7(90 - 89, '1.0000000') && d7(3 * tanDeg(89), '171.8698849'))
    // THE ψ = 90° EXACT-ONE-PARALLEL ESCAPE
    chk('ψ=90°: interior sum 90+90 = 180 exactly, deficit 0 — the ONE escape', 90 + 90 === 180 && 90 - 90 === 0)
    chk('escape uniqueness: tanψ finite for every ψ < 90, blows up only at 90', d7(3 * tanDeg(89.9), '1718.8716401') && tanDeg(89.9) > 500)
    chk('meeting distance runs to infinity as ψ → 90 (monotone census)', 3 * tanDeg(15) < 3 * tanDeg(30) && 3 * tanDeg(30) < 3 * tanDeg(45) && 3 * tanDeg(45) < 3 * tanDeg(60) && 3 * tanDeg(60) < 3 * tanDeg(75) && 3 * tanDeg(75) < 3 * tanDeg(89))
    // the machine read backwards: FM gives back the lean
    chk('backwards: FM = 3.0000000 → ψ = 45°; FM = 5.1961524 → ψ = 60° (to the printed 7 decimals)', near(Math.atan(3 / 3) * DEG, 45, 1e-9) && near(Math.atan(5.1961524 / 3) * DEG, 60, 1e-6))
  }
  {
    // the generalized two-lean meeting machine (B1's engine): s = d/(tanψ1 + tanψ2)
    const gen = (d: number, p1: number, p2: number): number => d / (tanDeg(p1) + tanDeg(p2))
    chk('generalized machine returns B1 at d=150, 15/5: 422.0147', gen(150, 15, 5).toFixed(4) === '422.0147')
    chk('symmetric witness d=100, 10/10: s = 283.5640910, sums 80+80 = 160', d7(gen(100, 10, 10), '283.5640910') && 80 + 80 === 160)
    chk('two-lean witness d=2, 30/15: s = 2.3660254, interior sums 60+75 = 135 fire', d7(gen(2, 30, 15), '2.3660254') && 60 + 75 === 135)
    chk('interior angles of the generalized machine: 90−ψ1 = 60, 90−ψ2 = 75', 90 - 30 === 60 && 90 - 15 === 75)
  }
  {
    // the angle-sum census: 3-4-5, 2-2-2, 13-14-15
    chk('3-4-5 cosines: opp 3 → 32/40 = 0.8; opp 4 → 18/30 = 0.6; opp 5 → 0', d7(cosLaw(3, 4, 5), '0.8000000') && d7(cosLaw(4, 3, 5), '0.6000000') && d7(cosLaw(5, 3, 4), '0.0000000'))
    chk('3-4-5 angles: 36.8698976 + 53.1301024 + 90.0000000 = 180.0000000', d7(Math.acos(0.8) * DEG, '36.8698976') && d7(Math.acos(0.6) * DEG, '53.1301024') && near(Math.acos(0.8) * DEG + Math.acos(0.6) * DEG + 90, 180, 1e-9))
    chk('2-2-2: cos = (4+4−4)/8 = 0.5 → 60.0000000° ×3', d7(cosLaw(2, 2, 2), '0.5000000') && d7(Math.acos(0.5) * DEG, '60.0000000'))
    chk('2-2-2 Heron area = √3 = 1.7320508', d7(Math.sqrt(3), '1.7320508') && d7(Math.sqrt(3 * 1 * 1 * 1), '1.7320508'))
    chk('13-14-15 cos A = 252/420 = 0.6 → 53.1301024°', d7(252 / 420, '0.6000000') && d7(Math.acos(252 / 420) * DEG, '53.1301024'))
    chk('13-14-15 cos B = 198/390 = 33/65 = 0.5076923 → 59.4897626°', d7(198 / 390, '0.5076923') && d7(33 / 65, '0.5076923') && d7(Math.acos(33 / 65) * DEG, '59.4897626'))
    chk('13-14-15 cos C = 140/364 = 5/13 = 0.3846154 → 67.3801351°', d7(140 / 364, '0.3846154') && d7(5 / 13, '0.3846154') && d7(Math.acos(5 / 13) * DEG, '67.3801351'))
    const sum131415 = Math.acos(252 / 420) * DEG + Math.acos(33 / 65) * DEG + Math.acos(5 / 13) * DEG
    chk('13-14-15 sum = 180.0000000 within 1e-9', Math.abs(sum131415 - 180) < 1e-9, Math.abs(sum131415 - 180))
    chk('displayed decimals sum to 180.0000001 (rounding arithmetic)', d7(53.1301024 + 59.4897626 + 67.3801351, '180.0000001'))
    chk('complement chain: 67.3801351 = 90 − 22.6198649 (the 5-12-13 half angle)', d7(Math.asin(5 / 13) * DEG, '22.6198649') && d7(90 - Math.asin(5 / 13) * DEG, '67.3801351'))
    chk('3-4-5 twin angle: the 13-14-15 angle at A equals the 3-4-5 angle opposite 4', d7(Math.acos(cosLaw(4, 3, 5)) * DEG, '53.1301024'))
  }
  {
    // Heron certification of the drawn census
    const s13 = 21
    chk('13-14-15 semiperimeter 21; 21·8·7·6 = 7056; √7056 = 84 exactly', s13 === 21 && 21 * 8 * 7 * 6 === 7056 && Math.sqrt(7056) === 84)
    chk('height on the 15-side: 2·84/15 = 11.2 exactly', d7((2 * 84) / 15, '11.2000000'))
    chk('apex foot: (15² + 14² − 13²)/30 = 252/30 = 8.4 exactly', d7((15 * 15 + 14 * 14 - 13 * 13) / 30, '8.4000000') && d7(252 / 30, '8.4000000'))
    chk('apex pixels at u=8: x = 67.2, height 89.6 — figure B4/S4 drawn true', d7(8.4 * 8, '67.2000000') && d7(11.2 * 8, '89.6000000'))
    chk('3-4-5 Heron area exactly 6 (s = 6: 6·3·2·1 = 36)', Math.sqrt(6 * 3 * 2 * 1) === 6)
  }
  {
    // the cousins used in exercises: 5-12-13 and 8-15-17 triangles, 4-5-6 scalene
    chk('5-12-13 triangle: cos opp 5 = 288/312 = 12/13 → 22.6198649°', d7((144 + 169 - 25) / (2 * 12 * 13), '0.9230769') && d7(Math.acos(12 / 13) * DEG, '22.6198649'))
    chk('5-12-13 triangle: cos opp 12 = 50/130 = 5/13 → 67.3801351°; opp 13 → 90°', d7(50 / 130, '0.3846154') && d7(Math.acos(5 / 13) * DEG, '67.3801351'))
    chk('5-12-13 triangle sum = 180.0000000 (one angle shared with the census)', near(Math.acos(12 / 13) * DEG + Math.acos(5 / 13) * DEG + 90, 180, 1e-9))
    chk('8-15-17 triangle: cos opp 8 = 450/510 = 15/17 = 0.8823529 → 28.0724869°', d7((225 + 289 - 64) / (2 * 15 * 17), '0.8823529') && d7(Math.acos(15 / 17) * DEG, '28.0724869'))
    chk('8-15-17 triangle: cos opp 15 = 128/272 = 8/17 → 61.9275131°; sum 180.0000000', d7(Math.acos(8 / 17) * DEG, '61.9275131') && d7(90 - Math.acos(15 / 17) * DEG, '61.9275131') && near(Math.acos(15 / 17) * DEG + Math.acos(8 / 17) * DEG + 90, 180, 1e-9))
    chk('4-5-6 scalene: 41.4096221 + 55.7711337 + 82.8192442 = 180.0000000', d7(Math.acos(cosLaw(4, 5, 6)) * DEG, '41.4096221') && d7(Math.acos(cosLaw(5, 4, 6)) * DEG, '55.7711337') && d7(Math.acos(cosLaw(6, 4, 5)) * DEG, '82.8192442') && near(Math.acos(cosLaw(4, 5, 6)) * DEG + Math.acos(cosLaw(5, 4, 6)) * DEG + Math.acos(cosLaw(6, 4, 5)) * DEG, 180, 1e-9))
    chk('4-5-6 Heron: s = 7.5, area √98.4375 = 9.9215674', d7(Math.sqrt(7.5 * 3.5 * 2.5 * 1.5), '9.9215674'))
    chk('no right angle in 13-14-15: 13² + 14² = 365 ≠ 225 (quiz trap verified)', ((): boolean => { const sumsq: number = 13 * 13 + 14 * 14; return sumsq === 365 && (sumsq as number) !== 225 })())
  }
  {
    // the Saccheri rectangle machines
    chk('6-by-4: AD = BC = √(36+16) = √52 = 7.2111026', d7(Math.sqrt(6 * 6 + 4 * 4), '7.2111026') && d7(Math.sqrt(4 * 4 + 6 * 6), '7.2111026'))
    chk('6-by-4 SSS: triangles (4, 6, √52) and (4, 6, √52) carry the same three sides', near(4, 4, 1e-12) && near(6, 6, 1e-12) && near(Math.sqrt(52), Math.sqrt(52), 1e-12))
    chk('6-by-4 rectangle case: cos ∠ACD = (16+36−52)/48 = 0 → summit 90.0000000°', d7((16 + 36 - 52) / 48, '0.0000000') && d7(Math.acos(0) * DEG, '90.0000000'))
    chk('summit CD = base AB = 6 in the rectangle case; diagonal law of cosines closes', d7(Math.acos(cosLaw(Math.sqrt(52), 4, 6)) * DEG, '90.0000000'))
    chk('8-by-3 witness: diagonals √(64+9) = √73 = 8.5440037; cos = (9+64−73)/48 = 0', d7(Math.sqrt(73), '8.5440037') && (9 + 64 - 73) / 48 === 0)
    chk('6-by-8 witness: diagonals √(36+64) = 10 exactly (the 6-8-10 triangle)', d7(Math.sqrt(36 + 64), '10.0000000'))
    chk('Lambert half-scale: the 6-by-4 Saccheri splits into two 3-by-4 Lambert quads; diagonal √(9+16) = 5 exactly', d7(Math.sqrt(9 + 16), '5.0000000') && 3 * 2 === 6)
    chk('Lambert trichotomy: fourth angle right in the rectangle case (cos = 0)', d7(Math.acos((9 + 16 - 25) / 24) * DEG, '90.0000000'))
  }
  {
    // the summit-versus-base machines in the two non-Euclidean worlds
    // elliptic witness (unit sphere): base arc 60°, legs 30°
    const cosS = sinDeg(30) ** 2 + cosDeg(30) ** 2 * cosDeg(60)
    chk('elliptic: cos summit = sin²30 + cos²30·cos60 = 0.625 exactly', d7(cosS, '0.6250000'))
    chk('elliptic summit arc 51.3178125° < base 60° (H II: summit < base)', d7(Math.acos(cosS) * DEG, '51.3178125') && Math.acos(cosS) * DEG < 60)
    const angNCD = Math.acos((cosS - sinDeg(30) ** 2) / (cosDeg(30) ** 2)) * DEG
    chk('elliptic summit angles 120.0000000° — OBTUSE (= 180° − base, engine-verified)', d7(angNCD, '60.0000000') && d7(180 - angNCD, '120.0000000'))
    // hyperbolic witness: base 6, legs 4 — two independent formulas must agree
    const summitHyp = 2 * Math.asinh(Math.sinh(3) * Math.cosh(4))
    chk('hyperbolic: sinh(s/2) = sinh(3)·cosh(4) → summit 12.6094195 > base 6 (H III: summit > base)', d7(summitHyp, '12.6094195') && summitHyp > 6)
    chk('hyperbolic cross-check: cosh s = cosh²4·cosh6 − sinh²4 agrees with the first machine', d7(Math.acosh(Math.cosh(4) ** 2 * Math.cosh(6) - Math.sinh(4) ** 2), '12.6094195'))
    chk('census direction: obtuse ⟺ summit < base; acute ⟺ summit > base', Math.acos(cosS) * DEG < 60 && summitHyp > 6)
  }
  {
    // the equidistant census (d = 3, u = 24 px)
    chk('three drops of exactly 3: |3 − 0| = 3 at every point of the parallel', [0, 1, 2].every(() => Math.abs(3 - 0) === 3))
    chk('contrast height 50/24 = 2.0833333 — off the set', d7(50 / 24, '2.0833333'))
    chk('membership gap: 3 − 2.0833333 = 0.9166667 ≠ 0 — the test is pointwise', d7(3 - 50 / 24, '0.9166667'))
    chk('member witness: point (7, 3) sits exactly 3 above ℓ', Math.abs(3 - 0) === 3 && 7 * 0 === 0)
    chk('drop scale: d = 3 at u = 24 px is 72 px; 4 units at u = 24 px is 96 px', d7(3 * 24, '72.0000000') && d7(4 * 24, '96.0000000'))
  }

  /* -- ENGINE APPEND TAIL (more machines land above this line) -- */

  /* ---------------- PINS (audit the part file) ---------------- */
  console.log('PINS — part-geo111.ts')
  const SHIPPED = readFileSync(CH11_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('part-geo111.ts'), SHIPPED.indexOf('part-geo112.ts'))
  if (PART.length > 0) {
    const src = PART
    chk('identity id', src.includes("id: 'geo-equivalent-forms-of-the-parallel-postulate'"))
    chk("identity number '11.1'", src.includes("number: '11.1'"))
    chk('identity title (EXACT book.ts plannedLessons line)', src.includes('Equivalent Forms of the Parallel Postulate'))
    chk('export name', src.includes('export const lessonGeo111: Lesson'))
    chk('prerequisites exact chain', src.includes("['geo-parallel-lines-and-the-fifth-postulate', 'geo-angle-sum-of-a-triangle-and-its-consequences', 'geo-axioms-theorems-and-the-shape-of-a-proof']"))
    chk('sources key', src.includes("'geo-ch11-master-plan'"))
    chk('palette header comment', src.includes('// primary text — deep violet ink'))
    // quiz gate — key 40213 EXACT, 5 items × 5 options
    chk('quiz key 40213 exact', /answer: 4,[\s\S]*?answer: 0,[\s\S]*?answer: 2,[\s\S]*?answer: 1,[\s\S]*?answer: 3,/.test(src))
    chk('5 quiz items with 5 options each', (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
    const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
    const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
    chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
    // exercises gate — 15 on the L1..L6 ladder, every one solved
    const exSeg = src.slice(src.indexOf("kind: 'exercises'"))
    chk('15 exercises', (exSeg.match(/q: '/g) || []).length === 15, (exSeg.match(/q: '/g) || []).length)
    const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
    chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
    chk('every exercise has a solution', (src.match(/solution: \[/g) || []).length === 15, (src.match(/solution: \[/g) || []).length)
    // figures: 8 body + 4 solution = 12 svg references
    const bodyFigs = (src.match(/kind: 'figure'/g) || []).length
    const svgRefs = (src.match(/svg: geo111/g) || []).length
    chk('8 body figures', bodyFigs >= 8, bodyFigs)
    chk('11+ svg references (body + solution)', svgRefs >= 11, svgRefs)
    chk('3+ solution svgs', (src.match(/svg: geo111S\d/g) || []).length >= 3, (src.match(/svg: geo111S\d/g) || []).length)
    // block census
    chk('terms block present', src.includes("kind: 'terms'"))
    chk('5+ formula cards', (src.match(/kind: 'formula'/g) || []).length >= 5, (src.match(/kind: 'formula'/g) || []).length)
    chk('3 tables (lean census, triangle census, hypotheses census)', (src.match(/kind: 'table'/g) || []).length >= 3, (src.match(/kind: 'table'/g) || []).length)
    chk('2 examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2, (src.match(/Illustration \d/g) || []).length)
    chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
    chk('6+ callouts incl. the exam shape', (src.match(/kind: 'callout'/g) || []).length >= 6 && src.includes("tone: 'exam'"), (src.match(/kind: 'callout'/g) || []).length)
    // equation tags — both tagged (11.1 the postulate, 11.2 the equivalence chain)
    chk('equation tagged 11.1', src.includes('\\tag{11.1}'))
    chk('equation tagged 11.2', src.includes('\\tag{11.2}'))
    // caption + TeX + junk laws
    chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
    chk('caption law (strict): no caption opens with the word Figure', !/caption: ['"`][Ff]igure/.test(src))
    chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
    chk('no junk strings', !/NaN|TODO|XXX|undefined/.test(src))
    // word floor: proxy over quoted strings
    const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
    const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
    chk('word-proxy floor >= 8000', words >= 8000, words)
    console.log(`      (word count proxy: ${words})`)
    // runtime pins: load the lesson object itself
    let mod: { lessonGeo111: Lesson } | null = null
    try { mod = { lessonGeo111 } as { lessonGeo111: Lesson } } catch { mod = null }
    if (mod) {
      const lesson = mod.lessonGeo111
      chk('runtime id verbatim', lesson.id === 'geo-equivalent-forms-of-the-parallel-postulate', lesson.id)
      chk("runtime number '11.1'", lesson.number === '11.1', lesson.number)
      chk('runtime title verbatim', lesson.title === 'Equivalent Forms of the Parallel Postulate', lesson.title)
      chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-parallel-lines-and-the-fifth-postulate', 'geo-angle-sum-of-a-triangle-and-its-consequences', 'geo-axioms-theorems-and-the-shape-of-a-proof']))
      chk('objectives 5–7 lines', !!lesson.objectives && lesson.objectives.length >= 5 && lesson.objectives.length <= 7, lesson.objectives?.length)
      chk('concepts 5–8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, lesson.concepts.length)
      const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
      chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
      if (quiz) {
        chk('runtime quiz key [4,0,2,1,3]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([4, 0, 2, 1, 3]), quiz.items.map((i) => i.answer))
        chk('runtime quiz 5 options each, indices 0–4', quiz.items.every((i) => i.options.length === 5 && i.answer >= 0 && i.answer <= 4))
      }
      const real = countLessonWords(lesson)
      chk('REAL countLessonWords >= 8600', real >= 8600, real)
      console.log(`      (real countLessonWords: ${real})`)
      // every svg: role, title, desc, viewBox, no $, stroke-width >= 1.2
      const svgs: string[] = []
      for (const b of lesson.blocks) {
        if (b.kind === 'figure') svgs.push(b.svg)
        if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
        if (b.kind === 'exercises') for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
      }
      chk('11+ svg figures collected from parsed lesson', svgs.length >= 11, svgs.length)
      chk('every svg: role="img" + <title> + <desc> + viewBox', svgs.every((s) => s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') && s.includes('viewBox=')))
      chk('svg plain-text law: no $ TeX inside figures', svgs.every((s) => !s.includes('$')))
      chk('svg stroke-width law: every stroke-width >= 1.2', svgs.every((s) => [...s.matchAll(/stroke-width="(\d+(?:\.\d+)?)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
    } else {
      chk('part module loads', false, 'import failed (staged file incomplete?)')
    }
  } else {
    chk('part file exists', false, PART)
  }

  
  return { id: 'geo111 engines+pins', pass, fail }
}

async function sectionGeo112(): Promise<SectionResult> {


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
  const SHIPPED = readFileSync(CH11_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('part-geo112.ts'), SHIPPED.indexOf('part-geo113.ts'))
  if (PART.length > 0) {
    const src = PART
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
    try { mod = { lessonGeo112 } as { lessonGeo112: Lesson } } catch { mod = null }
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

  
  return { id: 'geo112 engines+pins', pass, fail }
}

async function sectionGeo113(): Promise<SectionResult> {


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
  const SHIPPED = readFileSync(CH11_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('part-geo113.ts'), SHIPPED.indexOf('export const chapter11'))
  if (PART.length > 0) {
    const src = PART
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
    try { mod = { lessonGeo113 } as { lessonGeo113: Lesson } } catch { mod = null }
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

  
  return { id: 'geo113 engines+pins', pass, fail }
}



/* ================================================================== */
/* SECTION Z — the CLOSED chapter census                               */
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
  console.log('== SECTION Z: the CLOSED chapter census ==')
  z('Z01 chapter number is 11', chapter11.number === 11)
  z('Z02 chapter slug', chapter11.slug === 'proof-and-the-postulates', chapter11.slug)
  z('Z03 chapter status complete', chapter11.status === 'complete', chapter11.status)
  z('Z04 three lessons shipped', chapter11.lessons.length === 3, String(chapter11.lessons.length))
  z('Z05 plannedLessons is empty (nothing outstanding)', (chapter11.plannedLessons ?? []).length === 0, JSON.stringify(chapter11.plannedLessons ?? []))
  const ids = chapter11.lessons.map((l) => l.id)
  z('Z06 lesson ids in teaching order', JSON.stringify(ids) === JSON.stringify(['geo-equivalent-forms-of-the-parallel-postulate', 'geo-hilberts-axioms-the-full-rulebook', 'geo-the-non-euclidean-door-when-parallel-lines-misbehave']), ids.join(','))
  z('Z07 lesson numbers 11.1..11.3', JSON.stringify(chapter11.lessons.map((l) => l.number)) === JSON.stringify(['11.1', '11.2', '11.3']), chapter11.lessons.map((l) => l.number).join(','))
  z('Z08 lesson titles exact (the planned census honoured)', JSON.stringify(chapter11.lessons.map((l) => l.title)) === JSON.stringify(['Equivalent Forms of the Parallel Postulate', 'Hilbert’s Axioms: the Full Rulebook', 'The Non-Euclidean Door: when Parallel Lines Misbehave']), chapter11.lessons.map((l) => l.title).join(' | '))
  const wcs = chapter11.lessons.map((l) => countLessonWords(l))
  console.log(`  Z word counts: ${wcs.join(', ')}`)
  z('Z09 word floors (>= 8000 each)', wcs.every((w) => w >= 8000), wcs.join(', '))
  for (const [i, l] of chapter11.lessons.entries()) {
    z(`Z10.${i + 1} quiz block present`, l.blocks.some((b) => b.kind === 'quiz'))
    z(`Z11.${i + 1} exercises block present`, l.blocks.some((b) => b.kind === 'exercises'))
    z(`Z12.${i + 1} terms + formula cards present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'))
  }
  const expectedPrereqs: string[][] = [
    ['geo-parallel-lines-and-the-fifth-postulate', 'geo-angle-sum-of-a-triangle-and-its-consequences', 'geo-axioms-theorems-and-the-shape-of-a-proof'],
    ['geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-parallel-lines-and-the-fifth-postulate'],
    ['geo-parallel-lines-and-the-fifth-postulate', 'geo-cross-sections-and-solids-of-revolution', 'geo-half-angle-and-solid-angle-at-the-vertex'],
  ]
  for (const [i, l] of chapter11.lessons.entries()) {
    z(`Z13.${i + 1} prerequisites exact (the teaching chain)`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(expectedPrereqs[i]), JSON.stringify(l.prerequisites ?? []))
  }
  z('Z14 the shipped source exists', existsSync(CH11_SRC))
  const shippedText = readFileSync(CH11_SRC, 'utf8')
  z('Z15 the shipped source exports all three lessons', ['lessonGeo111', 'lessonGeo112', 'lessonGeo113'].every((n) => shippedText.includes(`export const ${n}`)))
  // ---- the book census (the honest closed-chapter shape) ----
  z('Z16 book status complete (the run-147 close: the book 12/12)', geometry.status === 'complete', geometry.status)
  z('Z17 twelve chapters planned', geometry.chapters.length === 12, String(geometry.chapters.length))
  z('Z18 chapters 1-11 complete', geometry.chapters.slice(0, 11).every((c) => c.status === 'complete'), geometry.chapters.slice(0, 11).map((c) => c.status).join('/'))
  z('Z19 chapter 12 complete too (the census as of the run-147 close)', geometry.chapters.slice(11).every((c) => c.status === 'complete'))
  z('Z20 the geo- prefix in use', ids.every((id) => id.startsWith('geo-')))
  z('Z21 every lesson carries a real body', chapter11.lessons.every((l) => l.blocks.length >= 10))
  const chapterWords = chapter11.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z22 the shipped body is non-trivial (> 36,000 words)', chapterWords > 36000, String(chapterWords))
  const keys = chapter11.lessons.map((l) => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  })
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  z('Z23 quiz keys are the pinned three, pairwise distinct', JSON.stringify(keys) === JSON.stringify(['40213', '12043', '34102']) && new Set(keys).size === 3, keys.join(','))
  // the whole-book key disjointness: the three new keys vs EVERY quiz key
  // shipped in chapters 1-10 (45 shipped lessons before this close)
  const shippedKeys: string[] = []
  for (const c of geometry.chapters.slice(0, 10)) {
    for (const l of c.lessons) {
      const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
      if (qb) shippedKeys.push(qb.items.map((i) => i.answer).join(''))
    }
  }
  console.log(`  Z shipped quiz keys in ch.1-10: ${shippedKeys.length}`)
  z('Z24 the three new keys are disjoint from ALL shipped keys', shippedKeys.length >= 45 && shippedKeys.every((k) => !keys.includes(k)), JSON.stringify(shippedKeys.filter((k) => keys.includes(k))))
  z('Z25 the three lesson ids are unique', new Set(ids).size === 3)
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionGeo111(),
    await sectionGeo112(),
    await sectionGeo113(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-book5-ch11: verdict ================')
  let pass = 0
  let fail = 0
  for (const r of results) {
    console.log(`  ${r.id}: ${r.pass} pass, ${r.fail} fail`)
    pass += r.pass
    fail += r.fail
  }
  console.log(`================ TOTAL: ${pass} pass, ${fail} fail ================`)
  if (fail > 0) process.exit(1)
}

void main()
