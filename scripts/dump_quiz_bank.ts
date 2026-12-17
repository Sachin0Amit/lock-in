import { allBooks } from '../src/data/library/index'
import { writeFileSync } from 'node:fs'
const keys: string[] = []
const ids: string[] = []
for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
  ids.push(l.id)
  for (const blk of l.blocks) if (blk.kind === 'quiz') keys.push(blk.items.map((it: any) => it.answer).join(','))
}
writeFileSync('scripts/quiz_key_bank.json', JSON.stringify({ keys, ids }))
console.log('banked', keys.length, 'keys', ids.length, 'ids')
