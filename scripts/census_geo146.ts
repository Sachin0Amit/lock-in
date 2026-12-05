import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords } from '../src/data/library/types'

/** census_geo146.ts — the RUN 146 theorem-map census: recomputes the shipped
 * ch.1-11 geometry exports' per-chapter and whole-book census + the chapter
 * prerequisite matrix. Used by scripts/pin_check_geo146.py (engine 122) and
 * re-derivable at any time: `bun run scripts/census_geo146.ts` prints JSON. */

const chapters: Array<{ n: number; lessons: number; words: number; terms: number; formulas: number; quiz: number; exercises: number }> = []
const keys: string[] = []
const idToCh: Record<string, number> = {}
let totalLessons = 0, totalWords = 0, totalTerms = 0, totalFormulas = 0, totalQuiz = 0, totalEx = 0, totalEdges = 0
for (const c of geometry.chapters) {
  if (c.status !== 'complete') continue
  let chWords = 0, chTerms = 0, chFormulas = 0, chQuiz = 0, chEx = 0
  for (const l of c.lessons) idToCh[l.id] = c.number
  for (const l of c.lessons) {
    chWords += countLessonWords(l)
    for (const b of l.blocks as any[]) {
      if (b.kind === 'terms') chTerms += b.items.length
      if (b.kind === 'formula') chFormulas++
      if (b.kind === 'quiz') { chQuiz += b.items.length; keys.push(b.items.map((i: any) => i.answer).join('')) }
      if (b.kind === 'exercises') for (const s of b.sets) chEx += s.questions.length
    }
    const pre = (l as any).prerequisites as string[] | undefined
    totalEdges += pre ? pre.length : 0
  }
  totalLessons += c.lessons.length; totalWords += chWords; totalTerms += chTerms
  totalFormulas += chFormulas; totalQuiz += chQuiz; totalEx += chEx
  chapters.push({ n: c.number, lessons: c.lessons.length, words: chWords, terms: chTerms, formulas: chFormulas, quiz: chQuiz, exercises: chEx })
}
const matrix: number[][] = Array.from({ length: 12 }, () => Array(12).fill(0))
for (const c of geometry.chapters) {
  if (c.status !== 'complete') continue
  for (const l of c.lessons) {
    const pre = (l as any).prerequisites as string[] | undefined
    if (!pre) continue
    for (const p of pre) { const pc = idToCh[p]; if (pc) matrix[c.number][pc]++ }
  }
}
let selfEdges = 0, crossEdges = 0
for (let i = 1; i <= 11; i++) for (let j = 1; j <= 11; j++) { if (i === j) selfEdges += matrix[i][j]; else crossEdges += matrix[i][j] }
console.log(JSON.stringify({ chapters, totalLessons, totalWords, totalTerms, totalFormulas, totalQuiz, totalEx, totalEdges, selfEdges, crossEdges, matrix, keys }))
