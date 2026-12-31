import { lessonPol703 } from './part-pol703'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

export {}

/**
 * v-pol703.ts — the per-seat verify-first engine for political-science ch.7
 * lesson 7.3 "The Union Executive and the Parliament" (exam-gap lane RUN 62,
 * task 4-C; orchestrator direct-written per the empty-death ladder).
 */

const HERE = import.meta.dir
const src = readFileSync(`${HERE}/part-pol703.ts`, 'utf-8')

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (name: string, ok: boolean, note = ''): void => {
  if (ok) PASS++
  else { FAIL++; fails.push(name) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${note ? '  -- ' + note : ''}`)
}

const lesson = lessonPol703

chk('T1 id pinned', lesson.id === 'pol-union-executive-parliament', lesson.id)
chk('T2 number pinned 7.3', lesson.number === '7.3', lesson.number)
chk('T3 title pinned', lesson.title === 'The Union Executive and the Parliament')
chk('T4 prerequisites pinned', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['pol-federal-structure-challenges']))
chk('T5 sources pinned', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw']))
chk('T6 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `${lesson.concepts.length}`)
chk('T7 objectives 4-6', (lesson.objectives ?? []).length >= 4 && (lesson.objectives ?? []).length <= 6, `${(lesson.objectives ?? []).length}`)
chk('T8 no words field', lesson.words === undefined)

const wc = countLessonWords(lesson)
chk('T9 word floor >= 6000', wc >= 6000, `${wc}`)

const quiz = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('T10 exactly one quiz', !!quiz)
const key = quiz ? quiz.items.map((it) => it.answer) : []
chk('T11 quiz key pinned [4,3,2,1,1]', JSON.stringify(key) === JSON.stringify([4, 3, 2, 1, 1]), JSON.stringify(key))
chk('T12 quiz 5 items x 5 options + explain', !!quiz && quiz.items.length === 5 && quiz.items.every((it) => it.options.length === 5 && !!it.explain && !!it.q))
chk('T13 quiz options distinct', !!quiz && quiz.items.every((it) => new Set(it.options).size === 5))

const ex = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const counts = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
chk('T14 census 2/3/3/3/2/2', JSON.stringify(counts) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }), JSON.stringify(counts))
chk('T15 15 questions total', sets.reduce((a, s) => a + s.questions.length, 0) === 15)
chk('T16 every solution a steps array ending Hence', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && /Hence/i.test(String(q.solution[q.solution.length - 1])))))
chk('T17 every question carries an answer', sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))
chk('T18 first solution line carries Sol.', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && /Sol\./.test(String(q.solution[0])))))

const kinds = lesson.blocks.map((b) => b.kind)
chk('T19 terms >= 1', kinds.filter((k) => k === 'terms').length >= 1)
chk('T20 derivation >= 1', kinds.filter((k) => k === 'derivation').length >= 1)
chk('T21 formula >= 1', kinds.filter((k) => k === 'formula').length >= 1)
chk('T22 example >= 1', kinds.filter((k) => k === 'example').length >= 1)
chk('T23 table >= 1', kinds.filter((k) => k === 'table').length >= 1)
const tones = new Set(lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'callout' }> => b.kind === 'callout').map((b) => b.tone))
chk('T24 callout tones include definition+exam+warn', tones.has('definition') && tones.has('exam') && tones.has('warn'), [...tones].join(','))

const figs = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
chk('T25 body figures >= 4', figs.length >= 4, `${figs.length}`)
chk('T26 every body figure has aria-label + role', figs.every((f) => f.svg.includes('aria-label="') && f.svg.includes('role="img"')))
chk('T27 captions plain', figs.every((f) => !f.caption.startsWith('Figure ')))
let solFigs = 0
for (const b of lesson.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
chk('T28 solution figures >= 3', solFigs >= 3, `${solFigs}`)

const PINS: Array<[string, string]> = [
  ['P01 Articles 52-62', 'Articles 52 to 62'],
  ['P02 the 2022 college 4,803', '4,803 electors'],
  ['P03 771 MPs', '771 MPs'],
  ['P04 4,032 MLAs', '4,032 MLAs'],
  ['P05 Murmu 676,803', '676,803'],
  ['P06 Sinha 380,177', '380,177'],
  ['P07 total 1,056,980', '1,056,980'],
  ['P08 quota 528,491', '528,491'],
  ['P09 margin 296,626', '296,626'],
  ['P10 share 64.03%', '64.03'],
  ['P11 MP value 700', '700 in the 2022 election'],
  ['P12 1971 census yardstick', '1971'],
  ['P13 x 1000 divisor', 'times one thousand'],
  ['P14 Article 61 impeachment', 'Article 61'],
  ['P15 14-day notice', '14-day notice'],
  ['P16 2/3 total membership both houses', 'two-thirds majority of the TOTAL membership'],
  ['P17 never used', 'never once been used'],
  ['P18 Article 75 appointments', 'Article 75'],
  ['P19 Article 76 AG', 'Article 76'],
  ['P20 Articles 85/86', 'Article 85'],
  ['P21 Article 108 joint sittings', 'joint sitting'],
  ['P22 Dowry 1961', 'Dowry Prohibition Bill'],
  ['P23 Banking Repeal 1978', 'Banking Service Commission (Repeal) Bill'],
  ['P24 POTA 2002', 'POTA in 2002'],
  ['P25 exactly three', 'Exactly three times'],
  ['P26 Article 111 vetoes', 'Article 111'],
  ['P27 suspensive veto', 'suspensive veto'],
  ['P28 pocket veto', 'pocket veto'],
  ['P29 Zail Singh 1986', 'Zail Singh'],
  ['P30 Indian Post Office (Amendment) Bill', 'Indian Post Office (Amendment) Bill'],
  ['P31 Article 201 absolute on reserved state bills', 'Article 201'],
  ['P32 money bill deemed assent 14 days', 'deemed assent after 14 days'],
  ['P33 Article 123 ordinance', 'Article 123'],
  ['P34 44th Amendment written advice', '44th Amendment'],
  ['P35 six weeks approval', 'SIX WEEKS'],
  ['P36 Article 74 binding advice', 'Article 74'],
  ['P37 42nd binding + 44th reconsideration', '42nd Amendment'],
  ['P38 collective responsibility', 'collectively responsible'],
  ['P39 15% cap', 'FIFTEEN PERCENT'],
  ['P40 81.45 -> 81', '81.45'],
  ['P41 LS 552/543', '552'],
  ['P42 RS 250 = 238 + 12 / 245', '238'],
  ['P43 RS permanent 1/3 every 2 years', 'one third of its members retire every two years'],
  ['P44 six-year terms', 'six years'],
  ['P45 quorum one-tenth Article 100', 'one tenth'],
  ['P46 Speaker Article 93', 'Article 93'],
  ['P47 VP chairs RS Article 64', 'Article 64'],
  ['P48 privileges Article 105', 'Article 105'],
  ['P49 Tenth Schedule 52nd 1985', '52nd Amendment (1985)'],
  ['P50 91st 2003 bulk defection', '91st Amendment (2003) closed the bulk-defection door'],
  ['P51 Kihoto Hollohan 1992', 'Kihoto Hollohan'],
  ['P52 PAC 22 = 15 + 7', '15 from the Lok Sabha and 7 from the Rajya Sabha'],
  ['P53 Estimates 30 all LS', 'ALL from the Lok Sabha'],
  ['P54 CPU 22', 'Committee on Public Undertakings'],
  ['P55 24 DRSCs 31 = 21 + 10, 1993', 'set up in 1993'],
  ['P56 24 x 31 = 744', '744'],
  ['P57 Article 110 money bill', 'Article 110'],
  ['P58 Speaker certifies 110(3)', 'the certificate is final'],
  ['P59 RS 14 days recommendations', 'hold it 14 days'],
  ['P60 three sessions Article 85', 'three sessions'],
]
for (const [name, token] of PINS) chk(name, src.includes(token), token)

chk('S1 no $ inside svg <text>', !/<text[^>]*>[^<]*\$/.test(src))
chk('S2 no ^ anywhere outside latex', (src.replace(/latex: `[^`]*`/g, ' ').match(/\^/g) ?? []).length === 0)
chk('S3 no lone backslash-letter', ((src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')).length === 0)
chk('S4 no retired hexes', !/#3f6212|#365314|#6b7a72|#b45309|#9a6b2f|#4d7c0f|#1f5c4d|#123f35|#7c2d12|#9a3412|#fdf8ef|#f5eddd|#d8d2c2|#b9c6bd|#b9c4bd/.test(src))
chk('S5 no blue/indigo', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/.test(src))

console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL > 0) {
  console.log('FAILED CHECKS:')
  for (const f of fails) console.log(`  - ${f}`)
  process.exit(1)
}
