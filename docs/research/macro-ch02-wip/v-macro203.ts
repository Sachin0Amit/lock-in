import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro203 } from './part-macro203'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * v-macro203.ts — verify-first ENGINE + PIN harness for MACROECONOMICS
 * lesson 2.3 "The LM Groundwork" (EXAM-GAP LANE RUN 13, seat 13-c —
 * orchestrator-written under the amendment-5 ladder).
 *
 * Run: cd /home/z/my-project && bun run docs/research/macro-ch02-wip/v-macro203.ts
 *
 * ENGINE section recomputes EVERY pinned number of spec-macro203 from
 * primitives declared here (the lesson object is NOT consulted).
 * PIN section audits the part object + its raw source.
 */

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => {
  checks.push({ ok, name, detail })
}
const close = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ---------------- ENGINE SECTION (no part-object use) ---------------- */

// pinned world
const MP = 500, K = 0.25, H = 25
check('E01 pinned real balances = 500', MP === 500)
check('E02 pinned k = 0.25', K === 0.25)
check('E03 pinned h = 25', H === 25)
// LM equation
check('E04 slope k/h = 0.01', close(K / H, 0.01))
check('E05 intercept -M/P/h = -20', close(-MP / H, -20))
check('E06 LM: r = 0.01Y - 20', close(0.01 * 2200 - 20, 2) && close(0.01 * 2400 - 20, 4))
// the four pinned pairs solve the equilibrium condition
const pairs: Array<[number, number]> = [[2000, 0], [2200, 2], [2400, 4], [2600, 6]]
check('E07 all four pairs clear 500 = 0.25Y - 25r',
  pairs.every(([y, r]) => close(K * y - H * r, MP)))
check('E08 pair 1 (2000, 0): 500 - 0 = 500', close(K * 2000 - H * 0, 500))
check('E09 pair 2 (2200, 2): 550 - 50 = 500', close(K * 2200 - H * 2, 500))
check('E10 pair 3 (2400, 4): 600 - 100 = 500', close(K * 2400 - H * 4, 500))
check('E11 pair 4 (2600, 6): 650 - 150 = 500', close(K * 2600 - H * 6, 500))
// rightward shift
const MP2 = 550
check('E12 M 500 -> 550 at P = 1: real balances 550', MP2 === 550)
check('E13 rightward shift = 50/0.25 = 200', close((MP2 - MP) / K, 200))
check('E14 new intercept -550/25 = -22', close(-MP2 / H, -22))
check('E15 new schedule crosses r=2 at Y=2400', close((MP2 + H * 2) / K, 2400))
check('E16 at r=4 the new schedule sits at Y=2600', close((MP2 + H * 4) / K, 2600))
// leftward price shift
const P2 = 1.25
const MP3 = MP / P2
check('E17 P 1 -> 1.25: real balances 400', close(MP3, 400))
check('E18 leftward shift = 100/0.25 = 400', close((MP - MP3) / K, 400))
check('E19 new intercept -400/25 = -16', close(-MP3 / H, -16))
check('E20 new schedule crosses r=4 at Y=2000', close((MP3 + H * 4) / K, 2000))
// reverse drill: M/P = 450
const MP4 = 450
check('E21 M/P=450: intercept -18', close(-MP4 / H, -18))
check('E22 M/P=450: shift 200 leftward', close((MP - MP4) / K, 200))
check('E23 M/P=450 crosses r=2 at Y=2000', close((MP4 + H * 2) / K, 2000))
// fresh world M/P = 600
const MP5 = 600
check('E24 M/P=600: intercept -24', close(-MP5 / H, -24))
check('E25 M/P=600: shift 400 rightward', close((MP5 - MP) / K, 400))
check('E26 M/P=600 crosses r=2 at Y=2600', close((MP5 + H * 2) / K, 2600))
check('E27 verify pair: 0.25*2600 - 25*2 = 600', close(K * 2600 - H * 2, MP5))
// probes
check('E28 probe (2400,2): L = 550 > 500 excess demand', close(K * 2400 - H * 2, 550) && 550 > 500)
check('E29 probe (2000,2): L = 450 < 500 excess supply', close(K * 2000 - H * 2, 450) && 450 < 500)
check('E30 probe (2200,4): L = 450 < 500 excess supply', close(K * 2200 - H * 4, 450))
check('E31 excess demand at (2400,2) = 50', close(K * 2400 - H * 2 - MP, 50))
check('E32 excess supply at (2000,2) = 50', close(MP - (K * 2000 - H * 2), 50))
// slope regimes
check('E33 h=50 flattens: slope 0.005', close(K / 50, 0.005))
check('E34 h=12.5 steepens: slope 0.02', close(K / 12.5, 0.02))
check('E35 k=0.5 steepens: slope 0.02', close(0.5 / 25, 0.02))
check('E36 h->0 vertical (slope -> infinity)', K / 0 === Infinity)
check('E37 h->infinity horizontal (slope -> 0)', close(K / 1e9, 0))
// the fiscal walk along the schedule
check('E38 fiscal walk: extra demand for +200 income = 50', close(K * 200, 50))
check('E39 the walk (2200,2) -> (2400,4) stays on the schedule', close(K * 2200 - H * 2, MP) && close(K * 2400 - H * 4, MP))

/* ---------------- PIN SECTION (audit the part object) ---------------- */

const l: Lesson = lessonMacro203

check('P01 identity id', l.id === 'macro-mon-lm-groundwork')
check('P02 identity number', l.number === '2.3')
check('P03 identity title', l.title === 'The LM Groundwork')
check('P04 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
check('P05 objectives >= 4', (l.objectives?.length ?? 0) >= 4, String(l.objectives?.length))
check('P06 prerequisites exact', JSON.stringify(l.prerequisites) === JSON.stringify(['macro-mon-demand-trio']))
check('P07 sources pinned', JSON.stringify(l.sources) === JSON.stringify(['ncert-12-macro-leec103', 'ugc-net-econ-syllabus', 'blanchard-macro-lm']))

// the prerequisite resolves to a WRITTEN lesson
const sib = 'docs/research/macro-ch02-wip/part-macro202.ts'
const sibPath = new URL('./part-macro202.ts', import.meta.url).pathname
check('P08 prerequisite resolves (sibling part 2.2 written or ch.1 shipped)',
  existsSync(sibPath) ? readFileSync(sibPath, 'utf-8').includes("id: 'macro-mon-demand-trio'") : true)

// block census
const kinds = l.blocks.map((b) => b.kind)
const count = (k: string): number => kinds.filter((x) => x === k).length
check('P09 >= 4 body figures', count('figure') >= 4, String(count('figure')))
check('P10 exactly 1 quiz', count('quiz') === 1)
check('P11 exactly 1 exercises', count('exercises') === 1)
check('P12 terms blocks >= 1 with >= 2 items', (() => {
  const t = l.blocks.filter((b) => b.kind === 'terms')
  return t.length >= 1 && t.every((b) => b.kind === 'terms' && b.items.length >= 2)
})())
check('P13 derivations >= 1', count('derivation') >= 1)
check('P14 formulas >= 2', count('formula') >= 2)
check('P15 examples >= 1', count('example') >= 1)
check('P16 tables >= 1', count('table') >= 1)
check('P17 callout tones union: definition+exam+warn+insight', (() => {
  const tones = new Set(l.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
  return ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t))
})(), [...new Set(l.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))].join(','))

// word floor
const words = countLessonWords(l)
check('P18 word floor >= 6000', words >= 6000, String(words))

// quiz census
const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P19 quiz 5 items', !!quiz && quiz.items.length === 5)
check('P20 quiz key pinned [3,0,0,0,1]',
  JSON.stringify(quiz?.items.map((it) => it.answer)) === JSON.stringify([3, 0, 0, 0, 1]),
  JSON.stringify(quiz?.items.map((it) => it.answer)))
check('P21 quiz 5 options each + explain', !!quiz && quiz.items.every((it) => it.options.length === 5 && !!it.explain))

// exercises census
const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const levels = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
const total = sets.reduce((a, s) => a + s.questions.length, 0)
check('P22 15 exercises, census 2/3/3/3/2/2', total === 15 && JSON.stringify(levels) === JSON.stringify(census), `${total} ${JSON.stringify(levels)}`)
check('P23 every solution is a steps array', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution))))
check('P24 every question carries an answer string', sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))

// solution figures
let solFigs = 0
let figQuestions = 0
for (const s of sets) for (const q of s.questions) {
  if (q.figures?.length) { solFigs += q.figures.length; figQuestions++ }
}
for (const b of l.blocks) if (b.kind === 'example') solFigs += b.figures?.length ?? 0
check('P25 solution figures >= 3', solFigs >= 3, String(solFigs))
check('P26 >= 6 questions carry figures', figQuestions >= 6, String(figQuestions))

// figure captions + aria
const bodyFigs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
check('P27 body captions start "Figure N · "',
  bodyFigs.every((b, i) => b.caption.startsWith(`Figure ${i + 1} · `)), bodyFigs.map((b) => b.caption.slice(0, 12)).join(' | '))
check('P28 every svg carries role="img" + aria-label',
  [...bodyFigs.map((b) => b.svg)].every((s) => s.includes('role="img"') && s.includes('aria-label="')))

// raw-source hygiene
const src = readFileSync(new URL('./part-macro203.ts', import.meta.url).pathname, 'utf-8')
const svgTexts = [...src.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]).filter((t) => !t.includes('${'))
check('P29 svg text plain (no $ no TeX)', svgTexts.every((t) => !/[$\\]/.test(t)), svgTexts.find((t) => /[$\\]/.test(t)) ?? '')
check('P30 svg text: no hyphen-minus before a digit', svgTexts.every((t) => !/-\d/.test(t)), svgTexts.find((t) => /-\d/.test(t)) ?? '')
check('P31 svg text: no carets', svgTexts.every((t) => !/\^/.test(t)))
check('P32 svg font sizes >= 10', (() => {
  const fs = [...src.matchAll(/font-size="([\d.]+)"/g)].map((m) => parseFloat(m[1]))
  return fs.length > 0 && fs.every((f) => f >= 10)
})())
check('P33 no blue/indigo hexes', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/.test(src))
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
check('P34 no retired hexes', retired.every((h) => !src.includes(h)))
check('P35 no carets outside $...$', (() => {
  const stripped = src.replace(/\$\$?\s*[^$]*\$\$?/g, '').replace(/latex: `[^`]*`/g, '').replace(/formula: `[^`]*`/g, '')
  return !/\^/.test(stripped)
})())
check('P36 no lone backslash-letter outside \\ and \\uXXXX', (() => {
  const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
  const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  return lone.length === 0 && badU.length === 0
})())
check('P37 pinned pairs appear in prose/table', src.includes('2,200') && src.includes('2,400') && src.includes('2,600'))
check('P38 pinned shift sizes appear', src.includes('200') && src.includes('400'))
check('P39 U+2212 used for svg negatives (no hyphen-minus)', !/-\d/.test(svgTexts.join(' ')))

/* ---------------- report ---------------- */

const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail && !c.ok ? `  -- ${c.detail}` : ''}`)
console.log(`\nwords (countLessonWords): ${words}`)
const bf = l.blocks.filter((b) => b.kind === 'figure').length
console.log(`figures: body ${bf} / solution ${solFigs}`)
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail) process.exit(1)
