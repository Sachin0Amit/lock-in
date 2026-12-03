import { blocks31a } from './part-dld31-a'
import { blocks31b } from './part-dld31-b'
import { blocks31c } from './part-dld31-c'
import { countLessonWords, type Lesson } from '../../../src/data/library/types'

const lesson: Lesson = {
  id: 'x', number: '3.1', title: 'x', concepts: [], blocks: [...blocks31a, ...blocks31b, ...blocks31c],
}
console.log('WORDS:', countLessonWords(lesson))
const quiz = lesson.blocks.find((b) => b.kind === 'quiz')
if (quiz && quiz.kind === 'quiz') console.log('QUIZ KEYS:', quiz.items.map((i) => i.answer), 'opts:', quiz.items.map((i) => i.options.length))
let figs = 0, solfigs = 0, heads: string[] = []
for (const b of lesson.blocks) {
  if (b.kind === 'figure') figs++
  if (b.kind === 'heading') heads.push(b.text)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solfigs += (q.figures ?? []).length
}
console.log('BODY FIGS:', figs, 'SOL FIGS:', solfigs)
console.log('HEADINGS:', heads.length)
const ex = lesson.blocks.find((b) => b.kind === 'exercises')
if (ex && ex.kind === 'exercises') console.log('EXERCISE SETS:', ex.sets.map((s) => s.level + ':' + s.questions.length))
