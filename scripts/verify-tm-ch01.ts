import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-tm-ch01.ts — the chapter verifier for theory-of-machines ch.1
 * 'Mechanisms and Inversion' (the verify-sm-ch09 pattern, RUN 37 build).
 * Checks: the pin engine subprocess (72/72), per-seat word floors, quiz keys
 * vs the probed contract (seated_keys.json), quiz shape (5x5, explains >= 60),
 * the exercise census 3/3/2/2/1/1 x4 with worked solutions, figure floors
 * (6 body + >= 2 solution per seat), the prereq chain, id uniqueness across
 * the assembled chapter, the caret law (zero ^ outside $..$ in prose fields),
 * the DLD palette census (only the c101..c104 hexes in SVG strings), and the
 * assembly integration (ch-01.ts chapter1 export + book.ts seating + status).
 */
let pass = 0
let fail = 0
const ok = (name: string, cond: boolean, detail = '') => {
  if (cond) { pass++; console.log(`PASS ${name}${detail ? ' — ' + detail : ''}`) }
  else { fail++; console.log(`FAIL ${name}${detail ? ' — ' + detail : ''}`) }
}

// 1. the pin engine subprocess
let engine = 'n/a'
try {
  engine = execSync('python3 scripts/pin_check_tm1.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 72/72', /72\/72 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the assembled chapter + seats
const ch = await import('../src/data/library/books/engineering/theory-of-machines/ch-01.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['1.1', ch.lessonTom101, [1, 3, 4, 1, 0], 2],
  ['1.2', ch.lessonTom102, [4, 3, 2, 3, 1], 2],
  ['1.3', ch.lessonTom103, [2, 4, 2, 1, 3], 2],
  ['1.4', ch.lessonTom104, [2, 3, 0, 4, 3], 5],
] as const

const ids: string[] = []
for (const [n, lesson, key, solFigFloor] of seats) {
  const L = lesson
  ids.push(L.id)
  const w = countLessonWords(L)
  ok(`${n} word floor >= 6000`, w >= 6000, `${w}`)
  ok(`${n} id tom- prefixed`, L.id.startsWith('tom-'), L.id)
  ok(`${n} prerequisites resolve in-chapter or empty`,
    L.prerequisites.length === 0 || seats.some(([, p]) => (p as { id: string }).id === L.prerequisites[0]),
    JSON.stringify(L.prerequisites))
  const quiz = L.blocks.find((b) => b.kind === 'quiz') as { items: { q: string; options: string[]; answer: number; explain: string }[] }
  ok(`${n} quiz 5 items x 5 options`, quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 5))
  ok(`${n} quiz key = probed contract`, JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify(key), JSON.stringify(key))
  ok(`${n} quiz explains >= 60 chars`, quiz.items.every((i) => i.explain.length >= 60))
  const ex = L.blocks.find((b) => b.kind === 'exercises') as { sets: { level: string; questions: { q: string; solution: unknown; answer?: string; figures?: unknown[] }[] }[] }
  ok(`${n} exercise census 3/3/2/2/1/1`, JSON.stringify(ex.sets.map((s) => s.questions.length)) === JSON.stringify([3, 3, 2, 2, 1, 1]))
  ok(`${n} every exercise carries solution + answer`, ex.sets.every((s) => s.questions.every((q) => !!q.solution && !!q.answer)))
  const solFigs = ex.sets.reduce((a, s) => a + s.questions.reduce((b2, q) => b2 + (q.figures?.length ?? 0), 0), 0)
  ok(`${n} solution figures >= ${solFigFloor}`, solFigs >= solFigFloor, `${solFigs}`)
  const bodyFigs = L.blocks.filter((b) => b.kind === 'figure').length
  ok(`${n} body figures >= 6`, bodyFigs >= 6, `${bodyFigs}`)
  ok(`${n} every figure carries aria-label`, (L.blocks.filter((b) => b.kind === 'figure') as { svg: string }[]).every((b) => b.svg.includes('aria-label=')))
  // caret law: no ^ outside $..$ in prose fields
  const prose: string[] = []
  for (const b of L.blocks) {
    if (b.kind === 'para' || b.kind === 'heading') prose.push(b.text)
    if (b.kind === 'callout') prose.push(b.title, b.text)
    if (b.kind === 'figure') prose.push(b.caption)
    if (b.kind === 'example') prose.push(b.title, ...b.steps)
    if (b.kind === 'list') prose.push(...b.items)
    if (b.kind === 'table') prose.push(b.caption ?? '', ...b.head, ...b.rows.flat())
    if (b.kind === 'quiz') for (const i of b.items) prose.push(i.q, ...i.options, i.explain)
    if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) { prose.push(q.q); prose.push(...(Array.isArray(q.solution) ? q.solution : [q.solution])); if (q.answer) prose.push(q.answer) }
  }
  const caretHits = prose.filter((t) => { const stripped = t.replace(/\$[^$]*\$/g, ''); return stripped.includes('^') })
  ok(`${n} caret law 0 outside $..$`, caretHits.length === 0, `${caretHits.length} hits`)
  // palette census: only the family hexes inside svg strings
  const allowed = new Set(['#1e293b', '#64748b', '#059669', '#334155', '#d97706', '#7c3aed', '#dc2626', '#2563eb', '#e2e8f0', '#94a3b8', '#ffffff'])
  const svgs: string[] = []
  for (const b of L.blocks) {
    if (b.kind === 'figure') svgs.push(b.svg)
    if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  const strays = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}/g) ?? []).filter((h) => !allowed.has(h.toLowerCase())))
  ok(`${n} DLD palette 0 strays`, strays.length === 0, `${strays.length}`)
}

// 3. id uniqueness across the chapter
ok('ids unique', new Set(ids).size === 4, ids.join(' '))

// 4. assembly integration
ok('chapter1 export seated', typeof ch.chapter1 === 'object' && ch.chapter1.lessons.length === 4)
ok('chapter1 slug verbatim', ch.chapter1.slug === 'mechanisms-and-inversion')
ok('chapter1 status complete', ch.chapter1.status === 'complete')
ok('chapter1 plannedLessons folded', ch.chapter1.plannedLessons.length === 0)
const bookSrc = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/theory-of-machines/book.ts', 'utf8')
ok('book.ts imports chapter1', bookSrc.includes("import { chapter1 } from './ch-01'"))
ok('book.ts seats chapter1', bookSrc.includes('chapter1,'))
ok('book.ts ch.1 not planned-inline', !bookSrc.includes("slug: 'mechanisms-and-inversion',\n    title: 'Mechanisms and Inversion',\n    summary:\n      'Links, kinematic pairs"))
ok('book.ts status in-progress', /status: 'in-progress',\n  accent:/.test(bookSrc))

console.log(`\nverify-tm-ch01: ${pass} PASS / ${fail} FAIL`)
if (fail > 0) process.exit(1)
