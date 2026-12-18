import { countLessonWords } from '../../src/data/library/types'
import { lessonSom201, lessonSom202, lessonSom203, lessonSom204 } from '../../src/data/library/books/engineering/strength-of-materials/ch-02'
const seats: [string, unknown][] = [['2.1', lessonSom201], ['2.2', lessonSom202], ['2.3', lessonSom203], ['2.4', lessonSom204]]
let total = 0
for (const [n, l] of seats) {
  const w = countLessonWords(l as never)
  total += w
  console.log(`${n}: ${w} words ${w >= 6000 ? '(floor OK)' : '(FLOOR FAIL)'}`)
}
console.log(`chapter total: ${total} words`)
