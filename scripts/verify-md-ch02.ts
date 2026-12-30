import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-md-ch02.ts — the chapter verifier for machine-design ch.2
 * 'Static Loading and the Failure Theories' (the verify-md-ch01 pattern,
 * ENG RUN 55 close — three seats, all orchestrator direct-written on the
 * banked specs; the chapter status 'complete' with plannedLessons FOLLED to
 * [] and the planned ch.2 object replaced in book.ts).
 * Checks: the pin engine subprocess (74/74), the seated key contract file,
 * per-seat word floor (>= 6000), quiz key vs the probed contract, quiz shape
 * (5x5, explains >= 60), the exercise census 3/3/3/3/2/1 with worked
 * solutions, figure floors (6 body + 2 solution), the prereq chain, the
 * caret law, the raw-$ law, the pinned witness numbers (M10 for 2.1; M11/
 * M11f for 2.2; M12 for 2.3), and the closed assembly integration.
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
  engine = execSync('python3 scripts/pin_check_md2.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 74/74', /TOTAL 74 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the seated key contract file
const seated = JSON.parse(readFileSync('/home/z/my-project/lock-in/docs/research/md-ch02-wip/seated_keys.json', 'utf8'))
ok('seated keys file carries md201..md203', ['md201', 'md202', 'md203'].every((k) => seated.keys?.[k]?.length === 5), JSON.stringify(seated.keys?.md201))

// 3. the assembled chapter + the three shipped seats
const ch = await import('../src/data/library/books/engineering/machine-design/ch-02.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['2.1', ch.lessonMd201, seated.keys.md201 as number[],
    ['S_yt = 250 MPa', 'elongation 22%', 'S_ut = 200 MPa', 'elongation 0.6%', '36.666667', '5% elongation', '45 degrees', 'cup-and-cone', '6.1 Static Strength', '6.2 Stress Concentration', '6.3 Failure Theories', '6.11 Selection of Failure Criteria', '2.094395', 'In five-year-old words'],
  ],
  ['2.2', ch.lessonMd202, seated.keys.md202 as number[],
    ['173.205081', 'sqrt(9100)', '95.393920', '50 EXACT', '90 EXACT', '−10 EXACT', '3-4-5', '144.337567', '125 EXACT', '0.866025', '15.470054%', '2.620712', '2.777778', '1.443375', 'Huber-Henky-von Mises', '1864', '1913', 'Bridgman', '100 EXACT', '2.5 / 5 EXACT / 2.5'],
  ],
  ['2.3', ch.lessonMd203, seated.keys.md203 as number[],
    ['Kt = 3', 'Kirsch', '1898', '2.506464', '2.155875', '3.000 − 3.140', '1 + 2a', '5 / 3 / 2 EXACT', 'Kf = 1 + q', '2.8 EXACT', '1.4 EXACT', '4.6', '1.8 EXACT', 'Kf = Kt', '75 MPa EXACT', '225 MPa EXACT', '1.111111', '10/9', '2.094395', '1.388889', '180 MPa EXACT'],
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
ok('2.1 prereq = the ch.1 close', ch.lessonMd201.prerequisites.length === 1 && ch.lessonMd201.prerequisites[0] === 'md-from-stress-to-dimension')
ok('2.2 prereq = 2.1', ch.lessonMd202.prerequisites.length === 1 && ch.lessonMd202.prerequisites[0] === 'md-ductile-brittle-failure')
ok('2.3 prereq = 2.2', ch.lessonMd203.prerequisites.length === 1 && ch.lessonMd203.prerequisites[0] === 'md-tresca-von-mises-priced')
ok('seat ids unique', new Set(ids).size === ids.length, ids.join(', '))

// 5. assembly integration — the CLOSED state asserted honest
const bookSrc = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/machine-design/book.ts', 'utf8')
ok('book.ts imports chapter2', bookSrc.includes("import { chapter2 } from './ch-02'"))
ok('book.ts seats chapter1+chapter2 in order', /const chapters: Chapter\[\] = \[\n  chapter1,\n  chapter2,/.test(bookSrc))
ok('the planned ch.2 object replaced out', !bookSrc.includes("slug: 'static-loading-and-failure-theories',\n    title: 'Static Loading and the Failure Theories'"))
ok('STATUS line seated', bookSrc.includes('STATUS: IN PROGRESS (ENG RUN 55, 2026-12-30)'))
ok('chapter2 export complete 3 of 3, plannedLessons folded', ch.chapter2.status === 'complete' && ch.chapter2.lessons.length === 3 && ch.chapter2.plannedLessons.length === 0)
ok('ch.2 summary carried byte-identical', ch.chapter2.summary.includes('the honest choice between theories by material class'))

console.log(`\nTOTAL ${pass + fail} checks, ${fail} FAIL`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
