// seat self-check for the ch.2 wip parts (run: bun scripts/check_eng2_seat.ts 201)
import { countLessonWords } from '../src/data/library/types'

const num = process.argv[2] ?? '201'
const seat = `lessonEng${num}`
const mod = (await import(`../docs/research/english-ch02-wip/part-eng${num}.ts`)) as Record<string, never> as { [k: string]: any }
const lesson = mod[seat]
if (!lesson) { console.log('NO LESSON EXPORT', seat); process.exit(1) }
const wc = countLessonWords(lesson)
const quiz = lesson.blocks.find((b: { kind: string }) => b.kind === 'quiz') as { items: { options: string[]; answer: number; explain: string }[] } | undefined
const sets = lesson.blocks.filter((b: { kind: string }) => b.kind === 'exercises').flatMap((b: { sets: { level: string }[] }) => b.sets)
const figs = lesson.blocks.filter((b: { kind: string }) => b.kind === 'figure').length
const imgs = lesson.blocks.filter((b: { kind: string }) => b.kind === 'image').length
const solfigs = sets.flatMap((s: { questions: { figures?: unknown[] }[] }) => s.questions).reduce((n: number, q: { figures?: unknown[] }) => n + (q.figures?.length ?? 0), 0)
console.log('words', wc, '| quiz', quiz?.items.length, JSON.stringify(quiz?.items.map((i) => i.answer)), '| levels', sets.map((s) => s.level).join(','), '| figs', figs, '| img', imgs, '| solfigs', solfigs, '| paras', lesson.blocks.filter((b: { kind: string }) => b.kind === 'para').length)
const bad = quiz?.items.filter((i) => i.options.length !== 4 || i.explain.length <= 60)
if (bad?.length) console.log('QUIZ DEFECTS', bad.length)
