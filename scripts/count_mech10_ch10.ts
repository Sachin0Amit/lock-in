/* count_mech10_ch10.ts — RUN 19 word census on the ASSEMBLED ch-10.ts (JSON out) */
import { countLessonWords } from '../src/data/library/types'
import { lessonMech1001, lessonMech1002, lessonMech1003, lessonMech1004 } from '../src/data/library/books/engineering/engineering-mechanics/ch-10'

const seats = {
  '10.1': lessonMech1001,
  '10.2': lessonMech1002,
  '10.3': lessonMech1003,
  '10.4': lessonMech1004,
}
const out: Record<string, number> = {}
let total = 0
for (const [n, l] of Object.entries(seats)) {
  const w = countLessonWords(l)
  out[n] = w
  total += w
}
console.log(JSON.stringify({ seats: out, total }))
