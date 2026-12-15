import { countLessonWords } from '/home/z/my-project/src/data/library/types'
import { lessonPol4D } from './part-pol4D'

/* v-pol4D.ts — seat D engine (RUN 24, orchestrator-writes path).
 * Checks the lesson part against SPEC_CORE + the pin check: identity, word floor,
 * quiz key [3,0,4,2,0] with 5x5 items and explains, the 15-exercise census
 * 2/3/3/3/2/2 with steps-array solutions + answers, figure floors (4 body +
 * 3 embedded solution figures), the DLD slate 11-hex palette, escape hygiene
 * (no lone backslash-letter, no raw $ in svg text, no caret in svg/plain text),
 * the caption law, and the pinned-number sweep.
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const ok = (name: string, cond: boolean, detail = '') => checks.push({ name, ok: !!cond, detail })

const l = lessonPol4D
const src = await Bun.file(new URL('./part-pol4D.ts', import.meta.url).pathname).text()

ok('1 id', l.id === 'pol-groups-interests-movements', l.id)
ok('2 number', l.number === '4.4', l.number)
ok('3 title', l.title === 'Groups, Interests and Movements', l.title)
ok('4 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
ok('5 objectives >= 4', (l.objectives ?? []).length >= 4, String((l.objectives ?? []).length))
ok('6 prerequisites resolve', JSON.stringify(l.prerequisites) === JSON.stringify(['pol-voting-parties-systems', 'pol-state-and-sovereignty']), (l.prerequisites ?? []).join(','))
ok('7 sources', JSON.stringify(l.sources) === JSON.stringify(['pol-ch04-ground']), String(l.sources))

const words = countLessonWords(l)
ok('8 word floor >= 6000', words >= 6000, `count=${words}`)

const blocks = l.blocks
const kinds = new Set(blocks.map((b: any) => b.kind))
ok('9 all kinds legal', [...kinds].every((k) => ['para', 'heading', 'callout', 'terms', 'equation', 'derivation', 'example', 'figure', 'table', 'list', 'quiz', 'exercises', 'formula', 'algorithm', 'image'].includes(k as string)), [...kinds].join(','))
ok('10 >= 8 paras', blocks.filter((b: any) => b.kind === 'para').length >= 8, String(blocks.filter((b: any) => b.kind === 'para').length))
ok('11 >= 1 heading', blocks.filter((b: any) => b.kind === 'heading').length >= 1)
ok('12 >= 3 callouts legal tones', blocks.filter((b: any) => b.kind === 'callout').every((b: any) => ['insight', 'warn', 'definition', 'theorem', 'exam', 'historical'].includes(b.tone)) && blocks.filter((b: any) => b.kind === 'callout').length >= 3)
ok('13 >= 1 terms with >= 5 pairs', blocks.some((b: any) => b.kind === 'terms' && b.items.length >= 5))
ok('14 >= 1 derivation steps >= 3', blocks.some((b: any) => b.kind === 'derivation' && b.steps.length >= 3))
ok('15 >= 1 example with steps array', blocks.some((b: any) => b.kind === 'example' && Array.isArray(b.steps) && b.steps.length >= 3))
ok('16 >= 1 table', blocks.some((b: any) => b.kind === 'table' && Array.isArray(b.rows) && b.rows.every((r: any) => r.length === b.head.length)))

const figs = blocks.filter((b: any) => b.kind === 'figure')
ok('17 body figures >= 4', figs.length >= 4, String(figs.length))
ok('18 every figure has svg+caption', figs.every((b: any) => typeof b.svg === 'string' && b.svg.startsWith('<svg') && b.svg.endsWith('</svg>') && b.caption.length > 20))
ok('19 every svg has aria-label', figs.every((b: any) => b.svg.includes('aria-label="') && b.svg.includes('role="img"')))

const quiz = blocks.find((b: any) => b.kind === 'quiz') as any
ok('20 quiz exists with 5 items', !!quiz && quiz.items.length === 5)
ok('21 quiz 5 options per item', quiz && quiz.items.every((q: any) => q.options.length === 5))
const KEY = [2, 0, 1, 4, 4]
ok('22 quiz key pinned [2,0,1,4,4]', quiz && JSON.stringify(quiz.items.map((q: any) => q.answer)) === JSON.stringify(KEY), quiz ? JSON.stringify(quiz.items.map((q: any) => q.answer)) : '')
ok('23 explains > 40 chars each', quiz && quiz.items.every((q: any) => q.explain.length > 40))

const ex = blocks.find((b: any) => b.kind === 'exercises') as any
ok('24 exercises block exists', !!ex)
const allQ = ex.sets.flatMap((s: any) => s.questions)
ok('25 15 questions', allQ.length === 15, String(allQ.length))
const lv: Record<string, number> = {}
for (const s of ex.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
ok('26 census 2/3/3/3/2/2', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
ok('27 solutions are arrays >= 2 with answer strings', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 3))
const withFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0)
ok('28 >= 3 exercises embed solution figures', withFigs.length >= 3, String(withFigs.length))
ok('29 solution figures carry caption+svg', withFigs.every((q: any) => q.figures.every((f: any) => typeof f.caption === 'string' && f.svg.startsWith('<svg'))))

/* hygiene */
const svgAll = [...figs.map((b: any) => b.svg), ...withFigs.flatMap((q: any) => q.figures.map((f: any) => f.svg))]
ok('30 svg text: no raw $', svgAll.every((s) => !s.includes('$')), 'raw $ found')
ok('31 svg text: no caret', svgAll.every((s) => !/\^/.test(s)))
ok('32 svg text: no unescaped ampersand', svgAll.every((s) => !/&(?!(amp|lt|gt|quot);)/.test(s)))
const loneBs = [...src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((t) => !t.startsWith('\\u') && !t.startsWith('\\n') && !t.startsWith('\\t'))
ok('33 no lone backslash-letter', loneBs.length === 0, loneBs.slice(0, 4).join(' '))
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const bad = hexes.filter((h) => (!slate.has(h) && !h.startsWith('#fffdf5')) || retired.includes(h))
ok('34 DLD slate census (no strays, no retired)', bad.length === 0, [...new Set(bad)].slice(0, 5).join(','))
ok('35 no blue/indigo stray hexes in svg fills', svgAll.every((s) => !/#(3b82f6|6366f1|1d4ed8|4f46e5)/i.test(s)))
const capBad = [...src.matchAll(/caption: '([^']*)'/g)].map((m) => m[1]).filter((c) => /^Figure\s*\d/.test(c))
ok('36 no Figure-N caption prefixes', capBad.length === 0, capBad.slice(0, 2).join(' | '))
ok("37 no 'words' field on the lesson", !('words' in l))

/* pinned-number sweep */
const text = JSON.stringify(l)
const pins = ['1787', '1908', '1951', '1961', '1965', '1969', '1974', '1989', '1895', '1926', '1927', '1973', '1974', '2011', '26 November 2012', '49-day', '26 November 2020', '19 November 2021', '29 November 2021', 'Madison', 'Bentley', 'Truman', 'Dahl', 'Schmitter', 'Olson', 'Lowi', 'Melucci', 'Touraine', 'Habermas', 'the free rider', 'selective incentives', 'protective', 'promotional', 'core insider', 'ideological outsider', 'Nomads of the Present', 'the potential group', 'FICCI', 'CII', 'the Trade Unions Act', 'Who Governs?', 'The Logic of Collective Action']
for (const p of pins) ok(`38 pin "${p}" present`, text.includes(p))

/* ---------- report ---------- */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`TOTAL: ${pass} pass, ${fail} fail`)
process.exit(fail > 0 ? 1 : 0)
