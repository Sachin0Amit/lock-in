import { countLessonWords } from '../src/data/library/types'
import type { Lesson } from '../src/data/library/types'

export {}

const main = async (): Promise<void> => {
  for (const n of [121, 122, 123]) {
    try {
      const mod = (await import(`.././docs/research/geo-ch12-wip/part-geo${n}.ts`)) as Record<string, Lesson>
      const lesson = mod[`lessonGeo${n}`]
      const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number; options: string[] }> } | undefined
      const keys = quiz ? quiz.items.map((i) => i.answer).join('') : 'none'
      const ex = lesson.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ questions: unknown[] }> } | undefined
      const exCount = ex ? ex.sets.reduce((m, s) => m + s.questions.length, 0) : 0
      // figure census: body figures + example figures + solution figures
      let body = 0
      let sol = 0
      for (const b of lesson.blocks) {
        if (b.kind === 'figure') body++
        if (b.kind === 'example') for (const _f of (b as { figures?: unknown[] }).figures ?? []) body++
        if (b.kind === 'exercises') {
          for (const set of (b as { sets: Array<{ questions: Array<{ figures?: unknown[] }> }> }).sets)
            for (const q of set.questions) for (const _f of q.figures ?? []) sol++
        }
      }
      console.log(`${n}: id=${lesson.id}`)
      console.log(`   words=${countLessonWords(lesson)} quiz=${keys} ex=${exCount} bodyFigs=${body} solFigs=${sol} blocks=${lesson.blocks.length}`)
    } catch (e) {
      console.log(`${n}: IMPORT FAILED — ${String(e).slice(0, 200)}`)
    }
  }
}

void main()
