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
// extended sweep (5 collisions found in the first eight)
const candidates2 = [
  '12301',
  '30123',
  '21032',
  '03201',
  '13220',
  '20312',
  '31021',
  '02310',
  '30112',
  '12033',
  '33012',
  '00321',
  '11023',
  '22301',
  '33201',
  '01132',
  '32130',
  '13032',
  '20321',
  '31230',
  '02113',
  '10032',
  '23301',
  '31002',
  '03321',
  '12203',
  '30321',
  '21003',
  '03012',
  '32103',
]

for (const c of candidates2) console.log(`${c}: ${uniq.has(c) ? 'COLLISION' : 'free'}`)
// physical-chemistry ch.3 candidates: four five-digit tuples over 0..3, all
// distinct from every banked key (ch.1's six + ch.2's four live in the bank).
const candidates = [
  '20310',
  '13021',
  '31203',
  '02132',
  '10322',
  '23011',
  '32010',
  '01322',
]
for (const c of candidates) console.log(`${c}: ${uniq.has(c) ? 'COLLISION' : 'free'}`)
const seen = new Set(candidates.slice(0, 4))
console.log('pairwise distinct within ch.3:', seen.size === 4)
console.log(`total written lessons: ${allBooks.reduce((m, b) => m + b.chapters.reduce((mm, c) => mm + c.lessons.length, 0), 0)}`)
