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
const candidates = ['30130', '01231', '13021', '20312', '01322', '31023', '12032', '02130', '10230', '23012', '00312', '12030', '31202', '02310', '10321']
for (const c of candidates) {
  console.log(`${c}: ${keys.includes(c) ? 'COLLIDES — reject' : 'free'}`)
}
