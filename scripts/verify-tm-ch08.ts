import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-tm-ch08.ts — the chapter verifier for theory-of-machines ch.8
 * 'Balancing of Rotating and Reciprocating Masses' (the verify-tm-ch07 pattern,
 * ENG RUN 50 build, the STAGED state 1 of 3 — seat 8.1 shipped BORN ELI5,
 * seats 8.2 + 8.3 banked for RUN 51 on their specs; this verifier GROWS to
 * three seats at the RUN 51 close, and the staged chapter status stays
 * 'planned' with plannedLessons UNFOLDED until then).
 * Checks: the pin engine subprocess (156/156), the seated key contract file,
 * seat 8.1 word floor (>= 6000), quiz key vs the probed contract, quiz shape
 * (5x5, explains >= 60), the exercise census 3/3/3/3/2/1 with worked
 * solutions, figure floors (6 body + 2 solution), the prereq chain, the
 * caret law, the raw-$ law, the pinned witness numbers (R1 + R2 + C1b
 * registers incl. the wide-plane variants), and the staged assembly
 * integration (ch-08.ts chapter8 export + book.ts seating + status 'planned'
 * 1 of 3 with plannedLessons carrying the two banked seats).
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
  engine = execSync('python3 scripts/pin_check_tm8.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 156/156', /TOTAL 156 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the seated key contract file
const seated = JSON.parse(readFileSync('/home/z/my-project/lock-in/docs/research/tm-ch08-wip/seated_keys.json', 'utf8'))
ok('seated keys file carries tom801..tom803', ['tom801', 'tom802', 'tom803'].every((k) => seated.keys?.[k]?.length === 5), JSON.stringify(seated.keys?.tom801))

// 3. the assembled chapter + the shipped seat (staged: 8.1 only)
const ch = await import('../src/data/library/books/engineering/theory-of-machines/ch-08.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['8.1', ch.lessonTom801, seated.keys.tom801 as number[],
    ['62.831853', '3947.841760', '1.4', '0.8', '53.130102', '0.807217', '131.987212', '0.538145', '311.987212', '1.04', '202.619865', '3947.841760', '4105.755431', '2124.511154', '5526.978464', '3158.273408', '5.2 kg', '2.690725', '0.448454', '1.013794', '207.431704', '0.336341', '0.991527', '7895.683521', '2368.705056', '1184.352528', '(0.36, −0.4)', '(−0.96, −0.4)'],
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
ok('8.1 prereq = ch.7 tail', ch.lessonTom801.prerequisites.length === 1 && ch.lessonTom801.prerequisites[0] === 'tom-sensitiveness-stability-hunting')
ok('seat ids unique', new Set(ids).size === ids.length, ids.join(', '))

// 5. assembly integration — the STAGED state asserted honest
ok('chapter8 staged planned 1 of 3', ch.chapter8.status === 'planned' && ch.chapter8.lessons.length === 1)
ok('plannedLessons carry the two banked seats', JSON.stringify(ch.chapter8.plannedLessons) === JSON.stringify(['Reciprocating Engines: Primary and Secondary', 'Partial Balancing and the Honest Residue']), JSON.stringify(ch.chapter8.plannedLessons))
const book = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/theory-of-machines/book.ts', 'utf8')
ok('book.ts seats chapter8', /import \{ chapter8 \} from '\.\/ch-08'/.test(book) && /  chapter8,\n/.test(book))
ok('book.ts census comment staged', book.includes('ch.8') && book.includes('OPEN') && book.includes('staged ENG RUN 50: 8.1 shipped BORN ELI5'))

console.log(`\n${pass}/${pass + fail} checks, ${fail} FAILURES`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
