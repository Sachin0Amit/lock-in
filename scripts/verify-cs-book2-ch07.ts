export {}
/**
 * verify-cs-book2-ch07.ts — CS RUN 14 chapter-closing Z census for
 * Computer Fundamentals ch.7 'Files and Your Digital Space' (the
 * verify-cs-book2-ch06 pattern). The four seat engines (docs/research/
 * cf-ch07-wip/v-cf71/72/73/7R.ts) verify the parts; THIS closes the
 * assembled chapter: identity verbatim, word floors, quiz keys
 * pairwise distinct, figure counts, book swap, plannedLessons emptied.
 */
import { chapter7 } from '../src/data/library/books/computer-science/computer-fundamentals/ch-07'
import { computerFundamentals } from '../src/data/library/books/computer-science/computer-fundamentals/book'
import { countLessonWords } from '../src/data/library/types'

let P = 0; let F = 0
const fails: string[] = []
function ok(name: string, cond: boolean, detail = '') {
  if (cond) { P++ } else { F++; fails.push(name + (detail ? ' :: ' + detail : '')) }
}

const L = chapter7.lessons
ok('Z1 chapter 7 has exactly 4 lessons', L.length === 4, `got ${L.length}`)
ok('Z2 chapter status complete', chapter7.status === 'complete')
ok('Z3 plannedLessons emptied', (chapter7.plannedLessons ?? []).length === 0)
ok('Z4 slug verbatim', chapter7.slug === 'files-and-your-digital-space')
ok('Z5 title verbatim', chapter7.title === 'Files and Your Digital Space')

const ids = [
  'cf-file-management-files-folders-and-the-desktop-metaphor',
  'cf-file-formats-the-extension-contracts',
  'cf-managing-and-protecting-your-digital-space',
  'cf-unit-7-completion-review',
]
const nums = ['7.1', '7.2', '7.3', '7.R']
const titles = [
  'File Management: Files, Folders and the Desktop Metaphor',
  'File Formats: the Extension Contracts',
  'Managing and Protecting Your Digital Space',
  'Unit 7 Completion Review',
]
const floors = [7000, 7000, 7000, 5200]
const keys = ['4,1,0,3,2', '0,4,2,1,3', '2,3,0,4,1', '1,0,3,4,2']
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
  ok(`Z${34 + i} lesson ${nums[i]} sources pinned`, (L[i].sources || []).includes('cs-cf-web-ground-ch07'))
}

const allKeys = keys.map((k) => k.split(',').join(''))
const pairDistinct = new Set(allKeys).size === 4
ok('Z38 quiz keys pairwise distinct', pairDistinct)
ok('Z39 every lesson has objectives + concepts', L.every((l: any) => (l.objectives || []).length >= 5 && (l.concepts || []).length >= 5))
ok('Z40 every lesson has prereqs', L.every((l: any) => (l.prerequisites || []).length >= 1))

const total = L.reduce((a: number, l: any) => a + countLessonWords(l), 0)
ok('Z41 chapter word total >= 40,000', total >= 40000, `got ${total}`)

// the book swap census: TIME-CAPSULE UPDATE (CS RUN 15, 2026-11-29) - ch.8
// closed the book after this verifier shipped, so the census lines now assert
// the POST-ch.8 state (the maths lane's Z19 time-capsule law)
const bch = computerFundamentals.chapters
ok('Z42 book carries 8 chapters', bch.length === 8, `got ${bch.length}`)
ok('Z43 ch.7 complete in the book registry', bch[6].status === 'complete')
ok('Z44 ch.8 complete too (closed by CS RUN 15 - the time-capsule update)', bch[7].status === 'complete')
const written = bch.filter((c: any) => c.status === 'complete').map((c: any) => c.lessons.length)
ok('Z45 book written-lesson census = 38 (4+4+9+5+4+4+4+4, post-ch.8 - the time-capsule update)', written.reduce((a: number, b: number) => a + b, 0) === 38, `got ${written.join('+')}`)

console.log(`VERIFY-CS-BOOK2-CH07: ${P}/${P + F} GREEN`)
console.log(`  chapter words: ${total}`)
if (F > 0) { fails.forEach((f) => console.log('  RED: ' + f)); process.exit(1) }
