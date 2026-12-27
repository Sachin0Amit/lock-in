import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-tm-ch07.ts — the chapter verifier for theory-of-machines ch.7
 * 'Flywheels, Turning Moments and Governors' (the verify-tm-ch06 pattern,
 * ENG RUN 49 build, the CHAPTER CLOSE 3 of 3).
 * Checks: the pin engine subprocess (75/75), the seated key contract file,
 * seats 7.1 + 7.2 + 7.3 word floors (>= 6000), quiz keys vs the probed
 * contract, quiz shape (5x5, explains >= 60), the exercise census 3/3/3/3/2/1
 * with worked solutions, figure floors (6 body + 2 solution each), the prereq
 * chain, id uniqueness, the caret law, the raw-$ law, the pinned witness
 * numbers (7.1 engine/press registers; 7.2 Watt/Porter/Hartnell registers
 * incl. the S1/S2 sub-register values; 7.3 the character-read registers incl.
 * the C8 solution pins and the L4/L5 derived sub-registers), and the
 * assembly integration (ch-07.ts chapter7 export + book.ts seating + status
 * COMPLETE 3 of 3 with plannedLessons folded).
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
  engine = execSync('python3 scripts/pin_check_tm7.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 75/75', /TOTAL 75 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the seated key contract file
const seated = JSON.parse(readFileSync('/home/z/my-project/lock-in/docs/research/tm-ch07-wip/seated_keys.json', 'utf8'))
ok('seated keys file carries tom701..tom703', ['tom701', 'tom702', 'tom703'].every((k) => seated.keys?.[k]?.length === 5), JSON.stringify(seated.keys?.tom701))

// 3. the assembled chapter + the shipped seat
const ch = await import('../src/data/library/books/engineering/theory-of-machines/ch-07.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['7.1', ch.lessonTom701, seated.keys.tom701 as number[],
    ['636.619772', '31.415927', '101.321184', '500.351439', '0.204818', '0.024578', '297', '303', '31.101767', '31.730086', '1400', '35 kg·m²', '140 kg', '28.75', '115 kg', '18.75', '405.284734', '2001.406103', '202.642367', '0.5', '0.02', '4000']],
  ['7.2', ch.lessonTom702, seated.keys.tom702 as number[],
    ['0.248490', '0.062123', '894.565', '163.819846', '0.025978', '197.392088', '592.176264', '0.037011', '0.135517', '0.023678', '971.024692', '189.424214', '4.485192', '3555.556', '2388.444', '0.11044009', '32.986723', '0.11466873', '0.00977915', '748.642683', '78.233209', '0.765054']],
  ['7.3', ch.lessonTom703, seated.keys.tom703 as number[],
    ['30/300', '0.025978', '402.633696', '3555.556', '2388.444', '1973.921', '2842.446068', '0.221794', '0.101937', '0.050968', '0.169895', '0.084947', '158.163', '0.044482', '0.100000', '0.135517', '5333.333', '0.114084', '0.009389', '0.203875', '2.3678', '1167.112', '335.941']],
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
ok('7.1 prereq = ch.6 tail', ch.lessonTom701.prerequisites.length === 1 && ch.lessonTom701.prerequisites[0] === 'tom-torque-planetary-drives')
ok('7.2 prereq = 7.1', ch.lessonTom702.prerequisites.length === 1 && ch.lessonTom702.prerequisites[0] === 'tom-turning-moment-flywheel')
ok('7.3 prereq = 7.2', ch.lessonTom703.prerequisites.length === 1 && ch.lessonTom703.prerequisites[0] === 'tom-governor-family')
ok('seat ids unique', new Set(ids).size === ids.length, ids.join(', '))

// 5. assembly integration — the CHAPTER CLOSE asserted honest
ok('chapter7 complete 3 of 3', ch.chapter7.status === 'complete' && ch.chapter7.lessons.length === 3)
ok('plannedLessons folded at close', JSON.stringify(ch.chapter7.plannedLessons) === JSON.stringify([]), JSON.stringify(ch.chapter7.plannedLessons))
ok('7.3 born ELI5 (the amendment-17 gloss marker present)', JSON.stringify(ch.lessonTom703).includes('In five-year-old words'))
ok('7.3 carries the Cengage staircase (Sol. inline, no step numbers)', JSON.stringify(ch.lessonTom703).includes('Sol.') && !/\bstep 1\b/i.test(JSON.stringify(ch.lessonTom703)))
const book = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/theory-of-machines/book.ts', 'utf8')
ok('book.ts seats chapter7', /import \{ chapter7 \} from '\.\/ch-07'/.test(book) && /  chapter7,\n/.test(book))
ok('book.ts census comment closed', book.includes("ch.7 'Flywheels, Turning Moments and Governors' COMPLETE") && book.includes('closed ENG RUN 49'))

console.log(`\n${pass}/${pass + fail} checks, ${fail} FAILURES`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
