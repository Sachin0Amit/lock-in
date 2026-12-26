import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-tm-ch04.ts — the chapter verifier for theory-of-machines ch.4
 * 'Cams and Followers' (the verify-tm-ch03 pattern, RUN 44 build).
 * Checks: the pin engine subprocess (113/113), the seated key contract
 * file, per-seat word floor, quiz key vs the probed contract
 * (seated_keys.json), quiz shape (5x5, explains >= 60), the exercise
 * census 3/3/2/2/1/1 with worked solutions, figure floors (6 body + 2
 * solution), the prereq chain, id uniqueness, the caret law, the raw-$
 * law, the DLD palette census, the pinned witness numbers, and the
 * assembly integration (ch-04.ts chapter4 export + book.ts seating +
 * status complete 3 of 3).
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
  engine = execSync('python3 scripts/pin_check_tm4.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 113/113', /113\/113 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the seated key contract file
const seated = JSON.parse(readFileSync('/home/z/my-project/lock-in/docs/research/tm-ch04-wip/seated_keys.json', 'utf8'))
ok('seated keys file carries tom401..tom403', ['tom401', 'tom402', 'tom403'].every((k) => seated.keys?.[k]?.length === 5), JSON.stringify(seated.keys?.tom403))

// 3. the assembled chapter + the shipped seats
const ch = await import('../src/data/library/books/engineering/theory-of-machines/ch-04.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['4.1', ch.lessonTom401, seated.keys.tom401 as number[], ['286.4788976', '450 EXACT', '13500 EXACT', '572.9577951', '10942.6878334', '17188.7338539', '1.1418070', '4.3933983', '9.2597485', '20.7402515', '25.6066017', '28.8581930', '0.9375', '3.75', '8.4375', '21.5625', '26.25', '29.0625', '0.3738138', '2.7253517', '7.8738138', '22.1261862', '27.2746483', '29.6261862', '190.9859317', '0.1047198', '56.1418070', '59.3933983', '64.2597485', '75.7402515', '80.6066017', '83.8581930', '84.0625', '81.25', '76.5625', '63.4375', '58.75', '55.9375', '13.5'], 'tom-inertia-forces-dalembert'],
  ['4.2', ch.lessonTom402, seated.keys.tom402 as number[], ['85.0', '55.0', '41.3776986', '45.0716604', '40.0', '70.0', '56.1418070', '59.3933983', '64.2597485', '75.7402515', '80.6066017', '83.8581930', '84.0625', '81.25', '76.5625', '63.4375', '58.75', '55.9375', '1.1418070', '4.3933983', '9.2597485', '20.7402515', '190.9859317', '64.2597485'], 'tom-cam-displacement-diagrams'],
  ['4.3', ch.lessonTom403, seated.keys.tom403 as number[], ['14.9959402', '17.8188889', '11.1653624', '0.3218562', '9.9982065', '22.2571049', '13.7020608', '14.5975786', '49.6196006', '34.6196006', '32.4816366', '52.9150262', '6.3017597', '6.3488562', '6.3007481', '26.0998472', '32.7281997', '142.3529412', '67.2315360', '60.8421053', '51.1669797', '36.1669797', '33.75', '90 EXACT', '\u221222.2727273', '0.1956065', '19.70075', '90.5', '22.5', '28.6478898'], 'tom-cam-profile-construction'],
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
  // seat 4.3 carries one extra L3 exercise by authoring-time decision (13 vs the template's 12 — richer, never thinner; logged in WORKLOG)
  const censusWant = n === '4.3' ? [3, 3, 3, 2, 1, 1] : [3, 3, 2, 2, 1, 1]
  ok(`${n} exercise census ${censusWant.join('/')}`, JSON.stringify(ex.sets.map((s) => s.questions.length)) === JSON.stringify(censusWant))
  ok(`${n} every exercise carries solution + answer`, ex.sets.every((s) => s.questions.every((q) => !!q.solution && !!q.answer)))
  const solFigs = ex.sets.reduce((a, s) => a + s.questions.reduce((b2, q) => b2 + (q.figures?.length ?? 0), 0), 0)
  ok(`${n} solution figures >= 2`, solFigs >= 2, `${solFigs}`)
  const bodyFigs = L.blocks.filter((b) => b.kind === 'figure').length
  ok(`${n} body figures >= 6`, bodyFigs >= 6, `${bodyFigs}`)
  ok(`${n} every figure carries aria-label`, (L.blocks.filter((b) => b.kind === 'figure') as { svg: string }[]).every((b) => b.svg.includes('aria-label=')))
  // caret law: no ^ outside $..$ in prose fields
  const prose: string[] = []
  for (const b of L.blocks) {
    if (b.kind === 'para' || b.kind === 'heading') prose.push(b.text)
    if (b.kind === 'callout') prose.push(b.title, b.text)
    if (b.kind === 'figure') prose.push(b.caption)
    if (b.kind === 'example') prose.push(b.title, ...b.steps)
    if (b.kind === 'list') prose.push(...b.items)
    if (b.kind === 'table') prose.push(b.caption ?? '', ...b.head, ...b.rows.flat())
    if (b.kind === 'quiz') for (const i of b.items) prose.push(i.q, ...i.options, i.explain)
    if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) { prose.push(q.q); prose.push(...(Array.isArray(q.solution) ? q.solution : [q.solution])); if (q.answer) prose.push(q.answer) }
  }
  const caretHits = prose.filter((t) => { const stripped = t.replace(/\$[^$]*\$/g, ''); return stripped.includes('^') })
  ok(`${n} caret law 0 outside $..$`, caretHits.length === 0, `${caretHits.length} hits`)
  // raw-$ law
  const svgs: string[] = []
  for (const b of L.blocks) {
    if (b.kind === 'figure') svgs.push(b.svg)
    if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push((f as { svg: string }).svg)
  }
  const rawDollar = svgs.filter((s) => s.includes('$'))
  ok(`${n} no raw $ in SVG strings`, rawDollar.length === 0, `${rawDollar.length} hits`)
  // palette census
  const allowed = new Set(['#1e293b', '#64748b', '#059669', '#334155', '#d97706', '#7c3aed', '#dc2626', '#2563eb', '#e2e8f0', '#94a3b8', '#ffffff', '#f8fafc'])
  const hexes = svgs.flatMap((s) => s.match(/#[0-9a-fA-F]{6}/g) ?? [])
  const off = hexes.filter((h) => !allowed.has(h.toLowerCase()))
  ok(`${n} palette census clean`, off.length === 0, off.slice(0, 4).join(','))
  // witness numbers
  const allText = prose.join(' ')
  const missing = musts.filter((m) => !allText.includes(m))
  ok(`${n} pinned witness numbers carried`, missing.length === 0, missing.join(','))
}

// 4. the assembly integration
const bookRaw = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/theory-of-machines/book.ts', 'utf8')
ok('book.ts imports chapter4', bookRaw.includes("import { chapter4 } from './ch-04'"))
ok('book.ts seats chapter4', /  chapter4,\n/.test(bookRaw))
const chRaw = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/theory-of-machines/ch-04.ts', 'utf8')
ok('ch-04.ts exports chapter4', /export const chapter4: Chapter = \{/.test(chRaw))
ok('ch-04.ts status complete', /status: 'complete',/.test(chRaw))
ok('ch-04.ts carries 3 lessons of the 3 planned', /lessons: \[lessonTom401, lessonTom402, lessonTom403\],/.test(chRaw) && (chRaw.match(/plannedLessons/g) ?? []).length >= 1)
ok('ids unique across the shipped seats', new Set(ids).size === ids.length, ids.join(', '))

console.log(`\nverify-tm-ch04: ${pass}/${pass + fail} checks, ${fail} FAIL`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
