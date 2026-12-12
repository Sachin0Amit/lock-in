import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonHin104 } from './part-hin104'

/**
 * v-hin104.ts — verification engine for hindi lesson 1.4
 * "The First Reading Weeks" (EXAM-GAP LANE RUN 14, task 14-D;
 * orchestrator-written after two empty seat deaths per the amendment-5
 * ladder).
 *
 * ENGINE section: recomputes EVERY pinned number of pin_check_hin101.py's
 * 1.4 block from primitives declared here — the passage census, the
 * frequency census, the IAST bridge, the sight words. PIN section: audits
 * the part object — identity, word floor, quiz 5x5 + pinned key
 * [3,2,2,0,4], the 15-exercise census, steps-array solutions, solution
 * figures, body-figure captions + aria, the vivid palette, the escape
 * hygiene, prerequisites and sources.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch01-wip/v-hin104.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */
import * as fs from 'node:fs'

export {}

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */

// the graded passage (ORIGINAL) and its akshara join map
const PASSAGE: string[][] = [
  ['यह', 'एक', 'किताब', 'है'],
  ['वह', 'एक', 'कलम', 'है'],
  ['किताब', 'मेज़', 'पर', 'है'],
  ['रवि', 'किताब', 'पढ़ता', 'है'],
]
const PASS_AKSH: Record<string, string[]> = {
  'यह': ['य', 'ह'],
  'एक': ['ए', 'क'],
  'किताब': ['कि', 'ता', 'ब'],
  'है': ['है'],
  'वह': ['व', 'ह'],
  'कलम': ['क', 'ल', 'म'],
  'मेज़': ['मे', 'ज़'],
  'पर': ['प', 'र'],
  'रवि': ['र', 'वि'],
  'पढ़ता': ['प', 'ढ़', 'ता'],
}
const aksh = (w: string): number => PASS_AKSH[w]!.length

for (const [w, parts] of Object.entries(PASS_AKSH)) {
  check(`E1 ${w} joins from its akshara`, parts.join('') === w, `${parts.join('+')}`)
}
const words = PASSAGE.flat()
check('E2 passage 16 words', words.length === 16, String(words.length))
check('E3 passage 4 lines', PASSAGE.length === 4)
const lineCounts = PASSAGE.map((ln) => ln.reduce((a, w) => a + aksh(w), 0))
check('E4 line 1 = 8', lineCounts[0] === 8, String(lineCounts[0]))
check('E5 line 2 = 8', lineCounts[1] === 8, String(lineCounts[1]))
check('E6 line 3 = 8', lineCounts[2] === 8, String(lineCounts[2]))
check('E7 line 4 = 9', lineCounts[3] === 9, String(lineCounts[3]))
check('E8 total 33 akshara', lineCounts.reduce((a, b) => a + b, 0) === 33, String(lineCounts.reduce((a, b) => a + b, 0)))
check('E9 किताब x3', words.filter((w) => w === 'किताब').length === 3)
check('E10 है x4', words.filter((w) => w === 'है').length === 4)
check('E11 एक x2', words.filter((w) => w === 'एक').length === 2)
check('E12 10 distinct words', new Set(words).size === 10, String(new Set(words).size))
check('E13 मेज़ carries the nukta ज़', 'मेज़'.includes('ज़') && aksh('मेज़') === 2)
check('E14 पढ़ता carries the flap ढ़', 'पढ़ता'.includes('ढ़') && aksh('पढ़ता') === 3)

// the IAST bridge: 11 vowel marks + 33 consonant marks
const IAST_V = ['a', 'ā', 'i', 'ī', 'u', 'ū', 'ṛ', 'e', 'ai', 'o', 'au']
const IAST_C = ['k', 'kh', 'g', 'gh', 'ṅ', 'c', 'ch', 'j', 'jh', 'ñ', 'ṭ', 'ṭh', 'ḍ', 'ḍh', 'ṇ', 't', 'th', 'd', 'dh', 'n', 'p', 'ph', 'b', 'bh', 'm', 'y', 'r', 'l', 'v', 'ś', 'ṣ', 's', 'h']
check('E15 IAST vowels 11', IAST_V.length === 11)
check('E16 IAST consonants 33', IAST_C.length === 33)
check('E17 the five dotted consonants present', ['ṅ', 'ñ', 'ṇ', 'ś', 'ṣ'].every((c) => IAST_C.includes(c)))

// the twelve sight words
const SIGHT = ['का', 'के', 'की', 'को', 'में', 'से', 'पर', 'है', 'हैं', 'और', 'एक', 'नहीं']
check('E18 twelve sight words', SIGHT.length === 12)
check('E19 the hai/haiN pair sits in the census', SIGHT.includes('है') && SIGHT.includes('हैं'))

// the eight-week ladder
const WEEKS = ['weeks 1-2: vowels and matras', 'weeks 3-4: vargas', 'weeks 5-6: conjuncts and nasals', 'weeks 7-8: sight words + passages']
check('E20 the four-stage ladder', WEEKS.length === 4)

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */

const l: Lesson = lessonHin104

check('P1 id exact', l.id === 'hin-first-reading-weeks', l.id)
check('P2 number 1.4', l.number === '1.4', l.number)
check('P3 title exact', l.title === 'The First Reading Weeks', l.title)
check('P4 prerequisites exact', JSON.stringify(l.prerequisites) === JSON.stringify(['hin-conjuncts-and-nasals']), JSON.stringify(l.prerequisites))
check('P5 sources exact', JSON.stringify(l.sources) === JSON.stringify(['hin-ch01-ground']))
check('P6 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
check('P7 objectives present', (l.objectives?.length ?? 0) >= 4, String(l.objectives?.length ?? 0))

const wordsCnt = countLessonWords(l)
check('P8 word floor >= 6000', wordsCnt >= 6000, String(wordsCnt))

const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P9 quiz block present', !!quiz)
check('P10 quiz 5 items', quiz?.items.length === 5, String(quiz?.items.length))
check('P11 quiz 5 options each', !!quiz && quiz.items.every((it) => it.options.length === 5))
check('P12 quiz key pinned [3,2,2,0,4]', !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([3, 2, 2, 0, 4]), JSON.stringify(quiz?.items.map((it) => it.answer)))
check('P13 quiz explains non-trivial', !!quiz && quiz.items.every((it) => it.explain.length > 60))
check('P14 quiz options distinct', !!quiz && quiz.items.every((it) => new Set(it.options).size === 5))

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

let solFigs = 0
for (const b of l.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
check('P21 solution figures >= 3', solFigs >= 3, String(solFigs))

const bodyFigs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
check('P22 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
check('P23 captions plain (the reader auto-numbers "Figure N —")', bodyFigs.every((b) => !b.caption.startsWith('Figure ')))
check('P24 every svg carries aria-label', bodyFigs.every((b) => b.svg.includes('aria-label="')))
check('P25 every svg carries a viewBox', bodyFigs.every((b) => b.svg.includes('viewBox=')))

const src = fs.readFileSync(new URL('./part-hin104.ts', import.meta.url), 'utf-8')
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

const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
check('P29 no lone backslash-letter', lone.length === 0, JSON.stringify(lone.slice(0, 4)))
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
check('P30 no malformed unicode escapes', badU.length === 0, JSON.stringify(badU.slice(0, 4)))

let stripped = src.replace(/\$[^$\n]*\$/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/latex:\s*'[^']*'/g, ' ')
  .replace(/formula:\s*`[^`]*`/g, ' ')
  .replace(/formula:\s*'[^']*'/g, ' ')
const carets = (stripped.match(/\^/g) ?? []).length
check('P31 no caret outside $...$ (superscript law)', carets === 0, String(carets))

const renderedSvgs: string[] = []
for (const b of l.blocks) {
  if (b.kind === 'figure') renderedSvgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) renderedSvgs.push(f.svg)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) renderedSvgs.push(f.svg)
}
const renderedTexts = renderedSvgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
check('P32 svg text has no $', renderedTexts.every((t) => !t.includes('$')))
check('P33 svg text has no TeX backslash', renderedTexts.every((t) => !t.includes('\\')))

check('P34 terms block >= 5 items', l.blocks.filter((b) => b.kind === 'terms').every((b) => b.items.length >= 5) && l.blocks.some((b) => b.kind === 'terms'))
check('P35 derivation present', l.blocks.some((b) => b.kind === 'derivation'))
check('P36 formula present', l.blocks.some((b) => b.kind === 'formula'))
check('P37 example present', l.blocks.some((b) => b.kind === 'example'))
check('P38 table present', l.blocks.some((b) => b.kind === 'table'))
check('P39 table rows non-empty', l.blocks.filter((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table').every((b) => b.rows.length >= 4 && b.rows.every((r) => r.length === b.head.length)))

const tones = new Set(l.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
check('P40 callout tones cover definition/exam/warn/insight', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

check('P41 badge digit size >= 11', /font-size="11"/.test(src), 'badge helper floor')
check('P42 no tiny chip labels', !/font-size="9(\.[0-9])?"/.test(src.replace(/size = 9\.5/g, '')))

const plain = renderedTexts.join(' ') + l.blocks.filter((b) => b.kind === 'para' || b.kind === 'heading').map((b) => (b as { text: string }).text).join(' ')
check('P43 the passage prints in the body', plain.includes('किताब') && plain.includes('पढ़ता'))
check('P44 the 33 census prints', plain.includes('33'))
check('P45 the sight words print', plain.includes('नहीं') && plain.includes('और'))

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
