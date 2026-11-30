export {}
/**
 * verify-cs-book2-ch01.ts — CS RUN 16 chapter census for Digital Logic
 * Design ch.1 'Binary Systems' (STAGED close: seats 1.1-1.4 shipped
 * whole; 1.5-1.7 + 1.R remain plannedLessons). Verifies identity
 * verbatim, quiz keys pairwise distinct AND disjoint from the CF book's
 * 38-key census, word floors, figure counts, book swap (status
 * in-progress, plannedLessons carried honestly), and the four seats'
 * pinned witnesses (the arithmetic lives in scripts/pins_dld1.py; the
 * pins below are the engine's printed values).
 */
import { chapter1 } from '../src/data/library/books/computer-science/digital-logic-design/ch-01'
import { digitalLogicDesign } from '../src/data/library/books/computer-science/digital-logic-design/book'
import { computerFundamentals } from '../src/data/library/books/computer-science/computer-fundamentals/book'
import { countLessonWords } from '../src/data/library/types'

let P = 0; let F = 0
const fails: string[] = []
function ok(name: string, cond: boolean, detail = '') {
  if (cond) { P++ } else { F++; fails.push(name + (detail ? ' :: ' + detail : '')) }
}

ok('Z1 chapter 1 has exactly 4 lessons (staged close)', chapter1.lessons.length === 4, `got ${chapter1.lessons.length}`)
ok('Z2 chapter status in-progress (honest staged state)', chapter1.status === 'in-progress')
ok('Z3 plannedLessons carry the 3 staged seats + review', (chapter1.plannedLessons ?? []).length === 4, JSON.stringify(chapter1.plannedLessons))
ok('Z4 slug verbatim', chapter1.slug === 'binary-systems')
ok('Z5 title verbatim', chapter1.title === 'Binary Systems')

const ids = [
  'dld-why-two-levels',
  'dld-number-base-conversions',
  'dld-complements-and-signed-representation',
  'dld-floating-point-fraction-and-exponent',
]
const nums = ['1.1', '1.2', '1.3', '1.4']
const titles = [
  'The Digital Idea: Why Two Levels',
  'Number Base Conversions: the Honest Craft',
  'Complements and Signed Representation',
  'Floating-Point: the Fraction and the Exponent',
]
const floors = [5000, 5050, 5650, 5350]
const keys = ['2,4,1,0,3', '1,2,1,2,3', '1,2,2,0,2', '1,0,1,1,1']
const lessons = chapter1.lessons
for (let i = 0; i < 4; i++) {
  ok(`Z${6 + i} lesson ${nums[i]} id verbatim`, lessons[i].id === ids[i], lessons[i].id)
  ok(`Z${10 + i} lesson ${nums[i]} number verbatim`, lessons[i].number === nums[i], lessons[i].number)
  ok(`Z${14 + i} lesson ${nums[i]} title verbatim`, lessons[i].title === titles[i], lessons[i].title)
  const w = countLessonWords(lessons[i])
  ok(`Z${18 + i} lesson ${nums[i]} word floor ${floors[i]}`, w >= floors[i], `${w} words`)
  const quiz = lessons[i].blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
  ok(`Z${22 + i} lesson ${nums[i]} quiz has 5 items`, !!quiz && quiz.items.length === 5, quiz ? String(quiz.items.length) : 'no quiz')
  const k = quiz ? quiz.items.map(it => it.answer).join(',') : ''
  ok(`Z${26 + i} lesson ${nums[i]} quiz key pinned [${keys[i]}]`, k === keys[i], k)
}
// quiz keys pairwise distinct
const keySet = new Set(keys)
ok('Z30 quiz keys pairwise distinct', keySet.size === 4)
// disjoint from CF's 38-key census
const cfKeys = new Set<string>()
for (const ch of computerFundamentals.chapters) {
  for (const l of ch.lessons) {
    const quiz = l.blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
    if (quiz) cfKeys.add(quiz.items.map(it => it.answer).join(','))
  }
}
let cfCount = 0
for (const ch of computerFundamentals.chapters) for (const l of ch.lessons) { const q = l.blocks.find(b => b.kind === 'quiz') as { items: unknown[] } | undefined; if (q) cfCount++ }
ok('Z31 CF census has 38 quiz-bearing lessons', cfCount === 38, String(cfCount))
ok('Z32 DLD keys disjoint from CF census', keys.every(k => !cfKeys.has(k)), keys.filter(k => cfKeys.has(k)).join(' | '))
// figure census: body figures with real svg + solution figures
let bodyFigs = 0, solFigs = 0, svgFail = 0
for (const l of lessons) {
  for (const b of l.blocks) {
    if (b.kind === 'figure') {
      bodyFigs++
      const svg = typeof b.svg === 'string' ? b.svg : (b.svg as unknown as () => string)()
      if (typeof svg !== 'string' || svg.length < 200 || !svg.includes('<svg')) svgFail++
    }
    if (b.kind === 'exercises') {
      for (const s of (b as { sets: { questions: { figures?: { svg: unknown }[] }[] }[] }).sets) {
        for (const q of s.questions) for (const f of q.figures ?? []) {
          solFigs++
          const svg = typeof f.svg === 'string' ? f.svg : (f.svg as () => string)()
          if (typeof svg !== 'string' || svg.length < 200 || !svg.includes('<svg')) svgFail++
        }
      }
    }
  }
}
ok('Z33 body figures >= 6', bodyFigs >= 6, String(bodyFigs))
ok('Z34 solution figures >= 6', solFigs >= 6, String(solFigs))
ok('Z35 every figure svg is a real non-trivial string', svgFail === 0, String(svgFail))
// pinned witnesses (engine: scripts/pins_dld1.py)
const allText = lessons.map(l => JSON.stringify(l.blocks)).join('')
const witnesses = [
  ['10110111', '1.2: (183)10 = (10110111)2'],
  ['267', '1.2: (267)8'],
  ['F2E9', '1.2: (F2E9)16'],
  ['01001100', '1.3: 2s complement of (10110100)2'],
  ['11111010', '1.3: -6 two\'s complement 0xFA'],
  ['-128', '1.3: TMin 8-bit'],
  ['0x3E200000', '1.4: 0.15625 single'],
  ['0xC2DD8000', '1.4: -110.75 single'],
  ['0x3FD3333333333334', '1.4: 0.1+0.2 double'],
  ['1.1920929', '1.4: epsilon single'],
  ['16,777,216', '1.4: 2^24 ceiling'],
  ['01100110', '1.2: (0.4)10 repeating'],
]
for (const [needle, name] of witnesses) ok(`Z36+ ${name}`, allText.includes(needle))
// book swap
const b1 = digitalLogicDesign.chapters.find(c => c.number === 1)
ok('Z48 book chapter 1 is the imported chapter1', b1 === chapter1)
ok('Z49 book status in-progress', digitalLogicDesign.status === 'in-progress')
ok('Z50 book still has 10 chapters', digitalLogicDesign.chapters.length === 10)
ok('Z51 CF still complete (sibling untouched)', computerFundamentals.status === 'complete')

console.log(`verify-cs-book2-ch01: ${P} passed, ${F} failed`)
if (F > 0) { for (const f of fails) console.log('  FAIL ' + f); process.exit(1) }
