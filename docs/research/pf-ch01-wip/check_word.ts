import { countLessonWords } from '../../../src/data/library/types'
const files = process.argv.slice(2)
let fail = 0
for (const f of files) {
  const mod = await import('./' + f.replace(/\.ts$/, ''))
  const lesson = (mod as Record<string, { id: string; title: string }>)[Object.keys(mod).find(k => k.startsWith('lessonPf'))!]
  if (!lesson) { console.log(f, 'NO EXPORT'); fail++; continue }
  const wc = countLessonWords(lesson as never)
  console.log(f, '|', lesson.id, '|', lesson.number, '|', wc, 'words')
}
if (fail) process.exit(1)
