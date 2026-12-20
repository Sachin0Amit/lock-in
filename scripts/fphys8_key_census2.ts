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
const ch7 = ['00031', '00102', '00233', '00310', '01013', '01120', '01303', '02001', '02231', '03032', '03200']
const pool: string[] = []
for (let n = 0; n < 1024; n++) {
  const k = n.toString(4).padStart(5, '0')   // base-4: digits 0..3 only (quiz answers are 0-3)
  if (new Set(k.split('')).size < 4) continue
  if (keys.includes(k)) continue
  if (ch7.some((x) => spread(k, x) < 4)) continue
  pool.push(k)
}
console.log(`free candidate pool: ${pool.length}`)
// greedy: pick 4 with pairwise spread >= 4, prefer spread exactly 4-6 (the house register)
const picked: string[] = []
for (const k of pool) {
  if (picked.length >= 4) break
  if (picked.every((p) => spread(p, k) >= 4)) picked.push(k)
}
console.log('picked:', picked.map((k) => k.split('').join(',')).join('  |  '))
for (let i = 0; i < picked.length; i++) {
  for (let j = i + 1; j < picked.length; j++) console.log(`spread ${picked[i]}-${picked[j]}: ${spread(picked[i], picked[j])}`)
}
console.log('vs-ch7 min spreads:', picked.map((k) => String(Math.min(...ch7.map((x) => spread(k, x))))).join(' '))
console.log('free check:', picked.map((k) => (keys.includes(k) ? 'COLLIDE' : 'free')).join(' '))
