import { allBooks } from '../src/data/library/index'

// CHEMISTRY RUN 23 — the seated ch.7 keys (probed free vs the LIVE 985-key
// bank at 23:50 IST 2026-12-18; all non-degenerate, min intra-chapter L1
// spread 4; re-probe against the live bank at assembly time, RUN 24).
const seated: Record<string, string> = {
  '7.1': '00031',
  '7.2': '00102',
  '7.3': '00233',
  '7.4': '00310',
  '7.5': '01013',
  '7.6': '01120',
  '7.7': '01303',
  '7.8': '02001',
  '7.9': '02231',
  '7.10': '03032',
  '7.11': '03200',
}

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
for (const [seat, k] of Object.entries(seated)) {
  console.log(`${seat} [${k.split('').join(',')}]: ${keys.includes(k) ? 'COLLIDES — re-seat at assembly' : 'free'}`)
}
