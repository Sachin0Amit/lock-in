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
const spread = (a: string, b: string) => a.split('').reduce((s, ca, i) => s + Math.abs(+ca - +(b[i] as string)), 0)
const ch8 = ['03213', '12320', '13102', '20123']
const pool: string[] = []
for (let n = 0; n < 3125; n++) {
  const k = n.toString(5).padStart(5, '0')   // base-5: digits 0..4
  if (new Set(k.split('')).size < 4) continue
  if (keys.includes(k)) continue
  if (ch8.some((x) => spread(k, x) < 4)) continue
  pool.push(k)
}
console.log(`live bank: ${keys.length} keys; free 5-distinct-candidate pool: ${pool.length}`)
// greedy: pick 10 with pairwise spread >= 4, prefer high distinct-digit counts
const picked: string[] = []
for (const k of pool) {
  if (picked.length >= 10) break
  if (picked.every((p) => spread(p, k) >= 4)) picked.push(k)
}
console.log('picked:', picked.map((k) => k.split('').join(',')).join('  |  '))
for (let i = 0; i < picked.length; i++) {
  const k = picked[i]
  console.log(`9.${i + 1} [${k.split('').join(',')}] distinct=${new Set(k.split('')).size} bankDisjoint=${!keys.includes(k)}`)
}
