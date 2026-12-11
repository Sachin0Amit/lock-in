import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro205 } from './part-macro205'
import { readFileSync, existsSync, readdirSync } from 'node:fs'

export {}

/**
 * v-macro205.ts — verify-first ENGINE + PIN harness for MACROECONOMICS lesson 2.5
 * "Introductory Macroeconomics: Money and Banking" (EXAM-GAP LANE RUN 13, seat 13-e).
 *
 * Run: cd /home/z/my-project && bun run docs/research/macro-ch02-wip/v-macro205.ts
 *
 * ENGINE section recomputes EVERY pinned number of spec-macro205 from primitives
 * declared here (the lesson object is NOT consulted). PIN section audits the
 * part object + its raw source.
 */

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => {
  checks.push({ ok, name, detail })
}
const near = (a: number, b: number, eps = 1e-6): boolean => Math.abs(a - b) < eps

/* ---------------- ENGINE SECTION (no part-object use) ---------------- */

/* primitive: the pinned ladder — initial deposit 1,000, reserve ratio 10% */
const rr = 0.10
const initialDeposit = 1000
check('E01 reserve ratio rr = 0.10', rr === 0.10)

const deposits: number[] = [initialDeposit]
for (let i = 1; i < 5; i++) deposits.push(deposits[i - 1] * (1 - rr))
const loans = deposits.map((d) => d * (1 - rr))
check('E02 initial deposit = 1,000', initialDeposit === 1000)
check('E03 ladder deposits 1000/900/810/729/656.1',
  near(deposits[0], 1000) && near(deposits[1], 900) && near(deposits[2], 810) && near(deposits[3], 729) && near(deposits[4], 656.1),
  deposits.map((d) => d.toFixed(4)).join(' / '))
check('E04 ladder loans 900/810/729/656.1/590.49',
  near(loans[0], 900) && near(loans[1], 810) && near(loans[2], 729) && near(loans[3], 656.1) && near(loans[4], 590.49),
  loans.map((d) => d.toFixed(4)).join(' / '))
check('E05 every round: loans = deposit \u00d7 (1 \u2212 rr)', loans.every((l, i) => near(l, deposits[i] * (1 - rr))))
check('E06 chain: each deposit = previous round\u2019s loans', deposits.slice(1).every((d, i) => near(d, loans[i])))

/* primitive: the geometric sum and its three-way split */
const m = 1 / rr
const totalDeposits = initialDeposit * (1 / (1 - 0.9))
const totalReserves = totalDeposits * rr
const totalLoans = totalDeposits - totalReserves
check('E07 total deposits 1,000 \u00d7 1/(1 \u2212 0.9) = 10,000', near(totalDeposits, 10000), String(totalDeposits))
check('E08 loans + reserves close the deposits', near(totalLoans + totalReserves, totalDeposits))
check('E09 total reserves = 10% of 10,000 = 1,000', near(totalReserves, 1000), String(totalReserves))
check('E10 total loans = 9,000', near(totalLoans, 9000), String(totalLoans))
check('E11 multiplier = 1/0.10 = 10', near(m, 10))
check('E12 multiplier consistent with ladder ratio: 1/(1 \u2212 0.9) = 10', near(1 / (1 - 0.9), m))

/* primitive: the leakage honesty — cr = 0.2, rr = 0.1 */
const cr = 0.2
const mRefined = (1 + cr) / (cr + rr)
check('E13 refined multiplier (1 + 0.2)/(0.2 + 0.1) = 4', near(mRefined, 4), String(mRefined))
check('E14 the drain bites: refined 4 < ceiling 10', mRefined < m)
const H = 1000
check('E15 M = 4 \u00d7 1,000 = 4,000 from H = 1,000', near(mRefined * H, 4000), String(mRefined * H))

/* primitive: the reverse multiplier drills */
check('E16 rr 12.5% \u2192 multiplier 8', near(1 / 0.125, 8))
check('E17 rr 12.5%: deposits 1,000 \u00d7 8 = 8,000', near(1000 * (1 / 0.125), 8000))
const m20 = 1 / 0.2
check('E18 rr 20% \u2192 multiplier 5 \u2192 deposits 5,000', near(m20, 5) && near(1000 * m20, 5000), String(m20))

/* primitive: the review census — base 760, adds 25 / 440 / 35 */
const m1Base = 760
const poSavings = 25
const netTimeDeposits = 440
const poRest = 35
const mm1 = m1Base
const mm2 = m1Base + poSavings
const mm3 = m1Base + netTimeDeposits
const mm4 = mm3 + poRest
check('E19 census M1 760 / M2 785 / M3 1,200 / M4 1,235',
  mm1 === 760 && mm2 === 785 && mm3 === 1200 && mm4 === 1235,
  `${mm1} / ${mm2} / ${mm3} / ${mm4}`)
check('E20 census structure: adds 25 / 440 / 35 on the 760 base',
  mm2 - mm1 === 25 && mm3 - mm1 === 440 && mm4 - mm3 === 35)

/* primitive: the bond-price law — coupon 10, price = coupon/rate */
const coupon = 10
const bondPrices = [coupon / 0.10, coupon / 0.125, coupon / 0.08, coupon / 0.05]
check('E21 bond at 10% \u2192 100', near(bondPrices[0], 100))
check('E22 bond at 12.5% \u2192 80', near(bondPrices[1], 80))
check('E23 bond at 8% \u2192 125', near(bondPrices[2], 125))
check('E24 bond at 5% \u2192 200', near(bondPrices[3], 200))
check('E25 bond law: price \u00d7 rate = coupon at all four rates',
  [0.10, 0.125, 0.08, 0.05].every((r) => near((coupon / r) * r, coupon)))

/* primitive: the LM pairs — money market 0.5Y \u2212 50r = 1,000 */
const lmA = 0.5
const lmB = 50
const realMoney = 1000
const lmYs = [2000, 2200, 2400, 2600]
const lmRs = lmYs.map((Y) => (lmA * Y - realMoney) / lmB)
check('E26 LM pairs (2000,0) (2200,2) (2400,4) (2600,6) re-derived',
  near(lmRs[0], 0) && near(lmRs[1], 2) && near(lmRs[2], 4) && near(lmRs[3], 6),
  lmRs.map((r) => r.toFixed(2)).join(' / '))
check('E27 LM slope 0.01', near((lmRs[1] - lmRs[0]) / (lmYs[1] - lmYs[0]), 0.01))
check('E28 at Y = 2,400 the pinned LM gives r = 4', near(lmRs[2], 4))

/* primitive: the corridor geometry — SDF repo \u2212 25 bp, MSF repo + 25 bp
   (the repo level is 2.4\u2019s pin; only the \u00b125 bp geometry is pinned here) */
const floorOffsetBp = -0.25
const ceilOffsetBp = 0.25
check('E29 corridor width 50 bp, symmetric \u00b1 25 bp',
  near((ceilOffsetBp - floorOffsetBp) * 100, 50) && near(Math.abs(floorOffsetBp) * 100, 25) && near(ceilOffsetBp * 100, 25))

/* primitive: the five-function census and the drill census */
const centralBankFunctions = [
  'monopoly of note issue',
  'banker to the government',
  'bankers\u2019 bank + lender of last resort',
  'custodian of foreign-exchange reserves',
  'controller of credit (CRR / SLR / OMO)',
]
check('E30 the central bank\u2019s functions census = 5', centralBankFunctions.length === 5, String(centralBankFunctions.length))
const drillCensus = [2, 3, 3, 3, 2, 2]
check('E31 drill census exactly 2/3/3/3/2/2 = 15',
  JSON.stringify(drillCensus) === JSON.stringify([2, 3, 3, 3, 2, 2]) && drillCensus.reduce((a, b) => a + b, 0) === 15)

/* primitive: the quiz key */
const quizKey = [1, 4, 3, 1, 3]
check('E32 quiz key digits in range, length 5',
  quizKey.length === 5 && quizKey.every((k) => k >= 0 && k <= 4), JSON.stringify(quizKey))

const engineChecks = checks.length

/* ---------------- PIN SECTION (audits the part object + raw source) ---------------- */

const l: Lesson = lessonMacro205
check('P01 identity id', l.id === 'macro-mon-ncert-money-banking')
check('P02 identity number 2.5', l.number === '2.5')
check('P03 identity title verbatim', l.title === 'Introductory Macroeconomics: Money and Banking')
check('P04 prerequisites exactly [macro-mon-rate-ladder]', JSON.stringify(l.prerequisites) === JSON.stringify(['macro-mon-rate-ladder']))
const specSelf = readFileSync(new URL('./spec-macro205.md', import.meta.url), 'utf-8')
const part204 = new URL('./part-macro204.ts', import.meta.url)
const prereqResolves = existsSync(part204)
  ? readFileSync(part204, 'utf-8').includes('macro-mon-rate-ladder')
  : specSelf.includes('macro-mon-rate-ladder')
check('P05 prerequisite resolves (2.4 written or spec-pinned)', prereqResolves)
check('P06 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
check('P07 objectives 4-6', (l.objectives?.length ?? 0) >= 4 && (l.objectives?.length ?? 0) <= 6, String(l.objectives?.length))
check('P08 sources exactly the pinned keys',
  JSON.stringify(l.sources) === JSON.stringify(['ncert-12-macro-leec103', 'rbi-money-supply-measures', 'ugc-net-econ-syllabus']))

const words = countLessonWords(l)
check('P09 word floor >= 6000', words >= 6000, String(words))

const headings = l.blocks.filter((b) => b.kind === 'heading')
check('P10 headings 5-8', headings.length >= 5 && headings.length <= 8, String(headings.length))
const paras = l.blocks.filter((b) => b.kind === 'para')
check('P11 paragraphs 12-20', paras.length >= 12 && paras.length <= 20, String(paras.length))

/* quiz */
const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P12 quiz present (exactly one)', l.blocks.filter((b) => b.kind === 'quiz').length === 1)
check('P13 quiz exactly 5 items', quiz?.items.length === 5)
const key = quiz ? quiz.items.map((it) => it.answer) : []
check('P14 quiz key pinned [1,4,3,1,3]', JSON.stringify(key) === JSON.stringify([1, 4, 3, 1, 3]), JSON.stringify(key))
check('P15 quiz options exactly 5 each', !!quiz && quiz.items.every((it) => it.options.length === 5))
check('P16 quiz explain covers the wrong options',
  !!quiz && quiz.items.every((it) => it.explain.length >= 120 && (it.explain.match(/option/gi) ?? []).length >= 4))
const quizPlain = !!quiz && quiz.items.every((it) => {
  const stripped = [it.q, ...it.options, it.explain].map((s) => s.replace(/\$[^$]*\$/g, ' M '))
  return stripped.every((s) => !s.includes('^') && !/(?<!\\)\\[a-zA-Z]/.test(s))
})
check('P17 quiz strings plain (no caret, no lone TeX)', quizPlain)

/* exercises */
const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const counts = sets.map((s) => s.questions.length)
check('P18 exercises present (exactly one)', l.blocks.filter((b) => b.kind === 'exercises').length === 1)
check('P19 exercise census 2/3/3/3/2/2', JSON.stringify(counts) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(counts))
check('P20 exercise levels L1..L6 in order', JSON.stringify(sets.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']))
const allQs = sets.flatMap((s) => s.questions)
check('P21 every solution a 4-6 line array', allQs.every((q) => Array.isArray(q.solution) && q.solution.length >= 4 && q.solution.length <= 6))
check('P22 every question carries an answer string', allQs.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
check('P23 Cengage chain: Hence terminal in every solution', allQs.every((q) => Array.isArray(q.solution) && q.solution.some((s) => /^hence/i.test(s.trim()))))
check('P24 every question has a q string', allQs.every((q) => typeof q.q === 'string' && q.q.length > 0))
const qsWithFigs = allQs.filter((q) => (q.figures?.length ?? 0) > 0)
check('P25 >= 6 of the 15 questions carry figures', qsWithFigs.length >= 6, String(qsWithFigs.length))
check('P26 every exercise figure svg carries aria-label', qsWithFigs.every((q) => (q.figures ?? []).every((f) => f.svg.includes('aria-label="'))))

/* pinned exercise answers, found where the spec pins them */
const solJoin = (q: { solution: string | string[] }): string => (Array.isArray(q.solution) ? q.solution.join(' ') : q.solution)
const findQ = (needle: string) => allQs.find((q) => q.q.includes(needle))
const qRound = findQ('round 3\u2019s deposit')
check('P27 ladder-round drill: 810 and 656.1',
  !!qRound && (solJoin(qRound) + ' ' + (qRound.answer ?? '')).includes('810') && (solJoin(qRound) + ' ' + (qRound.answer ?? '')).includes('656.1'))
const qSum = findQ('Sum the pinned ladder')
check('P28 ladder-sum drill: 10,000 / 9,000 / 1,000',
  !!qSum && ['10,000', '9,000', '1,000'].every((n) => (solJoin(qSum) + ' ' + (qSum.answer ?? '')).includes(n)))
const qRev = findQ('12.5%')
check('P29 reverse multiplier drill: 8 and 8,000',
  !!qRev && (solJoin(qRev) + ' ' + (qRev.answer ?? '')).includes('8,000') && /\b8\b/.test(solJoin(qRev)))
const qLeak = findQ('cash-drain ratio cr = 0.2')
check('P30 leakage drill: 4 and 4,000',
  !!qLeak && /\b4\b/.test(solJoin(qLeak)) && (solJoin(qLeak) + ' ' + (qLeak.answer ?? '')).includes('4,000'))
const qSeed = findQ('20%')
check('P31 ladder-seed drill: multiplier 5, deposits 5,000',
  !!qSeed && /\b5\b/.test(solJoin(qSeed)) && (solJoin(qSeed) + ' ' + (qSeed.answer ?? '')).includes('5,000'))
const qCensus = findQ('Re-run the census')
check('P32 M-census re-run drill: 760 + 440 = 1,200',
  !!qCensus && (solJoin(qCensus) + ' ' + (qCensus.answer ?? '')).includes('1,200') && (solJoin(qCensus) + ' ' + (qCensus.answer ?? '')).includes('440'))
const qBond = findQ('coupon of 10 forever')
check('P33 bond re-run drill: 80 at 12.5%', !!qBond && (solJoin(qBond) + ' ' + (qBond.answer ?? '')).includes('80'))
const qLM = findQ('Y = 2,400')
check('P34 LM re-run drill: r = 4', !!qLM && (solJoin(qLM) + ' ' + (qLM.answer ?? '')).includes('r = 4'))

/* figures */
const bodyFigBlocks = l.blocks.filter((b) => b.kind === 'figure')
let solFigs = 0
for (const b of l.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
check('P35 body figures 4-5', bodyFigBlocks.length >= 4 && bodyFigBlocks.length <= 5, String(bodyFigBlocks.length))
check('P36 every body figure caption starts "Figure "', bodyFigBlocks.every((b) => b.kind === 'figure' && b.caption.startsWith('Figure ')))
check('P37 every body figure caption numbered "Figure N \u00b7 "', bodyFigBlocks.every((b) => b.kind === 'figure' && /^Figure \d+ \u00b7 /.test(b.caption)))
check('P38 solution figures >= 3', solFigs >= 3, String(solFigs))

/* craft floors */
const termsBlocks = l.blocks.filter((b) => b.kind === 'terms')
check('P39 terms 1-2 blocks, 4-6 entries each', termsBlocks.length >= 1 && termsBlocks.length <= 2 && termsBlocks.every((t) => t.items.length >= 4 && t.items.length <= 6), String(termsBlocks.map((t) => t.items.length)))
check('P40 tables 1-2', l.blocks.filter((b) => b.kind === 'table').length >= 1 && l.blocks.filter((b) => b.kind === 'table').length <= 2)
const examples = l.blocks.filter((b) => b.kind === 'example')
check('P41 examples 1-2 with >= 4 steps', examples.length >= 1 && examples.length <= 2 && examples.every((e) => e.steps.length >= 4))
const tones = new Set<string>()
for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
check('P42 callout tones definition+exam+warn+insight all present', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
check('P43 callouts at most 4', l.blocks.filter((b) => b.kind === 'callout').length <= 4)
const derivations = l.blocks.filter((b) => b.kind === 'derivation')
check('P44 derivation >= 1 with >= 4 steps', derivations.length >= 1 && derivations.every((d) => d.steps.length >= 4))
const formulas = l.blocks.filter((b) => b.kind === 'formula')
check('P45 formulas >= 2', formulas.length >= 2, String(formulas.length))
const lists = l.blocks.filter((b) => b.kind === 'list')
check('P46 the Cengage roman list present', lists.length >= 1 && lists.every((li) => li.marker === 'roman'))
check('P47 no image / algorithm blocks (hygiene law 7)', l.blocks.every((b) => b.kind !== 'image' && b.kind !== 'algorithm'))
check('P48 derivation result renders RichText $...$', derivations.every((d) => d.result.includes('$')))

/* hygiene scans on the RAW SOURCE */
const src = readFileSync(new URL('./part-macro205.ts', import.meta.url), 'utf-8')

const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
check('P49 no retired hexes', retired.every((h) => !src.includes(h)))
const blue = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca', '#60a5fa']
check('P50 no blue/indigo hexes', blue.every((h) => !src.includes(h)))
const allowed = ['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#1c1917', '#fffdf5']
const rawHexes = [...new Set((src.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((h) => h.toLowerCase()))]
check('P51 palette subset law (raw source)', rawHexes.every((h) => allowed.includes(h)), rawHexes.join(','))

/* strip $...$ spans before scanning for carets and lone TeX backslashes */
const noMath = src.replace(/\$[^$]*\$/g, ' M ')
check('P52 no caret outside $...$', !noMath.includes('^'))
const lone = (noMath.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
check('P53 no lone backslash-letter outside $...$', lone.length === 0 && badU.length === 0, [...lone.slice(0, 4), ...badU.slice(0, 2)].join(' '))

const allowedNonAscii = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u2192', '\u2212', '\u2026', '\u201c', '\u201d', '\u00b1', '\u2081', '\u2082', '\u2083', '\u2084'])
const badChars = [...new Set([...src].filter((c) => c.charCodeAt(0) > 126 && !allowedNonAscii.has(c)))]
check('P54 no emoji / unlisted non-ASCII', badChars.length === 0, badChars.map((c) => `U+${c.charCodeAt(0).toString(16)}`).join(','))

check('P55 no undefined string', !src.includes('undefined'))
check('P56 no placeholders or console.log in part', !/TODO|XXX|FIXME|\u3010|console\.log/.test(src))

/* hygiene scans on the RENDERED svgs (lesson object) */
const allSvgs: string[] = []
for (const b of l.blocks) {
  if (b.kind === 'figure') allSvgs.push(b.svg)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) allSvgs.push(f.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) allSvgs.push(f.svg)
}
const svgTexts = allSvgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((mm) => mm[1]))
check('P57 rendered svg text plain (no $ no TeX)', svgTexts.length > 0 && svgTexts.every((t) => !/[$\\]/.test(t)), svgTexts.find((t) => /[$\\]/.test(t)) ?? '')
check('P58 rendered svg text: no hyphen-minus before a digit', svgTexts.every((t) => !/-\d/.test(t)), svgTexts.find((t) => /-\d/.test(t)) ?? '')
check('P59 rendered svg text: no bare " - " between digits', svgTexts.every((t) => !/\d - \d/.test(t)))
const fontSizes = allSvgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((mm) => Number(mm[1])))
check('P60 rendered svg font sizes >= 10.5', fontSizes.length > 0 && fontSizes.every((f) => f >= 10.5), String(Math.min(...fontSizes)))
const svgTags = allSvgs.flatMap((s) => [...s.matchAll(/<svg\s[^>]*>/g)].map((mm) => mm[0]))
check('P61 every rendered svg has viewBox', svgTags.length === allSvgs.length && svgTags.every((s) => /viewBox="/.test(s)), String(allSvgs.length))
check('P62 every rendered svg has role="img" + aria-label', svgTags.every((s) => /role="img"/.test(s) && /aria-label="/.test(s)))
check('P63 no caret in any aria-label', svgTags.every((s) => !s.includes('^')))
const svgHexes = [...new Set(allSvgs.flatMap((s) => [...s.matchAll(/(?:fill|stroke)="(#[0-9a-fA-F]{6})"/g)].map((mm) => mm[1].toLowerCase())))]
check('P64 palette subset law (rendered svg)', svgHexes.every((h) => allowed.includes(h)), svgHexes.join(','))
const badgeRadii = allSvgs.flatMap((s) => [...s.matchAll(/<circle\b[^>]*>/g)].map((mm) => mm[0]).filter((t) => t.includes('#fef3c7'))).map((t) => Number((t.match(/r="([0-9.]+)"/) ?? [])[1] ?? 0)).filter((r) => r > 0)
check('P65 badge discs >= 10.5 units wide (r >= 5.25)', badgeRadii.length > 0 && badgeRadii.every((r) => r >= 5.25), badgeRadii.join(','))
check('P66 badge digit ink dark on light disc', src.includes('#1c1917') && src.includes('macro2EBadge'))

/* id-uniqueness across the sibling part files: no sibling claims this lesson id */
const siblingParts = readdirSync(new URL('.', import.meta.url), 'utf-8').filter((f) => /^part-macro\d+\.ts$/.test(f) && f !== 'part-macro205.ts')
const idClash = siblingParts.some((f) => readFileSync(new URL(`./${f}`, import.meta.url), 'utf-8').includes('macro-mon-ncert-money-banking'))
check('P67 lesson id unused in sibling part files', !idClash, siblingParts.join(',') || 'none written yet')

/* ---------------- verdict ---------------- */
const fails = checks.filter((c) => !c.ok)
const passCount = checks.length - fails.length
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  \u2014 ${c.detail}` : ''}`)
console.log(`engine checks: ${engineChecks}  pin checks: ${checks.length - engineChecks}  total: ${checks.length}`)
if (fails.length > 0) {
  console.log(`\nFAILS (${fails.length}):`)
  for (const f of fails) console.log(`  ${f.name} \u2014 ${f.detail}`)
  console.log(`ENGINE: ${passCount} PASS / ${fails.length} FAIL`)
  process.exit(1)
}
console.log(`\nwords (countLessonWords): ${words}`)
console.log(`figures: body ${bodyFigBlocks.length} / solution ${solFigs} (questions carrying figures: ${qsWithFigs.length})`)
console.log(`ENGINE: ${passCount} PASS / 0 FAIL`)
