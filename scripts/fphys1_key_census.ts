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
// physical-chemistry ch.1 candidates: six five-digit tuples over 0..3, all
// distinct from every banked key. Note: near-permutation era — full 5-distinct
// permutations are heavily banked, so repeat-digit tuples are expected.
const candidates = [
  '30310',
  '12231',
  '03031',
  '21030',
  '31122',
  '03312',
  '20113',
  '32301',
  '12031',
  '31203',
  '01133',
  '30123',
]
for (const c of candidates) console.log(`${c}: ${uniq.has(c) ? 'COLLISION' : 'free'}`)
const seen = new Set(candidates.slice(0, 6))
console.log('pairwise distinct within ch.1:', seen.size === 6)
console.log(`total written lessons: ${allBooks.reduce((m, b) => m + b.chapters.reduce((mm, c) => mm + c.lessons.length, 0), 0)}`)
