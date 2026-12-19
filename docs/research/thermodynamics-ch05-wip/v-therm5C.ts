import { countLessonWords } from '/home/z/my-project/src/data/library/types'
import { lessonTherm5C } from './part-therm5C'
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const ok = (name: string, cond: boolean, detail = '') => checks.push({ name, ok: !!cond, detail })
const l = lessonTherm5C
const src = await Bun.file(new URL('./part-therm5C.ts', import.meta.url).pathname).text()

ok('1 id', l.id === 'therm-carnot-ceiling', l.id)
ok('2 number', l.number === '5.3', l.number)
ok('3 title', l.title === 'The Carnot Ceiling', l.title)
ok('4 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
ok('5 concepts verbatim 8', JSON.stringify(l.concepts) === JSON.stringify(['Carnot cycle','Carnot principles','absolute temperature scale','Carnot efficiency','isentropic process','COP ceiling','triple point of water','reversible engine']), l.concepts.join('|'))
ok('6 objectives >= 4', (l.objectives ?? []).length >= 4, String((l.objectives ?? []).length))
ok('7 prerequisites EXACT', JSON.stringify(l.prerequisites) === JSON.stringify(['therm-kelvin-planck-clausius-equivalent', 'therm-reversibility-honest-census']), (l.prerequisites ?? []).join(','))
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
ok('16 three derivations present (>= 3)', blocks.filter((b: any) => b.kind === 'derivation').length >= 3, String(blocks.filter((b: any) => b.kind === 'derivation').length))
ok('17 >= 1 example steps >= 3', blocks.some((b: any) => b.kind === 'example' && Array.isArray(b.steps) && b.steps.length >= 3), String(blocks.filter((b: any) => b.kind === 'example').map((b: any) => b.steps.length)))
ok('18 >= 1 table rows==head', blocks.some((b: any) => b.kind === 'table' && Array.isArray(b.rows) && b.rows.every((r: any) => r.length === b.head.length)))
const figs = blocks.filter((b: any) => b.kind === 'figure')
ok('19 body figures >= 4', figs.length >= 4, String(figs.length))
ok('20 every figure svg+caption>20', figs.every((b: any) => typeof b.svg === 'string' && b.svg.startsWith('<svg') && b.svg.endsWith('</svg>') && b.caption.length > 20))
ok('21 every svg role+aria', figs.every((b: any) => b.svg.includes('role="img"') && b.svg.includes('aria-label="')))

const quiz = blocks.find((b: any) => b.kind === 'quiz') as any
ok('22 quiz exists 5 items', !!quiz && quiz.items.length === 5)
ok('23 quiz 5 options each', !!quiz && quiz.items.every((q: any) => q.options.length === 5))
const KEY = [1, 4, 3, 0, 4]
ok('24 quiz KEY [1,4,3,0,4]', !!quiz && JSON.stringify(quiz.items.map((q: any) => q.answer)) === JSON.stringify(KEY), quiz ? JSON.stringify(quiz.items.map((q: any) => q.answer)) : '')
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
const pins = ['119.36','59.68','5.6569','2.8284','344.4','172.2','15.22','30.44','215.25','0.7175','546.32','273.16','6.4','5.4','7.0','8.0','62.5','70%','50%','40%','80%','10 kJ','0.5','1848','1824','1.380649','isentropic','Carnot','Kelvin']
let pinNo = 39
for (const p of pins) ok(`${++pinNo} pin "${p}" present`, text.includes(p))

// engine recomputation (engine wins over prose)
const R = 0.287, LN2 = Math.LN2
ok('68 QH = 119.36', Math.round(R * 600 * LN2 * 100) / 100 === 119.36, String(R * 600 * LN2))
ok('69 QL = 59.68', Math.round(R * 300 * LN2 * 100) / 100 === 59.68, String(R * 300 * LN2))
ok('70 W_net = 59.68 and eta = 0.5', Math.round((R * 600 * LN2 - R * 300 * LN2) * 100) / 100 === 59.68 && Math.round((R * 300 * LN2) / (R * 600 * LN2) * 1e4) / 1e4 === 0.5)
ok('71 V3 = 5.6569 (2^2.5)', Math.round(Math.pow(2, 2.5) * 1e4) / 1e4 === 5.6569, String(Math.pow(2, 2.5)))
ok('72 V4 = 2.8284', Math.round(0.5 * Math.pow(2, 2.5) * 1e4) / 1e4 === 2.8284)
ok('73 P1 = 344.4, P2 = 172.2', Math.round((R * 600 / 0.5) * 10) / 10 === 344.4 && Math.round((R * 600 / 1.0) * 10) / 10 === 172.2)
ok('74 P3 = 15.22, P4 = 30.44', Math.round((R * 300 / Math.pow(2, 2.5)) * 100) / 100 === 15.22 && Math.round((R * 300 / (0.5 * Math.pow(2, 2.5))) * 100) / 100 === 30.44)
ok('75 P1/P2 = P4/P3 = 2', Math.round((R * 600 / 0.5) / (R * 600 / 1.0)) === 2 && Math.round((R * 300 / (0.5 * Math.pow(2, 2.5))) / (R * 300 / Math.pow(2, 2.5))) === 2)
ok('76 cv = 0.7175, leg = 215.25, cancel', Math.round((R / 0.4) * 1e4) / 1e4 === 0.7175 && Math.round((R / 0.4) * 300 * 100) / 100 === 215.25 && Math.round(((R / 0.4) * 300 - (R / 0.4) * 300) * 1e4) / 1e4 === 0)
ok('77 ceilings 40/50/62.5/70/80', [500, 600, 800, 1000, 1500].map((t) => Math.round((1 - 300 / t) * 1e4) / 1e4).join(',') === '0.4,0.5,0.625,0.7,0.8')
ok('78 800/400 = 50%, 55% claim impossible', 1 - 400 / 800 === 0.5 && 0.55 > 0.5)
ok('79 Kelvin witness = 546.32', Math.round(273.16 * 100 / 50 * 100) / 100 === 546.32, String(273.16 * 100 / 50))
ok('80 triple point 273.16, k exact', 273.16 === 273.16 && 1.380649e-23 === 1.380649e-23)
ok('81 COP ceilings 7.0 / 8.0', Math.round(280 / 40 * 1e4) / 1e4 === 7.0 && Math.round(320 / 40 * 1e4) / 1e4 === 8.0 && 8.0 === 7.0 + 1)
ok('82 winter 6.4 / 5.4, 6.4 kW per kW', Math.round(320 / 50 * 1e4) / 1e4 === 6.4 && Math.round(270 / 50 * 1e4) / 1e4 === 5.4 && 6.4 * 1 === 6.4)
ok('83 principle-1 composite 10 kJ', Math.round((100 * 0.6) * 1e4) / 1e4 === 60 && Math.round((100 * 0.5) * 1e4) / 1e4 === 50 && Math.round((60 - 50) * 1e4) / 1e4 === 10 && Math.round((50 - 40) * 1e4) / 1e4 === 10)
ok('84 ladder QL 75/50/37.5', [400, 600, 800].map((t) => Math.round(100 * (300 / t) * 1e4) / 1e4).join(',') === '75,50,37.5')
ok('85 over-COP composite 0.5/0.5/0', Math.round((7.5 * 1) * 1e4) / 1e4 === 7.5 && Math.round((7.5 + 1) * 1e4) / 1e4 === 8.5 && Math.round((7.5 - 7) * 1e4) / 1e4 === 0.5 && Math.round((8.5 - 8) * 1e4) / 1e4 === 0.5 && 1 - 1 === 0)
ok('86 margin 70/60/10/85.7%', 1 - 300 / 1000 === 0.7 && 70 - 60 === 10 && Math.round((60 / 70) * 1000) / 1000 === 0.857)

const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`words: ${words}`)
console.log(`TOTAL: ${pass} pass, ${fail} fail`)
process.exit(fail > 0 ? 1 : 0)
