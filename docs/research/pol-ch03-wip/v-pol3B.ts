import { countLessonWords } from '/home/z/my-project/src/data/library/types'
import { lessonPol3B } from './part-pol3B'

/* v-pol3B.ts — seat B engine (RUN 19, orchestrator-writes path).
 * Checks the lesson part against SPEC_CORE + spec-pol3B: identity, word floor,
 * quiz key [4,0,2,1,4] with 5x5 items and explains, the 15-exercise census
 * 2/3/3/3/2/2 with steps-array solutions + answers, figure floors (4 body +
 * 3 embedded solution figures), the DLD slate 11-hex palette, escape hygiene
 * (no lone backslash-letter, no raw $ in svg text, no caret in svg/quiz/plain
 * text), the caption law, and the pinned-number sweep for 3.2.
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const ok = (name: string, cond: boolean, detail = '') => checks.push({ name, ok: !!cond, detail })

const l = lessonPol3B
const src = await Bun.file(new URL('./part-pol3B.ts', import.meta.url).pathname).text()

ok('1 id', l.id === 'pol-socialism-and-its-variants', l.id)
ok('2 number', l.number === '3.2', l.number)
ok('3 title', l.title === 'Socialism and Its Variants', l.title)
ok('4 concepts 6-8', l.concepts.length >= 6 && l.concepts.length <= 8, String(l.concepts.length))
ok('5 objectives >= 5', (l.objectives ?? []).length >= 5, String((l.objectives ?? []).length))
ok('6 prerequisites resolve in-book', (l.prerequisites ?? []).join(',') === 'pol-equality-social-justice,pol-state-and-sovereignty', (l.prerequisites ?? []).join(','))
ok('7 sources', JSON.stringify(l.sources) === JSON.stringify(['pol-ch03-ground']), String(l.sources))

const words = countLessonWords(l)
ok('8 word floor >= 6000', words >= 6000, `count=${words}`)

const blocks = l.blocks
const kinds = new Set(blocks.map((b: any) => b.kind))
ok('9 all kinds legal', [...kinds].every((k) => ['para', 'heading', 'callout', 'terms', 'equation', 'derivation', 'example', 'figure', 'table', 'list', 'quiz', 'exercises', 'formula', 'algorithm', 'image'].includes(k as string)), [...kinds].join(','))
ok('10 >= 8 paras', blocks.filter((b: any) => b.kind === 'para').length >= 8, String(blocks.filter((b: any) => b.kind === 'para').length))
ok('11 >= 5 headings', blocks.filter((b: any) => b.kind === 'heading').length >= 5, String(blocks.filter((b: any) => b.kind === 'heading').length))
const callouts = blocks.filter((b: any) => b.kind === 'callout')
ok('12 >= 3 callouts legal tones', callouts.every((b: any) => ['insight', 'warn', 'definition', 'theorem', 'exam', 'historical'].includes(b.tone)) && callouts.length >= 3, String(callouts.length))
ok('12b the five working tones all appear', ['definition', 'insight', 'warn', 'exam', 'historical'].every((t) => callouts.some((b: any) => b.tone === t)), callouts.map((b: any) => b.tone).join(','))
const termsBlocks = blocks.filter((b: any) => b.kind === 'terms')
ok('13 >= 1 terms with >= 5 pairs', termsBlocks.some((b: any) => b.items.length >= 5), termsBlocks.map((b: any) => String(b.items.length)).join(','))
ok('13b every terms block >= 5 pairs', termsBlocks.length > 0 && termsBlocks.every((b: any) => b.items.length >= 5))
const derivs = blocks.filter((b: any) => b.kind === 'derivation')
ok('14 >= 1 derivation steps >= 3', derivs.some((b: any) => b.steps.length >= 3), String(derivs.length))
ok('14b derivation carries a result string', derivs.every((b: any) => typeof b.result === 'string' && b.result.length > 20))
const examples = blocks.filter((b: any) => b.kind === 'example')
ok('15 >= 1 example with steps array >= 3', examples.some((b: any) => Array.isArray(b.steps) && b.steps.length >= 3), String(examples.length))
ok('15b >= 2 worked examples', examples.length >= 2, String(examples.length))
const tables = blocks.filter((b: any) => b.kind === 'table')
ok('16 tables head + equal rows', tables.every((b: any) => Array.isArray(b.rows) && b.rows.every((r: any) => r.length === b.head.length)) && tables.length >= 1, String(tables.length))
ok('16b the variants table has 5 variant rows', tables.some((b: any) => b.rows.length >= 5 && b.head.length === 4))
ok('17 callouts use title+text shape', callouts.every((b: any) => typeof b.title === 'string' && typeof b.text === 'string'))

const figs = blocks.filter((b: any) => b.kind === 'figure')
ok('18 body figures >= 4', figs.length >= 4, String(figs.length))
ok('19 every figure has svg+caption', figs.every((b: any) => typeof b.svg === 'string' && b.svg.startsWith('<svg') && b.svg.endsWith('</svg>') && b.caption.length > 20))
ok('20 every svg has aria-label', figs.every((b: any) => b.svg.includes('aria-label="') && b.svg.includes('role="img"')))

const quiz = blocks.find((b: any) => b.kind === 'quiz') as any
const qOK = (fn: (q: any) => boolean) => !!quiz && Array.isArray(quiz.items) && quiz.items.every(fn)
ok('21 quiz exists with 5 items', !!quiz && Array.isArray(quiz.items) && quiz.items.length === 5, quiz ? String(quiz.items?.length) : 'missing')
ok('22 quiz 5 options per item', qOK((q: any) => Array.isArray(q.options) && q.options.length === 5))
const KEY = [4, 0, 2, 1, 4]
ok('23 quiz key pinned [4,0,2,1,4]', qOK((q: any) => typeof q.answer === 'number') && JSON.stringify(quiz.items.map((q: any) => q.answer)) === JSON.stringify(KEY), quiz?.items ? JSON.stringify(quiz.items.map((q: any) => q.answer)) : 'missing')
ok('24 explains > 40 chars each', qOK((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
ok('24b explains walk the wrong options by index', qOK((q: any) => (q.explain.match(/\((\d)\)/g) ?? []).length >= 2))

const ex = blocks.find((b: any) => b.kind === 'exercises') as any
ok('25 exercises block exists', !!ex)
const allQ: any[] = ex && Array.isArray(ex.sets) ? ex.sets.flatMap((s: any) => s.questions ?? []) : []
ok('26 15 questions', allQ.length === 15, String(allQ.length))
const lv: Record<string, number> = {}
if (ex && Array.isArray(ex.sets)) for (const s of ex.sets) lv[s.level] = (lv[s.level] ?? 0) + (s.questions?.length ?? 0)
ok('27 census 2/3/3/3/2/2', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
ok('27b six sets, levels L1..L6', !!ex && Array.isArray(ex.sets) && ex.sets.length === 6 && ex.sets.map((s: any) => s.level).join(',') === 'L1,L2,L3,L4,L5,L6')
ok('28 solutions are arrays >= 2 with answer strings', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 3))
ok('28b solution chains carry the Sol.-law connectives', allQ.every((q: any) => ['Start', 'Take', 'State', 'Now', 'Observe', 'Hence', 'Thus', 'So', 'Check', 'Re-read', 'Compute', 'Construct', 'Seek', 'Defend', 'Price', 'Together', 'The', 'Ask', 'Run', 'Split', 'Walk', 'Sort', 'Classify', 'Read', 'Name', 'Derive', 'Repair', 'Rule', 'Place', 'Reconstruct', 'Design', 'Argue', 'Write', 'Set', 'Apply', 'Mark', 'Subtract'].some((w) => (q.solution[0] as string).startsWith(w))))
const withFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0)
ok('29 >= 3 exercises embed solution figures', withFigs.length >= 3, String(withFigs.length))
ok('30 solution figures carry caption+svg', withFigs.every((q: any) => q.figures.every((f: any) => typeof f.caption === 'string' && f.svg.startsWith('<svg'))))

/* hygiene */
const svgAll = [...figs.map((b: any) => b.svg), ...withFigs.flatMap((q: any) => q.figures.map((f: any) => f.svg))]
ok('31 svg text: no raw $', svgAll.every((s) => !s.includes('$')), 'raw $ found')
ok('32 svg text: no caret', svgAll.every((s) => !/\^/.test(s)))
ok('33 svg text: no unescaped ampersand', svgAll.every((s) => !/&(?!(amp|lt|gt|quot);)/.test(s)))
const loneBs = [...src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((t) => !t.startsWith('\\u') && !t.startsWith('\\n') && !t.startsWith('\\t'))
ok('34 no lone backslash-letter', loneBs.length === 0, loneBs.slice(0, 4).join(' '))
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const bad = hexes.filter((h) => (!slate.has(h) && !h.startsWith('#fffdf5')) || retired.includes(h))
ok('35 DLD slate census (no strays, no retired)', bad.length === 0, [...new Set(bad)].slice(0, 5).join(','))
ok('36 no blue/indigo plain words in svg fills', svgAll.every((s) => !/#(3b82f6|6366f1|1d4ed8|4f46e5)/i.test(s)))
const capBad = [...src.matchAll(/caption: '([^']*)'/g)].map((m) => m[1]).filter((c) => /^Figure\s*\d/.test(c))
ok('37 no Figure-N caption prefixes', capBad.length === 0, capBad.slice(0, 2).join(' | '))
ok("38 no 'words' field on the lesson", !('words' in l))
const plainFields = JSON.stringify({
  concepts: l.concepts, objectives: l.objectives,
  quizText: quiz?.items ? quiz.items.map((q: any) => [q.q, q.options, q.explain]) : [],
  caps: figs.map((b: any) => b.caption),
  tables: tables.map((b: any) => [...b.head, ...b.rows.flat()]),
})
ok('38b no caret in plain fields', !/\^/.test(plainFields))
ok('38c quiz fields carry no raw $', qOK((q: any) => !(q.q + q.options.join('') + q.explain).includes('$')))

/* pinned-number sweep — spec-B pins */
const text = JSON.stringify(l)
const pins = [
  '1813', '1821', '1808', '1840', '1848', '1867', '1875', '1884', '1889', '1891', '1899', '1917', '1918', '1959', '1995', '2026',
  '178 years', '159 years', '19 years', '5 years', '50 years', '51 years', '68 years', '77 years', '13 days',
  '8 − 4 = 4', '4/8 = 0.5', '50%',
  'From each according to his ability', 'according to his work', 'according to his needs',
  'a census of three', 'counts two phases',
  '25 October', '7 November',
  'Saint-Simon', 'Fourier', 'Owen', 'the phalanstery', 'New Lanark', 'A New View of Society', 'the Industrial System', 'the Four Movements',
  '1760-1825', '1772-1837', '1771-1858', '1809-1865', '1818-1883', '1820-1895', '1850-1932', '1870-1924',
  'Property is theft', 'What Is Property?',
  'the Communist Manifesto', 'Das Kapital', 'the Gotha Programme', 'Critique of the Gotha Programme',
  'Evolutionary Socialism', 'Erfurt Programme', 'Bad Godesberg', 'Clause IV', 'Fabian Society', 'the Second International',
  'State and Revolution', 'democratic centralism', 'the vanguard party', 'surplus value', 'historical materialism', 'superstructure', 'the labour theory of value', 'the dictatorship of the proletariat',
]
let pinIdx = 39
for (const p of pins) ok(`${pinIdx++} pin "${p}" present`, text.includes(p))

/* the sweep computes, not asserts: gap arithmetic recomputed here */
ok(`${pinIdx++} arithmetic 1848→1867 = 19`, 1867 - 1848 === 19)
ok(`${pinIdx++} arithmetic 1848→2026 = 178`, 2026 - 1848 === 178)
ok(`${pinIdx++} arithmetic 1867→2026 = 159`, 2026 - 1867 === 159)
ok(`${pinIdx++} arithmetic 1848→1899 = 51`, 1899 - 1848 === 51)
ok(`${pinIdx++} arithmetic 1884→1889 = 5`, 1889 - 1884 === 5)
ok(`${pinIdx++} arithmetic 1891→1959 = 68`, 1959 - 1891 === 68)
ok(`${pinIdx++} arithmetic 1918→1995 = 77`, 1995 - 1918 === 77)
ok(`${pinIdx++} arithmetic 1867→1917 = 50`, 1917 - 1867 === 50)
ok(`${pinIdx++} arithmetic surplus 8−4 = 4`, 8 - 4 === 4)
ok(`${pinIdx++} arithmetic 4/8 = 0.5 = 50%`, 4 / 8 === 0.5 && (4 / 8) * 100 === 50)
ok(`${pinIdx++} arithmetic 10-hour recompute 6/10 = 60%`, (10 - 4) / 10 === 0.6 && (10 - 4) / 10 * 100 === 60)
ok(`${pinIdx++} arithmetic OS/NS slip 25 Oct → 7 Nov = 13 days`, (31 - 25) + 7 === 13)

/* ---------- report ---------- */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`TOTAL: ${pass} pass, ${fail} fail`)
process.exit(fail > 0 ? 1 : 0)
