import { allBooks } from '/home/z/my-project/src/data/library/index'
const out: string[] = []
const all = new Map<string, string>()
for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz') {
    const k = JSON.stringify(blk.items.map((it) => it.answer))
    all.set(k, `${b.id}/${l.id}`)
    if (b.id === 'political-science') out.push(`${l.id}: ${k}`)
  }
console.log('POL KEYS:'); console.log(out.join('\n'))
const cands = ['[2,4,0,1,3]','[1,0,4,2,3]','[3,2,4,0,2]','[4,0,2,1,4]','[0,4,1,3,2]','[2,3,4,1,2]','[1,4,0,2,0]','[3,0,4,2,0]']
console.log('CANDIDATES vs census:')
for (const c of cands) console.log(c, all.has(c) ? 'TAKEN by ' + all.get(c) : 'FREE')
