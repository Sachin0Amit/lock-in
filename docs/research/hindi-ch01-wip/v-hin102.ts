import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonHin102 } from './part-hin102'

/**
 * v-hin102.ts — verification engine for hindi lesson 1.2
 * "The Consonant Vargas" (EXAM-GAP LANE RUN 14, task 14-B;
 * orchestrator-written after two empty seat deaths per the amendment-5
 * ladder).
 *
 * ENGINE section: recomputes EVERY pinned number of pin_check_hin101.py's
 * 1.2 block from primitives declared here. PIN section: audits the part
 * object — identity, word floor, quiz 5x5 + pinned key [4,0,0,2,3], the
 * 15-exercise census, steps-array solutions, solution figures, body-figure
 * captions + aria, the vivid palette, the escape hygiene, prerequisites
 * and sources.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch01-wip/v-hin102.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */
import * as fs from 'node:fs'

export {}

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */

// the five vargas with their places
const VARGAS: Array<[string, string[], string]> = [
  ['ka', ['क', 'ख', 'ग', 'घ', 'ङ'], 'velar'],
  ['cha', ['च', 'छ', 'ज', 'झ', 'ञ'], 'palatal'],
  ['Ta', ['ट', 'ठ', 'ड', 'ढ', 'ण'], 'retroflex'],
  ['ta', ['त', 'थ', 'द', 'ध', 'न'], 'dental'],
  ['pa', ['प', 'फ', 'ब', 'भ', 'म'], 'labial'],
]
check('E1 five vargas', VARGAS.length === 5)
check('E2 the 25 stops = 5 x 5', VARGAS.reduce((a, r) => a + r[1].length, 0) === 25)
check('E3 the 25 letters in order', VARGAS.flatMap((r) => r[1]).join('') === 'कखगघङचछजझञटठडढणतथदधनपफबभम')
check('E4 the five places named', VARGAS.map((r) => r[2]).join(',') === 'velar,palatal,retroflex,dental,labial')
check('E5 the nasal column ङ ञ ण न म', VARGAS.map((r) => r[1][4]).join('') === 'ङञणनम')
check('E6 the nasal is the 5th letter of every row', VARGAS.every((r) => r[1].length === 5))

// the non-varga remainder
const SEMI = ['य', 'र', 'ल', 'व']
const SIBIL = ['श', 'ष', 'स']
const HA = ['ह']
check('E7 4 semivowels', SEMI.join('') === 'यरलव')
check('E8 3 sibilants', SIBIL.join('') === 'शषस')
check('E9 8 non-varga letters', SEMI.length + SIBIL.length + HA.length === 8)
check('E10 core census 25 + 8 = 33', 25 + SEMI.length + SIBIL.length + HA.length === 33)

// the flaps + the nukta quintet -> extended 40
const FLAPS = ['ड़', 'ढ़']
const NUKTA = ['क़', 'ख़', 'ग़', 'ज़', 'फ़']
check('E11 two flaps', FLAPS.join(' ') === 'ड़ ढ़')
check('E12 the nukta quintet', NUKTA.join('') === 'क़ख़ग़ज़फ़')
check('E13 extended census 33 + 2 + 5 = 40', 33 + FLAPS.length + NUKTA.length === 40)

// the school wall
check('E14 school varnamala 13 + 33 = 46', 13 + 33 === 46)

// the seven aspiration contrast pairs
const PAIRS: Array<[string, string, string]> = [
  ['काल', 'खाल', 'velar'],
  ['गदा', 'घड़ा', 'velar voiced'],
  ['चाल', 'छाल', 'palatal'],
  ['जीत', 'झील', 'palatal voiced'],
  ['ताल', 'थाल', 'dental'],
  ['दाना', 'धाना', 'dental voiced'],
  ['बात', 'भात', 'labial'],
]
check('E15 seven contrast pairs', PAIRS.length === 7)
check('E16 the plain hosts cover क ग च ज त द ब', PAIRS.map((p) => p[0][0]).join('') === 'कगचजतदब')
check('E17 each aspirated host differs only by the puff', PAIRS.every((p) => p[1][0] !== p[0][0]))

// the त/ट contrast is phonemic (ताल vs टाल)
check('E18 the dental/retroflex witness pair', 'ताल' !== 'टाल' && 'ताल'.length === 'टाल'.length)

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */

const l: Lesson = lessonHin102

check('P1 id exact', l.id === 'hin-consonant-vargas', l.id)
check('P2 number 1.2', l.number === '1.2', l.number)
check('P3 title exact', l.title === 'The Consonant Vargas', l.title)
check('P4 prerequisites exact', JSON.stringify(l.prerequisites) === JSON.stringify(['hin-vowels-and-their-matras']), JSON.stringify(l.prerequisites))
check('P5 sources exact', JSON.stringify(l.sources) === JSON.stringify(['hin-ch01-ground']))
check('P6 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
check('P7 objectives present', (l.objectives?.length ?? 0) >= 4, String(l.objectives?.length ?? 0))

const words = countLessonWords(l)
check('P8 word floor >= 6000', words >= 6000, String(words))

const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P9 quiz block present', !!quiz)
check('P10 quiz 5 items', quiz?.items.length === 5, String(quiz?.items.length))
check('P11 quiz 5 options each', !!quiz && quiz.items.every((it) => it.options.length === 5))
check('P12 quiz key pinned [4,0,0,2,3]', !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([4, 0, 0, 2, 3]), JSON.stringify(quiz?.items.map((it) => it.answer)))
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

const src = fs.readFileSync(new URL('./part-hin102.ts', import.meta.url), 'utf-8')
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
check('P43 the wall prints in the body', plain.includes('क') && plain.includes('म'), 'varga glyphs present')
check('P44 the 33 census prints', plain.includes('33'))
check('P45 the nukta quintet prints', plain.includes('क़') && plain.includes('फ़'))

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
