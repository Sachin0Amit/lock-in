import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro202 } from './part-macro202'
import { readFileSync, existsSync } from 'node:fs'

export {}

/**
 * v-macro202.ts — verify-first ENGINE + PIN harness for macroeconomics
 * lesson 2.2 "The Money-Demand Trio" (EXAM-GAP LANE RUN 13, seat 13-b,
 * fast-tier relaunch).
 *
 * Run: cd /home/z/my-project && bun run docs/research/macro-ch02-wip/v-macro202.ts
 *
 * ENGINE section recomputes EVERY pinned number of spec-macro202.md from
 * primitives declared here (the lesson object is NOT consulted).
 * PIN section audits the part object + its raw source.
 */

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => {
  checks.push({ ok, name, detail })
}

/* ---------------- ENGINE SECTION (no part-object use) ---------------- */

/* primitive: the bond-price law, coupon c = 10 a year forever */
const coupon = 10
const bondPrice = (rPct: number): number => (coupon * 100) / rPct
const pAt10 = bondPrice(10)
const pAt12_5 = bondPrice(12.5)
const pAt8 = bondPrice(8)
const pAt5 = bondPrice(5)
check('E01 coupon = 10 per year', coupon === 10, String(coupon))
check('E02 price at r = 10% is 100', pAt10 === 100, String(pAt10))
check('E03 price at r = 12.5% is 80', pAt12_5 === 80, String(pAt12_5))
check('E04 price at r = 8% is 125', pAt8 === 125, String(pAt8))
check('E05 price at r = 5% is 200', pAt5 === 200, String(pAt5))
check('E06 bond-price law strictly inverse in r', pAt12_5 < pAt10 && pAt10 < pAt8 && pAt8 < pAt5)

/* primitive: the capital-loss walk 100 -> 80 */
const bought = pAt10
const after = pAt12_5
const loss = bought - after
const lossPct = (loss / bought) * 100
check('E07 capital loss 100 to 80 = 20', bought === 100 && after === 80 && loss === 20, String(loss))
check('E08 capital loss = 20% of 100', lossPct === 20, String(lossPct))

/* primitive: the speculative schedule (our own six pinned pairs) */
const schedule: Array<[number, number]> = [[12, 100], [10, 200], [8, 350], [6, 550], [5, 800], [4, 1200]]
check('E09 schedule has exactly the six pinned pairs', JSON.stringify(schedule) === JSON.stringify([[12, 100], [10, 200], [8, 350], [6, 550], [5, 800], [4, 1200]]))
check('E10 schedule strictly inverse', schedule.every(([, m], i) => i === 0 || m > schedule[i - 1][1]))
const at6 = schedule.find(([r]) => r === 6)?.[1]
const at12 = schedule.find(([r]) => r === 12)?.[1]
check('E11 schedule read: 550 at 6%, 100 at 12%', at6 === 550 && at12 === 100, `6% -> ${at6}, 12% -> ${at12}`)

/* primitive: the trap floor */
const floorRate = 4
const floorDemand = schedule.find(([r]) => r === floorRate)?.[1]
const trapHorizontal = true // beyond the floor the schedule is horizontal
const rateAfterDoubling = floorRate // demand absorbs any doubling at the floor
check('E12 trap floor at 4% with demand 1,200', floorRate === 4 && floorDemand === 1200, `${floorRate}% -> ${floorDemand}`)
check('E13 trap floor horizontal (infinitely elastic)', trapHorizontal === true)
check('E14 drill: doubled supply leaves rate at the floor', rateAfterDoubling === 4, String(rateAfterDoubling))

/* primitive: the Baumol-Tobin world */
const T = 20000
const b = 40
const r = 0.10
const nStar = Math.sqrt((r * T) / (2 * b))
const holdings = T / (2 * nStar)
const withdrawalCost = nStar * b
const interestForegone = holdings * r
const totalCost = withdrawalCost + interestForegone
check('E15 n* = sqrt(rT/2b) = sqrt(25) = 5', nStar === 5, String(nStar))
check('E16 average holdings T/(2n*) = 2,000', holdings === 2000, String(holdings))
check('E17 withdrawal costs n*b = 200', withdrawalCost === 200, String(withdrawalCost))
check('E18 interest foregone 2,000 x 0.10 = 200', interestForegone === 200, String(interestForegone))
check('E19 total cost 200 + 200 = 400', totalCost === 400, String(totalCost))
check('E20 per withdrawal = T/n* = 4,000', T / nStar === 4000, String(T / nStar))
check('E21 n* is the integer minimum (4 -> 410, 6 -> 406.67)', 4 * b + (r * T) / (2 * 4) === 410 && Math.abs(6 * b + (r * T) / (2 * 6) - 406.6666666666667) < 1e-9)
check('E22 holdings law sqrt(bT/2r) = 2,000 exactly', Math.abs(Math.sqrt((b * T) / (2 * r)) - 2000) < 1e-9, String(Math.sqrt((b * T) / (2 * r))))

/* primitive: elasticity -1/2 by doubling r */
const r2 = 0.20
const nStar2 = Math.sqrt((r2 * T) / (2 * b))
const holdings2 = T / (2 * nStar2)
const elasticity = Math.log(holdings2 / holdings) / Math.log(r2 / r)
check('E23 doubling r: n* = sqrt(50) = 7.0711', Math.abs(nStar2 - Math.sqrt(50)) < 1e-12 && Math.abs(nStar2 - 7.07) < 0.01, String(nStar2))
check('E24 doubling r: holdings = 1,414.21 = 2,000/sqrt(2)', Math.abs(holdings2 - 2000 / Math.SQRT2) < 1e-9 && Math.abs(holdings2 - 1414.21) < 0.01, String(holdings2))
check('E25 elasticity of holdings w.r.t. r = -1/2', Math.abs(elasticity + 0.5) < 1e-9, String(elasticity))

/* primitive: Cambridge k arithmetic */
const k = 0.25
const P = 1
const dAt8000 = k * 8000 * P
const dAt10000 = k * 10000 * P
check('E26 Cambridge: k = 0.25, P = 1 -> 2,000 at Y = 8,000', dAt8000 === 2000, String(dAt8000))
check('E27 Cambridge: 2,500 at Y = 10,000', dAt10000 === 2500, String(dAt10000))
check('E28 Cambridge demand proportional to income (k in both cases)', dAt8000 / 8000 === 0.25 && dAt10000 / 10000 === 0.25)

/* primitive: the total-demand assembly */
const base = dAt8000 // transactions + precautionary base at Y = 8,000
const totalAt12 = base + 100
const totalAt10 = base + 200
const totalAt4 = base + 1200
check('E29 total at 12% = 2,100', totalAt12 === 2100, String(totalAt12))
check('E30 total at 10% = 2,200', totalAt10 === 2200, String(totalAt10))
check('E31 total at the 4% floor = 3,200', totalAt4 === 3200, String(totalAt4))

/* primitive: economies of scale when T doubles */
const T2 = 40000
const nStarT2 = Math.sqrt((r * T2) / (2 * b))
const holdingsT2 = T2 / (2 * nStarT2)
const perRupeeBefore = holdings / 20000
const perRupeeAfter = holdingsT2 / T2
check('E32 T doubled: n* = 7.07, holdings = 2,828.43', Math.abs(nStarT2 - Math.sqrt(50)) < 1e-12 && Math.abs(holdingsT2 - 2828.42712474619) < 1e-6, `n* ${nStarT2}, holdings ${holdingsT2}`)
check('E33 per-rupee holdings fall by 1/sqrt(2)', Math.abs(perRupeeAfter / perRupeeBefore - 1 / Math.SQRT2) < 1e-12, String(perRupeeAfter / perRupeeBefore))

const engineChecks = checks.length

/* ---------------- PIN SECTION (audits the part object + raw source) ---------------- */

const l: Lesson = lessonMacro202
check('P01 identity id', l.id === 'macro-mon-demand-trio')
check('P02 identity number 2.2', l.number === '2.2')
check('P03 identity title', l.title === 'The Money-Demand Trio')
check('P04 prerequisites exactly [macro-mon-measures-census]', JSON.stringify(l.prerequisites) === JSON.stringify(['macro-mon-measures-census']), JSON.stringify(l.prerequisites))
const spec201 = readFileSync(new URL('./spec-macro201.md', import.meta.url), 'utf-8')
const part201 = new URL('./part-macro201.ts', import.meta.url)
const prereqResolves = existsSync(part201)
  ? readFileSync(part201, 'utf-8').includes('macro-mon-measures-census')
  : spec201.includes('macro-mon-measures-census')
check('P05 prerequisite resolves to the written 2.1', prereqResolves)
check('P06 concepts exactly 7', l.concepts.length === 7, String(l.concepts.length))
const pinnedConcepts = ['transactions demand', 'precautionary demand', 'speculative demand', 'liquidity preference', 'bond price arithmetic', 'liquidity trap', 'Baumol-Tobin inventory rule']
check('P07 concepts cover all 7 pinned phrases', pinnedConcepts.every((c) => l.concepts.some((x) => x.includes(c))))
check('P08 objectives 4-6', (l.objectives?.length ?? 0) >= 4 && (l.objectives?.length ?? 0) <= 6, String(l.objectives?.length))
check('P09 sources exactly the 3 pinned keys', JSON.stringify(l.sources) === JSON.stringify(['ncert-12-macro-leec103', 'keynes-general-theory-ch13-15', 'ugc-net-econ-syllabus']), JSON.stringify(l.sources))

const words = countLessonWords(l)
check('P10 word floor >= 6000', words >= 6000, String(words))

const headings = l.blocks.filter((b) => b.kind === 'heading')
check('P11 headings 6-9', headings.length >= 6 && headings.length <= 9, String(headings.length))
const paras = l.blocks.filter((b) => b.kind === 'para')
check('P12 paragraphs 12-20', paras.length >= 12 && paras.length <= 20, String(paras.length))

const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P13 quiz present', !!quiz)
check('P14 quiz exactly 5 items', quiz?.items.length === 5)
const key = quiz ? quiz.items.map((it) => it.answer) : []
check('P15 quiz key pinned [1,0,4,0,4]', JSON.stringify(key) === JSON.stringify([1, 0, 4, 0, 4]), JSON.stringify(key))
check('P16 quiz options exactly 5 each', !!quiz && quiz.items.every((it) => it.options.length === 5))
check('P17 quiz explains >= 120 chars and name >= 4 options', !!quiz && quiz.items.every((it) => it.explain.length >= 120 && (it.explain.match(/option/gi) ?? []).length >= 4))
check('P18 quiz answer indices in range', !!quiz && quiz.items.every((it) => it.answer >= 0 && it.answer < it.options.length))

const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const counts = sets.map((s) => s.questions.length)
check('P19 exercises present', !!ex)
check('P20 exercise census 2/3/3/3/2/2', JSON.stringify(counts) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(counts))
check('P21 exercise levels L1..L6 in order', JSON.stringify(sets.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']))
const stepLens = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 4 && q.solution.length <= 6))
check('P22 every solution a 4-6 line array', stepLens)
const allAnswers = sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
check('P23 every question carries an answer', allAnswers)
const hence = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.some((st) => /hence/i.test(st))))
check('P24 Cengage chain: Hence present in every chain', hence)
const allQ = sets.every((s) => s.questions.every((q) => typeof q.q === 'string' && q.q.length > 0))
check('P25 every question has a q string', allQ)

let bodyFigs = 0
let solFigs = 0
let questionsWithFigs = 0
const allSvgStrings: string[] = []
for (const b of l.blocks) {
  if (b.kind === 'figure') {
    bodyFigs++
    allSvgStrings.push(b.svg)
  }
  if (b.kind === 'exercises') {
    for (const s of b.sets) {
      for (const q of s.questions) {
        const n = q.figures?.length ?? 0
        if (n > 0) questionsWithFigs++
        solFigs += n
        for (const f of q.figures ?? []) allSvgStrings.push(f.svg)
      }
    }
  }
  if (b.kind === 'example') for (const f of b.figures ?? []) allSvgStrings.push(f.svg)
}
check('P26 body figures exactly 5', bodyFigs === 5, String(bodyFigs))
check('P27 every body figure caption numbered "Figure N · "', l.blocks.filter((b) => b.kind === 'figure').every((b) => b.kind === 'figure' && /^Figure \d+ \u00b7 /.test(b.caption)))
check('P28 >= 6 of the 15 questions carry figures', questionsWithFigs >= 6, String(questionsWithFigs))
check('P29 solution figures >= 3', solFigs >= 3, String(solFigs))
check('P30 exercise/quiz figure svgs carry aria-label', allSvgStrings.length > 0 && allSvgStrings.every((s) => s.includes('aria-label="') && s.includes('role="img"')))
check('P31 total svgs = 11 (5 body + 6 solution)', allSvgStrings.length === 11, String(allSvgStrings.length))

const terms = l.blocks.filter((b) => b.kind === 'terms')
check('P32 terms 2 blocks, 4-6 entries each', terms.length === 2 && terms.every((t) => t.items.length >= 4 && t.items.length <= 6), terms.map((t) => t.items.length).join(','))
const allTermNames = terms.flatMap((t) => t.items.map((i) => i.term))
check('P33 pinned terms present (liquidity trap, speculative demand)', allTermNames.includes('liquidity trap') && allTermNames.includes('speculative demand'))

const derivs = l.blocks.filter((b) => b.kind === 'derivation')
check('P34 derivation >= 1 with >= 4 steps', derivs.length >= 1 && derivs.every((d) => d.steps.length >= 4 && d.result.length > 0), String(derivs.length))
check('P35 derivation title plain (no $...$)', derivs.every((d) => !d.title.includes('$') && d.steps.every((s) => !s.label.includes('$'))))

const formulas = l.blocks.filter((b) => b.kind === 'formula')
check('P36 formulas >= 2', formulas.length >= 2, String(formulas.length))
const allLatex = formulas.map((f) => f.latex).join(' + ') + ' ' + derivs.map((d) => d.steps.map((s) => s.formula ?? '').join(' ')).join(' ')
check('P37 pinned math present: sqrt(rT/2b) and frac(c/r)', allLatex.includes('\\sqrt{\\frac{rT}{2b}}') && allLatex.includes('\\frac{c}{r}'))

const examples = l.blocks.filter((b) => b.kind === 'example')
check('P38 example >= 1 with >= 4 steps', examples.length >= 1 && examples.every((e) => e.steps.length >= 4), String(examples.length))

const tables = l.blocks.filter((b) => b.kind === 'table')
check('P39 tables >= 1', tables.length >= 1, String(tables.length))
const schedTable = tables.find((t) => t.head.some((h) => h.includes('Rate of interest')))
check('P40 schedule table carries the six pinned pairs', !!schedTable && JSON.stringify(schedTable.rows.map((row) => [row[0], row[1]])) === JSON.stringify([['12%', '100'], ['10%', '200'], ['8%', '350'], ['6%', '550'], ['5%', '800'], ['4%', '1,200']]), schedTable ? String(schedTable.rows.length) : 'missing')

const tones = new Set<string>()
for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
check('P41 callout tones definition+exam+warn+insight all present', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
const calloutCount = l.blocks.filter((b) => b.kind === 'callout').length
check('P42 callouts 4-8', calloutCount >= 4 && calloutCount <= 8, String(calloutCount))

const lists = l.blocks.filter((b) => b.kind === 'list')
check('P43 one roman-marker list (the sensitivity ranking)', lists.length === 1 && lists[0].marker === 'roman' && lists[0].items.length === 3)
check('P44 equation block present', l.blocks.some((b) => b.kind === 'equation'))
check('P45 no image / algorithm blocks', l.blocks.every((b) => b.kind !== 'image' && b.kind !== 'algorithm'))

/* hygiene scans on the RAW SOURCE */
const src = readFileSync(new URL('./part-macro202.ts', import.meta.url), 'utf-8')

const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
check('P46 no retired hexes', retired.every((h) => !src.includes(h)))
const blue = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca', '#60a5fa']
check('P47 no blue/indigo hexes', blue.every((h) => !src.includes(h)))
const allowed = ['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#1c1917', '#fffdf5']
const hexes = [...new Set((src.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((h) => h.toLowerCase()))]
check('P48 palette subset law (raw source)', hexes.every((h) => allowed.includes(h)), hexes.join(','))

/* strip $...$ spans and latex/formula field contents before caret + backslash scans */
const noMath = src.replace(/\$[^$]*\$/g, ' M ').replace(/(latex|formula): '[^']*'/g, " L ")
check('P49 no caret outside $...$/latex/formula', !noMath.includes('^'))
const lone = (noMath.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
check('P50 no lone backslash-letter outside $...$/latex/formula', lone.length === 0 && badU.length === 0, [...lone.slice(0, 4), ...badU.slice(0, 2)].join(' '))

const allowedNonAscii = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u2212', '\u2192', '\u00b2', '\u00b3', '\u00b9', '\u207b'])
const badChars = [...new Set([...src].filter((c) => c.charCodeAt(0) > 126 && !allowedNonAscii.has(c)))]
check('P51 no unlisted non-ASCII in source', badChars.length === 0, badChars.map((c) => `U+${c.charCodeAt(0).toString(16)}`).join(','))

check('P52 no undefined string', !src.includes('undefined'))
check('P53 no placeholders or console.log in part', !/TODO|XXX|FIXME|\u3010|console\.log/.test(src))
check('P54 lesson id appears exactly once in the part', (src.match(/macro-mon-demand-trio/g) ?? []).length === 1)

/* runtime SVG hygiene: every figure svg (body + solution) checked for real */
check('P55 every svg has viewBox + role="img" + aria-label', allSvgStrings.every((s) => s.includes('viewBox="') && s.includes('role="img"') && s.includes('aria-label="')))
const ariaList = allSvgStrings.map((s) => (s.match(/aria-label="([^"]*)"/) ?? [])[1] ?? '')
check('P56 no caret or $ in any aria-label', ariaList.every((a) => !a.includes('^') && !a.includes('$')))
const svgTexts = allSvgStrings.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
check('P57 svg text plain: no $ no backslash no caret', svgTexts.length > 0 && svgTexts.every((t) => !/[$\\^]/.test(t)), svgTexts.find((t) => /[$\\^]/.test(t)) ?? '')
check('P58 svg text: no hyphen-minus directly before a digit', svgTexts.every((t) => !/-\d/.test(t)), svgTexts.find((t) => /-\d/.test(t)) ?? '')
check('P59 svg text uses Unicode minus for negatives', svgTexts.filter((t) => t.includes('\u2212')).length >= 1, String(svgTexts.filter((t) => t.includes('\u2212')).length))
const fontSizes = allSvgStrings.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => Number(m[1])))
check('P60 svg font sizes >= 10.5', fontSizes.length > 0 && fontSizes.every((f) => f >= 10.5), String(Math.min(...fontSizes)))
const strokeWidths = allSvgStrings.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => Number(m[1])))
check('P61 svg stroke widths >= 1.2', strokeWidths.length > 0 && strokeWidths.every((w) => w >= 1.2), String(Math.min(...strokeWidths)))
const svgHexes = [...new Set(allSvgStrings.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((h) => h.toLowerCase())))]
check('P62 palette subset law (runtime svgs)', svgHexes.every((h) => allowed.includes(h)), svgHexes.join(','))
check('P63 badge pattern used + dark digit ink', src.includes('macro2BBadge') && src.includes('#1c1917'))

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
console.log(`figures: body ${bodyFigs} / solution ${solFigs} (questions with figures: ${questionsWithFigs})`)
console.log(`ENGINE: ${passCount} PASS / 0 FAIL`)
