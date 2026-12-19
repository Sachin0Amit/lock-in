import { countLessonWords } from '/home/z/my-project/src/data/library/types'
import { lessonPol5C } from './part-pol5C'
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const ok = (name: string, cond: boolean, detail = '') => checks.push({ name, ok: !!cond, detail })
const l = lessonPol5C
const src = await Bun.file(new URL('./part-pol5C.ts', import.meta.url).pathname).text()
ok('1 id', l.id === 'pol-american-democracy-branches', l.id)
ok('2 number', l.number === '5.3', l.number)
ok('3 title', l.title === 'Foundations of American Democracy and the Branches of Government', l.title)
ok('4 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
ok('5 objectives >= 4', (l.objectives ?? []).length >= 4, String((l.objectives ?? []).length))
ok('6 prerequisites', JSON.stringify(l.prerequisites) === JSON.stringify(['pol-state-and-sovereignty', 'pol-regimes-census']), (l.prerequisites ?? []).join(','))
ok('7 sources', JSON.stringify(l.sources) === JSON.stringify(['pol-ch05-ground']), String(l.sources))
const words = countLessonWords(l)
ok('8 word floor >= 6000', words >= 6000, `count=${words}`)
const blocks = l.blocks
const kinds = new Set(blocks.map((b: any) => b.kind))
ok('9 all kinds legal', [...kinds].every((k) => ['para','heading','callout','terms','equation','derivation','example','figure','table','list','quiz','exercises','formula','algorithm','image'].includes(k as string)), [...kinds].join(','))
ok('10 >= 8 paras', blocks.filter((b: any) => b.kind === 'para').length >= 8, String(blocks.filter((b: any) => b.kind === 'para').length))
ok('11 >= 5 headings', blocks.filter((b: any) => b.kind === 'heading').length >= 5)
ok('12 >= 4 callouts legal tones', blocks.filter((b: any) => b.kind === 'callout').every((b: any) => ['insight','warn','definition','theorem','exam','historical'].includes(b.tone)) && blocks.filter((b: any) => b.kind === 'callout').length >= 4)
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
const KEY = [2, 4, 3, 3, 0]
ok('22 quiz key pinned [2,4,3,3,0]', quiz && JSON.stringify(quiz.items.map((q: any) => q.answer)) === JSON.stringify(KEY), quiz ? JSON.stringify(quiz.items.map((q: any) => q.answer)) : '')
ok('23 explains > 40 chars each', quiz && quiz.items.every((q: any) => q.explain.length > 40))
const ex = blocks.find((b: any) => b.kind === 'exercises') as any
ok('24 exercises block exists', !!ex)
const allQ = ex.sets.flatMap((s: any) => s.questions)
ok('25 15 questions', allQ.length === 15, String(allQ.length))
const lv: Record<string, number> = {}
for (const s of ex.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
ok('26 census 2/3/3/3/2/2', ['L1','L2','L3','L4','L5','L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
ok('27 solutions are arrays >= 2 with answer strings', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 3))
const withFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0)
ok('28 >= 3 exercises embed solution figures', withFigs.length >= 3, String(withFigs.length))
ok('29 solution figures carry caption+svg', withFigs.every((q: any) => q.figures.every((f: any) => typeof f.caption === 'string' && f.svg.startsWith('<svg'))))
const svgAll = [...figs.map((b: any) => b.svg), ...withFigs.flatMap((q: any) => q.figures.map((f: any) => f.svg))]
ok('30 svg text: no raw $', svgAll.every((s) => !s.includes('$')), 'raw $ found')
ok('31 svg text: no caret', svgAll.every((s) => !/\^/.test(s)))
ok('32 svg text: no unescaped ampersand', svgAll.every((s) => !/&(?!(amp|lt|gt|quot);)/.test(s)))
const loneBs = [...src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((t) => !t.startsWith('\\u') && !t.startsWith('\\n') && !t.startsWith('\\t'))
ok('33 no lone backslash-letter', loneBs.length === 0, loneBs.slice(0, 4).join(' '))
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const slate = new Set(['#1e293b','#334155','#64748b','#94a3b8','#e2e8f0','#059669','#2563eb','#7c3aed','#d97706','#dc2626','#ffffff'])
const retired = ['#3f6212','#365314','#6b7a72','#b45309','#9a6b2f','#4d7c0f','#1f5c4d','#123f35','#7c2d12','#9a3412','#fdf8ef','#f5eddd','#d8d2c2','#b9c6bd','#b9c4bd','#7c5a2e']
const bad = hexes.filter((h) => (!slate.has(h) && !h.startsWith('#fffdf5')) || retired.includes(h))
ok('34 DLD slate census (no strays, no retired)', bad.length === 0, [...new Set(bad)].slice(0, 5).join(','))
ok('35 no blue/indigo stray hexes in svg fills', svgAll.every((s) => !/#(3b82f6|6366f1|1d4ed8|4f46e5)/i.test(s)))
const capBad = [...src.matchAll(/caption: '([^']*)'/g)].map((m) => m[1]).filter((c) => /^Figure\s*\d/.test(c))
ok('36 no Figure-N caption prefixes', capBad.length === 0, capBad.slice(0, 2).join(' | '))
ok("37 no 'words' field on the lesson", !('words' in l))
const text = JSON.stringify(l)
const pins = ['1748','1689','1755','1776','15 November 1777','1 March 1781','1202','Shays','115 days','55 delegates','39 signed','Rhode Island','85 essays','Publius','Hamilton 51','Madison 29','Jay 5','9 of 13','7 December 1787','21 June 1788','4 March 1789','89-79','30-27','12 amendments proposed','15 December 1791','811 days','27 amendments','202 years, 225 days','7 May 1992','11,000','33 passed Congress','435','100','6-year','538','270','23rd Amendment','9 justices','1869','veto','2/3','impeachment','judicial review','Marbury','1803','10th Amendment','McCulloch','1819','power to tax involves the power to destroy','Gibbons','Ogden','1824','Lopez','1995','Federalist 10','Federalist 51','If men were angels','Federalist 70','Federalist 78','Brutus','Robert Yates','Letter from Birmingham Jail','1963','necessary-and-proper','supremacy clause']
for (const p of pins) ok(`38 pin "${p}" present`, text.includes(p))
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`TOTAL: ${pass} pass, ${fail} fail`)
process.exit(fail > 0 ? 1 : 0)
