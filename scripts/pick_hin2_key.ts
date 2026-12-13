import { allBooks } from '../src/data/library/index'
const used = new Set<string>()
let blocks = 0
for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
  if (l.id.startsWith('hin-')) continue
  for (const blk of l.blocks) if (blk.kind === 'quiz') { blocks++; used.add(JSON.stringify(blk.items.map((it) => it.answer))) }
}
console.log('live quiz blocks:', blocks, '| distinct:', used.size)
// near-permutation candidates for the re-key of 2.1 (one repeated digit)
const cands: number[][] = []
for (const t of [[4,1,2,4,3],[3,2,1,3,0],[1,2,4,1,0],[2,4,0,2,1],[0,3,4,0,2],[4,0,3,4,1],[2,1,0,2,4],[1,0,4,1,2]]) {
  const k = JSON.stringify(t)
  if (!used.has(k)) cands.push(t)
}
console.log('fresh candidates:', JSON.stringify(cands))
