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
// physical-chemistry ch.4 candidates: seven five-digit tuples over 0..3, all
// distinct from every banked key (chs 1-3 live in the bank: ch.3 banked
// 23011/32010/01322/03201 this run — never reuse them).
const candidates = [
  '20323',
  '13300',
  '13100',
  '11301',
  '11221',
  '11200',
  '11130',
  '23200',
  '03322',
  '11231',
  '01310',
  '30311',
  '21200',
  '00021',
  '31312',
  '10020',
  '31122',
  '11030',
  '21133',
  '01022',
  '21320',
  '00323',
  '13101',
  '10003',
  '20213',
  '31203',
  '11333',
  '01110',
  '10201',
  '33201',
  '23210',
  '01212',
  '21003',
  '01302',
  '01231',
  '33030',
  '21001',
  '11331',
  '03022',
  '13303',
  '31101',
  '13203',
  '21330',
  '33103',
  '12122',
  '33013',
  '22103',
  '02220',
  '20101',
  '01013',
  '11132',
  '32010',
  '20022',
  '21000',
  '33202',
  '03233',
  '22022',
  '03332',
  '23003',
  '12130',
]
for (const c of candidates) console.log(`${c}: ${uniq.has(c) ? 'COLLISION' : 'free'}`)
const seen = new Set(candidates)
console.log('pairwise distinct within ch.4:', seen.size === candidates.length)
console.log(`total written lessons: ${allBooks.reduce((m, b) => m + b.chapters.reduce((mm, c) => mm + c.lessons.length, 0), 0)}`)
