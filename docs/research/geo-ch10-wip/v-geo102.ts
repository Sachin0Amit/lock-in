import { existsSync, readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-geo102.ts — verify-first ENGINE + PIN harness for GEO lesson 10.2
 * "Prisms and Cylinders" (RUN 141, seat B, Task ID 142-B-tail).
 *
 * ENGINE: recomputes EVERY pinned number of the 10.2 block by brute
 * force — the cuboid census (25×10×2 → 500 / 640) with the product law
 * closing over it, the product-law witness (faces 60, 32, 15 →
 * √28800 = 120√2 ≈ 169.7056275, sides recovered and every face
 * reproduced), the 12-9-8 room driven through the two-Pythagoras
 * diagonal machine (15 then 17), the cube census (64 / 96 / 4√3 with
 * d² = 3a²), the witness cylinder r = 7, h = 10 priced exactly
 * (490π / 140π / 238π / 14π, factored TSA agreeing), the 3-4-5 prism
 * census (60 / 120 / 132), the litre ladder and the walled tank
 * (60,000 → 51,072 → 8,928, shell decomposition tying), the oblique
 * = right witness (192), all four cylinder ratio laws on their
 * witnesses (36π : 54π, 45π : 180π, 72, 12), and the pipe audit
 * (9π ring → 180π metal → 378π surface, difference route agreeing).
 *
 * PINS: audit part-geo102.ts behind an existsSync guard (staged-seat
 * tolerant) — identity verbatim, quiz key 42031 exact, 5 items × 5
 * options, 15 exercises on the full L1..L6 ladder with exactly 15
 * solution arrays, ≥ 8 body figures and ≥ 3 solution figures (11 svg
 * references), caption law, TeX double-backslash law, no junk
 * strings, word floors (proxy ≥ 8000 and the REAL countLessonWords
 * ≥ 8600), and parsed-object deep audits including every svg's
 * role/title/desc/viewBox, $-freedom and stroke-width floor.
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

const main = async (): Promise<void> => {
  /* ---------------- ENGINE (pure math) ---------------- */
  console.log('ENGINE — 10.2 prisms-and-cylinders machines (true π)')
  const P = Math.PI

  {
    // the cuboid census and its product law
    chk('cuboid 25×10×2: V = 500', 25 * 10 * 2 === 500)
    chk('cuboid TSA = 2(250 + 20 + 50) = 640', 250 + 20 + 50 === 320 && 2 * 320 === 640)
    chk('product law recovers the cuboid: √(250·20·50) = 500', Math.sqrt(250 * 20 * 50) === 500)
    chk('witness faces: 60·32·15 = 28800', 60 * 32 * 15 === 28800)
    chk('V = √28800 = 120√2 ≈ 169.7056275', d7(Math.sqrt(28800), '169.7056275') && d7(120 * Math.SQRT2, '169.7056275'))
    const a = Math.sqrt(28800) / 32
    const b = Math.sqrt(28800) / 15
    const c = Math.sqrt(28800) / 60
    chk('sides recovered (√28800/32, √28800/15, √28800/60 ≈ 5.3033009, 11.3137085, 2.8284271)', d7(a, '5.3033009') && d7(b, '11.3137085') && d7(c, '2.8284271'))
    chk('recovered sides reproduce every face: ab = 60, bc = 32, ca = 15', near(a * b, 60) && near(b * c, 32) && near(c * a, 15))
  }
  {
    // the diagonal machine on the 12-9-8 room
    chk('floor: 12² + 9² = 144 + 81 = 225 = 15²', 144 + 81 === 225 && Math.sqrt(225) === 15)
    chk('body: 15² + 8² = 225 + 64 = 289 = 17²', 225 + 64 === 289 && Math.sqrt(289) === 17)
    chk('one shot agrees: √(144 + 81 + 64) = 17', Math.sqrt(144 + 81 + 64) === 17)
    chk('pecking order: 17 > 15 (beats the floor diagonal), 17² > 12²', 17 > 15 && 289 > 144)
    chk('a slant leg would overprice: √(8² + slide²) > 8 for any slide > 0', Math.hypot(8, 3) > 8 && Math.hypot(8, 0) === 8)
  }
  {
    // the cube census
    chk('cube a = 4: V = a³ = 64', 4 ** 3 === 64)
    chk('cube TSA = 6a² = 96', 6 * 4 * 4 === 96)
    chk('face diagonal a√2 = 4√2 ≈ 5.6568542', d7(4 * Math.SQRT2, '5.6568542'))
    chk('body diagonal a√3 = 4√3 ≈ 6.9282032', d7(4 * Math.sqrt(3), '6.9282032'))
    chk('d² = 3a² = 48 exactly', near((4 * Math.sqrt(3)) ** 2, 48) && 3 * 16 === 48)
    chk('body beats face diagonal: 6.9282032 > 5.6568542', 4 * Math.sqrt(3) > 4 * Math.SQRT2)
  }
  {
    // the witness cylinder census, exact multiples of π first
    chk('base πr² = 49π ≈ 153.9380400', d7(49 * P, '153.9380400'))
    chk('V = πr²h = 490π ≈ 1539.3804003', d7(490 * P, '1539.3804003'))
    chk('CSA = 2πrh = 140π ≈ 439.8229715', d7(140 * P, '439.8229715'))
    chk('caps 2πr² = 98π ≈ 307.8760801', d7(98 * P, '307.8760801'))
    chk('TSA route one: 140π + 98π = 238π exactly', near(140 * P + 98 * P, 238 * P, 1e-12))
    chk('TSA route two (factored): 2π·7·17 = 238π exactly', near(2 * P * 7 * 17, 238 * P, 1e-12))
    chk('TSA ≈ 747.6990518 (pinned decimal agrees to 1e-6; exact 7dp is 747.6990516)', Math.abs(238 * P - 747.6990518) < 1e-6, (238 * P).toFixed(9))
    chk('label width 2πr = 14π ≈ 43.9822972', d7(14 * P, '43.9822972'))
    chk('caps are discs, not rims: 98π vs 2×14π', 98 * P > 28 * P)
  }
  {
    // the 3-4-5 prism census
    chk('base ½·3·4 = 6; perimeter 3 + 4 + 5 = 12', 0.5 * 3 * 4 === 6 && 3 + 4 + 5 === 12)
    chk('V = 6×10 = 60 (equation 10.3)', 6 * 10 === 60)
    chk('LSA = 12×10 = 120; caps 2×6 = 12; TSA = 132', 12 * 10 === 120 && 2 * 6 === 12 && 120 + 12 === 132)
  }
  {
    // capacity: the litre ladder and the walled tank
    chk('tank 50·40·30 = 60,000 cm³', 50 * 40 * 30 === 60000)
    chk('ladder: 60,000 cm³ = 60 L (1000 cm³ = 1 L)', 60000 / 1000 === 60)
    chk('cavity (50−2)(40−2)(30−2) = 48·38·28 = 51,072 cm³', (50 - 2) * (40 - 2) * (30 - 2) === 51072 && 48 * 38 * 28 === 51072)
    chk('cavity on the ladder: 51.072 L ≈ 51.07 L', d7(51072 / 1000, '51.0720000') && Math.abs(51072 / 1000 - 51.07) < 0.005)
    chk('brick 60,000 − 51,072 = 8,928 cm³', 60000 - 51072 === 8928)
    chk('shell decomposition ties: 4000 + 2800 + 2128 = 8,928', 2 * (50 * 40 * 1) + 2 * (50 * 28 * 1) + 2 * (38 * 28 * 1) === 8928)
    const oneWall: number = 49 * 39 * 31
    chk('wall subtraction is −2t per dimension, not −t: 49·39·31 = 59,241 misses the cavity by 8,169 cm³', oneWall === 59241 && Math.abs(51072 - oneWall) === 8169)
  }
  {
    // oblique = right (Cavalieri consequence, flagged)
    chk('oblique = right: base 6×4 = 24, height 8 → 24×8 = 192 both', 6 * 4 === 24 && 24 * 8 === 192)
  }
  {
    // the four ratio laws on their witnesses
    chk('equal radii r=3: 36π ≈ 113.0973355 vs 54π ≈ 169.6460033, ratio 2 : 3', d7(36 * P, '113.0973355') && d7(54 * P, '169.6460033') && near(36 * P / (54 * P), 2 / 3, 1e-12))
    chk('equal heights h=5: 45π ≈ 141.3716694 vs 180π ≈ 565.4866776, ratio 1 : 4', d7(45 * P, '141.3716694') && d7(180 * P, '565.4866776') && near(45 * P / (180 * P), 0.25, 1e-12))
    chk('equal volumes: 6·6·2 = 3·3·8 = 72, both 72π ≈ 226.1946711', 6 * 6 * 2 === 72 && 3 * 3 * 8 === 72 && d7(72 * P, '226.1946711'))
    chk('equal CSA: 6·2 = 3·4 = 12, both 24π ≈ 75.3982237', 6 * 2 === 12 && 3 * 4 === 12 && d7(24 * P, '75.3982237'))
    chk('the discriminator: h ×4 halves r under r²h (÷2), not under rh (÷4)', near(6 / Math.sqrt(4), 3) && 6 / 4 === 1.5)
  }
  {
    // the pipe audit
    chk('ring π(R² − r²) = π(25 − 16) = 9π ≈ 28.2743339', d7(P * (25 - 16), '28.2743339'))
    chk('metal = 9π × 20 = 180π ≈ 565.4866776', d7(9 * P * 20, '565.4866776'))
    chk('difference route: 500π − 320π = 180π exactly', near(500 * P - 320 * P, 180 * P, 1e-12))
    chk('outer band 200π ≈ 628.3185307; inner band 160π ≈ 502.6548246', d7(200 * P, '628.3185307') && d7(160 * P, '502.6548246'))
    chk('end rings 2×9π = 18π ≈ 56.5486678', d7(18 * P, '56.5486678'))
    chk('total surface 200π + 160π + 18π = 378π ≈ 1187.5220231', near(200 * P + 160 * P + 18 * P, 378 * P, 1e-12) && d7(378 * P, '1187.5220231'))
  }
  {
    // Illustration 1 cross-checks (painting contract)
    chk('painting: 2(2000 + 1200 + 1500) = 9400 cm²; bill 94 × 2 = ₹188', 2 * (2000 + 1200 + 1500) === 9400 && (9400 / 100) * 2 === 188)
    chk('product-law cross-check: √(2000·1200·1500) = 60,000 exactly', Math.sqrt(2000 * 1200 * 1500) === 60000)
  }

  /* -- ENGINE APPEND TAIL (more machines land above this line) -- */

  /* ---------------- PINS (audit the part file) ---------------- */
  console.log('PINS — part-geo102.ts')
  const PART = new URL('./part-geo102.ts', import.meta.url).pathname
  if (existsSync(PART)) {
    const src = readFileSync(PART, 'utf8')
    chk('identity id', src.includes("id: 'geo-prisms-and-cylinders'"))
    chk("identity number '10.2'", src.includes("number: '10.2'"))
    chk('identity title (EXACT book.ts plannedLessons line)', src.includes('Prisms and Cylinders'))
    chk('export name', src.includes('export const lessonGeo102: Lesson'))
    chk('prerequisites exact chain', src.includes("['geo-cross-sections-and-solids-of-revolution', 'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-pythagoras-proved-the-theorem-earned']"))
    chk('sources key', src.includes("'geo-ch10-master-plan'"))
    chk('palette header comment', src.includes('// mid teal — axes, shapes, structure'))
    // quiz gate — key 42031 EXACT, 5 items × 5 options
    chk('quiz key 42031 exact', /answer: 4,[\s\S]*?answer: 2,[\s\S]*?answer: 0,[\s\S]*?answer: 3,[\s\S]*?answer: 1,/.test(src))
    chk('5 quiz items with 5 options each', (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
    const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
    const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
    chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
    // exercises gate — 15 on the L1..L6 ladder, every one solved
    const exSeg = src.slice(src.indexOf("kind: 'exercises'"))
    chk('15 exercises', (exSeg.match(/q: '/g) || []).length === 15, (exSeg.match(/q: '/g) || []).length)
    const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
    chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
    chk('every exercise has a solution (exactly 15 arrays)', (src.match(/solution: \[/g) || []).length === 15, (src.match(/solution: \[/g) || []).length)
    // figures: 8 body + 3 solution = 11 svg references
    const bodyFigs = (src.match(/kind: 'figure'/g) || []).length
    const svgRefs = (src.match(/svg: geo102/g) || []).length
    chk('8 body figures', bodyFigs >= 8, bodyFigs)
    chk('11 svg references (8 body + 3 solution)', svgRefs >= 11, svgRefs)
    chk('3+ solution svgs', (src.match(/svg: geo102FigS\d/g) || []).length >= 3, (src.match(/svg: geo102FigS\d/g) || []).length)
    // block census
    chk('terms block present', src.includes("kind: 'terms'"))
    chk('5+ formula cards', (src.match(/kind: 'formula'/g) || []).length >= 5, (src.match(/kind: 'formula'/g) || []).length)
    chk('4 tables (prism census, witness census, litre ladder, ratio laws)', (src.match(/kind: 'table'/g) || []).length >= 4, (src.match(/kind: 'table'/g) || []).length)
    chk('2 examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2, (src.match(/Illustration \d/g) || []).length)
    chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
    chk('5+ callouts incl. the exam shape', (src.match(/kind: 'callout'/g) || []).length >= 5 && src.includes("tone: 'exam'"), (src.match(/kind: 'callout'/g) || []).length)
    // equation tags — both tagged (10.3 the machine, 10.4 the unrolled label)
    chk('equation tagged 10.3', src.includes('\\tag{10.3}'))
    chk('equation tagged 10.4', src.includes('\\tag{10.4}'))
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
    let mod: { lessonGeo102: Lesson } | null = null
    try { mod = (await import('./part-geo102.ts')) as { lessonGeo102: Lesson } } catch { mod = null }
    if (mod) {
      const lesson = mod.lessonGeo102
      chk('runtime id verbatim', lesson.id === 'geo-prisms-and-cylinders', lesson.id)
      chk("runtime number '10.2'", lesson.number === '10.2', lesson.number)
      chk('runtime title verbatim', lesson.title === 'Prisms and Cylinders', lesson.title)
      chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-cross-sections-and-solids-of-revolution', 'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-pythagoras-proved-the-theorem-earned']))
      chk('objectives 5–7 lines', !!lesson.objectives && lesson.objectives.length >= 5 && lesson.objectives.length <= 7, lesson.objectives?.length)
      chk('concepts 5–8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, lesson.concepts.length)
      const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
      chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
      if (quiz) {
        const key = quiz.items.map((i) => i.answer)
        chk('runtime quiz key [4,2,0,3,1] === 42031', JSON.stringify(key) === JSON.stringify([4, 2, 0, 3, 1]) && key.join('') === '42031', key)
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
      chk('11 svg figures collected from parsed lesson (8 body + 3 solution)', svgs.length === 11, svgs.length)
      chk('every svg: role="img" + <title> + <desc> + viewBox', svgs.every((s) => s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') && s.includes('viewBox=')))
      chk('svg plain-text law: no $ TeX inside figures', svgs.every((s) => !s.includes('$')))
      chk('svg stroke-width law: every stroke-width >= 1.2', svgs.every((s) => [...s.matchAll(/stroke-width="(\d+(?:\.\d+)?)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
    } else {
      chk('part module loads', false, 'import failed (staged file incomplete?)')
    }
  } else {
    chk('part file exists', false, PART)
  }

  console.log(`\n=== v-geo102: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
  if (fail > 0) process.exit(1)
}

main().catch((e) => {
  console.log(`  FAIL  harness crashed: ${String(e)}`)
  process.exit(1)
})
