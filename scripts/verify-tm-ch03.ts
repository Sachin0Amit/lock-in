import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

/**
 * verify-tm-ch03.ts — the chapter verifier for theory-of-machines ch.3
 * 'Acceleration Analysis' (the verify-tm-ch02 pattern, RUN 41 build,
 * partial-ship edition). Checks: the pin engine subprocess (119/119), the
 * seated seat (3.1) word floor, quiz key vs the probed contract
 * (seated_keys.json), quiz shape (5x5, explains >= 60), the exercise census
 * 3/3/2/2/1/1 with worked solutions, figure floors (6 body + 2 solution),
 * the prereq chain, id uniqueness, the caret law (zero ^ outside $..$ in
 * prose fields), the DLD palette census (only the c301 hexes in SVG
 * strings), the key contract vs the seated file, and the assembly
 * integration (ch-03.ts chapter3 export + book.ts seating + in-progress
 * status 1 of 4 with plannedLessons folded).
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
  engine = execSync('python3 scripts/pin_check_tm3.py', { cwd: '/home/z/my-project/lock-in', encoding: 'utf8' })
} catch (e: unknown) { engine = String(e) }
ok('pin engine 119/119', /119\/119 checks, 0 FAIL/.test(engine) && /ALL GREEN/.test(engine))

// 2. the seated key contract file
const seated = JSON.parse(readFileSync('/home/z/my-project/lock-in/docs/research/tm-ch03-wip/seated_keys.json', 'utf8'))
ok('seated keys file carries tom301..tom304', ['tom301', 'tom302', 'tom303', 'tom304'].every((k) => seated.keys?.[k]?.length === 5), JSON.stringify(seated.keys?.tom304))

// 3. the assembled chapter + the shipped seat
const ch = await import('../src/data/library/books/engineering/theory-of-machines/ch-03.ts')
const { countLessonWords } = await import('../src/data/library/types.ts')
const seats = [
  ['3.1', ch.lessonTom301, seated.keys.tom301 as number[], ['9.4748202', '1.7723256', '2.2325311', '6.3056089', '9.1269719', '52.5467408', '91.2697195', '9.396053', '8.8489296', '20 EXACT', '1.3114754', '17.4504693', '87.2523467', '7.5022314', '17.4996814', '12.3118652', '0.0022314', '76.7209779', '77.0121239'], 'tom-velocity-images-worked-mechanisms'],
  ['3.2', ch.lessonTom302, seated.keys.tom302 as number[], ['145.4656456', '12.5663706', '0.6283185', '0.215968', '0.5900356', '4.0561851', '1.7520125', '7.8956835', '2.3932936', '5.0213123', '4.4659466', '30.7010399', '5.066807', '\u22124.810814', '\u22121.5901579', '2v\u03C9 + r\u03B1', 'dv/dt \u2212 \u03C9\u00B2r'], 'tom-acceleration-polygons'],
  ['3.3', ch.lessonTom303, seated.keys.tom303 as number[], ['48.8454297', '25.607376', '0.9769086', '0.5121475', '3.2786885', '43.6261734', '18.7555784', '43.7492034', '1.3114754', '17.4504694', '7.5022314', '17.4996814', '47.7389105', '0.9547782', '30.7796631', '12.3118652', '76.7209779', '77.0121239', '0.2911461', '20 EXACT', '67.3856485', '33.6994498', '22.7023942', '28.200922'], 'tom-acceleration-polygons'],
  ['3.4', ch.lessonTom304, seated.keys.tom304 as number[], ['7.5022314', '11.2533471', '11.25', '37.5', '22.5', '76.7209779', '77.0121239', '0.2911461', '0.0033471', '30.7796631', '0.8725235', '28.3474015', '26.5467888', '0.6305609', '23.7528122', '12.3118652', '8.7511157', '8.660254', '8.8489296', '6.8004404', '5.6619401', '87.2523467', '52.5467408', '0.5496746', '0.0488454297', '25 m s\u207B\u00B2 EXACT'], 'tom-kleins-construction'],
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
  ok(`${n} exercise census 3/3/2/2/1/1`, JSON.stringify(ex.sets.map((s) => s.questions.length)) === JSON.stringify([3, 3, 2, 2, 1, 1]))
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
  // raw-$ law: KaTeX only, no stray dollar pairs in SVG strings
  const svgs: string[] = []
  for (const b of L.blocks) {
    if (b.kind === 'figure') svgs.push(b.svg)
    if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push((f as { svg: string }).svg)
  }
  const rawDollar = svgs.filter((s) => s.includes('$'))
  ok(`${n} no raw $ in SVG strings`, rawDollar.length === 0, `${rawDollar.length} hits`)
  // palette census: only the family hexes inside svg strings
  const allowed = new Set(['#1e293b', '#64748b', '#059669', '#334155', '#d97706', '#7c3aed', '#dc2626', '#2563eb', '#e2e8f0', '#94a3b8', '#ffffff'])
  const hexes = svgs.flatMap((s) => s.match(/#[0-9a-fA-F]{6}/g) ?? [])
  const off = hexes.filter((h) => !allowed.has(h.toLowerCase()))
  ok(`${n} palette census clean (c301 hexes only)`, off.length === 0, off.slice(0, 4).join(','))
  // the witness numbers the spec pinned must appear verbatim
  const allText = prose.join(' ')
  const missing = musts.filter((m) => !allText.includes(m))
  ok(`${n} pinned witness numbers carried`, missing.length === 0, missing.join(','))
}

// 4. the assembly integration
const bookRaw = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/theory-of-machines/book.ts', 'utf8')
ok('book.ts imports chapter3', bookRaw.includes("import { chapter3 } from './ch-03'"))
ok('book.ts seats chapter3', /  chapter3,\n/.test(bookRaw))
ok('book.ts planned ch.3 object folded', !/slug: 'acceleration-analysis',\s*\n\s*title: 'Acceleration Analysis',\s*\n\s*summary:/.test(bookRaw.slice(bookRaw.indexOf('chapter3') - 200, bookRaw.indexOf('number: 4'))))
const chRaw = readFileSync('/home/z/my-project/lock-in/src/data/library/books/engineering/theory-of-machines/ch-03.ts', 'utf8')
ok('ch-03.ts exports chapter3', /export const chapter3: Chapter = \{/.test(chRaw))
ok('ch-03.ts status complete', /status: 'complete',/.test(chRaw))
ok('ch-03.ts carries 4 lessons of the 4 planned', /lessons: \[lessonTom301, lessonTom302, lessonTom303, lessonTom304\],/.test(chRaw) && (chRaw.match(/plannedLessons/g) ?? []).length >= 1)
ok('ids unique across the shipped seat', new Set(ids).size === ids.length, ids.join(', '))

console.log(`\nverify-tm-ch03: ${pass}/${pass + fail} checks, ${fail} FAIL`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
