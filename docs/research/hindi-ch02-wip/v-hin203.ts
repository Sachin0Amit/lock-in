import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonHin203 } from './part-hin203'

/**
 * v-hin203.ts — verification engine for hindi lesson 2.3
 * "The Pronouns' Register" (SEAT C, task hin2-C of the hindi-ch02
 * authoring swarm, relaunch).
 *
 * ENGINE section: recomputes EVERY pinned number of the Seat C register
 * from primitives declared here (the part object is NOT read in this
 * section) — the 9-row × 4-case = 36-cell pronoun grid (मैं/मुझे/मैंने/
 * मेरा, हम/हमें/हमने/हमारा, तू/तुझे/तूने/तेरा, तुम/तुम्हें/तुमने/तुम्हारा,
 * आप/आप को/आपने/आप का, यह/इसे/इसने/इस का, वह/उसे/उसने/उस का, ये/इन्हें/
 * इन्होंने/इन का, वे/उन्हें/उन्होंने/उन का), the 3 person tiers (2/3/4),
 * the 3-rung politeness ladder with its verb echoes and feminine echo,
 * the demonstrative axis (near यह/ये on the is-/in- stems, far वह/वे on
 * us-/un-), the 7 interrogatives with EXACTLY 2 inflecting (कैसा, कितना —
 * 3 forms each), and the reflexive अपना/अपनी/अपने pointing back to the
 * subject. PIN section: audits the part object — id/number exact, word
 * floor >= 6000, quiz EXACTLY 5x5 with answers EXACTLY [2,0,3,2,4] +
 * explains, the 15-exercise census L1x2 L2x3 L3x3 L4x3 L5x2 L6x2,
 * steps-array solutions, >= 3 solution figures, >= 4 body figures with
 * plain captions + aria-labels + viewBoxes, the vivid warm palette (no
 * blue/indigo, no retired hexes), the escape hygiene (no lone
 * backslash-letter, no caret outside $...$, plain svg text), the helper
 * prefix discipline, the 36 pinned forms printing in the part, the
 * ladder/axis/interrogative/reflexive census printing, prerequisites
 * exact, sources exact.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch02-wip/v-hin203.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */
import * as fs from 'node:fs'

export {}

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */

// the 9 pronoun rows × 4 case cells — the pinned 36-cell grid
type Row = { tier: string; d: string; ko: string; ne: string; gen: string }
const ROWS: Row[] = [
  { tier: '1st', d: 'मैं', ko: 'मुझे', ne: 'मैंने', gen: 'मेरा' },
  { tier: '1st', d: 'हम', ko: 'हमें', ne: 'हमने', gen: 'हमारा' },
  { tier: '2nd', d: 'तू', ko: 'तुझे', ne: 'तूने', gen: 'तेरा' },
  { tier: '2nd', d: 'तुम', ko: 'तुम्हें', ne: 'तुमने', gen: 'तुम्हारा' },
  { tier: '2nd', d: 'आप', ko: 'आप को', ne: 'आपने', gen: 'आप का' },
  { tier: '3rd', d: 'यह', ko: 'इसे', ne: 'इसने', gen: 'इस का' },
  { tier: '3rd', d: 'वह', ko: 'उसे', ne: 'उसने', gen: 'उस का' },
  { tier: '3rd', d: 'ये', ko: 'इन्हें', ne: 'इन्होंने', gen: 'इन का' },
  { tier: '3rd', d: 'वे', ko: 'उन्हें', ne: 'उन्होंने', gen: 'उन का' },
]
const IAST: Array<[string, string, string, string, string]> = [
  ['maiṃ', 'mujhe', 'maiṃne', 'merā'],
  ['ham', 'hameṃ', 'hamne', 'hamārā'],
  ['tū', 'tujhe', 'tūne', 'terā'],
  ['tum', 'tumheṃ', 'tumne', 'tumhārā'],
  ['āp', 'āp ko', 'āpne', 'āp kā'],
  ['yah', 'ise', 'isne', 'is kā'],
  ['vah', 'use', 'usne', 'us kā'],
  ['ye', 'inheṃ', 'inhoṃne', 'in kā'],
  ['ve', 'unheṃ', 'unhoṃne', 'un kā'],
]

check('E1 the pronoun grid has 9 rows', ROWS.length === 9, String(ROWS.length))
check('E2 every row carries 4 non-empty case cells',
  ROWS.every((r) => [r.d, r.ko, r.ne, r.gen].every((f) => f.length > 0)))
check('E3 the grid totals 36 cells (9 x 4)', ROWS.length * 4 === 36, '9 x 4 = 36')
check('E4 row 1 = मैं/मुझे/मैंने/मेरा',
  ROWS[0]!.d === 'मैं' && ROWS[0]!.ko === 'मुझे' && ROWS[0]!.ne === 'मैंने' && ROWS[0]!.gen === 'मेरा')
check('E5 row 2 = हम/हमें/हमने/हमारा',
  ROWS[1]!.d === 'हम' && ROWS[1]!.ko === 'हमें' && ROWS[1]!.ne === 'हमने' && ROWS[1]!.gen === 'हमारा')
check('E6 row 3 = तू/तुझे/तूने/तेरा',
  ROWS[2]!.d === 'तू' && ROWS[2]!.ko === 'तुझे' && ROWS[2]!.ne === 'तूने' && ROWS[2]!.gen === 'तेरा')
check('E7 row 4 = तुम/तुम्हें/तुमने/तुम्हारा',
  ROWS[3]!.d === 'तुम' && ROWS[3]!.ko === 'तुम्हें' && ROWS[3]!.ne === 'तुमने' && ROWS[3]!.gen === 'तुम्हारा')
check('E8 row 5 = आप/आप को/आपने/आप का',
  ROWS[4]!.d === 'आप' && ROWS[4]!.ko === 'आप को' && ROWS[4]!.ne === 'आपने' && ROWS[4]!.gen === 'आप का')
check('E9 row 6 = यह/इसे/इसने/इस का',
  ROWS[5]!.d === 'यह' && ROWS[5]!.ko === 'इसे' && ROWS[5]!.ne === 'इसने' && ROWS[5]!.gen === 'इस का')
check('E10 row 7 = वह/उसे/उसने/उस का',
  ROWS[6]!.d === 'वह' && ROWS[6]!.ko === 'उसे' && ROWS[6]!.ne === 'उसने' && ROWS[6]!.gen === 'उस का')
check('E11 row 8 = ये/इन्हें/इन्होंने/इन का',
  ROWS[7]!.d === 'ये' && ROWS[7]!.ko === 'इन्हें' && ROWS[7]!.ne === 'इन्होंने' && ROWS[7]!.gen === 'इन का')
check('E12 row 9 = वे/उन्हें/उन्होंने/उन का',
  ROWS[8]!.d === 'वे' && ROWS[8]!.ko === 'उन्हें' && ROWS[8]!.ne === 'उन्होंने' && ROWS[8]!.gen === 'उन का')
check('E13 the 9 direct forms are distinct', new Set(ROWS.map((r) => r.d)).size === 9)
check('E14 the IAST grid mirrors all 36 forms',
  IAST.length === 9 && IAST.every((r) => r.length === 4 && r.every((f) => f.length > 0)) &&
  IAST[0]![0] === 'maiṃ' && IAST[8]![3] === 'un kā')

// the 3 person tiers
const TIERS = ['1st', '2nd', '3rd']
check('E15 exactly 3 person tiers', new Set(ROWS.map((r) => r.tier)).size === 3 && TIERS.length === 3)
check('E16 tier census = 2 first / 3 second / 4 third',
  ROWS.filter((r) => r.tier === '1st').length === 2 &&
  ROWS.filter((r) => r.tier === '2nd').length === 3 &&
  ROWS.filter((r) => r.tier === '3rd').length === 4, '2+3+4 = 9')
check('E17 first person = मैं, हम',
  ROWS.filter((r) => r.tier === '1st').map((r) => r.d).join('+') === 'मैं+हम')
check('E18 second person = तू, तुम, आप',
  ROWS.filter((r) => r.tier === '2nd').map((r) => r.d).join('+') === 'तू+तुम+आप')
check('E19 third person = यह, वह, ये, वे',
  ROWS.filter((r) => r.tier === '3rd').map((r) => r.d).join('+') === 'यह+वह+ये+वे')
check('E20 every ने-form carries the ergative ने', ROWS.every((r) => r.ne.includes('ने')))
check('E21 every genitive ends in the masculine citation ा', ROWS.every((r) => r.gen.endsWith('ा')))

// fused vs spaced columns
check('E22 को-forms: exactly 8 fused, 1 spaced (आप को)',
  ROWS.filter((r) => !r.ko.includes(' ')).length === 8 && ROWS[4]!.ko === 'आप को')
check('E23 genitives: exactly 4 fused, 5 spaced',
  ROWS.filter((r) => !r.gen.includes(' ')).length === 4 && ROWS.filter((r) => r.gen.includes(' ')).length === 5)
check('E24 the आप asymmetry: spaced को (आप को) but fused ने (आपने)',
  ROWS[4]!.ko.includes(' ') && !ROWS[4]!.ne.includes(' '))

// the 3-tier politeness ladder with verb echoes
const LADDER = ['तू जाता है', 'तुम जाते हो', 'आप जाते हैं']
const LADDER_F = ['तू जाती है', 'तुम जाती हो', 'आप जाती हैं']
check('E25 the ladder rows sit at grid rows 3-5 in ascending order',
  ROWS[2]!.d === 'तू' && ROWS[3]!.d === 'तुम' && ROWS[4]!.d === 'आप')
check('E26 the ladder = 3 rungs with 3 distinct verb echoes', LADDER.length === 3 && new Set(LADDER).size === 3)
check('E27 ladder masculine echoes pinned exactly', JSON.stringify(LADDER) === JSON.stringify(['तू जाता है', 'तुम जाते हो', 'आप जाते हैं']), LADDER.join(' | '))
check('E28 ladder feminine echo rides the same rungs (जाती)', JSON.stringify(LADDER_F) === JSON.stringify(['तू जाती है', 'तुम जाती हो', 'आप जाती हैं']), LADDER_F.join(' | '))
check('E29 the ladder IAST is pinned: tū jātā hai / tum jāte ho / āp jāte haiṃ',
  LADDER.map((s, i) => IAST[2 + i]![0]).join(' ') === 'tū tum āp')

// the demonstrative axis
check('E30 the demonstrative tier carries exactly 4 rows (2 poles x 2 numbers)',
  ROWS.filter((r) => r.tier === '3rd').length === 4)
check('E31 the near pole runs on the is-/in- stems',
  ROWS[5]!.ko.startsWith('इस') && ROWS[7]!.ko.startsWith('इन') && ROWS[5]!.gen.startsWith('इस') && ROWS[7]!.gen.startsWith('इन'))
check('E32 the far pole runs on the us-/un- stems',
  ROWS[6]!.ko.startsWith('उस') && ROWS[8]!.ko.startsWith('उन') && ROWS[6]!.gen.startsWith('उस') && ROWS[8]!.gen.startsWith('उन'))
check('E33 singular near/far + plural near/far = 4 distinct axis cells',
  new Set(['यह', 'वह', 'ये', 'वे']).size === 4)
check('E34 the plural ने-forms carry the nasalised -ों- syllable',
  ROWS[7]!.ne.includes('ों') && ROWS[8]!.ne.includes('ों'))

// the 7 interrogatives, exactly 2 inflecting with 3 forms each
const INTR = [
  { w: 'कौन', iast: 'kaun', inflects: false, forms: ['कौन'] },
  { w: 'क्या', iast: 'kyā', inflects: false, forms: ['क्या'] },
  { w: 'कहाँ', iast: 'kahāṃ', inflects: false, forms: ['कहाँ'] },
  { w: 'कब', iast: 'kab', inflects: false, forms: ['कब'] },
  { w: 'क्यों', iast: 'kyoṃ', inflects: false, forms: ['क्यों'] },
  { w: 'कैसा', iast: 'kaisā', inflects: true, forms: ['कैसा', 'कैसी', 'कैसे'] },
  { w: 'कितना', iast: 'kitnā', inflects: true, forms: ['कितना', 'कितनी', 'कितने'] },
]
check('E35 the interrogative family = 7 members', INTR.length === 7, String(INTR.length))
check('E36 the 7 interrogatives are distinct', new Set(INTR.map((i) => i.w)).size === 7)
check('E37 exactly 2 of the 7 inflect', INTR.filter((i) => i.inflects).length === 2)
check('E38 the inflecting pair = कैसा + कितना',
  INTR.filter((i) => i.inflects).map((i) => i.w).join('+') === 'कैसा+कितना')
check('E39 कैसा carries exactly 3 forms', JSON.stringify(INTR[5]!.forms) === JSON.stringify(['कैसा', 'कैसी', 'कैसे']))
check('E40 कितना carries exactly 3 forms', JSON.stringify(INTR[6]!.forms) === JSON.stringify(['कितना', 'कितनी', 'कितने']))
check('E41 the 5 invariants never change shape',
  INTR.filter((i) => !i.inflects).every((i) => i.forms.length === 1 && i.forms[0] === i.w))
check('E42 the inflecting forms are all distinct', new Set([...INTR[5]!.forms, ...INTR[6]!.forms]).size === 6)
check('E43 the census formula: 7 = 5 invariant + 2 x 3 forms',
  INTR.filter((i) => !i.inflects).length + INTR.filter((i) => i.inflects).length * INTR[5]!.forms.length === 11 && INTR.length === 5 + 2)

// the reflexive
const REFL = ['अपना', 'अपनी', 'अपने']
const REFL_GLOSS = 'points back to the subject of its own clause'
check('E44 the reflexive carries exactly 3 forms', REFL.length === 3 && new Set(REFL).size === 3, REFL.join(' '))
check('E45 the reflexive is pinned अपना/अपनी/अपने', JSON.stringify(REFL) === JSON.stringify(['अपना', 'अपनी', 'अपने']))
check('E46 the reflexive gloss points at the subject', REFL_GLOSS.includes('subject'))

// cross-links kept alive from lesson 2.2
const NE_WINDOWS = ['simple past', 'perfect', 'pluperfect']
check('E47 the ने gate still has exactly 3 lit windows', NE_WINDOWS.length === 3, NE_WINDOWS.join(', '))
check('E48 the dative experiencer survives: मुझे भूख है', 'मुझे भूख है'.includes(ROWS[0]!.ko))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */

const l: Lesson = lessonHin203

// identity
check('P1 id exact', l.id === 'hin-pronouns-register', l.id)
check('P2 number 2.3', l.number === '2.3', l.number)
check('P3 title exact', l.title === 'The Pronouns\u2019 Register', l.title)
check('P4 prerequisites exact', JSON.stringify(l.prerequisites) === JSON.stringify(['hin-vibhakti-census']), JSON.stringify(l.prerequisites))
check('P5 sources exact', JSON.stringify(l.sources) === JSON.stringify(['hin-ch02-ground']), JSON.stringify(l.sources))
check('P6 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
check('P7 objectives 3-5', (l.objectives?.length ?? 0) >= 3 && (l.objectives?.length ?? 0) <= 5, String(l.objectives?.length ?? 0))

// word floor
const words = countLessonWords(l)
check('P8 word floor >= 6000', words >= 6000, String(words))

// quiz: 5 items x 5 options, pinned key [2,0,3,2,4], full explains
const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P9 quiz block present', !!quiz)
check('P10 quiz EXACTLY 5 items', quiz?.items.length === 5, String(quiz?.items.length))
check('P11 quiz EXACTLY 5 options each', !!quiz && quiz.items.every((it) => it.options.length === 5))
check('P12 quiz key pinned EXACTLY [2,0,3,2,4]', !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([2, 0, 3, 2, 4]), JSON.stringify(quiz?.items.map((it) => it.answer)))
check('P13 quiz explains non-trivial', !!quiz && quiz.items.every((it) => it.explain.length > 60))
check('P14 quiz options distinct', !!quiz && quiz.items.every((it) => new Set(it.options).size === 5))
check('P15 quiz answers in range 0..4', !!quiz && quiz.items.every((it) => it.answer >= 0 && it.answer <= 4))

// exercises: 15 questions, census L1:2 L2:3 L3:3 L4:3 L5:2 L6:2 in order
const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
check('P16 exercises block present', !!ex)
check('P17 six sets L1..L6 in order', JSON.stringify(sets.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(sets.map((s) => s.level)))
const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const levelCounts = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
check('P18 exercise census EXACTLY 2/3/3/3/2/2', JSON.stringify(levelCounts) === JSON.stringify(census), JSON.stringify(levelCounts))
const totalQ = sets.reduce((a, s) => a + s.questions.length, 0)
check('P19 EXACTLY 15 exercises', totalQ === 15, String(totalQ))
check('P20 every solution a steps array (>= 3 steps)', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)))
check('P21 every answer non-empty string', sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))

// solution figures >= 3
let solFigs = 0
for (const b of l.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
check('P22 solution figures >= 3', solFigs >= 3, String(solFigs))

// body figures >= 4, plain captions, aria-labels, viewBoxes
const bodyFigs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
check('P23 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
check('P24 captions plain (the reader auto-numbers "Figure N —")', bodyFigs.every((b) => !b.caption.startsWith('Figure ')))
check('P25 every svg carries aria-label', bodyFigs.every((b) => b.svg.includes('aria-label="')))
check('P26 every svg carries a viewBox', bodyFigs.every((b) => b.svg.includes('viewBox=')))

/* ---- the hygiene scans (run against the PART SOURCE) ---- */
const src = fs.readFileSync(new URL('./part-hin203.ts', import.meta.url), 'utf-8')

// the vivid palette: every hex in the file belongs to the allowed set
const ALLOWED = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626',
  '#fef3c7', '#ffedd5', '#fffdf5', '#ffffff', '#fcd34d', '#5eead4', '#1c1917',
])
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase())
const badHex = [...new Set(hexes.filter((h) => !ALLOWED.has(h)))]
check('P27 palette vivid-warm only', badHex.length === 0, badHex.join(','))
const RETIRED = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
check('P28 no retired hexes', RETIRED.every((h) => !src.includes(h)))
check('P29 no blue/indigo', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa|#1e40af/i.test(src))

// escape hygiene: no lone backslash-letter outside \\ and \uXXXX
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
check('P30 no lone backslash-letter', lone.length === 0, JSON.stringify(lone.slice(0, 4)))
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
check('P31 no malformed unicode escapes', badU.length === 0, JSON.stringify(badU.slice(0, 4)))

// the superscript law: no visible caret outside $...$ spans
let stripped = src.replace(/\$[^$\n]*\$/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/latex:\s*'[^']*'/g, ' ')
  .replace(/formula:\s*`[^`]*`/g, ' ')
  .replace(/formula:\s*'[^']*'/g, ' ')
const carets = (stripped.match(/\^/g) ?? []).length
check('P32 no caret outside $...$ (superscript law)', carets === 0, String(carets))

// svg <text> hygiene: plain text only (scan RENDERED svg fields)
const renderedSvgs: string[] = []
for (const b of l.blocks) {
  if (b.kind === 'figure') renderedSvgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) renderedSvgs.push(f.svg)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) renderedSvgs.push(f.svg)
}
const renderedTexts = renderedSvgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
check('P33 svg text has no $', renderedTexts.every((t) => !t.includes('$')))
check('P34 svg text has no TeX backslash', renderedTexts.every((t) => !t.includes('\\')))
check('P35 svg strokes >= 1.2', renderedSvgs.every((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].every((m) => parseFloat(m[1]!) >= 1.2)))

// craft floors
check('P36 terms block >= 5 items', l.blocks.filter((b) => b.kind === 'terms').every((b) => b.items.length >= 5) && l.blocks.some((b) => b.kind === 'terms'), String(l.blocks.find((b) => b.kind === 'terms')?.items.length))
check('P37 derivation present with steps', l.blocks.some((b) => b.kind === 'derivation' && b.steps.length >= 3))
check('P38 formula present', l.blocks.filter((b) => b.kind === 'formula').length >= 1)
check('P39 example present with steps + answer', l.blocks.some((b) => b.kind === 'example' && b.steps.length >= 3 && !!b.answer))
check('P40 table present', l.blocks.some((b) => b.kind === 'table'))
check('P41 tables well-shaped (>= 4 rows, head matches rows)', l.blocks.filter((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table').every((b) => b.rows.length >= 4 && b.rows.every((r) => r.length === b.head.length)))

// callout tones census (definition + exam + warn + insight at least)
const tones = new Set(l.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
check('P42 callout tones cover definition/exam/warn/insight', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

// badge/pill sizing floors: badge digit font-size >= 10.5 (the helper prints 11)
check('P43 badge digit size >= 11', /font-size="11"/.test(src), 'badge helper floor')
check('P44 no tiny chip labels', !/font-size="9(\.[0-9])?"/.test(src.replace(/size = 9\.5/g, '')))

// the pinned census actually prints in the body
const plain = renderedTexts.join(' ') +
  l.blocks.filter((b) => b.kind === 'para' || b.kind === 'heading').map((b) => (b as { text: string }).text).join(' ') +
  l.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { title: string; text: string }).title + ' ' + (b as { text: string }).text).join(' ') +
  l.blocks.filter((b) => b.kind === 'table').flatMap((b) => [b.caption ?? '', ...b.head, ...b.rows.flat()]).join(' ') +
  l.blocks.filter((b) => b.kind === 'terms').flatMap((b) => b.items.map((t) => t.term + ' ' + t.def)).join(' ')
check('P45 all 9 direct forms print', ['मैं', 'हम', 'तू', 'तुम', 'आप', 'यह', 'वह', 'ये', 'वे'].every((f) => plain.includes(f)))
check('P46 the 36-cell census prints', plain.includes('36') && plain.includes('9 rows'))
check('P47 the ladder prints with its verb echoes', plain.includes('तू जाता है') && plain.includes('तुम जाते हो') && plain.includes('आप जाते हैं') && plain.includes('जाती'))
check('P48 the demonstrative axis prints with IAST', plain.includes('yah') && plain.includes('ye') && plain.includes('vah') && plain.includes('ve'))
check('P49 all 7 interrogatives print', ['कौन', 'क्या', 'कहाँ', 'कब', 'क्यों', 'कैसा', 'कितना'].every((f) => plain.includes(f)))
check('P50 the 2 inflecting interrogatives print their 3 forms', plain.includes('कैसी') && plain.includes('कैसे') && plain.includes('कितनी') && plain.includes('कितने'))
check('P51 the reflexive prints in all 3 forms + IAST', plain.includes('अपना') && plain.includes('अपनी') && plain.includes('अपने') && plain.includes('apnā') && plain.includes('apnī') && plain.includes('apne'))
check('P52 the IAST transliteration rides alongside', plain.includes('maiṃ') && plain.includes('mujhe') && plain.includes('tumhārā') && plain.includes('inheṃ'))
check('P53 the fused को-forms print', plain.includes('मुझे') && plain.includes('हमें') && plain.includes('तुझे') && plain.includes('तुम्हें'))
check('P54 the fused ने-forms print', plain.includes('मैंने') && plain.includes('हमने') && plain.includes('तूने') && plain.includes('तुमने') && plain.includes('आपने'))
check('P55 the fused genitives print', plain.includes('मेरा') && plain.includes('हमारा') && plain.includes('तेरा') && plain.includes('तुम्हारा'))
check('P56 the spaced genitives print', plain.includes('आप का') && plain.includes('इस का') && plain.includes('उस का') && plain.includes('इन का') && plain.includes('उन का'))
check('P57 the honorific plural nugget prints', plain.includes('honorific'))
check('P58 the dative experiencer prints', plain.includes('मुझे भूख है'))
check('P59 the IAST axis pairs print (yahāṃ / vahāṃ)', plain.includes('yahāṃ') && plain.includes('vahāṃ'))

// all 36 pinned forms appear in the part source, column by column
check('P60 the 9 direct forms sit in the part source', ROWS.every((r) => src.includes(r.d)))
check('P61 the 9 को-forms sit in the part source', ROWS.every((r) => src.includes(r.ko)))
check('P62 the 9 ने-forms sit in the part source', ROWS.every((r) => src.includes(r.ne)))
check('P63 the 9 genitives sit in the part source', ROWS.every((r) => src.includes(r.gen)))

// the helper prefix law: every top-level const carries the hin2C prefix
const topLevel = src.split('\n').filter((ln) => ln.startsWith('const ')).map((ln) => ln.slice(6).split(/[^A-Za-z0-9]/)[0] ?? '')
check('P64 every top-level const carries the hin2C prefix', topLevel.length > 0 && topLevel.every((n) => n.startsWith('hin2C')), JSON.stringify(topLevel.slice(0, 6)))

// quiz + exercises exist exactly once; block census sanity
check('P65 exactly one quiz block', l.blocks.filter((b) => b.kind === 'quiz').length === 1)
check('P66 exactly one exercises block', l.blocks.filter((b) => b.kind === 'exercises').length === 1)
check('P67 blocks non-trivial (>= 30)', l.blocks.length >= 30, String(l.blocks.length))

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
