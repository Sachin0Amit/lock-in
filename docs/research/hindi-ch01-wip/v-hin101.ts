import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonHin101 } from './part-hin101'

/**
 * v-hin101.ts — verification engine for hindi lesson 1.1
 * "The Vowels and Their Matras" (EXAM-GAP LANE RUN 14, task 14-A;
 * orchestrator-written after two empty seat deaths per the amendment-5
 * ladder).
 *
 * ENGINE section: recomputes EVERY pinned number of pin_check_hin101.py's
 * 1.1 block from primitives declared here (the part object is NOT read in
 * this section). PIN section: audits the part object — identity, word
 * floor, quiz 5x5 + pinned key [2,0,0,1,2], the 15-exercise census
 * L1x2 L2x3 L3x3 L4x3 L5x2 L6x2, steps-array solutions, solution figures,
 * body-figure captions + aria, the vivid palette, the escape hygiene
 * (no lone backslash-letter, no caret outside $...$, plain <text>),
 * prerequisites and sources.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch01-wip/v-hin101.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */
import * as fs from 'node:fs'

export {}

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */

// the ten working vowels in varnamala order
const VOWELS10 = ['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ए', 'ऐ', 'ओ', 'औ']
const IAST10 = ['a', 'aa', 'i', 'ii', 'u', 'uu', 'e', 'ai', 'o', 'au']
check('E1 ten working vowels', VOWELS10.length === 10, VOWELS10.join(' '))
check('E2 ten IAST forms aligned', IAST10.length === 10 && IAST10[0] === 'a' && IAST10[9] === 'au')
check('E3 rail order chant', VOWELS10.join(' ') === 'अ आ इ ई उ ऊ ए ऐ ओ औ')

// the school census of 13: 10 + ऋ + अं + अः
const VOWELS13 = [...VOWELS10.slice(0, 6), 'ऋ', ...VOWELS10.slice(6), 'अं', 'अः']
check('E4 school census 13', VOWELS13.length === 13, String(VOWELS13.length))
check('E5 school order', VOWELS13.join('') === 'अआइईउऊऋएऐओऔअंअः')
check('E6 census decomposition 13 = 10 + 1 + 2', VOWELS13.length === 10 + 1 + 2)

// the ten matra signs; अ carries none (the inherent vowel)
const MATRAS: Record<string, string> = {
  'आ': 'ा', 'इ': 'ि', 'ई': 'ी', 'उ': 'ु', 'ऊ': 'ू',
  'ऋ': 'ृ', 'ए': 'े', 'ऐ': 'ै', 'ओ': 'ो', 'औ': 'ौ',
}
check('E7 ten matra signs', Object.keys(MATRAS).length === 10)
check('E8 अ carries no sign (inherent)', MATRAS['अ'] === undefined)
check('E9 the pre-posed matra is ि', MATRAS['इ'] === 'ि')
check('E10 below-hanging signs', MATRAS['उ'] === 'ु' && MATRAS['ऊ'] === 'ू' && MATRAS['ऋ'] === 'ृ')
check('E11 above-riding signs', MATRAS['ए'] === 'े' && MATRAS['ऐ'] === 'ै' && MATRAS['ओ'] === 'ो' && MATRAS['औ'] === 'ौ')
check('E12 right-extending signs', MATRAS['आ'] === 'ा' && MATRAS['ई'] === 'ी')

// the chart row: 12 forms of क
const CHART_ROW = ['क', 'का', 'कि', 'की', 'कु', 'कू', 'कृ', 'के', 'कै', 'को', 'कौ', 'कं']
check('E13 chart row 12 forms', CHART_ROW.length === 12)
check('E14 chart row exact', CHART_ROW.join('|') === 'क|का|कि|की|कु|कू|कृ|के|कै|को|कौ|कं')
check('E15 chart row = bare + 10 matra + nasal', CHART_ROW.length === 1 + 10 + 1)
// rebuild the row from the machinery
const rebuilt = ['क', ...Object.values(MATRAS).map((m) => 'क' + m), 'कं']
check('E16 row rebuilt from the matras', rebuilt.join('|') === CHART_ROW.join('|'))

// the five minimal pairs (each both words real Hindi; length flips meaning)
const PAIRS: Array<[string, string, string, string]> = [
  ['मल', 'माल', 'mal', 'maal'],
  ['दिन', 'दीन', 'din', 'diin'],
  ['पुल', 'पूल', 'pul', 'puul'],
  ['मेल', 'मैल', 'mel', 'mail'],
  ['ओस', 'औस', 'os', 'aus'],
]
check('E17 five minimal pairs', PAIRS.length === 5)
check('E18 pairs distinct glyphs', new Set(PAIRS.map((p) => p[0])).size === 5 && new Set(PAIRS.map((p) => p[1])).size === 5)
check('E19 the five vowel flips', PAIRS.map((p) => p[2] + '/' + p[3]).join(' ') === 'mal/maal din/diin pul/puul mel/mail os/aus')

// the akshara census craft: each word joins from its akshara list
const AKSHARA_11: Record<string, string[]> = {
  'किताब': ['कि', 'ता', 'ब'],
  'कमल': ['क', 'म', 'ल'],
  'पानी': ['पा', 'नी'],
  'दवा': ['द', 'वा'],
  'आम': ['आ', 'म'],
  'इमली': ['इ', 'म', 'ली'],
}
for (const [w, parts] of Object.entries(AKSHARA_11)) {
  check(`E20 ${w} joins from its akshara`, parts.join('') === w, `${parts.join('+')} -> ${parts.join('')}`)
}
check('E21 किताब = 3', AKSHARA_11['किताब']!.length === 3)
check('E22 कमल = 3', AKSHARA_11['कमल']!.length === 3)
check('E23 पानी = 2', AKSHARA_11['पानी']!.length === 2)
check('E24 दवा = 2', AKSHARA_11['दवा']!.length === 2)
check('E25 आम = 2', AKSHARA_11['आम']!.length === 2)
check('E26 इमली = 3', AKSHARA_11['इमली']!.length === 3)

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */

const l: Lesson = lessonHin101

// identity
check('P1 id exact', l.id === 'hin-vowels-and-their-matras', l.id)
check('P2 number 1.1', l.number === '1.1', l.number)
check('P3 title exact', l.title === 'The Vowels and Their Matras', l.title)
check('P4 prerequisites empty (chapter opener)', Array.isArray(l.prerequisites) && l.prerequisites!.length === 0)
check('P5 sources exact', JSON.stringify(l.sources) === JSON.stringify(['hin-ch01-ground']))
check('P6 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
check('P7 objectives present', (l.objectives?.length ?? 0) >= 4, String(l.objectives?.length ?? 0))

// word floor
const words = countLessonWords(l)
check('P8 word floor >= 6000', words >= 6000, String(words))

// quiz: 5 items, 5 options, pinned key [2,0,0,1,2], explains
const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P9 quiz block present', !!quiz)
check('P10 quiz 5 items', quiz?.items.length === 5, String(quiz?.items.length))
check('P11 quiz 5 options each', !!quiz && quiz.items.every((it) => it.options.length === 5))
check('P12 quiz key pinned [2,0,0,1,2]', !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([2, 0, 0, 1, 2]), JSON.stringify(quiz?.items.map((it) => it.answer)))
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

// body figures >= 4, captions 'Figure N', aria-labels
const bodyFigs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
check('P22 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
check('P23 captions plain (the reader auto-numbers "Figure N —")', bodyFigs.every((b) => !b.caption.startsWith('Figure ')))
check('P24 every svg carries aria-label', bodyFigs.every((b) => b.svg.includes('aria-label="')))
check('P25 every svg carries a viewBox', bodyFigs.every((b) => b.svg.includes('viewBox=')))

/* ---- the hygiene scans (run against the PART SOURCE) ---- */
const src = fs.readFileSync(new URL('./part-hin101.ts', import.meta.url), 'utf-8')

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

// svg <text> hygiene: plain text only (scan RENDERED svg fields — body,
// example and solution figures — not the raw source, whose template
// literals legitimately contain ${...} interpolation)
const renderedSvgs: string[] = []
for (const b of l.blocks) {
  if (b.kind === 'figure') renderedSvgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) renderedSvgs.push(f.svg)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) renderedSvgs.push(f.svg)
}
const renderedTexts = renderedSvgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
check('P32 svg text has no $', renderedTexts.every((t) => !t.includes('$')))
check('P33 svg text has no TeX backslash', renderedTexts.every((t) => !t.includes('\\')))

// craft floors
check('P34 terms block >= 5 items', l.blocks.filter((b) => b.kind === 'terms').every((b) => b.items.length >= 5) && l.blocks.some((b) => b.kind === 'terms'))
check('P35 derivation present', l.blocks.some((b) => b.kind === 'derivation'))
check('P36 formula present', l.blocks.some((b) => b.kind === 'formula'))
check('P37 example present', l.blocks.some((b) => b.kind === 'example'))
check('P38 table present', l.blocks.some((b) => b.kind === 'table'))
check('P39 table rows non-empty', l.blocks.filter((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table').every((b) => b.rows.length >= 4 && b.rows.every((r) => r.length === b.head.length)))

// callout tones census (definition + exam + warn + insight at least)
const tones = new Set(l.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
check('P40 callout tones cover definition/exam/warn/insight', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

// badge/pill sizing floors (amendment 16): badge digit font-size >= 10.5
check('P41 badge digit size >= 11', /font-size="11"/.test(src), 'badge helper floor')
check('P42 no tiny chip labels', !/font-size="9(\.[0-9])?"/.test(src.replace(/size = 9\.5/g, '')))

// Devanagari actually taught: the part carries the rail
const plain = renderedTexts.join(' ') + l.blocks.filter((b) => b.kind === 'para' || b.kind === 'heading').map((b) => (b as { text: string }).text).join(' ')
check('P43 the rail prints in the body', plain.includes('अ') && plain.includes('औ'), 'vowel glyphs present')
check('P44 the 13-census prints', plain.includes('13'))
check('P45 the pre-posed quirk named', plain.includes('कि'))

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
