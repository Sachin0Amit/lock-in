import { countLessonWords } from '/home/z/my-project/src/data/library/types'
import { lessonTherm5A } from './part-therm5A'
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const ok = (name: string, cond: boolean, detail = '') => checks.push({ name, ok: !!cond, detail })
const l = lessonTherm5A
const src = await Bun.file(new URL('./part-therm5A.ts', import.meta.url).pathname).text()

ok('1 id', l.id === 'therm-kelvin-planck-clausius-equivalent', l.id)
ok('2 number', l.number === '5.1', l.number)
ok('3 title', l.title === 'Kelvin-Planck and Clausius, Equivalent', l.title)
ok('4 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
ok('5 concepts verbatim 7', JSON.stringify(l.concepts) === JSON.stringify(['thermal efficiency','Kelvin-Planck statement','Clausius statement','PMM2','the equivalence proof','coefficient of performance','heat pump']), l.concepts.join('|'))
ok('6 objectives >= 4', (l.objectives ?? []).length >= 4, String((l.objectives ?? []).length))
ok('7 prerequisites EXACT', JSON.stringify(l.prerequisites) === JSON.stringify(['therm-processes-and-cycles', 'therm-closed-system-energy-balance']), (l.prerequisites ?? []).join(','))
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
ok('15 >= 1 derivation steps >= 3', blocks.some((b: any) => b.kind === 'derivation' && b.steps.length >= 3), JSON.stringify(blocks.filter((b: any) => b.kind === 'derivation').map((b: any) => b.steps.length)))
ok('16 both derivations present (>= 2)', blocks.filter((b: any) => b.kind === 'derivation').length >= 2, String(blocks.filter((b: any) => b.kind === 'derivation').length))
ok('17 >= 1 example steps >= 3', blocks.some((b: any) => b.kind === 'example' && Array.isArray(b.steps) && b.steps.length >= 3), String(blocks.filter((b: any) => b.kind === 'example').map((b: any) => b.steps.length)))
ok('18 >= 1 table rows==head', blocks.some((b: any) => b.kind === 'table' && Array.isArray(b.rows) && b.rows.every((r: any) => r.length === b.head.length)))
const figs = blocks.filter((b: any) => b.kind === 'figure')
ok('19 body figures >= 4', figs.length >= 4, String(figs.length))
ok('20 every figure svg+caption>20', figs.every((b: any) => typeof b.svg === 'string' && b.svg.startsWith('<svg') && b.svg.endsWith('</svg>') && b.caption.length > 20))
ok('21 every svg role+aria', figs.every((b: any) => b.svg.includes('role="img"') && b.svg.includes('aria-label="')))

const quiz = blocks.find((b: any) => b.kind === 'quiz') as any
ok('22 quiz exists 5 items', !!quiz && quiz.items.length === 5)
ok('23 quiz 5 options each', !!quiz && quiz.items.every((q: any) => q.options.length === 5))
const KEY = [1, 3, 4, 3, 0]
ok('24 quiz KEY [1,3,4,3,0]', !!quiz && JSON.stringify(quiz.items.map((q: any) => q.answer)) === JSON.stringify(KEY), quiz ? JSON.stringify(quiz.items.map((q: any) => q.answer)) : '')
ok('25 explains > 40 each', !!quiz && quiz.items.every((q: any) => q.explain.length > 40), quiz ? quiz.items.map((q: any) => q.explain.length).join(',') : '')

const ex = blocks.find((b: any) => b.kind === 'exercises') as any
ok('26 exercises block exists', !!ex)
const allQ = ex ? ex.sets.flatMap((s: any) => s.questions) : []
ok('27 15 questions', allQ.length === 15, String(allQ.length))
const lv: Record<string, number> = {}
for (const s of ex ? ex.sets : []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
ok('28 census 2/3/3/3/2/2', ['L1','L2','L3','L4','L5','L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
ok('29 solutions arrays >= 2 + answers', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 3))
const withFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0)
ok('30 >= 3 exercises with figures', withFigs.length >= 3, String(withFigs.length))
ok('31 solution figures caption+svg', withFigs.every((q: any) => q.figures.every((f: any) => typeof f.caption === 'string' && f.svg.startsWith('<svg'))))

const svgAll = [...figs.map((b: any) => b.svg), ...withFigs.flatMap((q: any) => q.figures.map((f: any) => f.svg))]
ok('32 svg no raw $', svgAll.every((s) => !s.includes('$')), 'raw $ found')
ok('33 svg no caret', svgAll.every((s) => !/\^/.test(s)))
ok('34 svg no unescaped ampersand', svgAll.every((s) => !/&(?!(amp|lt|gt|quot);)/.test(s)))
ok('35 svg no blue/indigo strays', svgAll.every((s) => !/#(3b82f6|6366f1|1d4ed8|4f46e5)/i.test(s)))

const loneBs = [...src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((t) => !t.startsWith('\\u') && !t.startsWith('\\n') && !t.startsWith('\\t'))
ok('36 no lone backslash-letter in part source', loneBs.length === 0, loneBs.slice(0, 4).join(' '))
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const slate = new Set(['#1e293b','#334155','#64748b','#94a3b8','#e2e8f0','#059669','#2563eb','#7c3aed','#d97706','#dc2626','#ffffff'])
const retired = ['#3f6212','#365314','#6b7a72','#b45309','#9a6b2f','#4d7c0f','#1f5c4d','#123f35','#7c2d12','#9a3412','#fdf8ef','#f5eddd','#d8d2c2','#b9c6bd','#b9c4bd','#7c5a2e']
const badHex = hexes.filter((h) => (!slate.has(h) && !h.startsWith('#fffdf5')) || retired.includes(h))
ok('37 DLD slate census + paper tint only', badHex.length === 0, [...new Set(badHex)].slice(0, 5).join(','))
const capBad = [...src.matchAll(/caption: '([^']*)'/g)].map((m) => m[1]).filter((c) => /^Figure\s*\d/.test(c))
ok('38 no Figure-N caption prefixes', capBad.length === 0, capBad.slice(0, 2).join(' | '))
ok("39 no 'words' field on the lesson", !('words' in l))

const text = JSON.stringify(l)
const pins = ['500','250','0.5','600','1000','400','2/3','0.6667','2.5','3.5','28','20','8','4.0','3.0','37.5','80','120','30','200','1824','1850','PMM2','Kelvin','Clausius','COP']
let pinNo = 39
for (const p of pins) ok(`${++pinNo} pin "${p}" present`, text.includes(p))

// engine recomputation (engine wins over prose)
ok('66 honest engine QL = 250', 500 - 250 === 250)
ok('67 honest eta = 0.5', 250 / 500 === 0.5)
ok('68 QR = 1000', 600 + 400 === 1000)
ok('69 fridge COP = 2/3 = 0.6667', Math.round((400 / 600) * 1e4) / 1e4 === 0.6667)
ok('70 composite TH net = -400', 600 - 1000 === -400)
ok('71 composite work = 0', 600 - 600 === 0)
ok('72 converse W = 200 (eta 1/3)', 600 - 400 === 200 && Math.round((200 / 600) * 1e4) / 1e4 === 0.3333)
ok('73 single-reservoir eta = 1.0', 200 / 200 === 1.0)
ok('74 COP_R = 2.5', 20 / 8 === 2.5)
ok('75 QH = 28 and COP_HP = 3.5', 20 + 8 === 28 && 28 / 8 === 3.5)
ok('76 COP_HP = COP_R + 1', 2.5 + 1 === 3.5)
ok('77 reversed honest engine 2.0/1.0', 1 / 0.5 === 2.0 && 2.0 - 1 === 1.0)
ok('78 E2.1 W = 300, eta 37.5%', 800 - 500 === 300 && Math.round((300 / 800) * 1e4) / 1e4 === 0.375)
ok('79 E2.2 COP 3.0, QH 24', 18 / 6 === 3.0 && 18 + 6 === 24)
ok('80 E2.3 W 80, QL 120', 0.4 * 200 === 80 && 200 - 80 === 120)
ok('81 E3.1 QH at W = 10 is 35', 3.5 * 10 === 35)
ok('82 E3.3 4.0 / 3.0', 1 / 0.25 === 4.0 && 4.0 - 1 === 3.0)
ok('83 E4.3 3.0 / 2.0 / 20', 30 / 10 === 3.0 && 3.0 - 1 === 2.0 && 30 - 10 === 20)
ok('84 ceiling 600/300 = 50%', 1 - 300 / 600 === 0.5)

const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`words: ${words}`)
console.log(`TOTAL: ${pass} pass, ${fail} fail`)
process.exit(fail > 0 ? 1 : 0)
