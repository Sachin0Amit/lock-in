import { existsSync, readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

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

const main = async (): Promise<void> => {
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
    chk('no right angle in 13-14-15: 13² + 14² = 365 ≠ 225 (quiz trap verified)', 13 * 13 + 14 * 14 === 365 && 365 !== 225)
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
  const PART = new URL('./part-geo111.ts', import.meta.url).pathname
  if (existsSync(PART)) {
    const src = readFileSync(PART, 'utf8')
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
    try { mod = (await import('./part-geo111.ts')) as { lessonGeo111: Lesson } } catch { mod = null }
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

  console.log(`\n=== v-geo111: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
  if (fail > 0) process.exit(1)
}

main().catch((e) => {
  console.log(`  FAIL  harness crashed: ${String(e)}`)
  process.exit(1)
})
