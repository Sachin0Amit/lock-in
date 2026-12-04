/* count-wip-dld51.ts — CS RUN 26: counted-words census for the banked seat
 * 5.1 part files (docs/research/dld-ch05-wip/part-dld51-a/b/c.ts) using the
 * REAL registry code path (countLessonWords), per part and total.
 * Run: npx tsx scripts/count-wip-dld51.ts */
import { countLessonWords, type Block, type Lesson } from '../src/data/library/types'
import { blocks51a } from '../docs/research/dld-ch05-wip/part-dld51-a'
import { blocks51b } from '../docs/research/dld-ch05-wip/part-dld51-b'
import { blocks51c } from '../docs/research/dld-ch05-wip/part-dld51-c'

function count(blocks: Block[], label: string): void {
  const lesson = { blocks } as unknown as Lesson
  const figs = blocks.filter(b => b.kind === 'figure').length
  const solFigs = blocks.filter(b => b.kind === 'exercises').reduce((n, b) => n + (b as Extract<Block,{kind:'exercises'}>).sets.reduce((s, st) => s + st.questions.reduce((q, qq) => q + ((qq as { figures?: unknown[] }).figures?.length ?? 0), 0), 0), 0)
  const quiz = blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
  const key = quiz ? quiz.items.map(i => i.answer).join(',') : '-'
  console.log(`${label}: ${countLessonWords(lesson)} words, bodyFigs=${figs}, solFigs=${solFigs}, quizKey=${key}`)
}
count(blocks51a, 'seat 5.1 part-a')
count(blocks51b, 'seat 5.1 part-b')
count(blocks51c, 'seat 5.1 part-c')
count([...blocks51a, ...blocks51b, ...blocks51c], 'seat 5.1 TOTAL')
