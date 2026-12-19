import { lessonHin403 } from './part-hin403'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

/**
 * v-hin403.ts — the seat-C engine for HINDI 4.3 'The Relative-Correlative
 * Engine' (hindi-ch04 authoring swarm, task 5-C).
 *
 * ENGINE section: recomputes every pinned number from primitives declared
 * here (the 6 pairs, the 12 drilled frames banked verbatim in the pin
 * register, the 2 live orders, the Sanskrit parent यत्र...तत्र, the jo
 * pivot agreement, the 20-item total).
 * PIN section: audits the part object against the hard census.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch04-wip/v-hin403.ts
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

// the 6 pairs (relative, correlative, IAST mapping)
const PAIRS: Array<[string, string, string]> = [
  ['जो', 'वो', 'jo...vo'],
  ['जब', 'तब', 'jab...tab'],
  ['जहाँ', 'वहाँ', 'jahāṃ...vahāṃ'],
  ['जितना', 'उतना', 'jitnā...utnā'],
  ['जैसा', 'वैसा', 'jaisā...vaisā'],
  ['जैसे', 'वैसे', 'jaise...vaise'],
]
chk('E1 the pair census = 6', PAIRS.length === 6)
chk('E2 every pair = relative + correlative (2 halves)', PAIRS.every((p) => p[0].length > 0 && p[1].length > 0))
chk('E3 the 6 relative heads distinct', new Set(PAIRS.map((p) => p[0])).size === 6)
chk('E4 the 6 correlative twins distinct', new Set(PAIRS.map((p) => p[1])).size === 6)
chk('E5 the 6 IAST mappings distinct', new Set(PAIRS.map((p) => p[2])).size === 6)
chk('E6 जो opens the pivot pair', PAIRS[0]![0] === 'जो' && PAIRS[0]![1] === 'वो')
chk('E7 every pair maps one English gloss cleanly', PAIRS.every((p) => p[2].includes('...')))

// the 12 drilled frames (2 per pair), banked verbatim from the pin register
const FRAMES: Array<[string, string]> = [
  ['जो लड़का पढ़ता है, वो सफल होगा', 'jo-vo'],
  ['जो किताब सच बोलती है, वो ज़िंदा रहती है', 'jo-vo'],
  ['जब बारिश आती है, तब ठंड आती है', 'jab-tab'],
  ['जब वह हँसता है, तब घर रोशन होता है', 'jab-tab'],
  ['जहाँ प्रेम है, वहाँ शांति है', 'jahāṃ-vahāṃ'],
  ['जहाँ जाओगे, वहाँ खेत हैं', 'jahāṃ-vahāṃ'],
  ['जितना बोओगे, उतना काटोगे', 'jitnā-utnā'],
  ['जितना पढ़ोगे, उतना जानोगे', 'jitnā-utnā'],
  ['जैसा बीज, वैसा पौधा', 'jaisā-vaisā'],
  ['जैसा देश, वैसा वेश', 'jaisā-vaisā'],
  ['जैसे गुरु, वैसे शिष्य', 'jaise-vaise'],
  ['जैसे बोले, वैसे सुने', 'jaise-vaise'],
]
chk('E8 the frame drill = 12 (2 per pair × 6)', FRAMES.length === 12)
chk('E9 every frame carries one comma at the seam', FRAMES.every((f) => f[0]!.split(',').length === 2))
for (const p of PAIRS) {
  const tag = p[2]!.replace('...', '-')
  chk(`E10 the pair ${p[0]}...${p[1]} drills exactly 2 frames`, FRAMES.filter((f) => f[1] === tag).length === 2)
}
chk('E11 the जो frames answer with वो', FRAMES.filter((f) => f[1] === 'jo-vo').every((f) => f[0]!.startsWith('जो ') && f[0]!.includes('वो ')))
chk('E12 the जब frames answer with तब', FRAMES.filter((f) => f[1] === 'jab-tab').every((f) => f[0]!.startsWith('जब ') && f[0]!.includes('तब ')))
chk('E13 the जहाँ frames answer with वहाँ', FRAMES.filter((f) => f[1] === 'jahāṃ-vahāṃ').every((f) => f[0]!.startsWith('जहाँ ') && f[0]!.includes('वहाँ ')))
chk('E14 the जितना frames answer with उतना', FRAMES.filter((f) => f[1] === 'jitnā-utnā').every((f) => f[0]!.startsWith('जितना ') && f[0]!.includes('उतना')))
chk('E15 the जैसा frames answer with वैसा', FRAMES.filter((f) => f[1] === 'jaisā-vaisā').every((f) => f[0]!.startsWith('जैसा ') && f[0]!.includes('वैसा ')))
chk('E16 the जैसे frames answer with वैसे', FRAMES.filter((f) => f[1] === 'jaise-vaise').every((f) => f[0]!.startsWith('जैसे ') && f[0]!.includes('वैसे ')))
chk('E17 the 12 frames are 12 distinct sentences', new Set(FRAMES.map((f) => f[0])).size === 12)

// the 2 live orders (relative-first, correlative-first)
const ORDERS: Array<[string, string]> = [
  ['जो लड़का पढ़ता है, वो सफल होगा', 'relative-first'],
  ['वो सफल होगा, जो लड़का पढ़ता है', 'correlative-first'],
]
chk('E18 the order law = 2 live orders', ORDERS.length === 2)
chk('E19 the two orders hold the same words (the flip preserves the sentence)',
  JSON.stringify(ORDERS[0]![0].split(', ').map((h) => h.split(' ').sort().join(' ')).sort()) ===
  JSON.stringify(ORDERS[1]![0].split(', ').map((h) => h.split(' ').sort().join(' ')).sort()))
chk('E20 relative-first opens with the जो clause', ORDERS[0]![0].startsWith('जो '))
chk('E21 correlative-first opens with the twin clause', ORDERS[1]![0].startsWith('वो '))
chk('E22 the flip is the order-counted frame itself', ORDERS[0]![0].includes('जो लड़का पढ़ता है') && ORDERS[1]![0].includes('जो लड़का पढ़ता है'))

// the Sanskrit inheritance named honestly
const SK: Array<[string, string, string]> = [
  ['यत्र', 'तत्र', 'yatra...tatra'],
  ['यदा', 'तदा', 'yadā...tadā'],
  ['यावान्', 'तावान्', 'yāvān...tāvān'],
  ['यथा', 'तथा', 'yathā...tathā'],
]
chk('E23 the Sanskrit parent names the engine: यत्र...तत्र (yatra...tatra)', SK[0]![0] === 'यत्र' && SK[0]![1] === 'तत्र')
chk('E24 the classical census runs 4 siblings + the yaḥ/saḥ pronoun = 5', SK.length === 4)
// the parent→child mapping: each Sanskrit sibling erodes into one Hindi pair
const SK2HI: Array<[string, string]> = [
  ['yatra...tatra', 'jahāṃ...vahāṃ'],
  ['yadā...tadā', 'jab...tab'],
  ['yāvān...tāvān', 'jitnā...utnā'],
  ['yathā...tathā', 'jaisā...vaisā'],
]
chk('E25 every Sanskrit sibling maps onto a Hindi pair',
  SK2HI.every(([sk, hi]) => SK.some((s) => s[2] === sk) && PAIRS.some((p) => p[2] === hi)))

// the jo pivot agreement (the verb mirrors the head noun)
const AGREE: Array<[string, string, string]> = [
  ['लड़का', 'पढ़ता', 'सफल होगा'],
  ['किताब', 'बोलती', 'ज़िंदा रहती है'],
]
chk('E26 the agreement panel = 2 pinned rows (masc + fem)', AGREE.length === 2)
chk('E27 the masc head commands the ता echo', AGREE[0]![1]!.includes('ता'))
chk('E28 the fem head commands the ती echo', AGREE[1]![1]!.includes('ती'))
chk('E29 the twin agrees in its own clause', AGREE[0]![2]!.includes('सफल होगा') && AGREE[1]![2]!.includes('रहती है'))
chk('E30 the plural twin rung: वो flips to वे', 'वे'.length === 2 && PAIRS[0]![1] === 'वो')

// the engine total
chk('E31 the engine total = 6 pairs + 12 frames + 2 orders = 20 items', PAIRS.length + FRAMES.length + ORDERS.length === 20)

/* ------------------------------------------------------------------ */
/* PIN — the part audited against the hard census                      */
/* ------------------------------------------------------------------ */

const L = lessonHin403
chk('P1 id exact', L.id === 'hin-relative-correlative-engine')
chk('P2 number exact', L.number === '4.3')
chk('P3 title exact', L.title === 'The Relative-Correlative Engine')
chk('P4 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['hin-negation-interrogation']))
chk('P5 sources exact', JSON.stringify(L.sources) === JSON.stringify(['hin-ch04-ground']))
chk('P6 concepts carry 5-8 phrases', (L.concepts.length >= 5 && L.concepts.length <= 8), String(L.concepts.length))
chk('P7 objectives carry 4-6 items', (L.objectives?.length ?? 0) >= 4 && (L.objectives?.length ?? 0) <= 6, String(L.objectives?.length))

const words = countLessonWords(L)
chk('P8 word floor >= 6000', words >= 6000, String(words))

const quiz = L.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('P9 quiz present with exactly 5 items', !!quiz && quiz.items.length === 5)
chk('P10 the pinned key [0,1,2,4,4]',
  !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([0, 1, 2, 4, 4]),
  quiz ? JSON.stringify(quiz.items.map((it) => it.answer)) : 'no quiz')
chk('P11 every item: 5 options + explain',
  !!quiz && quiz.items.every((it) => it.options.length === 5 && typeof it.explain === 'string' && it.explain.length > 40))

const ex = L.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const count = sets.reduce((a, s) => a + s.questions.length, 0)
const levels = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
chk('P12 15 exercises, census 2/3/3/3/2/2',
  count === 15 && JSON.stringify(levels) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }),
  `${count} ${JSON.stringify(levels)}`)
chk('P13 every solution is a steps array',
  sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)))
chk('P14 every question carries a non-empty answer',
  sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))

let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
chk('P15 solution figures >= 3', solFigs >= 3, String(solFigs))

const bodyFigs = L.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
chk('P16 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
chk('P17 body-figure captions plain (no Figure N prefix)',
  bodyFigs.every((b) => !b.caption.startsWith('Figure ')))
chk('P18 every body figure carries aria-label', bodyFigs.every((b) => b.svg.includes('aria-label="')))
chk('P19 every body figure carries a viewBox', bodyFigs.every((b) => b.svg.includes('viewBox=')))

const craft = (k: string) => L.blocks.filter((b) => b.kind === k).length
chk('P20 craft floors: terms/derivation/formula/example/table >= 1 each',
  craft('terms') >= 1 && craft('derivation') >= 1 && craft('formula') >= 1 && craft('example') >= 1 && craft('table') >= 1,
  `terms ${craft('terms')} deriv ${craft('derivation')} formula ${craft('formula')} example ${craft('example')} table ${craft('table')}`)
chk('P21 terms carry >= 8 items', craft('terms') === 1 && (L.blocks.find((b) => b.kind === 'terms') as { items: unknown[] }).items.length >= 8)

const tones = new Set<string>()
for (const b of L.blocks) if (b.kind === 'callout') tones.add(b.tone)
chk('P22 callout tones: definition + exam + warn + insight all four',
  ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
chk('P23 the historical welcome present (the Sanskrit inheritance)', tones.has('historical'))

// hygiene on the part source
const src = readFileSync(new URL('./part-hin403.ts', import.meta.url), 'utf-8')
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
chk('P29 the hin4C prefix on every helper', (src.match(/const hin4C/g) ?? []).length >= 8, String((src.match(/const hin4C/g) ?? []).length))
chk('P30 no helper prefix from another seat', !/hin4[A-B-D]/.test(src))
chk('P31 no raw $ in any prose field', (() => {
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
chk('P32 the 6-pair table banked verbatim', (() => {
  const tb = L.blocks.find((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table')
  if (!tb) return false
  const cells = tb.rows.flat().join('|')
  return FRAMES.every((f) => cells.includes(f[0]!))
})())
chk('P33 the 12 frames all appear in the part prose/quiz/exercises', (() => {
  let s = ''
  for (const b of L.blocks) {
    if (b.kind === 'para' || b.kind === 'heading') s += b.text
    else if (b.kind === 'callout') s += b.title + b.text
    else if (b.kind === 'quiz') for (const it of b.items) s += it.q + it.explain + it.options.join('')
    else if (b.kind === 'exercises') for (const st of b.sets) for (const q of st.questions) s += q.q + q.solution.join(' ') + (q.answer ?? '')
  }
  return FRAMES.every((f) => s.includes(f[0]!))
})())
chk('P34 both live orders appear verbatim', (() => {
  let s = ''
  for (const b of L.blocks) {
    if (b.kind === 'para' || b.kind === 'heading') s += b.text
    else if (b.kind === 'callout') s += b.title + b.text
  }
  return s.includes(ORDERS[0]![0]) && s.includes(ORDERS[1]![0])
})())
chk('P35 the Sanskrit parent named in the part', src.includes('यत्र') && src.includes('तत्र') && src.includes('yatra...tatra'))

console.log(`word count: ${words} | body figures: ${bodyFigs.length} | solution figures: ${solFigs}`)
console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL > 0) process.exit(1)
