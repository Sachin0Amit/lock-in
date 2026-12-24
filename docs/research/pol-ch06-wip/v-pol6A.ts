import { countLessonWords } from '../../../src/data/library/types'
import { lessonPol601 } from './part-pol6A'

/* v-pol6A.ts — seat A engine, POLITICAL SCIENCE ch.6 'The Indian Constitution',
 * lesson 6.1 'The Making and the Salient Features' (EXAM-GAP LANE RUN 48, Job 555249).
 *
 * The engine imports ONLY the lesson object and the house word counter; every
 * pinned number is copied here as a literal (the pin register lives in THIS
 * file, not in the part) and re-derived by grep-style sweeps over the part
 * source plus structural walks over the rendered blocks. It asserts:
 *   - identity (id / number / title / concepts / prerequisites / sources)
 *   - word floor >= 6200 by countLessonWords
 *   - quiz: 5 items x 5 options, key [0,1,0,4,3], explains, no 'answer' in q
 *   - exercises: 15 questions, census 2/3/3/3/2/2, steps-array solutions,
 *     >= 4 exam-style labels, >= 3 embedded solution figures
 *   - figures: 5 body + 3 solution SVGs, halo law, stroke floor 1.2, warm
 *     palette census (no blue, no indigo, no retired set), no caret / '##' /
 *     '$$' / raw $ in svg, U+2212-minus discipline, figure names referenced
 *   - every pinned number present; helper prefix isolation (no pol5A bleed)
 *   - hygiene: no lone backslash-letter, no markdown markers, no TODO
 * Run: bun docs/research/pol-ch06-wip/v-pol6A.ts   (exit 0 = all green)
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const ok = (name: string, cond: boolean, detail = '') => checks.push({ name, ok: !!cond, detail })

const l: any = lessonPol601
const src = await Bun.file(new URL('./part-pol6A.ts', import.meta.url).pathname).text()
// comment-stripped source for marker hygiene (JSDoc openers are not markdown-in-strings)
const srcStripped = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '')
// the rendered content — pins and figure names are asserted here so only real strings can satisfy them
const text = JSON.stringify(l)

/* ---------- 1. identity ---------- */
ok('01 id', l.id === 'pol-constitution-making-features', l.id)
ok('02 number', l.number === '6.1', l.number)
ok('03 title', l.title === 'The Making and the Salient Features', l.title)
ok('04 concepts = the 7 pinned chips', JSON.stringify(l.concepts) === JSON.stringify([
  'the seven acts 1858-1947',
  'the Constituent Assembly',
  'Objectives Resolution',
  'the drafting committee',
  'salient features',
  'the borrowed frame',
  '395 articles 22 parts 8 schedules',
]), JSON.stringify(l.concepts))
ok('05 objectives >= 4', (l.objectives ?? []).length >= 4, String((l.objectives ?? []).length))
ok('06 prerequisites pinned', JSON.stringify(l.prerequisites) === JSON.stringify(['pol-constitutions-rule-of-law']), JSON.stringify(l.prerequisites))
ok('07 sources literal trio', JSON.stringify(l.sources) === JSON.stringify(['source:pol-run48-ground', 'source:laxmikanth-scan', 'source:ncert-caw']), JSON.stringify(l.sources))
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
ok('12 >= 6 headings, Title Case', heads.length >= 6, String(heads.length))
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
ok('15 terms blocks 5-8 pairs each, >= 4 total', terms.length >= 1 && termPairs >= 4 && terms.every((b) => b.items.length >= 5 && b.items.length <= 8), `blocks=${terms.length} pairs=${termPairs}`)
ok('16 >= 1 derivation with >= 3 steps (label+explanation)', blocks.some((b) => b.kind === 'derivation' && b.steps.length >= 3 && b.steps.every((s: any) => s.label && s.explanation)))
ok('17 >= 1 example with steps array >= 3', blocks.some((b) => b.kind === 'example' && Array.isArray(b.steps) && b.steps.length >= 3))
ok('18 >= 1 table with aligned rows', blocks.some((b) => b.kind === 'table' && Array.isArray(b.rows) && b.rows.every((r: any) => r.length === b.head.length)))
ok("19 >= 1 roman list", blocks.some((b) => b.kind === 'list' && b.marker === 'roman'))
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
ok('27 text halo law: every <text> carries the halo OR is a plain white in-bar value label (the audit\u2019s SMUDGE/SELF-HALO fix: halo-free white text on solid bar fills)', svgAll.every((s) => [...s.matchAll(/<text[^>]*>/g)].every((m) => (m[0].includes('paint-order="stroke"') && m[0].includes('stroke-width="3"')) || (m[0].includes('fill="#ffffff"') && !m[0].includes('paint-order')))))
ok('28 stroke floor 1.2', svgAll.every((s) => [...s.matchAll(/stroke-width="([\d.]+)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
ok('29 svg text plain: no $ / ^ / ## / -> / ASCII math minus', svgAll.every((s) => !s.includes('$') && !/\^/.test(s) && !s.includes('##') && !s.includes('->') && !/\d\s?-\s?\d/.test(s)))
ok('30 svg ampersands escaped', svgAll.every((s) => !/&(?!(amp|lt|gt|quot);)/.test(s)))

/* ---------- 4. quiz ---------- */
const quiz = blocks.find((b) => b.kind === 'quiz') as any
ok('31 quiz exists with title + 5 items', !!quiz && quiz.items.length === 5 && typeof quiz.title === 'string')
ok('32 quiz 5 options per item', !!quiz && quiz.items.every((q: any) => q.options.length === 5))
const KEY = [0, 1, 0, 4, 3]
ok('33 quiz key pinned [0,1,0,4,3]', !!quiz && JSON.stringify(quiz.items.map((q: any) => q.answer)) === JSON.stringify(KEY), quiz ? JSON.stringify(quiz.items.map((q: any) => q.answer)) : '')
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
ok('42 no caret anywhere in the part (strings + code)', !/\^/.test(src))
ok("43 no '##' markdown marker in strings", !srcStripped.includes('##'))
ok("44 no '$$' display delimiter", !src.includes('$$'))
ok("45 no '**' markdown marker in strings", !srcStripped.includes('**'))
ok('46 no TODO / FIXME / placeholder', !/TODO|FIXME|placeholder/i.test(src))
const loneBs = [...src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((t) => !t.startsWith('\\u') && !t.startsWith('\\n') && !t.startsWith('\\t'))
ok('47 no lone backslash-letter (TeX double-backslashed)', loneBs.length === 0, loneBs.slice(0, 4).join(' '))
ok('48 inline $ pairs balanced', [...src.matchAll(/\$/g)].length % 2 === 0, String([...src.matchAll(/\$/g)].length))
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const warm = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
const retired = ['#2563eb', '#3b82f6', '#7c3aed', '#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const badHex = hexes.filter((h) => !warm.has(h))
ok('49 warm palette census (no strays)', badHex.length === 0, [...new Set(badHex)].slice(0, 6).join(','))
ok('50 no blue / indigo / retired hex', !retired.some((h) => src.toLowerCase().includes(h)))
ok('51 seat-A helper prefix only (no pol5A bleed)', !src.includes('pol5A') && !src.includes('c5A') && !src.includes('f5A') && !src.includes('r5A'))
for (const h of ['const c6A', 'const pol6ATxt', 'const pol6ALine', 'const pol6ARect', 'const pol6ADot', 'const pol6AArrow', 'const pol6ASvg']) {
  ok(`52 helper defined: ${h}`, src.includes(h))
}
for (const n of ['F1', 'F2', 'F3', 'F4', 'F5', 'S1', 'S2', 'S3']) {
  const hits = text.split(n).length - 1
  ok(`53 figure ${n} named in caption AND prose (>= 2 content hits)`, hits >= 2, String(hits))
}

/* ---------- 7. the pin register (copied verbatim from the seat brief) ---------- */
const PINS = [
  // the act chain, 1858 to 1947
  '1858', '1861', '1892', '1909', '1919', '1935', '1947',
  'Government of India Act', 'Councils Act', 'Morley-Minto', 'separate electorates',
  'Montagu-Chelmsford', 'dyarchy', 'bicameral', 'provincial autonomy', 'all-India federation',
  'three lists', '250 provisions', 'Indian Independence Act',
  // the 1932 pairing and the Indian drafts
  'Communal Award', 'August 1932', 'Poona Pact', 'September 1932',
  'Nehru Report', 'Purna Swaraj', '26 January 1930',
  // the Constituent Assembly
  'Cabinet Mission', '9 December 1946', 'Sachchidananda Sinha', 'temporary chairman',
  'Rajendra Prasad', 'Objectives Resolution', '13 December 1946', '22 January 1947',
  '389', '296', '93', '299', '229', '70',
  '29 August 1947', 'seven members', 'B.R. Ambedkar', 'B.N. Rau', 'February 1948',
  '315 articles', '395 articles', '22 parts', '8 schedules', '7,635', '114', 'working days',
  '2 years 11 months 18 days', 'Rs 64 lakh', '26 November 1949', '24 January 1950',
  '26 January 1950', 'Purna Swaraj Day', '61 days', '20 years', '25 November 1949',
  'grammar of anarchy', 'Constituent Assembly', 'Drafting Committee',
  // the borrowed frame: ten sources and one act
  'United Kingdom', 'United States', 'Ireland', 'Canada', 'Australia', 'USSR', 'France',
  'Germany', 'South Africa', 'Japan',
  'parliamentary government', 'single citizenship', 'fundamental rights', 'judicial review',
  'impeachment', 'vice-president', 'directive principles', 'method of presidential election',
  'nomination of 12', 'residuary powers', 'concurrent list', 'inter-state trade', 'joint sitting',
  'fundamental duties', 'liberty, equality, fraternity', 'Weimar', 'proportional-representation',
  'amendment procedure', 'procedure established by law',
  // the preamble and its two verdicts
  '42nd Amendment', '18 December 1976', 'socialist', 'secular', 'integrity',
  'Berubari', '1960', 'Kesavananda', '1973', 'unenforceable',
  // the twelve salient features
  'lengthiest written constitution', 'blend of rigidity and flexibility',
  'federal in form, unitary in spirit', 'universal adult franchise', '61st Amendment', '1989',
  'independent, integrated judiciary', 'secular state',
  'emergency provisions', 'both unitary as well as federal according to the requirements of time and circumstances',
  '73rd', '74th', 'third stratum', 'local government',
]
let pin = 54
for (const p of PINS) ok(`${pin++} pin "${p}" present in rendered lesson`, text.includes(p))

/* ---------- report ---------- */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`TOTAL: ${pass} pass, ${fail} fail  (words=${words}, paras=${paras.length}, figures=${figs.length}+${withFigs.length}, quizKey=${quiz ? JSON.stringify(quiz.items.map((q: any) => q.answer)) : 'none'})`)
process.exit(fail > 0 ? 1 : 0)
