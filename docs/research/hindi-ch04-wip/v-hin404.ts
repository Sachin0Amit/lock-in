import { lessonHin404 } from './part-hin404'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

/**
 * v-hin404.ts — the seat-D engine for HINDI 4.4 'The Complex Sentence\u2019s
 * Craft' (EXAM-GAP LANE run 35).
 *
 * ENGINE section: recomputes every pinned number from primitives declared
 * here (the कि complement 2 frames, the embedded question 2 frames with the
 * wh in-situ law, the 3 infinitive routes on the oblique craft, the 4
 * coordinators, the 3-rung ladder, the 2 owned ch.3 engines, the 14-frame
 * total).
 * PIN section: audits the part object against the hard census.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch04-wip/v-hin404.ts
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

// the कि complement clause: the matrix verb opens, कि carries the clause
const KII = [
  'मुझे लगता है कि वह आएगा',
  'मुझे पता है कि बारिश आएगी',
]
chk('E1 the कि complement drill = 2 frames', KII.length === 2)
chk('E2 कि anchors the hinge in every frame', KII.every((k) => k.split(' ').includes('कि')))
chk('E3 कि follows the matrix verb (matrix = 3 tokens, then कि)',
  KII.every((k) => k.split(' ').indexOf('कि') === 3 && k.split(' ')[2] === 'है'))
chk('E4 the matrix verbs are the thinking/knowing pair', KII.every((k) => ['लगता', 'पता'].includes(k.split(' ')[1])))
chk('E5 the dative experiencer मुझे heads every frame', KII.every((k) => k.startsWith('मुझे ')))
chk('E6 the complement clause rides verb-final after कि',
  KII.every((k) => k.split(' कि ')[1].split(' ').length >= 2))
chk('E7 the future promise rides inside the clause', KII.every((k) => { const t = k.split(' '); return t[t.length - 1]!.includes('ग') }))
chk('E8 frame 2 agreement: आएगी echoes the feminine बारिश', (() => { const t = KII[1]!.split(' '); return t[t.length - 1] === 'आएगी' })())

// the embedded question: the wh stays in-situ INSIDE the कि clause
const WH = ['क्या', 'कौन', 'कहाँ', 'कब', 'कैसे', 'कितना', 'क्यों', 'कौन-सा']
const EMB: Array<[string, string]> = [
  ['मुझे नहीं पता कि वह कब आएगा', 'कब'],
  ['उसने पूछा कि मैं कहाँ रहता हूँ', 'कहाँ'],
]
chk('E9 the embedded-question drill = 2 frames', EMB.length === 2)
chk('E10 the wh family (4.2) = 8 members', WH.length === 8)
chk('E11 the wh members distinct', new Set(WH).size === 8)
chk('E12 every embedded wh belongs to the 8-family', EMB.every((e) => WH.includes(e[1])))
chk('E13 the wh sits INSIDE the कि clause (in-situ)',
  EMB.every((e) => e[0]!.split(' ').indexOf('कि') < e[0]!.split(' ').indexOf(e[1]) && e[0]!.split(' ').indexOf(e[1]) < e[0]!.split(' ').length - 1))
chk('E14 the wh holds the slot between subject and verb',
  EMB.every((e) => e[0]!.split(' कि ')[1]!.split(' ')[1] === e[1]))
chk('E15 the negated matrix keeps ch.3\u2019s slot: नहीं before पता', EMB[0]![0]!.split(' ').indexOf('नहीं') === 1)
chk('E16 the saying matrix wears the ergative: उसने = उस + ने', EMB[1]![0]!.startsWith('उसने पूछा'))

// the infinitive\u2019s 3 routes on the oblique craft
const oblique = (inf: string): string => inf.slice(0, -1) + 'े'
const ROUTES: Array<[string, string]> = [
  [oblique('खाना') + ' के लिए', 'purpose'],
  [oblique('पढ़ना') + ' जाना', 'motion'],
  ['खेलना अच्छा है', 'subject'],
]
chk('E17 the oblique craft: खाना -> खाने', oblique('खाना') === 'खाने')
chk('E18 the oblique craft: पढ़ना -> पढ़ने', oblique('पढ़ना') === 'पढ़ने')
chk('E19 the purpose route = oblique infinitive + के लिए', ROUTES[0]![0] === 'खाने के लिए' && ROUTES[0]![1] === 'purpose')
chk('E20 the motion route = oblique infinitive + जाना', ROUTES[1]![0] === 'पढ़ने जाना' && ROUTES[1]![1] === 'motion')
chk('E21 the subject route keeps the bare ना (direct case, no oblique)',
  ROUTES[2]![0] === 'खेलना अच्छा है' && 'खेलना'.endsWith('ना') && 'खेलना' !== oblique('खेलना'))
chk('E22 the route census = 3 (purpose / motion / subject)', ROUTES.length === 3)
chk('E23 exactly 2 routes wear the oblique ने, 1 stays bare',
  ROUTES.filter((r) => r[0]!.includes('ने ')).length === 2 && ROUTES[2]![0].includes('ना '))

// the 4 coordinators
const COORD: Array<[string, string, string]> = [
  ['और', 'aur', 'and'],
  ['लेकिन', 'lekin', 'but'],
  ['या', 'yā', 'or'],
  ['इसलिए', 'isliye', 'therefore'],
]
chk('E24 the coordinator census = 4', COORD.length === 4)
chk('E25 the coordinators distinct', new Set(COORD.map((c) => c[0])).size === 4)
chk('E26 the jobs = and / but / or / therefore',
  JSON.stringify(COORD.map((c) => c[2])) === JSON.stringify(['and', 'but', 'or', 'therefore']))
chk('E27 इसलिए composes as इस + लिए (for this reason)', 'इस' + 'लिए' === 'इसलिए')
chk('E28 the because-word composes from the wh क्यों + the hinge कि', 'क्यों' + 'कि' === 'क्योंकि')

// the 3-rung ladder
const LADDER: Array<[string, string]> = [
  ['वह पढ़ता है', 'simple'],
  ['वह पढ़ता है और लिखता है', 'coordinated'],
  ['वह पढ़ता है कि दुनिया बदलती है', 'subordinated'],
]
chk('E29 the ladder = 3 rungs (simple / coordinated / subordinated)',
  LADDER.length === 3 && JSON.stringify(LADDER.map((l) => l[1])) === JSON.stringify(['simple', 'coordinated', 'subordinated']))
chk('E30 every rung keeps the same simple core वह पढ़ता है', LADDER.every((l) => l[0].startsWith('वह पढ़ता है')))
chk('E31 rung 1 = 1 clause, no joint', LADDER[0]![0].split(' ').length === 3)
chk('E32 rung 2 joins equals with और (2 verb clusters: पढ़ता + लिखता)',
  LADDER[1]![0].includes('और') && LADDER[1]![0].includes('पढ़ता') && LADDER[1]![0].includes('लिखता'))
chk('E33 rung 3 rides the कि clause (दुनिया बदलती है)', LADDER[2]![0].includes('कि दुनिया बदलती है'))

// the owned engines (ch.3 cross-referenced, not re-taught)
const OWNED = ['hin-participles-compounds', 'hin-conjunctive-participle']
chk('E34 the owned engines = 2 (the participles 3.3 + the conjunctive participle 3.4)', OWNED.length === 2)
chk('E35 the owned ids are ch.3 lesson ids', OWNED.every((o) => o.startsWith('hin-')))
chk('E36 the conjunctive mint: root + कर (खाकर, पढ़कर)', 'खा' + 'कर' === 'खाकर' && 'पढ़' + 'कर' === 'पढ़कर')
chk('E37 the while-fold: गा + ता + हुआ (the imperfective participle)', 'गा' + 'ता' === 'गाता' && ('गाता' + ' हुआ') === 'गाता हुआ')

// the craft census total
chk('E38 the craft census = 2 + 2 + 3 + 4 + 3', 2 + 2 + 3 + 4 + 3 === 14)
chk('E39 the drilled frames total 14',
  KII.length + EMB.length + ROUTES.length + COORD.length + LADDER.length === 14,
  String(KII.length + EMB.length + ROUTES.length + COORD.length + LADDER.length))
chk('E40 the craft runs 5 engines',
  new Set(['kii', 'embedded', 'routes', 'coordinators', 'ladder']).size === 5)

/* ------------------------------------------------------------------ */
/* PIN — the part audited against the hard census                      */
/* ------------------------------------------------------------------ */

const L = lessonHin404
chk('P1 id exact', L.id === 'hin-complex-sentence-craft')
chk('P2 number exact', L.number === '4.4')
chk('P3 title exact (curly apostrophe seated)', L.title === 'The Complex Sentence\u2019s Craft' && L.title.includes('\u2019'))
chk('P4 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['hin-relative-correlative-engine']))
chk('P5 sources exact', JSON.stringify(L.sources) === JSON.stringify(['hin-ch04-ground']))
chk('P6 concepts carry 5-8 phrases', (L.concepts.length >= 5 && L.concepts.length <= 8), String(L.concepts.length))
chk('P7 objectives carry 4-6 items', (L.objectives?.length ?? 0) >= 4 && (L.objectives?.length ?? 0) <= 6, String(L.objectives?.length ?? 0))

const words = countLessonWords(L)
chk('P8 word floor >= 6000', words >= 6000, String(words))

const quiz = L.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('P9 quiz present, titled The Craft Check, exactly 5 items',
  !!quiz && quiz.title === 'The Craft Check' && quiz.items.length === 5)
chk('P10 the pinned key [3,0,1,3,4]',
  !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([3, 0, 1, 3, 4]),
  quiz ? JSON.stringify(quiz.items.map((it) => it.answer)) : 'no quiz')
chk('P11 every item: 5 options + full explain',
  !!quiz && quiz.items.every((it) => it.options.length === 5 && typeof it.explain === 'string' && it.explain.length > 40))
chk('P12 the key is a near-permutation (exactly one repeated digit)',
  !!quiz && new Set(quiz.items.map((it) => it.answer)).size === 4)

const ex = L.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const count = sets.reduce((a, s) => a + s.questions.length, 0)
const levels = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
chk('P13 exercises titled The Building Drill, 15 questions, census 2/3/3/3/2/2',
  ex?.title === 'The Building Drill' && count === 15 && JSON.stringify(levels) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }),
  `${count} ${JSON.stringify(levels)}`)
chk('P14 every solution is a steps array (>= 3 moves)',
  sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)))
chk('P15 every question carries a non-empty answer',
  sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))

let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
chk('P16 solution figures >= 3', solFigs >= 3, String(solFigs))

const bodyFigs = L.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
chk('P17 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
chk('P18 body-figure captions plain (no Figure N prefix)',
  bodyFigs.every((b) => !b.caption.startsWith('Figure ')))
chk('P19 every body figure carries aria-label', bodyFigs.every((b) => b.svg.includes('aria-label="')))
chk('P20 every body figure carries a viewBox', bodyFigs.every((b) => b.svg.includes('viewBox=')))

const craft = (k: string) => L.blocks.filter((b) => b.kind === k).length
chk('P21 craft floors: terms/derivation/formula/example/table >= 1 each',
  craft('terms') >= 1 && craft('derivation') >= 1 && craft('formula') >= 1 && craft('example') >= 1 && craft('table') >= 1,
  `terms ${craft('terms')} deriv ${craft('derivation')} formula ${craft('formula')} example ${craft('example')} table ${craft('table')}`)

const tones = new Set<string>()
for (const b of L.blocks) if (b.kind === 'callout') tones.add(b.tone)
chk('P22 callout tones: definition + exam + warn + insight all four',
  ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
chk('P23 the historical welcome present', tones.has('historical'))

// hygiene on the part source
const src = readFileSync(new URL('./part-hin404.ts', import.meta.url), 'utf-8')
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
chk('P24 no retired muted hexes', retired.filter((h) => src.includes(h)).length === 0)
chk('P25 no blue/indigo strokes', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/i.test(src))
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
chk('P26 KaTeX escape law: no lone backslash-letter', lone.length === 0 && badU.length === 0, [...lone.slice(0, 4), ...badU.slice(0, 4)].join(' '))
let stripped = src.replace(/formula:\s*`[^`]*`/g, ' ').replace(/latex:\s*`[^`]*`/g, ' ').replace(/formula:\s*'[^']*'/g, ' ').replace(/latex:\s*'[^']*'/g, ' ').replace(/\$[^$\n]*\$/g, ' ')
chk('P27 no visible carets outside math fields', (stripped.match(/\^/g) ?? []).length === 0)
const svgAll = [L.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').map((b) => b.svg)].flat()
let solSvg: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solSvg = solSvg.concat((q.figures ?? []).map((f) => f.svg))
  if (b.kind === 'example') solSvg = solSvg.concat((b.figures ?? []).map((f) => f.svg))
}
const svgTexts = [...(svgAll.concat(solSvg).join('')).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1] ?? '')
chk('P28 rendered SVG text plain: no $ and no raw TeX', svgTexts.filter((t) => /\$|\\tfrac|\\times|\\div|\\text|\\mathrm/.test(t)).length === 0)
chk('P29 the hin4D prefix on every helper', (src.match(/const hin4D/g) ?? []).length >= 8)
chk('P30 no helper prefix from another seat', !/hin4[A-C]/.test(src))
chk('P31 no raw $ in any prose field', (() => {
  let s = ''
  for (const b of L.blocks) {
    if (b.kind === 'para' || b.kind === 'heading') s += b.text
    else if (b.kind === 'callout') s += b.title + b.text
    else if (b.kind === 'terms') for (const t of b.items) s += t.term + t.def
    else if (b.kind === 'quiz') for (const it of b.items) s += it.q + it.explain + it.options.join('')
    else if (b.kind === 'exercises') for (const st of b.sets) for (const q of st.questions) s += q.q + (Array.isArray(q.solution) ? q.solution.join(' ') : String(q.solution)) + (q.answer ?? '')
    else if (b.kind === 'table') s += b.head.join('') + b.rows.flat().join('')
    else if (b.kind === 'derivation') s += b.title + b.statement + b.result + b.steps.map((x) => x.label + x.explanation).join('')
  }
  return (s.match(/\$/g) ?? []).length === 0
})())
chk('P32 the pinned frames ride verbatim in the part prose',
  (() => {
    let s = ''
    for (const b of L.blocks) {
      if (b.kind === 'para') s += b.text
      else if (b.kind === 'table') s += b.rows.flat().join('')
      else if (b.kind === 'example') s += b.steps.join(' ') + (b.answer ?? '')
      else if (b.kind === 'exercises') for (const st of b.sets) for (const q of st.questions) s += (Array.isArray(q.solution) ? q.solution.join(' ') : '') + (q.answer ?? '')
    }
    return [...KII, ...EMB.map((e) => e[0]!), 'खाने के लिए', 'पढ़ने जाना', 'खेलना अच्छा है', ...LADDER.map((l) => l[0]!), 'और', 'लेकिन', 'या', 'इसलिए'].every((f) => s.includes(f))
  })())

console.log(`word count: ${words} | body figures: ${bodyFigs.length} | solution figures: ${solFigs}`)
console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL > 0) process.exit(1)
