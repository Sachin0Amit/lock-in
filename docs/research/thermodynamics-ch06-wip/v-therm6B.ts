import { countLessonWords } from '../../../src/data/library/types'
import { lessonTherm6B } from './part-therm6B'

/* v-therm6B.ts — seat B engine, THERMODYNAMICS ch.6, lesson 6.2 (EXAM-GAP LANE RUN 50).
 * 'The TdS Relations'
 *
 * The engine imports ONLY the lesson object and the house word counter; every
 * pinned number is copied here as a literal (the pin register lives in THIS
 * file, not in the part) and re-derived by grep-style sweeps over the part
 * source plus structural walks over the rendered blocks. It asserts:
 *   - identity (id / number / title / concepts / prerequisites / sources)
 *   - word floor >= 6200 by countLessonWords
 *   - quiz: 5 items x 5 options, key [4,1,0,2,3], explains, no 'answer' in q
 *   - exercises: 15 questions, census 2/3/3/3/2/2, steps-array solutions,
 *     >= 4 exam-style labels, exactly 3 embedded solution figures
 *   - figures: 5 body + 3 solution SVGs, halo law, stroke floor 1.2, warm
 *     palette census (no blue, no indigo, no retired set), no caret / '##' /
 *     '$$' / raw $ in svg, U+2212-minus discipline, figure names referenced
 *   - every pinned number present; helper prefix isolation (no 6A/6C/6D/6E)
 *   - hygiene: no lone backslash-letter, no markdown markers, no TODO
 *
 * SPEC CORRECTION NOTE (check 42): the pol-lane engine banned the caret
 * character across the WHOLE part source; that rule is wrong about THIS
 * spec's own contract. The spec's superscript law reads: NO caret in any
 * prose/SVG/table text — powers live in KaTeX (inside $...$ in prose, and in
 * the bare latex fields of equation/formula/derivation-step blocks). Check 42
 * is therefore implemented as the law states it: no caret in any human string
 * once $...$ spans are stripped, and no caret in any SVG, while latex-only
 * fields are exempt. Everything else follows the 6C pattern unchanged.
 * The warm-palette census also carries #fffdf5, which the spec explicitly
 * allows as the paper tint alongside the 13 warm hexes.
 *
 * Run: bun docs/research/thermodynamics-ch06-wip/v-therm6B.ts   (exit 0 = green)
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const ok = (name: string, cond: boolean, detail = '') => checks.push({ name, ok: !!cond, detail })

const l: any = lessonTherm6B
const src = await Bun.file(new URL('./part-therm6B.ts', import.meta.url).pathname).text()
// comment-stripped source for marker hygiene (JSDoc openers are not markdown-in-strings)
const srcStripped = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '')
// the rendered content — pins and figure names are asserted here so only real strings can satisfy them
const text = JSON.stringify(l)

/* ---------- 1. identity ---------- */
ok('01 id', l.id === 'therm-tds-relations', l.id)
ok('02 number', l.number === '6.2', l.number)
ok('03 title', l.title === 'The TdS Relations', l.title)
ok('04 concepts = the 7 pinned chips', JSON.stringify(l.concepts) === JSON.stringify([
  'the first TdS relation',
  'the second TdS relation',
  'ideal-gas entropy change',
  'relative pressure',
  'incompressible substances',
  'cp and cv',
  'the air register',
]), JSON.stringify(l.concepts))
ok('05 objectives >= 4 (spec pins 6)', (l.objectives ?? []).length >= 4, String((l.objectives ?? []).length))
ok('06 prerequisites EXACT pair', JSON.stringify(l.prerequisites) === JSON.stringify(['therm-entropy-earned-from-inequality', 'therm-work-heat-path-functions']), JSON.stringify(l.prerequisites))
ok('07 sources literal', JSON.stringify(l.sources) === JSON.stringify(['thermo-ch06-ground']), JSON.stringify(l.sources))
ok("08 no 'words' field (honest count)", !('words' in l))

/* ---------- 2. census ---------- */
const words = countLessonWords(l)
ok('09 word floor >= 6200', words >= 6200, `count=${words}`)
const blocks: any[] = l.blocks
const kinds = new Set(blocks.map((b) => b.kind))
ok('10 all block kinds legal', [...kinds].every((k) => ['para', 'heading', 'callout', 'terms', 'equation', 'derivation', 'example', 'figure', 'image', 'table', 'list', 'quiz', 'exercises', 'formula', 'algorithm'].includes(k as string)), [...kinds].join(','))
const paras = blocks.filter((b) => b.kind === 'para')
ok('11 >= 18 paras', paras.length >= 18, String(paras.length))
const heads = blocks.filter((b) => b.kind === 'heading')
ok('12 >= 6 headings', heads.length >= 6, String(heads.length))
let segFail = ''
let i = -1
for (const b of blocks) {
  if (b.kind === 'heading') {
    if (i >= 0 && i < 2) segFail += `segment before "${String(blocks[blocks.indexOf(b) - 1]?.text ?? '').slice(0, 24)}" has ${i} paras; `
    i = 0
  } else if (b.kind === 'para' && i >= 0) i++
}
if (i >= 0 && i < 2) segFail += `final segment has ${i} paras`
ok('13 every heading followed by >= 2 paras', segFail === '', segFail || `${heads.length} segments clean`)
const calls = blocks.filter((b) => b.kind === 'callout')
ok('14 >= 4 callouts, legal tones, title+text', calls.length >= 4 && calls.every((b) => ['insight', 'warn', 'definition', 'theorem', 'historical', 'exam'].includes(b.tone) && typeof b.title === 'string' && typeof b.text === 'string'), calls.map((b) => b.tone).join(','))
const terms = blocks.filter((b) => b.kind === 'terms')
const termPairs = terms.reduce((n, b) => n + b.items.length, 0)
ok('15 >= 2 terms blocks, 5-8 pairs each, >= 10 pairs total', terms.length >= 2 && termPairs >= 10 && terms.every((b) => b.items.length >= 5 && b.items.length <= 8), `blocks=${terms.length} pairs=${termPairs}`)
ok('16 >= 1 derivation with >= 3 steps (label+explanation)', blocks.some((b) => b.kind === 'derivation' && b.steps.length >= 3 && b.steps.every((s: any) => s.label && s.explanation)))
ok('17 >= 2 examples with steps array >= 3', blocks.filter((b) => b.kind === 'example' && Array.isArray(b.steps) && b.steps.length >= 3).length >= 2)
ok('18 >= 1 table with aligned rows', blocks.some((b) => b.kind === 'table' && Array.isArray(b.rows) && b.rows.every((r: any) => r.length === b.head.length)))
ok('19 >= 1 roman list', blocks.some((b) => b.kind === 'list' && b.marker === 'roman'))
const formulas = blocks.filter((b) => b.kind === 'formula')
ok('20 >= 3 formula cards with name+latex', formulas.length >= 3 && formulas.every((b) => typeof b.name === 'string' && typeof b.latex === 'string'), String(formulas.length))
ok('21 >= 1 equation with latex', blocks.some((b) => b.kind === 'equation' && typeof b.latex === 'string'))

/* ---------- 3. figures ---------- */
const figs = blocks.filter((b) => b.kind === 'figure')
ok('22 exactly 5 body figures', figs.length === 5, String(figs.length))
ok('23 every body figure svg+caption', figs.every((b) => typeof b.svg === 'string' && b.svg.startsWith('<svg') && b.svg.endsWith('</svg>') && b.caption.length > 20))
ok('24 every svg role+aria', figs.every((b) => b.svg.includes('role="img"') && b.svg.includes('aria-label="')))

const exBlock = blocks.find((b) => b.kind === 'exercises') as any
const allQ: any[] = exBlock?.sets ? exBlock.sets.flatMap((s: any) => s.questions) : []
const withFigs = allQ.filter((q) => Array.isArray(q.figures) && q.figures.length > 0)
const svgAll: string[] = [...figs.map((b) => b.svg), ...withFigs.flatMap((q) => q.figures.map((f: any) => f.svg))]
ok('25 exactly 3 solution figures', withFigs.reduce((n, q) => n + q.figures.length, 0) === 3, String(withFigs.reduce((n, q) => n + q.figures.length, 0)))
ok('26 solution figures carry caption+svg', withFigs.every((q) => q.figures.every((f: any) => typeof f.caption === 'string' && f.svg.startsWith('<svg'))))
ok('27 text halo law: every <text> carries the halo OR is a plain white in-bar value label (fill white, no paint-order, on a solid fill)', svgAll.every((s) => [...s.matchAll(/<text[^>]*>/g)].every((m) => (m[0].includes('paint-order="stroke"') && m[0].includes('stroke-width="3"')) || (m[0].includes('fill="#ffffff"') && !m[0].includes('paint-order')))))
ok('28 stroke floor 1.2', svgAll.every((s) => [...s.matchAll(/stroke-width="([\d.]+)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
ok('29 svg text plain: no $ / caret / ## / -> / ASCII digit-hyphen-digit', svgAll.every((s) => !s.includes('$') && !/\^/.test(s) && !s.includes('##') && !s.includes('->') && !/\d\s?-\s?\d/.test(s)))
ok('30 svg ampersands escaped', svgAll.every((s) => !/&(?!(amp|lt|gt|quot);)/.test(s)))

/* ---------- 4. quiz ---------- */
const quiz = blocks.find((b) => b.kind === 'quiz') as any
ok('31 quiz exists with title + 5 items', !!quiz && quiz.items.length === 5 && typeof quiz.title === 'string')
ok('32 quiz 5 options per item', !!quiz && quiz.items.every((q: any) => q.options.length === 5))
const KEY = [4, 1, 0, 2, 3]
ok('33 quiz key pinned [4,1,0,2,3]', !!quiz && JSON.stringify(quiz.items.map((q: any) => q.answer)) === JSON.stringify(KEY), quiz ? JSON.stringify(quiz.items.map((q: any) => q.answer)) : '')
ok('34 explains substantive (> 80 chars)', !!quiz && quiz.items.every((q: any) => q.explain.length > 80))
ok("35 no 'answer' inside question text", !!quiz && quiz.items.every((q: any) => !/answer/i.test(q.q)))

/* ---------- 5. exercises ---------- */
ok('36 exercises block exists', !!exBlock)
ok('37 15 questions', allQ.length === 15, String(allQ.length))
const lv: Record<string, number> = {}
for (const s of exBlock?.sets ?? []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
ok('38 census exactly 2/3/3/3/2/2', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
ok('39 every solution is a steps array >= 3 with answer string', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && typeof q.answer === 'string' && q.answer.length > 3))
ok('40 >= 4 exam-style labels', allQ.filter((q) => /exam-style/i.test(q.q)).length >= 4, String(allQ.filter((q) => /exam-style/i.test(q.q)).length))
ok('41 >= 3 questions embed solution figures', withFigs.length >= 3, String(withFigs.length))

/* ---------- 6. hygiene ---------- */
// 42, corrected to the spec's own superscript law (see header note): carets live ONLY in KaTeX.
const mathFields: string[] = []
const humanStrings: string[] = []
for (const b of blocks) {
  switch (b.kind) {
    case 'para': case 'heading': humanStrings.push(b.text); break
    case 'callout': humanStrings.push(b.title, b.text); break
    case 'terms': for (const t of b.items) humanStrings.push(t.term, t.def); break
    case 'equation': mathFields.push(b.latex); if (b.note) humanStrings.push(b.note); break
    case 'derivation':
      humanStrings.push(b.title, b.statement)
      for (const s of b.steps) { humanStrings.push(s.label, s.explanation); if (s.formula) mathFields.push(s.formula) }
      humanStrings.push(b.result)
      break
    case 'example': humanStrings.push(b.title, ...b.steps, b.answer ?? ''); break
    case 'figure': humanStrings.push(b.caption); break
    case 'table': if (b.caption) humanStrings.push(b.caption); humanStrings.push(...b.head, ...b.rows.flat()); break
    case 'list': humanStrings.push(...b.items); break
    case 'quiz': for (const it of b.items) humanStrings.push(it.q, ...it.options, it.explain); break
    case 'exercises':
      for (const s of b.sets) for (const q of s.questions) {
        humanStrings.push(q.q, ...(Array.isArray(q.solution) ? q.solution : [q.solution]), q.answer ?? '')
      }
      break
    case 'formula': humanStrings.push(b.name, b.note ?? ''); mathFields.push(b.latex); break
  }
}
const caretStray = humanStrings.filter((s) => /\^/.test(s.replace(/\$[^$]*\$/g, '')))
ok('42 superscript law: no caret in any human string outside $math$, nor in any svg (powers live in KaTeX)', caretStray.length === 0 && svgAll.every((s) => !/\^/.test(s)), caretStray.slice(0, 2).map((s) => s.slice(0, 40)).join(' | '))
ok("43 no '##' markdown marker in strings", !srcStripped.includes('##'))
ok("44 no '$$' display delimiter", !src.includes('$$'))
ok("45 no '**' markdown marker in strings", !srcStripped.includes('**'))
ok('46 no TODO / FIXME / placeholder', !/TODO|FIXME|placeholder/i.test(src))
const loneBs = [...src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((t) => !t.startsWith('\\u') && !t.startsWith('\\n') && !t.startsWith('\\t'))
ok('47 no lone backslash-letter (TeX double-backslashed)', loneBs.length === 0, loneBs.slice(0, 4).join(' '))
ok('48 inline $ pairs balanced', [...src.matchAll(/\$/g)].length % 2 === 0, String([...src.matchAll(/\$/g)].length))
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const warm = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
const retired = ['#2563eb', '#3b82f6', '#6366f1', '#1d4ed8', '#4f46e5', '#7c3aed', '#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const badHex = hexes.filter((h) => !warm.has(h))
ok('49 warm palette census (no strays; paper tint #fffdf5 allowed by spec)', badHex.length === 0, [...new Set(badHex)].slice(0, 6).join(','))
ok('50 no blue / indigo / retired hex', !retired.some((h) => src.toLowerCase().includes(h)))
ok('51 seat-B prefix only (no c6A/c6C/c6D/c6E, no f6/r6 bleed)', !['c6A', 'c6C', 'c6D', 'c6E', 'f6A', 'f6C', 'f6D', 'f6E', 'r6A', 'r6C', 'r6D', 'r6E'].some((p) => src.includes(p)))
for (const h of ['const c6B', 'const therm6BTxt', 'const therm6BWht', 'const therm6BLine', 'const therm6BArrow', 'const therm6BRect', 'const therm6BBadge', 'const therm6BSvg']) {
  ok(`52 helper defined: ${h}`, src.includes(h))
}
for (const n of ['F1', 'F2', 'F3', 'F4', 'F5', 'S1', 'S2', 'S3']) {
  const hits = text.split(n).length - 1
  ok(`53 figure ${n} named in caption AND prose (>= 2 content hits)`, hits >= 2, String(hits))
}

/* ---------- 7. the pin register (copied verbatim from the seat brief) ---------- */
const PINS = [
  // the air register
  '0.287', '1.005', '0.718', '1.4',
  // the four body reads
  '0.4977', '0.6966', '0.4619', '0.2347', '0.7784',
  // the water ladder
  '4.18', '353.15', '293.15',
  // the ledger, the drill census and the two-route volumes
  '138.6', '0.2630', '0.2086', '0.2642', '0.7549', '0.861', '0.3444',
  // the craft and the class names
  'relative pressure', 'incompressible', 'ideal gas',
  // the relations and the read shapes
  'T ds', 'TdS', 'air register', 'ln',
  // the state anchors
  '300 K', '500 kPa', '600 K',
]
let pin = 54
for (const p of PINS) ok(`${pin++} pin "${p}" present in rendered lesson`, text.includes(p))

/* ---------- report ---------- */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`TOTAL: ${pass} pass, ${fail} fail  (words=${words}, paras=${paras.length}, figures=${figs.length}+${withFigs.length}, quizKey=${quiz ? JSON.stringify(quiz.items.map((q: any) => q.answer)) : 'none'})`)
process.exit(fail > 0 ? 1 : 0)
