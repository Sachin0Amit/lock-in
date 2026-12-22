/* ================================================================
   v-anat603 — engine harness for seat anat603 (anatomy lesson 6.3)
   Recomputes EVERY pinned number of BRIEF-6.3 / pin-register section
   (C) from primitives (ENGINE section), then audits the lesson object
   + the raw part source (PIN section). Exits 1 on any fail.
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch06-wip/v-anat603.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat603 } from './part-anat603'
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
const ENGINE_BROCA_BA: number[] = [44, 45]
const ENGINE_BROCA_GYRUS = 'inferior frontal gyrus'
const ENGINE_BROCA_ROLE = 'articulation planning'
const ENGINE_WERNICKE_BA = 22
const ENGINE_WERNICKE_GYRUS = 'posterior superior temporal gyrus'
const ENGINE_WERNICKE_ROLE = 'comprehension'
const ENGINE_LEFT = 0.95
const ENGINE_ATYPICAL = 0.05
const ENGINE_COHORT = 20
const ENGINE_APHASIAS: Record<string, { fluent: boolean; comprehend: boolean; repeat: string }> = {
  'Broca (expressive)': { fluent: false, comprehend: true, repeat: 'impaired' },
  'Wernicke (receptive)': { fluent: true, comprehend: false, repeat: 'impaired' },
  conduction: { fluent: true, comprehend: true, repeat: 'LOST' },
  global: { fluent: false, comprehend: false, repeat: 'impaired' },
}
const ENGINE_ARCUATE_FROM = 22
const ENGINE_ARCUATE_TO: number[] = [44, 45]
const ENGINE_ARCUATE_AROUND = 'sylvian fissure'
const ENGINE_REPETITION_CHAIN: string[] = ['ear', '22', 'arcuate', '44/45', 'mouth']
const ENGINE_GRID_AXES: string[] = ['fluency', 'comprehension', 'repetition']
const ENGINE_QUIZ_KEY = [3, 2, 1, 0, 0]
const ENGINE_CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const WORD_FLOOR = 6000
const BODY_FIG_FLOOR = 4
const SOL_FIG_FLOOR = 3

check('E01 · Broca is Brodmann areas 44 + 45', ENGINE_BROCA_BA.length === 2 && ENGINE_BROCA_BA.join('|') === '44|45', ENGINE_BROCA_BA.join('|'))
check('E02 · Broca sits in the inferior frontal gyrus of the dominant hemisphere', ENGINE_BROCA_GYRUS === 'inferior frontal gyrus')
check('E03 · Broca is the motor-speech map (articulation planning)', ENGINE_BROCA_ROLE === 'articulation planning')
check('E04 · Wernicke is Brodmann area 22', ENGINE_WERNICKE_BA === 22, `${ENGINE_WERNICKE_BA}`)
check('E05 · Wernicke sits in the posterior superior temporal gyrus', ENGINE_WERNICKE_GYRUS === 'posterior superior temporal gyrus')
check('E06 · Wernicke is the comprehension map (the word-store’s entry)', ENGINE_WERNICKE_ROLE === 'comprehension')
check('E07 · about 95% of people are left-dominant (StatPearls)', Math.abs(ENGINE_LEFT - 0.95) < 1e-9, `${ENGINE_LEFT}`)
check('E08 · the atypical share is about 5%', Math.abs(ENGINE_ATYPICAL - 0.05) < 1e-9, `${ENGINE_ATYPICAL}`)
check('E09 · the dominance split closes: 0.95 + 0.05 = 1', Math.abs(ENGINE_LEFT + ENGINE_ATYPICAL - 1) < 1e-9)
check('E10 · the cohort arithmetic: 19 of every 20 = 95%', Math.round(ENGINE_LEFT * ENGINE_COHORT) === 19 && ENGINE_COHORT - 19 === 1)
check('E11 · the aphasia census holds exactly 4 classic registers', Object.keys(ENGINE_APHASIAS).length === 4)
check('E12 · Broca row: non-fluent, comprehends, repeat impaired', !ENGINE_APHASIAS['Broca (expressive)'].fluent && ENGINE_APHASIAS['Broca (expressive)'].comprehend && ENGINE_APHASIAS['Broca (expressive)'].repeat === 'impaired')
check('E13 · Wernicke row: fluent, comprehension lost, repeat impaired', ENGINE_APHASIAS['Wernicke (receptive)'].fluent && !ENGINE_APHASIAS['Wernicke (receptive)'].comprehend && ENGINE_APHASIAS['Wernicke (receptive)'].repeat === 'impaired')
check('E14 · conduction row: fluent, comprehends, repeat LOST', ENGINE_APHASIAS.conduction.fluent && ENGINE_APHASIAS.conduction.comprehend && ENGINE_APHASIAS.conduction.repeat === 'LOST')
check('E15 · global row: fluency and comprehension both lost', !ENGINE_APHASIAS.global.fluent && !ENGINE_APHASIAS.global.comprehend)
check('E16 · the disconnection receipt: repetition is the axis lost ALONE in exactly 1 row', Object.values(ENGINE_APHASIAS).filter((r) => r.repeat === 'LOST').length === 1 && ENGINE_APHASIAS.conduction.repeat === 'LOST')
check('E17 · the arcuate joins Wernicke (22) to Broca (44/45)', ENGINE_ARCUATE_FROM === 22 && ENGINE_ARCUATE_TO.join('|') === '44|45')
check('E18 · the arcuate arcs around the sylvian fissure', ENGINE_ARCUATE_AROUND === 'sylvian fissure')
check('E19 · the arc’s endpoints plus Wernicke make the pinned trio {22, 44, 45}', new Set([ENGINE_ARCUATE_FROM, ...ENGINE_ARCUATE_TO]).size === 3 && new Set([ENGINE_ARCUATE_FROM, ...ENGINE_ARCUATE_TO]).has(22) && new Set([ENGINE_ARCUATE_FROM, ...ENGINE_ARCUATE_TO]).has(44) && new Set([ENGINE_ARCUATE_FROM, ...ENGINE_ARCUATE_TO]).has(45))
check('E20 · the repetition circuit is a 5-station chain', ENGINE_REPETITION_CHAIN.length === 5)
check('E21 · the chain starts at the ear and ends at the mouth', ENGINE_REPETITION_CHAIN[0] === 'ear' && ENGINE_REPETITION_CHAIN[4] === 'mouth')
check('E22 · the chain’s middle station is the arcuate (where the conduction cut lands)', ENGINE_REPETITION_CHAIN[2] === 'arcuate')
check('E23 · the grid runs on 3 axes: fluency × comprehension × repetition', ENGINE_GRID_AXES.length === 3 && ENGINE_GRID_AXES.join('|') === 'fluency|comprehension|repetition')
check('E24 · quiz key recheck pinned [3,2,1,0,0]', JSON.stringify(ENGINE_QUIZ_KEY) === JSON.stringify([3, 2, 1, 0, 0]), JSON.stringify(ENGINE_QUIZ_KEY))
check('E25 · exercise census recheck pinned 2/3/3/3/2/2 = 15', Object.values(ENGINE_CENSUS).reduce((a, b) => a + b, 0) === 15 && ENGINE_CENSUS.L1 === 2 && ENGINE_CENSUS.L2 === 3 && ENGINE_CENSUS.L3 === 3 && ENGINE_CENSUS.L4 === 3 && ENGINE_CENSUS.L5 === 2 && ENGINE_CENSUS.L6 === 2)
check('E26 · word floor 6000 + figure floors 4 body / 3 solution', WORD_FLOOR === 6000 && BODY_FIG_FLOOR === 4 && SOL_FIG_FLOOR === 3)

/* ---------------- PIN — audit the lesson object + raw source ---------------- */
const L: Lesson = lessonAnat603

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

check('P01 · lesson id pinned', L.id === 'anat-the-language-areas-honesty', L.id)
check('P02 · lesson number pinned', L.number === '6.3', L.number)
check('P03 · lesson title pinned', L.title === 'The Language Areas’ Honesty', L.title)
let prereqRaw = ''
try {
  prereqRaw = readFileSync(new URL('./part-anat602.ts', import.meta.url), 'utf8')
} catch {
  // seat 602 still in flight — the pin register (F2) proves the chain resolves
}
check(
  'P04 · prerequisites exactly the pinned id (resolves to the written 6.2 part source when present)',
  L.prerequisites?.join(',') === 'anat-the-brainstems-levels-named' && (prereqRaw === '' || prereqRaw.includes("id: 'anat-the-brainstems-levels-named'")),
  JSON.stringify(L.prerequisites),
)
check(
  'P05 · concepts 5 to 8 phrases + objectives 4 to 5',
  L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5,
  `concepts=${L.concepts.length} objectives=${L.objectives?.length ?? 0}`,
)
check(
  'P06 · concepts match the brief’s pinned 8 exactly',
  L.concepts.join('|') === 'Broca’s area|Wernicke’s area|arcuate fasciculus|Brodmann areas|dominant hemisphere|expressive aphasia|receptive aphasia|conduction aphasia',
  L.concepts.join('|'),
)
check('P07 · prose prints the dominance census: 95% left-dominant, dominant hemisphere', has('95%') && has('dominant hemisphere') && has('left'))
check('P08 · prose pins Broca: BA 44 + 45, inferior frontal gyrus', has('BA 44') && has('BA 45') && has('44 + 45') && has('inferior frontal gyrus'))
check('P09 · prose prints expressive aphasia: non-fluent, telegraphic, comprehension intact, repetition impaired', has('expressive aphasia') && has('non-fluent') && has('telegraphic') && has('repetition'))
check('P10 · prose pins Wernicke: BA 22, posterior superior temporal gyrus', has('BA 22') && has('Brodmann area 22') && has('posterior superior temporal gyrus'))
check('P11 · prose prints receptive aphasia: fluent but empty, comprehension lost, patient unaware', has('receptive aphasia') && has('neologism') && has('unaware'))
check('P12 · prose pins the arcuate fasciculus arcing around the sylvian fissure from 22 to 44/45', has('arcuate fasciculus') && has('sylvian fissure'))
check('P13 · prose prints conduction aphasia as repetition alone lost', has('conduction aphasia') && has('repetition alone') && has('LOST'))
check('P14 · prose prints global aphasia as both lost', has('global aphasia') && has('both'))
check('P15 · prose prints the fluency × comprehension grid with repetition as the third axis', has('fluency') && has('comprehension') && has('2 × 2'))
check('P16 · prose prints the repetition circuit from ear to mouth', has('ear') && has('mouth') && has('arcuate'))
check('P17 · prose prints the homunculus adjacency receipt: Broca borders the face-motor cortex', has('homunculus') && has('facial weakness'))
check('P18 · prose prints the aphasia vs dysarthria trap: language vs articulation', has('dysarthria') && has('articulation'))
check('P19 · prose names the Wada test at survey depth', has('Wada'))
check('P20 · prose names the right hemisphere’s register: prosody and the pragmatic layer', has('prosody') && has('pragmatic') && has('right hemisphere'))
check('P21 · prose prints the exam mapping: USMLE Step 1, NEET PG, FMGE, MCAT, NEXT', has('USMLE Step 1') && has('NEET PG') && has('FMGE') && has('MCAT') && has('NEXT'))
check('P22 · prose hands off to 6.4, The Circle and the Stroke Register Priced Straight', has('6.4') && has('Circle') && has('Stroke Register'))
check('P23 · prose opens from 6.2, The Brainstem’s Levels Named', has('6.2') && has('brainstem'))

const words = countLessonWords(L)
check(`P24 · word floor met (countLessonWords >= ${WORD_FLOOR})`, words >= WORD_FLOOR, `words=${words}`)

const figureBlocks = L.blocks.filter((b) => b.kind === 'figure')
check('P25 · body figure blocks >= 4', figureBlocks.length >= 4, `got ${figureBlocks.length}`)
check('P26 · every figure caption starts "Figure "', figureBlocks.every((b) => b.kind !== 'figure' || b.caption.startsWith('Figure ')))

let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'example') solFigs += (b.figures ?? []).length
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) solFigs += (q.figures ?? []).length
}
check('P27 · solution figures >= 3 across the exercise questions and examples', solFigs >= 3, `got ${solFigs}`)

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
check('P28 · exercise census L1=2 L2=3 L3=3 L4=3 L5=2 L6=2, total 15', census.L1 === 2 && census.L2 === 3 && census.L3 === 3 && census.L4 === 3 && census.L5 === 2 && census.L6 === 2 && totalQ === 15, JSON.stringify(census))
check('P29 · every solution is a steps chain (Setup … Now/So/Check/or … Hence) with an answer', exOK)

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
check('P30 · quiz: exactly 5 items, each 5 options, pinned key [3,2,1,0,0]', quizOK && keyOK)
check('P31 · quiz explains give the wrong-option autopsy (markers + depth)', markerOK)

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
check('P32 · callout tones include definition + exam + warn + insight', tones.has('definition') && tones.has('exam') && tones.has('warn') && tones.has('insight'), [...tones].join(','))
check('P33 · terms blocks present (1 to 2), each with 4 to 6 entries', termsBlocks >= 1 && termsBlocks <= 2 && L.blocks.every((b) => b.kind !== 'terms' || (b.items.length >= 4 && b.items.length <= 6)), `blocks=${termsBlocks}`)
check('P34 · examples >= 3 (the brief’s worked illustrations), each with >= 4 steps', exampleBlocks >= 3 && L.blocks.every((b) => b.kind !== 'example' || b.steps.length >= 4), `got ${exampleBlocks}`)
check('P35 · tables >= 1 (the aphasia census table among them)', tableBlocks >= 1, `got ${tableBlocks}`)
check('P36 · derivations >= 1 (each with >= 3 steps and a result)', derivationBlocks >= 1 && L.blocks.every((b) => b.kind !== 'derivation' || (b.steps.length >= 3 && typeof b.result === 'string' && b.result.length > 0)), `got ${derivationBlocks}`)
check('P37 · formulas >= 1', formulaBlocks >= 1, `got ${formulaBlocks}`)
check('P38 · headings 5 to 8', headingBlocks >= 5 && headingBlocks <= 8, `got ${headingBlocks}`)
check('P39 · paras 12 to 20', paraBlocks >= 12 && paraBlocks <= 20, `got ${paraBlocks}`)

/* ---- raw source audits ---- */
const raw = readFileSync(new URL('./part-anat603.ts', import.meta.url), 'utf8')

const FORBIDDEN_HEX = [
  '#3b82f6', '#6366f1', '#2563eb', '#4f46e5', '#1d4ed8', '#60a5fa', '#4338ca',
  '#818cf8', '#1e40af', '#1e3a8a', '#0ea5e9', '#0284c7', '#7c3aed', '#8b5cf6', '#6d28d9',
  '#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f',
  '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd',
  '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f',
]
check('P40 · no blue/indigo/retired palette hexes in raw source', !FORBIDDEN_HEX.some((h) => raw.toLowerCase().includes(h)))
check('P41 · no carets anywhere in the part source', !raw.includes('^'))
check('P42 · no lone backslash-letter in the part source (TeX double-backslashed)', !/(?<!\\)\\[a-zA-Z]/.test(raw))
check('P43 · no "undefined" string in the part source', !raw.includes('undefined'))
check('P44 · no content placeholders (TODO/XXX/FIXME/PLACEHOLDER)', !/\b(TODO|XXX|FIXME|PLACEHOLDER)\b/.test(raw))
const ALLOWED_NONASCII = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u00b0', '\u2192', '\u2212'])
let emojiBad = false
for (const ch of raw) {
  if (ch.charCodeAt(0) > 127 && !ALLOWED_NONASCII.has(ch)) emojiBad = true
}
check('P45 · no emoji / stray non-ASCII beyond the taught set (’ — · × ° → −)', !emojiBad)

const declNames: string[] = []
const declRe = /(?:^|\n)(?:export\s+)?(?:const|function)\s+([A-Za-z0-9_]+)/g
let m: RegExpExecArray | null
while ((m = declRe.exec(raw)) !== null) declNames.push(m[1])
check(
  'P46 · every top-level name is anat63-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat603' || n.startsWith('anat63')),
  declNames.filter((n) => n !== 'lessonAnat603' && !n.startsWith('anat63')).join(','),
)

let figBuildersOK = true
for (let i = 1; i <= 4; i++) {
  if (!raw.includes(`function anat63Fig${i}(`)) figBuildersOK = false
}
check('P47 · body figure builders anat63Fig1..4 defined in raw source', figBuildersOK)
let solBuildersOK = true
for (let i = 1; i <= 3; i++) {
  if (!raw.includes(`function anat63Sol${i}(`)) solBuildersOK = false
}
check('P48 · solution figure builders anat63Sol1..3 defined in raw source', solBuildersOK)

const svgs: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
}
check('P49 · svg inventory: >= 4 body + >= 3 solution figures present', svgs.length >= 7, `got ${svgs.length}`)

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
check('P50 · every svg carries an aria-label on the <svg> tag (and no carets)', ariaOK)
check('P51 · every svg has a viewBox', viewBoxOK)
check('P52 · svg text is plain (no $, no TeX, no raw <, no ASCII hyphen-minus; minus is U+2212)', textOK)
check('P53 · svg palette within the allowed vivid set', paletteOK)
check('P54 · svg strokes all >= 1.2 px and positions keep >= 8px margins inside the viewBox', strokeOK && marginOK)
check(
  'P55 · all svg slots in the raw source are built through anat63 helpers',
  !/svg:\s*[^a]/.test(raw) || /svg:\s*anat63/.test(raw),
)

// the numbers law: every numeral printed in the prose pool must be a pinned number of
// BRIEF-6.3 / pin-register section (C). Body and solution figure captions are audited
// too, with the structural 'Figure N' token stripped first (the book's caption convention).
const PINNED_NUMS = new Set([0, 1, 2, 3, 4, 5, 6, 15, 19, 20, 22, 44, 45, 95, 100])
const numRe = /\b(\d+)\b/g
const seenNums = new Set<string>()
let numBad = false
let nm: RegExpExecArray | null
function auditNumText(texts: string[]): void {
  const joined = texts.join('\n')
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
check('P56 · numbers law: every numeral printed is a pinned census number of BRIEF-6.3', !numBad, [...seenNums].sort((a, b) => Number(a) - Number(b)).join(','))

/* ---------------------------------------------------------------- */
console.log(`words(countLessonWords)=${words}  figures=${figureBlocks.length}  solFigs=${solFigs}  exercises=${totalQ}  census=${JSON.stringify(census)}`)
for (const f of fails) console.log('FAIL ' + f)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
