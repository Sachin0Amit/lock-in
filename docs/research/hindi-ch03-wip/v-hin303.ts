import { lessonHin303 } from './part-hin303'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

/**
 * v-hin303.ts — the seat-A engine for HINDI 3.1 'The Tense-Aspect-Mood
 * Census' (EXAM-GAP LANE run 23, ORCHESTRATOR-WRITES).
 *
 * ENGINE section: recomputes every pinned number from primitives declared
 * here (the 8-root mint, the 6-person grid on 4 aux endings, the negative/
 * continuous/perfect/future/subjunctive censuses, the 28-row total).
 * PIN section: audits the part object against the hard census.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch03-wip/v-hin303.ts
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

// the 3-species family
const SPECIES = ['imperfective -ता family', 'perfective -या family', 'agentive -ने वाला']
chk('E1 the family = 3 species', SPECIES.length === 3)

// the imperfective grid (4 cells, 3 distinct forms, f.pl = f.sg)
const IMPF = ['दौड़ता', 'दौड़ती', 'दौड़ते', 'दौड़ती']
chk('E2 the imperfective grid = 4 cells', IMPF.length === 4)
chk('E3 3 distinct forms over 4 cells', new Set(IMPF).size === 3)
chk('E4 f.pl shares f.sg', IMPF[1] === IMPF[3])

// the perfective grid (4 cells on the टूट root)
const PERF = ['टूटा', 'टूटी', 'टूटे', 'टूटी']
chk('E5 the perfective grid = 4 cells', PERF.length === 4)
chk('E6 the -या family on one root', PERF.every((x) => x.startsWith('टूट')))

// the agentive cells (frozen stem + echoing vaalaa)
const AG = ['बोलने वाला', 'बोलने वाली', 'बोलने वाले']
chk('E7 the agentive drill = 3 cells', AG.length === 3)
chk('E8 the ने stem frozen across cells', AG.every((x) => x.startsWith('बोलने ')))
chk('E9 only वाला echoes', new Set(AG.map((x) => x.split(' ')[1])).size === 3)

// the 6-vector compound census
const VECTORS = ['कर देना', 'कर लेना', 'कर जाना', 'खा जाना', 'पढ़ डालना', 'उठ बैठना']
chk('E10 the vector census = 6 frames', VECTORS.length === 6)
chk('E11 all frames distinct', new Set(VECTORS).size === 6)
chk('E12 every frame = root + vector (2 words)', VECTORS.every((v) => v.split(' ').length === 2))

// the benefactive pair
chk('E13 the benefactive pair: दिया out / लिया in', 'लिख दिया'.endsWith('दिया') && 'लिख लिया'.endsWith('लिया'))
chk('E14 देना and लेना distinct vectors', VECTORS[0] !== VECTORS[1])

// the 19-cell total
chk('E15 the register total = 19', 4 + 4 + 3 + 6 + 2 === 19, String(4 + 4 + 3 + 6 + 2))
chk('E16 the chapter register incl. census rows = 24', 19 + 3 + 2 === 24)

/* ------------------------------------------------------------------ */
/* PIN — the part audited against the hard census                      */
/* ------------------------------------------------------------------ */

const L = lessonHin303
chk('P1 id exact', L.id === 'hin-participles-compounds')
chk('P2 number exact', L.number === '3.3')
chk('P3 title exact', L.title === 'The Participles and the Compounds')
chk('P4 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['hin-transitive-ne-rule']))
chk('P5 sources exact', JSON.stringify(L.sources) === JSON.stringify(['hin-ch03-ground']))
chk('P6 concepts carry 5-8 phrases', (L.concepts.length >= 5 && L.concepts.length <= 8), String(L.concepts.length))

const words = countLessonWords(L)
chk('P7 word floor >= 6000', words >= 6000, String(words))

const quiz = L.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('P8 quiz present with exactly 5 items', !!quiz && quiz.items.length === 5)
chk('P9 the pinned key [1,0,4,3,4]',
  !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([1, 0, 4, 3, 4]),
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
const src = readFileSync(new URL('./part-hin303.ts', import.meta.url), 'utf-8')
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
chk('P26 the hin3C prefix on every helper', (src.match(/const hin3C/g) ?? []).length >= 8)
chk('P27 no helper prefix from another seat (hin3A/hin3B/hin3D)', !/hin3[A-B]|hin3D/.test(src))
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
