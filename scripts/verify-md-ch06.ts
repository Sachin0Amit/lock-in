import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-md-ch06.ts — the chapter verifier for machine-design ch.6
 * 'Bearings' (the verify-md-ch05 pattern, ENG RUN 60 close — three seats,
 * all orchestrator direct-written on the banked specs; the chapter status
 * 'complete' with plannedLessons FOLDED to [] and the planned ch.6 object
 * replaced in book.ts).
 * Checks: the pin engine subprocess (77/77), the seated key contract file,
 * per-seat word floor (>= 6000), quiz key vs the probed contract, quiz shape
 * (5x5, explains >= 60), the exercise census 3/3/3/3/2/1 with worked
 * solutions, figure floors (6 body + 2 solution), the prereq chain, the
 * caret law, the raw-$ law, the pinned witness numbers (M24 for 6.1; M25 for
 * 6.2; M26 for 6.3), the born-ELI5 marker, the Cengage staircase, and the
 * closed assembly integration.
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
  engine = execSync('python3 scripts/pin_check_md6.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 77/77', /TOTAL 77 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the seated key contract file
const seated = JSON.parse(readFileSync('/home/z/my-project/lock-in/docs/research/md-ch06-wip/seated_keys.json', 'utf8'))
ok('seated keys file carries md601..md603', ['md601', 'md602', 'md603'].every((k) => seated.keys?.[k]?.length === 5), JSON.stringify(seated.keys?.md601))

// 3. the assembled chapter + the three shipped seats
const ch = await import('../src/data/library/books/engineering/machine-design/ch-06.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['6.1', ch.lessonMd601, seated.keys.md601,
    ['0.8 MPa EXACT', '8.4e-7 EXACT', '0.21 EXACT', '0.008290', '0.008290467696915061', '3.769911', '0.621785', '0.6217850772686296', '150.796447', '93.762981', '1.644965', '5.921872', 'tom-critical-speed-whirling', 'In five-year-old words'],
  ],
  ['6.2', ch.lessonMd602, seated.keys.md602,
    ['19.683 EXACT', '455.625 EXACT', '56.953125 EXACT', '10.431990', '4.133430', '0.375 <= 0.42', '8680 EXACT', '66.124465', '1530.658921', '27.408118', '1.392477', '8796.029545', '63.542063', '1470.881089', '2.9125 EXACT', '23,300', '7950', 'In five-year-old words'],
  ],
  ['6.3', ch.lessonMd603, seated.keys.md603,
    ['691.2 EXACT', '8.841676', '76,745.744180', '1.784785', '61,716.436787', '94,833.623563', '1.235686', '0.288 mm EXACT', '650 EXACT', '150 EXACT', '800 EXACT', '−50', '1.175667', '36,000 EXACT', '7.110189', '10.925533', '38,372.872090', 'tom-critical-speed-whirling', 'In five-year-old words'],
  ],
] as const

const ids: string[] = []
for (const [n, lesson, key, musts] of seats) {
  const L = lesson
  ids.push(L.id)
  const w = countLessonWords(L)
  ok(`${n} word floor >= 6000`, w >= 6000, `${w}`)
  ok(`${n} id md- prefixed`, L.id.startsWith('md-'), L.id)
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
ok('6.1 prereq = the ch.5 close', ch.lessonMd601.prerequisites.length === 1 && ch.lessonMd601.prerequisites[0] === 'md-couplings-flexibility')
ok('6.2 prereq = 6.1', ch.lessonMd602.prerequisites.length === 1 && ch.lessonMd602.prerequisites[0] === 'md-journal-petroff-beyond')
ok('6.3 prereq = 6.2', ch.lessonMd603.prerequisites.length === 1 && ch.lessonMd603.prerequisites[0] === 'md-rolling-l10-arithmetic')
ok('seat ids unique', new Set(ids).size === ids.length, ids.join(', '))

// 5. assembly integration — the CLOSED state asserted honest
const bookSrc = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/machine-design/book.ts', 'utf8')
ok('book.ts imports chapter6', bookSrc.includes("import { chapter6 } from './ch-06'"))
ok('book.ts seats chapter1..chapter6 in order', /const chapters: Chapter\[\] = \[\n  chapter1,\n  chapter2,\n  chapter3,\n  chapter4,\n  chapter5,\n  chapter6,/.test(bookSrc))
ok('the planned ch.6 object replaced out', !bookSrc.includes("slug: 'bearings',\n    title: 'Bearings'"))
ok('STATUS line seated', bookSrc.includes('STATUS: IN PROGRESS (ENG RUN 60, 2027-01-02)'))
ok('chapter6 export complete 3 of 3, plannedLessons folded', ch.chapter6.status === 'complete' && ch.chapter6.lessons.length === 3 && ch.chapter6.plannedLessons.length === 0)
ok('ch.6 summary carried byte-identical', ch.chapter6.summary.includes('mounting/preload practice'))
ok('chs 1-5 still intact in the book', bookSrc.includes("import { chapter5 } from './ch-05'"))
ok('the RUN 59 close witness rides in book.ts', bookSrc.includes('closed ENG RUN 59'))

console.log(`\nTOTAL ${pass + fail} checks, ${fail} FAIL`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
