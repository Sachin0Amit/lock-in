import { countLessonWords } from '../src/data/library/types'
import { lessonSom401 } from '../docs/research/sm-ch04-wip/part-som401'
import { lessonSom402 } from '../docs/research/sm-ch04-wip/part-som402'
import { lessonSom403 } from '../docs/research/sm-ch04-wip/part-som403'
const seats: [string, unknown][] = [['4.1', lessonSom401], ['4.2', lessonSom402], ['4.3', lessonSom403]]
let total = 0
for (const [n, l] of seats) {
  const w = countLessonWords(l as never)
  total += w
  console.log(`${n}: ${w} words ${w >= 6000 ? '(floor OK)' : '(FLOOR FAIL)'}`)
}
console.log(`total: ${total}`)
