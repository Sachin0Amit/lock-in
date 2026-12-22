import { lessonCg401 } from '../docs/research/cg-ch04-wip/part-cg401'
import { lessonCg402 } from '../docs/research/cg-ch04-wip/part-cg402'
import { lessonCg403 } from '../docs/research/cg-ch04-wip/part-cg403'
import { countLessonWords } from '../src/data/library/types'
const seats = [['cg401', lessonCg401], ['cg402', lessonCg402], ['cg403', lessonCg403]] as const
for (const [tag, l] of seats) {
  const qb = (l as any).blocks.find((b: any) => b.kind === 'quiz')
  const key = qb ? qb.items.map((i: any) => i.answer).join('') : 'none'
  const ex = (l as any).blocks.find((b: any) => b.kind === 'exercises')
  let n = 0, solFigs = 0, ladder: Record<string, number> = {}
  for (const s of ex?.sets ?? []) { ladder[s.level] = s.questions.length; n += s.questions.length; for (const q of s.questions) solFigs += (q.figures ?? []).length }
  const bodyFigs = (l as any).blocks.filter((b: any) => b.kind === 'figure').length
  console.log(`${tag}: words=${countLessonWords(l as any)} key=${key} bodyFigs=${bodyFigs} ex=${JSON.stringify(ladder)} solFigs=${solFigs} id=${(l as any).id}`)
}
