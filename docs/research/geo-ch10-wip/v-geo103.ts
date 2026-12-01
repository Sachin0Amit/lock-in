import { existsSync, readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-geo103.ts — verify-first ENGINE + PIN harness for GEO lesson 10.3
 * "Pyramids, Cones and Frustums" (RUN 141, seat C, Task ID 141-C).
 *
 * ENGINE: recomputes EVERY pinned number of the 10.3 block (master pin set
 * scripts/pin_check_geo140.py + seat-C spec) by brute force. Where a spec
 * decimal disagrees with the engine, THE ENGINE WINS (checked in-file).
 * PINS: audit the part file — identity verbatim, quiz key 01423 EXACT,
 * word-proxy floor >= 8000 (+ real countLessonWords >= 8600), >= 8 body and
 * >= 3 solution figures, caption law, TeX double-backslash law, no junk
 * strings, block census (2+ derivation / terms / formula / table / callout),
 * SVG law (role="img" + <title> + <desc>, plain text, no $).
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
const P = Math.PI
const near = (x: number, t: number, tol = 5e-7) => Math.abs(x - t) < tol

/* ---------------- ENGINE (pure math) ---------------- */
console.log('ENGINE — 10.3 pointed-solid machines')
{
  // the cube dissection: the special-case proof of the one-third law
  chk('cube 6³ = 216', 6 * 6 * 6 === 216)
  chk('each dissection pyramid = 72', 216 / 3 === 72)
  chk('pyramid B·h = 36·6 = 216 (so V = B·h/3 = 72)', 36 * 6 === 216 && 216 / 3 === 72)
  chk('edge 9: 729 → 243 each', 9 * 9 * 9 === 729 && 729 / 3 === 243)
  chk('edge 12: 1728 → 576 each', 12 * 12 * 12 === 1728 && 1728 / 3 === 576)
  chk('general: 3·(b³/3) = b³ at b = 6, 9, 12', [6, 9, 12].every((b) => 3 * (b ** 3 / 3) === b ** 3))
}
{
  // the pyramid census: square base a=10, height h=12
  chk('pyr V = ⅓·100·12 = 400', (100 * 12) / 3 === 400 && near((1 / 3) * 100 * 12, 400, 1e-9))
  chk('5-12-13 triple', 5 * 5 + 12 * 12 === 13 * 13)
  chk('face slant s = √(144+25) = 13', Math.sqrt(12 * 12 + 5 * 5) === 13)
  chk('LSA = 4·½·10·13 = 260', 4 * 0.5 * 10 * 13 === 260)
  chk('TSA = 260 + 100 = 360', 260 + 100 === 360)
  chk('edge-slant leg = a√2/2 = 7.0710678', near(5 * Math.SQRT2, 7.0710678, 5e-8))
  chk('edge slant e² = 194', 144 + 50 === 194)
  chk('edge slant e = √194 ≈ 13.9283883', near(Math.sqrt(194), 13.9283883, 5e-8))
  chk('LSA trap: ½·40·√194 = 278.5677655 (not 260)', near(0.5 * 40 * Math.sqrt(194), 278.5677655, 5e-8))
  chk('trap overshoot = 18.5677655', near(0.5 * 40 * Math.sqrt(194) - 260, 18.5677655, 5e-8))
}
{
  // the cone: 6-8-10 census
  chk('6-8-10: l = √(36+64) = 10', Math.sqrt(36 + 64) === 10)
  chk('cone V = ⅓π·36·8 = 96π ≈ 301.5928947', near((1 / 3) * P * 36 * 8, 96 * P) && near(96 * P, 301.5928947, 5e-8))
  chk('CSA = πrl = 60π ≈ 188.4955592', near(P * 6 * 10, 60 * P) && near(60 * P, 188.4955592, 5e-8))
  chk('TSA = πr(r+l) = 96π ≈ 301.5928947', near(P * 6 * 16, 96 * P) && near(96 * P, 301.5928947, 5e-8))
  chk('base area = 36π ≈ 113.0973355', near(36 * P, 113.0973355, 5e-8))
  chk('V = TSA witness: ⅓·36·8 = 96 and 6·16 = 96', (1 / 3) * 36 * 8 === 96 && 6 * 16 === 96)
  chk('witness condition rh = 3(r+l) at (6,8,10): 48 = 48', 6 * 8 === 3 * (6 + 10))
  chk('counter-witness (3,4,5): V = 12π ≈ 37.6991118 ≠ TSA = 24π ≈ 75.3982237',
    near(12 * P, 37.6991118, 5e-8) && near(24 * P, 75.3982237, 5e-8) && Math.abs(12 * P - 24 * P) > 1)
  chk('circumscribing cylinder: 288π ≈ 904.7786842, cone exactly one third',
    near(288 * P, 904.7786842, 5e-8) && near((1 / 3) * 288 * P, 96 * P))
}
{
  // the unroll certificate
  chk('arc = 2πr = 12π ≈ 37.6991118', near(12 * P, 37.6991118, 5e-8))
  chk('sector angle = (r/l)·360° = 216°', (6 / 10) * 360 === 216)
  chk('sector area = π·100·(216/360) = 60π', near(P * 100 * (216 / 360), 60 * P))
  chk('certificate closes: 60π = CSA = πrl both ways', near(P * 100 * 0.6, P * 6 * 10))
}
{
  // the frustum: R=4, r=2, h=6
  chk('frustum l² = 36+4 = 40', 36 + 4 === 40)
  chk('frustum l = 2√10 ≈ 6.3245553', near(2 * Math.sqrt(10), 6.3245553, 5e-8))
  chk('12√10 ≈ 37.9473319', near(12 * Math.sqrt(10), 37.9473319, 5e-8))
  chk('CSA = π(R+r)l = 12√10·π ≈ 119.2150592', near(12 * Math.sqrt(10) * P, 119.2150592, 5e-8))
  chk('TSA = π(20+12√10) ≈ 182.0469123', near(P * (20 + 12 * Math.sqrt(10)), 182.0469123, 5e-8))
  chk('open-top TSA = π(16+12√10) ≈ 169.4805416', near(P * (16 + 12 * Math.sqrt(10)), 169.4805416, 5e-8))
  chk('V = 56π ≈ 175.9291886', near(56 * P, 175.9291886, 5e-8))
  chk('direct formula: π·6/3·(16+4+8) = 56π agrees', near((P * 6 / 3) * (16 + 4 + 8), 56 * P))
}
{
  // the completion derivation
  chk('H = h·R/(R−r) = 6·4/2 = 12', (6 * 4) / 2 === 12)
  chk('big cone V = ⅓π·16·12 = 64π ≈ 201.0619298', near((1 / 3) * P * 16 * 12, 64 * P) && near(64 * P, 201.0619298, 5e-8))
  chk('small cone V = ⅓π·4·6 = 8π ≈ 25.1327412', near((1 / 3) * P * 4 * 6, 8 * P) && near(8 * P, 25.1327412, 5e-8))
  chk('64π − 8π = 56π', near(64 * P - 8 * P, 56 * P))
  chk('small height H−h = hr/(R−r) = 6', (6 * 2) / 2 === 6)
  chk('similarity ratio 2/6 = 4/12 = 1/2', Math.abs(2 / 6 - 4 / 12) < 1e-12)
  chk('big slant √160 = 4√10 ≈ 12.6491106', near(4 * Math.sqrt(10), 12.6491106, 5e-8))
  chk('small slant √40 = 2√10 and l = 4√10 − 2√10', near(Math.sqrt(36 + 4), 2 * Math.sqrt(10)))
  chk('CSA big = 16√10π ≈ 158.9534123', near(16 * Math.sqrt(10) * P, 158.9534123, 5e-8))
  chk('CSA small = 4√10π ≈ 39.7383531', near(4 * Math.sqrt(10) * P, 39.7383531, 5e-8))
  chk('CSA by subtraction = 12√10π = π(R+r)l ✓', near(16 * Math.sqrt(10) * P - 4 * Math.sqrt(10) * P, P * 6 * 2 * Math.sqrt(10)))
  chk('difference of cubes: (64−8)/2 = (16+8+4)', (4 ** 3 - 2 ** 3) / 2 === 16 + 8 + 4)
}
{
  // the glass witness: h=14, R=2, r=1
  chk('glass V = π·14/3·(4+1+2) = 98π/3 ≈ 102.6253600', near((P * 14 / 3) * 7, 98 * P / 3) && near(98 * P / 3, 102.6253600, 5e-8))
  chk('glass H = 14·2/1 = 28', (14 * 2) / 1 === 28)
  chk('glass big cone V = 112π/3 ≈ 117.2861257', near(112 * P / 3, 117.2861257, 5e-8))
  chk('glass small cone V = 14π/3 ≈ 14.6607657', near(14 * P / 3, 14.6607657, 5e-8))
  chk('glass completion: 112π/3 − 14π/3 = 98π/3 ✓', near(112 * P / 3 - 14 * P / 3, 98 * P / 3))
}
{
  // the tent witness
  chk('tent canvas = 60π ≈ 188.4955592 m²', near(60 * P, 188.4955592, 5e-8))
  chk('tent floor = 36π ≈ 113.0973355 m²', near(36 * P, 113.0973355, 5e-8))
  chk('tent air = 96π ≈ 301.5928947 m³', near(96 * P, 301.5928947, 5e-8))
  chk('per person = 96π/18 ≈ 16.7551608', near(96 * P / 18, 16.7551608, 5e-8))
  chk('floor 16: 16·18 = 288 ≤ 301.5928947', 16 * 18 <= 96 * P)
  chk('17 impossible: 17·18 = 306 > 301.5928947', 17 * 18 > 96 * P)
}
{
  // the water witness: inverted cone r=6, h=12, depth 4
  chk('water radius = 6·(4/12) = 2', 6 * (4 / 12) === 2)
  chk('water V = ⅓π·4·4 = 16π/3 ≈ 16.7551608', near((1 / 3) * P * 4 * 4, 16 * P / 3) && near(16 * P / 3, 16.7551608, 5e-8))
  chk('whole cone V = ⅓π·36·12 = 144π ≈ 452.3893421', near((1 / 3) * P * 36 * 12, 144 * P) && near(144 * P, 452.3893421, 5e-8))
  chk('fraction = (4/12)³ = 1/27 exactly', (4 / 12) ** 3 === 1 / 27)
  chk('water : whole = 1/27 exactly', near((16 * P / 3) / (144 * P), 1 / 27, 1e-12))
  chk('empty part = 144π − 16π/3 = 416π/3 ≈ 435.6341813', near(144 * P - 16 * P / 3, 416 * P / 3) && near(416 * P / 3, 435.6341813, 5e-8))
  chk('empty part IS a frustum R=6 r=2 h=8: π·8/3·(36+4+12) agrees', near((P * 8 / 3) * (36 + 4 + 12), 416 * P / 3))
  chk('water V and tent quotient share 16π/3 (both ≈ 16.7551608)', near(16 * P / 3, 96 * P / 18, 1e-12))
}
{
  // the cone ratio laws
  const v = (r: number, h: number) => (1 / 3) * P * r * r * h
  chk('witness r6 h2 = 24π ≈ 75.3982237', near(v(6, 2), 24 * P) && near(24 * P, 75.3982237, 5e-8))
  chk('witness r3 h8 = 24π — equal volumes', near(v(3, 8), 24 * P) && near(v(6, 2), v(3, 8)))
  chk('law V ∝ h at equal r: (6,4) doubles (6,2)', near(v(6, 4), 2 * v(6, 2)))
  chk('law V ∝ r² at equal h: (6,8) quadruples (3,8)', near(v(6, 8), 4 * v(3, 8)))
  chk('law r ∝ 1/√h at equal V: h ×4 → r ×1/2', near(v(6, 2), v(3, 8)) && Math.abs(6 / 3 - Math.sqrt(8 / 2)) < 1e-12)
}
{
  // exercise machines
  chk('pyr a6 h10: V = ⅓·36·10 = 120', (1 / 3) * 36 * 10 === 120)
  chk('cone 3-4-5: l = 5, V = 12π ≈ 37.6991118', Math.sqrt(9 + 16) === 5 && near(12 * P, 37.6991118, 5e-8))
  chk('cone 3-4-5: CSA = 15π ≈ 47.1238898', near(15 * P, 47.1238898, 5e-8))
  chk('cone 3-4-5: TSA = 24π ≈ 75.3982237 (V ≠ TSA here)', near(24 * P, 75.3982237, 5e-8))
  chk('pyr a12 h8: s = 10 (6-8-10), LSA = 240, TSA = 384',
    Math.sqrt(64 + 36) === 10 && 4 * 0.5 * 12 * 10 === 240 && 240 + 144 === 384)
  chk('cone 5-12-13: l = 13, CSA = 65π ≈ 204.2035225', Math.sqrt(25 + 144) === 13 && near(65 * P, 204.2035225, 5e-8))
  chk('cone 5-12-13: TSA = 90π ≈ 282.7433388', near(90 * P, 282.7433388, 5e-8))
  chk('cone 5-12-13: V = 100π ≈ 314.1592654', near(100 * P, 314.1592654, 5e-8))
  chk('frustum 6/3/4: l = 5, CSA = 45π ≈ 141.3716694', Math.sqrt(16 + 9) === 5 && near(45 * P, 141.3716694, 5e-8))
  chk('frustum 6/3/4: V = π·4/3·63 = 84π ≈ 263.8937829', near((P * 4 / 3) * 63, 84 * P) && near(84 * P, 263.8937829, 5e-8))
  chk('frustum 6/3/4 by completion: H = 8, 96π − 12π = 84π agrees',
    (4 * 6) / 3 === 8 && near((1 / 3) * P * 36 * 8, 96 * P) && near((1 / 3) * P * 9 * 4, 12 * P) && near(96 * P - 12 * P, 84 * P))
  chk('frustum 6/3/4 TSA = 45π + 36π + 9π = 90π ≈ 282.7433388', near(45 * P + 36 * P + 9 * P, 90 * P))
}

/* ---------------- PINS (audit the part file) ---------------- */
console.log('PINS — part-geo103.ts')
const PART = new URL('./part-geo103.ts', import.meta.url).pathname
if (existsSync(PART)) {
  const src = readFileSync(PART, 'utf8')
  chk('identity id', src.includes("id: 'geo-pyramids-cones-and-frustums'"))
  chk("identity number '10.3'", src.includes("number: '10.3'"))
  chk('identity title', src.includes("title: 'Pyramids, Cones and Frustums'"))
  chk('export name', src.includes('export const lessonGeo103: Lesson'))
  chk('prerequisites exact chain', src.includes("['geo-cross-sections-and-solids-of-revolution', 'geo-prisms-and-cylinders', 'geo-pythagoras-proved-the-theorem-earned', 'geo-sectors-segments-and-combinations-of-figures']"))
  chk('sources key', src.includes("'geo-ch10-master-plan'"))
  chk('quiz key 01423 EXACT', /answer: 0,[\s\S]*?answer: 1,[\s\S]*?answer: 4,[\s\S]*?answer: 2,[\s\S]*?answer: 3,/.test(src))
  chk('5 quiz items with 5 options each', (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
  const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
  const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
  chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
  const exSeg = src.slice(src.indexOf("kind: 'exercises'"))
  chk('15 exercises', (exSeg.match(/q: '/g) || []).length === 15, (exSeg.match(/q: '/g) || []).length)
  const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
  chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
  chk('every exercise has a solution', (src.match(/solution: \[/g) || []).length === 15)
  chk('8 body figure blocks', (src.match(/kind: 'figure'/g) || []).length === 8, (src.match(/kind: 'figure'/g) || []).length)
  chk('8 body svgs', (src.match(/svg: geo103Fig/g) || []).length === 8, (src.match(/svg: geo103Fig/g) || []).length)
  chk('4 illustration svgs >= 2', (src.match(/svg: geo103Ill/g) || []).length >= 2)
  chk('3+ solution svgs', (src.match(/svg: geo103Sol/g) || []).length >= 3, (src.match(/svg: geo103Sol/g) || []).length)
  chk('terms block present', src.includes("kind: 'terms'"))
  chk('5+ formula cards', (src.match(/kind: 'formula'/g) || []).length >= 5)
  chk('2+ tables', (src.match(/kind: 'table'/g) || []).length >= 2)
  chk('callouts present incl. exam-shape', src.includes("tone: 'exam'") && (src.match(/kind: 'callout'/g) || []).length >= 5)
  chk('equation with \\tag{10.3}', /\\tag\{10\.3\}/.test(src))
  chk('2+ examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2)
  chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
  chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
  chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
  chk('no junk strings', !/NaN|TODO|XXX|undefined/.test(src))
  // word floors: proxy over quoted strings, then the REAL countLessonWords
  const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
  const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
  chk('word-proxy floor >= 8000', words >= 8000, words)
  console.log(`      (word count proxy: ${words})`)
  // runtime pins: load the lesson object itself
  let mod: { lessonGeo103: Lesson } | null = null
  try { mod = await import('./part-geo103.ts') } catch { mod = null }
  if (mod) {
    const lesson = mod.lessonGeo103
    chk('runtime id verbatim', lesson.id === 'geo-pyramids-cones-and-frustums', lesson.id)
    chk("runtime number '10.3'", lesson.number === '10.3', lesson.number)
    chk('runtime title verbatim', lesson.title === 'Pyramids, Cones and Frustums', lesson.title)
    chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-cross-sections-and-solids-of-revolution', 'geo-prisms-and-cylinders', 'geo-pythagoras-proved-the-theorem-earned', 'geo-sectors-segments-and-combinations-of-figures']))
    const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
    chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
    if (quiz) {
      chk('runtime quiz key [0,1,4,2,3]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([0, 1, 4, 2, 3]), quiz.items.map((i) => i.answer))
      chk('runtime quiz 5 options each', quiz.items.every((i) => i.options.length === 5))
    }
    const real = countLessonWords(lesson)
    chk('real countLessonWords >= 8600', real >= 8600, real)
    console.log(`      (real countLessonWords: ${real})`)
    // every svg: role, title, desc, no $, no single-backslash TeX
    const svgs: string[] = []
    for (const b of lesson.blocks) {
      if (b.kind === 'figure') svgs.push(b.svg)
      if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
      if (b.kind === 'exercises') for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
    }
    chk('14+ svgs collected', svgs.length >= 14, svgs.length)
    chk('every svg: role img + title + desc + viewBox + no $ + no TeX', svgs.every((s) =>
      s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') &&
      s.includes('viewBox') && !s.includes('$') && !/\\[a-zA-Z]{2,}/.test(s)), svgs.filter((s) =>
      !(s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') &&
        s.includes('viewBox') && !s.includes('$') && !/\\[a-zA-Z]{2,}/.test(s))).length)
  } else {
    chk('part module loads', false, 'import failed (staged file incomplete?)')
  }
} else {
  chk('part file exists', false, PART)
}

console.log(`\n=== v-geo103: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
if (fail > 0) process.exit(1)
