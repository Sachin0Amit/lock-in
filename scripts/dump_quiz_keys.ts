import { allBooks } from '../src/data/library/index'
const keys = new Map<string, string>()
for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz')
    keys.set(JSON.stringify(blk.items.map((it) => it.answer)), `${b.id}/${l.id}`)
console.log(JSON.stringify({ count: keys.size, keys: [...keys.keys()] }))
