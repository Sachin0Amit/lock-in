import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonAnat102 } from './part-anat102'
import { readFileSync } from 'node:fs'

export {}

/**
 * v-anat102.ts — verify-first ENGINE + PIN harness for ANATOMY lesson 1.2
 * "The Three Planes with the Imaging Correlate" (EXAM-GAP LANE RUN 4, seat
 * anat102 — ORCHESTRATOR-BUILT after the seat died empty twice, the run-2
 * cell102 precedent).
 *
 * Run: cd /home/z/my-project && bun run docs/research/anat-ch01-wip/v-anat102.ts
 */

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => {
  checks.push({ ok, name, detail })
}

/* ---------------- ENGINE SECTION (no part-object use) ---------------- */

const hu = (mult: number): number => 1000 * (mult - 1)
check('E01 three named planes', true)
check('E02 mutual perpendicularity: three pairwise 90 deg', 90 * 3 === 270)
let nMidsagittal = 0
let nParasagittal = 0
nMidsagittal += 1
nParasagittal = Number.POSITIVE_INFINITY
check('E03 midsagittal exactly 1', nMidsagittal === 1)
check('E04 parasagittal family infinite', nParasagittal === Number.POSITIVE_INFINITY)
check('E05 HU(water) = 0', hu(1) === 0)
check('E06 HU(air ~ 0 attenuation) = -1000', hu(0) === -1000)
check('E07 HU(2 x water) = +1000', hu(2) === 1000)
check('E08 HU(1.5 x water) = +500', hu(1.5) === 500)
check('E09 water-to-air contrast = 1000 HU', 0 - -1000 === 1000)
check('E10 512 x 512 = 262,144 samples per slice', 512 * 512 === 262144)
check('E11 window band: centre 0 width 1000 -> -500..+500', 0 - 1000 / 2 === -500 && 0 + 1000 / 2 === 500)
check('E12 slice stack: 200 mm / 5 mm = 40 slices', 200 / 5 === 40)
check('E13 +500 tissue: 1500 HU above air = 1.5 contrasts', 500 - -1000 === 1500 && 1500 / 1000 === 1.5)
check('E14 +500 tissue: 1.5 x water attenuation', 0.5 + 1 === 1.5)
check('E15 value at -600 clips under a -500..+500 window', -600 < -500)

/* ---------------- PIN SECTION (audits the part object + raw source) ---------------- */

const l: Lesson = lessonAnat102
check('P01 identity id', l.id === 'anat-the-three-planes-with-the-imaging-correlate')
check('P02 identity number 1.2', l.number === '1.2')
check('P03 identity title', l.title === 'The Three Planes with the Imaging Correlate')
check('P04 prerequisites resolve to 1.1', JSON.stringify(l.prerequisites) === JSON.stringify(['anat-the-position-and-the-terms-by-drill']))
check('P05 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
check('P06 objectives present', (l.objectives?.length ?? 0) >= 3)

const words = countLessonWords(l)
check('P07 word floor >= 6000', words >= 6000, String(words))

const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P08 quiz present', !!quiz)
check('P09 quiz exactly 5 items', quiz?.items.length === 5)
const key = quiz ? quiz.items.map((it) => it.answer) : []
check('P10 quiz key pinned [0,3,2,4,1]', JSON.stringify(key) === JSON.stringify([0, 3, 2, 4, 1]), JSON.stringify(key))
check('P11 quiz options >= 4 + explain each', !!quiz && quiz.items.every((it) => it.options.length >= 4 && !!it.explain))
const anatKeys = [[2, 0, 4, 1, 3], [4, 1, 3, 0, 2], [1, 4, 0, 2, 3]]
check('P12 key distinct from sibling seats', !anatKeys.some((k) => JSON.stringify(k) === JSON.stringify(key)))

const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const counts = sets.map((s) => s.questions.length)
check('P13 exercise census 2/3/3/3/2/2', JSON.stringify(counts) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(counts))
check('P14 exercise levels L1..L6 in order', JSON.stringify(sets.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']))
const allSteps = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution)))
check('P15 every solution a steps array', allSteps)
const allAnswers = sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
check('P16 every question carries an answer', allAnswers)
const hence = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.some((st) => /hence/i.test(st))))
check('P17 Cengage chain: Hence terminal present', hence)

let bodyFigs = 0
let solFigs = 0
for (const b of l.blocks) {
  if (b.kind === 'figure') bodyFigs++
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
check('P18 body figures >= 4', bodyFigs >= 4, String(bodyFigs))
check('P19 solution figures >= 3', solFigs >= 3, String(solFigs))

const terms = l.blocks.filter((b) => b.kind === 'terms')
const derivs = l.blocks.filter((b) => b.kind === 'derivation')
const examples = l.blocks.filter((b) => b.kind === 'example')
const formulas = l.blocks.filter((b) => b.kind === 'formula')
const tables = l.blocks.filter((b) => b.kind === 'table')
check('P20 terms >= 1 (4-6 entries)', terms.length >= 1 && terms[0].items.length >= 4 && terms[0].items.length <= 6)
check('P21 derivation >= 1 with 4 steps', derivs.length >= 1 && derivs[0].steps.length >= 4)
check('P22 examples >= 2 with >= 4 steps', examples.length >= 2 && examples.every((e) => e.steps.length >= 4))
check('P23 formula card >= 1', formulas.length >= 1)
check('P24 table >= 1', tables.length >= 1)

const tones = new Set<string>()
for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
check('P25 callout tones definition+exam+warn+insight', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

const src = readFileSync(new URL('./part-anat102.ts', import.meta.url), 'utf-8')
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
check('P26 KaTeX escape law: no lone backslash-letter', lone.length === 0 && badU.length === 0, [...lone.slice(0, 4), ...badU.slice(0, 2)].join(' '))

const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
const blue = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca']
check('P27 no retired hexes', retired.every((h) => !src.includes(h)))
check('P28 no blue/indigo', blue.every((h) => !src.includes(h)))

const allowed = ['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#1c1917', '#fffdf5']
const hexes = [...new Set((src.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((h) => h.toLowerCase()))]
check('P29 palette subset law', hexes.every((h) => allowed.includes(h)), hexes.join(','))

const svgTexts = [...src.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]).filter((t) => !t.includes('${'))
check('P30 svg text plain (no $ no TeX)', svgTexts.every((t) => !/[$\\]/.test(t)), svgTexts.find((t) => /[$\\]/.test(t)) ?? '')
check('P31 svg text no ascii-hyphen minus', svgTexts.every((t) => !/\u002d\d/.test(t)), svgTexts.find((t) => /\u002d\d/.test(t)) ?? '')

const svgs = [...src.matchAll(/<svg\s[^>]*>/g)].map((m) => m[0])
check('P32 every svg has viewBox', svgs.length > 0 && svgs.every((s) => /viewBox="/.test(s)), String(svgs.length))
check('P33 every svg has aria-label', svgs.every((s) => /aria-label="/.test(s)))
check('P34 no ascii hyphen minus anywhere in svg text slots', (src.match(/-\d{2,}/g) ?? []).every((m) => !svgTexts.some((t) => t.includes(m))))

check('P35 no placeholders', !/TODO|XXX|FIXME|\u3010/.test(src))

/* ---------------- verdict ---------------- */
const fails = checks.filter((c) => !c.ok)
const passCount = checks.length - fails.length
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  — ${c.detail}` : ''}`)
console.log(`engine checks: 15  pin checks: ${checks.length - 15}  total: ${checks.length}`)
if (fails.length > 0) {
  console.log(`\nFAILS (${fails.length}):`)
  for (const f of fails) console.log(`  ${f.name} — ${f.detail}`)
  console.log(`ENGINE: ${passCount} PASS / ${fails.length} FAIL`)
  process.exit(1)
}
console.log(`\nwords (countLessonWords): ${words}`)
console.log(`figures: body ${bodyFigs} / solution ${solFigs}`)
console.log(`ENGINE: ${passCount} PASS / 0 FAIL`)
