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
// THE PINNED KEYS — DM ch.1 (one-repeat class) + ch.2 + ch.3 + ch.4 + ch.5, verify against the LIVE registry
const pinned = ['03413', '20412', '24021', '13243', '40314', '43241', '01412', '30242', '31242', '00213', '00324', '00341', '00241', '00314', '00342', '00143', '00214', '00231', '00234', '00412', '00421', '00423', '00431', '00432', '01023']
for (const k of pinned) console.log(`${k}: ${uniq.has(k) ? 'COLLISION' : 'free'} (repeat-class: ${new Set(k.split('')).size === 4 ? 'yes' : 'NO'})`)
if (new Set(pinned).size !== pinned.length) console.log('PAIRWISE COLLISION AMONG PINNED!')
// candidate scanner for future chapters
const candidates: string[] = []
const digits = '01234'
for (const a of digits) for (const b of digits) for (const c of digits) for (const d of digits) for (const e of digits) {
  const k = a + b + c + d + e
  if (!uniq.has(k)) candidates.push(k)
}
const oneRepeat = candidates.filter((k) => new Set(k.split('')).size === 4)
console.log(`free total: ${candidates.length}, one-repeat free: ${oneRepeat.length}, sample: ${oneRepeat.slice(0, 10).join(' ')}`)
console.log(`total written lessons: ${allBooks.reduce((m, b) => m + b.chapters.reduce((mm, c) => mm + c.lessons.length, 0), 0)}`)
