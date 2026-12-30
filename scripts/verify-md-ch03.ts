import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-md-ch03.ts — the chapter verifier for machine-design ch.3
 * 'Fatigue and the S-N Diagram' (the verify-md-ch02 pattern, ENG RUN 56
 * close — three seats, all orchestrator direct-written on the banked specs;
 * the chapter status 'complete' with plannedLessons FOLDED to [] and the
 * planned ch.3 object replaced in book.ts).
 * Checks: the pin engine subprocess (97/97), the seated key contract file,
 * per-seat word floor (>= 6000), quiz key vs the probed contract, quiz shape
 * (5x5, explains >= 60), the exercise census 3/3/3/3/2/1 with worked
 * solutions, figure floors (6 body + 2 solution), the prereq chain, the
 * caret law, the raw-$ law, the pinned witness numbers (M13/M14 for 3.1;
 * M15 for 3.2; M16a/M16b for 3.3), and the closed assembly integration.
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
  engine = execSync('python3 scripts/pin_check_md3.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 97/97', /TOTAL 97 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the seated key contract file
const seated = JSON.parse(readFileSync('/home/z/my-project/lock-in/docs/research/md-ch03-wip/seated_keys.json', 'utf8'))
ok('seated keys file carries md301..md303', ['md301', 'md302', 'md303'].every((k) => seated.keys?.[k]?.length === 5), JSON.stringify(seated.keys?.md301))

// 3. the assembled chapter + the three shipped seats
const ch = await import('../src/data/library/books/engineering/machine-design/ch-03.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['3.1', ch.lessonMd301, seated.keys.md301 as number[],
    ['S_ut = 600 MPa', 'S_y = 380 MPa', '0.5·600 = 300 EXACT', '540 EXACT', '1e6', '1e3', '-0.150714', '381.662', '269.752', '49402.72', '0.827878', '0.495626', '0.138592', '0.855797', '0.897', '0.814', '190.656140', '0.635520', '0.992638', '0.814164', 'Marin', 'Basquin', 'Wöhler', 'In five-year-old words'],
  ],
  ['3.2', ch.lessonMd302, seated.keys.md302 as number[],
    ['150 EXACT', '200 EXACT', '-0.142857', '1.333333', 'R = -1', 'R = 0', 'R = +1', 'A = 1 EXACT', '190.656140', '0.769818', '0.692643', '0.904533', '115.472644', '153.963526', '1.283029', '1.154405', '1.507556', '0.086842', '210 < 380', 'n_Soderberg < n_Goodman < n_Gerber', 'Haigh', '1899', '1930', '1874'],
  ],
  ['3.3', ch.lessonMd303, seated.keys.md303 as number[],
    ['1e3 EXACT', '1e4 EXACT', '1e5 EXACT', '540', '381.662', '269.752', '0.3 + 0.3 + 0.2 = 0.8 EXACT', 'reserve = 1 - 0.8 = 0.2 EXACT', '1.3 EXACT', '500,000', '0 EXACT', '180 < 190.656140', 'Kf = 1 + q·(Kt - 1) = 2.8 EXACT', '252', '336', '0.458225', '1.283029/2.8', '588', '0.65 EXACT', '0.35 EXACT', '1860', '1910', '1924', '1945', 'first passage', 'In five-year-old words'],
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
ok('3.1 prereq = the ch.2 close', ch.lessonMd301.prerequisites.length === 1 && ch.lessonMd301.prerequisites[0] === 'md-stress-concentration-design')
ok('3.2 prereq = 3.1', ch.lessonMd302.prerequisites.length === 1 && ch.lessonMd302.prerequisites[0] === 'md-endurance-limit-modifiers')
ok('3.3 prereq = 3.2', ch.lessonMd303.prerequisites.length === 1 && ch.lessonMd303.prerequisites[0] === 'md-goodman-soderberg-gerber')
ok('seat ids unique', new Set(ids).size === ids.length, ids.join(', '))

// 5. assembly integration — the CLOSED state asserted honest
const bookSrc = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/machine-design/book.ts', 'utf8')
ok('book.ts imports chapter3', bookSrc.includes("import { chapter3 } from './ch-03'"))
ok('book.ts seats chapter1+chapter2+chapter3 in order', /const chapters: Chapter\[\] = \[\n  chapter1,\n  chapter2,\n  chapter3,/.test(bookSrc))
ok('the planned ch.3 object replaced out', !bookSrc.includes("slug: 'fatigue-and-the-s-n-diagram',\n    title: 'Fatigue and the S-N Diagram'"))
ok('STATUS line seated', bookSrc.includes('STATUS: IN PROGRESS (ENG RUN 56, 2026-12-31)'))
ok('chapter3 export complete 3 of 3, plannedLessons folded', ch.chapter3.status === 'complete' && ch.chapter3.lessons.length === 3 && ch.chapter3.plannedLessons.length === 0)
ok('ch.3 summary carried byte-identical', ch.chapter3.summary.includes('cumulative damage by Miner\u2019s rule priced'))

console.log(`\nTOTAL ${pass + fail} checks, ${fail} FAIL`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
