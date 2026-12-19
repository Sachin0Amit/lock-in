import { lessonHin402 } from './part-hin402'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

/**
 * v-hin402.ts — the seat-B engine for HINDI 4.2 'The Negation and the
 * Interrogation' (EXAM-GAP LANE run 35, task 5-B).
 *
 * ENGINE section: recomputes every pinned number from primitives declared
 * here (the 3-negator census with the नहीं slot drills, the न...न pair,
 * the मत politeness ladder, the double-negative honesty, the 2 yes-no
 * routes, the 8-member wh family in situ, the है ना tag, the 22-frame
 * total). PIN section: audits the part object against the hard census.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch04-wip/v-hin402.ts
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

// the 3-negator census
const NEG = [
  ['नहीं', 'nahiiN', 'general — slots before the echoed verb (the ch.3 law)'],
  ['न', 'na', 'literary — the emphatic na...na pair'],
  ['मत', 'mat', 'prohibitive — imperatives only'],
]
chk('E1 the negator census = 3', NEG.length === 3)
chk('E2 every negator carries Devanagari + IAST + role', NEG.every((n) => n[0].length > 0 && n[1].length > 0 && n[2].length > 0))
chk('E3 नहीं sits in the census', NEG.some((n) => n[0] === 'नहीं'))
chk('E4 न sits in the census', NEG.some((n) => n[0] === 'न'))
chk('E5 मत sits in the census', NEG.some((n) => n[0] === 'मत'))
chk('E6 the negators\u2019 IAST forms distinct', new Set(NEG.map((n) => n[1])).size === 3)

// the नहीं placement drill (ch.3\u2019s slot law reused)
const NAHIN = ['वह नहीं आएगा', 'मैं नहीं जाता', 'हम नहीं सोएँगे']
chk('E7 the नहीं drill = 3 lines', NAHIN.length === 3)
chk('E8 नहीं lands at index 1 in every line', NAHIN.every((n) => n.split(' ').indexOf('नहीं') === 1))
chk('E9 the echo आएगा survives line 1', NAHIN[0]!.includes('आएगा'))
chk('E10 the echo जाता survives line 2 (aux dropped)', NAHIN[1]!.includes('जाता') && !NAHIN[1]!.includes('हूँ'))
chk('E11 the echo सोएँगे survives line 3', NAHIN[2]!.includes('सोएँगे'))
chk('E12 the ग promise survives the negation (lines 1+3)', NAHIN[0]!.includes('ग') && NAHIN[2]!.includes('ग'))

// the न literary pair
const NA = ['वह न आएगा, न लिखेगा', 'न सूरज न छाँह']
chk('E13 the न drill = 2 lines', NA.length === 2)
chk('E14 every न line carries the pair (न...न)', NA.every((n) => (n.match(/न /g) ?? []).length >= 2))
chk('E15 line 1 denies two verbs (आएगा + लिखेगा)', NA[0]!.includes('आएगा') && NA[0]!.includes('लिखेगा'))
chk('E16 line 2 denies two nouns (सूरज + छाँह)', NA[1]!.includes('सूरज') && NA[1]!.includes('छाँह'))
chk('E17 no न line doubles the negator (parallel denial, not reinforcement)',
  NA.every((n) => !n.includes('नहीं')))

// the मत prohibitive on the 3 politeness rungs
const MAT: Array<[string, string]> = [
  ['मत जा', 'tu — intimate'],
  ['मत जाओ', 'tum — familiar'],
  ['मत जाइए', 'aap — formal'],
]
chk('E18 the मत ladder = 3 rungs', MAT.length === 3)
chk('E19 every rung opens with मत', MAT.every((m) => m[0].startsWith('मत')))
chk('E20 the rungs climb जा → जाओ → जाइए', MAT[0]![0] === 'मत जा' && MAT[1]![0] === 'मत जाओ' && MAT[2]![0] === 'मत जाइए')
chk('E21 the formal rung is the longest (the -iye humility tail)', MAT[2]![0].length > MAT[1]![0].length && MAT[1]![0].length > MAT[0]!.length)
chk('E22 मत never appears inside the नहीं assertions', NAHIN.every((n) => !n.includes('मत')))

// the double-negative honesty
const REFUSAL = 'नहीं नहीं'
chk('E23 the one doubled form = the polite refusal echo नहीं नहीं', REFUSAL.split(' ').length === 2 && REFUSAL.split(' ')[0] === REFUSAL.split(' ')[1])
chk('E24 the refusal echo is not in the negation drills', ![...NAHIN, ...NA].some((n) => n.includes('नहीं नहीं')))

// the interrogation: 2 yes-no routes
const YESNO = ['क्या वह आएगा?', 'वह आएगा?']
chk('E25 the yes-no census = 2 routes', YESNO.length === 2)
chk('E26 route 1 anchors क्या sentence-initially', YESNO[0]!.startsWith('क्या'))
chk('E27 route 2 is intonation only (no क्या, rising contour)', !YESNO[1]!.includes('क्या') && YESNO[1]!.endsWith('?'))
chk('E28 the routes differ only by the operator lid', YESNO[0]!.split(' ').slice(1).join(' ') === YESNO[1]!)

// the wh-family census = 8 members
const WH: Array<[string, string, string]> = [
  ['क्या', 'kyaa', 'what'],
  ['कौन', 'kaun', 'who'],
  ['कहाँ', 'kahaan', 'where'],
  ['कब', 'kab', 'when'],
  ['कैसे', 'kaise', 'how'],
  ['कितना', 'kitnaa', 'how much'],
  ['क्यों', 'kyoN', 'why'],
  ['कौन-सा', 'kaun-saa', 'which'],
]
chk('E29 the wh family = 8 members', WH.length === 8)
chk('E30 every member carries Devanagari + IAST + gloss', WH.every((w) => w[0].length > 0 && w[1].length > 0 && w[2].length > 0))
chk('E31 the 8 IAST forms are distinct', new Set(WH.map((w) => w[1])).size === 8)
chk('E32 क्या asks what and कौन asks who', WH[0]![2] === 'what' && WH[1]![2] === 'who')
chk('E33 कहाँ asks where and कब asks when', WH[2]![2] === 'where' && WH[3]![2] === 'when')
chk('E34 कैसे asks how and कितना asks how much', WH[4]![2] === 'how' && WH[5]![2] === 'how much')
chk('E35 क्यों asks why and कौन-सा asks which', WH[6]![2] === 'why' && WH[7]![2] === 'which')

// the in-situ law (the honest Hindi surprise)
const INSITU = ['वह कब आएगा?', 'आप कहाँ रहते हैं?', 'उसने क्या खाया?']
chk('E36 the in-situ drill = 3 lines', INSITU.length === 3)
chk('E37 no wh word fronts in the in-situ drill', INSITU.every((q) => !WH.some((w) => q.split(' ')[0]!.startsWith(w[0]) || q.split(' ')[0]!.startsWith(w[0].split('-')[0]!))))
chk('E38 कब holds the time slot at index 1', INSITU[0]!.split(' ')[1] === 'कब')
chk('E39 कहाँ sits between subject and verb at index 1', INSITU[1]!.split(' ')[1] === 'कहाँ')
chk('E40 क्या holds the OBJECT slot at index 1', INSITU[2]!.split(' ')[1] === 'क्या')

// the hai-naa clamp
const TAG = 'है ना'
const TAGGED = 'वह आएगा, है ना?'
chk('E41 the tag = है ना, clause-final', TAGGED.endsWith(TAG + '?'))
chk('E42 the clamp rides the negative too', 'वह नहीं आएगा, है ना?'.endsWith(TAG + '?'))

// the census total: 3+2+3 negation + 2+8+3+1 interrogation
const NEG_FRAMES = NAHIN.length + NA.length + MAT.length
const INT_FRAMES = YESNO.length + WH.length + INSITU.length + 1
chk('E43 the negation frames = 3 + 2 + 3 = 8', NEG_FRAMES === 8, String(NEG_FRAMES))
chk('E44 the interrogation frames = 2 + 8 + 3 + 1 = 14', INT_FRAMES === 14, String(INT_FRAMES))
chk('E45 the lesson total = 22 drilled frames', NEG_FRAMES + INT_FRAMES === 22, String(NEG_FRAMES + INT_FRAMES))

/* ------------------------------------------------------------------ */
/* PIN — the part audited against the hard census                      */
/* ------------------------------------------------------------------ */

const L = lessonHin402
chk('P1 id exact', L.id === 'hin-negation-interrogation')
chk('P2 number exact', L.number === '4.2')
chk('P3 title exact', L.title === 'The Negation and the Interrogation')
chk('P4 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['hin-sov-core-discipline']))
chk('P5 sources exact', JSON.stringify(L.sources) === JSON.stringify(['hin-ch04-ground']))
chk('P6 concepts carry 5-8 phrases', (L.concepts.length >= 5 && L.concepts.length <= 8), String(L.concepts.length))
chk('P7 objectives 4-6', !!L.objectives && L.objectives.length >= 4 && L.objectives.length <= 6, String(L.objectives?.length))

const words = countLessonWords(L)
chk('P8 word floor >= 6000', words >= 6000, String(words))

const quiz = L.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('P9 quiz titled and holding exactly 5 items', !!quiz && quiz.title === 'The Negation-Interrogation Check' && quiz.items.length === 5)
chk('P10 the pinned key [0,1,2,2,4]',
  !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([0, 1, 2, 2, 4]),
  quiz ? JSON.stringify(quiz.items.map((it) => it.answer)) : 'no quiz')
chk('P11 every item: 5 options + full explain',
  !!quiz && quiz.items.every((it) => it.options.length === 5 && typeof it.explain === 'string' && it.explain.length > 40))

const ex = L.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const count = sets.reduce((a, s) => a + s.questions.length, 0)
const levels = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
chk('P12 15 exercises titled, census 2/3/3/3/2/2',
  !!ex && ex.title === 'The Negation Drill' && count === 15 && JSON.stringify(levels) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }),
  `${count} ${JSON.stringify(levels)}`)
chk('P13 every solution is a steps array', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)))
chk('P14 every question carries a non-empty answer', sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))

let solFigs = 0
let figQuestions = 0
for (const b of L.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) {
    for (const q of s.questions) {
      solFigs += q.figures?.length ?? 0
      if ((q.figures?.length ?? 0) > 0) figQuestions++
    }
  }
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
chk('P15 solution figures >= 3 across >= 3 questions', solFigs >= 3 && figQuestions >= 3, `figs ${solFigs} questions ${figQuestions}`)

const bodyFigs = L.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
chk('P16 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
chk('P17 body-figure captions plain (no Figure N prefix)', bodyFigs.every((b) => !b.caption.startsWith('Figure ')))
chk('P18 every body figure carries aria-label + viewBox', bodyFigs.every((b) => b.svg.includes('aria-label="') && b.svg.includes('viewBox=')))

const craft = (k: string) => L.blocks.filter((b) => b.kind === k).length
chk('P19 craft floors: terms/derivation/formula/example/table >= 1 each',
  craft('terms') >= 1 && craft('derivation') >= 1 && craft('formula') >= 1 && craft('example') >= 1 && craft('table') >= 1,
  `terms ${craft('terms')} deriv ${craft('derivation')} formula ${craft('formula')} example ${craft('example')} table ${craft('table')}`)
chk('P20 the wh census table seats all 8 members',
  L.blocks.some((b) => b.kind === 'table' && b.rows.length === 8 && b.rows[0]![0] === 'क्या' && b.rows[7]![0] === 'कौन-सा'))
chk('P21 terms >= 8', craft('terms') >= 1 && L.blocks.filter((b): b is Extract<typeof b, { kind: 'terms' }> => b.kind === 'terms').every((t) => t.items.length >= 8))

const tones = new Set<string>()
for (const b of L.blocks) if (b.kind === 'callout') tones.add(b.tone)
chk('P22 callout tones: definition + exam + warn + insight (+ historical welcome)',
  ['definition', 'exam', 'warn', 'insight', 'historical'].every((t) => tones.has(t)), [...tones].join(','))

// hygiene on the part source
const src = readFileSync(new URL('./part-hin402.ts', import.meta.url), 'utf-8')
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
chk('P23 no retired muted hexes', retired.filter((h) => src.includes(h)).length === 0)
chk('P24 no blue/indigo strokes', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/i.test(src))
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
chk('P25 KaTeX escape law: no lone backslash-letter', lone.length === 0 && badU.length === 0, [...lone.slice(0, 4), ...badU.slice(0, 4)].join(' '))
let stripped = src.replace(/formula:\s*`[^`]*`/g, ' ').replace(/latex:\s*`[^`]*`/g, ' ').replace(/formula:\s*'[^']*'/g, ' ').replace(/latex:\s*'[^']*'/g, ' ').replace(/\$[^$\n]*\$/g, ' ')
chk('P26 no visible carets outside math fields', (stripped.match(/\^/g) ?? []).length === 0)
const svgAll = [bodyFigs.map((b) => b.svg)].flat()
let solSvg: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solSvg = solSvg.concat((q.figures ?? []).map((f) => f.svg))
  if (b.kind === 'example') solSvg = solSvg.concat((b.figures ?? []).map((f) => f.svg))
}
const svgTexts = [...(svgAll.concat(solSvg).join('')).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1] ?? '')
chk('P27 rendered SVG text plain: no $ and no raw TeX', svgTexts.filter((t) => /\$|\\tfrac|\\times|\\div|\\text|\\mathrm/.test(t)).length === 0)
chk('P28 the hin4B prefix on every helper', (src.match(/const hin4B/g) ?? []).length >= 8, String((src.match(/const hin4B/g) ?? []).length))
chk('P29 no helper prefix from another seat (hin4A/hin4C/hin4D)', !/hin4A|hin4C|hin4D/.test(src))
chk('P30 no raw $ in any prose field', (() => {
  let s = ''
  for (const b of L.blocks) {
    if (b.kind === 'para' || b.kind === 'heading') s += b.text
    else if (b.kind === 'callout') s += b.title + b.text
    else if (b.kind === 'terms') for (const t of b.items) s += t.term + t.def
    else if (b.kind === 'quiz') for (const it of b.items) s += it.q + it.explain + it.options.join('')
    else if (b.kind === 'exercises') for (const st of b.sets) for (const q of st.questions) s += q.q + (Array.isArray(q.solution) ? q.solution.join(' ') : String(q.solution)) + (q.answer ?? '')
    else if (b.kind === 'table') s += b.head.join('') + b.rows.flat().join('')
    else if (b.kind === 'figure') s += b.caption
    else if (b.kind === 'derivation') s += b.title + b.statement + b.steps.map((x) => x.label + x.explanation).join(' ') + b.result
    else if (b.kind === 'example') s += b.title + b.steps.join(' ') + (b.answer ?? '')
    else if (b.kind === 'formula') s += b.name + (b.note ?? '')
  }
  return (s.match(/\$/g) ?? []).length === 0
})())
chk('P31 the 22-frame total stated in the prose census', (() => {
  let s = ''
  for (const b of L.blocks) if (b.kind === 'para') s += b.text
  return s.includes('22 frames') || s.includes('= 22 frames') || s.includes('22 drilled frames')
})())

console.log(`word count: ${words} | body figures: ${bodyFigs.length} | solution figures: ${solFigs}`)
console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL > 0) process.exit(1)
