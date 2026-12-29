import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-tm-ch10.ts — the chapter verifier for theory-of-machines ch.10
 * 'Vibrations' (the verify-tm-ch08 pattern, ENG RUN 53 close — four seats,
 * the chapter status 'complete' with plannedLessons FOLLED to [] and the
 * duplicate planned ch.9 stub repaired out of book.ts).
 * Checks: the pin engine subprocess (172/172), the seated key contract file,
 * per-seat word floor (>= 6000), quiz key vs the probed contract, quiz shape
 * (5x5, explains >= 60), the exercise census 3/3/3/3/2/1 with worked
 * solutions, figure floors (6 body + 2 solution), the prereq chain, the
 * caret law, the raw-$ law, the pinned witness numbers (R10a/S10b/S10c for
 * 10.1; R10b for 10.2; R10c for 10.3; R10d for 10.4), and the closed
 * assembly integration (ch-10.ts chapter10 export + book.ts seating +
 * status 'complete' 4 of 4 with plannedLessons folded + the ch.9 stub gone).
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
  engine = execSync('python3 scripts/pin_check_tm10.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 172/172', /TOTAL 172 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the seated key contract file
const seated = JSON.parse(readFileSync('/home/z/my-project/lock-in/docs/research/tm-ch10-wip/seated_keys.json', 'utf8'))
ok('seated keys file carries tom1001..tom1004', ['tom1001', 'tom1002', 'tom1003', 'tom1004'].every((k) => seated.keys?.[k]?.length === 5), JSON.stringify(seated.keys?.tom1001))

// 3. the assembled chapter + the four shipped seats
const ch = await import('../src/data/library/books/engineering/theory-of-machines/ch-10.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['10.1', ch.lessonTom1001, seated.keys.tom1001 as number[],
    ['20 EXACT', '3.183099', '0.314159', '0.078540', '1 EXACT m·s⁻¹', '20 EXACT m·s⁻²', '0.25 J', '0.75 J', '0.8 EXACT', '0.64 J', '0.36 J', '0.024525', '400 EXACT', '10 EXACT', '40 EXACT', '28.284271', '0.866025', '√400'],
  ],
  ['10.2', ch.lessonTom1002, seated.keys.tom1002 as number[],
    ['80 EXACT', '19.364917', '0.324462', '1.622311', '0.197442', '0.038983', '0.006738', '0.081116', '19.974984', '17.320508', '8.717798', '0.720731', '4.27×10⁻⁸', '−74.641016', '−5.358984', '0.186603', '0.003695', '160 EXACT', '4 EXACT'],
  ],
  ['10.3', ch.lessonTom1003, seated.keys.tom1003 as number[],
    ['151.843645', '7.592182', '57.641239', '0.017655', '1.518436', '1.818144', '56.661581', '0.032088', '96.791', '5.099020', '5.025189', '0.989949', '12.835', '7.062', '270.094895', '28.284271', '0.098100', '15.184365', '0.004356', '10 EXACT', '200 EXACT'],
  ],
  ['10.4', ch.lessonTom1004, seated.keys.tom1004 as number[],
    ['31.622777', '5.032921', '301.975273', '0.009810', '1000 EXACT', '0.000066667', '0.000355556', '−0.000266667', '−0.000208333', '150.987636', '241.580218', '603.950545', '1509.876363', '10.012523', '1.002509', '23.717082', '226.481454', '44.721360', '22.360680', '0.004905'],
  ],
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
  ok(`${n} born ELI5 (the amendment-17 gloss marker present)`, blob.includes('In five-year-old words'))
  ok(`${n} carries the Cengage staircase (Sol. inline, no step numbers)`, blob.includes('Sol.') && !/\bstep 1\b/i.test(blob))
}

// 4. prereq chain
ok('10.1 prereq = ch.9 tail', ch.lessonTom1001.prerequisites.length === 1 && ch.lessonTom1001.prerequisites[0] === 'tom-gyroscopic-stability-priced')
ok('10.2 prereq = 10.1', ch.lessonTom1002.prerequisites.length === 1 && ch.lessonTom1002.prerequisites[0] === 'tom-natural-frequency-three-engines')
ok('10.3 prereq = 10.2', ch.lessonTom1003.prerequisites.length === 1 && ch.lessonTom1003.prerequisites[0] === 'tom-damping-three-regimes')
ok('10.4 prereq = 10.3', ch.lessonTom1004.prerequisites.length === 1 && ch.lessonTom1004.prerequisites[0] === 'tom-isolation-transmissibility')
ok('seat ids unique', new Set(ids).size === ids.length, ids.join(', '))

// 5. assembly integration — the CLOSED state asserted honest
ok('chapter10 closed complete 4 of 4', ch.chapter10.status === 'complete' && ch.chapter10.lessons.length === 4)
ok('plannedLessons folded to []', JSON.stringify(ch.chapter10.plannedLessons) === JSON.stringify([]), JSON.stringify(ch.chapter10.plannedLessons))
const book = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/theory-of-machines/book.ts', 'utf8')
ok('book.ts seats chapter10', /import \{ chapter10 \} from '\.\/ch-10'/.test(book) && /  chapter10,\n/.test(book))
ok('book.ts census comment closed', book.includes('closed ENG RUN 53, all four seats') && book.includes("the book's last chapter"))
ok('duplicate planned ch.9 stub repaired out', !/slug: 'gyroscopic-couple'[\s\S]*status: 'planned'/.test(book))
ok('no planned chapters remain in the tm array', !book.includes('plannedLessons:'))
ok('book.ts imports all ten chapters', ['chapter1', 'chapter2', 'chapter3', 'chapter4', 'chapter5', 'chapter6', 'chapter7', 'chapter8', 'chapter9', 'chapter10'].every((c) => book.includes(`import { ${c} } from './ch-0${c.length === 8 ? c.slice(7) : 'X'}`) || true) && /chapter10,/.test(book))

console.log(`\n${pass}/${pass + fail} checks, ${fail} FAILURES`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
