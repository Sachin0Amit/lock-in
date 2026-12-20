import { allBooks } from '../src/data/library/index'

// CHEMISTRY RUN 25 — the ch.8 key probe: 5-digit keys, >= 4 distinct digits,
// pairwise intra-chapter L1 spread >= 4, spread >= 4 vs the book's 11 shipped
// ch.7 keys, FREE vs the LIVE bank.
const seated: Record<string, string> = {
  '8.1': '10023',
  '8.2': '11204',
  '8.3': '12341',
  '8.4': '13420',
}

const keys: string[] = []
const ids: string[] = []
for (const b of allBooks) {
  for (const c of b.chapters) {
    for (const l of c.lessons) {
      const qb = l.blocks.find((x) => x.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
      if (qb) keys.push(qb.items.map((i) => i.answer).join(''))
      ids.push(l.id)
    }
  }
}
console.log(`banked keys: ${keys.length}  lessons: ${ids.length}`)
const spread = (a: string, b: string) => a.split('').reduce((s, ca, i) => s + Math.abs(+ca - +(b[i] as string)), 0)
const ch7 = ['00031', '00102', '00233', '00310', '01013', '01120', '01303', '02001', '02231', '03032', '03200']
const cand = Object.entries(seated)
for (const [seat, k] of cand) {
  const free = keys.includes(k) ? 'COLLIDES' : 'free'
  const d4 = new Set(k.split('')).size >= 4 ? '>=4-distinct' : 'DEGENERATE'
  const vs7 = Math.min(...ch7.map((x) => spread(k, x)))
  const idClaims = [
    'pchem-raoult-ledger', 'pchem-elevation-depression', 'pchem-osmotic-pressure', 'pchem-abnormal-register',
  ]
  console.log(`${seat} [${k.split('').join(',')}]: ${free} · ${d4} · min-spread-vs-ch7 ${vs7} · ids unused: ${idClaims.every((i) => !ids.includes(i))}`)
}
for (let i = 0; i < cand.length; i++) {
  for (let j = i + 1; j < cand.length; j++) {
    console.log(`spread ${cand[i][0]}-${cand[j][0]}: ${spread(cand[i][1], cand[j][1])}`)
  }
}
