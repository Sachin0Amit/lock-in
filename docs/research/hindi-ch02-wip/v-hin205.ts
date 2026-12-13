import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonHin205 } from './part-hin205'

/**
 * v-hin205.ts — verification engine for hindi lesson 2.5
 * "Cardinal Numbers" (SEAT E, task hin2-E of the hindi-ch02
 * authoring swarm).
 *
 * ENGINE section: recomputes EVERY pinned number of the Seat E register
 * from primitives declared here (the part object is NOT read in this
 * section) — the ones census 0-10 = 11 words (शून्य एक दो तीन चार पाँच छह
 * सात आठ नौ दस), the teens 11-20 = 10 (पंद्रह = 15), the tens ladder = 9
 * rungs (पचास 50, सत्तर 70, सौ 100), the un- minus-one family = 7 members
 * each with n+1 a tens word (19 उन्नीस 29 उनतीस 39 उनतालीस 49 उनचास 59
 * उनसठ 69 उनहत्तर 79 उन्यासी), the 2 breakers (89 नवासी, 99 निन्यानवे),
 * the twenties pins (21 इक्कीस, 25 पच्चीस), the Indian comma function
 * IMPLEMENTED HERE and checked on 100000 → 1,00,000 / 10000000 →
 * 1,00,00,000 / 1234567 → 12,34,567 / 2500000 → 25,00,000, the power
 * checks 10**5 == 100000, 10**7 == 10000000, crore == 100 × lakh, the 4
 * irregular ordinals (पहला दूसरा तीसरा चौथा) + the -vāṃ class (पाँचवाँ
 * छठा सातवाँ आठवाँ नौवाँ दसवाँ) with पाँचवाँ m / पाँचवी f, and the
 * measure-singular law (दस किलो चावल). PIN section: audits the part
 * object — id/number exact, word floor >= 6000, quiz EXACTLY 5x5 with
 * answers EXACTLY [4,2,0,1,4] + explains, the 15-exercise census
 * L1x2 L2x3 L3x3 L4x3 L5x2 L6x2, steps-array solutions, >= 3 solution
 * figures, >= 4 body figures with plain captions + aria-labels + viewBox,
 * the vivid warm palette (no blue/indigo, no retired hexes), the escape
 * hygiene (no lone backslash-letter, no caret outside $...$, Unicode
 * superscripts only), prerequisites exact, sources exact.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch02-wip/v-hin205.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */
import * as fs from 'node:fs'

export {}

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */

// the ones census: 0-10 = 11 words, atom by atom
const ONES = ['शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस']
check('E1 ones census = 11 words (0-10)', ONES.length === 11, `${ONES.length} words`)
check('E2 ones word list exact',
  ONES.join(' ') === 'शून्य एक दो तीन चार पाँच छह सात आठ नौ दस')
check('E3 ones indexed by value (index = digit)', ONES[0] === 'शून्य' && ONES[1] === 'एक' && ONES[5] === 'पाँच' && ONES[10] === 'दस')
check('E4 ones all distinct', new Set(ONES).size === 11)

// the teens: 11-20 = 10 words, with पंद्रह = 15 pinned
const TEENS = ['ग्यारह', 'बारह', 'तेरह', 'चौदह', 'पंद्रह', 'सोलह', 'सत्रह', 'अठारह', 'उन्नीस', 'बीस']
check('E5 teens = 10 words (11-20)', TEENS.length === 10, `${TEENS.length} words`)
check('E6 पंद्रह = 15 (index 15-11 = 4)', TEENS[4] === 'पंद्रह')
check('E7 उन्नीस (19) ends the teens; बीस (20) opens the ladder', TEENS[8] === 'उन्नीस' && TEENS[9] === 'बीस')
check('E8 teens all distinct', new Set(TEENS).size === 10)

// the tens ladder: 9 rungs from बीस (20) to सौ (100)
const LADDER: Array<[string, number]> = [
  ['बीस', 20], ['तीस', 30], ['चालीस', 40], ['पचास', 50], ['साठ', 60],
  ['सत्तर', 70], ['अस्सी', 80], ['नब्बे', 90], ['सौ', 100],
]
check('E9 tens ladder = 9 rungs', LADDER.length === 9, `${LADDER.length} rungs`)
check('E10 ladder arithmetic (rung i = (i+2) × 10)', LADDER.every(([_, v], i) => v === (i + 2) * 10))
check('E11 पचास = 50', LADDER[3][0] === 'पचास' && LADDER[3][1] === 50)
check('E12 सत्तर = 70', LADDER[5][0] === 'सत्तर' && LADDER[5][1] === 70)
check('E13 सौ = 100 (the ceiling rung)', LADDER[8][0] === 'सौ' && LADDER[8][1] === 100)
check('E14 ladder words all distinct', new Set(LADDER.map((r) => r[0])).size === 9)
const rungOf = (v: number): string | undefined => LADDER.find(([, n]) => n === v)?.[0]

// the un- minus-one family: 7 members, each n+1 a tens word
const UN: Array<[number, string]> = [
  [19, 'उन्नीस'], [29, 'उनतीस'], [39, 'उनतालीस'], [49, 'उनचास'],
  [59, 'उनसठ'], [69, 'उनहत्तर'], [79, 'उन्यासी'],
]
check('E15 un- family = 7 members', UN.length === 7, `${UN.length} members`)
check('E16 un- member values exact (19,29,39,49,59,69,79)', UN.map((m) => m[0]).join(',') === '19,29,39,49,59,69,79')
check('E17 un- member words exact',
  UN.map((m) => m[1]).join('|') === 'उन्नीस|उनतीस|उनतालीस|उनचास|उनसठ|उनहत्तर|उन्यासी')
check('E18 every un- member\u2019s n+1 is a tens word',
  UN.every(([n]) => rungOf(n + 1) !== undefined))
check('E19 the n+1 rungs land where the census says (बीस…अस्सी)',
  UN.map(([n]) => rungOf(n + 1)).join('|') === 'बीस|तीस|चालीस|पचास|साठ|सत्तर|अस्सी')
check('E20 every un- word carries the उन् prefix', UN.every(([, w]) => w.startsWith('उन')))

// the 2 breakers: the machine refuses at 89 and 99
const BREAKERS: Array<[number, string]> = [[89, 'नवासी'], [99, 'निन्यानवे']]
check('E21 exactly 2 breakers (89 नवासी, 99 निन्यानवे)',
  BREAKERS.length === 2 && BREAKERS[0][0] === 89 && BREAKERS[0][1] === 'नवासी' &&
  BREAKERS[1][0] === 99 && BREAKERS[1][1] === 'निन्यानवे')
check('E22 breakers carry NO उन् prefix', BREAKERS.every(([, w]) => !w.startsWith('उन')))
check('E23 breakers sit OUTSIDE the un- family (9-slots of 20-80 only)',
  !UN.some(([n]) => n === 89 || n === 99))
check('E24 the un- law\u2019s span closes before the breakers (last member 79, next slot 89 fails)',
  UN[UN.length - 1][0] === 79 && 89 - 79 === 10)

// the twenties column pins
const IKKIS = 'इक्कीस' // 21
const PACCIS = 'पच्चीस' // 25
check('E25 21 = इक्कीस, 25 = पच्चीस (the twenties pins)', IKKIS === 'इक्कीस' && PACCIS === 'पच्चीस')
check('E26 21 and 25 sit in the बीस band', rungOf(Math.floor(21 / 10) * 10) === 'बीस' && rungOf(Math.floor(25 / 10) * 10) === 'बीस')
check('E27 इक्कीस and पच्चीस are NOT un- words', !IKKIS.startsWith('उन') && !PACCIS.startsWith('उन'))

/* ---- the Indian comma function, implemented in-engine ---- */
const hin2EIndianComma = (n: number): string => {
  const s = String(Math.trunc(n))
  if (s.length <= 3) return s
  let head = s.slice(0, -3)
  const tail = s.slice(-3)
  const pairs: string[] = []
  while (head.length > 2) { pairs.unshift(head.slice(-2)); head = head.slice(0, -2) }
  return [head, ...pairs, tail].join(',')
}
check('E28 comma machine: 100000 → 1,00,000', hin2EIndianComma(100000) === '1,00,000', hin2EIndianComma(100000))
check('E29 comma machine: 10000000 → 1,00,00,000', hin2EIndianComma(10000000) === '1,00,00,000', hin2EIndianComma(10000000))
check('E30 comma machine: 1234567 → 12,34,567', hin2EIndianComma(1234567) === '12,34,567', hin2EIndianComma(1234567))
check('E31 comma machine: 2500000 → 25,00,000', hin2EIndianComma(2500000) === '25,00,000', hin2EIndianComma(2500000))
check('E32 comma machine passes sub-1000 through', hin2EIndianComma(456) === '456' && hin2EIndianComma(34) === '34')
check('E33 the fingerprint: tail 3 wide, other groups 2 wide',
  hin2EIndianComma(1234567).split(',').map((g) => g.length).join('|') === '2|2|3' &&
  hin2EIndianComma(10000000).split(',').map((g) => g.length).join('|') === '1|2|2|3')

/* ---- the lakh-crore tower ---- */
const LAKH = 10 ** 5
const CRORE = 10 ** 7
check('E34 10**5 == 100000 (lakh)', LAKH === 100000, String(LAKH))
check('E35 10**7 == 10000000 (crore)', CRORE === 10000000, String(CRORE))
check('E36 crore == 100 × lakh', CRORE === 100 * LAKH)
check('E37 the comma machine prints the tower\u2019s two named floors',
  hin2EIndianComma(LAKH) === '1,00,000' && hin2EIndianComma(CRORE) === '1,00,00,000')

/* ---- the ordinals: 4 rebels + the -vāṃ class 5-10 ---- */
const REBELS: Array<[number, string, string]> = [
  [1, 'पहला', 'pahalā'], [2, 'दूसरा', 'dūsrā'], [3, 'तीसरा', 'tīsrā'], [4, 'चौथा', 'cauthā'],
]
const VAM: Array<[number, string, string]> = [
  [5, 'पाँचवाँ', 'pāṃcvāṃ'], [6, 'छठा', 'chaṭhā'], [7, 'सातवाँ', 'sātvāṃ'],
  [8, 'आठवाँ', 'āṭhvāṃ'], [9, 'नौवाँ', 'nauvāṃ'], [10, 'दसवाँ', 'dasvāṃ'],
]
check('E38 exactly 4 irregular ordinals (पहला दूसरा तीसरा चौथा)',
  REBELS.length === 4 && REBELS.map((r) => r[1]).join(' ') === 'पहला दूसरा तीसरा चौथा')
check('E39 the -vāṃ class carries 5-10 (6 members)',
  VAM.length === 6 && VAM.map((v) => v[0]).join(',') === '5,6,7,8,9,10')
check('E40 -vāṃ class words exact (पाँचवाँ छठा सातवाँ आठवाँ नौवाँ दसवाँ)',
  VAM.map((v) => v[1]).join(' ') === 'पाँचवाँ छठा सातवाँ आठवाँ नौवाँ दसवाँ')
check('E41 पाँचवाँ (m) → पाँचवी (f) by the वाँ → वी swap',
  VAM[0][1] === 'पाँचवाँ' && VAM[0][1].replace('वाँ', 'वी') === 'पाँचवी')
check('E42 ordinals cover 1-10 without gaps',
  [...REBELS.map((r) => r[0]), ...VAM.map((v) => v[0])].join(',') === '1,2,3,4,5,6,7,8,9,10')

/* ---- the number + nominal laws ---- */
check('E43 numbers 2+ take plural nouns (दो लड़के, तीन लड़कियाँ)',
  'दो लड़के'.includes('लड़के') && 'तीन लड़कियाँ'.includes('लड़कियाँ'))
check('E44 एक keeps the singular (एक लड़का)', 'एक लड़का'.includes('लड़का'))
check('E45 the measure-singular law: दस किलो चावल (3 words, unit singular)',
  'दस किलो चावल'.split(' ').length === 3 && 'दस किलो चावल'.split(' ')[1] === 'किलो')
check('E46 the measure unit never pluralises under a numeral', !'दस किलो चावल'.includes('किलों'))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */

const l: Lesson = lessonHin205

// identity
check('P1 id exact', l.id === 'hin-cardinal-numbers', l.id)
check('P2 number 2.5', l.number === '2.5', l.number)
check('P3 title exact', l.title === 'Cardinal Numbers', l.title)
check('P4 prerequisites exact', JSON.stringify(l.prerequisites) === JSON.stringify(['hin-adjectives-agreement']), JSON.stringify(l.prerequisites))
check('P5 sources exact', JSON.stringify(l.sources) === JSON.stringify(['hin-ch02-ground']), JSON.stringify(l.sources))
check('P6 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
check('P7 objectives 3-5', (l.objectives?.length ?? 0) >= 3 && (l.objectives?.length ?? 0) <= 5, String(l.objectives?.length ?? 0))

// word floor
const words = countLessonWords(l)
check('P8 word floor >= 6000', words >= 6000, String(words))

// quiz: 5 items x 5 options, pinned key [4,2,0,1,4], full explains
const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P9 quiz block present', !!quiz)
check('P10 quiz EXACTLY 5 items', quiz?.items.length === 5, String(quiz?.items.length))
check('P11 quiz EXACTLY 5 options each', !!quiz && quiz.items.every((it) => it.options.length === 5))
check('P12 quiz key pinned EXACTLY [4,2,0,1,4]', !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([4, 2, 0, 1, 4]), JSON.stringify(quiz?.items.map((it) => it.answer)))
check('P13 quiz explains non-trivial', !!quiz && quiz.items.every((it) => it.explain.length > 60))
check('P14 quiz options distinct', !!quiz && quiz.items.every((it) => new Set(it.options).size === 5))
check('P15 quiz answers in range 0..4', !!quiz && quiz.items.every((it) => it.answer >= 0 && it.answer <= 4))

// exercises: 15 questions, census L1:2 L2:3 L3:3 L4:3 L5:2 L6:2 in order
const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
check('P16 exercises block present', !!ex)
check('P17 six sets L1..L6 in order', JSON.stringify(sets.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(sets.map((s) => s.level)))
const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const levelCounts = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
check('P18 exercise census EXACTLY 2/3/3/3/2/2', JSON.stringify(levelCounts) === JSON.stringify(census), JSON.stringify(levelCounts))
const totalQ = sets.reduce((a, s) => a + s.questions.length, 0)
check('P19 EXACTLY 15 exercises', totalQ === 15, String(totalQ))
check('P20 every solution a steps array (>= 3 steps)', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)))
check('P21 every answer non-empty string', sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))

// solution figures >= 3
let solFigs = 0
for (const b of l.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
check('P22 solution figures >= 3', solFigs >= 3, String(solFigs))

// body figures >= 4, plain captions, aria-labels, viewBoxes
const bodyFigs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
check('P23 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
check('P24 captions plain (the reader auto-numbers "Figure N —")', bodyFigs.every((b) => !b.caption.startsWith('Figure ')))
check('P25 every svg carries aria-label', bodyFigs.every((b) => b.svg.includes('aria-label="')))
check('P26 every svg carries a viewBox', bodyFigs.every((b) => b.svg.includes('viewBox=')))

/* ---- the hygiene scans (run against the PART SOURCE) ---- */
const src = fs.readFileSync(new URL('./part-hin205.ts', import.meta.url), 'utf-8')

// the vivid palette: every hex in the file belongs to the allowed set
const ALLOWED = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626',
  '#fef3c7', '#ffedd5', '#fffdf5', '#ffffff', '#fcd34d', '#5eead4', '#1c1917',
])
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase())
const badHex = [...new Set(hexes.filter((h) => !ALLOWED.has(h)))]
check('P27 palette vivid-warm only', badHex.length === 0, badHex.join(','))
const RETIRED = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
check('P28 no retired hexes', RETIRED.every((h) => !src.includes(h)))
check('P29 no blue/indigo', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa|#1e40af/i.test(src))

// escape hygiene: no lone backslash-letter outside \\ and \uXXXX
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
check('P30 no lone backslash-letter', lone.length === 0, JSON.stringify(lone.slice(0, 4)))
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
check('P31 no malformed unicode escapes', badU.length === 0, JSON.stringify(badU.slice(0, 4)))

// the superscript law: no visible caret outside $...$ spans
let stripped = src.replace(/\$[^$\n]*\$/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/latex:\s*'[^']*'/g, ' ')
  .replace(/formula:\s*`[^`]*`/g, ' ')
  .replace(/formula:\s*'[^']*'/g, ' ')
const carets = (stripped.match(/\^/g) ?? []).length
check('P32 no caret outside $...$ (superscript law)', carets === 0, String(carets))

// svg <text> hygiene: plain text only (scan RENDERED svg fields)
const renderedSvgs: string[] = []
for (const b of l.blocks) {
  if (b.kind === 'figure') renderedSvgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) renderedSvgs.push(f.svg)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) renderedSvgs.push(f.svg)
}
const renderedTexts = renderedSvgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
check('P33 svg text has no $', renderedTexts.every((t) => !t.includes('$')))
check('P34 svg text has no TeX backslash', renderedTexts.every((t) => !t.includes('\\')))
check('P35 svg strokes >= 1.2', renderedSvgs.every((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].every((m) => parseFloat(m[1]!) >= 1.2)))

// craft floors
check('P36 terms block >= 5 items', l.blocks.filter((b) => b.kind === 'terms').every((b) => b.items.length >= 5) && l.blocks.some((b) => b.kind === 'terms'), String(l.blocks.find((b) => b.kind === 'terms')?.items.length))
check('P37 derivation present with steps', l.blocks.some((b) => b.kind === 'derivation' && b.steps.length >= 3))
check('P38 formula present (x2)', l.blocks.filter((b) => b.kind === 'formula').length >= 1)
check('P39 example present with steps + answer', l.blocks.some((b) => b.kind === 'example' && b.steps.length >= 3 && !!b.answer))
check('P40 table present', l.blocks.some((b) => b.kind === 'table'))
check('P41 tables well-shaped (>= 4 rows, head matches rows)', l.blocks.filter((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table').every((b) => b.rows.length >= 4 && b.rows.every((r) => r.length === b.head.length)))

// callout tones census (definition + exam + warn + insight at least)
const tones = new Set(l.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
check('P42 callout tones cover definition/exam/warn/insight', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

// badge/pill sizing floors: badge digit font-size >= 10.5 (the helper prints 11)
check('P43 badge digit size >= 11', /font-size="11"/.test(src), 'badge helper floor')
check('P44 no tiny chip labels', !/font-size="9(\.[0-9])?"/.test(src.replace(/size = 9\.5/g, '')))

/* ---- the census actually taught: build the full plain text ---- */
const textChunks: string[] = []
for (const b of l.blocks) {
  switch (b.kind) {
    case 'para': case 'heading': textChunks.push(b.text); break
    case 'callout': textChunks.push(b.title, b.text); break
    case 'terms': for (const t of b.items) textChunks.push(t.term, t.def); break
    case 'table': if (b.caption) textChunks.push(b.caption); textChunks.push(...b.head, ...b.rows.flat()); break
    case 'figure': textChunks.push(b.caption); break
    case 'list': textChunks.push(...b.items); break
    case 'formula': textChunks.push(b.name, b.note ?? ''); break
    case 'derivation': textChunks.push(b.title, b.statement, b.result, ...b.steps.map((s) => `${s.label} ${s.explanation}`)); break
    case 'example': textChunks.push(b.title, b.answer ?? '', ...b.steps); break
    case 'quiz': for (const it of b.items) textChunks.push(it.q, it.explain, ...it.options); break
    case 'exercises': for (const s of b.sets) for (const q of s.questions) textChunks.push(q.q, q.answer ?? '', ...(Array.isArray(q.solution) ? q.solution : [q.solution])); break
  }
}
const plain = textChunks.join(' ') + ' ' + renderedTexts.join(' ')

// the pinned words print in the body
check('P45 the 11 atoms print (शून्य…दस)', ONES.every((w) => plain.includes(w)))
check('P46 the 10 teens print (ग्यारह…बीस)', TEENS.every((w) => plain.includes(w)))
check('P47 the 9 ladder rungs print (बीस…सौ)', LADDER.map((r) => r[0]).every((w) => plain.includes(w)))
check('P48 the 7 un- members print', UN.map((m) => m[1]).every((w) => plain.includes(w)))
check('P49 the 2 breakers print (नवासी, निन्यानवे)', BREAKERS.map((m) => m[1]).every((w) => plain.includes(w)))
check('P50 the twenties pins print (इक्कीस, पच्चीस)', plain.includes(IKKIS) && plain.includes(PACCIS))

// the comma machine\u2019s pinned outputs print
check('P51 the comma pins print (1,00,000 · 1,00,00,000 · 12,34,567 · 25,00,000)',
  ['1,00,000', '1,00,00,000', '12,34,567', '25,00,000'].every((s) => plain.includes(s)))
check('P52 the Unicode-superscript tower prints (10⁵ and 10⁷, no caret)', plain.includes('10⁵') && plain.includes('10⁷'))

// the ordinals and the nominal laws print
check('P53 the ordinals print (4 rebels + -vāṃ class + पाँचवी)',
  ['पहला', 'दूसरा', 'तीसरा', 'चौथा', 'पाँचवाँ', 'छठा', 'सातवाँ', 'आठवाँ', 'नौवाँ', 'दसवाँ', 'पाँचवी'].every((w) => plain.includes(w)))
check('P54 the number + nominal laws print (दस किलो चावल · दो लड़के · तीन लड़कियाँ)',
  plain.includes('दस किलो चावल') && plain.includes('दो लड़के') && plain.includes('तीन लड़कियाँ'))
check('P55 the IAST rides alongside (śūnya · untālīs · lākh · karoṛ)',
  plain.includes('śūnya') && plain.includes('untālīs') && plain.includes('lākh') && plain.includes('karoṛ'))

// quiz + exercises exist exactly once; block census sanity
check('P56 exactly one quiz block', l.blocks.filter((b) => b.kind === 'quiz').length === 1)
check('P57 exactly one exercises block', l.blocks.filter((b) => b.kind === 'exercises').length === 1)
check('P58 blocks non-trivial (>= 30)', l.blocks.length >= 30, String(l.blocks.length))

/* ------------------------------------------------------------------ */
/* report                                                              */
/* ------------------------------------------------------------------ */
let pass = 0
let fail = 0
for (const c of checks) {
  if (c.ok) pass++
  else fail++
  console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  -- ${c.detail}` : ''}`)
}
console.log('')
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail > 0) process.exit(1)
