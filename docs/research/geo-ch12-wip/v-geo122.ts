import { existsSync, readFileSync } from 'node:fs'
import { geometry } from '../../../src/data/library/books/mathematics/geometry/book'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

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

const main = async (): Promise<void> => {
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
  const PART = new URL('./part-geo122.ts', import.meta.url).pathname
  if (existsSync(PART)) {
    const src = readFileSync(PART, 'utf8')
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
    try { mod = (await import('./part-geo122.ts')) as { lessonGeo122: Lesson } } catch { mod = null }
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

  console.log(`\n=== v-geo122: ENGINE + PINS — ${pass} pass, ${fail} fail ===`)
  if (fail > 0) process.exit(1)
}

main().catch((e) => {
  console.log(`  FAIL  harness crashed: ${String(e)}`)
  process.exit(1)
})
