import { lessonPol704 } from './part-pol704'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

export {}

/**
 * v-pol704.ts — the per-seat verify-first engine for political-science ch.7
 * lesson 7.4 "The Judiciary and Judicial Review" (exam-gap lane RUN 62,
 * task 4-D; orchestrator direct-written per the empty-death ladder).
 */

const HERE = import.meta.dir
const src = readFileSync(`${HERE}/part-pol704.ts`, 'utf-8')

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (name: string, ok: boolean, note = ''): void => {
  if (ok) PASS++
  else { FAIL++; fails.push(name) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${note ? '  -- ' + note : ''}`)
}

const lesson = lessonPol704

chk('T1 id pinned', lesson.id === 'pol-judiciary-judicial-review', lesson.id)
chk('T2 number pinned 7.4', lesson.number === '7.4', lesson.number)
chk('T3 title pinned', lesson.title === 'The Judiciary and Judicial Review')
chk('T4 prerequisites pinned', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['pol-union-executive-parliament']))
chk('T5 sources pinned', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw']))
chk('T6 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `${lesson.concepts.length}`)
chk('T7 objectives 4-6', (lesson.objectives ?? []).length >= 4 && (lesson.objectives ?? []).length <= 6, `${(lesson.objectives ?? []).length}`)
chk('T8 no words field', lesson.words === undefined)

const wc = countLessonWords(lesson)
chk('T9 word floor >= 6000', wc >= 6000, `${wc}`)

const quiz = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('T10 exactly one quiz', !!quiz)
const key = quiz ? quiz.items.map((it) => it.answer) : []
chk('T11 quiz key pinned [3,3,1,4,0]', JSON.stringify(key) === JSON.stringify([3, 3, 1, 4, 0]), JSON.stringify(key))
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
chk('T24 callout tones include definition+exam+warn+insight', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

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
  ['P01 Articles 124-147', 'Articles 124 to 147'],
  ['P02 bench 1+33=34', '1 + 33 = 34'],
  ['P03 2019 amendment', '2019 amendment'],
  ['P04 original 1+7=8', '1 + 7 = 8'],
  ['P05 Second Judges 1993', 'Second Judges Case (1993)'],
  ['P06 Third Judges 1998 CJI+4', 'CJI plus FOUR'],
  ['P07 99th Amendment NJAC', '99th Amendment'],
  ['P08 struck 16 October 2015', '16 October 2015'],
  ['P09 4:1 margin', 'four judges to one'],
  ['P10 qualifications 5/10/jurist', 'distinguished jurist'],
  ['P11 retire 65', '65 at the Supreme Court'],
  ['P12 HC retire 62', '62'],
  ['P13 removal 124(4) special majority', 'Article 124(4)'],
  ['P14 never removed + Ramaswami 1993', 'Ramaswami'],
  ['P15 original 131', 'Article 131'],
  ['P16 writ 32 heart and soul', 'heart and soul'],
  ['P17 appellate 132-136', '132 to 136'],
  ['P18 SLP 136', 'special leave petition'],
  ['P19 advisory 143', 'Article 143'],
  ['P20 review 137', 'Article 137'],
  ['P21 curative Rupa Ashok Hurra 2002', 'Rupa Ashok Hurra'],
  ['P22 25 High Courts', '25 today'],
  ['P23 Amaravati 1 January 2019', 'Amaravati'],
  ['P24 Article 226 wider', 'any other purpose'],
  ['P25 width vs height', 'wider at 226, higher at 32'],
  ['P26 tribunals 323A/323B', 'Article 323A'],
  ['P27 42nd Amendment 1976 tribunals', '42nd Amendment (1976)'],
  ['P28 CAT 1985', 'Act of 1985'],
  ['P29 Chandra Kumar 1997', 'Chandra Kumar (1997)'],
  ['P30 review basic structure', 'part of the basic structure'],
  ['P31 PIL SP Gupta 1981', 'S.P. Gupta (1981)'],
  ['P32 Hussainara Khatoon 1979', 'Hussainara Khatoon (1979)'],
  ['P33 undertrials', 'undertrial'],
  ['P34 Article 39A legal aid 42nd', 'Article 39A'],
  ['P35 Lok Adalats 1987 Act', 'Legal Services Authorities Act, 1987'],
  ['P36 Ram Jawaya Kapur 1955', 'Ram Jawaya Kapur (1955)'],
  ['P37 Article 50 separation', 'Article 50'],
  ['P38 review chain 1951->1967->1973->1980', 'Shankari Prasad'],
  ['P39 Golak Nath 1967', 'Golak Nath (1967)'],
  ['P40 Kesavananda 1973', 'Kesavananda Bharati (1973)'],
  ['P41 Minerva Mills 1980', 'Minerva Mills (1980)'],
  ['P42 pointer to 6.3', 'pol-basic-structure-earned'],
  ['P43 5 doors + 1 attic', 'Five doors, one attic'],
  ['P44 consolidated fund salaries', 'Consolidated Fund'],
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
