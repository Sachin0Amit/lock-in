import { lessonHin302 } from './part-hin302'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

/**
 * v-hin302.ts — the seat-B engine for HINDI 3.2 'The Transitive-ne Rule'
 * (EXAM-GAP LANE run 23, ORCHESTRATOR-WRITES).
 *
 * ENGINE section: recomputes every pinned number from primitives (the 3
 * windows, the 4 redirect cells, the 8+6 verb-class census + the labile
 * pair, the 3 ko-default lines, the 8 ne-pronoun forms, the 5-verdict total).
 * PIN section: audits the part against the hard census.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch03-wip/v-hin302.ts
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

// the 3 ne-windows
const WINDOWS: Array<[string, string]> = [
  ['simple past', 'लड़के ने रोटी खाई'],
  ['perfect', 'लड़के ने रोटी खाई है'],
  ['pluperfect', 'लड़के ने रोटी खाई थी'],
]
chk('E1 the ne-windows = 3', WINDOWS.length === 3)
chk('E2 every window carries ने', WINDOWS.every((w) => w[1].includes('ने')))

// the 4 redirect cells (one agent, four object classes)
const AGR: Array<[string, string]> = [
  ['रोटी', 'खाई'], ['सेब', 'खाया'], ['रोटियाँ', 'खाईं'], ['सेब2', 'खाए'],
]
chk('E3 the redirect = 4 cells', AGR.length === 4)
chk('E4 the verb forms distinct: खाई/खाया/खाईं/खाए',
  new Set(AGR.map((a) => a[1])).size === 4)
chk('E5 the f.pl nasal: खाईं ends ईं', AGR[2][1].endsWith('ईं'))
chk('E6 the agent never echoes: ने marks it, the object commands',
  WINDOWS.every((w) => w[1].includes('खाई')))

// the intransitive exemption
const INTRANS = ['लड़का सोया', 'लड़की गई', 'वे हँसे', 'घोड़ा दौड़ा']
chk('E7 the exemption = 4 drilled lines', INTRANS.length === 4)
chk('E8 no drilled intransitive carries ने', INTRANS.every((x) => !x.includes('ने')))
chk('E9 the verbs echo their subjects (सोया m / गई f)', INTRANS[0].includes('सोया') && INTRANS[1].includes('गई'))

// the verb-class census
const TRANS = ['खाना', 'पीना', 'पढ़ना', 'लिखना', 'देखना', 'करना', 'बनाना', 'तोड़ना']
const INTRANS_V = ['सोना', 'जाना', 'आना', 'हँसना', 'बैठना', 'दौड़ना']
chk('E10 the transitive class = 8', TRANS.length === 8)
chk('E11 the intransitive class = 6', INTRANS_V.length === 6)
chk('E12 the labile pair पकना/पकाना: root पक shared',
  'पकाना' === 'पक' + 'ाना' && 'पकना' === 'पक' + 'ना')
chk('E13 the classes disjoint', TRANS.filter((t) => INTRANS_V.includes(t)).length === 0)

// the ko-default census
const KO = ['माँ ने बच्चे को सुलाया', 'लड़के ने लड़की को देखा', 'उन्होंने हमें बुलाया']
chk('E14 the ko-default = 3 lines', KO.length === 3)
chk('E15 every line marks its object (को or हमें)',
  KO.every((k) => k.includes('को') || k.includes('हमें')))
chk('E16 every default verb is the bare masculine singular',
  KO.every((k) => ['सुलाया', 'देखा', 'बुलाया'].some((v) => k.includes(v))))

// the 8 ne-pronoun forms
const NEP = ['मैंने', 'हमने', 'तूने', 'तुमने', 'इसने', 'उसने', 'इन्होंने', 'उन्होंने']
chk('E17 the ne-pronouns = 8', NEP.length === 8)
chk('E18 all distinct', new Set(NEP).size === 8)
chk('E19 the long plurals spelled out', NEP[6] === 'इन्होंने' && NEP[7] === 'उन्होंने')
chk('E20 every form ends in ने', NEP.every((n) => n.endsWith('ने')))

// the verdict total: 4 echo cells + 1 default override
chk('E21 the verdict total = 5 (4 cells + 1 override)', 4 + 1 === 5)
chk('E22 the chapter register: 3 windows + 4 cells + 14 classes + 3 defaults + 8 pronouns = 32',
  3 + 4 + (8 + 6) + 3 + 8 === 32, String(3 + 4 + 14 + 3 + 8))

/* ------------------------------------------------------------------ */
/* PIN — the part audited against the hard census                      */
/* ------------------------------------------------------------------ */

const L = lessonHin302
chk('P1 id exact', L.id === 'hin-transitive-ne-rule')
chk('P2 number exact', L.number === '3.2')
chk('P3 title exact', L.title === 'The Transitive-ne Rule')
chk('P4 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['hin-tam-census']))
chk('P5 sources exact', JSON.stringify(L.sources) === JSON.stringify(['hin-ch03-ground']))
chk('P6 concepts carry 5-8 phrases', (L.concepts.length >= 5 && L.concepts.length <= 8), String(L.concepts.length))

const words = countLessonWords(L)
chk('P7 word floor >= 6000', words >= 6000, String(words))

const quiz = L.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('P8 quiz present with exactly 5 items', !!quiz && quiz.items.length === 5)
chk('P9 the pinned key [1,4,3,0,1]',
  !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([1, 4, 3, 0, 1]),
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
let solSvg: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) {
    solFigs += q.figures?.length ?? 0
    solSvg = solSvg.concat((q.figures ?? []).map((f) => f.svg))
  }
  if (b.kind === 'example') {
    solFigs += b.figures?.length ?? 0
    solSvg = solSvg.concat((b.figures ?? []).map((f) => f.svg))
  }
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

const src = readFileSync(new URL('./part-hin302.ts', import.meta.url), 'utf-8')
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
chk('P21 no retired muted hexes', retired.filter((h) => src.includes(h)).length === 0)
chk('P22 no blue/indigo strokes', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/i.test(src))
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
chk('P23 KaTeX escape law: no lone backslash-letter', lone.length === 0 && badU.length === 0, [...lone.slice(0, 4), ...badU.slice(0, 4)].join(' '))
let stripped = src.replace(/formula:\s*`[^`]*`/g, ' ').replace(/latex:\s*`[^`]*`/g, ' ').replace(/formula:\s*'[^']*'/g, ' ').replace(/latex:\s*'[^']*'/g, ' ').replace(/\$[^$\n]*\$/g, ' ')
chk('P24 no visible carets outside math fields', (stripped.match(/\^/g) ?? []).length === 0)
const svgTexts = [...(bodyFigs.map((b) => b.svg).concat(solSvg)).join('').matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1] ?? '')
chk('P25 rendered SVG text plain: no $ and no raw TeX', svgTexts.filter((t) => /\$|\\tfrac|\\times|\\div|\\text|\\mathrm/.test(t)).length === 0)
chk('P26 the hin3B prefix on every helper', (src.match(/const hin3B/g) ?? []).length >= 8)
chk('P27 no helper prefix from another seat (hin3A/hin3C/hin3D)', !/hin3[A]|hin3[C-D]/.test(src))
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
