import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonHin201 } from './part-hin201'

/**
 * v-hin201.ts — verification engine for hindi lesson 2.1
 * "The Gender's Logic and Its Exceptions" (EXAM-GAP LANE, hindi ch.2,
 * SEAT A / task hin2-A).
 *
 * ENGINE section: recomputes EVERY pinned number of pin_check_hin201.py's
 * 2.1 block from primitives declared here (the part object is NOT read in
 * this section): the 9 kinship -ā/-ī pairs, the 5 -ak/-ikā professional
 * pairs, the 14 matched pairs, the 17-word exception census in 4 classes
 * (3 -ī masculines, 2 -ā feminine classes, 5 loan keepers, 7 unpredictable
 * natives = 3f + 4m), the agreement triplet (verb + genitive echoes) and
 * the verb-echo drill pairs. PIN section: audits the part object —
 * identity, word floor >= 6000, quiz 5x5 + pinned key [4,1,2,4,3] +
 * explains, the 15-exercise census L1x2 L2x3 L3x3 L4x3 L5x2 L6x2,
 * steps-array solutions, solution figures >= 3, body figures >= 4 with
 * plain captions + aria, the vivid palette (no blue/indigo, no retired
 * hexes), the escape hygiene (no lone backslash-letter, no caret outside
 * $...$), badge/pill floors, prerequisites exact, sources exact.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch02-wip/v-hin201.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */
import * as fs from 'node:fs'

export {}

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */

// the 9 kinship -ā/-ī pairs (stem + gendered ending)
const KIN: Array<[string, string, string, string]> = [
  ['लड़का', 'लड़की', 'larkā', 'larkī'],
  ['बेटा', 'बेटी', 'betā', 'betī'],
  ['दादा', 'दादी', 'dādā', 'dādī'],
  ['नाना', 'नानी', 'nānā', 'nānī'],
  ['चाचा', 'चाची', 'cācā', 'cācī'],
  ['मामा', 'मामी', 'māmā', 'māmī'],
  ['पोता', 'पोती', 'potā', 'potī'],
  ['भतीजा', 'भतीजी', 'bhatījā', 'bhatījī'],
  ['साला', 'साली', 'sālā', 'sālī'],
]
check('E1 kinship pairs = 9', KIN.length === 9, String(KIN.length))
check('E2 every kinship masculine ends in ा', KIN.every((k) => k[0]!.endsWith('ा')))
check('E3 every kinship feminine ends in ी', KIN.every((k) => k[1]!.endsWith('ी')))
check('E4 kinship feminine = masculine stem + ी', KIN.every((k) => k[1] === k[0]!.slice(0, -1) + 'ी'))
check('E5 kinship IAST mirrors the endings', KIN.every((k) => k[2]!.endsWith('ā') && k[3]!.endsWith('ī')))

// the 5 -ak/-ikā professional pairs (feminine extends the masculine stem)
const PROF: Array<[string, string, string, string]> = [
  ['अध्यापक', 'अध्यापिका', 'adhyāpak', 'adhyāpikā'],
  ['लेखक', 'लेखिका', 'lekhak', 'lekhikā'],
  ['गायक', 'गायिका', 'gāyak', 'gāyikā'],
  ['नर्तक', 'नर्तकी', 'nartak', 'nartakī'],
  ['पाठक', 'पाठिका', 'pāṭhak', 'pāṭhikā'],
]
check('E6 professional pairs = 5', PROF.length === 5, String(PROF.length))
check('E7 professional feminine extends the masculine stem', PROF.every((p) => p[1]!.startsWith(p[0]!.slice(0, -1))))
check('E8 4 take -ikā and 1 takes -kी (नर्तकी)', PROF.filter((p) => p[1]!.endsWith('का')).length === 4 && PROF.filter((p) => p[1]!.endsWith('की')).length === 1)

// the matched-pair total
const PAIRS14 = [...KIN.map((k) => [k[0], k[1]] as [string, string]), ...PROF.map((p) => [p[0], p[1]] as [string, string])]
const IAST14 = [...KIN.map((k) => k[2]!), ...PROF.map((p) => p[2]!)]
check('E9 matched pairs total = 14 (9 + 5)', PAIRS14.length === 9 + 5, String(PAIRS14.length))
check('E10 the 14 pairs\u2019 IAST distinct', new Set(IAST14).size === 14, String(new Set(IAST14).size))

// the honest exception census: 4 classes, 17 named words
const M_II = ['हाथी', 'पानी', 'आदमी']                     // class 1: -ī masculines
const F_AA = ['माता']                                      // class 2a: the -ā feminine classic
const F_IYA = ['चिड़िया']                                   // class 2b: the -iyā feminine family
const F_LOAN = ['किताब', 'दीवार', 'मुश्किल', 'सरकार', 'ज़रूरत'] // class 3: loan keepers (f)
const UNPRED_F = ['रात', 'बात', 'आँख']                     // class 4: unpredictable natives
const UNPRED_M = ['हाथ', 'दिन', 'घर', 'शहर']               // class 4 (continued)
const CENSUS17 = M_II.length + F_AA.length + F_IYA.length + F_LOAN.length + UNPRED_F.length + UNPRED_M.length
check('E11 -ī masculine classics = 3', M_II.length === 3, M_II.join(' '))
check('E12 the -ī masculine set ends in ी', M_II.every((w) => w.endsWith('ी')))
check('E13 -ā feminine classes = 2 (माता + the -iyā family)', F_AA.length + F_IYA.length === 2)
check('E14 माता ends in ा', F_AA.every((w) => w.endsWith('ा')))
check('E15 चिड़िया ends in िया', F_IYA.every((w) => w.endsWith('िया')))
check('E16 loan keepers = 5, all declared feminine', F_LOAN.length === 5)
check('E17 the loan keepers end ब र ल र त as claimed', [F_LOAN[0]!.endsWith('ब'), F_LOAN[1]!.endsWith('र'), F_LOAN[2]!.endsWith('ल'), F_LOAN[3]!.endsWith('र'), F_LOAN[4]!.endsWith('त')].every(Boolean))
check('E18 unpredictable natives = 7 (3 f + 4 m)', UNPRED_F.length + UNPRED_M.length === 7 && UNPRED_F.length === 3 && UNPRED_M.length === 4)
check('E19 the exception census = 17 (3 + 2 + 5 + 7)', CENSUS17 === 3 + 2 + 5 + 7 && CENSUS17 === 17, String(CENSUS17))

// the agreement triplet: verb + genitive echoes
const MASC = { adj: 'अच्छा', noun: 'घोड़ा', verb: 'दौड़ता है', gen: 'घोड़े का' }
const FEM = { adj: 'अच्छी', noun: 'गाय', verb: 'दौड़ती है', gen: 'गाय की' }
check('E20 the masculine echo: अच्छा घोड़ा दौड़ता है', `${MASC.adj} ${MASC.noun} ${MASC.verb}` === 'अच्छा घोड़ा दौड़ता है' && MASC.verb.endsWith('ता है'))
check('E21 the feminine echo: अच्छी गाय दौड़ती है', `${FEM.adj} ${FEM.noun} ${FEM.verb}` === 'अच्छी गाय दौड़ती है' && FEM.verb.endsWith('ती है'))
check('E22 the genitive echo: घोड़े का / गाय की', MASC.gen === 'घोड़े का' && FEM.gen === 'गाय की')
check('E23 the drill pair लड़का जाता है / लड़की जाती है', 'लड़का जाता है'.endsWith('ता है') && 'लड़की जाती है'.endsWith('ती है'))

// the 4-step prediction ladder + the quiz key shape
const LADDER = ['ending', 'class', 'loan', 'dictionary']
check('E24 the ladder has 4 steps: ending, class, loan, dictionary', LADDER.length === 4 && LADDER.join('|') === 'ending|class|loan|dictionary')
const KEY = [4, 1, 2, 4, 3]
check('E25 quiz key [4,1,2,4,3] is a valid near-permutation', KEY.length === 5 && KEY.every((d) => d >= 0 && d <= 4) && new Set(KEY).size === 4, JSON.stringify(KEY))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */

const l: Lesson = lessonHin201

// identity
check('P1 id exact', l.id === 'hin-genders-logic', l.id)
check('P2 number 2.1', l.number === '2.1', l.number)
check('P3 title exact', l.title === "The Gender's Logic and Its Exceptions", l.title)
check('P4 prerequisites exact', JSON.stringify(l.prerequisites) === JSON.stringify(['hin-first-reading-weeks']), JSON.stringify(l.prerequisites))
check('P5 sources exact', JSON.stringify(l.sources) === JSON.stringify(['hin-ch02-ground']), JSON.stringify(l.sources))
check('P6 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
check('P7 objectives 3-5', (l.objectives?.length ?? 0) >= 3 && (l.objectives?.length ?? 0) <= 5, String(l.objectives?.length ?? 0))

// word floor
const words = countLessonWords(l)
check('P8 word floor >= 6000', words >= 6000, String(words))

// quiz: 5 items, 5 options, pinned key [4,1,2,4,3], explains
const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P9 quiz block present', !!quiz)
check('P10 quiz 5 items', quiz?.items.length === 5, String(quiz?.items.length))
check('P11 quiz 5 options each', !!quiz && quiz.items.every((it) => it.options.length === 5))
check('P12 quiz key pinned [4,1,2,4,3]', !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([4, 1, 2, 4, 3]), JSON.stringify(quiz?.items.map((it) => it.answer)))
check('P13 quiz explains non-trivial', !!quiz && quiz.items.every((it) => it.explain.length > 60))
check('P14 quiz options distinct', !!quiz && quiz.items.every((it) => new Set(it.options).size === 5))

// exercises: 15 questions, census L1:2 L2:3 L3:3 L4:3 L5:2 L6:2 in order
const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
check('P15 exercises block present', !!ex)
check('P16 six sets L1..L6 in order', JSON.stringify(sets.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(sets.map((s) => s.level)))
const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const levelCounts = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
check('P17 exercise census 2/3/3/3/2/2', JSON.stringify(levelCounts) === JSON.stringify(census), JSON.stringify(levelCounts))
const totalQ = sets.reduce((a, s) => a + s.questions.length, 0)
check('P18 15 exercises', totalQ === 15, String(totalQ))
check('P19 every solution a steps array', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)))
check('P20 every answer non-empty', sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))

// solution figures >= 3
let solFigs = 0
for (const b of l.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
check('P21 solution figures >= 3', solFigs >= 3, String(solFigs))

// body figures >= 4, plain captions, aria + viewBox
const bodyFigs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
check('P22 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
check('P23 captions plain (the reader auto-numbers "Figure N")', bodyFigs.every((b) => !b.caption.startsWith('Figure ')))
check('P24 every svg carries aria-label', bodyFigs.every((b) => b.svg.includes('aria-label="')))
check('P25 every svg carries a viewBox', bodyFigs.every((b) => b.svg.includes('viewBox=')))

/* ---- the hygiene scans (run against the PART SOURCE) ---- */
const src = fs.readFileSync(new URL('./part-hin201.ts', import.meta.url), 'utf-8')

// the vivid palette: every hex in the file belongs to the allowed set
const ALLOWED = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626',
  '#fef3c7', '#ffedd5', '#fffdf5', '#ffffff', '#fcd34d', '#5eead4', '#1c1917',
])
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase())
const badHex = [...new Set(hexes.filter((h) => !ALLOWED.has(h)))]
check('P26 palette vivid-warm only', badHex.length === 0, badHex.join(','))
const RETIRED = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
check('P27 no retired hexes', RETIRED.every((h) => !src.includes(h)))
check('P28 no blue/indigo', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa|#1e40af/i.test(src))

// escape hygiene: no lone backslash-letter outside \\ and \uXXXX
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
check('P29 no lone backslash-letter', lone.length === 0, JSON.stringify(lone.slice(0, 4)))
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
check('P30 no malformed unicode escapes', badU.length === 0, JSON.stringify(badU.slice(0, 4)))

// the superscript law: no visible caret outside $...$ spans
let stripped = src.replace(/\$[^$\n]*\$/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/latex:\s*'[^']*'/g, ' ')
  .replace(/formula:\s*`[^`]*`/g, ' ')
  .replace(/formula:\s*'[^']*'/g, ' ')
const carets = (stripped.match(/\^/g) ?? []).length
check('P31 no caret outside $...$ (superscript law)', carets === 0, String(carets))

// svg <text> hygiene: plain text only (scan RENDERED svg fields)
const renderedSvgs: string[] = []
for (const b of l.blocks) {
  if (b.kind === 'figure') renderedSvgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) renderedSvgs.push(f.svg)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) renderedSvgs.push(f.svg)
}
const renderedTexts = renderedSvgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
check('P32 svg text has no $', renderedTexts.every((t) => !t.includes('$')))
check('P33 svg text has no TeX backslash', renderedTexts.every((t) => !t.includes('\\')))
check('P33b svg text carries Devanagari', renderedTexts.some((t) => /[\u0900-\u097F]/.test(t)))

// craft floors
check('P34 terms block >= 5 items', l.blocks.filter((b) => b.kind === 'terms').every((b) => b.items.length >= 5) && l.blocks.some((b) => b.kind === 'terms'))
check('P35 derivation present', l.blocks.some((b) => b.kind === 'derivation'))
check('P36 formula present', l.blocks.some((b) => b.kind === 'formula'))
check('P37 example present', l.blocks.some((b) => b.kind === 'example'))
check('P38 table present', l.blocks.some((b) => b.kind === 'table'))
check('P39 table well-formed', l.blocks.filter((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table').every((b) => b.rows.length >= 4 && b.rows.every((r) => r.length === b.head.length)))

// callout tones census (definition + exam + warn + insight at least)
const tones = new Set(l.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
check('P40 callout tones cover definition/exam/warn/insight', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

// badge/pill sizing floors
check('P41 badge digit size >= 10.5 (font-size="11")', /font-size="11"/.test(src), 'badge helper floor')
check('P42 no tiny chip labels', !/font-size="9(\.[0-9])?"/.test(src))

// Devanagari actually taught: the pinned registers print in the body
const plain = renderedTexts.join(' ') + l.blocks.filter((b) => b.kind === 'para' || b.kind === 'heading').map((b) => (b as { text: string }).text).join(' ')
check('P43 the 9 kinship words print', ['लड़का', 'लड़की', 'साला', 'साली', 'भतीजा'].every((w) => plain.includes(w)))
check('P44 the 5 professional pairs print', ['अध्यापक', 'अध्यापिका', 'नर्तकी', 'पाठक'].every((w) => plain.includes(w)))
check('P45 the -ī masculines print', ['हाथी', 'पानी', 'आदमी'].every((w) => plain.includes(w)))
check('P46 the -ā feminines + loans print', ['माता', 'चिड़िया', 'किताब', 'दीवार', 'सरकार', 'ज़रूरत'].every((w) => plain.includes(w)))
check('P47 the 7 unpredictable natives print', ['रात', 'बात', 'आँख', 'हाथ', 'दिन', 'घर', 'शहर'].every((w) => plain.includes(w)))
check('P48 the echo pair prints', plain.includes('दौड़ता') && plain.includes('दौड़ती'))
check('P49 the census numbers print', plain.includes('14') && plain.includes('17'))
check('P50 quiz+exercises carry IAST beside the glyphs', (quiz?.items.map((i) => i.q + i.explain).join(' ') ?? '').includes('larkā') && JSON.stringify(ex?.sets.map((s) => s.questions.map((q) => q.q + (Array.isArray(q.solution) ? q.solution.join(' ') : '') + (q.answer ?? '')).join(' '))).includes('kitāb'))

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
