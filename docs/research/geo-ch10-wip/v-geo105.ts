import { existsSync, readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-geo105.ts — verify-first ENGINE + PIN harness for GEO lesson 10.5
 * "Relation in Half Angle of Cone and Solid Angle at Vertex" (RUN 141,
 * seat E, Task ID 141-E).
 *
 * ENGINE: recomputes EVERY pinned number of the 10.5 block by brute force —
 * the apex right triangle (6-8-10, 5-12-13, plus the 3-4-5, 8-15-17 and
 * 12-35-37 cousins), the steradian census (4π full sphere, 2π hemisphere),
 * the 2π(1−cos α) machine verified by OUR OWN Simpson integration to 1e-6
 * at α = 90°, 60°, 30° (the honest flag: the exact antiderivative is
 * calculus — our numerics certify), the witness cones priced (0.4π and
 * 2π/13), the machine read backwards, and the inverse-square pair
 * (α = 60° cap at r = 1 → π, at r = 2 → 4π).
 *
 * PINS: audit part-geo105.ts behind an existsSync guard (staged-seat
 * tolerant) — identity verbatim, quiz key 30142 exact, word floors
 * (proxy ≥ 8000 and the REAL countLessonWords ≥ 8600), ≥ 7 body figures
 * and ≥ 3 solution figures, caption law, TeX double-backslash law, no
 * junk strings, and parsed-object deep audits.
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
  console.log('ENGINE — 10.5 half-angle and solid-angle machines (true π)')
  const P = Math.PI
  // composite Simpson (n even) — OUR OWN verification of the machine
  const simpson = (f: (x: number) => number, a: number, b: number, n: number): number => {
    const h = (b - a) / n
    let s = f(a) + f(b)
    for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 === 0 ? 2 : 4)
    return (s * h) / 3
  }
  const machine = (aDeg: number): number => 2 * P * (1 - Math.cos((aDeg * P) / 180))
  const simpsonOmega = (aDeg: number, n = 64): number => 2 * P * simpson(Math.sin, 0, (aDeg * P) / 180, n)

  {
    // the apex right triangle: 6-8-10 witness
    chk('6-8-10: 36 + 64 = 100 = 10²', 36 + 64 === 100 && 6 * 6 + 8 * 8 === 100)
    chk('6-8-10 sin(θ/2) = r/l = 0.6', 6 / 10 === 0.6)
    chk('6-8-10 cos(θ/2) = h/l = 0.8', 8 / 10 === 0.8)
    chk('6-8-10 tan(θ/2) = r/h = 0.75', 6 / 8 === 0.75)
    chk('6-8-10 half angle arcsin(0.6) = 36.8698976°', d7(Math.asin(0.6) * DEG, '36.8698976'), (Math.asin(0.6) * DEG).toFixed(7))
    chk('6-8-10 apex angle 2× = 73.7397953°', d7(2 * Math.asin(0.6) * DEG, '73.7397953'))
    chk('arctan(0.75) returns the same half angle (two ratios, one angle)', d7(Math.atan(0.75) * DEG, '36.8698976'))
    chk('arccos(0.8) agrees too', d7(Math.acos(0.8) * DEG, '36.8698976'))
  }
  {
    // the 5-12-13 flashlight witness
    chk('5-12-13: 25 + 144 = 169 = 13²', 25 + 144 === 169 && 5 * 5 + 12 * 12 === 169)
    chk('5-12-13 sin = 5/13 = 0.3846154', d7(5 / 13, '0.3846154'))
    chk('5-12-13 cos = 12/13 = 0.9230769', d7(12 / 13, '0.9230769'))
    chk('5-12-13 tan = 5/12 = 0.4166667', d7(5 / 12, '0.4166667'))
    chk('5-12-13 half angle = 22.6198649°', d7(Math.asin(5 / 13) * DEG, '22.6198649'))
    chk('5-12-13 apex θ = 45.2397299° (the FOV twin)', d7(2 * Math.asin(5 / 13) * DEG, '45.2397299'))
    chk('arctan(5/12) = arcsin(5/13) — same triangle, same angle', d7(Math.atan(5 / 12) * DEG, '22.6198649'))
  }
  {
    // the cousins used in exercises (similar triangles and new triples)
    chk('3-4-5 cone has the SAME apex as 6-8-10 (similar triangles)', d7(Math.asin(3 / 5) * DEG, '36.8698976') && d7(Math.atan(3 / 4) * DEG, '36.8698976'))
    chk('8-15-17: 64 + 225 = 289; half angle 28.0724869°', 64 + 225 === 289 && d7(Math.asin(8 / 17) * DEG, '28.0724869'))
    chk('8-15-17 apex 56.1449739°, sin 0.4705882, cos 0.8823529, tan 0.5333333', d7(2 * Math.asin(8 / 17) * DEG, '56.1449739') && d7(8 / 17, '0.4705882') && d7(15 / 17, '0.8823529') && d7(8 / 15, '0.5333333'))
    chk('12-35-37: 144 + 1225 = 1369; half angle 18.9246444°', 144 + 1225 === 1369 && d7(Math.asin(12 / 37) * DEG, '18.9246444'))
    chk('12-35-37 apex 37.8492888°, sin 0.3243243, cos 0.9459459, tan 0.3428571', d7(2 * Math.asin(12 / 37) * DEG, '37.8492888') && d7(12 / 37, '0.3243243') && d7(35 / 37, '0.9459459') && d7(12 / 35, '0.3428571'))
  }
  {
    // the radian memory (the plane-angle sibling)
    chk('full circle = 2π rad = 6.2831853', d7(2 * P, '6.2831853'))
    chk('arc witness r=3, θ=100°: s = 5.2359878', d7(3 * (100 * P) / 180, '5.2359878'))
    chk('60° = 1.0471976 rad', d7(60 * P / 180, '1.0471976'))
  }
  {
    // the steradian census: ω = A/r²
    chk('full sphere ω = 4π = 12.5663706 sr', d7(4 * P, '12.5663706'))
    chk('hemisphere ω = 2π = 6.2831853 sr', d7(2 * P, '6.2831853'))
    chk('face-census: unit-sphere skin 4π(1)² = 4π; half of it 2π', near(4 * P * 1, 4 * P) && near(4 * P / 2, 2 * P))
    chk('α=60° cap on the unit sphere: A = π = 3.1415927 (machine)', d7(machine(60), '3.1415927'))
    chk('α=60° cap: Simpson64 agrees to 1e-6', Math.abs(simpsonOmega(60) - machine(60)) < 1e-6)
  }
  {
    // THE 2π(1−cos α) MACHINE, verified by our own Simpson integration
    chk('machine Ω(90°) = 2π = 6.2831853', d7(machine(90), '6.2831853') && near(machine(90), 2 * P))
    chk('machine Ω(60°) = π = 3.1415927', d7(machine(60), '3.1415927') && near(machine(60), P))
    chk('machine Ω(30°) = 2π(1−√3/2) = 0.8417872', d7(machine(30), '0.8417872') && d7(Math.sqrt(3) / 2, '0.8660254'))
    chk('Simpson64 Ω(90°) = 6.2831853…, agrees to 1e-6', Math.abs(simpsonOmega(90) - machine(90)) < 1e-6, Math.abs(simpsonOmega(90) - machine(90)))
    chk('Simpson64 Ω(60°) = 3.1415927…, agrees to 1e-6', Math.abs(simpsonOmega(60) - machine(60)) < 1e-6)
    chk('Simpson64 Ω(30°) = 0.8417872…, agrees to 1e-6', Math.abs(simpsonOmega(30) - machine(30)) < 1e-6)
    chk('Simpson64 Ω(45°) = 1.8403024…, agrees to 1e-6 (exercise witness)', d7(machine(45), '1.8403024') && Math.abs(simpsonOmega(45) - machine(45)) < 1e-6)
  }
  {
    // Simpson convergence study at α = 60° (exercise L6 witness)
    const e = (n: number): number => Math.abs(2 * P * simpson(Math.sin, 0, P / 3, n) - P)
    chk('Simpson n=4: Ω = 3.1416753 (err 8.27e-5)', d7(2 * P * simpson(Math.sin, 0, P / 3, 4), '3.1416753') && e(4) < 1e-4)
    chk('Simpson n=8: Ω = 3.1415978 (err 5.13e-6)', d7(2 * P * simpson(Math.sin, 0, P / 3, 8), '3.1415978') && e(8) < 1e-5)
    chk('Simpson n=16: Ω = 3.1415930 (err 3.2e-7)', d7(2 * P * simpson(Math.sin, 0, P / 3, 16), '3.1415930') && e(16) < 1e-6)
    chk('error falls ~16× per panel doubling (Simpson is order 4)', e(4) / e(8) > 15 && e(4) / e(8) < 17, e(4) / e(8))
    chk('n=64 lands inside 1e-6 of π', e(64) < 1e-6)
  }
  {
    // the witness cones priced
    chk('6-8-10 cone: Ω = 2π(1 − 0.8) = 0.4π = 1.2566371 sr', d7(machineDegCos(0.8), '1.2566371') && d7(0.4 * P, '1.2566371'))
    function machineDegCos(c: number): number {
      return 2 * P * (1 - c)
    }
    chk('6-8-10 Ω = 2π/5 exactly (cos = 4/5)', near(2 * P * (1 - 4 / 5), (2 * P) / 5))
    chk('5-12-13 flashlight: Ω = 2π(1/13) = 2π/13 = 0.4833219 sr', d7(2 * P * (1 - 12 / 13), '0.4833219') && d7((2 * P) / 13, '0.4833219'))
    chk('3-4-5 cone prices the SAME 1.2566371 (shape, not size)', d7(2 * P * (1 - 4 / 5), '1.2566371'))
    chk('8-15-17 cone: Ω = 4π/17 = 0.7391983 sr', d7(2 * P * (1 - 15 / 17), '0.7391983') && d7((4 * P) / 17, '0.7391983'))
    chk('12-35-37 cone: Ω = 4π/37 = 0.3396316 sr', d7(2 * P * (1 - 35 / 37), '0.3396316') && d7((4 * P) / 37, '0.3396316'))
    chk('α=45° cone: Ω = 2π(1−√2/2) = 1.8403024 sr', d7(2 * P * (1 - Math.SQRT1_2), '1.8403024') && d7(Math.SQRT1_2, '0.7071068'))
    chk('cap A = Ω·r² at α=45°, r=5: 46.0075592', d7(2 * P * (1 - Math.SQRT1_2) * 25, '46.0075592'))
    chk('6-8-10 cap on the l=10 sphere: Ω·100 = 40π = 125.6637061', d7(0.4 * P * 100, '125.6637061'))
  }
  {
    // the machine read backwards
    chk('Ω = π ⇒ cos α = 1/2 ⇒ α = 60°', near(1 - P / (2 * P), 0.5) && d7(Math.acos(0.5) * DEG, '60.0000000'))
    chk('Ω = 0.4π ⇒ cos α = 0.8 ⇒ α = 36.8698976° (the 6-8-10 apex again)', d7(Math.acos(0.8) * DEG, '36.8698976'))
    chk('Ω = 2π/13 ⇒ cos α = 12/13 ⇒ α = 22.6198649°', d7(Math.acos(12 / 13) * DEG, '22.6198649'))
  }
  {
    // the inverse-square consequence
    chk('α=60° cap at r=1: A = π = 3.1415927', d7(machine(60) * 1, '3.1415927'))
    chk('α=60° cap at r=2: A = 4π = 12.5663706', d7(machine(60) * 4, '12.5663706'))
    chk('α=60° cap at r=3: A = 9π = 28.2743339 (the L5 witness)', d7(machine(60) * 9, '28.2743339'))
    chk('ratio law: A(2r)/A(r) = 4, A(3r)/A(r) = 9 (exact integers)', near(machine(60) * 4 / (machine(60) * 1), 4, 1e-12) && near(machine(60) * 9 / (machine(60) * 1), 9, 1e-12))
  }
  {
    // sky fractions (face-census on the unit sphere)
    chk('α=90° cone = half the sky: 2π/4π = 1/2', near(machine(90) / (4 * P), 0.5, 1e-12))
    chk('α=60° cone = a quarter of the sky: π/4π = 1/4', near(machine(60) / (4 * P), 0.25, 1e-12))
    chk('α=30° cone: fraction (1−cos30°)/2 = 0.0669873', d7((1 - Math.cos(P / 6)) / 2, '0.0669873') && d7(machine(30) / (4 * P), '0.0669873'))
    chk('camera view cone: 2π/13 over 4π = 1/26 = 0.0384615 of the sphere', d7(((2 * P) / 13) / (4 * P), '0.0384615') && d7(1 / 26, '0.0384615'))
  }
  {
    // the lighthouse sweep (Illustration 1 witnesses)
    const cos10 = Math.cos((10 * P) / 180)
    const sweep = 2 * P * (1 - cos10)
    const Phi = (20 * P) / 180
    const inst = Phi * (1 - cos10)
    chk('lighthouse sweep Ω = 2π(1 − cos 10°) = 0.0954557 sr', d7(sweep, '0.0954557'))
    chk('sweep is 0.7596% of the sky: (1 − cos10°)/2', d7((1 - cos10) / 2, '0.0075961'))
    chk('instant fan Φ=20°, α=10°: Ω = Φ(1−cos10°) = 0.0053031 sr', d7(inst, '0.0053031'))
    chk('instant fan reduces to the machine when Φ = 2π', near(inst * (2 * P) / Phi, sweep, 1e-9))
    chk('patch at 3 km ≈ 47,728 m²; at 6 km ≈ 190,911 m² (ratio exactly 4)', near(inst * 9e6, 47727.85, 0.1) && near(inst * 3.6e7, 190911.4, 0.1) && near((inst * 3.6e7) / (inst * 9e6), 4, 1e-12))
  }

  /* -- ENGINE APPEND TAIL (more machines land above this line) -- */

  /* ---------------- PINS (audit the part file) ---------------- */
  console.log('PINS — part-geo105.ts')
  const PART = new URL('./part-geo105.ts', import.meta.url).pathname
  if (existsSync(PART)) {
    const src = readFileSync(PART, 'utf8')
    chk('identity id', src.includes("id: 'geo-half-angle-and-solid-angle-at-the-vertex'"))
    chk("identity number '10.5'", src.includes("number: '10.5'"))
    chk('identity title (EXACT book.ts plannedLessons line)', src.includes('Relation in Half Angle of Cone and Solid Angle at Vertex'))
    chk('export name', src.includes('export const lessonGeo105: Lesson'))
    chk('prerequisites exact chain', src.includes("['geo-pyramids-cones-and-frustums', 'geo-spheres-hemispheres-and-combinations-of-solids', 'geo-cross-sections-and-solids-of-revolution']"))
    chk('sources key', src.includes("'geo-ch10-master-plan'"))
    chk('palette header comment', src.includes('// mid blue — axes, angles, structure'))
    // quiz gate — key 30142 EXACT, 5 items × 5 options
    chk('quiz key 30142 exact', /answer: 3,[\s\S]*?answer: 0,[\s\S]*?answer: 1,[\s\S]*?answer: 4,[\s\S]*?answer: 2,/.test(src))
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
    // figures: 7 body + 3 solution = 10 svg references
    const bodyFigs = (src.match(/kind: 'figure'/g) || []).length
    const svgRefs = (src.match(/svg: geo105/g) || []).length
    chk('7 body figures', bodyFigs >= 7, bodyFigs)
    chk('10 svg references (body + solution)', svgRefs >= 10, svgRefs)
    chk('3+ solution svgs', (src.match(/svg: geo105S\d/g) || []).length >= 3, (src.match(/svg: geo105S\d/g) || []).length)
    // block census
    chk('terms block present', src.includes("kind: 'terms'"))
    chk('5+ formula cards', (src.match(/kind: 'formula'/g) || []).length >= 5, (src.match(/kind: 'formula'/g) || []).length)
    chk('3 tables (machine census, witness census, consolidated)', (src.match(/kind: 'table'/g) || []).length >= 3, (src.match(/kind: 'table'/g) || []).length)
    chk('2 examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 2, (src.match(/Illustration \d/g) || []).length)
    chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
    chk('6+ callouts incl. the exam shape', (src.match(/kind: 'callout'/g) || []).length >= 6 && src.includes("tone: 'exam'"), (src.match(/kind: 'callout'/g) || []).length)
    // equation tags — both tagged (10.5 the steradian, 10.6 the machine)
    chk('equation tagged 10.5', src.includes('\\tag{10.5}'))
    chk('equation tagged 10.6', src.includes('\\tag{10.6}'))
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
    let mod: { lessonGeo105: Lesson } | null = null
    try { mod = (await import('./part-geo105.ts')) as { lessonGeo105: Lesson } } catch { mod = null }
    if (mod) {
      const lesson = mod.lessonGeo105
      chk('runtime id verbatim', lesson.id === 'geo-half-angle-and-solid-angle-at-the-vertex', lesson.id)
      chk("runtime number '10.5'", lesson.number === '10.5', lesson.number)
      chk('runtime title verbatim', lesson.title === 'Relation in Half Angle of Cone and Solid Angle at Vertex', lesson.title)
      chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-pyramids-cones-and-frustums', 'geo-spheres-hemispheres-and-combinations-of-solids', 'geo-cross-sections-and-solids-of-revolution']))
      chk('objectives 5–7 lines', !!lesson.objectives && lesson.objectives.length >= 5 && lesson.objectives.length <= 7, lesson.objectives?.length)
      chk('concepts 5–8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, lesson.concepts.length)
      const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
      chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
      if (quiz) {
        chk('runtime quiz key [3,0,1,4,2]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([3, 0, 1, 4, 2]), quiz.items.map((i) => i.answer))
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
      chk('10 svg figures collected from parsed lesson', svgs.length === 10, svgs.length)
      chk('every svg: role="img" + <title> + <desc> + viewBox', svgs.every((s) => s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') && s.includes('viewBox=')))
      chk('svg plain-text law: no $ TeX inside figures', svgs.every((s) => !s.includes('$')))
      chk('svg stroke-width law: every stroke-width >= 1.2', svgs.every((s) => [...s.matchAll(/stroke-width="(\d+(?:\.\d+)?)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
    } else {
      chk('part module loads', false, 'import failed (staged file incomplete?)')
    }
  } else {
    chk('part file exists', false, PART)
  }

  console.log(`\n=== v-geo105: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
  if (fail > 0) process.exit(1)
}

main().catch((e) => {
  console.log(`  FAIL  harness crashed: ${String(e)}`)
  process.exit(1)
})
