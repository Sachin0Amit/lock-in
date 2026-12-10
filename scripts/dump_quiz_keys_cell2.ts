import { allBooks } from '../src/data/library/index'

export {}

/**
 * dump_quiz_keys_cell2.ts — one-off RUN 11 ground tool (exam-gap lane):
 * walks the WHOLE shipped library and dumps every quiz key tuple
 * (the `answer` index sequence of every `kind: 'quiz'` block, in order)
 * as JSON to stdout. The cell-biology ch.2 pin register reads this to
 * pick four library-fresh keys (pairwise distinct + disjoint from every
 * banked tuple).
 *
 * Run:  cd /home/z/my-project && bun run scripts/dump_quiz_keys_cell2.ts > /tmp/cell2_banked_keys.json
 */

const perBook: Record<string, string[][]> = {}
for (const b of allBooks) {
  const keys: string[][] = []
  for (const c of b.chapters) {
    for (const l of c.lessons) {
      for (const blk of l.blocks) {
        if (blk.kind === 'quiz') {
          keys.push(blk.items.map((it) => String(it.answer)))
        }
      }
    }
  }
  if (keys.length) perBook[b.id] = keys
}

let total = 0
for (const k of Object.keys(perBook)) total += perBook[k].length
console.log(JSON.stringify({ total, perBook }))
