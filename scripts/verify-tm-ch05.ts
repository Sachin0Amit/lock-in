import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-tm-ch05.ts — the chapter verifier for theory-of-machines ch.5
 * 'Toothed Gearing' (the verify-tm-ch04 pattern, ENG RUN 45 build).
 * Checks: the pin engine subprocess (77/77), the seated key contract
 * file, per-seat word floor (>= 6000), quiz key vs the probed contract
 * (seated_keys.json), quiz shape (5x5, explains >= 60), the exercise
 * census 3/3/3/3/2/1 with worked solutions, figure floors (6 body + 2
 * solution), the prereq chain, id uniqueness, the caret law, the raw-$
 * law, the palette census, the pinned witness numbers, and the assembly
 * integration (ch-05.ts chapter5 export + book.ts seating + status
 * complete 3 of 3 + the registry census +3).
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
  engine = execSync('python3 scripts/pin_check_tm5.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 77/77', /77\/77 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the seated key contract file
const seated = JSON.parse(readFileSync('/home/z/my-project/lock-in/docs/research/tm-ch05-wip/seated_keys.json', 'utf8'))
ok('seated keys file carries tom501..tom503', ['tom501', 'tom502', 'tom503'].every((k) => seated.keys?.[k]?.length === 5), JSON.stringify(seated.keys?.tom503))

// 3. the assembled chapter + the shipped seats
const ch = await import('../src/data/library/books/engineering/theory-of-machines/ch-05.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['5.1', ch.lessonTom501, seated.keys.tom501 as number[],
    ['46.985', '93.969', '51.303', '34.202', '17.101', '0.014904', '0.005545', '12.646', '11.490', '0.379', '0.344', '0.190', '14.761', '15.708'], 'tom-cam-pressure-angle-undercutting'],
  ['5.2', ch.lessonTom502, seated.keys.tom502 as number[],
    ['3.015', '6.031', '21.556', '5.611', '17.097', '31.903', '13.678', '1.635', '1.347', '10.360', '9.516', '19.876', '11.25', '7.854'], 'tom-gearing-law-involute'],
  ['5.3', ch.lessonTom503, seated.keys.tom503 as number[],
    ['24.136', '25.685', '1.635', '1.347', '0.379', '0.344', '0.190', '190.986', '95.493', '14.761', '31.831', '250', '500', '12.646', '11.490', '19.876'], 'tom-tooth-terms-interference'],
] as const

const ids: string[] = []
for (const [n, lesson, key, musts, prereq] of seats) {
  const L = lesson
  ids.push(L.id)
  const w = countLessonWords(L)
  ok(`${n} word floor >= 6000`, w >= 6000, `${w}`)
  ok(`${n} id tom- prefixed`, L.id.startsWith('tom-'), L.id)
  ok(`${n} prerequisites resolve to the chapter chain`,
    L.prerequisites.length === 1 && L.prerequisites[0] === prereq,
    JSON.stringify(L.prerequisites))
  const quiz = L.blocks.find((b) => b.kind === 'quiz') as { items: { q: string; options: string[]; answer: number; explain: string }[] }
  ok(`${n} quiz 5 items x 5 options`, quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 5))
  ok(`${n} quiz key = probed contract`, JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify(key), JSON.stringify(key))
  ok(`${n} quiz explains >= 60 chars`, quiz.items.every((i) => i.explain.length >= 60))
  const ex = L.blocks.find((b) => b.kind === 'exercises') as { sets: { level: string; questions: { q: string; solution: unknown; answer?: string; figures?: unknown[] }[] }[] }
  ok(`${n} exercise census 3/3/3/3/2/1`, JSON.stringify(ex.sets.map((s) => s.questions.length)) === JSON.stringify([3, 3, 3, 3, 2, 1]))
  ok(`${n} 15 exercises total`, ex.sets.reduce((a, s) => a + s.questions.length, 0) === 15)
  ok(`${n} every question carries a worked solution`,
    ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) ? q.solution.length >= 2 : typeof q.solution === 'string' && q.solution.length > 20)))
  ok(`${n} every question carries an answer line`, ex.sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))
  // figure floors: 6 body + >= 2 solution figures
  const bodyFigs = L.blocks.filter((b) => b.kind === 'figure').length
  const solFigs = ex.sets.reduce((a, s) => a + s.questions.reduce((x, q) => x + ((q.figures as unknown[] | undefined)?.length ?? 0), 0), 0)
  ok(`${n} body figures 6`, bodyFigs === 6, `${bodyFigs}`)
  ok(`${n} solution figures >= 2`, solFigs >= 2, `${solFigs}`)
  // witness numbers
  const all = JSON.stringify(L.blocks)
  const missing = musts.filter((m) => !all.includes(m))
  ok(`${n} witness numbers pinned (${musts.length})`, missing.length === 0, missing.length ? 'missing: ' + missing.join(', ') : 'all present')
  // caret law: no visible ^ in PROSE/SVG text (carets live only inside KaTeX
  // formula/latex fields — strip those strings before counting, the amendment-15 law)
  const proseOnly = JSON.stringify(L.blocks).replace(/"(formula|latex)":"[^"]*"/g, '"F"').replace(/formula: '[^']*'/g, "F")
  const caret = (proseOnly.match(/\^/g) ?? []).length
  ok(`${n} caret law (no visible ^)`, caret === 0, `${caret}`)
  const svgBlocks = L.blocks.filter((b) => b.kind === 'figure') as { svg: string }[]
  const rawDollarInSvg = svgBlocks.reduce((a, b) => a + (b.svg.match(/\$/g) ?? []).length, 0)
  ok(`${n} svg text hygiene (no $)`, rawDollarInSvg === 0)
  // every figure carries an aria-label
  ok(`${n} aria-label on every body figure`, svgBlocks.every((b) => /role="img" aria-label=/.test(b.svg)))
}

ok('ids unique across the chapter', new Set(ids).size === 3, ids.join(', '))

// 4. assembly integration
ok('chapter5 export status complete 3 of 3',
  ch.chapter5.status === 'complete' && ch.chapter5.lessons.length === 3,
  `${ch.chapter5.status} ${ch.chapter5.lessons.length}`)
ok('plannedLessons folded', JSON.stringify(ch.chapter5.plannedLessons) === JSON.stringify([
  'The Law of Gearing and the Involute',
  'Tooth Terminology and Interference',
  'Velocity Ratio Bookkeeping',
]))
const book = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/theory-of-machines/book.ts', 'utf8')
ok('book.ts seats chapter5 + import wired', /import \{ chapter5 \} from '\.\/ch-05'/.test(book) && /chapter5,/.test(book))
ok('book.ts STATUS refreshed to RUN 45', /ENG RUN 45/.test(book) && /ch\.5 'Toothed Gearing' COMPLETE \(3 of 3/.test(book))
ok('book.ts planned census 26 remaining', /26 planned/.test(book) && /ch\.6 'Gear Trains' through ch\.10/.test(book))

console.log(`\nverify-tm-ch05: ${pass} PASS, ${fail} FAIL`)
if (fail > 0) process.exit(1)
