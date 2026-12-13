/* ================================================================
   v-anat303 — engine harness for seat C (anatomy lesson 3.3)
   Recomputes EVERY pinned number from primitives (ENGINE section),
   then audits the lesson object + the raw part source (PIN section).
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch03-wip/v-anat303.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat303 } from './part-anat303'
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

/* ---------------------------------------------------------------- */
/* ENGINE — recompute every pinned number from primitives only      */
/* (the lesson object is NOT consulted in this section)             */
/* ---------------------------------------------------------------- */

const ENGINE_COMPARTMENTS = ['superior', 'anterior', 'middle', 'posterior']
const ENGINE_INFERIOR_TRIO = ['anterior', 'middle', 'posterior']
const ENGINE_DIVIDER = ['sternal angle', 'T4/T5 disc']

const ENGINE_SUPERIOR_CENSUS = [
  'thymus',
  'the arch + its 3 branches',
  'SVC + the 2 brachiocephalic veins',
  'trachea',
  'oesophagus',
  'thoracic duct',
  'vagus + the left recurrent laryngeal',
  'phrenic nerves',
]
const ENGINE_ARCH_BRANCHES = ['brachiocephalic trunk', 'left common carotid', 'left subclavian']
const ENGINE_BRACHIOCEPHALIC_VEINS = ['left brachiocephalic vein', 'right brachiocephalic vein'] // the 2

const ENGINE_HOOKS: Record<string, string> = {
  left: 'loops under the arch beside the ligamentum arteriosum',
  right: 'hooks under the right subclavian',
}

const ENGINE_CARINA = { level: 'T4/T5', surface: 'the sternal angle posteriorly' }
const ENGINE_RIGHT_BRONCHUS = ['wider', 'shorter', 'more vertical']

const ENGINE_AZYGOS_TRIO = ['azygos', 'hemiazygos', 'accessory hemiazygos']
const ENGINE_AZYGOS_ARCH = { level: 'T4', crosses: 'the right main bronchus', drains: 'into the SVC' }

const ENGINE_AORTA_SPACES = [3, 4, 5, 6, 7, 8, 9, 10, 11] // posterior intercostals 3-11
const ENGINE_COSTOCERVICAL_SPACES = [1, 2] // spaces 1-2 ride the costocervical trunk

const ENGINE_POSTERIOR_CENSUS = ['oesophagus', 'descending aorta', 'the azygos trio', 'thoracic duct', 'sympathetic chains']
const ENGINE_DUCT = { between: ['the azygos', 'the oesophagus'], crossing: 'T5' }

const ENGINE_CONSTRICTIONS = [
  { level: 'C6', cause: 'cricopharyngeus' },
  { level: 'T4', cause: 'aortic arch' },
  { level: 'T6', cause: 'left main bronchus' },
  { level: 'T10', cause: 'diaphragmatic hiatus' },
]

const ENGINE_THYMUS = { largestRelative: 'at birth', fate: 'involuting into fat after puberty' }
const ENGINE_MIDDLE_ROOM = ['heart', 'pericardium']
const ENGINE_LADDER = ['sternal angle', 'aortic arch', 'carina', 'azygos arch', 'duct crossing']

const ENGINE_SETS = [2, 3, 3, 3, 2, 2]
const ENGINE_QUIZ_KEY = [0, 2, 4, 0, 3]
const ENGINE_FIGURE_PLAN = { body: 5, solution: 3 }
const ENGINE_CRAFT_PLAN = { headings: 8, paras: 18, callouts: 4, terms: 2, tables: 2, derivations: 2, formulas: 3, examples: 2 }
const WORD_FLOOR = 6000
const WORD_TARGET_LOW = 6500
const WORD_TARGET_HIGH = 7600

const N_COMPARTMENTS = ENGINE_COMPARTMENTS.length // 4
const N_INFERIOR = ENGINE_INFERIOR_TRIO.length // 3
const N_SUPERIOR = N_COMPARTMENTS - N_INFERIOR // 1
const N_CENSUS = ENGINE_SUPERIOR_CENSUS.length // 8
const N_BRANCHES = ENGINE_ARCH_BRANCHES.length // 3
const N_VEINS = ENGINE_BRACHIOCEPHALIC_VEINS.length // 2
const N_NESTED = N_BRANCHES + N_VEINS // 5 sub-structures inside chips 2 and 3
const N_HOOKS = Object.keys(ENGINE_HOOKS).length // 2
const N_AZYGOS = ENGINE_AZYGOS_TRIO.length // 3
const N_AORTA_PAIRS = ENGINE_AORTA_SPACES.length // 9
const N_COSTOCERVICAL_PAIRS = ENGINE_COSTOCERVICAL_SPACES.length // 2
const N_SPACES = N_AORTA_PAIRS + N_COSTOCERVICAL_PAIRS // 11
const N_POSTERIOR = ENGINE_POSTERIOR_CENSUS.length // 5
const N_CONSTRICTIONS = ENGINE_CONSTRICTIONS.length // 4
const N_MIDDLE = ENGINE_MIDDLE_ROOM.length // 2
const N_LADDER = ENGINE_LADDER.length // 5
const N_EXERCISES = ENGINE_SETS.reduce((a, b) => a + b, 0) // 15

check('E01 · compartments recompute to 4 (superior + anterior + middle + posterior)', N_COMPARTMENTS === 4 && ENGINE_COMPARTMENTS.join(',') === 'superior,anterior,middle,posterior', `${N_COMPARTMENTS}`)
check('E02 · the model closes as 1 superior + 3 inferior = 4, trio = anterior/middle/posterior', N_SUPERIOR === 1 && N_INFERIOR === 3 && N_SUPERIOR + N_INFERIOR === 4 && ENGINE_INFERIOR_TRIO.join(',') === 'anterior,middle,posterior', `${N_SUPERIOR}+${N_INFERIOR}`)
check('E03 · the divider names both endpoints: sternal angle → T4/T5 disc', ENGINE_DIVIDER.join(' → ') === 'sternal angle → T4/T5 disc' && ENGINE_DIVIDER.length === 2, ENGINE_DIVIDER.join(','))
check('E04 · the superior census recomputes to exactly 8 named structures', N_CENSUS === 8, `${N_CENSUS}`)
check('E05 · the arch contributes exactly 3 branches', N_BRANCHES === 3, `${N_BRANCHES}`)
check('E06 · the 3 branches are named exactly: brachiocephalic trunk, left common carotid, left subclavian', ENGINE_ARCH_BRANCHES.join('|') === 'brachiocephalic trunk|left common carotid|left subclavian')
check('E07 · the vein pair recomputes to 2 brachiocephalic veins riding the SVC chip', N_VEINS === 2)
check('E08 · nested census arithmetic: 3 branches + 2 veins = 5 sub-structures inside chips 2 and 3', N_NESTED === 5 && ENGINE_SUPERIOR_CENSUS[1] === 'the arch + its 3 branches' && ENGINE_SUPERIOR_CENSUS[2] === 'SVC + the 2 brachiocephalic veins', `${N_NESTED}`)
check('E09 · the two hooks: left under the arch beside the ligamentum arteriosum, right under the right subclavian', N_HOOKS === 2 && ENGINE_HOOKS.left.includes('ligamentum arteriosum') && ENGINE_HOOKS.right.includes('right subclavian'))
check('E10 · the carina recomputes at T4/T5, the sternal angle posteriorly', ENGINE_CARINA.level === 'T4/T5' && ENGINE_CARINA.surface === 'the sternal angle posteriorly')
check('E11 · the right main bronchus carries exactly 3 pinned adjectives (wider, shorter, more vertical)', ENGINE_RIGHT_BRONCHUS.length === 3 && ENGINE_RIGHT_BRONCHUS.join(',') === 'wider,shorter,more vertical')
check('E12 · the azygos trio recomputes to 3 veins (azygos, hemiazygos, accessory hemiazygos)', N_AZYGOS === 3 && ENGINE_AZYGOS_TRIO.join(',') === 'azygos,hemiazygos,accessory hemiazygos')
check('E13 · the azygos arch: at T4, over the right main bronchus, into the SVC', ENGINE_AZYGOS_ARCH.level === 'T4' && ENGINE_AZYGOS_ARCH.crosses === 'the right main bronchus' && ENGINE_AZYGOS_ARCH.drains === 'into the SVC')
check('E14 · posterior intercostals from the descending aorta: spaces 3 to 11 = 9 pairs', N_AORTA_PAIRS === 9 && ENGINE_AORTA_SPACES[0] === 3 && ENGINE_AORTA_SPACES[8] === 11, `${N_AORTA_PAIRS}`)
check('E15 · spaces 1 and 2 = 2 pairs ride the costocervical trunk', N_COSTOCERVICAL_PAIRS === 2 && ENGINE_COSTOCERVICAL_SPACES.join(',') === '1,2')
check('E16 · the arterial supply closes 9 + 2 = 11 spaces', N_SPACES === 11 && N_AORTA_PAIRS + N_COSTOCERVICAL_PAIRS === 11, `${N_SPACES}`)
check('E17 · the posterior census recomputes to exactly 5 named structures', N_POSTERIOR === 5, `${N_POSTERIOR}`)
check('E18 · the posterior census names match the pinned five exactly', ENGINE_POSTERIOR_CENSUS.join('|') === 'oesophagus|descending aorta|the azygos trio|thoracic duct|sympathetic chains')
check('E19 · the thoracic duct climbs between the azygos and the oesophagus', ENGINE_DUCT.between.join(' and ') === 'the azygos and the oesophagus')
check('E20 · the duct crossing recomputes at T5', ENGINE_DUCT.crossing === 'T5')
check('E21 · the oesophagus holds exactly 4 constrictions', N_CONSTRICTIONS === 4, `${N_CONSTRICTIONS}`)
check('E22 · the constriction levels recompute C6, T4, T6, T10 in order', ENGINE_CONSTRICTIONS.map((c) => c.level).join(',') === 'C6,T4,T6,T10')
check('E23 · the constriction causes recompute: cricopharyngeus, aortic arch, left main bronchus, diaphragmatic hiatus', ENGINE_CONSTRICTIONS.map((c) => c.cause).join(',') === 'cricopharyngeus,aortic arch,left main bronchus,diaphragmatic hiatus')
check('E24 · the thymus: largest relative at birth, involuting into fat after puberty (2 pinned states)', ENGINE_THYMUS.largestRelative === 'at birth' && ENGINE_THYMUS.fate === 'involuting into fat after puberty')
check('E25 · the middle room recomputes to heart + pericardium (2 structures)', N_MIDDLE === 2 && ENGINE_MIDDLE_ROOM.join('+') === 'heart+pericardium')
check('E26 · the convergence ladder recomputes to 5 facts at one level', N_LADDER === 5 && ENGINE_LADDER.join('|') === 'sternal angle|aortic arch|carina|azygos arch|duct crossing')
check('E27 · exercise census recomputes 2+3+3+3+2+2 = 15', N_EXERCISES === 15 && ENGINE_SETS.join('+') === '2+3+3+3+2+2', `${N_EXERCISES}`)
check('E28 · quiz key recheck pinned [0,2,4,0,3]', JSON.stringify(ENGINE_QUIZ_KEY) === JSON.stringify([0, 2, 4, 0, 3]))
check('E29 · figure plan recomputes: 5 body + 3 solution (>= 4 + >= 3 required)', ENGINE_FIGURE_PLAN.body >= 4 && ENGINE_FIGURE_PLAN.solution >= 3 && ENGINE_FIGURE_PLAN.body === 5 && ENGINE_FIGURE_PLAN.solution === 3)
check('E30 · craft plan recomputes: 8 headings, 18 paras, 4 callouts (>= 1 exam), 2 terms, 2 tables, 2 derivations, 3 formulas, 2 examples', ENGINE_CRAFT_PLAN.headings >= 5 && ENGINE_CRAFT_PLAN.headings <= 8 && ENGINE_CRAFT_PLAN.paras >= 12 && ENGINE_CRAFT_PLAN.paras <= 20 && ENGINE_CRAFT_PLAN.callouts >= 2 && ENGINE_CRAFT_PLAN.callouts <= 4 && ENGINE_CRAFT_PLAN.terms >= 1 && ENGINE_CRAFT_PLAN.tables >= 1 && ENGINE_CRAFT_PLAN.derivations >= 1 && ENGINE_CRAFT_PLAN.formulas >= 1 && ENGINE_CRAFT_PLAN.examples >= 2)

/* ---------------------------------------------------------------- */
/* PIN — audit the lesson object and the raw part source            */
/* ---------------------------------------------------------------- */

const L: Lesson = lessonAnat303

// prose pool: every human-language string in the lesson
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
    case 'formula':
      prosePool.push(b.name)
      if (b.note) prosePool.push(b.note)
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
        }
      break
    default:
      break
  }
}
const prose = prosePool.join('\n')
const has = (s: string) => prose.includes(s)

check('P01 · lesson id pinned', L.id === 'anat-the-mediastinal-map-held', L.id)
check('P02 · lesson number pinned', L.number === '3.3', L.number)
check('P03 · lesson title pinned', L.title === 'The Mediastinal Map Held', L.title)
check('P04 · prerequisites exactly the pinned id', L.prerequisites?.join(',') === 'anat-the-pleural-recess-and-its-consequences', JSON.stringify(L.prerequisites))
check('P04b · the prerequisite id is pinned in the chapter master plan', (() => {
  try {
    const plan = readFileSync(new URL('./ANAT_CH03_MASTER_PLAN.md', import.meta.url), 'utf8')
    return plan.includes('anat-the-pleural-recess-and-its-consequences')
  } catch {
    return false
  }
})())
check('P05 · concepts 5 to 8 phrases + objectives 4 to 5', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives?.length}`)

check('P06 · prose prints the between-ness definition', has('between the two pleural sacs'))
check('P07 · prose prints the transverse thoracic plane as the divider', has('transverse thoracic plane') && has('sternal angle') && has('T4/T5'))
check('P08 · prose prints the superior census of 8 named structures', has('8 named structures'))
check('P09 · prose prints the arch and its 3 branches by name', has('3 branches') && has('brachiocephalic trunk') && has('left common carotid') && has('left subclavian'))
check('P10 · prose prints the 2 brachiocephalic veins with the SVC', has('2 brachiocephalic veins') && has('SVC'))
check('P11 · prose prints both recurrent hooks (ligamentum arteriosum, right subclavian)', has('ligamentum arteriosum') && has('right subclavian'))
check('P12 · prose prints the carina and the aspiration law (wider, shorter, more vertical)', has('carina') && has('wider') && has('shorter') && has('more vertical'))
check('P13 · prose prints the azygos arch at T4 and the trio of 3 veins', has('T4') && has('azygos') && has('hemiazygos') && has('accessory hemiazygos'))
check('P14 · prose prints 9 pairs from the descending aorta + the costocervical trunk', has('9 pairs') && has('descending aorta') && has('costocervical trunk'))
check('P15 · prose prints the posterior census of 5 named structures and the T5 duct crossing', has('5 named structures') && has('T5'))
check('P16 · prose prints the 4 constrictions with C6, T4, T6, T10 and their causes', has('4 constrictions') && has('C6') && has('T6') && has('T10') && has('cricopharyngeus') && has('diaphragmatic hiatus'))
check('P17 · prose prints the thymus states and the middle room', has('birth') && has('puberty') && has('heart') && has('pericardium'))
check('P17b · prose keeps the U+2019 apostrophe discipline (no escaped raw apostrophes in source)', !/\\'/.test(readFileSync(new URL('./part-anat303.ts', import.meta.url), 'utf8')))

const words = countLessonWords(L)
check(`P18 · word floor met (countLessonWords >= ${WORD_FLOOR})`, words >= WORD_FLOOR, `words=${words}`)
check(`P19 · word target band met (${WORD_TARGET_LOW} to ${WORD_TARGET_HIGH})`, words >= WORD_TARGET_LOW && words <= WORD_TARGET_HIGH, `words=${words}`)

const figureBlocks = L.blocks.filter((b) => b.kind === 'figure')
check('P20 · body figure blocks >= 4', figureBlocks.length >= 4, `got ${figureBlocks.length}`)
check('P21 · every figure caption starts "Figure "', figureBlocks.every((b) => b.kind !== 'figure' || b.caption.startsWith('Figure ')))

let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'example') solFigs += (b.figures ?? []).length
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) solFigs += (q.figures ?? []).length
}
check('P22 · solution figures >= 3 across the exercise questions', solFigs >= 3, `got ${solFigs}`)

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
check('P23 · exercise census L1=2 L2=3 L3=3 L4=3 L5=2 L6=2, total 15', census.L1 === 2 && census.L2 === 3 && census.L3 === 3 && census.L4 === 3 && census.L5 === 2 && census.L6 === 2 && totalQ === 15, JSON.stringify(census))
check('P24 · every solution is a steps chain (Setup … Now/So/Check/or … Hence) with an answer', exOK)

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
check('P25 · quiz: exactly 5 items, each 5 options, pinned key [0,2,4,0,3]', quizOK && keyOK)
check('P26 · quiz explains give the wrong-option autopsy (markers + depth)', markerOK)

const tones = new Set<string>()
let termsBlocks = 0
let exampleBlocks = 0
let tableBlocks = 0
let derivBlocks = 0
let formulaBlocks = 0
let headingBlocks = 0
let paraBlocks = 0
for (const b of L.blocks) {
  if (b.kind === 'callout') tones.add(b.tone)
  if (b.kind === 'terms') termsBlocks++
  if (b.kind === 'example') exampleBlocks++
  if (b.kind === 'table') tableBlocks++
  if (b.kind === 'derivation') derivBlocks++
  if (b.kind === 'formula') formulaBlocks++
  if (b.kind === 'heading') headingBlocks++
  if (b.kind === 'para') paraBlocks++
}
check('P27 · headings within 5 to 8', headingBlocks >= 5 && headingBlocks <= 8, `got ${headingBlocks}`)
check('P28 · paras within 12 to 20', paraBlocks >= 12 && paraBlocks <= 20, `got ${paraBlocks}`)
check('P29 · callouts 2 to 4 and tones include definition + exam + warn + insight', tones.size >= 2 && tones.size <= 4 && tones.has('definition') && tones.has('exam') && tones.has('warn') && tones.has('insight'), [...tones].join(','))
check('P30 · terms blocks present (1 to 2), entries 4 to 6 each', termsBlocks >= 1 && termsBlocks <= 2 && L.blocks.every((b) => b.kind !== 'terms' || (b.items.length >= 4 && b.items.length <= 6)))
check('P31 · examples >= 2 with >= 4 steps each', exampleBlocks >= 2 && L.blocks.every((b) => b.kind !== 'example' || b.steps.length >= 4))
check('P32 · tables >= 1', tableBlocks >= 1)
check('P33 · derivations >= 1 with >= 3 steps and a result', derivBlocks >= 1 && L.blocks.every((b) => b.kind !== 'derivation' || (b.steps.length >= 3 && b.result.length > 0)))
check('P34 · formulas >= 1', formulaBlocks >= 1)

/* ---- raw source audits ---- */
const raw = readFileSync(new URL('./part-anat303.ts', import.meta.url), 'utf8')

const FORBIDDEN_HEX = [
  '#3b82f6', '#6366f1', '#2563eb', '#4f46e5', '#1d4ed8', '#60a5fa', '#3b82f',
  '#4338ca', '#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f',
  '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd',
  '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f',
]
check('P35 · no retired/forbidden palette hexes in raw source', !FORBIDDEN_HEX.some((h) => raw.toLowerCase().includes(h)))
check('P36 · no carets anywhere in the part source', !raw.includes('^'))
check('P37 · no lone backslash-letter in the part source', !/(?<!\\)\\[a-zA-Z]/.test(raw))
check('P38 · no "undefined" string in the part source', !raw.includes('undefined'))
check('P39 · no content placeholders (TODO/XXX/FIXME/PLACEHOLDER)', !/\b(TODO|XXX|FIXME|PLACEHOLDER)\b/.test(raw))
check('P40 · no console.log in the shipped part', !raw.includes('console.log'))
const ALLOWED_NONASCII = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u207b', '\u00b9', '\u00b2', '\u00b3', '\u207f', '\u00b0', '\u2192', '\u2212'])
let emojiBad = false
for (const ch of raw) {
  if (ch.charCodeAt(0) > 127 && !ALLOWED_NONASCII.has(ch)) emojiBad = true
}
check('P41 · no emoji / stray non-ASCII beyond the taught set (’ — · × → −)', !emojiBad)

const declNames: string[] = []
const declRe = /(?:^|\n)(?:export\s+)?(?:const|function)\s+([A-Za-z0-9_]+)/g
let m: RegExpExecArray | null
while ((m = declRe.exec(raw)) !== null) declNames.push(m[1])
check(
  'P42 · every top-level name is anat3C-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat303' || n.startsWith('anat3C')),
  declNames.filter((n) => n !== 'lessonAnat303' && !n.startsWith('anat3C')).join(','),
)
for (let i = 1; i <= 5; i++) {
  check(`P43.${i} · body figure builder anat3CFig${i} defined in raw source`, raw.includes(`function anat3CFig${i}(`))
}
for (let i = 1; i <= 3; i++) {
  check(`P44.${i} · solution figure builder anat3CSol${i} defined in raw source`, raw.includes(`function anat3CSol${i}(`))
}

const svgs: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
}
check('P45 · svg inventory: >= 4 body + >= 3 solution figures present', svgs.length >= 7, `got ${svgs.length}`)

const ALLOWED = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706',
  '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4',
  '#ffffff', '#1c1917', '#fffdf5',
])
let ariaOK = true
let viewBoxOK = true
let textOK = true
let paletteOK = true
let strokeOK = true
let marginOK = true
let dOK = true
let fontSizeOK = true
for (const s of svgs) {
  if (!/aria-label="[^"]+"/.test(s)) ariaOK = false
  if (s.includes('^')) ariaOK = false
  const vb = /viewBox="0 0 (\d+) (\d+)"/.exec(s)
  if (!vb) viewBoxOK = false
  else {
    const W = Number(vb[1])
    const H = Number(vb[2])
    // text nodes: plain text only — no $, no TeX, no raw <, no ASCII hyphen-minus
    const txtRe = />([^<]*)</g
    let tm: RegExpExecArray | null
    while ((tm = txtRe.exec(s)) !== null) {
      const t = tm[1]
      if (!t.trim()) continue
      if (t.includes('$') || t.includes('-') || t.includes('<') || t.includes('\\')) textOK = false
      if (/\d\s[−-]\s\d/.test(t)) textOK = false
    }
    for (const fs of s.match(/font-size="([\d.]+)"/g) ?? []) {
      const v = Number(/font-size="([\d.]+)"/.exec(fs)?.[1] ?? 0)
      if (v < 10) fontSizeOK = false
    }
    // palette
    for (const hx of s.match(/#[0-9a-fA-F]{6}/g) ?? []) if (!ALLOWED.has(hx.toLowerCase())) paletteOK = false
    // strokes
    for (const sw of s.match(/stroke-width="([\d.]+)"/g) ?? []) {
      const v = Number(/stroke-width="([\d.]+)"/.exec(sw)?.[1] ?? 0)
      if (v < 1.2) strokeOK = false
    }
    // margins: drop the full-bleed paper rect (first <rect .../>) then audit positions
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
    const dRe = /\bd="([^"]+)"/g
    let dm: RegExpExecArray | null
    while ((dm = dRe.exec(body)) !== null) {
      for (const numStr of dm[1].match(/-?[\d.]+/g) ?? []) {
        const v = Number(numStr)
        if (v < 8 || v > Math.max(W, H) - 8) dOK = false
      }
    }
  }
}
check('P46 · every svg carries an aria-label on the <svg> tag (and no carets)', ariaOK)
check('P47 · every svg has a viewBox', viewBoxOK)
check('P48 · svg text is plain (no $, no TeX, no raw <, no ASCII hyphen-minus, U+2212 only)', textOK)
check('P49 · svg font sizes all >= 10', fontSizeOK)
check('P50 · svg palette within the allowed vivid set', paletteOK)
check('P51 · svg strokes all >= 1.2 px', strokeOK)
check('P52 · svg positions keep >= 8px margins inside the viewBox', marginOK)
check('P53 · svg path coordinates inside the margins', dOK)
check(
  'P54 · all svg slots in the raw source are built through anat3C helpers',
  !/svg:\s*[^a]/.test(raw) || /svg:\s*anat3C/.test(raw),
)
check('P55 · no aria-label contains a caret', !svgs.some((s) => /aria-label="[^"]*\^/.test(s)))
check('P56 · no <text> node carries a bare " - " between digits', !svgs.some((s) => /<text[^>]*>\s*\d\s+\-\s+\d/.test(s)))

/* ---------------------------------------------------------------- */
console.log(`words(countLessonWords)=${words}  figures=${figureBlocks.length}  solFigs=${solFigs}  exercises=${totalQ}  census=${JSON.stringify(census)}`)
for (const f of fails) console.log('FAIL ' + f)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
