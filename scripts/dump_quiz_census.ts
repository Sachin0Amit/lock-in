/* dump_quiz_census.ts — ENG RUN 20 verify-first support: dump the LIVE
 * whole-library quiz-key census (one JSON row per lesson quiz) for the
 * pin engine's key search. The run-23/25 key-census-trap law: new keys are
 * probed against the LIVE census, never a hand-maintained bank.
 * Run: bun scripts/dump_quiz_census.ts > docs/research/sm-ch01-wip/quiz_census.json
 */
import { allBooks } from '../src/data/library/index'

type Row = { book: string; lesson: string; key: number[] }
const rows: Row[] = []
for (const b of allBooks) {
  for (const c of b.chapters) {
    for (const l of c.lessons) {
      for (const blk of l.blocks) {
        if (blk.kind === 'quiz') {
          rows.push({ book: b.id, lesson: l.id, key: blk.items.map((it) => it.answer) })
        }
      }
    }
  }
}
const distinct = new Set(rows.map((r) => JSON.stringify(r.key)))
console.log(JSON.stringify({ dumpedAt: new Date().toISOString(), lessons: rows.length, distinctKeys: distinct.size, rows }))
