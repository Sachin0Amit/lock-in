import { existsSync, readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-geo121.ts — verify-first ENGINE + PIN harness for GEO lesson 12.1
 * "Competition Geometry: the Craft" (ch. 12 seat 1, the RUN 146 bank,
 * Task ID 147-a of the RUN 147 close fire).
 *
 * ENGINE: recomputes EVERY pinned number of the auxiliary-line census
 * (master plan Engine 121, pinned pre-prose by scripts/pin_check_geo146.py
 * 82/0) — the hypotenuse-midpoint machine (3-4-5 → 2.5; 6-8-10 → 5; the
 * Apollonius median ½√(2a²+2b²−c²) landing on the same witnesses), the
 * radius-to-tangent perpendicular (OP=13, r=5 → PT=12; OP=25, r=7 → 24),
 * the power-of-a-point triptych (4·9=36 → 6; 6·8=4·12=48; 5·20=100 → 10),
 * the angle-bisector theorem (8:12 on BC=10 → BD=4, DC=6), Ptolemy
 * (6×8 rectangle → 100 = 10·10; square side 5 → 5√2 with d²=50), the
 * altitude-to-hypotenuse machine (5-12-13 → h=60/13=4.6153846, segments
 * 25/13 and 144/13 summing to 13 with h²=pq), the midline family
 * ((6+14)/2=10; half the third side), the angle-doubling flagship
 * (∠B=2∠C witness A=90/B=60/C=30 with BC=10 → AB=5, AC=5√3=8.6602540,
 * AC²=75=AB²+AB·BC), the standard-triangle bank (equilateral 10 → 5√3;
 * square 7 → 7√2=9.8994949; 30-60-90 = 1:√3:2), the cevian census (Ceva
 * medians and bisectors telescoping to 1, Menelaus signed 2/3·3/4·2=1),
 * and the isosceles-trapezium perpendiculars (bases 14/6, legs 5 →
 * projection 4, height 3).
 *
 * PINS: audit part-geo121.ts behind an existsSync guard (staged-seat
 * tolerant) — identity verbatim, quiz key 31024 exact ([3,1,0,2,4]), word
 * floors (proxy and the REAL countLessonWords >= 8600), 10 body + 4
 * solution figures, caption/TeX/caret/superscript + placeholder laws, and
 * parsed-object deep audits.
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
  console.log('ENGINE — 12.1 the auxiliary-line census')
  {
    // A1 the midpoint of the hypotenuse (the circumcentre of a right triangle)
    chk('3-4-5 hypotenuse midpoint: half of 5 is 2.5', 5 / 2 === 2.5)
    chk('6-8-10 hypotenuse midpoint: half of 10 is 5', 10 / 2 === 5)
    const mC = 0.5 * Math.sqrt(2 * 3 * 3 + 2 * 4 * 4 - 5 * 5)
    chk('Apollonius median to the hypotenuse: 1/2*sqrt(18+32-25) = 2.5', d7(mC, '2.5000000'), mC)
    const mC2 = 0.5 * Math.sqrt(2 * 6 * 6 + 2 * 8 * 8 - 10 * 10)
    chk('Apollonius 6-8-10: 1/2*sqrt(72+128-100) = 5', d7(mC2, '5.0000000'), mC2)
  }
  {
    // A2 the radius drawn to the tangent point is perpendicular
    chk('OP=13, r=5 -> tangent PT = 12 (5-12-13)', 13 * 13 - 5 * 5 === 144 && Math.sqrt(144) === 12)
    chk('OP=25, r=7 -> tangent PT = 24 (7-24-25)', 25 * 25 - 7 * 7 === 576 && Math.sqrt(576) === 24)
  }
  {
    // A3 power of a point
    chk('external point: 4*9 = 36 -> tangent 6', 4 * 9 === 36 && Math.sqrt(36) === 6)
    chk('intersecting chords: 6*8 = 48 = 4*12', 6 * 8 === 48 && 4 * 12 === 48)
    chk('tangent-squared: 5*20 = 100 -> tangent 10', 5 * 20 === 100 && Math.sqrt(100) === 10)
  }
  {
    // A4 the angle bisector theorem (the bisector auxiliary)
    chk('AB=8, AC=12 -> ratio 2:3; BC=10 -> BD=4, DC=6', near((10 * 8) / (8 + 12), 4) && near((10 * 12) / (8 + 12), 6))
    chk('BD + DC = BC closes the split', near(4 + 6, 10))
  }
  {
    // A5 Ptolemy
    chk('6x8 rectangle: 6*6 + 8*8 = 100 = 10*10 (both diagonals 10)', 6 * 6 + 8 * 8 === 100 && Math.hypot(6, 8) === 10)
    chk('square side 5: diagonal 5*sqrt(2) = 7.0710678', d7(5 * Math.sqrt(2), '7.0710678'))
    chk('square Ptolemy: 5*5 + 5*5 = d^2 = 50', 5 * 5 + 5 * 5 === 50)
  }
  {
    // A6 the altitude to the hypotenuse (similar right triangles)
    const h = (5 * 12) / 13
    chk('5-12-13 altitude: h = 60/13 = 4.6153846', d7(h, '4.6153846'), h)
    chk('hypotenuse segments 25/13 = 1.9230769 and 144/13 = 11.0769231', d7(25 / 13, '1.9230769') && d7(144 / 13, '11.0769231'))
    chk('segments sum: 25/13 + 144/13 = 13', near(25 / 13 + 144 / 13, 13))
    chk('h^2 = (25/13)*(144/13) (the geometric mean)', near(h * h, (25 / 13) * (144 / 13)))
  }
  {
    // A7 the midline / trapezium auxiliary
    chk('trapezium midline: (6+14)/2 = 10', (6 + 14) / 2 === 10)
    chk('triangle midline: half the third side, 5 -> 2.5', 5 / 2 === 2.5)
  }
  {
    // A8 the angle-doubling flagship: angle B = 2*angle C forces AC^2 = AB^2 + AB*BC
    const AB = 5
    const BC = 10
    const AC = 5 * Math.sqrt(3)
    chk('witness angles: A=90, B=60, C=30 sum to 180', 90 + 60 + 30 === 180)
    chk('AB = 10*sin(30) = 5', d7(BC * Math.sin(Math.PI / 6), '5.0000000'))
    chk('AC = 10*sin(60) = 8.6602540', d7(BC * Math.sin(Math.PI / 3), '8.6602540'))
    chk('AC^2 = 75', near(AC * AC, 75))
    chk('AB^2 + AB*BC = 25 + 50 = 75 = AC^2 (the identity holds)', near(AB * AB + AB * BC, AC * AC))
  }
  {
    // A9 the standard triangles (the construction bank)
    chk('equilateral side 10: height 5*sqrt(3) = 8.6602540', d7((10 * Math.sqrt(3)) / 2, '8.6602540'))
    chk('square side 7: diagonal 7*sqrt(2) = 9.8994949', d7(7 * Math.sqrt(2), '9.8994949'))
    chk('30-60-90 ratio: 1 : sqrt(3) : 2 right-angled', near(Math.sqrt(3) * Math.sqrt(3) + 1, 4))
  }
  {
    // A10 Ceva and Menelaus (the cevian census)
    chk('Ceva medians: (1)*(1)*(1) = 1', 1 * 1 * 1 === 1)
    chk('Ceva bisectors: (12/8)*(8/12) telescopes to 1', near((12 / 8) * (8 / 12), 1))
    chk('Menelaus signed witness: (2/3)*(3/4)*2 = 1', near((2 / 3) * (3 / 4) * 2, 1))
  }
  {
    // A11 the isosceles trapezium perpendiculars (drop two heights)
    chk('bases 14 and 6, legs 5: projection (14-6)/2 = 4, height 3 (3-4-5 leg)', (14 - 6) / 2 === 4 && Math.sqrt(5 * 5 - 4 * 4) === 3)
  }

  /* ---------------- PINS (audit the part file) ---------------- */
  console.log('PINS — part-geo121.ts')
  const PART = new URL('./part-geo121.ts', import.meta.url).pathname
  if (existsSync(PART)) {
    const src = readFileSync(PART, 'utf8')
    chk('identity id', src.includes("id: 'geo-competition-geometry-the-craft'"))
    chk("identity number '12.1'", src.includes("number: '12.1'"))
    chk('identity title (EXACT book.ts plannedLessons line)', src.includes('Competition Geometry: the Craft'))
    chk('export name', src.includes('export const lessonGeo121: Lesson'))
    const preMatch = src.match(/prerequisites: \[([\s\S]*?)\]/)
    const preIds = preMatch ? [...preMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1]) : []
    chk('prerequisites exact chain', JSON.stringify(preIds) === JSON.stringify(['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-the-similarity-criteria-aa-sas-sss', 'geo-pythagoras-proved-the-theorem-earned', 'geo-power-of-a-point']), preIds.join(','))
    chk('sources key', src.includes("'geo-ch12-master-plan'"))
    chk('palette header comment', src.includes('// primary text — deep craft violet'))
    // quiz gate — key 31024 EXACT, 5 items x 5 options
    chk('quiz key 31024 exact', /answer: 3,[\s\S]*?answer: 1,[\s\S]*?answer: 0,[\s\S]*?answer: 2,[\s\S]*?answer: 4,/.test(src))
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
    // figures: 10 body + 4 solution = 14 svg references
    const bodyFigs = (src.match(/kind: 'figure'/g) || []).length
    const svgRefs = (src.match(/svg: geo121/g) || []).length
    chk('10 body figures', bodyFigs >= 10, bodyFigs)
    chk('14 svg references (body + solution)', svgRefs >= 14, svgRefs)
    chk('4 solution svgs', (src.match(/svg: geo121S\d/g) || []).length >= 4, (src.match(/svg: geo121S\d/g) || []).length)
    // block census
    chk('terms block present', src.includes("kind: 'terms'"))
    chk('6 formula cards', (src.match(/kind: 'formula'/g) || []).length >= 6, (src.match(/kind: 'formula'/g) || []).length)
    chk('2 tables (the standard-tool census, the witness bank)', (src.match(/kind: 'table'/g) || []).length >= 2, (src.match(/kind: 'table'/g) || []).length)
    chk('10 examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 10, (src.match(/Illustration \d/g) || []).length)
    chk('4 derivations', (src.match(/kind: 'derivation'/g) || []).length >= 4, (src.match(/kind: 'derivation'/g) || []).length)
    chk('6+ callouts incl. the exam shape', (src.match(/kind: 'callout'/g) || []).length >= 6 && src.includes("tone: 'exam'"), (src.match(/kind: 'callout'/g) || []).length)
    // equation tags — 12.1..12.4 belong to this seat
    chk('equation tagged 12.1', src.includes('\\tag{12.1}'))
    chk('equation tagged 12.2', src.includes('\\tag{12.2}'))
    chk('equation tagged 12.3', src.includes('\\tag{12.3}'))
    chk('equation tagged 12.4', src.includes('\\tag{12.4}'))
    chk('no 12.5 tag leaks in from seat 122', !src.includes('\\tag{12.5}'))
    // caption + TeX + junk + caret laws
    chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
    chk('caption law (strict): no caption opens with the word Figure', !/caption: ['"`][Ff]igure/.test(src))
    chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
    chk('caret law (amendment 15): every caret lives on a latex:/formula: line', src.split('\n').every((ln) => !ln.includes('^') || ln.includes('latex:') || ln.includes('formula:')))
    chk('no junk strings', !/NaN|TODO|XXX|undefined|【/.test(src))
    // word floor: proxy over quoted strings
    const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
    const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
    chk('word-proxy floor >= 4500', words >= 4500, words)
    console.log(`      (word count proxy: ${words})`)
    // runtime pins: load the lesson object itself
    let mod: { lessonGeo121: Lesson } | null = null
    try { mod = (await import('./part-geo121.ts')) as { lessonGeo121: Lesson } } catch { mod = null }
    if (mod) {
      const lesson = mod.lessonGeo121
      chk('runtime id verbatim', lesson.id === 'geo-competition-geometry-the-craft', lesson.id)
      chk("runtime number '12.1'", lesson.number === '12.1', lesson.number)
      chk('runtime title verbatim', lesson.title === 'Competition Geometry: the Craft', lesson.title)
      chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-the-similarity-criteria-aa-sas-sss', 'geo-pythagoras-proved-the-theorem-earned', 'geo-power-of-a-point']))
      chk('objectives 5-7 lines', !!lesson.objectives && lesson.objectives.length >= 5 && lesson.objectives.length <= 7, lesson.objectives?.length)
      chk('concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, lesson.concepts.length)
      const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
      chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
      if (quiz) {
        chk('runtime quiz key [3,1,0,2,4]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([3, 1, 0, 2, 4]), quiz.items.map((i) => i.answer))
        chk('runtime quiz 5 options each, indices 0-4', quiz.items.every((i) => i.options.length === 5 && i.answer >= 0 && i.answer <= 4))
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
      chk('14 svg figures collected from parsed lesson', svgs.length >= 14, svgs.length)
      chk('every svg: role="img" + <title> + <desc> + viewBox', svgs.every((s) => s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') && s.includes('viewBox=')))
      chk('svg plain-text law: no $ TeX inside figures', svgs.every((s) => !s.includes('$')))
      chk('svg stroke-width law: every stroke-width >= 1.2', svgs.every((s) => [...s.matchAll(/stroke-width="(\d+(?:\.\d+)?)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
      chk('svg caret law: no carets inside figure markup', svgs.every((s) => !s.includes('^')))
    } else {
      chk('part module loads', false, 'import failed (staged file incomplete?)')
    }
  } else {
    chk('part file exists', false, PART)
  }

  console.log(`\n=== v-geo121: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
  if (fail > 0) process.exit(1)
}

main().catch((e) => {
  console.log(`  FAIL  harness crashed: ${String(e)}`)
  process.exit(1)
})
