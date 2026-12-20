import { countLessonWords } from '../src/data/library/types'
import { lessonSom501 } from '../docs/research/sm-ch05-wip/part-som501'
import { lessonSom502 } from '../docs/research/sm-ch05-wip/part-som502'
import { lessonSom503 } from '../docs/research/sm-ch05-wip/part-som503'
const seats: [string, unknown][] = [['5.1', lessonSom501], ['5.2', lessonSom502], ['5.3', lessonSom503]]
let total = 0
for (const [n, l] of seats) {
  const w = countLessonWords(l as never)
  total += w
  console.log(`${n}: ${w} words ${w >= 6000 ? '(floor OK)' : '(FLOOR FAIL)'}`)
}
console.log(`total: ${total}`)
