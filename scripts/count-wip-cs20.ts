import { countLessonWords, type Block, type Lesson } from '../src/data/library/types'
import { blocks23a } from '../docs/research/dld-ch02-wip/part-dld23-a'
import { blocks23b } from '../docs/research/dld-ch02-wip/part-dld23-b'
import { blocks23c } from '../docs/research/dld-ch02-wip/part-dld23-c'
import { blocks24a } from '../docs/research/dld-ch02-wip/part-dld24-a'
import { blocks24b } from '../docs/research/dld-ch02-wip/part-dld24-b'
import { blocks24c } from '../docs/research/dld-ch02-wip/part-dld24-c'
import { blocks2Ra } from '../docs/research/dld-ch02-wip/part-dld2R-a'
import { blocks2Rb } from '../docs/research/dld-ch02-wip/part-dld2R-b'
import { blocks2Rc } from '../docs/research/dld-ch02-wip/part-dld2R-c'

function count(blocks: Block[], label: string): void {
  const lesson = { blocks } as unknown as Lesson
  const figs = blocks.filter(b => b.kind === 'figure').length
  const quiz = blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
  const key = quiz ? quiz.items.map(i => i.answer).join(',') : '-'
  console.log(`${label}: ${countLessonWords(lesson)} words, bodyFigs=${figs}, quizKey=${key}`)
}
count([...blocks23a, ...blocks23b, ...blocks23c], 'seat 2.3 TOTAL')
count(blocks24a, 'seat 2.4 a')
count(blocks24b, 'seat 2.4 b')
count(blocks24c, 'seat 2.4 c')
count([...blocks24a, ...blocks24b, ...blocks24c], 'seat 2.4 TOTAL')
count([...blocks2Ra, ...blocks2Rb, ...blocks2Rc], 'seat 2.R TOTAL')
