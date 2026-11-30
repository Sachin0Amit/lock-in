import { existsSync, readFileSync } from 'node:fs'

export {}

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
const PART = new URL('./part-geo903.ts', import.meta.url).pathname
if (existsSync(PART)) {
  const src = readFileSync(PART, 'utf8')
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

console.log(`\n=== v-geo903: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
if (fail > 0) process.exit(1)
