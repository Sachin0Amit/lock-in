/**
 * svg-audit/dump-registry.ts — enumerate every written lesson in the
 * registry with its book/discipline for the SVG deep-audit pipeline.
 * Output: scripts/svg-audit/state/registry.json
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { allBooks } from '../../src/data/library/index'
import type { Lesson } from '../../src/data/library/types'

const out: Array<{
  lessonId: string
  lessonTitle: string
  bookId: string
  bookTitle: string
  discipline: string
  figureBlocks: number
}> = []

for (const b of allBooks) {
  for (const ch of b.chapters) {
    for (const l of (ch.lessons ?? []) as Lesson[]) {
      if (!l || !l.id) continue
      const figs = (l.blocks ?? []).filter((x: any) => x && x.kind === 'figure').length
      out.push({
        lessonId: l.id,
        lessonTitle: l.title ?? '',
        bookId: b.id,
        bookTitle: b.title ?? '',
        discipline: String(b.discipline ?? ''),
        figureBlocks: figs,
      })
    }
  }
}

mkdirSync('scripts/svg-audit/state', { recursive: true })
writeFileSync('scripts/svg-audit/state/registry.json', JSON.stringify(out, null, 1))
console.log(`registry dump: ${out.length} lessons across ${new Set(out.map(r => r.bookId)).size} books`)
console.log(`figure-bearing lessons: ${out.filter(r => r.figureBlocks > 0).length}`)
