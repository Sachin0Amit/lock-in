import { allBooks } from '../src/data/library/index'

const keys: string[] = []
for (const b of allBooks) {
  for (const c of b.chapters) {
    for (const l of c.lessons) {
      const qb = l.blocks.find((x) => x.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
      if (qb) keys.push(qb.items.map((i) => i.answer).join(''))
    }
  }
}
console.log(`banked keys: ${keys.length}`)
const candidates = ['02131', '03122', '30113', '10201', '22301', '03320', '30131', '01320', '30120', '13031', '20131', '03130', '32010', '10321', '21031', '04310', '14030']
for (const c of candidates) {
  console.log(`${c}: ${keys.includes(c) ? 'COLLIDES — reject' : 'free'}`)
}
