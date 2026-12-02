/* count-dld-seats.ts — CS rider fire: per-seat word census for DLD ch-01
 * using countLessonWords from the real registry code path.
 * Usage: npx tsx scripts/count-dld-seats.ts */
import { countLessonWords } from '../src/data/library/types'
import * as dldBook from '../src/data/library/books/computer-science/digital-logic-design/book'

type Lesson = { id: string; title?: string; blocks: unknown[]; words?: number }
type Chapter = { lessons: Lesson[]; title?: string }

function collect(mod: Record<string, unknown>): Lesson[] {
  const out: Lesson[] = []
  for (const k of Object.keys(mod)) {
    const v = mod[k]
    if (v && typeof v === 'object' && Array.isArray((v as { chapters?: Chapter[] }).chapters)) {
      for (const ch of (v as { chapters: Chapter[] }).chapters) out.push(...ch.lessons)
    }
  }
  return out
}

const lessons = collect(dldBook as unknown as Record<string, unknown>)
for (const l of lessons) {
  const words = countLessonWords(l as never)
  const exercises = (l.blocks as { kind: string; sets?: { questions: unknown[] }[] }[])
    .filter(b => b.kind === 'exercises').reduce((m, b) => m + (b.sets ?? []).reduce((s, x) => s + x.questions.length, 0), 0)
  console.log(`${l.id}\twords=${words}\texercises=${exercises}\t${l.title ?? ''}`)
}
