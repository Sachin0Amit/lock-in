import { existsSync, readFileSync } from 'node:fs'

export {}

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
const PART = new URL('./part-geo902.ts', import.meta.url).pathname
if (existsSync(PART)) {
  const src = readFileSync(PART, 'utf8')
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

console.log(`\n=== v-geo902: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
if (fail > 0) process.exit(1)
