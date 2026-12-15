import { countLessonWords } from '../src/data/library/types'
import { lessonMech802 } from '../docs/research/mech-ch08-wip/part-mech802'
const w = countLessonWords(lessonMech802)
console.log('word count:', w, w >= 6000 ? 'FLOOR OK' : 'FLOOR FAIL')
const qz = lessonMech802.blocks.find((b: any) => b.kind === 'quiz') as any
console.log('quiz key:', qz.items.map((i: any) => i.answer))
console.log('options per item:', qz.items.map((i: any) => i.options.length))
const ex = lessonMech802.blocks.find((b: any) => b.kind === 'exercises') as any
console.log('exercise census:', ex.sets.map((s: any) => s.questions.length))
console.log('figure blocks:', lessonMech802.blocks.filter((b: any) => b.kind === 'figure').length)
const figQs = ex.sets.flatMap((s: any) => s.questions).filter((q: any) => q.figures?.length)
console.log('solution-figure questions:', figQs.length)
