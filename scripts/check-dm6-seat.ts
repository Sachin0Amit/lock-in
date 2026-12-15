// seat self-check for the ch.6 wip parts (run: bun scripts/check-dm6-seat.ts part-dm601)
// The dm-run-6 lean per-seat census: identity, REAL words, quiz key, exercise
// ladder, figure floors, solution figures, palette purity, caret law.
import { countLessonWords } from '../src/data/library/types'
import * as fs from 'fs'

const arg = process.argv[2] ?? 'part-dm601'
const path = `docs/research/dm-ch06-wip/${arg}.ts`
const mod = (await import(`../docs/research/dm-ch06-wip/${arg}.ts`)) as unknown as { [k: string]: any }
const lesson = Object.values(mod).find((v: any) => v && typeof v === 'object' && 'blocks' in v && 'id' in v) as any
if (!lesson) { console.log('NO LESSON EXPORT in ' + path); process.exit(1) }
const wc = countLessonWords(lesson)
const quiz = lesson.blocks.find((b: { kind: string }) => b.kind === 'quiz') as { items: { options: string[]; answer: number; explain: string }[] } | undefined
const sets = lesson.blocks.filter((b: { kind: string }) => b.kind === 'exercises').flatMap((b: { sets: { level: string; questions: any[] }[] }) => b.sets)
const figs = lesson.blocks.filter((b: { kind: string }) => b.kind === 'figure').length
const solfigs = sets.flatMap((s: { questions: { figures?: unknown[] }[] }) => s.questions).reduce((n: number, q: { figures?: unknown[] }) => n + (q.figures?.length ?? 0), 0)
const qs = sets.flatMap((s: { questions: unknown[] }) => s.questions)
const terms = (lesson.blocks.find((b: { kind: string }) => b.kind === 'terms') as { items: unknown[] } | undefined)?.items.length
console.log('id', lesson.id, '| number', lesson.number, '| words', wc, '| blocks', lesson.blocks.length)
console.log('quiz', quiz?.items.length, JSON.stringify(quiz?.items.map((i) => i.answer)), '| levels', sets.map((s) => s.level).join(','), '| qcount', qs.length)
console.log('figs', figs, '| solfigs', solfigs, '| paras', lesson.blocks.filter((b: { kind: string }) => b.kind === 'para').length, '| terms', terms)
const src = fs.readFileSync(path, 'utf8')
// caret law: no ^ in plain text (SVG text or prose outside $..$)
const caretHits = (src.match(/\^/g) ?? []).length
console.log('caret hits in file:', caretHits)
// placeholder law
const placeholder = src.match(/TODO|PLACEHOLDER|XXX|待补充/g)
console.log('placeholders:', placeholder ? placeholder.length : 0)
const key = JSON.stringify(quiz?.items.map((i) => i.answer))
const expected: Record<string, number[]> = {
  'part-dm601': [0, 0, 4, 1, 2],
  'part-dm602': [0, 0, 4, 2, 1],
  'part-dm603': [0, 0, 4, 2, 3],
  'part-dm604': [0, 0, 4, 3, 1],
  'part-dm605': [0, 0, 4, 3, 2],
  'part-dm606': [0, 1, 0, 2, 3],
}
console.log('KEY MATCH', JSON.stringify(expected[arg]), ':', key === JSON.stringify(expected[arg]) ? 'YES' : `NO ${key}`)
const quizDefects = quiz?.items.filter((i) => i.options.length !== 5 || i.explain.length <= 60).length ?? 0
console.log('quiz option/explain defects:', quizDefects)
const noAns = qs.filter((q: any) => !q.answer || q.answer.length < 2 || !Array.isArray(q.solution) || q.solution.length < 3).length
console.log('exercise answer/steps defects:', noAns)
const hexes = Array.from(new Set((src.match(/'#[0-9a-fA-F]{6}'/g) ?? []).map((h: string) => h.slice(1, -1))))
const PALETTE = ['#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5']
console.log('palette hexes:', hexes.length, hexes.every((h) => PALETTE.includes(h)) ? 'ALL-IN-PALETTE' : 'OUTLIER: ' + hexes.filter((h) => !PALETTE.includes(h)).join(','))
