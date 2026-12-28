import { countLessonWords } from '/home/z/my-project/src/data/library/types'
const seats = ['A', 'B', 'C', 'D'] as const
for (const m of seats) {
  const idx = ['A', 'B', 'C', 'D'].indexOf(m) + 1
  const part = await import(`/home/z/my-project/docs/research/cell-ch05-wip/part-cell50${idx}.ts`)
  const key = `lessonCell5${m}`
  const l = part[key]
  if (!l) { console.log(`${m}: MISSING EXPORT ${key}`); continue }
  const words = countLessonWords(l)
  const figs = l.blocks.filter((b: any) => b.kind === 'figure').length
  const quiz = l.blocks.find((b: any) => b.kind === 'quiz') as any
  const ex = l.blocks.find((b: any) => b.kind === 'exercises') as any
  const qs = ex ? ex.sets.flatMap((s: any) => s.questions) : []
  const levels: any = {}
  for (const s of ex?.sets ?? []) levels[s.level] = (levels[s.level] ?? 0) + s.questions.length
  const solFigs = qs.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
  const stepsOK = qs.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2)
  const ansOK = qs.every((q: any) => typeof q.answer === 'string' && q.answer.length > 0)
  const keySeq = quiz?.items?.map((q: any) => q.answer)
  const explainOK = quiz?.items?.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40)
  console.log(`${m}: id=${l.id} words=${words} bodyFigs=${figs} quizKey=${JSON.stringify(keySeq)} explainOK=${explainOK} ex=${qs.length} levels=${['L1','L2','L3','L4','L5','L6'].map(k => levels[k] ?? 0).join('/')} solFigs=${solFigs} stepsOK=${stepsOK} ansOK=${ansOK} prereqs=${JSON.stringify(l.prerequisites)}`)
}
