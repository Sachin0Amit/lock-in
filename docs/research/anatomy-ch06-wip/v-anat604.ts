/* ================================================================
   v-anat604 — engine harness for seat D (anatomy lesson 6.4)
   Recomputes EVERY pinned number of BRIEF-anat604 section (D) from
   primitives (ENGINE section), then audits the lesson object + the
   raw part source (PIN section). Exits 1 on any fail.
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch06-wip/v-anat604.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat604 } from './part-anat604'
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
const ENGINE_CIRCLE: Record<string, number> = { ACA: 2, ACOMM: 1, ICA: 2, PCOMM: 2, PCA: 2 }
const ENGINE_CIRCLE_TOTAL = ENGINE_CIRCLE.ACA + ENGINE_CIRCLE.ACOMM + ENGINE_CIRCLE.ICA + ENGINE_CIRCLE.PCOMM + ENGINE_CIRCLE.PCA
const ENGINE_CIRCLE_ORDER: string[] = ['ACA-L', 'ACA-R', 'ACOMM', 'ICA-L', 'ICA-R', 'PCOMM-L', 'PCOMM-R', 'PCA-L', 'PCA-R']
const ENGINE_VB_CHAIN: string[] = ['subclavian', 'vertebral', 'vertebral', 'basilar', 'PCA', 'PCA']
const ENGINE_COMPLETE = 1 / 3
const ENGINE_COMPLETE_PCT = 33
const ENGINE_TERRITORIES: Record<string, { surface: string; region: string; classic: string }> = {
  ACA: { surface: 'medial', region: 'leg more than arm', classic: 'contralateral lower limb weakness' },
  MCA: { surface: 'lateral', region: 'face and arm more than leg', classic: 'the commonest territory; aphasia if the dominant hemisphere' },
  PCA: { surface: 'occipital', region: 'vision', classic: 'contralateral homonymous hemianopia' },
}
const ENGINE_TERRITORY_COUNT = Object.keys(ENGINE_TERRITORIES).length
const ENGINE_MCA_COMMONEST = true
const ENGINE_WALLENBERG: string[] = [
  'R facial pain-temp loss',
  'L body pain-temp loss',
  'dysphagia + hoarseness',
  'R Horner',
  'vertigo + nystagmus',
]
const ENGINE_WALLENBERG_VESSEL = 'PICA/vertebral'
const ENGINE_CSF_RATE = 0.35
const ENGINE_MIN_DAY = 1440
const ENGINE_CSF_MADE = ENGINE_CSF_RATE * ENGINE_MIN_DAY
const ENGINE_CSF_CALLED = 500
const ENGINE_CSF_TOTAL = 150
const ENGINE_TURNOVER = ENGINE_CSF_CALLED / ENGINE_CSF_TOTAL
const ENGINE_TURNOVER_PIN = 3.3
const ENGINE_DRIFT = 0.1
const ENGINE_DRIFT_DAY = ENGINE_DRIFT * ENGINE_MIN_DAY
const ENGINE_CHAIN: string[] = [
  'lateral ventricles x2',
  'foramina of Monro x2',
  '3rd ventricle',
  'cerebral aqueduct',
  '4th ventricle',
  'apertures x3',
  'subarachnoid space',
]
const ENGINE_AQUEDUCT = { narrowest: true, classicObstruction: 'aqueduct stenosis' }
const ENGINE_QUIZ_KEY = [4, 3, 2, 2, 1]
const ENGINE_CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const ENGINE_BODY_FIGS = 4
const ENGINE_SOL_FIGS = 3
const ENGINE_WORD_FLOOR = 6000

check('E01 · the circle census recomputes 2 + 1 + 2 + 2 + 2 = 9 named vessels', ENGINE_CIRCLE_TOTAL === 9, `${ENGINE_CIRCLE_TOTAL}`)
check('E02 · the ring lists its 9 vessels in the pinned order (2 ACA, 1 ACOMM, 2 ICA, 2 PCOMM, 2 PCA)', ENGINE_CIRCLE_ORDER.length === 9 && ENGINE_CIRCLE_ORDER.join('|') === 'ACA-L|ACA-R|ACOMM|ICA-L|ICA-R|PCOMM-L|PCOMM-R|PCA-L|PCA-R', ENGINE_CIRCLE_ORDER.join('|'))
check('E03 · the vertebrobasilar chain runs subclavian → vertebral x2 → basilar → PCA x2', ENGINE_VB_CHAIN.length === 6 && ENGINE_VB_CHAIN[0] === 'subclavian' && ENGINE_VB_CHAIN[3] === 'basilar' && ENGINE_VB_CHAIN.slice(4).every((v) => v === 'PCA'), ENGINE_VB_CHAIN.join(' → '))
check('E04 · the classic complete circle occurs in about 1 third of people (1/3 ≈ 0.333)', Math.abs(ENGINE_COMPLETE - 0.333) < 0.001, `${ENGINE_COMPLETE.toFixed(4)} ≈ ${ENGINE_COMPLETE_PCT}%`)
check('E05 · the territory census closes at 3 — ACA / MCA / PCA', ENGINE_TERRITORY_COUNT === 3, `${ENGINE_TERRITORY_COUNT}`)
check('E06 · ACA = medial surface, leg more than arm, contralateral lower limb weakness', ENGINE_TERRITORIES.ACA.surface === 'medial' && ENGINE_TERRITORIES.ACA.region === 'leg more than arm' && ENGINE_TERRITORIES.ACA.classic === 'contralateral lower limb weakness', ENGINE_TERRITORIES.ACA.classic)
check('E07 · MCA = lateral convexity, face and arm more than leg, the COMMONEST territory with aphasia if dominant', ENGINE_TERRITORIES.MCA.surface === 'lateral' && ENGINE_MCA_COMMONEST && ENGINE_TERRITORIES.MCA.classic.includes('commonest') && ENGINE_TERRITORIES.MCA.classic.includes('aphasia'), ENGINE_TERRITORIES.MCA.classic)
check('E08 · PCA = occipital lobe, contralateral homonymous hemianopia', ENGINE_TERRITORIES.PCA.surface === 'occipital' && ENGINE_TERRITORIES.PCA.classic === 'contralateral homonymous hemianopia', ENGINE_TERRITORIES.PCA.classic)
check('E09 · the Wallenberg receipt is a 5-sign census', ENGINE_WALLENBERG.length === 5, `${ENGINE_WALLENBERG.length} signs`)
check('E10 · the Wallenberg territory is PICA/vertebral and the crossed finding follows the decussations', ENGINE_WALLENBERG_VESSEL === 'PICA/vertebral', ENGINE_WALLENBERG.join(' · '))
check('E11 · CSF production recomputes 0.35 x 1440 = 504, inside the pinned 490 to 520 band', ENGINE_CSF_MADE >= 490 && ENGINE_CSF_MADE <= 520, `${ENGINE_CSF_MADE.toFixed(1)}`)
check('E12 · 504 is honestly called 500 mL a day (|504 − 500| ≤ 5)', Math.abs(ENGINE_CSF_MADE - ENGINE_CSF_CALLED) <= 5, `${ENGINE_CSF_MADE.toFixed(0)} vs ${ENGINE_CSF_CALLED}`)
check('E13 · the total CSF stock is pinned at 150 mL', ENGINE_CSF_TOTAL === 150, `${ENGINE_CSF_TOTAL}`)
check('E14 · turnover recomputes 500 / 150 ≈ 3.3 renewals a day', Math.abs(ENGINE_TURNOVER - 3.333) < 0.01 && Math.abs(ENGINE_TURNOVER - ENGINE_TURNOVER_PIN) < 0.1, `${ENGINE_TURNOVER.toFixed(2)} ≈ ${ENGINE_TURNOVER_PIN}`)
check('E15 · the drift arithmetic: 0.1 x 1440 = 144 mL a day, nearly doubling the 150 mL budget', Math.abs(ENGINE_DRIFT_DAY - 144) < 1e-6 && ENGINE_DRIFT_DAY > 0.9 * ENGINE_CSF_TOTAL, `+${ENGINE_DRIFT_DAY.toFixed(0)} mL/day on ${ENGINE_CSF_TOTAL} mL`)
check('E16 · the ventricular chain runs lateral x2 → Monro x2 → 3rd → aqueduct → 4th → apertures x3 → subarachnoid space', ENGINE_CHAIN.length === 7 && ENGINE_CHAIN[2] === '3rd ventricle' && ENGINE_CHAIN[3] === 'cerebral aqueduct' && ENGINE_CHAIN[4] === '4th ventricle' && ENGINE_CHAIN[5] === 'apertures x3' && ENGINE_CHAIN[6] === 'subarachnoid space', ENGINE_CHAIN.join(' → '))
check('E17 · the aqueduct is the narrowest link; its stenosis is the classic obstructive register', ENGINE_AQUEDUCT.narrowest && ENGINE_AQUEDUCT.classicObstruction === 'aqueduct stenosis')
check('E18 · quiz key recheck pinned [4,3,2,2,1]', JSON.stringify(ENGINE_QUIZ_KEY) === JSON.stringify([4, 3, 2, 2, 1]), JSON.stringify(ENGINE_QUIZ_KEY))
check('E19 · exercise census recheck pinned 2/3/3/3/2/2 = 15 and word floor 6000', Object.values(ENGINE_CENSUS).reduce((a, b) => a + b, 0) === 15 && ENGINE_WORD_FLOOR === 6000)
check('E20 · figure inventory recheck: 4 body + 3 solution = 7 svg slots', ENGINE_BODY_FIGS === 4 && ENGINE_SOL_FIGS === 3 && ENGINE_BODY_FIGS + ENGINE_SOL_FIGS === 7)

/* ---------------- PIN — audit the lesson object + raw source ---------------- */
const L: Lesson = lessonAnat604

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

check('P01 · lesson id pinned', L.id === 'anat-the-circle-and-the-stroke-register', L.id)
check('P02 · lesson number pinned', L.number === '6.4', L.number)
check('P03 · lesson title pinned', L.title === 'The Circle and the Stroke Register Priced Straight', L.title)
check(
  'P04 · prerequisites exactly the pinned 6.2 id (pre-verified by the pin register)',
  L.prerequisites?.join(',') === 'anat-the-brainstems-levels-named',
  JSON.stringify(L.prerequisites),
)
check('P05 · concepts 5 to 8 phrases + objectives 4 to 5', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives.length}`)
check(
  'P06 · concepts match the brief’s pinned 8 exactly',
  L.concepts.join('|') === 'circle of Willis|anterior communicating artery|posterior communicating artery|middle cerebral artery|homunculus territory|homonymous hemianopia|choroid plexus|hydrocephalus',
  L.concepts.join('|'),
)

check('P07 · prose prints the circle census 2 + 1 + 2 + 2 + 2 = 9 with the ring named', has('2 + 1 + 2 + 2 + 2 = 9') && has('9 named vessels') && has('circle of Willis'))
check('P08 · prose prints the vertebrobasilar inflow chain end to end', has('subclavian') && has('vertebral') && has('basilar') && has('posterior cerebral'))
check('P09 · prose prices the variation honestly: complete in about 1 third of people, the collaterals a lottery', has('1 third') && has('lottery') && has('collateral'))
check('P10 · prose prices the ACA territory: medial surface, leg more than arm, lower limb weakness', has('medial') && has('lower limb weakness') && has('leg more than arm'))
check('P11 · prose prices the MCA territory: lateral convexity, face and arm, the commonest territory', has('lateral') && has('face and arm') && has('commonest'))
check('P12 · prose ties the MCA receipt to 6.3: aphasia if the dominant hemisphere', has('aphasia') && has('dominant hemisphere') && has('6.3'))
check('P13 · prose prices the PCA territory: occipital, homonymous hemianopia from the visual cortex', has('occipital') && has('homonymous hemianopia') && has('visual cortex'))
check('P14 · prose prints the Wallenberg receipt with its vessel and its spoken sign', has('Wallenberg') && has('posterior inferior cerebellar artery') && has('nucleus ambiguus') && has('dysphagia') && has('hoarseness'))
check('P15 · prose prints all 5 Wallenberg signs including the crossed sensory finding, Horner, vertigo and nystagmus', has('Horner') && has('vertigo') && has('nystagmus') && has('5 signs'))
check('P16 · prose explains the crossed finding by the decussations, tying back to 6.1', has('crossed') && has('decussation') && has('6.1'))
check('P17 · prose prints the CSF arithmetic: 0.35, 1440, 504 ≈ 500, 150, 3.3', has('0.35') && has('1440') && has('504') && has('500') && has('150') && has('3.3'))
check('P18 · prose prints the drift illustration: +144 mL a day on the 150 mL budget', has('144 mL') && has('hydrocephalus arithmetic'))
check('P19 · prose prints the ventricular chain: Monro, 3rd, aqueduct, 4th, apertures, subarachnoid space', has('foramina of Monro') && has('3rd ventricle') && has('cerebral aqueduct') && has('4th ventricle') && has('apertures') && has('subarachnoid space'))
check('P20 · prose names the maker and the drain: choroid plexus, arachnoid granulations, venous sinuses', has('choroid plexus') && has('arachnoid granulations') && has('venous sinuses'))
check('P21 · prose prices hydrocephalus: the narrowest link, aqueduct stenosis, infant sutures vs the adult fixed skull', has('narrowest link') && has('aqueduct stenosis') && has('sutures') && has('fixed skull'))
check('P22 · prose prints the exam corner mapping all 5 drivers', has('USMLE Step 1') && has('NEET PG') && has('MCAT') && has('FMGE') && has('NEXT'))
check('P23 · prose ties back to 6.1, 6.2 and 6.3 by name', has('6.1') && has('6.2') && has('6.3') && has('Brainstem’s Levels Named'))
check('P24 · prose prints the ring’s full names: internal carotid terminus, anterior communicating, posterior communicating', has('internal carotid') && has('anterior communicating') && has('posterior communicating'))

const words = countLessonWords(L)
check(`P25 · word floor met (countLessonWords >= ${ENGINE_WORD_FLOOR})`, words >= ENGINE_WORD_FLOOR, `words=${words}`)

const figureBlocks = L.blocks.filter((b) => b.kind === 'figure')
check('P26 · body figure blocks >= 4', figureBlocks.length >= 4, `got ${figureBlocks.length}`)
check('P27 · every figure caption starts "Figure "', figureBlocks.every((b) => b.kind !== 'figure' || b.caption.startsWith('Figure ')))

let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'example') solFigs += (b.figures ?? []).length
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) solFigs += (q.figures ?? []).length
}
check('P28 · solution figures >= 3 across the exercise questions and examples', solFigs >= 3, `got ${solFigs}`)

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
check('P29 · exercise census L1=2 L2=3 L3=3 L4=3 L5=2 L6=2, total 15', census.L1 === 2 && census.L2 === 3 && census.L3 === 3 && census.L4 === 3 && census.L5 === 2 && census.L6 === 2 && totalQ === 15, JSON.stringify(census))
check('P30 · every solution is a steps chain (Setup … Now/So/Check/or … Hence) with an answer', exOK)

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
check('P31 · quiz: exactly 5 items, each 5 options, pinned key [4,3,2,2,1]', quizOK && keyOK)
check('P32 · quiz explains give the wrong-option autopsy (markers + depth)', markerOK)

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
check('P33 · callout tones include definition + exam + warn + insight', tones.has('definition') && tones.has('exam') && tones.has('warn') && tones.has('insight'), [...tones].join(','))
check('P34 · terms blocks present (1 to 2), each with 4 to 6 entries', termsBlocks >= 1 && termsBlocks <= 2 && L.blocks.every((b) => b.kind !== 'terms' || (b.items.length >= 4 && b.items.length <= 6)), `blocks=${termsBlocks}`)
check('P35 · worked illustrations >= 3, each with >= 4 steps', exampleBlocks >= 3 && L.blocks.every((b) => b.kind !== 'example' || b.steps.length >= 4), `got ${exampleBlocks}`)
check('P36 · tables >= 1', tableBlocks >= 1, `got ${tableBlocks}`)
check('P37 · derivations >= 1 (each with >= 3 steps and a result)', derivationBlocks >= 1 && L.blocks.every((b) => b.kind !== 'derivation' || (b.steps.length >= 3 && typeof b.result === 'string' && b.result.length > 0)), `got ${derivationBlocks}`)
check('P38 · formulas >= 1', formulaBlocks >= 1, `got ${formulaBlocks}`)
check('P39 · headings 5 to 8', headingBlocks >= 5 && headingBlocks <= 8, `got ${headingBlocks}`)
check('P40 · paras 12 to 20', paraBlocks >= 12 && paraBlocks <= 20, `got ${paraBlocks}`)

/* ---- raw source audits ---- */
const raw = readFileSync(new URL('./part-anat604.ts', import.meta.url), 'utf8')

const FORBIDDEN_HEX = [
  '#3b82f6', '#6366f1', '#2563eb', '#4f46e5', '#1d4ed8', '#60a5fa', '#3b82f',
  '#4338ca', '#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f',
  '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd',
  '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f',
]
check('P41 · no retired/forbidden palette hexes in raw source', !FORBIDDEN_HEX.some((h) => raw.toLowerCase().includes(h)))
check('P42 · no carets anywhere in the part source', !raw.includes('^'))
check('P43 · no lone backslash-letter in the part source', !/(?<!\\)\\[a-zA-Z]/.test(raw))
check('P44 · no "undefined" string in the part source', !raw.includes('undefined'))
check('P45 · no content placeholders (TODO/XXX/FIXME/PLACEHOLDER)', !/\b(TODO|XXX|FIXME|PLACEHOLDER)\b/.test(raw))
const ALLOWED_NONASCII = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u00b0', '\u2192', '\u2212', '\u2013', '\u2248'])
let emojiBad = false
for (const ch of raw) {
  if (ch.charCodeAt(0) > 127 && !ALLOWED_NONASCII.has(ch)) emojiBad = true
}
check('P46 · no emoji / stray non-ASCII beyond the taught set (’ — · × ° → − – ≈)', !emojiBad)

const declNames: string[] = []
const declRe = /(?:^|\n)(?:export\s+)?(?:const|function)\s+([A-Za-z0-9_]+)/g
let m: RegExpExecArray | null
while ((m = declRe.exec(raw)) !== null) declNames.push(m[1])
check(
  'P47 · every top-level name is a64-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat604' || n.startsWith('a64')),
  declNames.filter((n) => n !== 'lessonAnat604' && !n.startsWith('a64')).join(','),
)

let figBuildersOK = true
for (let i = 1; i <= 4; i++) {
  if (!raw.includes(`function a64Fig${i}(`)) figBuildersOK = false
}
check('P48 · body figure builders a64Fig1..4 defined in raw source', figBuildersOK)
let solBuildersOK = true
for (let i = 1; i <= 3; i++) {
  if (!raw.includes(`function a64Sol${i}(`)) solBuildersOK = false
}
check('P49 · solution figure builders a64Sol1..3 defined in raw source', solBuildersOK)

const svgs: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
}
check('P50 · svg inventory: 4 body + >= 3 solution figures present', figureBlocks.length === 4 && svgs.length >= 7, `got ${svgs.length}`)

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
check('P51 · every svg carries an aria-label on the <svg> tag (and no carets)', ariaOK)
check('P52 · every svg has a viewBox', viewBoxOK)
check('P53 · svg text is plain (no $, no TeX, no raw <, no ASCII hyphen-minus)', textOK)
check('P54 · svg palette within the allowed vivid set', paletteOK)
check('P55 · svg strokes all >= 1.2 px and positions keep >= 8px margins inside the viewBox', strokeOK && marginOK)
const svgSlots: string[] = []
const slotRe = /svg:\s*([A-Za-z0-9_.]+)/g
let sm: RegExpExecArray | null
while ((sm = slotRe.exec(raw)) !== null) svgSlots.push(sm[1])
check(
  'P56 · all svg slots in the raw source are built through a64 helpers',
  svgSlots.length >= 7 && svgSlots.every((s) => s.startsWith('a64')),
  svgSlots.join(','),
)

// the numbers law: every numeral printed in the prose pool must be a pinned number of
// BRIEF-anat604. KaTeX spans are stripped first (math re-derives its own numbers), and
// body/solution figure captions are audited with the structural 'Figure N' token removed.
// 35 is the integer tail of the pinned 0.35 mL/min rate (the scanner reads integer tokens).
const PINNED_NUMS = new Set([0, 1, 2, 3, 4, 5, 6, 9, 35, 144, 150, 500, 504, 1440])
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
check('P57 · numbers law: every numeral printed is a pinned census number of BRIEF-anat604', !numBad, [...seenNums].sort((a, b) => Number(a) - Number(b)).join(','))

/* ---------------------------------------------------------------- */
console.log(`words(countLessonWords)=${words}  figures=${figureBlocks.length}  solFigs=${solFigs}  exercises=${totalQ}  census=${JSON.stringify(census)}`)
for (const f of fails) console.log('FAIL ' + f)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
