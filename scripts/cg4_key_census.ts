import { allBooks } from '../src/data/library/index'
import type { Lesson } from '../src/data/library/types'
const keys = new Set<string>()
for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons as Lesson[]) {
  const qb = l.blocks.find((x) => x.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
  if (qb) keys.add(qb.items.map((i) => i.answer).join(''))
}
const sample = process.argv[2].split(' ')
const free = sample.filter((k) => !keys.has(k))
console.log(`free: ${free.length}`)
console.log(free.slice(0, 12).join(' '))
