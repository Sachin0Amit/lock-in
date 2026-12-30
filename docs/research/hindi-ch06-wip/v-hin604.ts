import { lessonHin604 } from './part-hin604'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

export {}

/**
 * v-hin604.ts — the per-seat verify-first engine for hindi ch.6
 * lesson 6.4 "The Dictionary and the Fluency Drill" (exam-gap lane RUN 61).
 * Re-checks every pinned number (the 5-field entry, the worked सुख family,
 * the CSTT 1961 + Act 1963 anchors, the 240-word passage and its two rates,
 * the 4-band rubric, the 3-reading log) + the format census; prints exactly
 * `ENGINE: <N> PASS / 0 FAIL` and exits 1 on any FAIL.
 */

const HERE = import.meta.dir
const SRC = `${HERE}/part-hin604.ts`
const src = readFileSync(SRC, 'utf-8')

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (name: string, ok: boolean, note = ''): void => {
  if (ok) PASS++
  else { FAIL++; fails.push(name) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${note ? '  -- ' + note : ''}`)
}

const lesson = lessonHin604
const id = lesson.id
const number = lesson.number
const title = lesson.title

/* ---------------- identity ---------------- */
chk('T1 id pinned hin-dictionary-fluency', id === 'hin-dictionary-fluency', id)
chk('T2 number pinned 6.4', number === '6.4', number)
chk('T3 title pinned The Dictionary and the Fluency Drill', title === 'The Dictionary and the Fluency Drill')
chk('T4 prerequisites pinned', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['hin-story-precis']))
chk('T5 sources key pinned', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['hin-ch06-ground']))
chk('T6 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `${lesson.concepts.length}`)
chk('T7 objectives 4-6', (lesson.objectives ?? []).length >= 4 && (lesson.objectives ?? []).length <= 6, `${(lesson.objectives ?? []).length}`)
chk('T8 no words field (honest count)', lesson.words === undefined)

/* ---------------- word floor ---------------- */
const wc = countLessonWords(lesson)
chk('T9 word floor >= 6000', wc >= 6000, `${wc}`)

/* ---------------- quiz census ---------------- */
const quizzes = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('T10 exactly one quiz', quizzes.length === 1, `${quizzes.length}`)
const quiz = quizzes[0]
const keys = quiz ? quiz.items.map((it) => it.answer) : []
chk('T11 quiz key pinned EXACTLY [1, 2, 3, 3, 0]', JSON.stringify(keys) === JSON.stringify([1, 2, 3, 3, 0]), JSON.stringify(keys))
chk('T12 quiz has 5 items', (quiz?.items.length ?? 0) === 5)
chk('T13 every item exactly 5 options', (quiz?.items ?? []).every((it) => it.options.length === 5))
chk('T14 every explain >= 60 chars', (quiz?.items ?? []).every((it) => it.explain.length >= 60), (quiz?.items ?? []).map((it) => it.explain.length).join(','))
chk('T15 every quiz q substantive', (quiz?.items ?? []).every((it) => it.q.length > 20))
chk('T16 every answer index in 0-4', (quiz?.items ?? []).every((it) => it.answer >= 0 && it.answer <= 4))
const quizCovers = ['व्याकरणिक निशान', '1961', '240 / 2 = 120', '>= 200', 'three times'].every((s) => (quiz?.items ?? []).some((it) => (it.q + it.options.join(' ') + it.explain).includes(s)))
chk('T17 quiz covers fields+CSTT+rate+bands+protocol', quizCovers)

/* ---------------- exercises census ---------------- */
const exBlocks = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
chk('T18 exactly one exercises block', exBlocks.length === 1)
const ex = exBlocks[0]
const levels = ex ? ex.sets.map((s) => [s.level, s.questions.length] as const) : []
const census = JSON.stringify(levels.map(([, n]) => n)) === JSON.stringify([2, 3, 3, 3, 2, 2])
chk('T19 census L1..L6 = 2/3/3/3/2/2', census, JSON.stringify(levels))
const totalQ = ex ? ex.sets.reduce((a, s) => a + s.questions.length, 0) : 0
chk('T20 15 questions total', totalQ === 15, `${totalQ}`)
const allLevels = ex ? ex.sets.map((s) => s.level).join() === 'L1,L2,L3,L4,L5,L6' : false
chk('T21 levels in order L1..L6', allLevels)
const allSteps = ex ? ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 2)) : false
chk('T22 every solution a steps array (>= 2 lines)', allSteps)
const solLead = ex ? ex.sets.every((s) => s.questions.every((q) => String(q.solution[0] ?? '').startsWith('Sol.'))) : false
chk('T23 every chain opens Sol.', solLead)
const CONNECT = ['Now,', 'Then,', 'So,', 'or', 'Case (i):']
const chainMid = ex ? ex.sets.every((s) => s.questions.every((q) => (Array.isArray(q.solution) ? q.solution : [q.solution]).slice(1, -1).every((l) => CONNECT.some((c) => l.startsWith(c))))) : false
chk('T24 middle lines led by Now,/Then,/So,/or/Case (i):', chainMid)
const chainEnd = ex ? ex.sets.every((s) => s.questions.every((q) => String(q.solution[q.solution.length - 1] ?? '').includes('Hence'))) : false
chk('T25 every chain ends on a Hence line', chainEnd)
const allAns = ex ? ex.sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.trim().length > 0)) : false
chk('T26 every question carries an answer string', allAns)
const noPrefix = ex ? ex.sets.every((s) => s.questions.every((q) => !/^(Answer|Hence)\s*:/.test(String(q.answer)))) : false
chk('T27 no Answer:/Hence: literal prefix in answers', noPrefix)
const qLong = ex ? ex.sets.every((s) => s.questions.every((q) => q.q.length > 25)) : false
chk('T28 every exercise q substantive (> 25 chars)', qLong)

/* ---------------- solution figures ---------------- */
let solFigs = 0
if (ex) for (const s of ex.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
chk('T29 solution figures >= 3', solFigs >= 3, `${solFigs}`)
const solSvgOk = ex ? ex.sets.every((s) => s.questions.every((q) => (q.figures ?? []).every((f) => f.svg.includes('<svg') && f.svg.includes('aria-label=') && f.caption.length > 10))) : false
chk('T30 solution figures carry real aria-labelled svg + captions', solSvgOk)

/* ---------------- body figures ---------------- */
const figs = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
chk('T31 body figures >= 4', figs.length >= 4, `${figs.length}`)
chk('T32 every body figure aria-labelled', figs.every((f) => f.svg.includes('aria-label=')))
chk('T33 every body figure has viewBox', figs.every((f) => f.svg.includes('viewBox=')))
chk('T34 every body figure role="img"', figs.every((f) => f.svg.includes('role="img"')))
chk('T35 captions plain (no "Figure " prefix)', figs.every((f) => !f.caption.startsWith('Figure ')))
chk('T36 captions substantive (> 30 chars)', figs.every((f) => f.caption.length > 30))
const figNames = ['hin6DEntrySvg', 'hin6DwpmSvg', 'hin6DBandsSvg', 'hin6DThreeSvg', 'hin6DFamilySvg']
chk('T37 all five planned body builders used', figNames.every((n) => src.includes(`${n}()`)), figNames.filter((n) => !src.includes(`${n}()`)).join(','))

/* ---------------- craft floors ---------------- */
const kinds = lesson.blocks.map((b) => b.kind)
const countK = (k: string): number => kinds.filter((x) => x === k).length
chk('T38 terms >= 1', countK('terms') >= 1, `${countK('terms')}`)
chk('T39 derivation >= 1', countK('derivation') >= 1, `${countK('derivation')}`)
chk('T40 formula >= 1', countK('formula') >= 1, `${countK('formula')}`)
chk('T41 example >= 1', countK('example') >= 1, `${countK('example')}`)
chk('T42 table >= 1', countK('table') >= 1, `${countK('table')}`)
chk('T43 paras >= 12 (prose depth)', countK('para') >= 12, `${countK('para')}`)
chk('T44 headings >= 4', countK('heading') >= 4, `${countK('heading')}`)
chk('T45 lists >= 1', countK('list') >= 1, `${countK('list')}`)
const callouts = lesson.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone)
chk('T46 callouts >= 4', callouts.length >= 4, `${callouts.length}`)
chk('T47 tone definition planted', callouts.includes('definition'))
chk('T48 tone insight planted', callouts.includes('insight'))
chk('T49 tone exam planted', callouts.includes('exam'))

/* ---------------- PIN: the entry\u2019s 5 fields (exact labels) ---------------- */
const tables = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table')
const fieldsTable = tables.find((t) => (t.caption ?? '').includes('five fields'))
chk('P1 five-fields table present', fieldsTable !== undefined)
const FIELDS = [
  'मुख्य शब्द (the headword)',
  'व्याकरणिक निशान (the grammar tag)',
  'अर्थ (the meaning line)',
  'प्रयोग (the usage example)',
  'सगे-संबंधी (the family: पर्याय and विलोम)',
]
chk('P2 fields table EXACTLY 5 rows, pinned labels in order', fieldsTable !== undefined && JSON.stringify(fieldsTable.rows.map((r) => r[0])) === JSON.stringify(FIELDS), fieldsTable ? `${fieldsTable.rows.length} rows` : '')

/* ---------------- PIN: the worked सुख entry + its real family ---------------- */
chk('P3 the worked entry\u2019s tag, meaning line and usage present', src.includes('संज्ञा') && src.includes('मन की प्रसन्नता') && src.includes('सच्चा सुख मेहनत में है।'))
const FAMILY = ['हर्ष', 'आनंद', 'प्रसन्नता', 'दुख', 'पर्याय', 'विलोम']
chk('P4 the family is real: 3 पर्याय + 1 विलोम, named', FAMILY.every((w) => src.includes(w)), FAMILY.filter((w) => !src.includes(w)).join(','))
const examples = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'example' }> => b.kind === 'example')
const workedEntry = examples.find((e) => (e.answer ?? '').includes('हर्ष'))
chk('P5 the worked सुख example carries the full five-field answer', workedEntry !== undefined && (workedEntry?.answer ?? '').includes('संज्ञा') && (workedEntry?.answer ?? '').includes('दुख'))

/* ---------------- PIN: the two real anchors ---------------- */
chk('P6 the CSTT named in full', src.includes('केंद्रीय वैज्ञानिक तथा औद्योगिक शब्दावली आयोग') && src.includes('Commission for Scientific and Technical Terminology'))
chk('P7 anchor years exact: CSTT 1961, Act 1963', src.includes('set up in 1961') && src.includes('Act of 1963') && src.includes('1961') && src.includes('1963'))
chk('P8 the Rajbhasha framed: coins technical vocabulary, governs official use', src.includes('coins the technical vocabulary of the Rajbhasha') && src.includes('official use of the language'))

/* ---------------- PIN: the fluency arithmetic (verified by code) ---------------- */
const rateOk = 240 / 2 === 120 && 240 / 1.5 === 160 && Math.round(240 / 1.7) === 141
chk('P9 the rates are TRUE arithmetic (code-verified)', rateOk, `240/2=${240 / 2}, 240/1.5=${240 / 1.5}, round(240/1.7)=${Math.round(240 / 1.7)}`)
chk('P10 both pinned equations printed + the law', src.includes('240 / 2 = 120') && src.includes('240 / 1.5 = 160') && src.includes('wpm = words ÷ minutes'))
const r240 = 240
const inverseOk = r240 / 200 === 1.2 && r240 / 100 === 2.4 && r240 / 4 === 60 && r240 / 2.5 === 96
chk('P11 the exercise arithmetic true (60/96/1.2/2.4, code-verified)', inverseOk, `240/4=${240 / 4}, 240/2.5=${240 / 2.5}, 240/200=${240 / 200}, 240/100=${240 / 100}`)

/* ---------------- PIN: the 4-band rubric (exact rows, own labels) ---------------- */
const bandTable = tables.find((t) => (t.caption ?? '').includes('drill rubric'))
chk('P12 band table present', bandTable !== undefined)
const BANDS = [['< 100', 'धीरे'], ['100-149', 'सहज'], ['150-199', 'तेज़'], ['>= 200', 'प्रवाह']]
chk('P13 band table EXACTLY 4 rows, thresholds + names in order', bandTable !== undefined && JSON.stringify(bandTable.rows) === JSON.stringify(BANDS), bandTable ? `${bandTable.rows.length} rows` : '')
chk('P14 the bands honestly labelled the book\u2019s own', bandTable !== undefined && (bandTable.caption ?? '').includes('our own drill rubric') && src.includes('never a research claim'))

/* ---------------- PIN: the 3-reading protocol log ---------------- */
const logTable = tables.find((t) => (t.caption ?? '').includes('drill log'))
chk('P15 drill-log table present with 3 reads', logTable !== undefined && logTable.rows.length === 3)
const logRows = logTable ? logTable.rows.map((r) => r[0]) : []
chk('P16 the log reads reading 1, 2, 3 in order', JSON.stringify(logRows) === JSON.stringify(['reading 1', 'reading 2', 'reading 3']), JSON.stringify(logRows))
const logTimes = logTable ? logTable.rows.map((r) => r[1]) : []
const logRates = logTable ? logTable.rows.map((r) => r[2]) : []
chk('P17 the worked log times/rates true (2.0→120, 1.7→141, 1.5→160)', JSON.stringify(logTimes) === JSON.stringify(['2.0', '1.7', '1.5']) && JSON.stringify(logRates) === JSON.stringify(['120', '141', '160']) && rateOk, `${logTimes.join('/')} → ${logRates.join('/')}`)
chk('P18 the log times labelled composed examples', logTable !== undefined && (logTable.caption ?? '').includes('composed examples'))
const protocolList = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'list' }> => b.kind === 'list').find((l) => l.items.length === 3 && l.items.some((i) => i.includes('reading 1')))
chk('P19 the 3-reading protocol runs as a three-item list', protocolList !== undefined)

/* ---------------- PIN: the 240-word composed passage, counted by code ---------------- */
const passageMatch = src.match(/गाँव की सुबह साफ़ थी।[\s\S]*?फिर बजी।/)
const passageWords = passageMatch ? passageMatch[0].trim().split(/\s+/).length : 0
chk('P20 the drill passage counts EXACTLY 240 words (code-verified)', passageWords === 240, `${passageWords} words`)
chk('P21 the passage labelled a composed drill passage', src.includes('composed drill passage') && src.includes('composed examples'))

/* ---------------- SVG hygiene ---------------- */
const svgCount = (src.match(/<svg /g) ?? []).length
const ariaCount = (src.match(/aria-label="/g) ?? []).length
const roleCount = (src.match(/role="img"/g) ?? []).length
chk('S1 every svg root carries role + aria-label', svgCount === ariaCount && svgCount === roleCount && svgCount >= 9, `${svgCount} svgs, ${ariaCount} aria, ${roleCount} roles`)
chk('S2 no <image> inside svg (no rasters)', !src.includes('<image'))
const textSpans = [...src.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map((m) => m[1])
chk('S3 no $ inside svg text nodes', textSpans.every((t) => !t.includes('$')), `${textSpans.length} text nodes`)
chk('S4 no ^ inside svg text nodes', textSpans.every((t) => !t.includes('^')))
chk('S5 no hyphen-minus used as a minus sign in svg text', textSpans.every((t) => !/\s-\s/.test(t)))
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const allowed = new Set(['#1c1917', '#166534', '#16a34a', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
const stray = [...new Set(hexes.filter((h) => !allowed.has(h)))]
chk('S6 palette: every hex in the warm vivid set', stray.length === 0, stray.join(','))
const blue = /#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/i
chk('S7 no blue/indigo anywhere', !blue.test(src))
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
chk('S8 no retired hexes', retired.every((h) => !src.includes(h)))
const haloUses = (src.match(/hin6Dhalo/g) ?? []).length
chk('S9 white halo applied broadly (>= 60 uses)', haloUses >= 60, `${haloUses}`)

/* ---------------- escape laws ---------------- */
const stripped = src
  .replace(/latex:\s*'[^']*'/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/\$[^$\n]*\$/g, ' ')
chk('E1 no carets outside KaTeX fields', (stripped.match(/\^/g) ?? []).length === 0, `${(stripped.match(/\^/g) ?? []).length}`)
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
chk('E2 no lone backslash-letter TeX', lone.length === 0, lone.slice(0, 4).join(' '))
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
chk('E3 all unicode escapes well-formed \\uXXXX', badU.length === 0)
const latexFields = [...src.matchAll(/latex:\s*'([^']*)'/g)].map((m) => m[1])
const texOk = latexFields.every((f) => /^(?:[^\\]|\\\\)*$/.test(f))
chk('E4 TeX commands double-backslashed only', latexFields.length >= 2 && texOk, `${latexFields.length} latex fields`)

/* ---------------- Devanagari floor ---------------- */
const dev = (src.match(/[\u0900-\u097F]/g) ?? []).length
chk('D1 Devanagari >= 1500 codepoints', dev >= 1500, `${dev}`)

/* ---------------- id freshness vs the shipped chapters ---------------- */
for (const n of ['01', '02', '03', '04', '05']) {
  const shipped = readFileSync(`${HERE}/../../../src/data/library/books/languages/hindi/ch-${n}.ts`, 'utf-8')
  chk(`D2 id unused in shipped ch-${n}`, !shipped.includes(`'${id}'`))
}

/* ---------------- pinned words present verbatim ---------------- */
const PINNED = ['शब्दकोश', 'मुख्य शब्द', 'व्याकरणिक निशान', 'अर्थ', 'प्रयोग', 'सगे-संबंधी', 'पर्याय', 'विलोम', 'संज्ञा', 'हर्ष', 'आनंद', 'प्रसन्नता', 'दुख', '1961', '1963', 'wpm = words ÷ minutes', '< 100', '>= 200', 'धीरे', 'सहज', 'तेज़', 'प्रवाह', 'the Hindi-Hindi turn', 'the headword in the middle', 'exam-style', 'our own drill rubric', 'composed drill passage', '240-word passage', 'three times']
PINNED.forEach((w, i) => chk(`W.${i} pinned string "${w.slice(0, 20)}" present`, src.includes(w)))

console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL > 0) {
  console.log('FAILED CHECKS:')
  for (const f of fails) console.log(`  - ${f}`)
  process.exit(1)
}
