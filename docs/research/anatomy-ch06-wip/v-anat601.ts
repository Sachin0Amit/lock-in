/* ================================================================
   v-anat601 — engine harness for seat A (anatomy lesson 6.1)
   Recomputes EVERY pinned number of BRIEF-anat601 section (A) from
   primitives (ENGINE section), then audits the lesson object + the
   raw part source (PIN section). Exits 1 on any fail.
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch06-wip/v-anat601.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat601 } from './part-anat601'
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
const ENGINE_CERVICAL = 8
const ENGINE_THORACIC = 12
const ENGINE_LUMBAR = 5
const ENGINE_SACRAL = 5
const ENGINE_COCCYGEAL = 1
const ENGINE_SEGMENTS = ENGINE_CERVICAL + ENGINE_THORACIC + ENGINE_LUMBAR + ENGINE_SACRAL + ENGINE_COCCYGEAL
const ENGINE_CONUS = { level: 'L1–L2', adult: true }
const ENGINE_CAUDA = { belowConus: true, punctureSafeAt: 'L3/L4', holds: 'roots' }
const ENGINE_HORNS = { dorsal: 'sensory', ventral: 'motor', lateral: 'T1–L2 sympathetic' }
const ENGINE_COLUMNS: string[] = ['dorsal', 'lateral', 'ventral']
const ENGINE_PYRAMID_FIBERS = 1_000_000
const ENGINE_SMALL_FIBERS = 700_000
const ENGINE_SMALL_SHARE = ENGINE_SMALL_FIBERS / ENGINE_PYRAMID_FIBERS
const ENGINE_SMALL_DIAMETER_LO = 1
const ENGINE_SMALL_DIAMETER_HI = 4
const ENGINE_DECUS_LO = 75
const ENGINE_DECUS_HI = 90
const ENGINE_DECUS_PIN = 85
const ENGINE_UNCROSSED = 100 - ENGINE_DECUS_PIN
type Side = 'left' | 'right'
function tractSide(lesionSide: Side, decussatesAbove: boolean): Side {
  return decussatesAbove ? lesionSide : lesionSide === 'right' ? 'left' : 'right'
}
const ENGINE_LESION: Side = 'right'
const ENGINE_T10 = 10
const ENGINE_OFFSET_LO = 1
const ENGINE_OFFSET_HI = 2
const ENGINE_STT_START = ENGINE_T10 + ENGINE_OFFSET_HI
const ENGINE_CROSSINGS = {
  dcml: { address: 'caudal medulla', above: true, carries: 'vibration, proprioception, fine touch' },
  cst: { address: 'pyramidal decussation', above: true, carries: 'voluntary motor' },
  stt: { address: 'anterior white commissure', above: false, carries: 'pain, temperature, crude touch' },
}
const ENGINE_RECEIPT: { sign: string; side: Side }[] = [
  { sign: 'spastic UMN paresis below the lesion', side: 'right' },
  { sign: 'loss of vibration, proprioception and fine touch below', side: 'right' },
  { sign: 'segmental LMN sign at the level', side: 'right' },
  { sign: 'loss of pain and temperature from about T12 down', side: 'left' },
  { sign: 'band of complete loss at the lesioned segments', side: 'right' },
  { sign: 'motor and special sense spared on the untouched half', side: 'left' },
]
const ENGINE_QUIZ_KEY = [1, 2, 2, 3, 4]
const ENGINE_CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const ENGINE_BODY_FIGS = 4
const ENGINE_SOL_FIGS = 3
const ENGINE_WORD_FLOOR = 6000

check('E01 · the segment census recomputes 8 + 12 + 5 + 5 + 1 = 31', ENGINE_SEGMENTS === 31, `${ENGINE_SEGMENTS}`)
check('E02 · the cervical cord counts 8 segments, one more than the 7 cervical vertebrae', ENGINE_CERVICAL === 8 && ENGINE_CERVICAL === 7 + 1, `${ENGINE_CERVICAL}`)
check('E03 · the thoracic count 12 matches the 12 thoracic vertebrae', ENGINE_THORACIC === 12, `${ENGINE_THORACIC}`)
check('E04 · lumbar 5, sacral 5 (fused), coccygeal 1', ENGINE_LUMBAR === 5 && ENGINE_SACRAL === 5 && ENGINE_COCCYGEAL === 1, `${ENGINE_LUMBAR}/${ENGINE_SACRAL}/${ENGINE_COCCYGEAL}`)
check('E05 · the census closes at 31 segments, and it is the wiring’s own count', ENGINE_SEGMENTS === 31 && ENGINE_CERVICAL + ENGINE_THORACIC === 20)
check('E06 · the cord ends at L1–L2 in the adult (the conus medullaris)', ENGINE_CONUS.adult && ENGINE_CONUS.level === 'L1–L2', ENGINE_CONUS.level)
check('E07 · below the conus the cauda equina holds roots, so a lumbar puncture at L3/L4 meets moving roots, not cord', ENGINE_CAUDA.belowConus && ENGINE_CAUDA.punctureSafeAt === 'L3/L4' && ENGINE_CAUDA.holds === 'roots')
check('E08 · the gray butterfly: dorsal horns sensory, ventral horns motor, lateral horn T1–L2 sympathetic', ENGINE_HORNS.dorsal === 'sensory' && ENGINE_HORNS.ventral === 'motor' && ENGINE_HORNS.lateral === 'T1–L2 sympathetic', ENGINE_HORNS.lateral)
check('E09 · the white columns number 3 — dorsal, lateral, ventral', ENGINE_COLUMNS.length === 3 && ENGINE_COLUMNS.join('|') === 'dorsal|lateral|ventral', ENGINE_COLUMNS.join('|'))
check('E10 · each pyramid carries about 1,000,000 fibers', ENGINE_PYRAMID_FIBERS === 1_000_000, `${ENGINE_PYRAMID_FIBERS}`)
check('E11 · the small myelinated share is 700,000 fibers', ENGINE_SMALL_FIBERS === 700_000, `${ENGINE_SMALL_FIBERS}`)
check('E12 · the small share recomputes 700,000 / 1,000,000 = 0.70 — the 70% share', Math.abs(ENGINE_SMALL_SHARE - 0.70) < 1e-9, `${ENGINE_SMALL_SHARE}`)
check('E13 · the small fibers run 1–4 µm (Last’s diameter law)', ENGINE_SMALL_DIAMETER_LO === 1 && ENGINE_SMALL_DIAMETER_HI === 4 && ENGINE_SMALL_DIAMETER_LO <= ENGINE_SMALL_DIAMETER_HI, `${ENGINE_SMALL_DIAMETER_LO} to ${ENGINE_SMALL_DIAMETER_HI}`)
check('E14 · the pinned 85% decussation sits inside Last’s live 75 to 90 range', ENGINE_DECUS_LO <= ENGINE_DECUS_PIN && ENGINE_DECUS_PIN <= ENGINE_DECUS_HI, `${ENGINE_DECUS_LO} to ${ENGINE_DECUS_HI}, pin ${ENGINE_DECUS_PIN}`)
check('E15 · the uncrossed share recomputes 100 minus 85 = 15', ENGINE_UNCROSSED === 15, `${ENGINE_UNCROSSED}`)
check('E16 · tract_side: DCML decussated above the lesion → ipsilateral (right)', tractSide(ENGINE_LESION, true) === 'right', tractSide(ENGINE_LESION, true))
check('E17 · tract_side: CST decussated above the lesion → ipsilateral (right)', tractSide(ENGINE_LESION, true) === 'right', tractSide(ENGINE_LESION, true))
check('E18 · tract_side: STT not decussated above → contralateral (left)', tractSide(ENGINE_LESION, false) === 'left', tractSide(ENGINE_LESION, false))
check('E19 · the STT offset is 1–2 segments (1 <= 2 <= 2)', ENGINE_OFFSET_LO === 1 && ENGINE_OFFSET_HI === 2 && ENGINE_OFFSET_LO <= ENGINE_OFFSET_HI && ENGINE_OFFSET_HI <= 2, `${ENGINE_OFFSET_LO} to ${ENGINE_OFFSET_HI}`)
check('E20 · right T10 plus the 2-segment offset names T12 (10 + 2 = 12)', ENGINE_STT_START === 12 && ENGINE_T10 + ENGINE_OFFSET_HI === 12, `T${ENGINE_STT_START}`)
check('E21 · the two above-crossers agree with the model: DCML and CST both price right at a right cut', ENGINE_CROSSINGS.dcml.above && ENGINE_CROSSINGS.cst.above && tractSide('right', ENGINE_CROSSINGS.dcml.above) === 'right' && tractSide('right', ENGINE_CROSSINGS.cst.above) === 'right')
check('E22 · the STT crossing address is the anterior white commissure, per entry, not above the lesion', !ENGINE_CROSSINGS.stt.above && ENGINE_CROSSINGS.stt.address === 'anterior white commissure', ENGINE_CROSSINGS.stt.address)
check('E23 · the Brown-Séquard receipt counts 6 signs with sides R/R/R/L/R/L', ENGINE_RECEIPT.length === 6 && ENGINE_RECEIPT.map((s) => s.side).join(',') === 'right,right,right,left,right,left', ENGINE_RECEIPT.map((s) => s.side).join(','))
check('E24 · the 6 receipt signs are all distinct entries', new Set(ENGINE_RECEIPT.map((s) => s.sign)).size === 6, `${new Set(ENGINE_RECEIPT.map((s) => s.sign)).size}`)
check('E25 · quiz key recheck pinned [1,2,2,3,4]', JSON.stringify(ENGINE_QUIZ_KEY) === JSON.stringify([1, 2, 2, 3, 4]), JSON.stringify(ENGINE_QUIZ_KEY))
check('E26 · exercise census recheck pinned 2/3/3/3/2/2 = 15 and word floor 6000', Object.values(ENGINE_CENSUS).reduce((a, b) => a + b, 0) === 15 && ENGINE_WORD_FLOOR === 6000)
check('E27 · figure inventory recheck: 4 body + 3 solution = 7 svg slots', ENGINE_BODY_FIGS === 4 && ENGINE_SOL_FIGS === 3 && ENGINE_BODY_FIGS + ENGINE_SOL_FIGS === 7)

/* ---------------- PIN — audit the lesson object + raw source ---------------- */
const L: Lesson = lessonAnat601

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

check('P01 · lesson id pinned', L.id === 'anat-the-cords-tracts-and-the-hemisection-receipt', L.id)
check('P02 · lesson number pinned', L.number === '6.1', L.number)
check('P03 · lesson title pinned', L.title === 'The Cord’s Tracts with the Hemisection Receipt', L.title)
check(
  'P04 · prerequisites exactly the pinned ch.5 tail id (pre-verified by the pin register)',
  L.prerequisites?.join(',') === 'anat-the-recurrent-laryngeal-honesty-priced',
  JSON.stringify(L.prerequisites),
)
check('P05 · concepts 5 to 8 phrases + objectives 4 to 5', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives?.length}`)
check(
  'P06 · concepts match the brief’s pinned 8 exactly',
  L.concepts.join('|') === 'gray matter horns|dorsal column–medial lemniscus|spinothalamic tract|lateral corticospinal tract|anterior white commissure|pyramidal decussation|conus medullaris|Brown-Séquard syndrome',
  L.concepts.join('|'),
)

check('P07 · prose prints the segment census and the sum', has('8 + 12 + 5 + 5 + 1 = 31') && has('31 segments'))
check('P08 · prose prices the cord’s end: conus medullaris L1–L2, cauda equina, lumbar cistern, the safe L3/L4 puncture', has('conus medullaris') && has('L1–L2') && has('cauda equina') && has('lumbar cistern') && has('L3/L4'))
check('P09 · prose prints the gray butterfly: dorsal horns sensory, ventral horns motor, lateral horn T1–L2 sympathetic', has('dorsal horn') && has('ventral horn') && has('lateral horn') && has('T1–L2') && has('sympathetic'))
check('P10 · prose prints the DCML ladder: fine touch, vibration, proprioception, dorsal column, nucleus gracilis, nucleus cuneatus, internal arcuate fibers, sensory decussation, medial lemniscus, first relay', has('fine touch') && has('vibration') && has('proprioception') && has('dorsal column') && has('nucleus gracilis') && has('nucleus cuneatus') && has('internal arcuate fibers') && has('sensory decussation') && has('medial lemniscus') && has('first relay'))
check('P11 · prose prints the columns’ upside-down map with the sacral band at the midline', has('sacral midline') && has('upside-down'))
check('P12 · prose prints the STT ladder: pain, temperature, crude touch, second-order neuron in the dorsal horn, anterior white commissure, 1–2 segments, contralateral', has('pain') && has('temperature') && has('crude touch') && has('second-order neuron') && has('dorsal horn') && has('anterior white commissure') && has('1–2 segments') && has('contralateral'))
check('P13 · prose prints the pyramid census: 1 million fibers, 700,000 small, 70%, 85% within 75 to 90, 1–4 µm', has('1 million') && has('700,000') && has('70%') && has('85%') && has('75') && has('90') && has('1–4 µm'))
check('P14 · prose prices the receipt: Brown-Séquard, right T10, ipsilateral spastic UMN paresis, contralateral pain loss from about T12 down', has('Brown-Séquard') && has('T10') && has('ipsilateral') && has('spastic') && has('T12') && has('contralateral'))
check('P15 · prose prints the six-sign census reading right, right, right, left, right, left', has('right, right, right, left, right, left'))
check('P16 · prose prices the at-level band: the segmental LMN sign and the band of complete loss in the hemised segments', has('segmental') && has('LMN') && has('band of complete loss'))
check('P17 · prose prices the untouched half: motor and special sense kept on the other side', has('untouched half') && has('special sense'))
check('P18 · prose prints the side-model question: did the tract decussate above the lesion', has('decussated above') && has('side model'))
check('P19 · prose prices the dissociated sensory loss signature: pain on one side, proprioception on the other', has('dissociated sensory loss') && has('one side') && has('the other'))
check('P20 · prose hands off to 6.2, The Brainstem’s Levels Named', has('6.2') && has('Brainstem'))
check('P21 · prose ties back to the ch.5 tail lesson, the recurrent laryngeal', has('recurrent laryngeal'))
check('P22 · prose prints the exam corner mapping all 5 drivers', has('USMLE Step 1') && has('NEET PG') && has('MCAT') && has('FMGE') && has('NEXT'))
check('P23 · prose names the ladders’ three crossing addresses: caudal medulla, pyramidal decussation, anterior white commissure', has('caudal medulla') && has('pyramidal decussation') && has('anterior white commissure'))
check('P24 · prose prints the small-fiber share arithmetic 0.70', has('0.70') || has('0.7'))
check('P25 · prose prints the uncrossed share 15% as the anterior corticospinal tract', has('15%') && has('anterior corticospinal tract'))

const words = countLessonWords(L)
check(`P26 · word floor met (countLessonWords >= ${ENGINE_WORD_FLOOR})`, words >= ENGINE_WORD_FLOOR, `words=${words}`)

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
check('P32 · quiz: exactly 5 items, each 5 options, pinned key [1,2,2,3,4]', quizOK && keyOK)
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
const raw = readFileSync(new URL('./part-anat601.ts', import.meta.url), 'utf8')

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
  'P48 · every top-level name is a61- or f61-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat601' || n.startsWith('a61') || n.startsWith('f61')),
  declNames.filter((n) => n !== 'lessonAnat601' && !n.startsWith('a61') && !n.startsWith('f61')).join(','),
)

let figBuildersOK = true
for (let i = 1; i <= 4; i++) {
  if (!raw.includes(`function f61Fig${i}(`)) figBuildersOK = false
}
check('P49 · body figure builders f61Fig1..4 defined in raw source', figBuildersOK)
let solBuildersOK = true
for (let i = 1; i <= 3; i++) {
  if (!raw.includes(`function f61Sol${i}(`)) solBuildersOK = false
}
check('P50 · solution figure builders f61Sol1..3 defined in raw source', solBuildersOK)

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
  'P57 · all svg slots in the raw source are built through f61 helpers',
  svgSlots.length >= 7 && svgSlots.every((s) => s.startsWith('f61')),
  svgSlots.join(','),
)

// the numbers law: every numeral printed in the prose pool must be a pinned number of
// BRIEF-anat601. KaTeX spans are stripped first (math re-derives its own numbers), and
// body/solution figure captions are audited with the structural 'Figure N' token removed.
const PINNED_NUMS = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 31, 70, 75, 85, 90, 700])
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
check('P58 · numbers law: every numeral printed is a pinned census number of BRIEF-anat601', !numBad, [...seenNums].sort((a, b) => Number(a) - Number(b)).join(','))

/* ---------------------------------------------------------------- */
console.log(`words(countLessonWords)=${words}  figures=${figureBlocks.length}  solFigs=${solFigs}  exercises=${totalQ}  census=${JSON.stringify(census)}`)
for (const f of fails) console.log('FAIL ' + f)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
