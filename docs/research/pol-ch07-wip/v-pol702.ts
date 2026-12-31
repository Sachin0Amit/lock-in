import { lessonPol702 } from './part-pol702'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

export {}

/**
 * v-pol702.ts — the per-seat verify-first engine for political-science ch.7
 * lesson 7.2 "The Federal Structure and Its Challenges" (exam-gap lane RUN 62,
 * task 4-B; orchestrator direct-written per the empty-death ladder).
 * Re-checks every pinned number + the format census; prints exactly
 * `ENGINE: <N> PASS / <M> FAIL` and exits 1 on any FAIL.
 */

const HERE = import.meta.dir
const src = readFileSync(`${HERE}/part-pol702.ts`, 'utf-8')

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (name: string, ok: boolean, note = ''): void => {
  if (ok) PASS++
  else { FAIL++; fails.push(name) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${note ? '  -- ' + note : ''}`)
}

const lesson = lessonPol702

/* ---------------- identity ---------------- */
chk('T1 id pinned', lesson.id === 'pol-federal-structure-challenges', lesson.id)
chk('T2 number pinned 7.2', lesson.number === '7.2', lesson.number)
chk('T3 title pinned', lesson.title === 'The Federal Structure and Its Challenges')
chk('T4 prerequisites pinned', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['pol-theories-of-the-state']))
chk('T5 sources pinned', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw']))
chk('T6 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `${lesson.concepts.length}`)
chk('T7 objectives 4-6', (lesson.objectives ?? []).length >= 4 && (lesson.objectives ?? []).length <= 6, `${(lesson.objectives ?? []).length}`)
chk('T8 no words field (honest count)', lesson.words === undefined)

/* ---------------- word floor ---------------- */
const wc = countLessonWords(lesson)
chk('T9 word floor >= 6000', wc >= 6000, `${wc}`)

/* ---------------- quiz census + key ---------------- */
const quiz = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('T10 exactly one quiz', !!quiz)
const key = quiz ? quiz.items.map((it) => it.answer) : []
chk('T11 quiz key pinned [2,4,3,0,4]', JSON.stringify(key) === JSON.stringify([2, 4, 3, 0, 4]), JSON.stringify(key))
chk('T12 quiz 5 items x 5 options + explain', !!quiz && quiz.items.length === 5 && quiz.items.every((it) => it.options.length === 5 && !!it.explain && !!it.q))
chk('T13 quiz options distinct', !!quiz && quiz.items.every((it) => new Set(it.options).size === 5))

/* ---------------- exercises census ---------------- */
const ex = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const counts = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
chk('T14 census 2/3/3/3/2/2', JSON.stringify(counts) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }), JSON.stringify(counts))
chk('T15 15 questions total', sets.reduce((a, s) => a + s.questions.length, 0) === 15)
chk('T16 every solution a steps array ending Hence', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && /Hence/i.test(String(q.solution[q.solution.length - 1])))))
chk('T17 every question carries an answer', sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))
chk('T18 first solution line carries Sol.', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && /Sol\./.test(String(q.solution[0])))))

/* ---------------- craft floors ---------------- */
const kinds = lesson.blocks.map((b) => b.kind)
chk('T19 terms >= 1', kinds.filter((k) => k === 'terms').length >= 1)
chk('T20 derivation >= 1', kinds.filter((k) => k === 'derivation').length >= 1)
chk('T21 formula >= 1', kinds.filter((k) => k === 'formula').length >= 1)
chk('T22 example >= 1', kinds.filter((k) => k === 'example').length >= 1)
chk('T23 table >= 1', kinds.filter((k) => k === 'table').length >= 1)
const tones = new Set(lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'callout' }> => b.kind === 'callout').map((b) => b.tone))
chk('T24 callout tones include definition+exam', tones.has('definition') && tones.has('exam'), [...tones].join(','))

/* ---------------- figures ---------------- */
const figs = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
chk('T25 body figures >= 4', figs.length >= 4, `${figs.length}`)
chk('T26 every body figure has aria-label + role', figs.every((f) => f.svg.includes('aria-label="') && f.svg.includes('role="img"')))
chk('T27 captions plain (no Figure prefix)', figs.every((f) => !f.caption.startsWith('Figure ')))
let solFigs = 0
for (const b of lesson.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
chk('T28 solution figures >= 3', solFigs >= 3, `${solFigs}`)

/* ---------------- pinned register (string presence) ---------------- */
const PINS: Array<[string, string]> = [
  ['P01 Article 1 the Union of States', 'shall be a Union of States'],
  ['P02 Union List 97 -> 100', '97'],
  ['P03 State List 66 -> 61', '66'],
  ['P04 Concurrent 47 -> 52', '52'],
  ['P05 original sum 210', '210'],
  ['P06 current sum 213', '213'],
  ['P07 Articles 246/248/254', 'Article 246'],
  ['P08 entry 97 residuary', 'entry 97'],
  ['P09 Article 270', 'Article 270'],
  ['P10 Article 280 every fifth year', 'every fifth year'],
  ['P11 first FC 1951 K.C. Neogy', 'K.C. Neogy'],
  ['P12 14th FC Y.V. Reddy 42%', '42 percent'],
  ['P13 15th FC N.K. Singh 41%', 'N.K. Singh'],
  ['P14 16th FC Panagariya 41%', 'Panagariya'],
  ['P15 16th set up 31 December 2023', '31 December 2023'],
  ['P16 16th tabled 1 February 2026', '1 February 2026'],
  ['P17 the pool walk 41 + 59', '41 + 59 = 100'],
  ['P18 GST 101st Amendment 2016', '101st Amendment'],
  ['P19 Articles 246A + 279A', 'Article 246A'],
  ['P20 the council weights', 'one third'],
  ['P21 the 3/4 threshold', 'three quarters'],
  ['P22 73rd 24 April 1993', '24 April 1993'],
  ['P23 243-243O', '243 to 243O'],
  ['P24 11th Schedule 29 subjects', '29 subjects'],
  ['P25 gram sabha 243A', '243A'],
  ['P26 intermediate optional 243B', '243B'],
  ['P27 SEC 243K', '243K'],
  ['P28 SFC 243-I', '243-I'],
  ['P29 20 lakh rule', '20 lakh'],
  ['P30 74th 1 June 1993', '1 June 1993'],
  ['P31 243P-243ZG', '243P to 243ZG'],
  ['P32 12th Schedule 18 subjects', '18 subjects'],
  ['P33 Article 312 AIS', 'Article 312'],
  ['P34 Article 293 borrowing', 'Article 293'],
  ['P35 Article 356 + Punjab 1951', 'Punjab'],
  ['P36 Bommai 1994', 'Bommai'],
  ['P37 Article 365', 'Article 365'],
  ['P38 Telangana 29th state 2 June 2014', 'Telangana'],
  ['P39 Article 262 ISWD 1956', 'Inter-State Water Disputes Act'],
  ['P40 Article 263 ISC', 'Article 263'],
  ['P41 ISC established 28 May 1990', '28 May 1990'],
  ['P42 five zonal councils + NEC 1971', 'North-Eastern Council'],
  ['P43 Sarkaria 1983/1988/247', '247'],
  ['P44 Punchhi 2007/2010', 'Punchhi'],
  ['P45 100+ uses of 356', 'more than 100 times'],
]
for (const [name, token] of PINS) chk(name, src.includes(token), token)

/* ---------------- SVG + escape law ---------------- */
chk('S1 no $ inside svg <text>', !/<text[^>]*>[^<]*\$/.test(src))
chk('S2 no ^ anywhere outside latex', (src.replace(/latex: `[^`]*`/g, ' ').match(/\^/g) ?? []).length === 0)
chk('S3 no lone backslash-letter', ((src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')).length === 0)
chk('S4 no retired hexes', !/#3f6212|#365314|#6b7a72|#b45309|#9a6b2f|#4d7c0f|#1f5c4d|#123f35|#7c2d12|#9a3412|#fdf8ef|#f5eddd|#d8d2c2|#b9c6bd|#b9c4bd|#9a6b2f/.test(src))
chk('S5 no blue/indigo', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/.test(src))

console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL > 0) {
  console.log('FAILED CHECKS:')
  for (const f of fails) console.log(`  - ${f}`)
  process.exit(1)
}
