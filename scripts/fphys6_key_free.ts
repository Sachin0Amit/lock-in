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
const bank = new Set(keys)
const free: string[] = []
for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let c = 0; c < 4; c++) for (let d = 0; d < 4; d++) for (let e = 0; e < 4; e++) {
  const t = `${a}${b}${c}${d}${e}`
  if (!bank.has(t)) free.push(t)
}
console.log(`free tuples: ${free.length}`)
// prefer tuples with a good positional spread (all five positions well used) and no triple repeats
const scored = free.map((t) => {
  const digits = t.split('').map(Number)
  const distinctPos = new Set(digits).size
  const maxRun = Math.max(...Array.from({ length: 4 }, (_, v) => digits.filter((d) => d === v).length))
  const spread = Math.min(...Array.from({ length: 4 }, (_, v) => digits.filter((d) => d === v).length === 0 ? 9 : digits.filter((d) => d === v).length))
  return { t, score: distinctPos * 10 - maxRun * 5 + spread }
}).sort((x, y) => y.score - x.score)
console.log('top 24 free tuples by spread score:')
for (const s of scored.slice(0, 24)) console.log(`  ${s.t}`)
