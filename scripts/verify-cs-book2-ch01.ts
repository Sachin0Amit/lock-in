export {}
/**
 * verify-cs-book2-ch01.ts — CS RUN 16+17 chapter census for Digital Logic
 * Design ch.1 'Binary Systems' (FULL close: all 8 seats — 1.1-1.4 from
 * RUN 16's staged close + 1.5, 1.6, 1.7, 1.R from RUN 17 — shipped whole;
 * plannedLessons is EMPTY and chapter status is 'complete'). Verifies
 * identity verbatim, quiz keys pairwise distinct AND disjoint from the CF
 * book's 38-key census, word floors, figure counts, book swap (status
 * in-progress, plannedLessons emptied honestly), and the seats' pinned
 * witnesses (the arithmetic lives in scripts/pins_dld1.py; the pins below
 * are the engine's printed values).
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

ok('Z1 chapter 1 has exactly 8 lessons (FULL close)', chapter1.lessons.length === 8, `got ${chapter1.lessons.length}`)
ok('Z2 chapter status complete (honest full close)', chapter1.status === 'complete')
ok('Z3 plannedLessons emptied on the full close', (chapter1.plannedLessons ?? []).length === 0, JSON.stringify(chapter1.plannedLessons))
ok('Z4 slug verbatim', chapter1.slug === 'binary-systems')
ok('Z5 title verbatim', chapter1.title === 'Binary Systems')

const ids = [
  'dld-why-two-levels',
  'dld-number-base-conversions',
  'dld-complements-and-signed-representation',
  'dld-floating-point-fraction-and-exponent',
  'dld-error-detection-and-correction',
  'dld-binary-codes-and-storage-registers',
  'dld-digital-electronics-analog-digital-circuits',
  'dld-unit-1-completion-review',
]
const nums = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.R']
const titles = [
  'The Digital Idea: Why Two Levels',
  'Number Base Conversions: the Honest Craft',
  'Complements and Signed Representation',
  'Floating-Point: the Fraction and the Exponent',
  'Error Detection and Correction: Parity, Hamming',
  'Binary Codes and Storage Registers',
  'Digital Electronics: Analog and Digital Circuits',
  'Unit 1 Completion Review',
]
const floors = [5000, 6900, 5650, 5350, 5000, 5000, 5000, 4500]
const keys = ['2,4,1,0,3', '1,2,1,2,3', '1,2,2,0,2', '1,0,1,1,1', '4,0,2,1,3', '0,3,4,2,1', '4,2,0,3,1', '3,4,1,0,2']
const lessons = chapter1.lessons
for (let i = 0; i < 8; i++) {
  ok(`Z${6 + i} lesson ${nums[i]} id verbatim`, lessons[i].id === ids[i], lessons[i].id)
  ok(`Z${14 + i} lesson ${nums[i]} number verbatim`, lessons[i].number === nums[i], lessons[i].number)
  ok(`Z${22 + i} lesson ${nums[i]} title verbatim`, lessons[i].title === titles[i], lessons[i].title)
  const w = countLessonWords(lessons[i])
  ok(`Z${30 + i} lesson ${nums[i]} word floor ${floors[i]}`, w >= floors[i], `${w} words`)
  const quiz = lessons[i].blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
  ok(`Z${38 + i} lesson ${nums[i]} quiz has 5 items`, !!quiz && quiz.items.length === 5, quiz ? String(quiz.items.length) : 'no quiz')
  const k = quiz ? quiz.items.map(it => it.answer).join(',') : ''
  ok(`Z${46 + i} lesson ${nums[i]} quiz key pinned [${keys[i]}]`, k === keys[i], k)
}
// quiz keys pairwise distinct
const keySet = new Set(keys)
ok('Z54 quiz keys pairwise distinct', keySet.size === 8)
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
ok('Z55 CF census has 38 quiz-bearing lessons', cfCount === 38, String(cfCount))
ok('Z56 DLD keys disjoint from CF census', keys.every(k => !cfKeys.has(k)), keys.filter(k => cfKeys.has(k)).join(' | '))
// figure census: body figures with real svg + solution figures
let bodyFigs = 0, solFigs = 0, svgFail = 0, dollarInSvg = 0
for (const l of lessons) {
  for (const b of l.blocks) {
    if (b.kind === 'figure') {
      bodyFigs++
      const svg = typeof b.svg === 'string' ? b.svg : (b.svg as unknown as () => string)()
      if (typeof svg !== 'string' || svg.length < 200 || !svg.includes('<svg')) svgFail++
      const cap = (b as { caption?: string }).caption ?? ''
      const raw = typeof svg === 'string' ? svg : ''
      if (raw.includes('$')) dollarInSvg++
      void cap
    }
    if (b.kind === 'exercises') {
      for (const s of (b as { sets: { questions: { figures?: { svg: unknown }[] }[] }[] }).sets) {
        for (const q of s.questions) for (const f of q.figures ?? []) {
          solFigs++
          const svg = typeof f.svg === 'string' ? f.svg : (f.svg as () => string)()
          if (typeof svg !== 'string' || svg.length < 200 || !svg.includes('<svg')) svgFail++
          if (typeof svg === 'string' && svg.includes('$')) dollarInSvg++
        }
      }
    }
  }
}
ok('Z57 body figures >= 20 (8 seats)', bodyFigs >= 20, String(bodyFigs))
ok('Z58 solution figures >= 20 (8 seats)', solFigs >= 20, String(solFigs))
ok('Z59 every figure svg is a real non-trivial string', svgFail === 0, String(svgFail))
ok('Z60 no $ inside any svg string', dollarInSvg === 0, String(dollarInSvg))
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
  ['1101001', '1.5: codeword for data 0001'],
  ['0110011', '1.5: codeword for data 1011'],
  ['0.999979', '1.5: BER P(<=1 wrong)'],
  ['0.006979', '1.5: raw word error'],
  ['0010 0111 1001', '1.6: BCD 279'],
  ['0101 1010 1100', '1.6: excess-3 279'],
  ['0x434F4445', '1.6: CODE packed'],
  ['11011000', '1.6: Gray 10110100 -> binary'],
  ['10110100', '1.6: the Gray witness word'],
  ['1.45', '1.7: CMOS noise margins'],
  ['65.536', '1.7: 2^16 counter wrap'],
  ['19.531', '1.7: 8-bit ADC step tie-back'],
  ['11111011', '1.3/1.R: sign-extended -5'],
]
for (const [needle, name] of witnesses) ok(`Z61+ ${name}`, allText.includes(needle))
// book swap
const b1 = digitalLogicDesign.chapters.find(c => c.number === 1)
ok('Z86 book chapter 1 is the imported chapter1', b1 === chapter1)
ok('Z87 book status in-progress', digitalLogicDesign.status === 'in-progress')
ok('Z88 book still has 10 chapters', digitalLogicDesign.chapters.length === 10)
ok('Z89 CF still complete (sibling untouched)', computerFundamentals.status === 'complete')

console.log(`verify-cs-book2-ch01: ${P} passed, ${F} failed`)
if (F > 0) { for (const f of fails) console.log('  FAIL ' + f); process.exit(1) }
