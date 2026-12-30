import { lessonHin601 } from './part-hin601'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

export {}

/**
 * v-hin601.ts — the per-seat verify-first engine for hindi ch.6
 * lesson 6.1 "The Reading Ladder" (exam-gap lane RUN 60, task 3-a).
 * Re-checks every pinned number (the ladder, the Premchand census, the six
 * headline moves, the three composed pairs) + the format census; prints
 * exactly `ENGINE: <N> PASS / 0 FAIL` and exits 1 on any FAIL.
 */

const HERE = import.meta.dir
const SRC = `${HERE}/part-hin601.ts`
const src = readFileSync(SRC, 'utf-8')

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (name: string, ok: boolean, note = ''): void => {
  if (ok) PASS++
  else { FAIL++; fails.push(name) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${note ? '  -- ' + note : ''}`)
}

const lesson = lessonHin601
const id = lesson.id
const number = lesson.number
const title = lesson.title

/* ---------------- identity ---------------- */
chk('T1 id pinned hin-reading-ladder', id === 'hin-reading-ladder', id)
chk('T2 number pinned 6.1', number === '6.1', number)
chk('T3 title pinned The Reading Ladder', title === 'The Reading Ladder')
chk('T4 prerequisites pinned', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['hin-gender-memory-method']))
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
chk('T11 quiz key pinned EXACTLY [4, 4, 1, 0, 2]', JSON.stringify(keys) === JSON.stringify([4, 4, 1, 0, 2]), JSON.stringify(keys))
chk('T12 quiz has 5 items', (quiz?.items.length ?? 0) === 5)
chk('T13 every item exactly 5 options', (quiz?.items ?? []).every((it) => it.options.length === 5))
chk('T14 every explain >= 60 chars', (quiz?.items ?? []).every((it) => it.explain.length >= 60), (quiz?.items ?? []).map((it) => it.explain.length).join(','))
chk('T15 every quiz q substantive', (quiz?.items ?? []).every((it) => it.q.length > 20))
chk('T16 every answer index in 0-4', (quiz?.items ?? []).every((it) => it.answer >= 0 && it.answer <= 4))
const quizCovers = ['समाचार', 'ईदगाह', 'copula', 'body words', 'drill ladder'].every((s) => (quiz?.items ?? []).some((it) => (it.q + it.options.join(' ') + it.explain).includes(s)))
chk('T17 quiz covers rungs+tongs+copula+discipline+honesty', quizCovers)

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
const chainMid = ex ? ex.sets.every((s) => s.questions.every((q) => q.solution.slice(1, -1).every((l) => CONNECT.some((c) => l.startsWith(c))))) : false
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
const figNames = ['hin6AWelcomeSvg', 'hin6ALadderSvg', 'hin6AShelfSvg', 'hin6AHeadlineSvg', 'hin6AWeekSvg']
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

/* ---------------- PIN: the reading-ladder table (4 rows) ---------------- */
const tables = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table')
const ladderTable = tables.find((t) => (t.caption ?? '').includes('reading ladder'))
chk('P1 ladder table present', ladderTable !== undefined)
const LAD = [
  ['बुनियाद', '8 words', '200 words', 'the present-tense set only (है / हैं / मैं जाता हूँ)'],
  ['कहानी', '15 words', '600 words', 'the habitual + the simple past (था / थी) joins'],
  ['प्रेमचंद', 'full sentences', 'full vocabulary', 'the full ch.1-5 grammar engaged'],
  ['समाचार', 'the bulletin register', 'the telegraphic headline craft', 'the six headline moves (सुर्ख़ी के छह तरीके)'],
]
chk('P2 ladder has EXACTLY 4 rows, pinned cells', ladderTable !== undefined && JSON.stringify(ladderTable.rows) === JSON.stringify(LAD), ladderTable ? `${ladderTable.rows.length} rows` : '')
chk('P3 ladder labelled the book\u2019s own drill ladder', ladderTable !== undefined && (ladderTable.caption ?? '').includes('our own drill ladder'))

/* ---------------- PIN: the Premchand starter census ---------------- */
const shelfTable = tables.find((t) => (t.caption ?? '').includes('census') || (t.caption ?? '').includes('starter shelf'))
chk('P4 shelf table present', shelfTable !== undefined)
const TALES = ['ईदगाह', 'पंच परमेश्वर', 'बड़े भाई साहब', 'पूस की रात', 'नमक का दारोगा']
chk('P5 shelf has EXACTLY 5 real tales, in order', shelfTable !== undefined && shelfTable.rows.length === 5 && JSON.stringify(shelfTable.rows.map((r) => r[0])) === JSON.stringify(TALES), shelfTable ? `${shelfTable.rows.length}` : '')
chk('P6 the real dates: born 1880, died 1936', src.includes('born in 1880') && src.includes('died in 1936') && src.includes('1880') && src.includes('1936'))
chk('P7 गोदान published 1936', src.includes('गोदान') && /गोदान[^।]{0,80}1936/.test(src))
const WIT = ['हामिद', 'चिमटा', 'अमीना', 'जुम्मन शेख', 'अलगू चौधरी', 'panchayat']
chk('P8 both canonical witnesses named', WIT.every((w) => src.includes(w)), WIT.filter((w) => !src.includes(w)).join(','))

/* ---------------- PIN: the headline census (6 moves) ---------------- */
const MOVES = ['the verb pushed forward', 'the copula dropped', 'the compound-noun chain', 'the colon headline', 'the quote headline', 'the number-forward headline']
chk('P9 all six headline moves named', MOVES.every((m) => src.includes(m)), MOVES.filter((m) => !src.includes(m)).join(','))
const moveList = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'list' }> => b.kind === 'list').find((l) => l.items.length === 6 && l.items.some((i) => i.includes('the verb pushed forward')))
chk('P10 the moves run as a six-item roman list', moveList !== undefined)

/* ---------------- PIN: the 3 composed before/after pairs ---------------- */
const pairsTable = tables.find((t) => (t.caption ?? '').includes('before/after'))
chk('P11 pairs table present', pairsTable !== undefined)
const BODIES = [
  'मुख्यमंत्री ने कल गाँव के नए स्कूल भवन का फीता काटकर उद्घाटन किया।',
  'आज सुबह शहर के सबसे बड़े बाज़ार में सब्ज़ियों के दाम अचानक बढ़ गए।',
  'मौसम विभाग ने अगले सप्ताह पहाड़ों पर बारिश की भरपूर संभावना जताई है।',
]
const HEADS = [
  'मंत्री की पहल: नए स्कूल का उद्घाटन',
  'बाज़ार में सब्ज़ी के दाम अचानक बढ़े',
  'अगले सप्ताह पहाड़ों पर बारिश की संभावना',
]
const PINNED_PAIRS = BODIES.map((b, i) => [b, HEADS[i], [13, 14, 13][i].toString(), '7'])
chk('P12 pairs verbatim + counts columns (13/7, 14/7, 13/7)', pairsTable !== undefined && JSON.stringify(pairsTable.rows) === JSON.stringify(PINNED_PAIRS))
const recount = BODIES.map((b) => b.trim().split(/\s+/).length)
const headCount = HEADS.map((h) => h.trim().split(/\s+/).length)
chk('P13 independent recount: bodies 13/14/13', JSON.stringify(recount) === JSON.stringify([13, 14, 13]), recount.join(','))
chk('P14 independent recount: headlines 7/7/7', JSON.stringify(headCount) === JSON.stringify([7, 7, 7]), headCount.join(','))
chk('P15 the compression discipline holds: headline < body', recount.every((bw, i) => headCount[i] < bw))
chk('P16 pairs labelled composed, never real dated headlines', src.includes('labelled composed') && src.includes('never real dated headlines') && src.includes('composed drill example'))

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
const allowed = new Set(['#1c1917', '#166534', '#16a34a', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
const stray = [...new Set(hexes.filter((h) => !allowed.has(h)))]
chk('S6 palette: every hex in the warm vivid set', stray.length === 0, stray.join(','))
const blue = /#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/i
chk('S7 no blue/indigo anywhere', !blue.test(src))
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
chk('S8 no retired hexes', retired.every((h) => !src.includes(h)))
const haloUses = (src.match(/hin6Ahalo/g) ?? []).length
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
const PINNED = ['बुनियाद', 'कहानी', 'प्रेमचंद', 'समाचार', 'our own drill ladder', 'the bulletin register', 'the telegraphic headline craft', 'है / हैं / मैं जाता हूँ', 'था / थी', 'सुर्ख़ी के छह तरीके', 'headline words < body words']
PINNED.forEach((w, i) => chk(`W.${i} pinned string "${w.slice(0, 20)}" present`, src.includes(w)))

console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL > 0) {
  console.log('FAILED CHECKS:')
  for (const f of fails) console.log(`  - ${f}`)
  process.exit(1)
}
