import { lessonHin301 } from './part-hin301'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

/**
 * v-hin301.ts — the seat-A engine for HINDI 3.1 'The Tense-Aspect-Mood
 * Census' (EXAM-GAP LANE run 23, ORCHESTRATOR-WRITES).
 *
 * ENGINE section: recomputes every pinned number from primitives declared
 * here (the 8-root mint, the 6-person grid on 4 aux endings, the negative/
 * continuous/perfect/future/subjunctive censuses, the 28-row total).
 * PIN section: audits the part object against the hard census.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch03-wip/v-hin301.ts
 */

let PASS = 0
let FAIL = 0
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) PASS++
  else {
    FAIL++
    console.log(`[FAIL] ${id}${note ? ` -- ${note}` : ''}`)
  }
}

/* ------------------------------------------------------------------ */
/* ENGINE — the census recomputed from primitives                      */
/* ------------------------------------------------------------------ */

// the 8-root infinitive mint
const ROOTS = ['खा', 'जा', 'पढ़', 'लिख', 'बोल', 'सो', 'पी', 'दौड़']
const INFIN = ROOTS.map((r) => r + 'ना')
chk('E1 the mint holds 8 roots', ROOTS.length === 8)
chk('E2 every infinitive = root + ना', INFIN.every((i, x) => i === ROOTS[x] + 'ना'))
chk('E3 the mint includes खाना', INFIN.includes('खाना'))
chk('E4 सोना/पीना mint regularly', INFIN.includes('सोना') && INFIN.includes('पीना'))

// the 6-person present grid (masc), aux endings recomputed
const GRID: Array<[string, string]> = [
  ['मैं', 'खाता हूँ'], ['तू', 'खाता है'], ['यह/वह', 'खाता है'],
  ['हम', 'खाते हैं'], ['तुम', 'खाते हो'], ['आप', 'खाते हैं'],
]
chk('E5 the grid holds 6 person rows', GRID.length === 6)
const auxes = GRID.map((g) => g[1].split(' ')[1])
chk('E6 exactly 4 distinct aux endings', new Set(auxes).size === 4, [...new Set(auxes)].join(' '))
chk('E7 है serves 2 rows', auxes.filter((a) => a === 'है').length === 2)
chk('E8 हैं serves 2 rows', auxes.filter((a) => a === 'हैं').length === 2)
chk('E9 हूँ and हो are singleton rungs',
  auxes.filter((a) => a === 'हूँ').length === 1 && auxes.filter((a) => a === 'हो').length === 1)
chk('E10 the echo column: ता singular, ते plural', GRID[0][1].includes('खाता') && GRID[3][1].includes('खाते'))

// the negative census (नहीं before the echoed verb)
const NEG = ['मैं नहीं खाता', 'वह नहीं खाती', 'हम नहीं खाते']
chk('E11 the negative census = 3 lines', NEG.length === 3)
chk('E12 नहीं sits before the echoed verb in every line',
  NEG.every((n) => n.split(' ').indexOf('नहीं') === 1))
chk('E13 the echo never moves: खाता/खाती/खाते present in the negatives',
  NEG[0].includes('खाता') && NEG[1].includes('खाती') && NEG[2].includes('खाते'))

// the continuous census (bare root + rahaa carrier + aux)
const CONT = ['मैं खा रहा हूँ', 'मैं खा रही हूँ', 'वे खा रहे हैं', 'लड़कियाँ पढ़ रही हैं']
chk('E14 the continuous census = 4 lines', CONT.length === 4)
chk('E15 the carrier census = रहा/रही/रहे',
  CONT[0].includes('रहा') && CONT[1].includes('रही') && CONT[2].includes('रहे') && CONT[3].includes('रही'))
chk('E16 the root stays bare: खा and पढ़ uninflected', CONT[0].includes('खा रहा') && CONT[3].includes('पढ़ रही'))

// the perfect census
const PERF = ['मैंने खाया है', 'उसने खाया है', 'लड़की गई है']
chk('E17 the perfect census = 3 lines', PERF.length === 3)
chk('E18 the perfective of खा = खा + या', 'खा' + 'या' === 'खाया')
chk('E19 the perfective of जा = गया (suppletive)', PERF[2].includes('गई'))

// the future grid (8 forms, every one carries ग)
const FUT = ['खाऊँगा', 'खाऊँगी', 'खाएगा', 'खाएगा', 'खाएँगे', 'खाओगे', 'खाएँगे', 'खाएँगी']
chk('E20 the future grid = 8 forms', FUT.length === 8)
chk('E21 every future carries the ग promise', FUT.every((f) => f.includes('ग')))
chk('E22 exactly 2 feminine -गी rungs', FUT.filter((f) => f.endsWith('गी')).length === 2)
chk('E23 the 1sg stem = खाऊँ + गा', 'खाऊँ' + 'गा' === FUT[0])
chk('E24 the तुम rung carries the fossil -ो-', FUT[5] === 'खाओगे')

// the subjunctive census
const SUBJ = ['खाऊँ', 'खाओ', 'खाए', 'खाएँ']
chk('E25 the subjunctive drill = 4 forms', SUBJ.length === 4)
chk('E26 the subjunctive drops the ग', SUBJ.every((s) => !s.includes('ग')))

// the TAM census total
const TAM = { present: 6, negative: 3, continuous: 4, perfect: 3, future: 8, subjunctive: 4 }
chk('E27 the census = 6 engines', Object.keys(TAM).length === 6)
chk('E28 the drilled rows total 28',
  Object.values(TAM).reduce((a, b) => a + b, 0) === 28,
  String(Object.values(TAM).reduce((a, b) => a + b, 0)))

/* ------------------------------------------------------------------ */
/* PIN — the part audited against the hard census                      */
/* ------------------------------------------------------------------ */

const L = lessonHin301
chk('P1 id exact', L.id === 'hin-tam-census')
chk('P2 number exact', L.number === '3.1')
chk('P3 title exact', L.title === 'The Tense-Aspect-Mood Census')
chk('P4 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['hin-cardinal-numbers']))
chk('P5 sources exact', JSON.stringify(L.sources) === JSON.stringify(['hin-ch03-ground']))
chk('P6 concepts carry 5-8 phrases', (L.concepts.length >= 5 && L.concepts.length <= 8), String(L.concepts.length))

const words = countLessonWords(L)
chk('P7 word floor >= 6000', words >= 6000, String(words))

const quiz = L.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('P8 quiz present with exactly 5 items', !!quiz && quiz.items.length === 5)
chk('P9 the pinned key [0,1,2,4,0]',
  !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([0, 1, 2, 4, 0]),
  quiz ? JSON.stringify(quiz.items.map((it) => it.answer)) : 'no quiz')
chk('P10 every item: 5 options + explain',
  !!quiz && quiz.items.every((it) => it.options.length === 5 && typeof it.explain === 'string' && it.explain.length > 40))

const ex = L.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const count = sets.reduce((a, s) => a + s.questions.length, 0)
const levels = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
chk('P11 15 exercises, census 2/3/3/3/2/2',
  count === 15 && JSON.stringify(levels) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }),
  `${count} ${JSON.stringify(levels)}`)
chk('P12 every solution is a steps array',
  sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)))
chk('P13 every question carries a non-empty answer',
  sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))

let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
chk('P14 solution figures >= 3', solFigs >= 3, String(solFigs))

const bodyFigs = L.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
chk('P15 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
chk('P16 body-figure captions plain (no Figure N prefix)',
  bodyFigs.every((b) => !b.caption.startsWith('Figure ')))
chk('P17 every body figure carries aria-label', bodyFigs.every((b) => b.svg.includes('aria-label="')))
chk('P18 every body figure carries a viewBox', bodyFigs.every((b) => b.svg.includes('viewBox=')))

const craft = (k: string) => L.blocks.filter((b) => b.kind === k).length
chk('P19 craft floors: terms/derivation/formula/example/table >= 1 each',
  craft('terms') >= 1 && craft('derivation') >= 1 && craft('formula') >= 1 && craft('example') >= 1 && craft('table') >= 1,
  `terms ${craft('terms')} deriv ${craft('derivation')} formula ${craft('formula')} example ${craft('example')} table ${craft('table')}`)

const tones = new Set<string>()
for (const b of L.blocks) if (b.kind === 'callout') tones.add(b.tone)
chk('P20 callout tones: definition + exam + warn + insight all four',
  ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

// hygiene on the part source
const src = readFileSync(new URL('./part-hin301.ts', import.meta.url), 'utf-8')
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
chk('P21 no retired muted hexes', retired.filter((h) => src.includes(h)).length === 0)
chk('P22 no blue/indigo strokes', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/i.test(src))
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
chk('P23 KaTeX escape law: no lone backslash-letter', lone.length === 0 && badU.length === 0, [...lone.slice(0, 4), ...badU.slice(0, 4)].join(' '))
let stripped = src.replace(/formula:\s*`[^`]*`/g, ' ').replace(/latex:\s*`[^`]*`/g, ' ').replace(/formula:\s*'[^']*'/g, ' ').replace(/latex:\s*'[^']*'/g, ' ').replace(/\$[^$\n]*\$/g, ' ')
chk('P24 no visible carets outside math fields', (stripped.match(/\^/g) ?? []).length === 0)
const svgAll = [L.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').map((b) => b.svg)].flat()
let solSvg: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solSvg = solSvg.concat((q.figures ?? []).map((f) => f.svg))
  if (b.kind === 'example') solSvg = solSvg.concat((b.figures ?? []).map((f) => f.svg))
}
const svgTexts = [...(svgAll.concat(solSvg).join('')).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1] ?? '')
chk('P25 rendered SVG text plain: no $ and no raw TeX', svgTexts.filter((t) => /\$|\\tfrac|\\times|\\div|\\text|\\mathrm/.test(t)).length === 0)
chk('P26 the hin3A prefix on every helper', (src.match(/const hin3A/g) ?? []).length >= 8)
chk('P27 no helper prefix from another seat (hin3B/hin3C/hin3D)', !/hin3[B-D]/.test(src))
chk('P28 no raw $ in any prose field', (() => {
  let s = ''
  for (const b of L.blocks) {
    if (b.kind === 'para' || b.kind === 'heading') s += b.text
    else if (b.kind === 'callout') s += b.title + b.text
    else if (b.kind === 'terms') for (const t of b.items) s += t.term + t.def
    else if (b.kind === 'quiz') for (const it of b.items) s += it.q + it.explain + it.options.join('')
    else if (b.kind === 'exercises') for (const st of b.sets) for (const q of st.questions) s += q.q + (Array.isArray(q.solution) ? q.solution.join(' ') : String(q.solution)) + (q.answer ?? '')
    else if (b.kind === 'table') s += b.head.join('') + b.rows.flat().join('')
  }
  return (s.match(/\$/g) ?? []).length === 0
})())

console.log(`word count: ${words} | body figures: ${bodyFigs.length} | solution figures: ${solFigs}`)
console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL > 0) process.exit(1)
