import { countLessonWords, type Lesson } from '../../../src/data/library/types'

/* check_anat7_all.ts — the RUN 58 census checker across the four staged
 * part files (the check_cell5_all.ts pattern). Prints one line per seat:
 * words, figures, solution figures, exercises, census. */
const WIP = new URL('./', import.meta.url)

async function count(name: string, path: string): Promise<void> {
  const mod = (await import(path)) as { [k: string]: unknown }
  const key = Object.keys(mod).find((k) => k.startsWith('lessonAnat70'))
  if (!key) {
    console.log(`${name}: NO LESSON EXPORT`)
    process.exitCode = 1
    return
  }
  const l = mod[key] as Lesson
  const quiz = l.blocks.find((b) => b.kind === 'quiz') as { items: { answer: number; options: string[]; explain: string }[] } | undefined
  const ex = l.blocks.find((b) => b.kind === 'exercises') as { sets: { level: string; questions: { solution: unknown; figures?: unknown[] }[] }[] } | undefined
  const bodyFigs = l.blocks.filter((b) => b.kind === 'figure').length
  const solFigs = ex ? ex.sets.flatMap((s) => s.questions).filter((q) => Array.isArray(q.figures) && q.figures.length > 0).length : 0
  const lv: Record<string, number> = {}
  if (ex) for (const s of ex.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
  const nEx = ex ? ex.sets.flatMap((s) => s.questions).length : 0
  const keyStr = quiz ? JSON.stringify(quiz.items.map((it) => it.answer)) : 'NO-QUIZ'
  console.log(
    `${name}: words=${countLessonWords(l)} bodyFigs=${bodyFigs} solFigs=${solFigs} exercises=${nEx} census=${JSON.stringify(lv)} key=${keyStr}`,
  )
}

const seats = [
  ['A', 'part-anat701.ts'],
  ['B', 'part-anat702.ts'],
  ['C', 'part-anat703.ts'],
  ['D', 'part-anat704.ts'],
]
for (const [name, file] of seats) {
  await count(name, new URL(file, WIP).pathname)
}
