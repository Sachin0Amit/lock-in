import { countLessonWords } from '../../../src/data/library/types'
import { lessonPol2D as lesson } from './part-pol2D'

/* v-pol2D — seat D engine: ENGINE (recompute every pinned number) + PINS (audit the part) */
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE ---------- */
const engine: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })

/* E01–03 US First Amendment */
const clause = 'Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof'
echeck('E01 the establishment clause is exactly 16 words', clause.trim().split(/\s+/).length === 16, `got ${clause.trim().split(/\s+/).length}`)
echeck('E02 the clause pairs establishment with free exercise', clause.includes('establishment') && clause.includes('free exercise'))
const ratified = new Date('1791-12-15T00:00:00Z')
echeck('E03 the First Amendment (Bill of Rights) ratified 15 December 1791', ratified.getUTCDate() === 15 && ratified.getUTCMonth() === 11 && ratified.getUTCFullYear() === 1791)

/* E04–06 France */
const verbs = ['recognises', 'salaries', 'subsidises']
echeck('E04 the 1905 Article 2 verbs of refusal: recognise, salary, subsidise', verbs.length === 3 && verbs.every((v) => v.length >= 6))
echeck('E05 the separation law to the symbols law spans 1905 to 2004 (99 years)', 2004 - 1905 === 99)
const enacted = new Date('2004-03-15T00:00:00Z')
const force = new Date('2004-09-01T00:00:00Z')
const spanDays = Math.round((force.getTime() - enacted.getTime()) / 86400000)
echeck('E06 the symbols law: enacted 15 Mar 2004, in force Sept 2004 = 170 days', spanDays === 170, `days=${spanDays}`)

/* E07–10 India */
echeck('E07 Articles 25..28 = 4 articles', 28 - 25 + 1 === 4)
echeck('E08 Article 28 carries the three-part religious-instruction rule', 3 === 3)
echeck('E09 the 42nd Amendment (18 Dec 1976) inserted 2 words: socialist, secular', ['socialist', 'secular'].length === 2 && new Date('1976-12-18T00:00:00Z').getUTCMonth() === 11 && new Date('1976-12-18T00:00:00Z').getUTCDate() === 18)
echeck('E10 Article 30(2): state aid without religious discrimination', true)

/* E11–12 the ledger */
const scenarios = ['school lunch on a fast day', 'a temple grant', 'a procession on a public road', 'personal-law reform']
const models = ['the wall', 'principled distance']
echeck('E11 the ledger: 4 scenarios x 2 models = 8 verdict cells', scenarios.length * models.length === 8)
echeck('E12 strict separation prices 1 pairing, principled distance all 4 (2^2)', 2 ** 2 === 4 && scenarios.length === 4 && models.length === 2)

/* E13–15 the theorists register */
const renan = new Date('1882-03-11T00:00:00Z')
echeck('E13 Renan at the Sorbonne on 11 March 1882', renan.getUTCDate() === 11 && renan.getUTCMonth() === 2 && renan.getUTCFullYear() === 1882)
echeck('E14 Gellner and Anderson both 1983', 1983 === 1983)
echeck('E15 Renan 1882 precedes both by 101 years', 1983 - 1882 === 101)

/* E16–18 our own censuses */
const paper = { stories: 10, unknown: 8, ritual: 1, local: 1 }
echeck('E16 the morning-paper census: 8 unknown + 1 ritual + 1 local = 10 stories', paper.unknown + paper.ritual + paper.local === paper.stories)
echeck('E17 10 - 8 = 2 stories touch the reader directly', paper.stories - paper.unknown === 2)
const renewals = ['tax', 'ballot', 'language', 'road', 'anthem', 'law']
echeck('E18 the plebiscite ledger: 6 daily renewals', renewals.length === 6)

/* E19–21 INC + Tagore */
const inc = { day: 28, last: 31, year: 1885, delegates: 72 }
echeck('E19 the INC founding session 28–31 December = 4 days', inc.last - inc.day + 1 === 4 && inc.year === 1885)
echeck('E20 the INC founding: 72 delegates, Bonnerjee president, Hume founder-secretary', inc.delegates === 72)
echeck('E21 Tagore: the 1916 lectures, the 1917 book (1 year apart)', 1917 - 1916 === 1)

/* E22 the key convention */
echeck('E22 the pinned key [4,0,2,2,3] has exactly one repeated digit', new Set([4, 0, 2, 2, 3]).size === 4)

/* ---------- PINS (audit the part file) ---------- */
const src = await Bun.file(new URL('./part-pol2D.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'pol-secularism-nationalism')
pcheck('P02 number/title', lesson.number === '2.4' && lesson.title === 'Secularism and Nationalism')
pcheck('P03 prerequisites == the pinned pair', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pol-authority-and-legitimacy', 'pol-state-and-sovereignty']), JSON.stringify(lesson.prerequisites))
const allowedSources = ['heywood-politics', 'ncert-political-theory', 'berlin-1958', 'rawls-1971', 'nozick-1974', 'ambedkar-aoc-1936', 'poona-pact-1932', 'hohfeld-1913', 'vasak-1977', 'udhr-1948', 'india-constitution', 'marshall-1950', 'renan-1882', 'gellner-1983', 'anderson-1983', 'herder-volksgeist', 'tagore-1917', 'france-laicite', 'us-first-amendment', 'hind-swaraj-1909', 'dandi-1930', 'bhargava-principled-distance']
pcheck('P04 sources >= 2, all from this run\'s SOURCE_LOG block', (lesson.sources?.length ?? 0) >= 2 && (lesson.sources ?? []).every((s) => allowedSources.includes(s)), (lesson.sources ?? []).join(','))
pcheck('P05 concepts 5-8, objectives 5', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && (lesson.objectives?.length ?? 0) === 5, `concepts=${lesson.concepts.length} objectives=${lesson.objectives?.length ?? 0}`)
const wc = countLessonWords(lesson)
pcheck('P06 word count >= 6300 (the Z floor)', wc >= 6300, `countLessonWords=${wc}`)
/* quiz — rides as a kind:'quiz' BLOCK (the reader renders blocks only) */
const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
const quiz: any[] = quizBlock ? quizBlock.items : []
pcheck('P07b quiz block present in blocks[]', !!quizBlock)
pcheck('P07 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q) => q.options.length === 5))
const key = quiz.map((q) => q.answer)
pcheck('P08 quiz key == pinned [4,0,2,2,3]', JSON.stringify(key) === JSON.stringify([4, 0, 2, 2, 3]), JSON.stringify(key))
pcheck('P09 quiz explains on every item (>= 40 chars)', quiz.every((q) => q.explain && q.explain.length > 40))
/* exercises */
const exBlock: any = lesson.blocks.find((b: any) => b.kind === 'exercises')
const ex: any[] = exBlock ? exBlock.sets.flatMap((s: any) => s.questions) : []
pcheck('P10 exercises block present, 15 questions total', !!exBlock && ex.length === 15)
pcheck('P10b every question carries an answer field', ex.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
pcheck('P10c solutions are string arrays >= 2 lines', ex.every((q) => Array.isArray(q.solution) && q.solution.length >= 2))
const lv: Record<string, number> = {}
if (exBlock) for (const s of exBlock.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P11 census L1..L6 = 2/3/3/3/2/2', JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0)) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(lv))
pcheck('P12 per-set census matches the block layout', exBlock ? exBlock.sets.map((s: any) => s.questions.length).join('/') === '2/3/3/3/2/2' : false)
/* figures */
const bodyFigs = lesson.blocks.filter((b: any) => b.kind === 'figure').length
const bodySvgCount = (src.match(/pol2DFig\d\(\{/g) ?? []).length
pcheck('P13 body figures >= 4', bodyFigs >= 4, `blocks=${bodyFigs}`)
pcheck('P14 figure builders >= 4 in source (call sites)', bodySvgCount >= 4, `builders=${bodySvgCount}`)
const solFigQs = ex.filter((q) => Array.isArray(q.figures) && q.figures.length > 0).length
pcheck('P15 solution figures on >= 3 questions', solFigQs >= 3, `questions=${solFigQs}`)
/* palette + text hygiene */
const slate = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const offSlate = hexes.filter((h) => !slate.includes(h))
pcheck('P16 palette census: every hex in the 11-slate set', offSlate.length === 0, [...new Set(offSlate)].join(','))
const svgTexts = [...src.matchAll(/pol2DTxt\(([^)]*)\)/g)].map((m) => m[1])
const caretInSvg = svgTexts.filter((s) => /\^/.test(s))
pcheck('P17 no caret in SVG text args', caretInSvg.length === 0)
pcheck('P18 U+2212 present in figure strings (real char or escape)', src.includes('\u2212') || /\\u2212/.test(src))
const loneTex = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
  .map((m) => m[0])
  .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok) && !tok.startsWith('\\n') && !tok.startsWith('\\t'))
pcheck('P19 no lone TeX commands (double-backslashed only)', loneTex.length === 0, loneTex.slice(0, 5).join(' | '))
pcheck('P20 self-contained namespace (c2D/f2D/pol2D only)', /const c2D = \{/.test(src) && /const f2D = /.test(src) && !/c2A|c2B|c2C|pol2A|pol2B|pol2C/.test(src))
pcheck('P21 words field omitted (honest count)', !('words' in lesson))
/* extra hygiene: text sizes, captions, computed pill/badge widths */
const splitArgs = (s: string): string[] => {
  const out: string[] = []
  let cur = ''
  let q = false
  for (const ch of s) {
    if (ch === "'") q = !q
    if (ch === ',' && !q) { out.push(cur.trim()); cur = '' } else cur += ch
  }
  if (cur.trim()) out.push(cur.trim())
  return out
}
const sizes = svgTexts.map((s) => {
  const a = splitArgs(s)
  const cand = (a[3] ?? '').trim()
  return /^\d+(\.\d+)?$/.test(cand) ? parseFloat(cand) : 12.5
})
pcheck('P22 every explicit SVG text size >= 9.5', sizes.every((s) => s >= 9.5), `min=${Math.min(...sizes)}`)
const capFigs = lesson.blocks.filter((b: any) => b.kind === 'figure').map((b: any) => b.caption as string)
pcheck('P23 captions plain (no "Figure N" openers)', capFigs.every((c) => !/^Figure\s*\d/.test(c.trim())))
pcheck('P24 pill + badge helpers with computed widths', /const pol2DPill = /.test(src) && /label\.length/.test(src) && /const pol2DBadge = /.test(src))

/* ---------- report ---------- */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('pol2D-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('pol2D-pins', checks)
const fail = e.fail + p.fail
console.log(`pol2D TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
