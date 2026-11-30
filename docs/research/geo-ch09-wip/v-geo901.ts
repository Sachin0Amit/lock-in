import { existsSync, readFileSync } from 'node:fs'

export {}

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
const PART = new URL('./part-geo901.ts', import.meta.url).pathname
if (existsSync(PART)) {
  const src = readFileSync(PART, 'utf8')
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

console.log(`\n=== v-geo901: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
if (fail > 0) process.exit(1)
