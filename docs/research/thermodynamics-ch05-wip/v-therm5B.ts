import { countLessonWords } from '/home/z/my-project/src/data/library/types'
import { lessonTherm5B } from './part-therm5B'
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const ok = (name: string, cond: boolean, detail = '') => checks.push({ name, ok: !!cond, detail })
const l = lessonTherm5B
const src = await Bun.file(new URL('./part-therm5B.ts', import.meta.url).pathname).text()

ok('1 id', l.id === 'therm-reversibility-honest-census', l.id)
ok('2 number', l.number === '5.2', l.number)
ok('3 title', l.title === 'Reversibility and Its Honest Census', l.title)
ok('4 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
ok('5 concepts verbatim 7', JSON.stringify(l.concepts) === JSON.stringify(['reversible process','irreversibility','unrestrained expansion','finite-ΔT heat transfer','quasi-static process','energy quality','dissipation']), l.concepts.join('|'))
ok('6 objectives >= 4', (l.objectives ?? []).length >= 4, String((l.objectives ?? []).length))
ok('7 prerequisites EXACT', JSON.stringify(l.prerequisites) === JSON.stringify(['therm-kelvin-planck-clausius-equivalent', 'therm-closed-system-energy-balance']), (l.prerequisites ?? []).join(','))
ok('8 sources', JSON.stringify(l.sources) === JSON.stringify(['thermo-ch05-ground']), String(l.sources))

const words = countLessonWords(l)
ok('9 word floor >= 6000', words >= 6000, `count=${words}`)

const blocks = l.blocks
const kinds = new Set(blocks.map((b: any) => b.kind))
ok('10 all kinds legal', [...kinds].every((k) => ['para','heading','callout','terms','equation','derivation','example','figure','table','list','quiz','exercises','formula','algorithm','image'].includes(k as string)), [...kinds].join(','))
ok('11 >= 8 paras', blocks.filter((b: any) => b.kind === 'para').length >= 8, String(blocks.filter((b: any) => b.kind === 'para').length))
ok('12 >= 5 headings', blocks.filter((b: any) => b.kind === 'heading').length >= 5, String(blocks.filter((b: any) => b.kind === 'heading').length))
const calls = blocks.filter((b: any) => b.kind === 'callout')
ok('13 >= 4 callouts legal tones', calls.length >= 4 && calls.every((b: any) => ['insight','warn','definition','theorem','exam','historical'].includes(b.tone)), calls.map((b: any) => b.tone).join(','))
ok('14 >= 1 terms with >= 5 pairs', blocks.some((b: any) => b.kind === 'terms' && b.items.length >= 5), String(blocks.filter((b: any) => b.kind === 'terms').flatMap((b: any) => b.items).length))
ok('15 >= 1 derivation steps >= 3', blocks.some((b: any) => b.kind === 'derivation' && b.steps.length >= 3), String(blocks.filter((b: any) => b.kind === 'derivation').map((b: any) => b.steps.length)))
ok('16 >= 1 example steps >= 3', blocks.some((b: any) => b.kind === 'example' && Array.isArray(b.steps) && b.steps.length >= 3), String(blocks.filter((b: any) => b.kind === 'example').map((b: any) => b.steps.length)))
ok('17 >= 1 table rows==head', blocks.some((b: any) => b.kind === 'table' && Array.isArray(b.rows) && b.rows.every((r: any) => r.length === b.head.length)))
const figs = blocks.filter((b: any) => b.kind === 'figure')
ok('18 body figures >= 4', figs.length >= 4, String(figs.length))
ok('19 every figure svg+caption>20', figs.every((b: any) => typeof b.svg === 'string' && b.svg.startsWith('<svg') && b.svg.endsWith('</svg>') && b.caption.length > 20))
ok('20 every svg role+aria', figs.every((b: any) => b.svg.includes('role="img"') && b.svg.includes('aria-label="')))

const quiz = blocks.find((b: any) => b.kind === 'quiz') as any
ok('21 quiz exists 5 items', !!quiz && quiz.items.length === 5)
ok('22 quiz 5 options each', !!quiz && quiz.items.every((q: any) => q.options.length === 5))
const KEY = [1, 0, 2, 4, 2]
ok('23 quiz KEY [1,0,2,4,2]', !!quiz && JSON.stringify(quiz.items.map((q: any) => q.answer)) === JSON.stringify(KEY), quiz ? JSON.stringify(quiz.items.map((q: any) => q.answer)) : '')
ok('24 explains > 40 each', !!quiz && quiz.items.every((q: any) => q.explain.length > 40), quiz ? quiz.items.map((q: any) => q.explain.length).join(',') : '')

const ex = blocks.find((b: any) => b.kind === 'exercises') as any
ok('25 exercises block exists', !!ex)
const allQ = ex ? ex.sets.flatMap((s: any) => s.questions) : []
ok('26 15 questions', allQ.length === 15, String(allQ.length))
const lv: Record<string, number> = {}
for (const s of ex ? ex.sets : []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
ok('27 census 2/3/3/3/2/2', ['L1','L2','L3','L4','L5','L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
ok('28 solutions arrays >= 2 + answers', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 3))
const withFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0)
ok('29 >= 3 exercises with figures', withFigs.length >= 3, String(withFigs.length))
ok('30 solution figures caption+svg', withFigs.every((q: any) => q.figures.every((f: any) => typeof f.caption === 'string' && f.svg.startsWith('<svg'))))

const svgAll = [...figs.map((b: any) => b.svg), ...withFigs.flatMap((q: any) => q.figures.map((f: any) => f.svg))]
ok('31 svg no raw $', svgAll.every((s) => !s.includes('$')), 'raw $ found')
ok('32 svg no caret', svgAll.every((s) => !/\^/.test(s)))
ok('33 svg no unescaped ampersand', svgAll.every((s) => !/&(?!(amp|lt|gt|quot);)/.test(s)))
ok('34 svg no blue/indigo strays', svgAll.every((s) => !/#(3b82f6|6366f1|1d4ed8|4f46e5)/i.test(s)))

const loneBs = [...src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((t) => !t.startsWith('\\u') && !t.startsWith('\\n') && !t.startsWith('\\t'))
ok('35 no lone backslash-letter in part source', loneBs.length === 0, loneBs.slice(0, 4).join(' '))
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const slate = new Set(['#1e293b','#334155','#64748b','#94a3b8','#e2e8f0','#059669','#2563eb','#7c3aed','#d97706','#dc2626','#ffffff'])
const retired = ['#3f6212','#365314','#6b7a72','#b45309','#9a6b2f','#4d7c0f','#1f5c4d','#123f35','#7c2d12','#9a3412','#fdf8ef','#f5eddd','#d8d2c2','#b9c6bd','#b9c4bd','#7c5a2e']
const badHex = hexes.filter((h) => (!slate.has(h) && !h.startsWith('#fffdf5')) || retired.includes(h))
ok('36 DLD slate census + paper tint only', badHex.length === 0, [...new Set(badHex)].slice(0, 5).join(','))
const capBad = [...src.matchAll(/caption: '([^']*)'/g)].map((m) => m[1]).filter((c) => /^Figure\s*\d/.test(c))
ok('37 no Figure-N caption prefixes', capBad.length === 0, capBad.slice(0, 2).join(' | '))
ok("38 no 'words' field on the lesson", !('words' in l))

const text = JSON.stringify(l)
const pins = ['20.9','320.9','0.98','15','0.718','70%','50%','25%','6.25','2.5','17.5','62.5','45%','350','300','400','600','1000','0.625','unrestrained','quasi-static','irreversib']
let pinNo = 38
for (const p of pins) ok(`${++pinNo} pin "${p}" present`, text.includes(p))

// engine recomputation (engine wins over prose)
ok('61 paddle dT recomputed = 20.9', Math.round((15 / 0.718) * 10) / 10 === 20.9, String(15 / 0.718))
ok('62 final T = 320.9', Math.abs(300 + 15 / 0.718 - 320.9) < 0.05, String(300 + 15 / 0.718))
ok('63 reversal Wmax = 0.98', Math.round(15 * (1 - 300 / 320.9) * 100) / 100 === 0.98, String(15 * (1 - 300 / 320.9)))
ok('64 ceiling 800/300 = 0.625', Math.round((1 - 300 / 800) * 1000) / 1000 === 0.625)
ok('65 gap = 17.5 points (0.175)', Math.round((0.625 - 0.45) * 1000) / 1000 === 0.175)
ok('66 ladder fractions', [1000, 600, 400, 320].map((t) => Math.round((1 - 300 / t) * 1e4) / 1e4).join(',') === '0.7,0.5,0.25,0.0625')
ok('67 per-100 kJ ladder', [1000, 600, 400, 320].map((t) => Math.round(100 * (1 - 300 / t) * 100) / 100).join(',') === '70,50,25,6.25')
ok('68 finite-dT forfeit = 2.5', 10 * (1 - 300 / 400) === 2.5)
ok('69 mixing = 350 K', (300 + 400) / 2 === 350)
ok('70 quiz explains count sanity', !!quiz && quiz.items.every((q: any) => q.options.every((o: any) => typeof o === 'string' && o.length > 0)))

const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`words: ${words}`)
console.log(`TOTAL: ${pass} pass, ${fail} fail`)
process.exit(fail > 0 ? 1 : 0)
