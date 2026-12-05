import { chapter9, lessonGeo901, lessonGeo902, lessonGeo903 } from '../src/data/library/books/mathematics/geometry/ch-09'
import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-book5-ch09.ts — the chapter verifier for GEOMETRY (book #5),
 * chapter 9 "Areas: Heron's Formula and the Plane Region" (CLOSED COMPLETE
 * by RUN 140, 2026-11-30 — 3 lessons banked across runs 138-140).
 * VERIFY-FIRST per the standing protocol: each lesson's ENGINE section ran
 * green BEFORE its prose was declared done — by its authoring agent (901,
 * 902) or by the orchestrator's validation pass (903, the repaired stray) —
 * and the PIN sections here RE-READ THE SHIPPED CHAPTER (the part guards
 * redirected to ch-09.ts). The whole-book key disjointness (the three new
 * keys vs EVERY quiz key shipped in ch.1-8) is asserted live in section Z.
 *
 *   (geo901) 9.1 engines + pins      (geo902) 9.2 engines + pins
 *   (geo903) 9.3 engines + pins      (Z)      the CLOSED chapter census
 *
 * Assembled by scripts/assemble_run140.py (on the assemble_run137.py
 * pattern): each v-file wrapped whole as one async section (its local
 * counters stay function-scoped); the only edits are the documented
 * part-guard redirects and the verdict-block swaps.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH09_SRC = new URL('../src/data/library/books/mathematics/geometry/ch-09.ts', import.meta.url).pathname

async function sectionGeo901(): Promise<SectionResult> {


/**
 * v-geo901.ts — verify-first ENGINE + PIN harness for GEO lesson 9.1
 * "Areas of Rectangles, Parallelograms and Triangles" (RUN 138, the
 * orchestrator-written seat after the gateway wall of 2026-11-30).
 *
 * ENGINE: recomputes EVERY pinned number (the run-138 master pin set,
 * scripts/pin_check_geo138.py 98/98 green, the 9.1 block) by brute force.
 * PINS: audit the part file — identity, quiz key [3,2,0,1,4], census,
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

/* ---------------- ENGINE (pure math) ---------------- */
console.log('ENGINE — 9.1 area machines')
chk('rect 5x3 = 15', 5 * 3 === 15)
chk('rect 12x8 = 96', 12 * 8 === 96)
chk('square 9x9 = 81', 9 * 9 === 81)
chk('para b10 h4 = 40', 10 * 4 === 40)
chk('tri b10 h4 = 20', 0.5 * 10 * 4 === 20)
chk('3-4-5 pythagoras', 3 * 3 + 4 * 4 === 5 * 5)
chk('3-4-5 area = 6', 0.5 * 3 * 4 === 6)
chk('24-32-40 pythagoras', 24 * 24 + 32 * 32 === 40 * 40)
chk('24-32-40 area = 384', 0.5 * 24 * 32 === 384)
chk('6 x 8 x 8 = 384 (product structure)', 6 * 8 * 8 === 384)
{
  // the 13-15-4 obtuse witness
  const x = (225 - 169 - 16) / 8 // 8x + 16 = 56
  chk('13-15-4 external foot x = 5', x === 5, x)
  chk('13-15-4 h = 12', Math.sqrt(13 * 13 - x * x) === 12)
  chk('13-15-4 K = 24', 0.5 * 4 * 12 === 24)
  chk('5-12-13 triple', 5 * 5 + 12 * 12 === 13 * 13)
}
{
  // the 13-14-15 bridge (base 14, near side 13, far side 15)
  const x = (14 * 14 + 13 * 13 - 15 * 15) / (2 * 14)
  chk('13-14-15 foot x = 5', x === 5, x)
  chk('13-14-15 split 5/9', 14 - 5 === 9)
  chk('13-14-15 h = 12', Math.sqrt(13 * 13 - 5 * 5) === 12)
  chk('13-14-15 K = 84', 0.5 * 14 * 12 === 84)
  chk('9-12-15 triple', 9 * 9 + 12 * 12 === 15 * 15)
}
{
  // the surd-door witness (11-12-13, base 13, near side 12)
  const x = (169 + 144 - 121) / 26
  chk('11-12-13 foot x = 96/13', Math.abs(x - 96 / 13) < 1e-12, x)
  const h2 = 144 - (96 / 13) * (96 / 13)
  chk('11-12-13 h^2 = 15120/169', Math.abs(h2 - 15120 / 169) < 1e-9, h2)
  const h = Math.sqrt(h2)
  chk('11-12-13 h = 12sqrt(105)/13', Math.abs(h - (12 * Math.sqrt(105)) / 13) < 1e-12)
  const K = 0.5 * 13 * h
  chk('11-12-13 K = 6sqrt(105) = 61.4817046', Math.abs(K - 6 * Math.sqrt(105)) < 1e-9 && Math.abs(K - 61.4817046) < 1e-6, K)
  chk('11-12-13 Heron agrees: s=18, 18·7·6·5 = 3780', 18 * 7 * 6 * 5 === 3780)
  chk('sqrt(3780) = 6sqrt(105)', Math.abs(Math.sqrt(3780) - 6 * Math.sqrt(105)) < 1e-12)
}
chk('L-shape split 50 + 35 = 85', 5 * 10 + 7 * 5 === 85)
chk('L-shape subtract 120 - 35 = 85', 12 * 10 - 7 * 5 === 85)
chk('garden whole 600', 30 * 20 === 600)
chk('garden paths 60 + 40 - 4 = 96', 30 * 2 + 20 * 2 - 2 * 2 === 96)
chk('garden grass 504', 600 - 96 === 504)
chk('field 40x25 grass 814', 1000 - (40 * 3 + 25 * 3 - 3 * 3) === 814)
chk('isoceles 5-5-6: h = 4, K = 12', Math.sqrt(5 * 5 - 3 * 3) === 4 && 0.5 * 6 * 4 === 12)
chk('9-12-15 hypotenuse altitude 7.2', Math.abs(108 / 15 - 7.2) < 1e-12 && 0.5 * 15 * 7.2 === 54)

// --- RUN 140 addendum engine: the park priced twice + the median's fair share ---
{
  // the park (24-32-40) re-priced on base 40
  const xp = (24 * 24 + 40 * 40 - 32 * 32) / (2 * 40)
  chk('addendum: park foot x = 1152/80 = 14.4', Math.abs(xp - 14.4) < 1e-12, xp)
  const hp = Math.sqrt(24 * 24 - 14.4 * 14.4)
  chk('addendum: park hypotenuse altitude 19.2 exact', Math.abs(hp - 19.2) < 1e-9 && 368.64 === 24 * 24 - 14.4 * 14.4, hp)
  chk('addendum: ½·40·19.2 = 384 (both doors agree)', 0.5 * 40 * 19.2 === 384)
  chk('addendum: near half 14.4-19.2-24 = 3-4-5 ×4.8', Math.abs(14.4 - 3 * 4.8) < 1e-9 && Math.abs(19.2 - 4 * 4.8) < 1e-9 && 24 === 5 * 4.8)
  chk('addendum: far half 25.6-19.2-32 = 3-4-5 ×6.4 legs swapped', Math.abs(25.6 - 4 * 6.4) < 1e-9 && Math.abs(19.2 - 3 * 6.4) < 1e-9 && 32 === 5 * 6.4)
  chk('addendum: reversed machine h = 2K/b on the park', (2 * 384) / 40 === 19.2)
  // the median's fair share on the bridge triangle
  chk('addendum: median split ½·7·12 = 42 + 42 = 84', 0.5 * 7 * 12 === 42 && 42 + 42 === 84)
  // the roof (10-24-26): area 120, altitude + foot on base 26
  chk('addendum: roof 10² + 24² = 676 = 26²', 100 + 576 === 676)
  chk('addendum: roof K = 120', 0.5 * 10 * 24 === 120)
  chk('addendum: roof altitude 120/13', Math.abs((2 * 120) / 26 - 120 / 13) < 1e-12 && Math.abs(120 / 13 - 9.2307692) < 1e-7)
  chk('addendum: roof foot 50/13', Math.abs((100 + 676 - 576) / 52 - 50 / 13) < 1e-12 && Math.abs(50 / 13 - 3.8461538) < 1e-7)
  chk('addendum: roof Pythagoras 100 − 2500/169 = 14400/169', Math.abs(100 - (50 / 13) * (50 / 13) - 14400 / 169) < 1e-9 && Math.abs(Math.sqrt(14400 / 169) - 120 / 13) < 1e-12)
  // the two-machines table
  chk('addendum: 3-4-5 on base 5: h = 2.4, K = 6', Math.abs((2 * 6) / 5 - 2.4) < 1e-12 && 0.5 * 5 * 2.4 === 6)
  const x15 = (13 * 13 + 15 * 15 - 14 * 14) / (2 * 15)
  const h15 = Math.sqrt(13 * 13 - 6.6 * 6.6)
  chk('addendum: bridge on base 15: foot 6.6, h = 11.2, K = 84', Math.abs(x15 - 6.6) < 1e-12 && Math.abs(h15 - 11.2) < 1e-9 && 0.5 * 15 * 11.2 === 84)
  chk('addendum: 9-10-17 on base 9: h = 8, K = 36', (2 * 36) / 9 === 8 && 0.5 * 9 * 8 === 36)
  chk('addendum: 9-10-17 on base 17: foot 154/17, h = 72/17', Math.abs((289 + 100 - 81) / 34 - 154 / 17) < 1e-12 && Math.abs(Math.sqrt(100 - (154 / 17) ** 2) - 72 / 17) < 1e-12 && 0.5 * 17 * (72 / 17) === 36)
}
chk('pond park 240 - 24 = 216', 20 * 12 - 0.5 * 6 * 8 === 216)
chk('sweep exhibits: sides sqrt20 vs sqrt80', Math.abs(Math.sqrt(2 * 2 + 4 * 4) - 4.4721359) < 1e-6 && Math.abs(Math.sqrt(8 * 8 + 4 * 4) - 8.9442719) < 1e-6)

/* ---------------- PINS (audit the part file) ---------------- */
console.log('PINS — part-geo901.ts')
const SHIPPED = readFileSync(CH09_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('export const lessonGeo901'), SHIPPED.indexOf('export const lessonGeo902'))
if (PART.length > 0) {
  const src = PART
  chk('identity id', src.includes("id: 'geo-areas-of-rectangles-parallelograms-and-triangles'"))
  chk("identity number '9.1'", src.includes("number: '9.1'"))
  chk('identity title', src.includes('Areas of Rectangles, Parallelograms and Triangles'))
  chk('export name', src.includes('export const lessonGeo901: Lesson'))
  chk('prerequisites exact chain', src.includes("['geo-the-undefined-words-and-the-defined-ones', 'geo-euclids-five-postulates-the-rules-of-the-game', 'geo-pythagoras-proved-the-theorem-earned', 'geo-parallelograms-and-their-family-tree']"))
  chk('sources key', src.includes("'geo-ch09-master-plan'"))
  chk('quiz key [3,2,0,1,4]', /answer: 3,[\s\S]*?answer: 2,[\s\S]*?answer: 0,[\s\S]*?answer: 1,[\s\S]*?answer: 4,/.test(src))
  chk('5 quiz items with 5 options each', (src.match(/kind: 'quiz'/g) || []).length === 1 && (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
  const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
  const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
  chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
  chk('15 exercises', (src.slice(src.indexOf("kind: 'exercises'")).match(/q: '/g) || []).length === 15, (src.slice(src.indexOf("kind: 'exercises'")).match(/q: '/g) || []).length)
  const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
  chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
  chk('every exercise has a solution', (src.match(/solution: \[/g) || []).length === 15)
  chk('8 body figures + 3 solution figures', (src.match(/kind: 'figure'/g) || []).length === 8 && (src.match(/svg: geo91Fig/g) || []).length === 11, [(src.match(/kind: 'figure'/g) || []).length, (src.match(/svg: geo91Fig/g) || []).length])
  chk('terms block present', src.includes("kind: 'terms'"))
  chk('formula cards present', src.includes("kind: 'formula'"))
  chk('table present', src.includes("kind: 'table'"))
  chk('equation with tag', /\\tag\{9\.1\}/.test(src))
  chk('2+ examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2)
  chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2)
  chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
  chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
  chk('no junk strings', !/NaN|TODO|XXX/.test(src) && !/(?<!the-)undefined(?!-words)/.test(src.replace('geo-the-undefined-words-and-the-defined-ones', '')))
  // word floor: strip svg/template code roughly, count words in quoted strings
  const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
  const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
  chk('word floor >= 6500', words >= 6500, words)
  console.log(`      (word count proxy: ${words})`)
} else {
  chk('part file exists', false, PART)
}

  return { id: 'geo901 engines+pins', pass, fail }
}

async function sectionGeo902(): Promise<SectionResult> {


/**
 * v-geo902.ts — verify-first ENGINE + PIN harness for GEO lesson 9.2
 * "Heron's Formula, Derived" (RUN 139, the orchestrator-written seat after
 * the gateway wall of 2026-11-30 — 4 dead Task calls this run).
 *
 * ENGINE: recomputes EVERY pinned number (the run-138 master pin set,
 * scripts/pin_check_geo138.py 98/98 green, the 9.2 block) by brute force.
 * PINS: audit the part file — identity, quiz key [4,1,0,2,3], census,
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

/* ---------------- ENGINE (pure math) ---------------- */
console.log('ENGINE — 9.2 Heron machines')
const heron = (a: number, b: number, c: number) => {
  const s = (a + b + c) / 2
  return { s, K: Math.sqrt(s * (s - a) * (s - b) * (s - c)) }
}
{
  // the witness battery, every row
  const rows: [number, number, number, number, number[]][] = [
    [3, 4, 5, 6, [3, 2, 1]],
    [5, 12, 13, 30, [10, 3, 2]],
    [5, 5, 6, 12, [3, 3, 2]],
    [8, 15, 17, 60, [12, 5, 3]],
    [9, 10, 17, 36, [9, 8, 1]],
    [4, 13, 15, 24, [12, 3, 1]],
    [13, 14, 15, 84, [8, 7, 6]],
  ]
  for (const [a, b, c, K, off] of rows) {
    const h = heron(a, b, c)
    chk(`${a}-${b}-${c}: s + offcuts`, [h.s - a, h.s - b, h.s - c].join() === off.join(), [h.s - a, h.s - b, h.s - c])
    chk(`${a}-${b}-${c}: K = ${K}`, h.K === K, h.K)
  }
  const eq = heron(6, 6, 6)
  chk('equilateral 6: K = 9sqrt3', Math.abs(eq.K - 9 * Math.sqrt(3)) < 1e-12 && Math.abs(eq.K - 15.5884573) < 1e-6, eq.K)
  const t111213 = heron(11, 12, 13)
  chk('11-12-13: K = 6sqrt105', Math.abs(t111213.K - 6 * Math.sqrt(105)) < 1e-12 && Math.abs(t111213.K - 61.4817046) < 1e-6, t111213.K)
  const t357 = heron(60, 100, 140)
  chk('3:5:7 p300: K = 1500sqrt3', Math.abs(t357.K - 1500 * Math.sqrt(3)) < 1e-9 && Math.abs(t357.K - 2598.0762114) < 1e-6, t357.K)
  chk('3:5:7 parts machine', (300 / 15) * 3 === 60 && (300 / 15) * 5 === 100 && (300 / 15) * 7 === 140)
  chk('9-10-17 product 1296, root 36', 18 * 9 * 8 * 1 === 1296 && Math.sqrt(1296) === 36)
  chk('8-15-17 factored twin', 40 * 24 * 10 * 6 === 16 * 3600 && Math.sqrt((16 * 3600) / 16) === 60)
  chk('13-14-15 factored twin 42·16·14·12 = 112896', 42 * 16 * 14 * 12 === 112896)
  chk('112896/16 = 7056, sqrt = 84', 112896 / 16 === 7056 && Math.sqrt(7056) === 84)
}
{
  // the AL algebra, all three base choices of the flagship
  const foot = (a: number, b: number, c: number) => {
    const x = (a * a + c * c - b * b) / (2 * a)
    const h = Math.sqrt(c * c - x * x)
    return { x, h, K: 0.5 * a * h }
  }
  const f14 = foot(14, 15, 13)
  chk('base 14: x = 5, h = 12, K = 84', f14.x === 5 && f14.h === 12 && f14.K === 84, f14)
  const f15 = foot(15, 13, 14)
  chk('base 15: x = 8.4, h = 11.2, K = 84', Math.abs(f15.x - 8.4) < 1e-12 && Math.abs(f15.h - 11.2) < 1e-12 && f15.K === 84, f15)
  const f13 = foot(13, 14, 15)
  chk('base 13: x = 99/13, h = 168/13, K = 84', Math.abs(f13.x - 99 / 13) < 1e-12 && Math.abs(f13.h - 168 / 13) < 1e-12 && f13.K === 84, f13)
  chk('base-13 fraction arithmetic 28224/169', Math.abs(225 - (99 / 13) * (99 / 13) - 28224 / 169) < 1e-9)
  chk('equilateral foot: x = 3, h = 3sqrt3', Math.abs(foot(6, 6, 6).h - 3 * Math.sqrt(3)) < 1e-12 && Math.abs(3 * Math.sqrt(3) - 5.1961524) < 1e-6)
  chk('9-10-17 fractional height 72/17', Math.abs(foot(17, 10, 9).h - 72 / 17) < 1e-9, foot(17, 10, 9).h)
  chk('11-12-13 surd height 12sqrt105/13', Math.abs(foot(13, 11, 12).h - (12 * Math.sqrt(105)) / 13) < 1e-12)
}
{
  // the exam archetypes
  chk('6-10-30 archetype: third side 14, s 15, product 675', 30 - 6 - 10 === 14 && 15 * 9 * 5 * 1 === 675)
  chk('6-10-30: sqrt675 = 15sqrt3', Math.abs(Math.sqrt(675) - 15 * Math.sqrt(3)) < 1e-12 && Math.abs(15 * Math.sqrt(3) - 25.9807621) < 1e-6)
  chk('fence posts: 30/2 = 15', 30 / 2 === 15)
  chk('flywheel cap: equilateral 4 → 4sqrt3', Math.abs(heron(4, 4, 4).K - 4 * Math.sqrt(3)) < 1e-12)
  chk('flywheel wall: 12 + 4sqrt3 ≈ 18.9282032', Math.abs(12 + 4 * Math.sqrt(3) - 18.9282032) < 1e-6)
  chk('equilateral backwards: a² = 100, a = 10', (25 * Math.sqrt(3)) / (Math.sqrt(3) / 4) === 100 && Math.sqrt(100) === 10)
  chk('equilateral 25sqrt3 ≈ 43.3012702', Math.abs(25 * Math.sqrt(3) - 43.3012702) < 1e-6)
  chk('equilateral 10 forwards: 15·5·5·5 = 1875 = 625·3', 15 * 5 * 5 * 5 === 1875 && Math.abs(Math.sqrt(1875) - 25 * Math.sqrt(3)) < 1e-12)
}
{
  // the Brahmagupta door: anchor + the 5-6-7-8 run
  const brah = (a: number, b: number, c: number, d: number) => {
    const s = (a + b + c + d) / 2
    return Math.sqrt((s - a) * (s - b) * (s - c) * (s - d))
  }
  chk('rectangle 6x8 anchor: 48', brah(6, 8, 6, 8) === 48)
  chk('rectangle diagonal 10 (3-4-5 scaled)', Math.sqrt(6 * 6 + 8 * 8) === 10)
  chk('5-6-7-8: K = sqrt1680 = 2sqrt420', Math.abs(brah(5, 6, 7, 8) - Math.sqrt(1680)) < 1e-12 && Math.abs(brah(5, 6, 7, 8) - 2 * Math.sqrt(420)) < 1e-12 && Math.abs(brah(5, 6, 7, 8) - 40.9878031) < 1e-6)
  chk('quiz item 3: Heron on 9-12-15 also 54', heron(9, 12, 15).K === 54)
  chk('quiz item 4 wrong-triangle trap: 6-10-10 is not the plot', 6 + 10 + 10 !== 30)
}
{
  // the incircle/offcut picture (r = K/s = 4 for the flagship)
  chk('flagship inradius r = K/s = 4', 84 / 21 === 4)
  chk('offcuts 6+8+7 = 21 = s', 6 + 8 + 7 === 21)
  chk('tangent geometry at u=16: B→T = 96 px = 6u', (206 - 110) / 16 === 6)
  chk('tangent geometry: C→T = 128 px = 8u', (334 - 206) / 16 === 8)
  chk('figure scale checks 13-14-15 at u=16', Math.hypot(80, 192) === 208 && Math.hypot(144, 192) === 240 && 334 - 110 === 224)
  chk('ratio triangle at u=2 true to scale', Math.abs(Math.hypot(185.7, 74.2) - 200) < 0.05 && Math.abs(Math.hypot(94.3, 74.2) - 120) < 0.05)
  chk('base-13 mini at u=8 true to scale', Math.abs(Math.hypot(60.9, 103.4) - 120) < 0.1 && Math.abs(Math.hypot(43.1, 103.4) - 112) < 0.1)
}

/* ---------------- PINS (audit the part file) ---------------- */
console.log('PINS — part-geo902.ts')
const SHIPPED = readFileSync(CH09_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('export const lessonGeo902'), SHIPPED.indexOf('export const lessonGeo903'))
if (PART.length > 0) {
  const src = PART
  chk('identity id', src.includes("id: 'geo-herons-formula-derived'"))
  chk("identity number '9.2'", src.includes("number: '9.2'"))
  chk('identity title', src.includes('Heron\\u2019s Formula, Derived'))
  chk('export name', src.includes('export const lessonGeo902: Lesson'))
  chk('prerequisites exact chain', src.includes("['geo-pythagoras-proved-the-theorem-earned', 'geo-parallelograms-and-their-family-tree', 'geo-areas-of-rectangles-parallelograms-and-triangles']"))
  chk('sources key', src.includes("'geo-ch09-master-plan'"))
  chk('quiz key [4,1,0,2,3]', /answer: 4,[\s\S]*?answer: 1,[\s\S]*?answer: 0,[\s\S]*?answer: 2,[\s\S]*?answer: 3,/.test(src))
  chk('5 quiz items with 5 options each', (src.match(/kind: 'quiz'/g) || []).length === 1 && (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
  const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
  const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
  chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
  chk('15 exercises', (src.slice(src.indexOf("kind: 'exercises'")).match(/q: '/g) || []).length === 15, (src.slice(src.indexOf("kind: 'exercises'")).match(/q: '/g) || []).length)
  const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
  chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
  chk('every exercise has a solution', (src.match(/solution: \[/g) || []).length === 15)
  chk('8 body figures + 3 solution figures', (src.match(/kind: 'figure'/g) || []).length === 8 && (src.match(/svg: geo92Fig/g) || []).length === 11, [(src.match(/kind: 'figure'/g) || []).length, (src.match(/svg: geo92Fig/g) || []).length])
  chk('terms block present', src.includes("kind: 'terms'"))
  chk('formula cards present', src.includes("kind: 'formula'"))
  chk('list block with roman marker', src.includes("marker: 'roman'"))
  chk('table present', src.includes("kind: 'table'"))
  chk('equation with tag', /\\tag\{9\.2\}/.test(src))
  chk('2+ examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2)
  chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2)
  chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
  chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
  chk('no junk strings', !/NaN|TODO|XXX/.test(src) && !/(?<!the-)undefined(?!-words)/.test(src.replace('geo-the-undefined-words-and-the-defined-ones', '')))
  // word floor: strip svg/template code roughly, count words in quoted strings
  const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
  const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
  chk('word floor >= 8000', words >= 8000, words)
  console.log(`      (word count proxy: ${words})`)
} else {
  chk('part file exists', false, PART)
}

  return { id: 'geo902 engines+pins', pass, fail }
}

async function sectionGeo903(): Promise<SectionResult> {


/**
 * v-geo903.ts — verify-first ENGINE + PIN harness for GEO lesson 9.3
 * "Sectors, Segments and Combinations of Figures" (RUN 140 — the stray
 * from RUN 139's timed-out 139-C agent, validated then fixed: the
 * Exercise 7 plate repriced to radius 12, the flag outline decimal
 * corrected, the 3π last-digit rounding, the witness table added).
 *
 * ENGINE: recomputes EVERY pinned number (scripts/pin_check_geo138.py's
 * 9.3 block, 98/98 green — the engine wins over the spec's two typos:
 * n=96 area is 3.1393502, not the spec's 3.1393505; the 120° segment
 * rounds to 22.1106546, not the spec's 22.1106545).
 * PINS: audit the part file — identity, quiz key [1,4,3,0,2], census,
 * word floor, figure laws, caption law, TeX double-backslash law, plus
 * the three repair receipts.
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
const r7 = (x: number): number => Math.round(x * 1e7) / 1e7
const d7 = (x: number): string => x.toFixed(7)

/* ---------------- ENGINE (pure math) ---------------- */
console.log('ENGINE — 9.3 sector machines')
const PI = Math.PI
{
  // 60° slice of the radius-6 plate
  chk('plate 36π', r7(36 * PI) === 113.0973355, d7(36 * PI))
  chk('60° sector = 6π', r7((60 / 360) * PI * 36) === r7(6 * PI) && d7(6 * PI) === '18.8495559', d7(6 * PI))
  chk('60° arc = 2π', r7((60 / 360) * 2 * PI * 6) === r7(2 * PI) && d7(2 * PI) === '6.2831853', d7(2 * PI))
  chk('60° chord = 6 (hexagon-side fact)', r7(2 * 6 * Math.sin((30 * PI) / 180)) === 6)
  chk('arc − chord gap', d7(2 * PI - 6) === '0.2831853', d7(2 * PI - 6))
  // quarter of radius 7 — both routes
  chk('quarter r7 machine 49π/4', d7((90 / 360) * PI * 49) === '38.4845100', d7((90 / 360) * PI * 49))
  chk('quarter r7 22/7 route exactly 38.5', 49 * (22 / 7) / 4 === 38.5)
  chk('fraction surcharge 0.0154900', d7(38.5 - (49 * PI) / 4) === '0.0154900', d7(38.5 - (49 * PI) / 4))
  // 72° of radius 10
  chk('72° sector 20π', d7((72 / 360) * PI * 100) === '62.8318531', d7((72 / 360) * PI * 100))
  chk('72° arc 4π', d7((72 / 360) * 2 * PI * 10) === '12.5663706', d7((72 / 360) * 2 * PI * 10))
  chk('72° chord 2·10·sin36°', d7(20 * Math.sin((36 * PI) / 180)) === '11.7557050', d7(20 * Math.sin((36 * PI) / 180)))
  // semicircle radius 5
  chk('semicircle r5 area 12.5π', d7((180 / 360) * PI * 25) === '39.2699082', d7((180 / 360) * PI * 25))
  chk('semicircle r5 boundary 5π+10', d7(5 * PI + 10) === '25.7079633', d7(5 * PI + 10))
  // arcs on the r=6 plate (table + quiz cells)
  chk('90° arc r6 = 3π rounded 9.4247780', d7(3 * PI) === '9.4247780', d7(3 * PI))
  chk('120° arc r6 = 4π', d7(4 * PI) === '12.5663706', d7(4 * PI))
  // exercise witnesses
  chk('ex1 45° r8: area 8π', d7((45 / 360) * PI * 64) === '25.1327412', d7((45 / 360) * PI * 64))
  chk('ex1 45° r8: arc 2π', d7((45 / 360) * 2 * PI * 8) === '6.2831853', d7((45 / 360) * 2 * PI * 8))
  chk('ex2 quarter r14: 49π', d7((90 / 360) * PI * 196) === '153.9380400', d7((90 / 360) * PI * 196))
  chk('ex2 boundary 7π + 28', d7(7 * PI + 28) === '49.9911486', d7(7 * PI + 28))
  chk('ex3 arc r9 120°: 6π', d7((120 / 360) * 2 * PI * 9) === '18.8495559', d7((120 / 360) * 2 * PI * 9))
  chk('ex6 arc r7 60°: 7π/3', d7((60 / 360) * 2 * PI * 7) === '7.3303829', d7((60 / 360) * 2 * PI * 7))
  chk('ex6 chord r7 60° = 7', r7(2 * 7 * Math.sin((30 * PI) / 180)) === 7)
  chk('ex6 gap 7π/3 − 7', d7((7 * PI) / 3 - 7) === '0.3303829', d7((7 * PI) / 3 - 7))
}

console.log('ENGINE — 9.3 segment machines')
{
  // 90° at radius 6
  chk('90° r6 sector 9π', d7((90 / 360) * PI * 36) === '28.2743339', d7((90 / 360) * PI * 36))
  chk('90° r6 O-triangle 18', 0.5 * 6 * 6 === 18)
  chk('90° r6 segment 9π − 18', d7(9 * PI - 18) === '10.2743339', d7(9 * PI - 18))
  // 120° at radius 6 — the halved-angle build
  chk('120° r6 sector 12π', d7((120 / 360) * PI * 36) === '37.6991118', d7((120 / 360) * PI * 36))
  chk('120° r6 half-chord 3√3', d7(3 * Math.sqrt(3)) === '5.1961524', d7(3 * Math.sqrt(3)))
  chk('120° r6 chord 6√3', d7(6 * Math.sqrt(3)) === '10.3923048', d7(6 * Math.sqrt(3)))
  chk('120° r6 Pythagoras 9 + 27 = 36', 9 + 27 === 36 && 3 * 3 + (3 * Math.sqrt(3)) ** 2 === 36)
  chk('120° r6 O-triangle 9√3', d7(9 * Math.sqrt(3)) === '15.5884573', d7(9 * Math.sqrt(3)))
  chk('120° r6 segment rounds to 22.1106546', r7(12 * PI - 9 * Math.sqrt(3)) === 22.1106546, d7(12 * PI - 9 * Math.sqrt(3)))
  // exercise 5: 90° at radius 10
  chk('ex5 sector 25π', d7((90 / 360) * PI * 100) === '78.5398163', d7((90 / 360) * PI * 100))
  chk('ex5 triangle 50', 0.5 * 10 * 10 === 50)
  chk('ex5 segment 25π − 50', d7(25 * PI - 50) === '28.5398163', d7(25 * PI - 50))
  // exercise 7: 120° at radius 12 (the repriced plate)
  chk('ex7 sector 48π', d7((120 / 360) * PI * 144) === '150.7964474', d7((120 / 360) * PI * 144))
  chk('ex7 half-chord 6√3', d7(6 * Math.sqrt(3)) === '10.3923048', d7(6 * Math.sqrt(3)))
  chk('ex7 chord 12√3', d7(12 * Math.sqrt(3)) === '20.7846097', d7(12 * Math.sqrt(3)))
  chk('ex7 Pythagoras 36 + 108 = 144', 36 + 108 === 144 && 6 * 6 + (6 * Math.sqrt(3)) ** 2 === 144)
  chk('ex7 O-triangle 36√3', d7(36 * Math.sqrt(3)) === '62.3538291', d7(36 * Math.sqrt(3)))
  chk('ex7 segment rounds to 88.4426183', r7(48 * PI - 36 * Math.sqrt(3)) === 88.4426183, d7(48 * PI - 36 * Math.sqrt(3)))
  chk('ex7 proportion: areas ×4 from r6', Math.abs(4 * (12 * PI - 9 * Math.sqrt(3)) - (48 * PI - 36 * Math.sqrt(3))) < 1e-9)
}

console.log('ENGINE — 9.3 the n-gon limit census (r = 1)')
{
  const area = (n: number) => (n / 2) * Math.sin((2 * PI) / n)
  const perim = (n: number) => n * 2 * Math.sin(PI / n)
  const rows: [number, string, string, string][] = [
    [3, '1.2990381', '5.1961524', '1.8425545'],
    [6, '2.5980762', '6.0000000', '0.5435164'],
    [12, '3.0000000', '6.2116571', '0.1415927'],
    [24, '3.1058285', '6.2652572', '0.0357641'],
    [48, '3.1326286', '6.2787004', '0.0089640'],
    [96, '3.1393502', '6.2820639', '0.0022425'],
    [192, '3.1410320', '6.2829049', '0.0005607'],
  ]
  for (const [n, a, p, g] of rows) {
    chk(`n=${n} area ${a}`, d7(area(n)) === a, d7(area(n)))
    chk(`n=${n} perimeter ${p}`, d7(perim(n)) === p, d7(perim(n)))
    chk(`n=${n} gap to π ${g}`, d7(PI - area(n)) === g, d7(PI - area(n)))
  }
  chk('n=12 area exactly 3', Math.abs(area(12) - 3) < 1e-12, area(12))
  chk('gaps shrink by quartering: 24→48 > 48→96', 0.0268001 > 0.0067216 && d7(area(48) - area(24)) === '0.0268001' && d7(area(96) - area(48)) === '0.0067216')
  chk('ratio 0.0357641/0.1415927 = 0.2526', Math.abs(0.0357641 / 0.1415927 - 0.2526) < 5e-5)
  chk('ratio 0.0089640/0.0357641 = 0.2506', Math.abs(0.0089640 / 0.0357641 - 0.2506) < 5e-5)
  chk('half-perimeter bound: π > 3.1410319 is TRUE', 6.2820639 / 2 > 3.1410319 && d7(6.2820639 / 2) === '3.1410319', d7(6.2820639 / 2))
  // Archimedes' window
  chk('lower bound 3 10/71', d7(3 + 10 / 71) === '3.1408451', d7(3 + 10 / 71))
  chk('upper bound 3 1/7', d7(3 + 1 / 7) === '3.1428571', d7(3 + 1 / 7))
  chk('window width 1/497', Math.abs(1 / 497 - (1 / 7 - 10 / 71)) < 1e-15 && d7(1 / 497) === '0.0020121')
  chk('96-gon outside, 192-gon inside the band', 3.1393502 < 3 + 10 / 71 && 3.1410320 > 3 + 10 / 71 && 3.1410320 < 3 + 1 / 7)
}

console.log('ENGINE — 9.3 combinations (additivity)')
{
  chk('L-shape whole − hole 120 − 35 = 85', 12 * 10 - 7 * 5 === 85)
  chk('L-shape split 50 + 35 = 85', 5 * 10 + 7 * 5 === 85)
  chk('window glass 12 + 2π', d7(12 + 2 * PI) === '18.2831853', d7(12 + 2 * PI))
  chk('window frame 10 + 2π (interior 4-edge excluded)', d7(3 + 4 + 3 + PI * 2) === '16.2831853', d7(3 + 4 + 3 + PI * 2))
  chk('garden paths 60 + 40 − 4 = 96', 30 * 2 + 20 * 2 - 2 * 2 === 96)
  chk('garden grass 600 − 96 = 504', 600 - 96 === 504)
  chk('forget-trap 100 paths / 500 grass, fiction 4 per side', 30 * 2 + 20 * 2 === 100 && 600 - 100 === 500 && 504 - 500 === 4 && 100 - 96 === 4)
  chk('four 14 × 9 blocks = 504', 4 * (14 * 9) === 504)
  chk('house 36 + 9 = 45', 6 * 6 + 0.5 * 6 * 3 === 45)
  chk('house roof line 6√2', d7(2 * 3 * Math.sqrt(2)) === '8.4852814', d7(2 * 3 * Math.sqrt(2)))
  chk('flag cloth 96 + 30 = 126', 12 * 8 + 0.5 * 12 * 5 === 126)
  chk('flag slant √61', d7(Math.sqrt(61)) === '7.8102497', d7(Math.sqrt(61)))
  chk('flag outline 12 + 16 + 2√61 = 43.6204994 (the repaired decimal)', d7(12 + 16 + 2 * Math.sqrt(61)) === '43.6204994', d7(12 + 16 + 2 * Math.sqrt(61)))
  chk('trapezium ½(10 + 6)·4 = 32', 0.5 * (10 + 6) * 4 === 32)
  chk('trapezium + semicircle 32 + 2π', d7(32 + 2 * PI) === '38.2831853', d7(32 + 2 * PI))
  chk('trapezium leg 2√20 = 8.9442719', Math.abs(Math.sqrt(20) - 4.4721360) < 1e-6 && d7(2 * Math.sqrt(20)) === '8.9442719', d7(2 * Math.sqrt(20)))
  chk('trapezium outline 10 + 2 + 2√20 + 2π = 27.2274572', d7(10 + 2 + 2 * Math.sqrt(20) + 2 * PI) === '27.2274572', d7(10 + 2 + 2 * Math.sqrt(20) + 2 * PI))
  chk('ex12 shaded 196 − 49π', d7(196 - 49 * PI) === '42.0619600', d7(196 - 49 * PI))
  // quiz option spot checks
  chk('quiz opt 9π + 18 = 46.2743339', d7(9 * PI + 18) === '46.2743339', d7(9 * PI + 18))
  chk('quiz opt 12 + 4π = 24.5663706', d7(12 + 4 * PI) === '24.5663706', d7(12 + 4 * PI))
  chk('quiz opt 12 × 2π = 75.3982237', d7(12 * 2 * PI) === '75.3982237', d7(12 * 2 * PI))
}

/* ---------------- PINS (audit the part file) ---------------- */
console.log('PINS — part-geo903.ts')
const SHIPPED = readFileSync(CH09_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('/* lesson 9.3'), SHIPPED.indexOf('export const chapter9'))
if (PART.length > 0) {
  const src = PART
  chk('identity id', src.includes("id: 'geo-sectors-segments-and-combinations-of-figures'"))
  chk("identity number '9.3'", src.includes("number: '9.3'"))
  chk('identity title', src.includes('Sectors, Segments and Combinations of Figures'))
  chk('export name', src.includes('export const lessonGeo903: Lesson'))
  chk('prerequisites exact chain', src.includes("['geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-herons-formula-derived', 'geo-angles-in-a-circle-centre-circumference-segment']"))
  chk('sources key', src.includes("'geo-ch09-master-plan'"))
  chk('quiz key [1,4,3,0,2]', /answer: 1,[\s\S]*?answer: 4,[\s\S]*?answer: 3,[\s\S]*?answer: 0,[\s\S]*?answer: 2,/.test(src))
  chk('5 quiz items with explains', (src.match(/kind: 'quiz'/g) || []).length === 1 && (src.match(/explain: '/g) || []).length === 5)
  const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
  const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
  chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
  const exSeg = src.slice(src.indexOf("kind: 'exercises'"))
  chk('15 exercises', (exSeg.match(/q: '/g) || []).length === 15, (exSeg.match(/q: '/g) || []).length)
  chk('every exercise has a solution', (exSeg.match(/solution: \[/g) || []).length === 15)
  const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
  chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
  chk('10 body figures', (src.match(/kind: 'figure'/g) || []).length === 10, (src.match(/kind: 'figure'/g) || []).length)
  const solFigs = (exSeg.match(/svg: geo93Sol/g) || []).length
  chk('3 solution figures in exercises', solFigs === 3, solFigs)
  chk('terms block present', src.includes("kind: 'terms'"))
  chk('formula cards present', src.includes("kind: 'formula'"))
  chk('list block with roman marker', src.includes("marker: 'roman'"))
  chk('2 tables (census + slice witness)', (src.match(/kind: 'table'/g) || []).length === 2, (src.match(/kind: 'table'/g) || []).length)
  chk('witness table rows true', src.includes("['90°', '9π ≈ 28.2743339', '18 (perpendicular legs)', '9π − 18 ≈ 10.2743339']") && src.includes("['120°', '12π ≈ 37.6991118', '9√3 ≈ 15.5884573 (halved-angle)', '12π − 9√3 ≈ 22.1106546']"))
  chk('census table n=96 row 3.1393502', src.includes("['96', '3.75°', '3.1393502', '6.2820639', '0.0022425', 'Archimedes’ polygon']"))
  chk('equation with tag', /\\tag\{9\.3\}/.test(src))
  chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
  chk('3+ examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 3, (src.match(/Illustration \d/g) || []).length)
  chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
  chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
  chk('no junk strings', !/NaN|TODO|XXX/.test(src))
  // the three repair receipts
  chk('REPAIR 1: r=12 plate column ships 88.4426183', (src.match(/88\.4426183/g) || []).length >= 4, (src.match(/88\.4426183/g) || []).length)
  const s1 = src.slice(src.indexOf('const geo93SolSeg120'), src.indexOf('/* SOLUTION FIGURE S2'))
  chk('REPAIR 1: S1 helper fully repriced to r=12', !/sector 12π|chord 6√3|triangle 9√3|segment 12π|apothem '3'|22\.1106546/.test(s1) && s1.includes('88.4426183') && s1.includes('hypotenuse 12'), s1.length)
  chk('REPAIR 2: flag outline 43.6204994 ships, 35.6204994 gone', src.includes('43.6204994') && !src.includes('35.6204994'))
  chk('REPAIR 3: 3π option 9.4247780 ships, 9.4247779 gone', src.includes('9.4247780') && !src.includes('9.4247779'))
  // word floor: strip svg/template code roughly, count words in quoted strings
  const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
  const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
  chk('word floor >= 8000', words >= 8000, words)
  console.log(`      (word count proxy: ${words})`)
} else {
  chk('part file exists', false, PART)
}

  return { id: 'geo903 engines+pins', pass, fail }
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
  z('Z01 chapter number is 9', chapter9.number === 9)
  z('Z02 chapter slug', chapter9.slug === 'areas-in-geometry', chapter9.slug)
  z('Z03 chapter status complete', chapter9.status === 'complete', chapter9.status)
  z('Z04 three lessons shipped', chapter9.lessons.length === 3, String(chapter9.lessons.length))
  z('Z05 plannedLessons is empty (nothing outstanding)', (chapter9.plannedLessons ?? []).length === 0, JSON.stringify(chapter9.plannedLessons ?? []))
  const ids = chapter9.lessons.map((l) => l.id)
  z('Z06 lesson ids in teaching order', JSON.stringify(ids) === JSON.stringify(['geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-herons-formula-derived', 'geo-sectors-segments-and-combinations-of-figures']), ids.join(','))
  z('Z07 lesson numbers 9.1..9.3', JSON.stringify(chapter9.lessons.map((l) => l.number)) === JSON.stringify(['9.1', '9.2', '9.3']), chapter9.lessons.map((l) => l.number).join(','))
  z('Z08 lesson titles exact (the planned census honoured)', JSON.stringify(chapter9.lessons.map((l) => l.title)) === JSON.stringify(['Areas of Rectangles, Parallelograms and Triangles', 'Heron\u2019s Formula, Derived', 'Sectors, Segments and Combinations of Figures']), chapter9.lessons.map((l) => l.title).join(' | '))
  const wcs = chapter9.lessons.map((l) => countLessonWords(l))
  console.log(`  Z word counts: ${wcs.join(', ')}`)
  z('Z09 word floors (>= 8000 each)', wcs.every((w) => w >= 8000), wcs.join(', '))
  for (const [i, l] of chapter9.lessons.entries()) {
    z(`Z10.${i + 1} quiz block present`, l.blocks.some((b) => b.kind === 'quiz'))
    z(`Z11.${i + 1} exercises block present`, l.blocks.some((b) => b.kind === 'exercises'))
    z(`Z12.${i + 1} terms + formula cards present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'))
  }
  const expectedPrereqs: string[][] = [
    ['geo-the-undefined-words-and-the-defined-ones', 'geo-euclids-five-postulates-the-rules-of-the-game', 'geo-pythagoras-proved-the-theorem-earned', 'geo-parallelograms-and-their-family-tree'],
    ['geo-pythagoras-proved-the-theorem-earned', 'geo-parallelograms-and-their-family-tree', 'geo-areas-of-rectangles-parallelograms-and-triangles'],
    ['geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-herons-formula-derived', 'geo-angles-in-a-circle-centre-circumference-segment'],
  ]
  for (const [i, l] of chapter9.lessons.entries()) {
    z(`Z13.${i + 1} prerequisites exact (the teaching chain)`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(expectedPrereqs[i]), JSON.stringify(l.prerequisites ?? []))
  }
  z('Z14 the shipped source exists', existsSync(CH09_SRC))
  const shippedText = readFileSync(CH09_SRC, 'utf8')
  z('Z15 the shipped source exports all three lessons', ['lessonGeo901', 'lessonGeo902', 'lessonGeo903'].every((n) => shippedText.includes(`export const ${n}`)))
  // ---- the book census (the honest closed-chapter shape) ----
  z('Z16 book status complete (the run-147 close: the book 12/12)', geometry.status === 'complete', geometry.status)
  z('Z17 twelve chapters planned', geometry.chapters.length === 12, String(geometry.chapters.length))
  z('Z18 chapters 1-9 complete', geometry.chapters.slice(0, 9).every((c) => c.status === 'complete'), geometry.chapters.slice(0, 9).map((c) => c.status).join('/'))
  z('Z19 chapter 12 complete too (the census as of the run-147 close)', geometry.chapters.slice(11).every((c) => c.status === 'complete'))
  z('Z20 the geo- prefix in use', ids.every((id) => id.startsWith('geo-')))
  z('Z21 every lesson carries a real body', chapter9.lessons.every((l) => l.blocks.length >= 10))
  const chapterWords = chapter9.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z22 the shipped body is non-trivial (> 24,000 words)', chapterWords > 24000, String(chapterWords))
  const keys = chapter9.lessons.map((l) => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  })
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  z('Z23 quiz keys are the pinned three, pairwise distinct', JSON.stringify(keys) === JSON.stringify(['32014', '41023', '14302']) && new Set(keys).size === 3, keys.join(','))
  // the whole-book key disjointness: the three new keys vs EVERY quiz key
  // shipped in chapters 1-8 (31 shipped lessons before this close)
  const shippedKeys: string[] = []
  for (const c of geometry.chapters.slice(0, 8)) {
    for (const l of c.lessons) {
      const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
      if (qb) shippedKeys.push(qb.items.map((i) => i.answer).join(''))
    }
  }
  console.log(`  Z shipped quiz keys in ch.1-8: ${shippedKeys.length}`)
  z('Z24 the three new keys are disjoint from ALL shipped keys', shippedKeys.length >= 30 && shippedKeys.every((k) => !keys.includes(k)), JSON.stringify(shippedKeys.filter((k) => keys.includes(k))))
  z('Z25 the three lesson ids are unique', new Set(ids).size === 3)
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionGeo901(),
    await sectionGeo902(),
    await sectionGeo903(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-book5-ch09: verdict ================')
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
