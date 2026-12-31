import { lessonPol705 } from './part-pol705'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

export {}

/**
 * v-pol705.ts — the per-seat verify-first engine for political-science ch.7
 * lesson 7.5 "The Bodies' Census and the RPA" (exam-gap lane RUN 62,
 * task 4-E; orchestrator direct-written per the empty-death ladder).
 */

const HERE = import.meta.dir
const src = readFileSync(`${HERE}/part-pol705.ts`, 'utf-8')

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (name: string, ok: boolean, note = ''): void => {
  if (ok) PASS++
  else { FAIL++; fails.push(name) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${note ? '  -- ' + note : ''}`)
}

const lesson = lessonPol705

chk('T1 id pinned', lesson.id === 'pol-bodies-census-rpa', lesson.id)
chk('T2 number pinned 7.5', lesson.number === '7.5', lesson.number)
chk('T3 title pinned', lesson.title === 'The Bodies\u2019 Census and the RPA')
chk('T4 prerequisites pinned', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['pol-judiciary-judicial-review']))
chk('T5 sources pinned', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw']))
chk('T6 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `${lesson.concepts.length}`)
chk('T7 objectives 4-6', (lesson.objectives ?? []).length >= 4 && (lesson.objectives ?? []).length <= 6, `${(lesson.objectives ?? []).length}`)
chk('T8 no words field', lesson.words === undefined)

const wc = countLessonWords(lesson)
chk('T9 word floor >= 6000', wc >= 6000, `${wc}`)

const quiz = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('T10 exactly one quiz', !!quiz)
const key = quiz ? quiz.items.map((it) => it.answer) : []
chk('T11 quiz key pinned [0,4,2,2,3]', JSON.stringify(key) === JSON.stringify([0, 4, 2, 2, 3]), JSON.stringify(key))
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
  ['P01 Article 324', 'Article 324'],
  ['P02 324(1) superintendence', 'superintendence, direction and control'],
  ['P03 three-member from 1 Oct 1993', '1 October 1993'],
  ['P04 the 1991 Act salary SC judge', '1991 Act'],
  ['P05 Anoop Baranwal 1 March 2023', '1 March 2023'],
  ['P06 interim PM+CJI+LoP', 'PM + CJI + LoP'],
  ['P07 2023 Act 28 December 2023', '28 December 2023'],
  ['P08 committee PM+LoP+Minister', 'Leader of the Opposition in the Lok Sabha, and one Union Cabinet Minister'],
  ['P09 search committee 5 names', 'five names'],
  ['P10 term 6/65 no reappointment', 'six years or age 65'],
  ['P11 Cabinet Secretary pay', 'Cabinet Secretary'],
  ['P12 CEC removal SC-judge-like', 'removable like a Supreme Court judge'],
  ['P13 ECs on CEC recommendation', 'CEC\\u2019s recommendation'],
  ['P84 84th Amendment 2001 freeze', '84th Amendment (2001)'],
  ['P15 first census after 2026', 'first census after 2026'],
  ['P16 MCC 1960 Kerala', '1960 for the Kerala assembly'],
  ['P17 pan-India 1991', 'nationwide since 1991'],
  ['P18 NOTA 27 September 2013 PUCL', '27 September 2013'],
  ['P19 VVPAT 2019', 'universal since 2019'],
  ['P20 RPA 1950', 'Representation of the People Act, 1950'],
  ['P21 RPA 1951', 'Representation of the People Act, 1951'],
  ['P22 Section 8 two years', 'TWO YEARS OR MORE'],
  ['P23 +6 after release', 'six MORE years after release'],
  ['P24 Lily Thomas 10 July 2013', '10 July 2013'],
  ['P25 struck 8(4)', 'Section 8(4)'],
  ['P26 Section 62(5)', 'Section 62(5)'],
  ['P27 Section 126 48 hours', '48-hour silence period'],
  ['P28 office of profit 102(1)(a)/191', 'Articles 102(1)(a) and 191'],
  ['P29 CAG Article 148', 'Article 148'],
  ['P30 6 or 65', 'six years or 65'],
  ['P31 DPC Act 1971', '1971'],
  ['P32 reports Article 151', 'Article 151'],
  ['P33 UPSC 315-323', 'Articles 315 to 323'],
  ['P34 AG Article 76', 'Article 76'],
  ['P35 speaks Article 88 no vote', 'Article 88'],
  ['P36 NCSC 338', 'Article 338'],
  ['P37 NCST 338A 89th 2003', '89th Amendment (2003)'],
  ['P38 NCBC 338B 102nd 2018', '102nd Amendment (2018)'],
  ['P39 105th 2021 states lists', '105th Amendment (2021)'],
  ['P40 350B linguistic minorities', 'Article 350B'],
  ['P41 344 language commission', 'Article 344'],
  ['P42 SEBI Act 1992 (1988)', 'Act of 1992'],
  ['P43 TRAI Act 1997 TDSAT 2000', 'Act of 1997'],
  ['P44 CIC RTI 2005 12 Oct 2005', '12 October 2005'],
  ['P45 CVC Feb 1964 / CVC Act 2003', 'February 1964'],
  ['P46 NHRC 12 Oct 1993 PHRA', '12 October 1993'],
  ['P47 CBI DSPE 1946 + 1963 resolution', '1963'],
  ['P48 Lokpal Act 2013 in force 16 Jan 2014', '16 January 2014'],
  ['P49 P.C. Ghose 2014 first chair', 'P.C. Ghose'],
  ['P50 NGT Act 2010 18 Oct 2010', '18 October 2010'],
  ['P51 CAT Act 1985 1 Nov 1985', '1 November 1985'],
  ['P52 NITI Aayog 1 Jan 2015 executive', '1 January 2015'],
  ['P53 Santhanam committee', 'Santhanam'],
  ['P54 2002 Delimitation Commission', '2002 Delimitation Commission'],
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
