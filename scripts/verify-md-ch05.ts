import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-md-ch05.ts — the chapter verifier for machine-design ch.5
 * 'Shafts, Keys and Couplings' (the verify-md-ch04 pattern, ENG RUN 59
 * close — three seats, all orchestrator direct-written on the banked specs;
 * the chapter status 'complete' with plannedLessons FOLDED to [] and the
 * planned ch.5 object replaced in book.ts).
 * Checks: the pin engine subprocess (92/92), the seated key contract file,
 * per-seat word floor (>= 6000), quiz key vs the probed contract, quiz shape
 * (5x5, explains >= 60), the exercise census 3/3/3/3/2/1 with worked
 * solutions, figure floors (6 body + 2 solution), the prereq chain, the
 * caret law, the raw-$ law, the pinned witness numbers (M21 for 5.1; M22 for
 * 5.2; M23 for 5.3), the born-ELI5 marker, the Cengage staircase, and the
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
  engine = execSync('python3 scripts/pin_check_md5.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 92/92', /TOTAL 92 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the seated key contract file
const seated = JSON.parse(readFileSync('/home/z/my-project/lock-in/docs/research/md-ch05-wip/seated_keys.json', 'utf8'))
ok('seated keys file carries md501..md503', ['md501', 'md502', 'md503'].every((k) => seated.keys?.[k]?.length === 5), JSON.stringify(seated.keys?.md501))

// 3. the assembled chapter + the three shipped seats
const ch = await import('../src/data/library/books/engineering/machine-design/ch-05.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['5.1', ch.lessonMd501, seated.keys.md501,
    ['900,000 EXACT', '484,974.226119', '212.082568', '36.909512', '35.334530', '0.842826', '210.292574', '36.999319', '37.002079', '35.433483', '0.835605', '208.491001', '2.508481', '71.619724', '22.281692', '38.593023', '96.864999', '5.781242', '110.212747', '5.081082', '0.794741', 'Kt = 2.0-2.14', 'tom-critical-speed-whirling', 'In five-year-old words'],
  ],
  ['5.2', ch.lessonMd502, seated.keys.md502,
    ['10,000 N EXACT', '840 mm² EXACT', '420 mm² EXACT', '11.904762', '23.809524', '5.04 EXACT', '4.2 EXACT', '1,008,000', '1008', '840,000', '840 N·m', '13.888889', '16.666667', '560,000', 'EXACTLY 2/3', '604,800', '604.8', '1190.476', '4.960317', '3.024 EXACT', 'Kt = 2.0-2.14' , 'In five-year-old words'],
  ],
  ['5.3', ch.lessonMd503, seated.keys.md503,
    ['833.333', '113.097', '7.368284', '5.428672', '0.994718', '25.132741', '0.142103', '25,000 N·mm EXACT', '62.169900', '1.286796', '14.710137', '1.860119', '1.0752', '0.5 degrees', 'governing-wear-item', 'tom-critical-speed-whirling', 'In five-year-old words'],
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
ok('5.1 prereq = the ch.4 close', ch.lessonMd501.prerequisites.length === 1 && ch.lessonMd501.prerequisites[0] === 'md-eccentric-weld-groups')
ok('5.2 prereq = 5.1', ch.lessonMd502.prerequisites.length === 1 && ch.lessonMd502.prerequisites[0] === 'md-shaft-design-equation')
ok('5.3 prereq = 5.2', ch.lessonMd503.prerequisites.length === 1 && ch.lessonMd503.prerequisites[0] === 'md-keys-splines-priced')
ok('seat ids unique', new Set(ids).size === ids.length, ids.join(', '))

// 5. assembly integration — the CLOSED state asserted honest
const bookSrc = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/machine-design/book.ts', 'utf8')
ok('book.ts imports chapter5', bookSrc.includes("import { chapter5 } from './ch-05'"))
ok('book.ts seats chapter1..chapter5 in order', /const chapters: Chapter\[\] = \[\n  chapter1,\n  chapter2,\n  chapter3,\n  chapter4,\n  chapter5,/.test(bookSrc))
ok('the planned ch.5 object replaced out', !bookSrc.includes("slug: 'shafts-keys-couplings',\n    title: 'Shafts, Keys and Couplings'"))
ok('STATUS line seated', bookSrc.includes('STATUS: IN PROGRESS (ENG RUN 59, 2027-01-01)'))
ok('chapter5 export complete 3 of 3, plannedLessons folded', ch.chapter5.status === 'complete' && ch.chapter5.lessons.length === 3 && ch.chapter5.plannedLessons.length === 0)
ok('ch.5 summary carried byte-identical', ch.chapter5.summary.includes('critical-speed cross-reference to Theory of Machines\u2019 whirling arc'))
ok('chs 1-4 still intact in the book', bookSrc.includes("import { chapter4 } from './ch-04'"))

console.log(`\nTOTAL ${pass + fail} checks, ${fail} FAIL`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
