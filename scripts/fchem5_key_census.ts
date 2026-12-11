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
// ch.5 candidates: five-digit tuples over 0..3, aiming for a spread across the
// 5^5 pool distinct from every shipped key; the six ch.5 seats take six of them.
const candidates = [
  '20312', // ch.5 candidate
  '03120', // ch.5 candidate
  '13023', // ch.5 candidate
  '21032', // ch.5 candidate
  '01231', // ch.5 candidate
  '32103', // ch.5 candidate
  '10203', // ch.5 candidate
  '23120', // ch.5 candidate
  '02013', // ch.5 candidate
  '30021', // ch.5 candidate
  '11302', // ch.5 candidate
  '02321', // ch.5 candidate
]
for (const c of candidates) console.log(`${c}: ${uniq.has(c) ? 'COLLISION' : 'free'}`)
const seen = new Set(candidates)
console.log('pairwise distinct within ch.5:', seen.size === 6)
console.log(`total written lessons: ${allBooks.reduce((m, b) => m + b.chapters.reduce((mm, c) => mm + c.lessons.length, 0), 0)}`)
