// seat self-check for the ch.3 wip part-eng304 (run: bun scripts/check-eng304-seat.ts)
import { countLessonWords } from '../src/data/library/types'

const mod = (await import('../docs/research/english-ch03-wip/part-eng304.ts')) as unknown as { [k: string]: any }
const lesson = mod.lessonEng304
if (!lesson) { console.log('NO LESSON EXPORT lessonEng304'); process.exit(1) }
const wc = countLessonWords(lesson)
const quiz = lesson.blocks.find((b: { kind: string }) => b.kind === 'quiz') as { items: { options: string[]; answer: number; explain: string }[] } | undefined
const sets = lesson.blocks.filter((b: { kind: string }) => b.kind === 'exercises').flatMap((b: { sets: { level: string }[] }) => b.sets)
const figs = lesson.blocks.filter((b: { kind: string }) => b.kind === 'figure').length
const imgs = lesson.blocks.filter((b: { kind: string }) => b.kind === 'image').length
const solfigs = sets.flatMap((s: { questions: { figures?: unknown[] }[] }) => s.questions).reduce((n: number, q: { figures?: unknown[] }) => n + (q.figures?.length ?? 0), 0)
const qs = sets.flatMap((s: { questions: unknown[] }) => s.questions)
console.log('id', lesson.id, '| number', lesson.number, '| words', wc, '| blocks', lesson.blocks.length)
console.log('quiz', quiz?.items.length, JSON.stringify(quiz?.items.map((i) => i.answer)), '| levels', sets.map((s) => s.level).join(','), '| qcount', qs.length)
console.log('figs', figs, '| img', imgs, '| solfigs', solfigs, '| paras', lesson.blocks.filter((b: { kind: string }) => b.kind === 'para').length, '| terms', (lesson.blocks.find((b: { kind: string }) => b.kind === 'terms') as { items: unknown[] } | undefined)?.items.length)
const src = await import('node:fs').then((fs) => fs.readFileSync('docs/research/english-ch03-wip/part-eng304.ts', 'utf8'))
const svgs = src.match(/eng3Svg\(/g)?.length ?? 0
console.log('svg consts in file', svgs, '| no-dollar-in-svg:', !/svg[^]*?\$/.test(src.match(/const svgFourCells[\s\S]*?\]\)/g)?.join('') ?? 'x'))
console.log('dollar anywhere in file:', src.includes('$') && !/\$\{/.test(src.replace(/\$\{[^}]*\}/g, '')) ? 'YES-BAD' : 'no (only interpolations)')
const key = JSON.stringify(quiz?.items.map((i) => i.answer))
console.log('KEY MATCH [0,2,3,1,0]:', key === JSON.stringify([0, 2, 3, 1, 0]) ? 'YES' : `NO ${key}`)
const bad = quiz?.items.filter((i) => i.options.length !== 4 || i.explain.length <= 60)
if (bad?.length) console.log('QUIZ DEFECTS', bad.length)
const noAns = qs.filter((q: { answer?: string; solution?: string[] }) => !q.answer || q.answer.length < 2 || !q.solution || q.solution.length < 3)
console.log('exercise answer/solution defects:', noAns.length)
const hexes = Array.from(new Set((src.match(/'#[0-9a-fA-F]{6}'/g) ?? []).map((h: string) => h.slice(1, -1))))
console.log('palette hexes in file:', hexes.length, hexes.every((h) => ['#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'].includes(h)) ? 'ALL-IN-c31' : 'OUTLIER!')
