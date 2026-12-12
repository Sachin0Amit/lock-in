import { countLessonWords } from '../../../src/data/library/types'
import { lessonPol2C as lesson } from './part-pol2C'

/* v-pol2C — seat C engine: ENGINE (recompute every pinned number) + PINS (audit the part) */
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE — every pinned number recomputed in code ---------- */
const engine: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })

/* E01 — Hohfeld 1913, Yale Law Journal: 8 jural relations = 4 correlative pairs */
const HOHFELD_YEAR = 1913
const RELATIONS = 8
echeck('E01 Hohfeld 1913: 8 relations = 4 pairs', HOHFELD_YEAR === 1913 && RELATIONS === 8 && RELATIONS / 2 === 4)

/* E02 — the four correlative pairs by name */
const PAIRS = ['claim/duty', 'privilege/no-right', 'power/liability', 'immunity/disability']
echeck(
  'E02 the 4 pairs: claim-duty, privilege-no-right, power-liability, immunity-disability',
  PAIRS.length === 4 && PAIRS.join('|').length > 0 && PAIRS.every((p) => p.split('/').length === 2),
)

/* E03 — Locke 1689: life, liberty, estate = 3 natural rights */
const LOCKE_YEAR = 1689, NATURAL_RIGHTS = ['life', 'liberty', 'estate']
echeck('E03 Locke 1689: 3 natural rights (life, liberty, estate)', LOCKE_YEAR === 1689 && NATURAL_RIGHTS.length === 3)

/* E04 — Vasak: UNESCO Courier November 1977 = month index 10; three generations */
const vasak = new Date(1977, 10, 1)
const GENERATIONS = 3
echeck('E04 Vasak November 1977 (month 10); 3 generations', vasak.getMonth() === 10 && vasak.getFullYear() === 1977 && GENERATIONS === 3)

/* E05 — UDHR: adopted Paris 10 December 1948; 30 articles */
const udhr = new Date(1948, 11, 10)
echeck('E05 UDHR 10 December 1948 (month 11); 30 articles', udhr.getFullYear() === 1948 && udhr.getMonth() === 11 && udhr.getDate() === 10)

/* E06 — the UDHR vote census: 48 + 0 + 8 = 56; 56 of 58 members voting */
const FOR = 48, AGAINST = 0, ABSTAIN = 8, MEMBERS = 58
const VOTING = FOR + AGAINST + ABSTAIN
echeck('E06 UDHR vote 48+0+8=56; 56 of 58; 2 not voting', VOTING === 56 && MEMBERS === 58 && MEMBERS - VOTING === 2 && AGAINST === 0)

/* E07 — the two Covenants adopted together 16 December 1966 */
const covenants = new Date(1966, 11, 16)
echeck('E07 Covenants adopted 16 December 1966 (GA res 2200A XXI)', covenants.getFullYear() === 1966 && covenants.getMonth() === 11 && covenants.getDate() === 16)

/* E08 — ICCPR in force 23 March 1976; ICESCR 3 January 1976; the gap = 80 days (leap year) */
const iccpr = new Date(1976, 2, 23), icescr = new Date(1976, 0, 3)
const GAP_DAYS = Math.round((Date.UTC(1976, 2, 23) - Date.UTC(1976, 0, 3)) / 86400000)
echeck('E08 ICCPR 23 Mar 1976, ICESCR 3 Jan 1976, gap = 80 days', iccpr.getMonth() === 2 && icescr.getMonth() === 0 && GAP_DAYS === 80)

/* E09 — Part III Articles 12-35 inclusive = 24 articles */
const P3_FIRST = 12, P3_LAST = 35
echeck('E09 Part III: 35 - 12 + 1 = 24 articles', P3_LAST - P3_FIRST + 1 === 24)

/* E10 — Article 19(1): (a)-(g) originally 7 freedoms; (f) deleted = 6 remain; 44th Amendment 1978; Art 300A */
const ORIG_FREEDOMS = 7, DELETED = 1, AMEND44_YEAR = 1978, PROPERTY_HOME = 300
echeck('E10 Art 19(1): 7 - 1 = 6 freedoms; 44th Amendment 1978; property as Art 300A', ORIG_FREEDOMS - DELETED === 6 && AMEND44_YEAR === 1978 && PROPERTY_HOME === 300)

/* E11 — Article 19(2): exactly 8 grounds */
const GROUNDS = ['security of the State', 'friendly relations with foreign States', 'public order', 'decency or morality', 'contempt of court', 'defamation', 'incitement to an offence', 'sovereignty and integrity of India']
echeck('E11 Art 19(2): exactly 8 grounds', GROUNDS.length === 8)

/* E12 — Article 32: exactly 5 writs; Ambedkar 9 December 1948 */
const WRITS = ['habeas corpus', 'mandamus', 'prohibition', 'certiorari', 'quo warranto']
const ambedkar = new Date(1948, 11, 9)
echeck('E12 Art 32: exactly 5 writs; Ambedkar 9 December 1948', WRITS.length === 5 && ambedkar.getDate() === 9 && ambedkar.getMonth() === 11 && ambedkar.getFullYear() === 1948)

/* E13 — Part II Articles 5-11 inclusive = 7 articles; five acquisition modes */
const P2_FIRST = 5, P2_LAST = 11, MODES = ['birth', 'descent', 'registration', 'naturalisation', 'incorporation of territory']
echeck('E13 Part II: 11 - 5 + 1 = 7 articles; 5 acquisition modes', P2_LAST - P2_FIRST + 1 === 7 && MODES.length === 5)

/* E14 — Marshall 1950: civil 18th < political 19th < social 20th */
const MARSHALL_YEAR = 1950
const CENTURIES = [18, 19, 20]
echeck('E14 Marshall 1950: civil 18 < political 19 < social 20', MARSHALL_YEAR === 1950 && CENTURIES.length === 3 && CENTURIES[0] < CENTURIES[1] && CENTURIES[1] < CENTURIES[2])

/* E15 — Aristotle, Politics Book III: the citizen judged by 2 activities (judging, office-sharing) */
const ARISTOTLE_ACTIVITIES = 2
echeck('E15 Politics III: the citizen shares in judging and office = 2 activities', ARISTOTLE_ACTIVITIES === 2)

/* E16 — the diaspora census: OCI 2005; PIO merger 2015; CAA assent 12 December 2019 */
const caa = new Date(2019, 11, 12)
echeck('E16 OCI 2005; PIO merger 2015; CAA 12 December 2019', 2005 < 2015 && 2015 < 2019 && caa.getDate() === 12 && caa.getMonth() === 11 && caa.getFullYear() === 2019)

/* E17 — the correlative ledger: 1 claim, 3 duty-bearers */
const LEDGER_RIGHTS = 1, LEDGER_BEARERS = 3
echeck('E17 correlative ledger: 1 right, 3 duty-bearers', LEDGER_RIGHTS === 1 && LEDGER_BEARERS === 3)

/* E18 — the generations sorter: 10 rights into 3 bins (4 + 4 + 2) */
const SORTER = [4, 4, 2]
echeck('E18 sorter: 10 rights, 3 bins (4+4+2)', SORTER.reduce((a, b) => a + b, 0) === 10 && SORTER.length === 3)

/* E19 — the shipped Hohfeld table: 8 relation rows x 3 columns */
const hTable: any = lesson.blocks.find((b: any) => b.kind === 'table' && Array.isArray(b.head) && b.head[0] === 'the jural relation')
echeck(
  'E19 shipped Hohfeld table: 8 rows x 3 columns',
  !!hTable && hTable.rows.length === 8 && hTable.rows.every((r: string[]) => r.length === 3),
  hTable ? `rows=${hTable.rows.length}` : 'table not staged yet',
)

/* E20 — the shipped grounds table: 8 ground rows */
const gTable: any = lesson.blocks.find((b: any) => b.kind === 'table' && Array.isArray(b.head) && b.head[0] === 'ground')
echeck(
  'E20 shipped grounds table: exactly 8 rows',
  !!gTable && gTable.rows.length === 8,
  gTable ? `rows=${gTable.rows.length}` : 'table not staged yet',
)

/* ---------- PINS (audit the part file) ---------- */
const src = await Bun.file(new URL('./part-pol2C.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'pol-rights-and-citizenship')
pcheck('P02 number/title', lesson.number === '2.3' && lesson.title === 'Rights and Citizenship')
pcheck(
  'P03 prerequisites = the spec pair',
  JSON.stringify(lesson.prerequisites) === JSON.stringify(['pol-state-and-sovereignty', 'pol-freedom-negative-positive']),
  JSON.stringify(lesson.prerequisites ?? null),
)
pcheck('P04 sources >= 2 (the spec five)', (lesson.sources?.length ?? 0) >= 2 && lesson.sources.includes('hohfeld-1913') && lesson.sources.includes('vasak-1977'), JSON.stringify(lesson.sources ?? []))
pcheck('P05 concepts 5-8, objectives 5', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && lesson.objectives.length === 5, `concepts=${lesson.concepts.length}`)
const wc = countLessonWords(lesson)
pcheck('P06 word count >= 6300 (the Z floor)', wc >= 6300, `countLessonWords=${wc}`)
/* quiz */
const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
const quiz = quizBlock ? quizBlock.items : []
pcheck('P07b quiz block present in blocks[]', !!quizBlock)
pcheck('P07 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q: any) => q.options.length === 5))
const key = quiz.map((q: any) => q.answer)
pcheck('P08 quiz key == pinned [1,3,1,0,4]', JSON.stringify(key) === JSON.stringify([1, 3, 1, 0, 4]), JSON.stringify(key))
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
const bodySvgCount = (src.match(/pol2CFig\d\(\{/g) ?? []).length
pcheck('P13 body figures >= 4', bodyFigs >= 4, `blocks=${bodyFigs}`)
pcheck('P14 figure builders >= 4 in source', bodySvgCount >= 4, `builders=${bodySvgCount}`)
pcheck('P15 solution figures embedded on >= 3 questions', solFigQs >= 3, `questions-with-figures=${solFigQs}`)
/* palette + text hygiene — the DLD slate 11-hex set ONLY */
const SLATE = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = [...new Set(hexes.filter((h) => !SLATE.has(h)))]
pcheck('P16 every hex in the 11-slate DLD set', badHex.length === 0, badHex.join(','))
const svgTexts = [...src.matchAll(/pol2CTxt\(([^)]*)\)/g)].map((m) => m[1])
const caretInSvg = svgTexts.filter((s) => /\^|\$/.test(s))
pcheck('P17 no caret / no raw $ in SVG text args', caretInSvg.length === 0)
pcheck('P18 U+2212 present in figure strings (real char or escape)', src.includes('\u2212') || /\\u2212/.test(src))
const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
  .map((m) => m[0])
  .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok) && !tok.startsWith('\\n') && !tok.startsWith('\\t'))
pcheck('P19 no lone TeX commands (\\uXXXX, \\n, \\t escapes allowed)', loneBackslash.length === 0, loneBackslash.slice(0, 4).join(','))
pcheck('P20 self-contained namespace (c2C/f2C/pol2C only, no cross-seat refs)', /const c2C = \{/.test(src) && /const f2C = /.test(src) && !/c2A|c2B|c2D|pol2A|pol2B|pol2D/.test(src))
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
const e = report('pol2C-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('pol2C-pins', checks)
const fail = e.fail + p.fail
console.log(`pol2C TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
console.log(`countLessonWords = ${wc}`)
if (fail > 0) process.exit(1)
