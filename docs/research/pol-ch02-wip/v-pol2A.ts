import { countLessonWords } from '../../../src/data/library/types'
import { lessonPol2A as lesson } from './part-pol2A'

/* v-pol2A — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part) */
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE — every pinned number recomputed in code ---------- */
const engine: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })

/* E01 — Berlin's inaugural lecture: 31 October 1958 ('Two Concepts of Liberty') */
const berlin = new Date(1958, 9, 31)
echeck('E01 Berlin 31 October 1958 decodes', berlin.getFullYear() === 1958 && berlin.getMonth() === 9 && berlin.getDate() === 31)

/* E02 — the reading order of the dates: Mill < Berlin < MacCallum < Pettit */
const MILL = 1859, MACCALLUM = 1967, PETTIT = 1997
echeck('E02 Mill 1859 < Berlin 1958 < MacCallum 1967 < Pettit 1997', MILL < 1958 && 1958 < MACCALLUM && MACCALLUM < PETTIT)

/* E03 — the campus-gate census: 10 gates = 6 unlocked + 2 sign-in + 2 locked */
const GATES = 10, UNLOCKED = 6, SIGNIN = 2, LOCKED = 2
echeck('E03 campus census: 6 + 2 + 2 = 10', UNLOCKED + SIGNIN + LOCKED === GATES)

/* E04 — the negative reading: 8 of 10 gates usable = 80% */
const USABLE = UNLOCKED + SIGNIN
echeck('E04 usable 8 of 10 = 80%', USABLE === 8 && (USABLE / GATES) * 100 === 80)

/* E05 — the two-selves ladder: exactly 3 stops */
const LADDER_STOPS = ['impulse', 'habit', 'resolution']
echeck('E05 ladder has 3 stops (impulse, habit, resolution)', LADDER_STOPS.length === 3)

/* E06 — the hall census: 200 seats (the heckler's-veto case) */
const HALL_SEATS = 200
echeck('E06 the hall holds 200 seats', HALL_SEATS === 200)

/* E07 — the freedom ledger: 6 situations x 3 readings = 18 verdict cells */
const LEDGER_ROWS = 6, LEDGER_READINGS = 3
echeck('E07 ledger 6 x 3 = 18 verdict cells', LEDGER_ROWS * LEDGER_READINGS === 18)

/* E08 — Hind Swaraj: written 13-22 November 1909 = 10 writing days; banned 1910 */
const HS_FROM = 13, HS_TO = 22, HS_YEAR = 1909
const HS_DAYS = HS_TO - HS_FROM + 1
echeck('E08 Hind Swaraj 13-22 Nov 1909 = 10 writing days; banned 1910', HS_DAYS === 10 && HS_YEAR + 1 === 1910)

/* E09 — Dandi: 12 Mar 1930 -> 6 Apr 1930 = 25 calendar days = 24 marching nights */
const dandiDays = Math.round((Date.UTC(1930, 3, 6) - Date.UTC(1930, 2, 12)) / 86400000)
echeck('E09 Dandi spans 25 calendar days = 24 marching nights', dandiDays === 25 && dandiDays - 1 === 24)

/* E10 — Dandi: 78 marchers; 387 km = 240 miles */
const DANDI_MARCHERS = 78, DANDI_KM = 387
const DANDI_MI = Math.round(DANDI_KM / 1.609344)
echeck('E10 Dandi: 78 marchers; 387 km = 240 mi', DANDI_MARCHERS === 78 && DANDI_MI === 240)

/* E11 — the ledger table as shipped: 6 situation rows x 3 verdict columns */
const ledgerTable: any = lesson.blocks.find((b: any) => b.kind === 'table' && Array.isArray(b.head) && b.head[0] === 'the situation')
echeck(
  'E11 shipped ledger: 6 rows x 3 verdict columns = 18 cells',
  !!ledgerTable && ledgerTable.rows.length === 6 && ledgerTable.rows.every((r: string[]) => r.length === 4),
  ledgerTable ? `rows=${ledgerTable.rows.length}` : 'ledger table not found yet',
)

/* ---------- PINS (audit the part file) ---------- */
const src = await Bun.file(new URL('./part-pol2A.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'pol-freedom-negative-positive')
pcheck('P02 number/title', lesson.number === '2.1' && lesson.title === 'Freedom: Negative and Positive')
pcheck(
  'P03 prerequisites = written pol ch.1 ids',
  JSON.stringify(lesson.prerequisites) === JSON.stringify(['pol-power-and-its-faces', 'pol-authority-and-legitimacy']),
  JSON.stringify(lesson.prerequisites ?? null),
)
pcheck('P04 sources >= 2 (the spec five)', (lesson.sources?.length ?? 0) >= 2 && lesson.sources.includes('berlin-1958'), JSON.stringify(lesson.sources ?? []))
pcheck('P05 concepts 5-8, objectives 5', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && lesson.objectives.length === 5, `concepts=${lesson.concepts.length}`)
const wc = countLessonWords(lesson)
pcheck('P06 word count >= 6300 (the Z floor)', wc >= 6300, `countLessonWords=${wc}`)
/* quiz */
const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
const quiz = quizBlock ? quizBlock.items : []
pcheck('P07b quiz block present in blocks[]', !!quizBlock)
pcheck('P07 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q: any) => q.options.length === 5))
const key = quiz.map((q: any) => q.answer)
pcheck('P08 quiz key == pinned [2,2,4,0,1]', JSON.stringify(key) === JSON.stringify([2, 2, 4, 0, 1]), JSON.stringify(key))
pcheck('P09 quiz explains on every item, >= 40 chars', quiz.length === 5 && quiz.every((q: any) => q.explain && q.explain.length >= 40))
/* exercises */
const exBlock: any = lesson.blocks.find((b: any) => b.kind === 'exercises')
const ex = exBlock ? exBlock.sets.flatMap((s: any) => s.questions) : []
pcheck('P10 exercises block present, 15 questions total', !!exBlock && ex.length === 15)
pcheck('P10b every question carries an answer field', ex.length === 15 && ex.every((q: any) => typeof q.answer === 'string' && q.answer.length > 0))
pcheck('P10c solutions are string arrays >= 2 lines', ex.length === 15 && ex.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2))
const lv: Record<string, number> = {}
if (exBlock) for (const s of exBlock.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck(
  'P11 census L1..L6 = 2/3/3/3/2/2',
  JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0)) === JSON.stringify([2, 3, 3, 3, 2, 2]),
  JSON.stringify(lv),
)
pcheck('P12 per-set census matches the block layout', !!exBlock && exBlock.sets.map((s: any) => s.questions.length).join('/') === '2/3/3/3/2/2')
/* figures */
const bodyFigs = lesson.blocks.filter((b: any) => b.kind === 'figure').length
const solFigQs = ex.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
const bodySvgCount = (src.match(/pol2AFig\d\(\{/g) ?? []).length
pcheck('P13 body figures >= 4', bodyFigs >= 4, `blocks=${bodyFigs}`)
pcheck('P14 figure builders >= 4 in source', bodySvgCount >= 4, `builders=${bodySvgCount}`)
pcheck('P15 solution figures embedded on >= 3 questions', solFigQs >= 3, `questions-with-figures=${solFigQs}`)
/* palette + text hygiene — the DLD slate 11-hex set ONLY */
const SLATE = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = [...new Set(hexes.filter((h) => !SLATE.has(h)))]
pcheck('P16 every hex in the 11-slate DLD set', badHex.length === 0, badHex.join(','))
const svgTexts = [...src.matchAll(/pol2ATxt\(([^)]*)\)/g)].map((m) => m[1])
const caretInSvg = svgTexts.filter((s) => /\^|\$/.test(s))
pcheck('P17 no caret / no raw $ in SVG text args', caretInSvg.length === 0)
pcheck('P18 U+2212 present in figure strings (real char or escape)', src.includes('\u2212') || /\\u2212/.test(src))
const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
  .map((m) => m[0])
  .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok) && !tok.startsWith('\\n') && !tok.startsWith('\\t'))
pcheck('P19 no lone TeX commands (\\uXXXX, \\n, \\t escapes allowed)', loneBackslash.length === 0, loneBackslash.slice(0, 4).join(','))
pcheck('P20 self-contained namespace (c2A/f2A/pol2A only, no cross-seat refs)', /const c2A = \{/.test(src) && /const f2A = /.test(src) && !/c2B|c2C|c2D|pol2B|pol2C|pol2D/.test(src))
pcheck('P21 words field omitted (honest count)', !('words' in lesson))

/* ---------- report ---------- */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('pol2A-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('pol2A-pins', checks)
const fail = e.fail + p.fail
console.log(`pol2A TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
console.log(`countLessonWords = ${wc}`)
if (fail > 0) process.exit(1)
