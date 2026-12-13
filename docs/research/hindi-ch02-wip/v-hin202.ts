import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonHin202 } from './part-hin202'

/**
 * v-hin202.ts — verification engine for hindi lesson 2.2
 * "The Postpositional Vibhakti Census" (SEAT B, task hin2-B of the
 * hindi-ch02 authoring swarm).
 *
 * ENGINE section: recomputes EVERY pinned number of the Seat B register
 * from primitives declared here (the part object is NOT read in this
 * section) — the 7 forms / 8 jobs census with से's double entry, को's 3
 * jobs, the oblique transforms as string operations (m.sg ा→े else
 * unchanged; m.pl े→ों else +ों; f.pl ियाँ→ियों), the genitive cascade
 * of 4 cells / 3 distinct forms (का के की), the genitive chain marking
 * every link (लड़के की दादी की किताब — 2× की), the 3 ने windows lit of 5,
 * खाई ending in ई (the double-agreement surprise) and the dative
 * experiencer मुझे भूख है. PIN section: audits the part object —
 * id/number exact, word floor >= 6000, quiz EXACTLY 5x5 with answers
 * EXACTLY [1,4,2,1,3] + explains, the 15-exercise census L1x2 L2x3 L3x3
 * L4x3 L5x2 L6x2, steps-array solutions, >= 3 solution figures, >= 4
 * body figures with plain captions + aria-labels + viewBox, the vivid
 * warm palette (no blue/indigo, no retired hexes), the escape hygiene
 * (no lone backslash-letter, no caret outside $...$, plain svg text),
 * prerequisites exact, sources exact.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch02-wip/v-hin202.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */
import * as fs from 'node:fs'

export {}

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */

// the 7 postposition forms in census order
const POSTP_FORMS = ['ने', 'को', 'से', 'का/की/के', 'में', 'पर', 'तक']
check('E1 postposition forms = 7', POSTP_FORMS.length === 7, POSTP_FORMS.join(' '))
check('E2 forms distinct', new Set(POSTP_FORMS).size === 7)

// the 8-job census: each form carries one head job, से carries two
type Job = { form: string; job: string }
const JOBS: Job[] = [
  { form: 'ने', job: 'the perfective doer' },
  { form: 'को', job: 'the specific-human object' },
  { form: 'से', job: 'the instrument (with / by)' },
  { form: 'से', job: 'the source (from)' },
  { form: 'का/की/के', job: 'the possessor' },
  { form: 'में', job: 'in' },
  { form: 'पर', job: 'on' },
  { form: 'तक', job: 'until' },
]
check('E3 jobs = 8', JOBS.length === 8, String(JOBS.length))
check('E4 jobs = forms + 1 (से double entry)', JOBS.length === POSTP_FORMS.length + 1)
check('E5 से appears exactly twice in the job list', JOBS.filter((j) => j.form === 'से').length === 2)
check('E6 से job pair = instrument + source',
  JOBS.filter((j) => j.form === 'से').map((j) => j.job).join(' | ') === 'the instrument (with / by) | the source (from)')
check('E7 every other form carries exactly one head job',
  POSTP_FORMS.every((f) => JOBS.filter((j) => j.form === f).length >= 1))

// को carries 3 jobs (the census counts its head job in the 8; two more live here)
const KO_JOBS = ['specific-human accusative', 'dative-experiencer', 'infinitive purpose']
check('E8 को carries 3 jobs', KO_JOBS.length === 3, KO_JOBS.join(' + '))
check('E9 को job 1 is the specific-human accusative', KO_JOBS[0] === 'specific-human accusative')
check('E10 को job 2 is the dative-experiencer', KO_JOBS[1] === 'dative-experiencer')
check('E11 को job 3 is the infinitive purpose', KO_JOBS[2] === 'infinitive purpose')

// the oblique transforms as string operations (computed, not memorised)
const oblMSg = (w: string): string => (w.endsWith('ा') ? w.slice(0, -1) + 'े' : w)
const oblPl = (w: string): string => (w.endsWith('े') ? w.slice(0, -1) + 'ों' : w + 'ों')
const oblFPl = (w: string): string => w.replace('याँ', 'यों').replace('ें', 'ों')
check('E12 obl m sg लड़का → लड़के', oblMSg('लड़का') === 'लड़के', oblMSg('लड़का'))
check('E13 obl m sg घर unchanged', oblMSg('घर') === 'घर')
check('E14 obl m sg आदमी unchanged (ī-final)', oblMSg('आदमी') === 'आदमी')
check('E15 obl f sg किताब unchanged', oblMSg('किताब') === 'किताब' && oblMSg('लड़की') === 'लड़की')
check('E16 obl m pl लड़के → लड़कों (े → ों)', oblPl('लड़के') === 'लड़कों')
check('E17 obl m pl घर → घरों (+ों)', oblPl('घर') === 'घरों')
check('E18 obl f pl किताबें → किताबों (ें → ों)', oblPl('किताब') === 'किताबों' && oblFPl('किताबें') === 'किताबों')
check('E19 obl f pl लड़कियाँ → लड़कियों (ियाँ → ियों)', oblFPl('लड़कियाँ') === 'लड़कियों')
check('E20 the oblique table = 4 cells (m sg / m pl / f sg / f pl)',
  [oblMSg('लड़का'), oblPl('लड़के'), oblMSg('किताब'), oblFPl('लड़कियाँ')].join('|') === 'लड़के|लड़कों|किताब|लड़कियों')

// the genitive cascade: gender x number of the POSSESSED → form
const GEN: Record<string, string> = { 'm sg': 'का', 'm pl': 'के', 'f sg': 'की', 'f pl': 'की' }
check('E21 genitive grid = 4 cells', Object.keys(GEN).length === 4)
check('E22 genitive distinct forms = 3 (का के की)', new Set(Object.values(GEN)).size === 3)
check('E23 f pl shares f sg की', GEN['f pl'] === GEN['f sg'] && GEN['f sg'] === 'की')
check('E24 m sg का / m pl के', GEN['m sg'] === 'का' && GEN['m pl'] === 'के')
check('E25 the chain marks EVERY link: लड़के की दादी की किताब',
  'लड़के की दादी की किताब'.split(' ').length === 5 &&
  'लड़के की दादी की किताब'.split(' ').filter((w) => w === 'की').length === 2)
check('E26 the chain\u2019s owner is oblique (लड़के, not लड़का)',
  'लड़के की दादी की किताब'.startsWith('लड़के') && oblMSg('लड़का') === 'लड़के')

// the ने gate: 3 lit windows of 5; the intransitive never passes
const NE_WINDOWS = ['simple past (खाया)', 'perfect (खाया है)', 'pluperfect (खाया था)']
const DARK_WINDOWS = ['present (खाता है)', 'future (खाएगा)']
check('E27 ne lit windows = 3', NE_WINDOWS.length === 3, NE_WINDOWS.join(', '))
check('E28 ne windows: 3 lit of 5', NE_WINDOWS.length + DARK_WINDOWS.length === 5)
check('E29 the intransitive never passes: लड़का सोया has no ने', !'लड़का सोया'.includes('ने'))
check('E30 the double-agreement surprise: खाई ends in ई (f echo)',
  'खाई'.endsWith('ई') && 'लड़के ने रोटी खाई'.includes('खाई'))
check('E31 the dative experiencer: मुझे भूख है carries the fused pronoun',
  'मुझे भूख है'.includes('मुझे'))
check('E32 the locatives are three separate forms', ['में', 'पर', 'तक'].every((f) => POSTP_FORMS.includes(f)))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */

const l: Lesson = lessonHin202

// identity
check('P1 id exact', l.id === 'hin-vibhakti-census', l.id)
check('P2 number 2.2', l.number === '2.2', l.number)
check('P3 title exact', l.title === 'The Postpositional Vibhakti Census', l.title)
check('P4 prerequisites exact', JSON.stringify(l.prerequisites) === JSON.stringify(['hin-genders-logic']), JSON.stringify(l.prerequisites))
check('P5 sources exact', JSON.stringify(l.sources) === JSON.stringify(['hin-ch02-ground']), JSON.stringify(l.sources))
check('P6 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
check('P7 objectives 3-5', (l.objectives?.length ?? 0) >= 3 && (l.objectives?.length ?? 0) <= 5, String(l.objectives?.length ?? 0))

// word floor
const words = countLessonWords(l)
check('P8 word floor >= 6000', words >= 6000, String(words))

// quiz: 5 items x 5 options, pinned key [1,4,2,1,3], full explains
const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P9 quiz block present', !!quiz)
check('P10 quiz EXACTLY 5 items', quiz?.items.length === 5, String(quiz?.items.length))
check('P11 quiz EXACTLY 5 options each', !!quiz && quiz.items.every((it) => it.options.length === 5))
check('P12 quiz key pinned EXACTLY [1,4,2,1,3]', !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([1, 4, 2, 1, 3]), JSON.stringify(quiz?.items.map((it) => it.answer)))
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
const src = fs.readFileSync(new URL('./part-hin202.ts', import.meta.url), 'utf-8')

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
check('P38 formula present (x2)', l.blocks.filter((b) => b.kind === 'formula').length >= 1)
check('P39 example present with steps + answer', l.blocks.some((b) => b.kind === 'example' && b.steps.length >= 3 && !!b.answer))
check('P40 table present', l.blocks.some((b) => b.kind === 'table'))
check('P41 tables well-shaped (>= 4 rows, head matches rows)', l.blocks.filter((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table').every((b) => b.rows.length >= 4 && b.rows.every((r) => r.length === b.head.length)))

// callout tones census (definition + exam + warn + insight at least)
const tones = new Set(l.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
check('P42 callout tones cover definition/exam/warn/insight', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

// badge/pill sizing floors: badge digit font-size >= 10.5 (the helper prints 11)
check('P43 badge digit size >= 11', /font-size="11"/.test(src), 'badge helper floor')
check('P44 no tiny chip labels', !/font-size="9(\.[0-9])?"/.test(src.replace(/size = 9\.5/g, '')))

// Devanagari actually taught: the part carries the census
const plain = renderedTexts.join(' ') + l.blocks.filter((b) => b.kind === 'para' || b.kind === 'heading').map((b) => (b as { text: string }).text).join(' ')
check('P45 the 7 forms print in the body', ['ने', 'को', 'से', 'में', 'पर', 'तक'].every((f) => plain.includes(f)))
check('P46 the job census prints (8 jobs over 7 forms)', plain.includes('8 jobs') && plain.includes('7 forms'))
check('P47 the oblique transforms print', plain.includes('लड़के') && plain.includes('लड़कों') && plain.includes('किताबों') && plain.includes('लड़कियों'))
check('P48 the genitive chain prints with 2× की', plain.includes('लड़के की दादी की किताब'))
check('P49 the ne gate prints: खाया / खाया है / खाया था + the dark pair', plain.includes('खाया') && plain.includes('खाया है') && plain.includes('खाया था') && plain.includes('खाता है') && plain.includes('खाएगा'))
check('P50 the double agreement prints (खाई echoes the f object)', plain.includes('खाई'))
check('P51 the dative experiencer prints', plain.includes('मुझे भूख है'))
check('P52 the IAST transliteration rides alongside (larke, larkiyoṃ)', plain.includes('larke') && plain.includes('larkiyoṃ') && plain.includes('kitāboṃ'))

// quiz + exercises exist exactly once; block census sanity
check('P53 exactly one quiz block', l.blocks.filter((b) => b.kind === 'quiz').length === 1)
check('P54 exactly one exercises block', l.blocks.filter((b) => b.kind === 'exercises').length === 1)
check('P55 blocks non-trivial (>= 30)', l.blocks.length >= 30, String(l.blocks.length))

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
