import { allBooks } from '../src/data/library/index'
import type { Lesson } from '../src/data/library/types'

const keys: string[] = []
for (const b of allBooks) {
  for (const c of b.chapters) {
    for (const l of c.lessons as Lesson[]) {
      const qb = l.blocks.find((x) => x.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
      if (qb) keys.push(qb.items.map((i) => i.answer).join(''))
    }
  }
}
const uniq = new Set(keys)
console.log(`books: ${allBooks.length}, lessons with quiz: ${keys.length}, distinct keys: ${uniq.size}`)
// physical-chemistry ch.2 candidates: four five-digit tuples over 0..3, all
// distinct from every banked key (ch.1's six live in the bank now).
const candidates = [
  '10233',
  '30132',
  '21023',
  '03210',
  '12303',
  '23012',
  '31220',
  '01331',
]
for (const c of candidates) console.log(`${c}: ${uniq.has(c) ? 'COLLISION' : 'free'}`)
const seen = new Set(candidates.slice(0, 4))
console.log('pairwise distinct within ch.2:', seen.size === 4)
console.log(`total written lessons: ${allBooks.reduce((m, b) => m + b.chapters.reduce((mm, c) => mm + c.lessons.length, 0), 0)}`)
