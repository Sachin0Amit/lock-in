import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-tm-ch06.ts — the chapter verifier for theory-of-machines ch.6
 * 'Gear Trains' (the verify-tm-ch05 pattern, ENG RUN 46 build).
 * Checks: the pin engine subprocess (69/69), the seated key contract
 * file, per-seat word floor (>= 6000), quiz key vs the probed contract
 * (seated_keys.json), quiz shape (5x5, explains >= 60), the exercise
 * census 3/3/3/3/2/1 with worked solutions, figure floors (6 body + 2
 * solution), the prereq chain, id uniqueness, the caret law, the raw-$
 * law, the palette census, the pinned witness numbers, and the assembly
 * integration (ch-06.ts chapter6 export + book.ts seating + status
 * complete 2 of 2).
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
  engine = execSync('python3 scripts/pin_check_tm6.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 69/69', /69\/69 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the seated key contract file
const seated = JSON.parse(readFileSync('/home/z/my-project/lock-in/docs/research/tm-ch06-wip/seated_keys.json', 'utf8'))
ok('seated keys file carries tom601..tom602', ['tom601', 'tom602'].every((k) => seated.keys?.[k]?.length === 5), JSON.stringify(seated.keys?.tom602))

// 3. the assembled chapter + the shipped seats
const ch = await import('../src/data/library/books/engineering/theory-of-machines/ch-06.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['6.1', ch.lessonTom601, seated.keys.tom601 as number[],
    ['100/19', '5.263157895', '−100/9', '−11.111111', '−10/9', '−5/14', '5/14', '19/5', '3.8', '84 = 30', '280/19', '14.7368421', '45/7', '6.428571', '10/3', '−95/126']],
  ['6.2', ch.lessonTom602, seated.keys.tom602 as number[],
    ['−456', '+336', '2400 W', '14/19', '73.7', '−600/19', '−31.5789474', '−1680/19', '−88.4210526', '12000/19', '631.578947', '−1000/3', '700/3', '7/9', '77.8', '−442.32']],
] as const

const ids: string[] = []
for (const [n, lesson, key, musts] of seats) {
  const L = lesson
  ids.push(L.id)
  const w = countLessonWords(L)
  ok(`${n} word floor >= 6000`, w >= 6000, `${w}`)
  ok(`${n} id tom- prefixed`, L.id.startsWith('tom-'), L.id)
  const quiz = L.blocks.find((b) => b.kind === 'quiz') as { items: { q: string; options: string[]; answer: number; explain: string }[] }
  ok(`${n} quiz 5 items x 5 options`, quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 5))
  ok(`${n} quiz key = probed contract`, JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify(key), JSON.stringify(key))
  ok(`${n} quiz explains >= 60 chars`, quiz.items.every((i) => i.explain.length >= 60))
  const ex = L.blocks.find((b) => b.kind === 'exercises') as { sets: { level: string; questions: { q: string; solution: unknown; answer?: string; figures?: unknown[] }[] }[] }
  ok(`${n} exercise census 3/3/3/3/2/1`, JSON.stringify(ex.sets.map((s) => s.questions.length)) === JSON.stringify([3, 3, 3, 3, 2, 1]), ex.sets.map((s) => s.questions.length).join('/'))
  ok(`${n} every exercise carries a step-array solution`, ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && (q.solution as unknown[]).length >= 3)))
  let body = 0, sol = 0
  for (const b of L.blocks) if (b.kind === 'figure') body++
  for (const s of ex.sets) for (const q of s.questions) if (q.figures) sol += q.figures.length
  ok(`${n} figure floor 6 body + 2 solution`, body >= 6 && sol >= 2, `${body}+${sol}`)
  ok(`${n} every svg carries an aria-label`, (JSON.stringify(L).match(/<svg /g) || []).length === (JSON.stringify(L).match(/aria-label=/g) || []).length)
  ok(`${n} caret law (no ^ powers)`, !JSON.stringify(L).includes('^'))
  ok(`${n} raw-$ law (no bare $ outside KaTeX blocks)`, !/\$[^$]/.test(JSON.stringify(L.blocks.map((b) => (b as { text?: string; items?: unknown; sets?: unknown }).text ?? '').join(' '))))
  const must = musts as readonly string[]
  const blob = JSON.stringify(L)
  const missing = must.filter((m) => !blob.includes(m))
  ok(`${n} pinned witness numbers present`, missing.length === 0, missing.join(', ') || 'all present')
}

// 4. prereq chain + id uniqueness
ok('6.1 prereq = ch.5 tail', ch.lessonTom601.prerequisites.length === 1 && ch.lessonTom601.prerequisites[0] === 'tom-velocity-ratio-bookkeeping')
ok('6.2 prereq = 6.1', ch.lessonTom602.prerequisites.length === 1 && ch.lessonTom602.prerequisites[0] === 'tom-epicyclic-craft')
ok('seat ids unique', new Set(ids).size === ids.length, ids.join(', '))

// 5. assembly integration
ok('chapter6 export complete 2 of 2', ch.chapter6.status === 'complete' && ch.chapter6.lessons.length === 2)
ok('plannedLessons folded to the two titles', JSON.stringify(ch.chapter6.plannedLessons) === JSON.stringify(['The Epicyclic Craft', 'Torque in Planetary Drives']))
const book = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/theory-of-machines/book.ts', 'utf8')
ok('book.ts seats chapter6', /import \{ chapter6 \} from '\.\/ch-06'/.test(book) && /  chapter6,\n/.test(book))
ok('book.ts census comment refreshed', book.includes("ch.6 'Gear Trains' COMPLETE (2 of 2 — closed ENG RUN 46)"))

console.log(`\n${pass}/${pass + fail} checks, ${fail} FAILURES`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
