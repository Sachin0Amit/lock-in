/* ================================================================
   v-anat701 — engine harness for seat A (anatomy lesson 7.1)
   Recomputes EVERY pinned number of BRIEF-anat701 section (A) from
   primitives with plain arithmetic (imports nothing for the numbers),
   then audits the lesson object + the raw part source (PIN section).
   Exits 1 on any fail.
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch07-wip/v-anat701.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat701 } from './part-anat701'
import { countLessonWords, type Lesson } from '../../../src/data/library/types'

let pass = 0
let fail = 0
const fails: string[] = []
function check(name: string, ok: boolean, detail?: string): void {
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${detail && !ok ? '  -- ' + detail : ''}`)
  if (ok) pass++
  else {
    fail++
    fails.push(name + (detail ? ' :: ' + detail : ''))
  }
}

/* ---------------- ENGINE — recompute every pinned number from primitives ---------------- */
const ENGINE_DIPLOID = 46
const ENGINE_PAIRS = 23
const ENGINE_HAPLOID = ENGINE_DIPLOID / 2
const ENGINE_SPERM_LO = 200
const ENGINE_SPERM_HI = 300
const ENGINE_OO_BIRTH = 2_000_000
const ENGINE_OO_PUBERTY = 400_000
const ENGINE_OO_OVULATED = 400
const ENGINE_PUBERTY_SHARE = ENGINE_OO_PUBERTY / ENGINE_OO_BIRTH
const ENGINE_OVULATED_SHARE = ENGINE_OO_OVULATED / ENGINE_OO_PUBERTY
const ENGINE_OVULATED_PERCENT = ENGINE_OVULATED_SHARE * 100
const ENGINE_FERTILISATION_SITE = 'ampulla of the uterine tube'
const ENGINE_MORULA_DAY = 3
const ENGINE_MORULA_CELLS_LO = 12
const ENGINE_MORULA_CELLS_HI = 16
const ENGINE_BLAST_DAY = 5
const ENGINE_IMPL_BEGIN_LO = 6
const ENGINE_IMPL_BEGIN_HI = 7
const ENGINE_IMPL_BEGIN_MID = (ENGINE_IMPL_BEGIN_LO + ENGINE_IMPL_BEGIN_HI) / 2
const ENGINE_IMPL_DONE_LO = 11
const ENGINE_IMPL_DONE_HI = 12
const ENGINE_IMPL_DONE_MID = (ENGINE_IMPL_DONE_LO + ENGINE_IMPL_DONE_HI) / 2
const ENGINE_IMPL_SPAN = ENGINE_IMPL_DONE_MID - ENGINE_IMPL_BEGIN_MID
const ENGINE_TROPHO_LAYERS = ['cytotrophoblast', 'syncytiotrophoblast']
const ENGINE_DISC_LAYERS = ['epiblast', 'hypoblast']
const ENGINE_CAVITIES = ['amniotic cavity', 'yolk sac']
const ENGINE_WEEK2_CENSUS = ENGINE_TROPHO_LAYERS.length + ENGINE_DISC_LAYERS.length + ENGINE_CAVITIES.length
const ENGINE_STREAK_DAY = 15
const ENGINE_GERM_LAYERS = ['ectoderm', 'mesoderm', 'endoderm']
const ENGINE_PLATE_DAY = 18
const ENGINE_FUSION_DAY = 22
const ENGINE_ROSTRAL_CLOSE = 25
const ENGINE_CAUDAL_LO = 27
const ENGINE_CAUDAL_HI = 28
const ENGINE_CAUDAL_MID = (ENGINE_CAUDAL_LO + ENGINE_CAUDAL_HI) / 2
const ENGINE_CLOSURE_SPREAD = ENGINE_CAUDAL_MID - ENGINE_ROSTRAL_CLOSE
const ENGINE_SOMITE_START = 20
const ENGINE_SOMITE_RATE = 3
const ENGINE_SOMITE_REGIONS = [4, 8, 12, 5, 5]
const ENGINE_SOMITE_PRECOC = ENGINE_SOMITE_REGIONS.reduce((a, b) => a + b, 0)
const ENGINE_SOMITE_COCC_LO = 8
const ENGINE_SOMITE_COCC_HI = 10
const ENGINE_SOMITE_LO = ENGINE_SOMITE_PRECOC + ENGINE_SOMITE_COCC_LO
const ENGINE_SOMITE_HI = ENGINE_SOMITE_PRECOC + ENGINE_SOMITE_COCC_HI
const ENGINE_NTD_PER_1000 = 1
const ENGINE_NTD_RATE = ENGINE_NTD_PER_1000 / 1000
const ENGINE_FAILURE_MAP = { rostral: 'anencephaly', caudal: 'spina bifida (myelomeningocele)' }
const ENGINE_MRC_YEAR = 1991
const ENGINE_MRC_DOSE_MG = 4
const ENGINE_MRC_DOSE_UG = ENGINE_MRC_DOSE_MG * 1000
const ENGINE_PUBLIC_DOSE_UG = 400
const ENGINE_DOSE_RATIO = ENGINE_MRC_DOSE_UG / ENGINE_PUBLIC_DOSE_UG
const ENGINE_MRC_REDUCTION = 0.72
const ENGINE_PUBLIC_REDUCTION = 0.70
const ENGINE_QUIZ_KEY = [1, 3, 0, 0, 2]
const ENGINE_CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const ENGINE_BODY_FIGS = 4
const ENGINE_SOL_FIGS = 3
const ENGINE_WORD_FLOOR = 6000

check('E01 · diploid 46 = 23 pairs (23 x 2 recomputes)', ENGINE_DIPLOID === ENGINE_PAIRS * 2, `${ENGINE_DIPLOID}`)
check('E02 · the halving law: gametes carry 46 / 2 = 23 chromosomes', ENGINE_HAPLOID === 23 && ENGINE_HAPLOID === ENGINE_PAIRS, `${ENGINE_HAPLOID}`)
check('E03 · sperm register 200 to 300 million per ejaculate brackets the classic 250', ENGINE_SPERM_LO <= 250 && 250 <= ENGINE_SPERM_HI, `${ENGINE_SPERM_LO} to ${ENGINE_SPERM_HI}`)
check('E04 · the oocyte pool at birth is about 2,000,000', ENGINE_OO_BIRTH === 2_000_000, `${ENGINE_OO_BIRTH}`)
check('E05 · the oocyte pool at puberty is about 400,000', ENGINE_OO_PUBERTY === 400_000, `${ENGINE_OO_PUBERTY}`)
check('E06 · the puberty share recomputes 400,000 / 2,000,000 = 0.20', Math.abs(ENGINE_PUBERTY_SHARE - 0.20) < 1e-9, `${ENGINE_PUBERTY_SHARE}`)
check('E07 · about 400 oocytes ovulate in a lifetime', ENGINE_OO_OVULATED === 400, `${ENGINE_OO_OVULATED}`)
check('E08 · the ovulated share recomputes 400 / 400,000 = 0.001 = 0.1%', Math.abs(ENGINE_OVULATED_SHARE - 0.001) < 1e-9 && Math.abs(ENGINE_OVULATED_PERCENT - 0.1) < 1e-9, `${ENGINE_OVULATED_SHARE}`)
check('E09 · fertilisation site is the ampulla of the uterine tube', ENGINE_FERTILISATION_SITE === 'ampulla of the uterine tube')
check('E10 · the morula is about day 3 at 12 to 16 cells (midpoint 14 inside)', ENGINE_MORULA_DAY === 3 && ENGINE_MORULA_CELLS_LO <= 14 && 14 <= ENGINE_MORULA_CELLS_HI, `day ${ENGINE_MORULA_DAY}, ${ENGINE_MORULA_CELLS_LO} to ${ENGINE_MORULA_CELLS_HI}`)
check('E11 · the blastocyst is about day 5', ENGINE_BLAST_DAY === 5, `day ${ENGINE_BLAST_DAY}`)
check('E12 · implantation begins about day 6-7 (mid 6.5)', ENGINE_IMPL_BEGIN_MID === 6.5, `${ENGINE_IMPL_BEGIN_MID}`)
check('E13 · implantation completes about day 11-12 (mid 11.5)', ENGINE_IMPL_DONE_MID === 11.5, `${ENGINE_IMPL_DONE_MID}`)
check('E14 · the implantation window spans 11.5 - 6.5 = 5.0 days', Math.abs(ENGINE_IMPL_SPAN - 5.0) < 1e-9, `${ENGINE_IMPL_SPAN}`)
check('E15 · the week-of-twos census: 2 trophoblast + 2 disc + 2 cavities = 6', ENGINE_WEEK2_CENSUS === 2 + 2 + 2 && ENGINE_WEEK2_CENSUS === 6, `${ENGINE_WEEK2_CENSUS}`)
check('E16 · the week-of-twos roster names all six structures', [...ENGINE_TROPHO_LAYERS, ...ENGINE_DISC_LAYERS, ...ENGINE_CAVITIES].join('|') === 'cytotrophoblast|syncytiotrophoblast|epiblast|hypoblast|amniotic cavity|yolk sac')
check('E17 · the primitive streak appears about day 15', ENGINE_STREAK_DAY === 15, `day ${ENGINE_STREAK_DAY}`)
check('E18 · gastrulation yields exactly 3 germ layers, named', ENGINE_GERM_LAYERS.length === 3 && ENGINE_GERM_LAYERS.join('|') === 'ectoderm|mesoderm|endoderm')
check('E19 · the neural plate is about day 18', ENGINE_PLATE_DAY === 18, `day ${ENGINE_PLATE_DAY}`)
check('E20 · fusion begins about day 22 in the cervical region', ENGINE_FUSION_DAY === 22, `day ${ENGINE_FUSION_DAY}`)
check('E21 · the rostral neuropore closes about day 25', ENGINE_ROSTRAL_CLOSE === 25, `day ${ENGINE_ROSTRAL_CLOSE}`)
check('E22 · the caudal neuropore closes about day 27-28 (mid 27.5)', ENGINE_CAUDAL_MID === 27.5, `${ENGINE_CAUDAL_MID}`)
check('E23 · the closure spread recomputes 27.5 - 25 = 2.5 days', Math.abs(ENGINE_CLOSURE_SPREAD - 2.5) < 1e-9, `${ENGINE_CLOSURE_SPREAD}`)
check('E24 · somites start about day 20 at about 3 per day', ENGINE_SOMITE_START === 20 && ENGINE_SOMITE_RATE === 3, `day ${ENGINE_SOMITE_START}, ${ENGINE_SOMITE_RATE}/day`)
check('E25 · the somite census recomputes 4+8+12+5+5 = 34; +8 = 42; +10 = 44', ENGINE_SOMITE_PRECOC === 34 && ENGINE_SOMITE_LO === 42 && ENGINE_SOMITE_HI === 44, `${ENGINE_SOMITE_LO} to ${ENGINE_SOMITE_HI}`)
check('E26 · NTD rate recomputes 1 / 1000 = 0.001', Math.abs(ENGINE_NTD_RATE - 0.001) < 1e-9, `${ENGINE_NTD_RATE}`)
check('E27 · the failure map: rostral failure = anencephaly, caudal failure = spina bifida (myelomeningocele)', ENGINE_FAILURE_MAP.rostral === 'anencephaly' && ENGINE_FAILURE_MAP.caudal === 'spina bifida (myelomeningocele)')
check('E28 · the MRC Vitamin Study year is 1991', ENGINE_MRC_YEAR === 1991, `${ENGINE_MRC_YEAR}`)
check('E29 · the trial dose converts 4 mg = 4,000 ug', ENGINE_MRC_DOSE_MG === 4 && ENGINE_MRC_DOSE_UG === 4000, `${ENGINE_MRC_DOSE_UG}`)
check('E30 · the dose ratio recomputes 4,000 / 400 = 10 (the trial dose is 10 times the public dose)', ENGINE_DOSE_RATIO === 10, `${ENGINE_DOSE_RATIO}`)
check('E31 · the MRC receipt: 4 mg/day gave a 72% recurrence reduction (0.72)', ENGINE_MRC_REDUCTION === 0.72, `${ENGINE_MRC_REDUCTION}`)
check('E32 · the public register: 400 ug/day, up to about 70% first-occurrence reduction (0.70)', ENGINE_PUBLIC_DOSE_UG === 400 && ENGINE_PUBLIC_REDUCTION === 0.70, `${ENGINE_PUBLIC_DOSE_UG} ug, ${ENGINE_PUBLIC_REDUCTION}`)
check('E33 · the honesty: 0.72 > 0.70 — the trial recurrence number prices larger', ENGINE_MRC_REDUCTION > ENGINE_PUBLIC_REDUCTION)
check('E34 · quiz key recheck pinned [1,3,0,0,2]', JSON.stringify(ENGINE_QUIZ_KEY) === JSON.stringify([1, 3, 0, 0, 2]), JSON.stringify(ENGINE_QUIZ_KEY))
check('E35 · exercise census recheck pinned 2/3/3/3/2/2 = 15 and word floor 6000', Object.values(ENGINE_CENSUS).reduce((a, b) => a + b, 0) === 15 && ENGINE_WORD_FLOOR === 6000)
check('E36 · figure inventory recheck: 4 body + 3 solution = 7 svg slots', ENGINE_BODY_FIGS === 4 && ENGINE_SOL_FIGS === 3 && ENGINE_BODY_FIGS + ENGINE_SOL_FIGS === 7)

/* ---------------- PIN — audit the lesson object + raw source ---------------- */
const L: Lesson = lessonAnat701

const prosePool: string[] = []
for (const b of L.blocks) {
  switch (b.kind) {
    case 'para':
    case 'heading':
      prosePool.push(b.text)
      break
    case 'callout':
      prosePool.push(b.title, b.text)
      break
    case 'terms':
      for (const t of b.items) prosePool.push(t.term, t.def)
      break
    case 'derivation':
      prosePool.push(b.title, b.statement, b.result)
      for (const s of b.steps) prosePool.push(s.label, s.explanation)
      break
    case 'example':
      prosePool.push(b.title, ...b.steps)
      if (b.answer) prosePool.push(b.answer)
      break
    case 'figure':
      prosePool.push(b.caption)
      break
    case 'list':
      prosePool.push(...b.items)
      break
    case 'formula':
      prosePool.push(b.name)
      if (b.note) prosePool.push(b.note)
      break
    case 'table':
      if (b.caption) prosePool.push(b.caption)
      prosePool.push(...b.head, ...b.rows.flat())
      break
    case 'quiz':
      if (b.title) prosePool.push(b.title)
      for (const it of b.items) prosePool.push(it.q, it.explain, ...it.options)
      break
    case 'exercises':
      if (b.title) prosePool.push(b.title)
      for (const set of b.sets)
        for (const q of set.questions) {
          prosePool.push(q.q, ...(Array.isArray(q.solution) ? q.solution : [q.solution]))
          if (q.answer) prosePool.push(q.answer)
          for (const f of q.figures ?? []) prosePool.push(f.caption)
        }
      break
    default:
      break
  }
}
const prose = prosePool.join('\n')
const has = (s: string) => prose.includes(s)

check('P01 · lesson id pinned', L.id === 'anat-the-neural-tube-and-the-folate-honesty', L.id)
check('P02 · lesson number pinned', L.number === '7.1', L.number)
check('P03 · lesson title pinned', L.title === 'The Neural-Tube and the Folate Honesty', L.title)
check(
  'P04 · prerequisites exactly the pinned ch.6 tail id (pre-verified by the pin register)',
  L.prerequisites?.join(',') === 'anat-the-circle-and-the-stroke-register',
  JSON.stringify(L.prerequisites),
)
check('P05 · concepts 6 to 8 phrases + objectives 4 to 5', L.concepts.length >= 6 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives?.length}`)
check(
  'P06 · concepts match the brief’s pinned 8 exactly',
  L.concepts.join('|') === 'gamete census|blastocyst|bilaminar disc|primitive streak|gastrulation|neural plate|neuropore closure|neural tube defect',
  L.concepts.join('|'),
)
check('P07 · sources carry the five pinned keys', (L.sources ?? []).join('|') === 'moore-developing-human-register|langman-embryology-register|mrc-vitamin-study-1991|cdc-folic-acid-register|openstax-anatomy-development', (L.sources ?? []).join('|'))

check('P08 · prose prints the gamete census: diploid 46 = 23 pairs, gametes 23 by the halving law', has('46') && has('23') && has('halving'))
check('P09 · prose prices the sperm register 200–300 million and the ampulla as the meeting place', has('200–300 million') && has('ampulla'))
check('P10 · prose prints the oocyte ladder: 2,000,000 at birth, 400,000 at puberty, 0.20, 400 ovulated, 0.001, 0.1%', has('2,000,000') && has('400,000') && has('0.20') && has('400') && has('0.001') && has('0.1%'))
check('P11 · prose prints the week-one journey: morula day 3 at 12–16 cells, blastocyst day 5, implantation day 6–7 to day 11–12, the 5.0-day window', has('day 3') && has('12–16') && has('day 5') && has('day 6–7') && has('day 11–12') && has('5.0'))
check('P12 · prose prints the week of twos: epiblast, hypoblast, cytotrophoblast, syncytiotrophoblast, amniotic cavity, yolk sac, 2 + 2 + 2 = 6', has('epiblast') && has('hypoblast') && has('cytotrophoblast') && has('syncytiotrophoblast') && has('amniotic cavity') && has('yolk sac') && has('2 + 2 + 2 = 6'))
check('P13 · prose prints gastrulation: primitive streak day 15, ectoderm, mesoderm, endoderm', has('primitive streak') && has('day 15') && has('ectoderm') && has('mesoderm') && has('endoderm'))
check('P14 · prose prints neurulation: neural plate day 18, fusion day 22 in the cervical region, rostral neuropore day 25, caudal day 27–28, the 2.5-day spread', has('neural plate') && has('day 18') && has('day 22') && has('cervical region') && has('rostral neuropore') && has('day 25') && has('day 27–28') && has('2.5'))
check('P15 · prose prints the somite register: day 20, about 3 per day, 42 to 44 pairs', has('day 20') && has('per day') && has('42') && has('44'))
check('P16 · prose prices the failure map: anencephaly, spina bifida, myelomeningocele, about 1 per 1000 births', has('anencephaly') && has('spina bifida') && has('myelomeningocele') && has('1 per 1000'))
check('P17 · prose prints the folate receipt: MRC Vitamin Study 1991, 4 mg, 72%, 400 µg, about 70%, 0.72, 0.70', has('MRC Vitamin Study') && has('1991') && has('4 mg') && has('72%') && has('400 µg') && has('70%') && has('0.72') && has('0.70'))
check('P18 · prose prints the honesty: the trial recurrence register vs the population first-occurrence register, 0.72 > 0.70, the dose 10 times', has('recurrence') && has('first-occurrence') && has('10 times'))
check('P19 · prose names the neural crest as the folds’ fourth gift', has('neural crest'))
check('P20 · prose ties back to the ch.6 tail lesson, the circle and the stroke register', has('circle and the stroke register'))
check('P21 · prose hands off to 7.2, The Heart’s Septation Registers', has('7.2') && has('Septation'))
check('P22 · prose prints the exam corner mapping all 5 drivers', has('USMLE Step 1') && has('NEET PG') && has('MCAT') && has('FMGE') && has('NEXT'))
check('P23 · prose carries the ELI5 gloss line inside every definition callout', L.blocks.every((b) => b.kind !== 'callout' || b.tone !== 'definition' || b.text.includes('In five-year-old words:')))
check('P24 · prose carries name-and-gloss scenes (— think of) at least 3 times', (prose.match(/— think of/g) ?? []).length >= 3, `${(prose.match(/— think of/g) ?? []).length}`)

const words = countLessonWords(L)
const rawProseWords = prosePool.join(' ').split(/\s+/).filter(Boolean).length
check(`P25 · word floor met (countLessonWords >= ${ENGINE_WORD_FLOOR})`, words >= ENGINE_WORD_FLOOR, `words=${words}`)
check(`P26 · raw-literal cross-count agrees (regex count >= ${ENGINE_WORD_FLOOR})`, rawProseWords >= ENGINE_WORD_FLOOR, `rawWords=${rawProseWords}`)

const figureBlocks = L.blocks.filter((b) => b.kind === 'figure')
check('P27 · body figure blocks >= 4', figureBlocks.length >= 4, `got ${figureBlocks.length}`)
check('P28 · every figure caption starts "Figure "', figureBlocks.every((b) => b.kind !== 'figure' || b.caption.startsWith('Figure ')))

let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'example') solFigs += (b.figures ?? []).length
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) solFigs += (q.figures ?? []).length
}
check('P29 · solution figures >= 3 across the exercise questions and examples', solFigs >= 3, `got ${solFigs}`)

const exBlocks = L.blocks.filter((b) => b.kind === 'exercises')
const census: Record<string, number> = { L1: 0, L2: 0, L3: 0, L4: 0, L5: 0, L6: 0 }
let totalQ = 0
let exOK = true
for (const b of exBlocks) {
  if (b.kind !== 'exercises') continue
  for (const set of b.sets) {
    census[set.level] = (census[set.level] ?? 0) + set.questions.length
    totalQ += set.questions.length
    for (const q of set.questions) {
      const sol = q.solution
      if (!Array.isArray(sol) || sol.length < 4 || sol.length > 6) exOK = false
      else {
        if (!sol[0].startsWith('Setup')) exOK = false
        if (!sol[sol.length - 1].startsWith('Hence')) exOK = false
        for (let i = 1; i < sol.length - 1; i++) {
          if (!/^(Now|So|Check|or)\b/.test(sol[i])) exOK = false
        }
      }
      if (typeof q.answer !== 'string' || q.answer.trim().length === 0) exOK = false
    }
  }
}
check('P30 · exercise census L1=2 L2=3 L3=3 L4=3 L5=2 L6=2, total 15', census.L1 === 2 && census.L2 === 3 && census.L3 === 3 && census.L4 === 3 && census.L5 === 2 && census.L6 === 2 && totalQ === 15, JSON.stringify(census))
check('P31 · every solution is a steps chain (Setup … Now/So/Check/or … Hence) with an answer', exOK)

const quizBlocks = L.blocks.filter((b) => b.kind === 'quiz')
let quizOK = quizBlocks.length === 1
let keyOK = true
let markerOK = true
if (quizBlocks.length === 1 && quizBlocks[0].kind === 'quiz') {
  const items = quizBlocks[0].items
  quizOK = quizOK && items.length === 5
  if (items.length === ENGINE_QUIZ_KEY.length) {
    for (let i = 0; i < items.length; i++) {
      const it = items[i]
      keyOK = keyOK && it.answer === ENGINE_QUIZ_KEY[i] && it.options.length === 5 && it.options.every((o) => o.trim().length > 0)
      markerOK = markerOK && it.explain.length >= 200 && (it.explain.match(/\([a-e]\)/g) ?? []).length >= 4
    }
  } else keyOK = false
} else keyOK = false
check('P32 · quiz: exactly 5 items, each 5 options, pinned key [1,3,0,0,2]', quizOK && keyOK)
check('P33 · quiz explains give the wrong-option autopsy (markers + depth)', markerOK)

const tones = new Set<string>()
let termsBlocks = 0
let exampleBlocks = 0
let tableBlocks = 0
let derivationBlocks = 0
let formulaBlocks = 0
let headingBlocks = 0
let paraBlocks = 0
for (const b of L.blocks) {
  if (b.kind === 'callout') tones.add(b.tone)
  if (b.kind === 'terms') termsBlocks++
  if (b.kind === 'example') exampleBlocks++
  if (b.kind === 'table') tableBlocks++
  if (b.kind === 'derivation') derivationBlocks++
  if (b.kind === 'formula') formulaBlocks++
  if (b.kind === 'heading') headingBlocks++
  if (b.kind === 'para') paraBlocks++
}
check('P34 · callout tones include definition + exam + warn + insight', tones.has('definition') && tones.has('exam') && tones.has('warn') && tones.has('insight'), [...tones].join(','))
check('P35 · terms blocks present (1 to 2), each with 4 to 6 entries', termsBlocks >= 1 && termsBlocks <= 2 && L.blocks.every((b) => b.kind !== 'terms' || (b.items.length >= 4 && b.items.length <= 6)), `blocks=${termsBlocks}`)
check('P36 · worked illustrations >= 3, each with >= 4 steps', exampleBlocks >= 3 && L.blocks.every((b) => b.kind !== 'example' || b.steps.length >= 4), `got ${exampleBlocks}`)
check('P37 · tables >= 1', tableBlocks >= 1, `got ${tableBlocks}`)
check('P38 · derivations >= 1 (each with >= 3 steps and a result)', derivationBlocks >= 1 && L.blocks.every((b) => b.kind !== 'derivation' || (b.steps.length >= 3 && typeof b.result === 'string' && b.result.length > 0)), `got ${derivationBlocks}`)
check('P39 · formulas >= 1', formulaBlocks >= 1, `got ${formulaBlocks}`)
check('P40 · headings 5 to 8', headingBlocks >= 5 && headingBlocks <= 8, `got ${headingBlocks}`)
check('P41 · paras 12 to 20', paraBlocks >= 12 && paraBlocks <= 20, `got ${paraBlocks}`)

/* ---- raw source audits ---- */
const raw = readFileSync(new URL('./part-anat701.ts', import.meta.url), 'utf8')

const FORBIDDEN_HEX = [
  '#3b82f6', '#6366f1', '#2563eb', '#4f46e5', '#1d4ed8', '#60a5fa', '#3b82f',
  '#4338ca', '#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f',
  '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd',
  '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f',
]
check('P42 · no retired/forbidden palette hexes in raw source', !FORBIDDEN_HEX.some((h) => raw.toLowerCase().includes(h)))
check('P43 · no carets anywhere in the part source', !raw.includes('^'))
check('P44 · no lone backslash-letter in the part source', !/(?<!\\)\\[a-zA-Z]/.test(raw))
check('P45 · no "undefined" string in the part source', !raw.includes('undefined'))
check('P46 · no content placeholders (TODO/XXX/FIXME/PLACEHOLDER)', !/\b(TODO|XXX|FIXME|PLACEHOLDER)\b/.test(raw))
const ALLOWED_NONASCII = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u00b0', '\u2192', '\u2212', '\u2013', '\u00e9', '\u00b5'])
let emojiBad = false
for (const ch of raw) {
  if (ch.charCodeAt(0) > 127 && !ALLOWED_NONASCII.has(ch)) emojiBad = true
}
check('P47 · no emoji / stray non-ASCII beyond the taught set (’ — · × ° → − – é µ)', !emojiBad)

const declNames: string[] = []
const declRe = /(?:^|\n)(?:export\s+)?(?:const|function)\s+([A-Za-z0-9_]+)/g
let m: RegExpExecArray | null
while ((m = declRe.exec(raw)) !== null) declNames.push(m[1])
check(
  'P48 · every top-level name is a71- or f71-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat701' || n.startsWith('a71') || n.startsWith('f71')),
  declNames.filter((n) => n !== 'lessonAnat701' && !n.startsWith('a71') && !n.startsWith('f71')).join(','),
)

let figBuildersOK = true
for (let i = 1; i <= 4; i++) {
  if (!raw.includes(`function f71Fig${i}(`)) figBuildersOK = false
}
check('P49 · body figure builders f71Fig1..4 defined in raw source', figBuildersOK)
let solBuildersOK = true
for (let i = 1; i <= 3; i++) {
  if (!raw.includes(`function f71Sol${i}(`)) solBuildersOK = false
}
check('P50 · solution figure builders f71Sol1..3 defined in raw source', solBuildersOK)

const svgs: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
}
check('P51 · svg inventory: 4 body + >= 3 solution figures present', figureBlocks.length === 4 && svgs.length >= 7, `got ${svgs.length}`)

let ariaOK = true
let viewBoxOK = true
let textOK = true
let paletteOK = true
let strokeOK = true
let marginOK = true
const ALLOWED = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706',
  '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4',
  '#ffffff', '#1c1917', '#fffdf5',
])
for (const s of svgs) {
  if (!/aria-label="[^"]+"/.test(s)) ariaOK = false
  if (s.includes('^')) ariaOK = false
  const vb = /viewBox="0 0 (\d+) (\d+)"/.exec(s)
  if (!vb) viewBoxOK = false
  else {
    const W = Number(vb[1])
    const H = Number(vb[2])
    const txtRe = />([^<]*)</g
    let tm: RegExpExecArray | null
    while ((tm = txtRe.exec(s)) !== null) {
      const t = tm[1]
      if (!t.trim()) continue
      if (t.includes('$') || t.includes('-') || t.includes('<') || t.includes('\\')) textOK = false
    }
    for (const hx of s.match(/#[0-9a-fA-F]{6}/g) ?? []) if (!ALLOWED.has(hx.toLowerCase())) paletteOK = false
    for (const sw of s.match(/stroke-width="([\d.]+)"/g) ?? []) {
      const v = Number(/stroke-width="([\d.]+)"/.exec(sw)?.[1] ?? 0)
      if (v < 1.2) strokeOK = false
    }
    const body = s.replace(/<rect [^>]*\/>/, '')
    const posRe = /\b(x1|x2|y1|y2|x|y|cx|cy)="(-?[\d.]+)"/g
    let pm: RegExpExecArray | null
    while ((pm = posRe.exec(body)) !== null) {
      const attr = pm[1]
      const val = Number(pm[2])
      if (attr === 'x' || attr === 'x1' || attr === 'x2' || attr === 'cx') {
        if (val < 8 || val > W - 8) marginOK = false
      } else {
        if (val < 8 || val > H - 8) marginOK = false
      }
    }
  }
}
check('P52 · every svg carries an aria-label on the <svg> tag (and no carets)', ariaOK)
check('P53 · every svg has a viewBox', viewBoxOK)
check('P54 · svg text is plain (no $, no TeX, no raw <, no ASCII hyphen-minus)', textOK)
check('P55 · svg palette within the allowed vivid set', paletteOK)
check('P56 · svg strokes all >= 1.2 px and positions keep >= 8px margins inside the viewBox', strokeOK && marginOK)
const svgSlots: string[] = []
const slotRe = /svg:\s*([A-Za-z0-9_.]+)/g
let sm: RegExpExecArray | null
while ((sm = slotRe.exec(raw)) !== null) svgSlots.push(sm[1])
check(
  'P57 · all svg slots in the raw source are built through f71 helpers',
  svgSlots.length >= 7 && svgSlots.every((s) => s.startsWith('f71')),
  svgSlots.join(','),
)

// the numbers law: every numeral printed in the prose pool must be a pinned number of
// BRIEF-anat701 section (A). KaTeX spans are stripped first (math re-derives its own numbers),
// and body/solution figure captions are audited with the structural 'Figure N' token removed.
// 34 rides the pinned somite sum itself: pin_check A20 recomputes 4+8+12+5+5 = 34, +8 = 42, +10 = 44.
const PINNED_NUMS = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 15, 16, 18, 20, 22, 23, 25, 27, 28, 34, 42, 44, 46, 70, 72, 100, 200, 300, 400, 1000, 4000, 1991])
const numRe = /\b(\d+)\b/g
const seenNums = new Set<string>()
let numBad = false
let nm: RegExpExecArray | null
function auditNumText(texts: string[]): void {
  const joined = texts.map((t) => t.replace(/\$[^$]*\$/g, ' ')).join('\n')
  while ((nm = numRe.exec(joined)) !== null) {
    seenNums.add(nm[1])
    const v = Number(nm[1])
    if (!PINNED_NUMS.has(v)) {
      numBad = true
      const culprit = texts.find((t) => new RegExp(`\\b${nm![1]}\\b`).test(t))
      console.log(`   [numbers-law] '${nm[1]}' in: ${(culprit ?? '').slice(0, 120)}`)
    }
  }
  numRe.lastIndex = 0
}
for (const b of L.blocks) {
  if (b.kind === 'figure') continue
  const texts: string[] = []
  switch (b.kind) {
    case 'para':
    case 'heading':
      texts.push(b.text)
      break
    case 'callout':
      texts.push(b.title, b.text)
      break
    case 'terms':
      for (const t of b.items) texts.push(t.term, t.def)
      break
    case 'derivation':
      texts.push(b.title, b.statement, b.result)
      for (const s of b.steps) texts.push(s.label, s.explanation)
      break
    case 'example':
      texts.push(b.title, ...b.steps)
      if (b.answer) texts.push(b.answer)
      break
    case 'list':
      texts.push(...b.items)
      break
    case 'formula':
      texts.push(b.name)
      if (b.note) texts.push(b.note)
      break
    case 'table':
      if (b.caption) texts.push(b.caption)
      texts.push(...b.head, ...b.rows.flat())
      break
    case 'quiz':
      if (b.title) texts.push(b.title)
      for (const it of b.items) texts.push(it.q, it.explain, ...it.options)
      break
    case 'exercises':
      if (b.title) texts.push(b.title)
      for (const set of b.sets)
        for (const q of set.questions) {
          texts.push(q.q, ...(Array.isArray(q.solution) ? q.solution : [q.solution]))
          if (q.answer) texts.push(q.answer)
        }
      break
    default:
      break
  }
  auditNumText(texts)
}
const captionPool: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') captionPool.push(b.caption)
  if (b.kind === 'example') for (const f of b.figures ?? []) captionPool.push(f.caption)
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) captionPool.push(f.caption)
}
auditNumText(captionPool.map((c) => c.replace(/^Figure \d+/, '')))
check('P58 · numbers law: every numeral printed is a pinned census number of BRIEF-anat701', !numBad, [...seenNums].sort((a, b) => Number(a) - Number(b)).join(','))

// hygiene: no stray literal '*' outside paired markdown emphasis; every '$' inside balanced KaTeX pairs
const starStripped = prose.replace(/\*\*[^*]+\*\*/g, ' ').replace(/\*[^*]+\*/g, ' ')
check('P59 · no stray literal * outside paired markdown emphasis', !starStripped.includes('*'))
check('P60 · every $ sits inside a balanced KaTeX pair', (prose.match(/\$/g) ?? []).length % 2 === 0, `$ count ${(prose.match(/\$/g) ?? []).length}`)

/* ---------------------------------------------------------------- */
console.log(`words(countLessonWords)=${words}  words(rawRegex)=${rawProseWords}  figures=${figureBlocks.length}  solFigs=${solFigs}  exercises=${totalQ}  census=${JSON.stringify(census)}`)
for (const f of fails) console.log('FAIL ' + f)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
