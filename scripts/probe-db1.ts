// probe-db1.ts — orchestrator probe: per-lesson word/figure/exercise census
import { chapter1 } from '../src/data/library/books/computer-science/database-management-systems/ch-01'
import { countLessonWords, type Block } from '../src/data/library/types'

export {}

function figCount(blocks: Block[]): number {
  let n = 0
  for (const b of blocks) {
    if (b.kind === 'figure') n++
    if (b.kind === 'exercises') b.sets.forEach((st) => st.questions.forEach((q) => { n += (q.figures ?? []).length }))
    if (b.kind === 'example') n += (b.figures ?? []).length
  }
  return n
}
for (const l of chapter1.lessons) {
  const ex = l.blocks.filter((b): b is Extract<Block, { kind: 'exercises' }> => b.kind === 'exercises')
    .reduce((n, b) => n + b.sets.reduce((s, st) => s + st.questions.length, 0), 0)
  const quizzes = l.blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')
  const key = quizzes.length === 1 ? quizzes[0].items.map((it) => it.answer) : [-1]
  const heads = l.blocks.filter((b) => b.kind === 'heading').length
  console.log(`lesson ${l.number}: words ${countLessonWords(l)}, figures ${figCount(l.blocks)}, exercises ${ex}, quizKey [${key}], headings ${heads}`)
}
