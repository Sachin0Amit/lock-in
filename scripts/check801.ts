import { countLessonWords } from '../src/data/library/types'
import { lessonMech801 } from '../docs/research/mech-ch08-wip/part-mech801'
const w = countLessonWords(lessonMech801)
console.log('word count:', w, w >= 6000 ? 'FLOOR OK' : 'FLOOR FAIL')
const quizSeg = JSON.stringify(lessonMech801.blocks)
const qz = lessonMech801.blocks.find((b: any) => b.kind === 'quiz') as any
console.log('quiz key:', qz.items.map((i: any) => i.answer))
console.log('options per item:', qz.items.map((i: any) => i.options.length))
const ex = lessonMech801.blocks.find((b: any) => b.kind === 'exercises') as any
console.log('exercise census:', ex.sets.map((s: any) => s.questions.length))
console.log('block kinds:', lessonMech801.blocks.map((b: any) => b.kind).join(','))
