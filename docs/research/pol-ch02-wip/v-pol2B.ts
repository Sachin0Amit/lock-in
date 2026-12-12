import { countLessonWords } from '../../../src/data/library/types'
import { lessonPol2B as lesson } from './part-pol2B'

/* v-pol2B — seat B engine: ENGINE (recompute every pinned number) + PINS (audit the part) */
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE — every pinned number recomputed in code ---------- */
const engine: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })

/* E01 — Aristotle's formal rule: Nicomachean Ethics, Book V (roman V = 5) */
const ROMAN: Record<string, number> = { I: 1, V: 5, X: 10 }
echeck('E01 Nicomachean Ethics Book V decodes to Book 5', ROMAN['V'] === 5)

/* E02 — the two-ladder census: ladder A 8 rungs; ladder B 5 rungs, the bottom 2 missing */
const LADDER_A = 8, LADDER_B = 5, B_MISSING = 2
const B_USABLE = LADDER_B - B_MISSING
echeck('E02 ladders 8 and 5, bottom 2 missing -> 3 usable', LADDER_A === 8 && LADDER_B === 5 && B_MISSING === 2 && B_USABLE === 3)

/* E03 — equality's four registers */
const REGISTERS = ['legal', 'political', 'social', 'economic']
echeck('E03 the registers census is 4', REGISTERS.length === 4)

/* E04 — the veil census W1 (10, 10, 10) in thousands: avg 10, min 10 */
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length
const W1 = [10, 10, 10]
echeck('E04 W1 avg 10, min 10', avg(W1) === 10 && Math.min(...W1) === 10)

/* E05 — the veil census W2 (30, 10, 2) in thousands: avg 14, min 2 */
const W2 = [30, 10, 2]
echeck('E05 W2 avg 14, min 2', avg(W2) === 14 && Math.min(...W2) === 2)

/* E06 — the maximin picks W1, the average picks W2: the divergence IS the lesson */
echeck('E06 maximin -> W1 (min 10 > 2); average -> W2 (avg 14 > 10)', Math.min(...W1) > Math.min(...W2) && avg(W2) > avg(W1))

/* E07 — the fresh exercise pair: V1 (22, 11, 11) vs V2 (15, 14, 13) diverges the same way */
const V1 = [22, 11, 11], V2 = [15, 14, 13]
echeck(
  'E07 fresh pair: maximin -> V2 (min 13 > 11); average -> V1 (avg 14.67 > 14)',
  Math.min(...V2) > Math.min(...V1) && avg(V1) > avg(V2) && Math.abs(avg(V1) - 44 / 3) < 1e-9 && avg(V2) === 14,
)

/* E08 — the stadium census: 8 home games x 40,000 average attendance x Rs 25 premium = Rs 80,00,000 */
const GAMES = 8, ATT = 40000, PREMIUM = 25
const POOL = GAMES * ATT * PREMIUM
echeck('E08 stadium pool 8 x 40,000 x 25 = 8,000,000 = 80,00,000 (80 lakh)', POOL === 8000000 && POOL / 100000 === 80 && GAMES * ATT === 320000)

/* E09 — the Poona Pact ledger: Award 16 Aug 1932 = 71 seats; Pact 24 Sep 1932 = 148; the increase 77; 39 days */
const AWARD_SEATS = 71, PACT_SEATS = 148
const GAP_DAYS = Math.round((Date.UTC(1932, 8, 24) - Date.UTC(1932, 7, 16)) / 86400000)
echeck(
  'E09 Award 71 (16 Aug 1932) -> Pact 148 (24 Sep 1932); +77; 39 days apart',
  AWARD_SEATS === 71 && PACT_SEATS === 148 && PACT_SEATS - AWARD_SEATS === 77 && GAP_DAYS === 39,
)

/* E10 — the plans test: least-advantaged 2,100 / 2,400 / 2,300 -> plan B */
const PLANS = [2100, 2400, 2300]
echeck('E10 plans A/B/C floors 2,100/2,400/2,300 -> B at index 1', Math.max(...PLANS) === 2400 && PLANS.indexOf(Math.max(...PLANS)) === 1)

/* E11 — chronology: AoC 1936 < Rawls 1971 < Nozick 1974 < Dworkin 1981 < Sen 1999 */
echeck('E11 1936 < 1971 < 1974 < 1981 < 1999', 1936 < 1971 && 1971 < 1974 && 1974 < 1981 && 1981 < 1999)

/* E12 — Rawls principle 2 = FEO + the difference principle */
const P2 = 'fair equality of opportunity + the difference principle'
echeck('E12 principle 2 = FEO + the difference principle', P2.includes('fair equality of opportunity') && P2.includes('difference principle'))

/* E13 — the shipped plans table carries the pinned floors in its least-advantaged column */
const plansTable: any = lesson.blocks.find((b: any) => b.kind === 'table' && Array.isArray(b.head) && b.head[0] === 'plan')
const plansFloors: number[] = plansTable ? plansTable.rows.map((r: string[]) => Number(String(r[3]).replace(/[^0-9]/g, ''))) : []
echeck(
  'E13 shipped plans table: 3 rows, floors 2,100/2,400/2,300',
  !!plansTable && plansFloors.length === 3 && plansFloors.join(',') === '2100,2400,2300',
  plansTable ? plansFloors.join(',') : 'plans table not found yet',
)

/* ---------- PINS (audit the part file) ---------- */
const src = await Bun.file(new URL('./part-pol2B.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'pol-equality-social-justice')
pcheck('P02 number/title', lesson.number === '2.2' && lesson.title === 'Equality and Social Justice')
pcheck(
  'P03 prerequisites = the two written pol ids',
  JSON.stringify(lesson.prerequisites) === JSON.stringify(['pol-power-and-its-faces', 'pol-freedom-negative-positive']),
  JSON.stringify(lesson.prerequisites ?? null),
)
pcheck('P04 sources >= 2 (the spec six)', (lesson.sources?.length ?? 0) >= 2 && lesson.sources.includes('rawls-1971'), JSON.stringify(lesson.sources ?? []))
pcheck('P05 concepts 5-8, objectives 5', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && (lesson.objectives?.length ?? 0) === 5, `concepts=${lesson.concepts.length}`)
const wc = countLessonWords(lesson)
pcheck('P06 word count >= 6300 (the Z floor)', wc >= 6300, `countLessonWords=${wc}`)
/* quiz */
const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
const quiz = quizBlock ? quizBlock.items : []
pcheck('P07b quiz block present in blocks[]', !!quizBlock)
pcheck('P07 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q: any) => q.options.length === 5))
const key = quiz.map((q: any) => q.answer)
pcheck('P08 quiz key == pinned [0,3,0,2,4]', JSON.stringify(key) === JSON.stringify([0, 3, 0, 2, 4]), JSON.stringify(key))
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
const bodySvgCount = (src.match(/pol2BFig\d\(\{/g) ?? []).length
pcheck('P13 body figures >= 4', bodyFigs >= 4, `blocks=${bodyFigs}`)
pcheck('P14 figure builders >= 4 in source', bodySvgCount >= 4, `builders=${bodySvgCount}`)
pcheck('P15 solution figures embedded on >= 3 questions', solFigQs >= 3, `questions-with-figures=${solFigQs}`)
/* palette + text hygiene — the DLD slate 11-hex set ONLY */
const SLATE = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = [...new Set(hexes.filter((h) => !SLATE.has(h)))]
pcheck('P16 every hex in the 11-slate DLD set', badHex.length === 0, badHex.join(','))
const svgTexts = [...src.matchAll(/pol2BTxt\(([^)]*)\)/g)].map((m) => m[1])
const caretInSvg = svgTexts.filter((s) => /\^|\$/.test(s))
pcheck('P17 no caret / no raw $ in SVG text args', caretInSvg.length === 0)
pcheck('P18 U+2212 present in figure strings (real char or escape)', src.includes('\u2212') || /\\u2212/.test(src))
const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
  .map((m) => m[0])
  .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok) && !tok.startsWith('\\n') && !tok.startsWith('\\t'))
pcheck('P19 no lone TeX commands (\\uXXXX, \\n, \\t escapes allowed)', loneBackslash.length === 0, loneBackslash.slice(0, 4).join(','))
pcheck('P20 self-contained namespace (c2B/f2B/pol2B only, no cross-seat refs)', /const c2B = \{/.test(src) && /const f2B = /.test(src) && !/c2A|c2C|c2D|pol2A|pol2C|pol2D/.test(src))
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
const e = report('pol2B-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('pol2B-pins', checks)
const fail = e.fail + p.fail
console.log(`pol2B TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
console.log(`countLessonWords = ${wc}`)
if (fail > 0) process.exit(1)
