export {}
/**
 * verify-cs-book2-ch08.ts — CS RUN 15 chapter-closing Z census for
 * Computer Fundamentals ch.8 'The Synthesis and the Doorstep' (the
 * verify-cs-book2-ch07 pattern, promoted to the BOOK-COMPLETE census).
 * The four seat engines (docs/research/cf-ch08-wip/v-cf81/82/83/8R.ts)
 * verify the parts; THIS closes the assembled chapter AND the book:
 * identity verbatim, word floors, quiz keys pairwise distinct, figure
 * counts, book swap, plannedLessons emptied, and the book-complete
 * block (8/8 chapters, 38 written lessons, book status complete, the
 * next registry book still planned).
 */
import { chapter8 } from '../src/data/library/books/computer-science/computer-fundamentals/ch-08'
import { computerFundamentals } from '../src/data/library/books/computer-science/computer-fundamentals/book'
import { digitalLogicDesign } from '../src/data/library/books/computer-science/digital-logic-design/book'
import { countLessonWords } from '../src/data/library/types'

let P = 0; let F = 0
const fails: string[] = []
function ok(name: string, cond: boolean, detail = '') {
  if (cond) { P++ } else { F++; fails.push(name + (detail ? ' :: ' + detail : '')) }
}

const L = chapter8.lessons
ok('Z1 chapter 8 has exactly 4 lessons', L.length === 4, `got ${L.length}`)
ok('Z2 chapter status complete', chapter8.status === 'complete')
ok('Z3 plannedLessons emptied', (chapter8.plannedLessons ?? []).length === 0)
ok('Z4 slug verbatim', chapter8.slug === 'the-synthesis-and-the-doorstep')
ok('Z5 title verbatim', chapter8.title === 'The Synthesis and the Doorstep')

const ids = [
  'cf-security-basics-for-every-user',
  'cf-the-computer-in-society-an-honest-look',
  'cf-the-whole-machine-map-and-the-shelf-doorstep',
  'cf-unit-8-completion-review',
]
const nums = ['8.1', '8.2', '8.3', '8.R']
const titles = [
  'Security Basics for Every User',
  'The Computer in Society: an Honest Look',
  'The Whole-Machine Map and the Shelf Doorstep',
  'Unit 8 Completion Review',
]
const floors = [7000, 7000, 7000, 5200]
const keys = ['3,2,0,1,4', '0,4,3,2,1', '2,1,0,4,3', '1,3,4,0,2']
for (let i = 0; i < 4; i++) {
  ok(`Z${6 + i} lesson ${nums[i]} id verbatim`, L[i].id === ids[i], L[i].id)
  ok(`Z${10 + i} lesson ${nums[i]} number verbatim`, L[i].number === nums[i], L[i].number)
  ok(`Z${14 + i} lesson ${nums[i]} title verbatim`, L[i].title === titles[i], L[i].title)
  const w = countLessonWords(L[i])
  ok(`Z${18 + i} lesson ${nums[i]} word floor ${floors[i]}`, w >= floors[i], `got ${w}`)
  const qk = (L[i].blocks.filter((b: any) => b.kind === 'quiz')[0] as any)?.items?.map((it: any) => it.answer).join(',')
  ok(`Z${22 + i} lesson ${nums[i]} quiz key ${keys[i]}`, qk === keys[i], `got ${qk}`)
  const bodyFigs = L[i].blocks.filter((b: any) => b.kind === 'figure').length
  ok(`Z${26 + i} lesson ${nums[i]} body figures >= 3`, bodyFigs >= 3, `got ${bodyFigs}`)
  let solFigs = 0
  L[i].blocks.forEach((b: any) => {
    if (b.kind === 'exercises') {
      (b.sets || []).forEach((s: any) => {
        (s.questions || []).forEach((q: any) => {
          solFigs += (q.figures || []).length
        })
      })
    }
  })
  ok(`Z${30 + i} lesson ${nums[i]} solution figures >= 4`, solFigs >= 4, `got ${solFigs}`)
  ok(`Z${34 + i} lesson ${nums[i]} sources pinned`, (L[i].sources || []).includes('cs-cf-web-ground-ch08'))
}

const allKeys = keys.map((k) => k.split(',').join(''))
const pairDistinct = new Set(allKeys).size === 4
ok('Z38 quiz keys pairwise distinct', pairDistinct)
ok('Z39 every lesson has objectives + concepts', L.every((l: any) => (l.objectives || []).length >= 5 && (l.concepts || []).length >= 5))
ok('Z40 every lesson has prereqs', L.every((l: any) => (l.prerequisites || []).length >= 1))
ok('Z40b the prerequisite chain: 8.1 <- 7.R; 8.2 <- 8.1; 8.3 <- 8.1+8.2; 8.R <- all three',
  (L[0] as any).prerequisites.includes('cf-unit-7-completion-review')
  && (L[1] as any).prerequisites.includes(ids[0])
  && (L[2] as any).prerequisites.includes(ids[0]) && (L[2] as any).prerequisites.includes(ids[1])
  && (L[3] as any).prerequisites.length === 3)

const total = L.reduce((a: number, l: any) => a + countLessonWords(l), 0)
ok('Z41 chapter word total >= 40,000', total >= 40000, `got ${total}`)

// --- THE BOOK-COMPLETE BLOCK ---
const bch = computerFundamentals.chapters
ok('Z42 book carries 8 chapters', bch.length === 8, `got ${bch.length}`)
ok('Z43 EVERY chapter complete (8/8)', bch.every((c: any) => c.status === 'complete'), bch.map((c: any) => c.status).join(','))
ok('Z44 no plannedLessons remain anywhere', bch.every((c: any) => (c.plannedLessons ?? []).length === 0))
const written = bch.filter((c: any) => c.status === 'complete').map((c: any) => c.lessons.length)
ok('Z45 book written-lesson census = 38 (4+4+9+5+4+4+4+4)', written.reduce((a: number, b: number) => a + b, 0) === 38, `got ${written.join('+')}`)
ok('Z46 BOOK STATUS complete', (computerFundamentals as any).status === 'complete', `got ${(computerFundamentals as any).status}`)
const bookWords = bch.reduce((a: number, c: any) => a + c.lessons.reduce((x: number, l: any) => x + countLessonWords(l), 0), 0)
ok('Z47 book word census >= 300,000', bookWords >= 300000, `got ${bookWords}`)
ok('Z48 the next registry book digital-logic-design still planned (its ch.1 Binary Systems waits)',
  (digitalLogicDesign as any).status === 'planned' && digitalLogicDesign.chapters.length === 10 && digitalLogicDesign.chapters[0].title === 'Binary Systems')

console.log(`VERIFY-CS-BOOK2-CH08: ${P}/${P + F} GREEN`)
console.log(`  chapter words: ${total}`)
console.log(`  book words: ${bookWords}`)
if (F > 0) { fails.forEach((f) => console.log('  RED: ' + f)); process.exit(1) }
