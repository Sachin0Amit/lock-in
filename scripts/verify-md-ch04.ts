import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-md-ch04.ts — the chapter verifier for machine-design ch.4
 * 'Joints: Bolted, Riveted and Welded' (the verify-md-ch03 pattern, ENG RUN 57
 * close — four seats, all orchestrator direct-written on the banked specs;
 * the chapter status 'complete' with plannedLessons FOLDED to [] and the
 * planned ch.4 object replaced in book.ts).
 * Checks: the pin engine subprocess (81/81), the seated key contract file,
 * per-seat word floor (>= 6000), quiz key vs the probed contract, quiz shape
 * (5x5, explains >= 60), the exercise census 3/3/3/3/2/1 with worked
 * solutions, figure floors (6 body + 2 solution), the prereq chain, the
 * caret law, the raw-$ law, the pinned witness numbers (M17 for 4.1; M18 for
 * 4.2; M19 for 4.3; M20 for 4.4), and the closed assembly integration.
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
  engine = execSync('python3 scripts/pin_check_md4.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 81/81', /TOTAL 81 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the seated key contract file
const seated = JSON.parse(readFileSync('/home/z/my-project/lock-in/docs/research/md-ch04-wip/seated_keys.json', 'utf8'))
ok('seated keys file carries md401..md404', ['md401', 'md402', 'md403', 'md404'].every((k) => seated.keys?.[k]?.length === 5), JSON.stringify(seated.keys?.md401))

// 3. the assembled chapter + the four shipped seats
const ch = await import('../src/data/library/books/engineering/machine-design/ch-04.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['4.1', ch.lessonMd401, seated.keys.md401 as number[],
    ['A_t = 84.3', 'S_p = 600', '640 MPa EXACT', '421,500 N/mm EXACT', '1,686,000 N/mm EXACT', 'C = k_b/(k_b+k_m) = 0.2 EXACT', '37,935 N EXACT', '450 MPa EXACT', '10,116 N EXACT', '3,200 N EXACT', '12,800 N EXACT', '41,135 N EXACT', '25,135 N EXACT', '487.959668', '1.311584', '47,418.75 N EXACT', '34,773.75 N EXACT', '37.959668', '189.798339', '91.044 N·m EXACT', '0.2*S_p', 'In five-year-old words'],
  ],
  ['4.2', ch.lessonMd402, seated.keys.md402 as number[],
    ['67,200 N EXACT', '48,000 N EXACT', '5/7 = 0.714286', '18,095.573685', '0.269279', '28,800 N EXACT', '3/7 = 0.428571', '36,191.147369', '0.538559', '24 mm EXACT', '1.5*d', 'min(tearing, shear, bearing)', 'solid strip', 'In five-year-old words'],
  ],
  ['4.3', ch.lessonMd403, seated.keys.md403 as number[],
    ['0.707*h = 5.656 mm EXACT', '5.656854', '54,297.6 N EXACT', '108,595.2 N EXACT', '108,611.601590', '135,744 N EXACT', '144,000 N EXACT', '176.803395', '88.401697', '0.02 percent', 'tau_w = 96', 'sigma_w = 120', 'In five-year-old words'],
  ],
  ['4.4', ch.lessonMd404, seated.keys.md404 as number[],
    ['4.242 mm EXACT', '1,018.08 mm\u00b2 EXACT', '888,000 EXACT', '78.102497', '3,600,000 N\u00b7mm EXACT', '23.573786', '74.642089', '78.276209', '1.226426', '7.07 mm EXACT', '44.785254', '14.144272', '46.965725', '2.044044', '29,434.230747', 'M = P*e', 'In five-year-old words'],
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
ok('4.1 prereq = the ch.3 close', ch.lessonMd401.prerequisites.length === 1 && ch.lessonMd401.prerequisites[0] === 'md-miners-rule-cumulative')
ok('4.2 prereq = 4.1', ch.lessonMd402.prerequisites.length === 1 && ch.lessonMd402.prerequisites[0] === 'md-bolt-preloaded-spring')
ok('4.3 prereq = 4.1', ch.lessonMd403.prerequisites.length === 1 && ch.lessonMd403.prerequisites[0] === 'md-bolt-preloaded-spring')
ok('4.4 prereq = 4.3', ch.lessonMd404.prerequisites.length === 1 && ch.lessonMd404.prerequisites[0] === 'md-fillet-butt-welds')
ok('seat ids unique', new Set(ids).size === ids.length, ids.join(', '))

// 5. assembly integration — the CLOSED state asserted honest
const bookSrc = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/machine-design/book.ts', 'utf8')
ok('book.ts imports chapter4', bookSrc.includes("import { chapter4 } from './ch-04'"))
ok('book.ts seats chapter1..chapter4 in order', /const chapters: Chapter\[\] = \[\n  chapter1,\n  chapter2,\n  chapter3,\n  chapter4,/.test(bookSrc))
ok('the planned ch.4 object replaced out', !bookSrc.includes("slug: 'joints-bolted-riveted-welded',\n    title: 'Joints: Bolted, Riveted and Welded'"))
ok('STATUS line seated', bookSrc.includes('STATUS: IN PROGRESS (ENG RUN 57, 2026-12-31)'))
ok('chapter4 export complete 4 of 4, plannedLessons folded', ch.chapter4.status === 'complete' && ch.chapter4.lessons.length === 4 && ch.chapter4.plannedLessons.length === 0)
ok('ch.4 summary carried byte-identical', ch.chapter4.summary.includes('eccentric loaded welds and the honest inspection census'))
ok('chs 1-3 still intact in the book', bookSrc.includes("import { chapter3 } from './ch-03'"))

console.log(`\nTOTAL ${pass + fail} checks, ${fail} FAIL`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
