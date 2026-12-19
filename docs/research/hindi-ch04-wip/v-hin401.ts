import { lessonHin401 } from './part-hin401'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

/**
 * v-hin401.ts — the seat-A engine for HINDI 4.1 "The SOV Core's
 * Discipline" (EXAM-GAP LANE run 35, the hindi-ch04 swarm).
 *
 * ENGINE section: recomputes every pinned number from primitives declared
 * here (the 3-slot frame, the 6-permutation order ladder, the 2-piece verb
 * cluster, the 2 honest exceptions — wh fronting + focus fronting with ही —
 * and the 12-frame register total 6 + 2 + 2 + 2).
 * PIN section: audits the part object against the hard census.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch04-wip/v-hin401.ts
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
/* ENGINE — the pinned world recomputed from primitives                */
/* ------------------------------------------------------------------ */

// the 3-slot frame: the canonical line राम आम खाता है
const FRAME = ['राम', 'आम', 'खाता है']
chk('E1 the frame holds 3 slots (S O V)', FRAME.length === 3)
chk('E2 the verb cluster is final: खाता है', FRAME[2] === 'खाता है')
chk('E3 the verb cluster is 2 pieces (echo + aux)', FRAME[2]!.split(' ').length === 2)
chk('E4 the echo precedes the aux: खाता first', FRAME[2]!.split(' ')[0] === 'खाता')
chk('E5 the aux never outranks the echo (aux index 1 > echo index 0)',
  FRAME[2]!.split(' ').indexOf('है') > FRAME[2]!.split(' ').indexOf('खाता'))

// the 3-slot permutation machine (generated from primitives)
const perm3 = (xs: string[]): string[][] =>
  xs.length <= 1 ? [xs] : xs.flatMap((x, i) => perm3([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p]))
const ORDERS = perm3(['S', 'O', 'V']).map((p) => p.join(''))
chk('E6 the permutation machine generates 6 distinct orders', new Set(ORDERS).size === 6, ORDERS.join(' '))
chk('E7 exactly one order is canonical (SOV)', ORDERS.filter((o) => o === 'SOV').length === 1)
chk('E8 the marked set holds 5 orders', ORDERS.filter((o) => o !== 'SOV').length === 5)

// the drilled order ladder: 6 lines on the one frame
const LADDER: Array<[string, string, string]> = [
  ['राम आम खाता है', 'SOV', 'canonical — the verb anchors the end'],
  ['राम खाता है आम', 'SVO', 'marked — the object rides after the verb (afterthought)'],
  ['आम राम खाता है', 'OSV', 'marked — the object fronts as the focus'],
  ['आम खाता है राम', 'OVS', 'marked — the object leads, the verb answers'],
  ['खाता है राम आम', 'VSO', 'marked — the verb fronts: poetic register'],
  ['खाता है आम राम', 'VOS', 'marked — verb-first with the afterthought object'],
]
chk('E9 the ladder drills 6 lines', LADDER.length === 6)
chk('E10 the ladder\u2019s orders = the 6 generated permutations',
  JSON.stringify([...new Set(LADDER.map((l) => l[1]))].sort()) === JSON.stringify([...new Set(ORDERS)].sort()))
chk('E11 the canonical row reads SOV and comes first', LADDER[0]![1] === 'SOV')
chk('E12 every marked row is labelled marked', LADDER.slice(1).every((l) => l[2].startsWith('marked')))
chk('E13 the cluster खाता है stands contiguous in every rung',
  LADDER.every((l) => l[0].includes('खाता है')))
chk('E14 the echo precedes the aux in every rung',
  LADDER.every((l) => l[0].indexOf('खाता') < l[0].indexOf('है')))

// the honest exception 1: the wh word (in-situ default + fronted focus)
const QW: Array<[string, string]> = [
  ['आप कहाँ जाते हैं', 'in-situ default — the wh sits in its slot'],
  ['कहाँ जाते हैं आप', 'the wh fronts for sharpened focus'],
]
chk('E15 the wh drill holds 2 lines', QW.length === 2)
chk('E16 the default keeps कहाँ in-situ (slot 1)', QW[0]![0].split(' ').indexOf('कहाँ') === 1)
chk('E17 the exception fronts कहाँ (line-initial)', QW[1]![0].startsWith('कहाँ'))
chk('E18 the cluster जाते हैं stays intact in both wh lines',
  QW.every((q) => q[0].includes('जाते हैं')))

// the honest exception 2: focus fronting + the ही clamp
const FOCUS: Array<[string, string]> = [
  ['आम राम खाता है', 'the fronted object is the focus'],
  ['राम ही आम खाता है', 'ही clamps the exclusive focus in place'],
]
chk('E19 the focus drill holds 2 lines', FOCUS.length === 2)
chk('E20 the fronted-focus line opens with the object आम', FOCUS[0]![0].split(' ')[0] === 'आम')
chk('E21 the ही line clamps ही right after the subject राम', FOCUS[1]![0].split(' ')[1] === 'ही')
chk('E22 the cluster खाता है stays intact in both focus lines',
  FOCUS.every((f) => f[0].includes('खाता है')))

// the topic-comment split: 2 parts, topic first
const TC: Array<[string, string]> = [
  ['राम', 'आम खाता है'],
  ['आम,', 'राम खाता है'],
]
chk('E23 the topic-comment drill holds 2 frames', TC.length === 2)
chk('E24 every frame splits into 2 non-empty parts',
  TC.every((t) => t[0].length > 0 && t[1].length > 0))
chk('E25 the topicalised frame fronts the object with the pause', TC[1]![0] === 'आम,')
chk('E26 every comment keeps the cluster intact', TC.every((t) => t[1].includes('खाता है')))

// the register total
chk('E27 the register total = 6 + 2 + 2 + 2 = 12 frames', 6 + 2 + 2 + 2 === 12)

/* ------------------------------------------------------------------ */
/* PIN — the part audited against the hard census                      */
/* ------------------------------------------------------------------ */

const L = lessonHin401
chk('P1 id exact', L.id === 'hin-sov-core-discipline')
chk('P2 number exact', L.number === '4.1')
chk('P3 title exact (curly apostrophe)', L.title === 'The SOV Core\u2019s Discipline')
chk('P4 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['hin-conjunctive-participle']))
chk('P5 sources exact', JSON.stringify(L.sources) === JSON.stringify(['hin-ch04-ground']))
chk('P6 concepts carry 5-8 phrases', (L.concepts.length >= 5 && L.concepts.length <= 8), String(L.concepts.length))
chk('P7 objectives carry 4-6 lines', !!L.objectives && L.objectives.length >= 4 && L.objectives.length <= 6, String(L.objectives?.length))

const words = countLessonWords(L)
chk('P8 word floor >= 6000', words >= 6000, String(words))

const quiz = L.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('P9 quiz present with exactly 5 items', !!quiz && quiz.items.length === 5)
chk('P10 the pinned key [0,1,1,3,4]',
  !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([0, 1, 1, 3, 4]),
  quiz ? JSON.stringify(quiz.items.map((it) => it.answer)) : 'no quiz')
chk('P11 every item: 5 options + explain',
  !!quiz && quiz.items.every((it) => it.options.length === 5 && typeof it.explain === 'string' && it.explain.length > 40))
chk('P12 quiz title exact', !!quiz && quiz.title === 'The SOV Core Check')

const ex = L.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const count = sets.reduce((a, s) => a + s.questions.length, 0)
const levels = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
chk('P13 15 exercises, census 2/3/3/3/2/2',
  count === 15 && JSON.stringify(levels) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }),
  `${count} ${JSON.stringify(levels)}`)
chk('P14 every solution is a steps array of 4-6 strings',
  sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 4 && q.solution.length <= 6)))
chk('P15 every question carries a non-empty answer',
  sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))
chk('P16 exercises title exact', !!ex && ex.title === 'The Order Drill')

let solFigs = 0
let figQs = 0
for (const b of L.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) {
    solFigs += q.figures?.length ?? 0
    if ((q.figures?.length ?? 0) > 0) figQs++
  }
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
chk('P17 solution figures >= 3', solFigs >= 3, String(solFigs))
chk('P18 >= 3 questions carry figures', figQs >= 3, String(figQs))

const bodyFigs = L.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
chk('P19 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
chk('P20 body-figure captions plain (no Figure N prefix)',
  bodyFigs.every((b) => !b.caption.startsWith('Figure ')))
chk('P21 every body figure carries aria-label', bodyFigs.every((b) => b.svg.includes('aria-label="')))
chk('P22 every body figure carries a viewBox', bodyFigs.every((b) => b.svg.includes('viewBox=')))

const craft = (k: string) => L.blocks.filter((b) => b.kind === k).length
chk('P23 craft floors: terms/derivation/formula/example/table >= 1 each',
  craft('terms') >= 1 && craft('derivation') >= 1 && craft('formula') >= 1 && craft('example') >= 1 && craft('table') >= 1,
  `terms ${craft('terms')} deriv ${craft('derivation')} formula ${craft('formula')} example ${craft('example')} table ${craft('table')}`)

const tones = new Set<string>()
for (const b of L.blocks) if (b.kind === 'callout') tones.add(b.tone)
chk('P24 callout tones: definition + exam + warn + insight + historical all five',
  ['definition', 'exam', 'warn', 'insight', 'historical'].every((t) => tones.has(t)), [...tones].join(','))

// hygiene on the part source
const src = readFileSync(new URL('./part-hin401.ts', import.meta.url), 'utf-8')
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
chk('P25 no retired muted hexes', retired.filter((h) => src.includes(h)).length === 0)
chk('P26 no blue/indigo strokes', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/i.test(src))
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
chk('P27 KaTeX escape law: no lone backslash-letter', lone.length === 0 && badU.length === 0, [...lone.slice(0, 4), ...badU.slice(0, 4)].join(' '))
let stripped = src.replace(/formula:\s*`[^`]*`/g, ' ').replace(/latex:\s*`[^`]*`/g, ' ').replace(/formula:\s*'[^']*'/g, ' ').replace(/latex:\s*'[^']*'/g, ' ').replace(/\$[^$\n]*\$/g, ' ')
chk('P28 no visible carets outside math fields', (stripped.match(/\^/g) ?? []).length === 0)
const svgAll = [L.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').map((b) => b.svg)].flat()
let solSvg: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solSvg = solSvg.concat((q.figures ?? []).map((f) => f.svg))
  if (b.kind === 'example') solSvg = solSvg.concat((b.figures ?? []).map((f) => f.svg))
}
const svgTexts = [...(svgAll.concat(solSvg).join('')).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1] ?? '')
chk('P29 rendered SVG text plain: no $ and no raw TeX', svgTexts.filter((t) => /\$|\\tfrac|\\times|\\div|\\text|\\mathrm/.test(t)).length === 0)
chk('P30 the hin4A prefix on every helper', (src.match(/const hin4A/g) ?? []).length >= 8)
chk('P31 no helper prefix from another seat (hin4B/hin4C/hin4D)', !/hin4[B-D]/.test(src))
chk('P32 no raw $ in any prose field', (() => {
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
