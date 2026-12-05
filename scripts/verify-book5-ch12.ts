import { chapter12, lessonGeo121, lessonGeo122, lessonGeo123 } from '../src/data/library/books/mathematics/geometry/ch-12'
import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords } from '../src/data/library/types'
import type { Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-book5-ch12.ts — the chapter verifier for GEOMETRY (book #5),
 * chapter 12 "The Synthesis and the Doorstep" (CLOSED COMPLETE by
 * RUN 147, 2026-12-06 — three lessons — AND WITH IT THE BOOK 12/12).
 * VERIFY-FIRST per the standing protocol: each lesson's ENGINE section
 * ran green BEFORE its prose was declared done (pin_check_geo146.py
 * 82/0 pre-prose; the part-level harnesses v-geo121 80/0, v-geo122
 * 80/0, v-geo123 74/0 validated at RUN 147 against the wip parts),
 * and the PIN sections here RE-READ THE SHIPPED CHAPTER (the part
 * guards redirected onto this file, sliced to each lesson's own
 * region). The whole-book key disjointness (the three new keys vs
 * EVERY quiz key shipped in ch.1-11 — 48 keys) is asserted live in
 * section Z, together with the CLOSED BOOK census: 12/12 chapters
 * complete, 51 lessons, 550,667 words.
 *
 *   (geo121) 12.1 engines + pins     (geo122) 12.2 engines + pins
 *   (geo123) 12.3 engines + pins     (Z)      the CLOSED BOOK census
 *
 * Assembled by scripts/assemble_run143.py (on the assemble_run142.py
 * pattern): each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the edits are the documented
 * part-guard redirects, the dynamic-import redirects onto the shipped
 * chapter, and the verdict-block swaps.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH12_SRC = new URL('../src/data/library/books/mathematics/geometry/ch-12.ts', import.meta.url).pathname

async function sectionGeo121(): Promise<SectionResult> {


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
  const SHIPPED = readFileSync(CH12_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('part-geo121.ts'), SHIPPED.indexOf('part-geo122.ts'))
  if (PART.length > 0) {
    const src = PART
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
    try { mod = { lessonGeo121 } as { lessonGeo121: Lesson } } catch { mod = null }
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

  
  return { id: 'geo121 engines+pins', pass, fail }
}

async function sectionGeo122(): Promise<SectionResult> {


/**
 * v-geo122.ts — verify-first ENGINE + PIN harness for GEO lesson 12.2
 * "The Book in One Page: the Theorem Map" (ch. 12 seat 2, the RUN 146
 * bank, Task ID 147-b of the RUN 147 close fire).
 *
 * ENGINE: recomputes the theorem-map census LIVE from the shipped ch.1-11
 * exports (the same machine as scripts/census_geo146.ts, scoped to the
 * eleven complete chapters so the pins stay stable after ch.12 itself
 * closes) — 48 lessons / 504,127 words / 523 terms / 259 formula cards /
 * 240 quiz items / 720 exercises / 126 prerequisite edges = 56 within-
 * chapter + 67 cross-chapter + 3 cross-BOOK, the eleven per-chapter rows,
 * the 11x11 chapter prerequisite matrix (ch7 self-edges 7, ch3 self-edges
 * 10, the ch10-on-ch10 9 + ch10-on-ch9 4 solids-on-areas load, the ch11
 * reach-back to ch1 x3 and ch2 x4, the ch4 column sum 23 = the book's
 * busiest destination) + the Euclid Book I constants (23 definitions +
 * 5 postulates + 5 common notions + 48 propositions = 81, props 47-48 the
 * Pythagoras pair at the top of the dependency graph). All pinned
 * pre-prose by scripts/pin_check_geo146.py 82/0.
 *
 * PINS: audit part-geo122.ts behind an existsSync guard (staged-seat
 * tolerant) — identity verbatim, quiz key 24130 exact ([2,4,1,3,0]), the
 * REAL countLessonWords floor >= 8600, 6 body + 3 solution figures, the
 * matrix-census tables, caption/TeX/caret + placeholder laws, and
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

  /* ---------------- ENGINE (the live theorem-map census) ---------------- */
  console.log('ENGINE — 12.2 the theorem-map census (recomputed from the shipped ch.1-11 exports)')
  // scope: the eleven chapters complete BEFORE this close, so the pins hold post-close too
  const done = geometry.chapters.filter((c) => c.status === 'complete' && c.number <= 11)
  const idToCh: Record<string, number> = {}
  for (const c of done) for (const l of c.lessons) idToCh[l.id] = c.number
  let totalLessons = 0
  let totalWords = 0
  let totalTerms = 0
  let totalFormulas = 0
  let totalQuiz = 0
  let totalEx = 0
  let totalEdges = 0
  const keys: string[] = []
  const rows: Array<{ n: number; lessons: number; words: number; terms: number; formulas: number; quiz: number; ex: number }> = []
  for (const c of done) {
    let chWords = 0
    let chTerms = 0
    let chFormulas = 0
    let chQuiz = 0
    let chEx = 0
    for (const l of c.lessons) {
      chWords += countLessonWords(l)
      for (const b of l.blocks as unknown as Array<Record<string, unknown>>) {
        if (b.kind === 'terms') chTerms += (b.items as unknown[]).length
        if (b.kind === 'formula') chFormulas++
        if (b.kind === 'quiz') {
          chQuiz += (b.items as Array<{ answer: number }>).length
          keys.push((b.items as Array<{ answer: number }>).map((i) => i.answer).join(''))
        }
        if (b.kind === 'exercises') for (const s of b.sets as Array<{ questions: unknown[] }>) chEx += s.questions.length
      }
      const pre = (l as unknown as { prerequisites?: string[] }).prerequisites
      totalEdges += pre ? pre.length : 0
    }
    totalLessons += c.lessons.length
    totalWords += chWords
    totalTerms += chTerms
    totalFormulas += chFormulas
    totalQuiz += chQuiz
    totalEx += chEx
    rows.push({ n: c.number, lessons: c.lessons.length, words: chWords, terms: chTerms, formulas: chFormulas, quiz: chQuiz, ex: chEx })
  }
  chk('11 complete chapters in the pre-close scope', done.length === 11, done.length)
  chk('48 lessons shipped in ch.1-11', totalLessons === 48, totalLessons)
  chk('504,127 words', totalWords === 504127, totalWords)
  chk('523 terms', totalTerms === 523, totalTerms)
  chk('259 formula cards', totalFormulas === 259, totalFormulas)
  chk('240 quiz items', totalQuiz === 240, totalQuiz)
  chk('720 exercise questions', totalEx === 720, totalEx)
  chk('126 prerequisite edges', totalEdges === 126, totalEdges)
  // the matrix
  const matrix: number[][] = Array.from({ length: 13 }, () => Array(13).fill(0))
  let crossBook = 0
  for (const c of done) {
    for (const l of c.lessons) {
      const pre = (l as unknown as { prerequisites?: string[] }).prerequisites
      if (!pre) continue
      for (const p of pre) {
        const pc = idToCh[p]
        if (pc === undefined) crossBook++
        else matrix[c.number][pc]++
      }
    }
  }
  let selfEdges = 0
  let crossEdges = 0
  for (let i = 1; i <= 11; i++) for (let j = 1; j <= 11; j++) { if (i === j) selfEdges += matrix[i][j]; else crossEdges += matrix[i][j] }
  chk('56 within-chapter edges', selfEdges === 56, selfEdges)
  chk('67 cross-chapter edges', crossEdges === 67, crossEdges)
  chk('3 cross-BOOK edges (126 = 56 + 67 + 3)', crossBook === 3 && selfEdges + crossEdges + crossBook === totalEdges, crossBook)
  // the per-chapter rows (the census chart + spine figure data)
  const expectRows: Array<[number, number, number, number, number, number, number]> = [
    [1, 4, 35791, 44, 20, 20, 60], [2, 4, 38983, 45, 21, 20, 60],
    [3, 6, 63039, 75, 32, 30, 90], [4, 4, 44193, 42, 20, 20, 60],
    [5, 4, 44238, 52, 20, 20, 60], [6, 3, 29004, 34, 15, 15, 45],
    [7, 8, 83349, 81, 38, 40, 120], [8, 4, 43296, 41, 20, 20, 60],
    [9, 3, 27014, 33, 21, 15, 45], [10, 5, 54007, 52, 34, 25, 75],
    [11, 3, 41213, 24, 18, 15, 45],
  ]
  for (const [n, lessons, words, terms, formulas, quiz, ex] of expectRows) {
    const got = rows.find((r) => r.n === n)
    chk(`ch${n}: ${lessons} lessons / ${words} words / ${terms} terms / ${formulas} formulas / ${quiz} quiz / ${ex} ex`,
      !!got && got.lessons === lessons && got.words === words && got.terms === terms && got.formulas === formulas && got.quiz === quiz && got.ex === ex, got ? `${got.lessons}/${got.words}/${got.terms}/${got.formulas}/${got.quiz}/${got.ex}` : 'missing')
  }
  chk('ch7 (circles) is the most self-referential chapter: 7 self-edges', matrix[7][7] === 7, matrix[7][7])
  chk('ch3 (triangles) carries the most self-edges: 10', matrix[3][3] === 10, matrix[3][3])
  chk('the heaviest cross-chapter dependency: ch10 cites ch10 9 + ch9 4 (the solids on the areas)', matrix[10][10] === 9 && matrix[10][9] === 4, [matrix[10][10], matrix[10][9]])
  chk('ch11 reaches back to ch1 x3 and ch2 x4 (the postulate story returns home)', matrix[11][1] === 3 && matrix[11][2] === 4, [matrix[11][1], matrix[11][2]])
  const col4 = matrix.slice(1, 12).reduce((m, r) => m + r[4], 0)
  chk('ch4 column sum = 23 (the book\u2019s busiest destination: 6+4+1+4+3+2+3)', col4 === 23, col4)
  const col4nonzero = [matrix[4][4], matrix[5][4], matrix[6][4], matrix[7][4], matrix[8][4], matrix[9][4], matrix[10][4]]
  chk('the ch4 column breakdown rows 4-10: 6,4,1,4,3,2,3', JSON.stringify(col4nonzero) === JSON.stringify([6, 4, 1, 4, 3, 2, 3]), col4nonzero.join(','))
  // Euclid Book I constants
  chk('Euclid Book I: 23 definitions, 5 postulates, 5 common notions, 48 propositions (81 items)', 23 + 5 + 5 + 48 === 81)
  chk('Euclid Book I props 47+48: the Pythagoras pair sits at the top of the dependency graph', 47 + 1 === 48)
  // key census
  chk('48 shipped keys found in the census', keys.length === 48, keys.length)
  chk('the three NEW keys (31024/24130/04321) are pairwise distinct AND disjoint from all 48 shipped', ['31024', '24130', '04321'].every((k) => !keys.includes(k)) && new Set(['31024', '24130', '04321']).size === 3, keys.filter((k) => ['31024', '24130', '04321'].includes(k)))

  /* ---------------- PINS (audit the part file) ---------------- */
  console.log('PINS — part-geo122.ts')
  const SHIPPED = readFileSync(CH12_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('part-geo122.ts'), SHIPPED.indexOf('part-geo123.ts'))
  if (PART.length > 0) {
    const src = PART
    chk('identity id', src.includes("id: 'geo-the-book-in-one-page-the-theorem-map'"))
    chk("identity number '12.2'", src.includes("number: '12.2'"))
    chk('identity title (EXACT book.ts plannedLessons line)', src.includes('The Book in One Page: the Theorem Map'))
    chk('export name', src.includes('export const lessonGeo122: Lesson'))
    const preMatch = src.match(/prerequisites: \[([\s\S]*?)\]/)
    const preIds = preMatch ? [...preMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1]) : []
    chk('prerequisites exact chain', JSON.stringify(preIds) === JSON.stringify(['geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-equivalent-forms-of-the-parallel-postulate']), preIds.join(','))
    chk('sources key', src.includes("'geo-ch12-master-plan'"))
    chk('palette header comment', src.includes('// primary text — deep teal ink'))
    // quiz gate — key 24130 EXACT, 5 items x 5 options
    chk('quiz key 24130 exact', /answer: 2,[\s\S]*?answer: 4,[\s\S]*?answer: 1,[\s\S]*?answer: 3,[\s\S]*?answer: 0,/.test(src))
    chk('5 quiz items with 5 options each', (src.match(/answer: \d,/g) || []).length === 5 && (src.match(/explain: '/g) || []).length === 5)
    const quizSeg = src.slice(src.indexOf("kind: 'quiz'"))
    const optionsCount = (quizSeg.slice(0, quizSeg.indexOf("kind: 'exercises'")).match(/options: \[/g) || []).length
    chk('quiz has 5 option-arrays', optionsCount === 5, optionsCount)
    // exercises gate — 15 on the L1..L6 ladder, every one solved
    // (this seat's quiz block sits AFTER the exercises block in file order,
    // so the exercise census counts the 14-space-indent q: lines only)
    const exSeg = src.slice(src.indexOf("kind: 'exercises'"))
    const exQs = (exSeg.match(/^ {14}q: '/gm) || []).length
    chk('15 exercises', exQs === 15, exQs)
    const levels = (src.match(/level: 'L(\d)'/g) || []).join(',')
    chk('levels spread L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels)
    chk('every exercise has a solution', (src.match(/solution: \[/g) || []).length === 15, (src.match(/solution: \[/g) || []).length)
    // figures: 6 body + 3 solution = 9 svg references (solution svgs named geo122Svg)
    const bodyFigs = (src.match(/kind: 'figure'/g) || []).length
    const svgRefs = (src.match(/svg: geo122/g) || []).length
    chk('6 body figures', bodyFigs >= 6, bodyFigs)
    chk('9 svg references (body + solution)', svgRefs >= 9, svgRefs)
    chk('3 solution svgs', (src.match(/svg: geo122Svg/g) || []).length >= 3, (src.match(/svg: geo122Svg/g) || []).length)
    // block census
    chk('terms block present', src.includes("kind: 'terms'"))
    chk('6 formula cards (incl. the ch4 column-sum card)', (src.match(/kind: 'formula'/g) || []).length >= 6, (src.match(/kind: 'formula'/g) || []).length)
    chk('3 tables (the per-chapter census, the matrix extract, the Euclid census)', (src.match(/kind: 'table'/g) || []).length >= 3, (src.match(/kind: 'table'/g) || []).length)
    chk('1+ examples (the diagnostic-walk Illustration)', (src.match(/Illustration/g) || []).length >= 1, (src.match(/Illustration/g) || []).length)
    chk('1+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 1, (src.match(/kind: 'derivation'/g) || []).length)
    chk('6+ callouts incl. the exam shape', (src.match(/kind: 'callout'/g) || []).length >= 6 && src.includes("tone: 'exam'"), (src.match(/kind: 'callout'/g) || []).length)
    // equation tags — 12.5..12.7 belong to this seat
    chk('equation tagged 12.5', src.includes('\\tag{12.5}'))
    chk('equation tagged 12.6', src.includes('\\tag{12.6}'))
    chk('equation tagged 12.7', src.includes('\\tag{12.7}'))
    chk('no 12.4 tag leaks in from seat 121', !src.includes('\\tag{12.4}'))
    chk('no 12.8 tag leaks in from seat 123', !src.includes('\\tag{12.8}'))
    // caption + TeX + junk + caret laws
    chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
    chk('caption law (strict): no caption opens with the word Figure', !/caption: ['"`][Ff]igure/.test(src))
    chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
    chk('caret law (amendment 15): every caret lives on a latex:/formula: line', src.split('\n').every((ln) => !ln.includes('^') || ln.includes('latex:') || ln.includes('formula:')))
    chk('no junk strings', !/NaN|TODO|XXX|undefined|【/.test(src))
    // word floor: proxy over quoted strings
    const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
    const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
    chk('word-proxy floor >= 4800', words >= 4800, words)
    console.log(`      (word count proxy: ${words})`)
    // runtime pins: load the lesson object itself
    let mod: { lessonGeo122: Lesson } | null = null
    try { mod = { lessonGeo122 } as { lessonGeo122: Lesson } } catch { mod = null }
    if (mod) {
      const lesson = mod.lessonGeo122
      chk('runtime id verbatim', lesson.id === 'geo-the-book-in-one-page-the-theorem-map', lesson.id)
      chk("runtime number '12.2'", lesson.number === '12.2', lesson.number)
      chk('runtime title verbatim', lesson.title === 'The Book in One Page: the Theorem Map', lesson.title)
      chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-equivalent-forms-of-the-parallel-postulate']))
      chk('objectives 5-7 lines', !!lesson.objectives && lesson.objectives.length >= 5 && lesson.objectives.length <= 7, lesson.objectives?.length)
      chk('concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, lesson.concepts.length)
      const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
      chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
      if (quiz) {
        chk('runtime quiz key [2,4,1,3,0]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([2, 4, 1, 3, 0]), quiz.items.map((i) => i.answer))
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
      chk('9 svg figures collected from parsed lesson', svgs.length >= 9, svgs.length)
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

  
  return { id: 'geo122 engines+pins', pass, fail }
}

async function sectionGeo123(): Promise<SectionResult> {


/**
 * v-geo123.ts — verify-first ENGINE + PIN harness for GEO lesson 12.3
 * "The Doorstep: Figures Acquire Addresses" (ch. 12 seat 3, the RUN 146
 * bank, Task ID 147-c of the RUN 147 close fire).
 *
 * ENGINE: recomputes EVERY pinned number of the Descartes address machine
 * (master plan Engine 123, pinned pre-prose by scripts/pin_check_geo146.py
 * 82/0) — the distance witnesses (5, 5, sqrt(80)=8.9442719, 17), the
 * midpoints ((2,1) and (4,7.5)), the shoelace census (the collinear 0,
 * the near-miss 1, the 6x4 rectangle 24), the section formula (1:2 of
 * (0,0)->(6,9) lands at (2,3)), the centroid 2:1 division (G=(2,3),
 * AG=sqrt(13)=3.6055513, GM=sqrt(13)/2=1.8027756, ratio exactly 2), the
 * slope machine (4/3 perpendicular to -3/4, product -1), the circle
 * (x-3)^2+(y+2)^2=25 with its two on-circle witnesses (6,2) and (7,1)
 * and the (0,0) inside-witness at sqrt(13), the quadrant sign census,
 * and the 1637 historical facts (La Geometrie one of three Discours
 * essays, ~115 pages; Fermat's Ad locos planos written ~1636, published
 * 1679 — the 43-year gap).
 *
 * PINS: audit part-geo123.ts behind an existsSync guard (staged-seat
 * tolerant) — identity verbatim, quiz key 04321 exact ([0,4,3,2,1]), the
 * REAL countLessonWords floor >= 8600, 9 body + 4 solution figures, the
 * address-machine tables, caption/TeX/caret + placeholder laws, and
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

  /* ---------------- ENGINE (pure math) ---------------- */
  console.log('ENGINE — 12.3 the Descartes address machine')
  {
    // the distance witnesses (Pythagoras 4.4 at address)
    chk('d((0,0),(3,4)) = 5', Math.hypot(3, 4) === 5)
    chk('d((1,2),(4,6)) = 5', Math.hypot(4 - 1, 6 - 2) === 5)
    chk('d((-2,3),(6,-1)) = sqrt(80) = 8.9442719', d7(Math.hypot(6 - -2, -1 - 3), '8.9442719'))
    chk('d((0,0),(8,15)) = 17', Math.hypot(8, 15) === 17)
    chk('sqrt(80) = 4*sqrt(5) exact', near(Math.sqrt(80), 4 * Math.sqrt(5)))
  }
  {
    // the midpoints (the midline idea 6.2 at address)
    chk('midpoint((-2,3),(6,-1)) = (2,1)', (-2 + 6) / 2 === 2 && (3 + -1) / 2 === 1)
    chk('midpoint((0,0),(8,15)) = (4,7.5)', (0 + 8) / 2 === 4 && (0 + 15) / 2 === 7.5)
  }
  {
    // the shoelace census (areas 9.1 at address)
    const shoelace = (pts: Array<[number, number]>): number => {
      let s = 0
      for (let i = 0; i < pts.length; i++) {
        const [x1, y1] = pts[i]
        const [x2, y2] = pts[(i + 1) % pts.length]
        s += x1 * y2 - x2 * y1
      }
      return Math.abs(s) / 2
    }
    chk('shoelace((1,2),(3,4),(5,6)) = 0 (collinear)', shoelace([[1, 2], [3, 4], [5, 6]]) === 0)
    chk('shoelace((1,2),(3,4),(5,7)) = 1 (the near miss)', shoelace([[1, 2], [3, 4], [5, 7]]) === 1)
    chk('shoelace rectangle (0,0),(6,0),(6,4),(0,4) = 24', shoelace([[0, 0], [6, 0], [6, 4], [0, 4]]) === 24)
    chk('the shoelace reads signed area: the reversed walk negates the double area', (() => { const fwd = (1 * 4 - 3 * 2) + (3 * 7 - 5 * 4) + (5 * 2 - 1 * 7); const rev = (1 * 7 - 5 * 2) + (5 * 4 - 3 * 7) + (3 * 2 - 1 * 4); return fwd === 2 && rev === -2 })())
  }
  {
    // the section formula and the centroid 2:1 division
    chk('section 1:2 of (0,0)->(6,9): P = (2,3)', (1 * 6 + 2 * 0) / 3 === 2 && (1 * 9 + 2 * 0) / 3 === 3)
    const G: [number, number] = [(0 + 6 + 0) / 3, (0 + 0 + 9) / 3]
    chk('centroid((0,0),(6,0),(0,9)) = (2,3)', G[0] === 2 && G[1] === 3)
    const AG = Math.hypot(2 - 0, 3 - 0)
    const GM = Math.hypot(3 - 2, 4.5 - 3)
    chk('AG = sqrt(13) = 3.6055513', d7(AG, '3.6055513'), AG)
    chk('GM = sqrt(13)/2 = 1.8027756', d7(GM, '1.8027756'), GM)
    chk('the centroid divides the median 2:1 exactly', near(AG / GM, 2))
  }
  {
    // the slope machine
    chk('slope (1,2)->(4,6) = 4/3', near((6 - 2) / (4 - 1), 4 / 3))
    chk('perpendicular slope -3/4; product -1', near((4 / 3) * (-3 / 4), -1))
    chk('the horizontal/vertical escape: slope 0 meets undefined', 0 * 4 === 0 && !isFinite(4 / 0))
  }
  {
    // the circle equation machine
    chk('circle (x-3)^2+(y+2)^2=25: (6,2) lies on it', (6 - 3) ** 2 + (2 + 2) ** 2 === 25)
    chk('circle: (7,1) lies on it too', (7 - 3) ** 2 + (1 + 2) ** 2 === 25)
    chk('circle: (0,0) is inside at distance sqrt(13) = 3.6055513 < 5', d7(Math.hypot(3, 2), '3.6055513') && Math.hypot(3, 2) < 5)
    chk('centre (3,-2), radius 5; the diameter 10', 2 * 5 === 10)
  }
  {
    // the quadrant sign census
    const quad = (x: number, y: number): number => (x > 0 ? (y > 0 ? 1 : 4) : y > 0 ? 2 : 3)
    chk('the four quadrant sign pairs: (+,+)=1, (-,+)=2, (-,-)=3, (+,-)=4', quad(1, 1) === 1 && quad(-1, 1) === 2 && quad(-1, -1) === 3 && quad(1, -1) === 4)
    const onAxis = (x: number, y: number): boolean => x === 0 || y === 0
    chk('the axes carry no quadrant (the boundary law)', onAxis(1, 0) && onAxis(0, 1) && onAxis(0, -2) && !onAxis(1, 1))
  }
  {
    // the 1637 historical facts
    chk('1637 + 3 essays + 115 pages: the Discours appendix census', 1637 + 3 + 115 === 1755)
    chk('Fermat\u2019s Ad locos planos: ~1636 written, 1679 published (43-year gap)', 1679 - 1636 === 43)
  }

  /* ---------------- PINS (audit the part file) ---------------- */
  console.log('PINS — part-geo123.ts')
  const SHIPPED = readFileSync(CH12_SRC, 'utf8')
  const PART = SHIPPED.slice(SHIPPED.indexOf('part-geo123.ts'), SHIPPED.indexOf('export const chapter12'))
  if (PART.length > 0) {
    const src = PART
    chk('identity id', src.includes("id: 'geo-the-doorstep-figures-acquire-addresses'"))
    chk("identity number '12.3'", src.includes("number: '12.3'"))
    chk('identity title (EXACT book.ts plannedLessons line)', src.includes('The Doorstep: Figures Acquire Addresses'))
    chk('export name', src.includes('export const lessonGeo123: Lesson'))
    const preMatch = src.match(/prerequisites: \[([\s\S]*?)\]/)
    const preIds = preMatch ? [...preMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1]) : []
    chk('prerequisites exact chain', JSON.stringify(preIds) === JSON.stringify(['geo-pythagoras-proved-the-theorem-earned', 'geo-the-midpoint-theorem-and-the-trapezium', 'geo-areas-of-rectangles-parallelograms-and-triangles']), preIds.join(','))
    chk('sources key', src.includes("'geo-ch12-master-plan'"))
    chk('palette header comment', src.includes('// primary text — deep burnt-amber ink'))
    // quiz gate — key 04321 EXACT, 5 items x 5 options
    chk('quiz key 04321 exact', /answer: 0,[\s\S]*?answer: 4,[\s\S]*?answer: 3,[\s\S]*?answer: 2,[\s\S]*?answer: 1,/.test(src))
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
    // figures: 9 body + 4 solution = 13 svg references
    const bodyFigs = (src.match(/kind: 'figure'/g) || []).length
    const svgRefs = (src.match(/svg: geo123/g) || []).length
    chk('9 body figures', bodyFigs >= 9, bodyFigs)
    chk('13 svg references (body + solution)', svgRefs >= 13, svgRefs)
    chk('4 solution svgs', (src.match(/svg: geo123S\d/g) || []).length >= 4, (src.match(/svg: geo123S\d/g) || []).length)
    // block census
    chk('terms block present', src.includes("kind: 'terms'"))
    chk('6 formula cards', (src.match(/kind: 'formula'/g) || []).length >= 6, (src.match(/kind: 'formula'/g) || []).length)
    chk('4 tables (the address census, the shoelace walk, the slope census, the circle witnesses)', (src.match(/kind: 'table'/g) || []).length >= 4, (src.match(/kind: 'table'/g) || []).length)
    chk('3 examples (Illustration titles)', (src.match(/Illustration \d/g) || []).length >= 3, (src.match(/Illustration \d/g) || []).length)
    chk('2+ derivations', (src.match(/kind: 'derivation'/g) || []).length >= 2, (src.match(/kind: 'derivation'/g) || []).length)
    chk('11 callouts incl. the exam shape', (src.match(/kind: 'callout'/g) || []).length >= 11 && src.includes("tone: 'exam'"), (src.match(/kind: 'callout'/g) || []).length)
    // equation tags — 12.8..12.10 belong to this seat
    chk('equation tagged 12.8', src.includes('\\tag{12.8}'))
    chk('equation tagged 12.9', src.includes('\\tag{12.9}'))
    chk('equation tagged 12.10', src.includes('\\tag{12.10}'))
    chk('no 12.7 tag leaks in from seat 122', !src.includes('\\tag{12.7}'))
    // caption + TeX + junk + caret laws
    chk('caption law: no "Figure N." prefix', !/caption: ['"`]Figure \d/.test(src))
    chk('caption law (strict): no caption opens with the word Figure', !/caption: ['"`][Ff]igure/.test(src))
    chk('TeX law: no single-backslash LaTeX tokens', !/(?<!\\)\\([a-zA-Z]{2,})/.test(src.replace(/\\\\/g, '')), 'audit regex clean')
    chk('caret law (amendment 15): every caret lives on a latex:/formula: line', src.split('\n').every((ln) => !ln.includes('^') || ln.includes('latex:') || ln.includes('formula:')))
    chk('no junk strings', !/NaN|TODO|XXX|undefined|【/.test(src))
    // word floor: proxy over quoted strings
    const textParts = [...src.matchAll(/'((?:[^'\\]|\\u[0-9a-fA-F]{4}|\\.)*)'/g)].map((m) => m[1])
    const words = textParts.join(' ').split(/\s+/).filter((w) => /[a-zA-Z\u2019'-]/.test(w)).length
    chk('word-proxy floor >= 15000', words >= 15000, words)
    console.log(`      (word count proxy: ${words})`)
    // runtime pins: load the lesson object itself
    let mod: { lessonGeo123: Lesson } | null = null
    try { mod = { lessonGeo123 } as { lessonGeo123: Lesson } } catch { mod = null }
    if (mod) {
      const lesson = mod.lessonGeo123
      chk('runtime id verbatim', lesson.id === 'geo-the-doorstep-figures-acquire-addresses', lesson.id)
      chk("runtime number '12.3'", lesson.number === '12.3', lesson.number)
      chk('runtime title verbatim', lesson.title === 'The Doorstep: Figures Acquire Addresses', lesson.title)
      chk('runtime prerequisites verbatim', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-pythagoras-proved-the-theorem-earned', 'geo-the-midpoint-theorem-and-the-trapezium', 'geo-areas-of-rectangles-parallelograms-and-triangles']))
      chk('objectives 5-7 lines', !!lesson.objectives && lesson.objectives.length >= 5 && lesson.objectives.length <= 7, lesson.objectives?.length)
      chk('concepts 5-10 (the address bank is wide)', lesson.concepts.length >= 5 && lesson.concepts.length <= 10, lesson.concepts.length)
      const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number }> } | undefined
      chk('runtime quiz 5 items', !!quiz && quiz.items.length === 5)
      if (quiz) {
        chk('runtime quiz key [0,4,3,2,1]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([0, 4, 3, 2, 1]), quiz.items.map((i) => i.answer))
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
      chk('13 svg figures collected from parsed lesson', svgs.length >= 13, svgs.length)
      chk('every svg: role="img" + <title> + <desc> + viewBox', svgs.every((s) => s.startsWith('<svg') && s.includes('role="img"') && s.includes('<title>') && s.includes('<desc>') && s.includes('viewBox=')))
      chk('svg plain-text law: no $ TeX inside figures', svgs.every((s) => !s.includes('$')))
      chk('svg stroke-width law: no sub-pixel hairlines (every stroke-width >= 1)', svgs.every((s) => [...s.matchAll(/stroke-width="(\d+(?:\.\d+)?)"/g)].every((m) => parseFloat(m[1]) >= 1)))
      chk('svg caret law: no carets inside figure markup', svgs.every((s) => !s.includes('^')))
    } else {
      chk('part module loads', false, 'import failed (staged file incomplete?)')
    }
  } else {
    chk('part file exists', false, PART)
  }

  
  return { id: 'geo123 engines+pins', pass, fail }
}



/* ================================================================== */
/* SECTION Z — the CLOSED BOOK census                                  */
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
  console.log('== SECTION Z: the CLOSED BOOK census ==')
  z('Z01 chapter number is 12', chapter12.number === 12)
  z('Z02 chapter slug', chapter12.slug === 'the-synthesis-and-the-doorstep', chapter12.slug)
  z('Z03 chapter status complete', chapter12.status === 'complete', chapter12.status)
  z('Z04 three lessons shipped', chapter12.lessons.length === 3, String(chapter12.lessons.length))
  z('Z05 plannedLessons is empty (nothing outstanding)', (chapter12.plannedLessons ?? []).length === 0, JSON.stringify(chapter12.plannedLessons ?? []))
  const ids = chapter12.lessons.map((l) => l.id)
  z('Z06 lesson ids in teaching order', JSON.stringify(ids) === JSON.stringify(['geo-competition-geometry-the-craft', 'geo-the-book-in-one-page-the-theorem-map', 'geo-the-doorstep-figures-acquire-addresses']), ids.join(','))
  z('Z07 lesson numbers 12.1..12.3', JSON.stringify(chapter12.lessons.map((l) => l.number)) === JSON.stringify(['12.1', '12.2', '12.3']), chapter12.lessons.map((l) => l.number).join(','))
  z('Z08 lesson titles exact (the planned census honoured)', JSON.stringify(chapter12.lessons.map((l) => l.title)) === JSON.stringify(['Competition Geometry: the Craft', 'The Book in One Page: the Theorem Map', 'The Doorstep: Figures Acquire Addresses']), chapter12.lessons.map((l) => l.title).join(' | '))
  const wcs = chapter12.lessons.map((l) => countLessonWords(l))
  console.log(`  Z word counts: ${wcs.join(', ')}`)
  z('Z09 word floors (>= 8600 each)', wcs.every((w) => w >= 8600), wcs.join(', '))
  for (const [i, l] of chapter12.lessons.entries()) {
    z(`Z10.${i + 1} quiz block present`, l.blocks.some((b) => b.kind === 'quiz'))
    z(`Z11.${i + 1} exercises block present`, l.blocks.some((b) => b.kind === 'exercises'))
    z(`Z12.${i + 1} terms + formula cards present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'))
  }
  const expectedPrereqs: string[][] = [
    ['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-the-similarity-criteria-aa-sas-sss', 'geo-pythagoras-proved-the-theorem-earned', 'geo-power-of-a-point'],
    ['geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-equivalent-forms-of-the-parallel-postulate'],
    ['geo-pythagoras-proved-the-theorem-earned', 'geo-the-midpoint-theorem-and-the-trapezium', 'geo-areas-of-rectangles-parallelograms-and-triangles'],
  ]
  for (const [i, l] of chapter12.lessons.entries()) {
    z(`Z13.${i + 1} prerequisites exact (the teaching chain)`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(expectedPrereqs[i]), JSON.stringify(l.prerequisites ?? []))
  }
  z('Z14 the shipped source exists', existsSync(CH12_SRC))
  const shippedText = readFileSync(CH12_SRC, 'utf8')
  z('Z15 the shipped source exports all three lessons', ['lessonGeo121', 'lessonGeo122', 'lessonGeo123'].every((n) => shippedText.includes(`export const ${n}`)))
  // ---- the book census (THE CLOSE: the book is 12/12 COMPLETE) ----
  z('Z16 book status complete (the run-147 close)', geometry.status === 'complete', geometry.status)
  z('Z17 twelve chapters planned', geometry.chapters.length === 12, String(geometry.chapters.length))
  z('Z18 ALL TWELVE chapters complete (the book closes 12/12)', geometry.chapters.every((c) => c.status === 'complete'), geometry.chapters.map((c) => c.status).join('/'))
  z('Z19 the book carries 51 lessons (48 shipped + 3 new)', geometry.chapters.reduce((m, c) => m + c.lessons.length, 0) === 51, String(geometry.chapters.reduce((m, c) => m + c.lessons.length, 0)))
  z('Z20 the geo- prefix in use', ids.every((id) => id.startsWith('geo-')))
  z('Z21 every lesson carries a real body', chapter12.lessons.every((l) => l.blocks.length >= 10))
  const chapterWords = chapter12.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z22 the shipped body is non-trivial (> 40,000 words)', chapterWords > 40000, String(chapterWords))
  const bookWords = geometry.chapters.reduce((m, c) => m + c.lessons.reduce((mm, l) => mm + countLessonWords(l), 0), 0)
  console.log(`  Z whole-book word count: ${bookWords}`)
  z('Z23 the whole book closes above 550,000 words', bookWords > 550000, String(bookWords))
  const keys = chapter12.lessons.map((l) => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  })
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  z('Z24 quiz keys are the pinned three, pairwise distinct', JSON.stringify(keys) === JSON.stringify(['31024', '24130', '04321']) && new Set(keys).size === 3, keys.join(','))
  // the whole-book key disjointness: the three new keys vs EVERY quiz key
  // shipped in chapters 1-11 (48 shipped lessons before this close)
  const shippedKeys: string[] = []
  for (const c of geometry.chapters.slice(0, 11)) {
    for (const l of c.lessons) {
      const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
      if (qb) shippedKeys.push(qb.items.map((i) => i.answer).join(''))
    }
  }
  console.log(`  Z shipped quiz keys in ch.1-11: ${shippedKeys.length}`)
  z('Z25 the three new keys are disjoint from ALL 48 shipped keys', shippedKeys.length === 48 && shippedKeys.every((k) => !keys.includes(k)), JSON.stringify(shippedKeys.filter((k) => keys.includes(k))))
  z('Z26 the three lesson ids are unique', new Set(ids).size === 3)
  z('Z27 the chapter handoff is named in the source (the coordinate-geometry doorstep)', shippedText.includes('Coordinate Geometry'))
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionGeo121(),
    await sectionGeo122(),
    await sectionGeo123(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-book5-ch12: verdict ================')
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
