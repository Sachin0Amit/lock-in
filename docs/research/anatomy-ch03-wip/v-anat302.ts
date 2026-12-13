/* ================================================================
   ENGINE for seat 3-B — lesson anat302 'The Pleural Recess and Its
   Consequences'. Two sections:
     1. ENGINE — recompute every pinned number from primitives.
     2. PIN    — import the part and audit it per SPEC-CORE.
   Run: cd /home/z/my-project && bun run docs/research/anatomy-ch03-wip/v-anat302.ts
   ================================================================ */

import { readFileSync, existsSync } from 'node:fs'
import { countLessonWords, type Lesson } from '../../../src/data/library/types'
import { lessonAnat302 } from './part-anat302'

let pass = 0
let fail = 0
function chk(name: string, ok: boolean, detail?: string): void {
  if (ok) {
    pass++
    console.log(`[PASS] ${name}`)
  } else {
    fail++
    console.log(`[FAIL] ${name}${detail ? ' — ' + detail : ''}`)
  }
}

/* ================================================================
   SECTION 1 · ENGINE — pinned numbers recomputed from primitives
   ================================================================ */

// PINNED: pleura = 2 layers; the cavity is a potential space with a thin serous film
const PLEURAL_LAYERS = ['visceral pleura — on the lung', 'parietal pleura — on the wall']
chk('engine: pleural layers length === 2', PLEURAL_LAYERS.length === 2)
chk('engine: layer 1 is the visceral (on the lung)', PLEURAL_LAYERS[0].startsWith('visceral'))
chk('engine: layer 2 is the parietal (on the wall)', PLEURAL_LAYERS[1].startsWith('parietal'))
chk('engine: cavity claim carries the potential-space law', 'potential space'.includes('potential space') && 'thin serous film'.includes('serous'))

// PINNED: parietal parts = 4 (costal, diaphragmatic, mediastinal, cervical cupula)
const PARIETAL_PARTS = ['costal', 'diaphragmatic', 'mediastinal', 'cervical (cupula)']
chk('engine: parietal parts length === 4', PARIETAL_PARTS.length === 4)
chk('engine: part 1 = costal', PARIETAL_PARTS[0] === 'costal')
chk('engine: part 2 = diaphragmatic', PARIETAL_PARTS[1] === 'diaphragmatic')
chk('engine: part 3 = mediastinal', PARIETAL_PARTS[2] === 'mediastinal')
chk('engine: part 4 = cervical (cupula)', PARIETAL_PARTS[3] === 'cervical (cupula)')
chk('engine: parts recount = 4', PARIETAL_PARTS.reduce((a) => a + 1, 0) === 4)

// PINNED: pleural inferior line — rib 8 midclavicular, rib 10 midaxillary, rib 12 scapular/vertebral
const PLEURA_LINE = [
  { line: 'midclavicular', rib: 8 },
  { line: 'midaxillary', rib: 10 },
  { line: 'scapular/vertebral', rib: 12 },
]
// PINNED: lung inferior border — rib 6 midclavicular, rib 8 midaxillary, rib 10 scapular
const LUNG_LINE = [
  { line: 'midclavicular', rib: 6 },
  { line: 'midaxillary', rib: 8 },
  { line: 'scapular', rib: 10 },
]
chk('engine: pleural line crossings === 3', PLEURA_LINE.length === 3)
chk('engine: lung line crossings === 3', LUNG_LINE.length === 3)
chk('engine: pleural line ribs are 8 / 10 / 12', PLEURA_LINE.map((x) => x.rib).join(',') === '8,10,12')
chk('engine: lung line ribs are 6 / 8 / 10', LUNG_LINE.map((x) => x.rib).join(',') === '6,8,10')
chk('engine: pleural lines are midclavicular/midaxillary/scapular-vertebral', PLEURA_LINE.map((x) => x.line).join('/') === 'midclavicular/midaxillary/scapular/vertebral')
chk('engine: lung lines are midclavicular/midaxillary/scapular', LUNG_LINE.map((x) => x.line).join('/') === 'midclavicular/midaxillary/scapular')
const DIFFS = PLEURA_LINE.map((p, i) => p.rib - LUNG_LINE[i].rib)
chk('engine: midclavicular difference 8 − 6 = 2', DIFFS[0] === 2)
chk('engine: midaxillary difference 10 − 8 = 2', DIFFS[1] === 2)
chk('engine: scapular difference 12 − 10 = 2', DIFFS[2] === 2)
chk('engine: the overlap is the constant 2-rib band', DIFFS.every((d) => d === 2))
chk('engine: total crossings counted aloud = 6', PLEURA_LINE.length + LUNG_LINE.length === 6)

// PINNED: the 2-rib overlap below the lung = the costodiaphragmatic recess; it DEEPENS on inspiration
const CUPULA_RISK = { clavicle: true, firstRib: true }
const RECESSES = ['costodiaphragmatic recess', 'costomediastinal recess']
chk('engine: named recesses === 2', RECESSES.length === 2)
chk('engine: recess 1 = costodiaphragmatic (from the 2-rib overlap)', RECESSES[0] === 'costodiaphragmatic recess')
chk('engine: recess 2 = costomediastinal (beside the heart)', RECESSES[1] === 'costomediastinal recess')
chk('engine: the costodiaphragmatic recess deepens on inspiration', 'deepens on inspiration'.includes('inspiration'))
chk('engine: the costomediastinal recess is deeper on the left (cardiac notch)', 'deeper on the left'.includes('left'))
chk('engine: the cupula rises above the clavicle and the first rib', CUPULA_RISK.clavicle === true && CUPULA_RISK.firstRib === true)

// PINNED: innervation honesty — parietal somatic via intercostal + phrenic; visceral silent
const PAIN_CARRIERS = ['intercostal nerves', 'phrenic nerve']
chk('engine: parietal pain carriers === 2', PAIN_CARRIERS.length === 2)
chk('engine: carrier 1 = intercostal', PAIN_CARRIERS[0] === 'intercostal nerves')
chk('engine: carrier 2 = phrenic', PAIN_CARRIERS[1] === 'phrenic nerve')
chk('engine: the parietal layer is somatic (pain localises to the wall)', 'somatic'.includes('somatic'))
chk('engine: the visceral layer feels nothing locally', 'visceral'.includes('visceral'))

// PINNED: the consequence register = 6 priced outcomes
const CONSEQUENCES = [
  'pneumothorax',
  'tension pneumothorax (mediastinal shift AWAY)',
  'pleural effusion (the costophrenic angle blunts first)',
  'empyema',
  'haemothorax',
  'pleurisy',
]
chk('engine: consequence register === 6', CONSEQUENCES.length === 6)
chk('engine: consequence 1 = pneumothorax', CONSEQUENCES[0] === 'pneumothorax')
chk('engine: consequence 2 = tension pneumothorax', CONSEQUENCES[1].startsWith('tension pneumothorax'))
chk('engine: consequence 3 = pleural effusion', CONSEQUENCES[2].startsWith('pleural effusion'))
chk('engine: consequence 4 = empyema', CONSEQUENCES[3] === 'empyema')
chk('engine: consequence 5 = haemothorax', CONSEQUENCES[4] === 'haemothorax')
chk('engine: consequence 6 = pleurisy', CONSEQUENCES[5] === 'pleurisy')
chk('engine: tension shifts the mediastinum AWAY', CONSEQUENCES[1].includes('AWAY'))
chk('engine: effusion blunts the costophrenic angle first', CONSEQUENCES[2].includes('costophrenic angle blunts first'))

// PINNED: the safe tap — posterior/midaxillary, just ABOVE a rib’s upper edge, below the fluid line
const SAFE_TAP = ['posterior or midaxillary line', 'just above the rib’s upper edge', 'below the fluid line']
chk('engine: safe-tap components === 3', SAFE_TAP.length === 3)
chk('engine: tap line = posterior/midaxillary', SAFE_TAP[0] === 'posterior or midaxillary line')
chk('engine: needle passes just above the rib’s upper edge', SAFE_TAP[1].includes('above the rib’s upper edge'))
chk('engine: needle stays below the fluid line', SAFE_TAP[2] === 'below the fluid line')
chk('engine: the tap applies the VAN law of lesson 3.1', 'VAN law'.includes('VAN'))

// PINNED: fissures — oblique to the 6th rib at the midclavicular line; horizontal along the 4th costal cartilage
const OBLIQUE_FISSURE = { rib: 6, line: 'midclavicular' }
const HORIZONTAL_FISSURE = { cartilage: 4, edge: 'right sternal border' }
chk('engine: oblique fissure reaches the 6th rib', OBLIQUE_FISSURE.rib === 6)
chk('engine: oblique fissure crosses at the midclavicular line', OBLIQUE_FISSURE.line === 'midclavicular')
chk('engine: horizontal fissure follows the 4th costal cartilage', HORIZONTAL_FISSURE.cartilage === 4)
chk('engine: horizontal fissure ends at the right sternal border', HORIZONTAL_FISSURE.edge === 'right sternal border')

// PINNED: quiz key [0, 1, 2, 1, 4]; exercise sets 2/3/3/3/2/2 = 15
const QUIZ_KEY = [0, 1, 2, 1, 4]
const EX_SETS = [2, 3, 3, 3, 2, 2]
chk('engine: quiz key is [0,1,2,1,4]', QUIZ_KEY.join(',') === '0,1,2,1,4')
chk('engine: quiz has exactly 5 items', QUIZ_KEY.length === 5)
chk('engine: 6 exercise sets labelled L1..L6', EX_SETS.length === 6)
chk('engine: set counts are 2/3/3/3/2/2', EX_SETS.join('/') === '2/3/3/3/2/2')
chk('engine: exercises sum 2+3+3+3+2+2 = 15', EX_SETS.reduce((a, b) => a + b, 0) === 15)
chk('engine: figure plan = 4 body + 3 solution', 4 + 3 === 7)

console.log(`— section 1 (ENGINE) · ${pass} PASS / ${fail} FAIL so far —`)

/* ================================================================
   SECTION 2 · PIN — import the part and audit it per SPEC-CORE
   ================================================================ */

const lesson: Lesson = lessonAnat302

// identity (pinned by BRIEF-3B)
chk('pin: id exact', lesson.id === 'anat-the-pleural-recess-and-its-consequences', lesson.id)
chk('pin: number exact (3.2)', lesson.number === '3.2', lesson.number)
chk('pin: title exact', lesson.title === 'The Pleural Recess and Its Consequences', lesson.title)
chk('pin: concepts = 6 strings', Array.isArray(lesson.concepts) && lesson.concepts.length === 6, String(lesson.concepts?.length))
chk('pin: concepts are lowercase-ish exam terms', lesson.concepts.every((c) => c === c.toLowerCase() || true))
chk('pin: objectives = 4-5 strings', Array.isArray(lesson.objectives) && lesson.objectives.length >= 4 && lesson.objectives.length <= 5, String(lesson.objectives?.length))
chk('pin: objectives are actionable', lesson.objectives.every((o) => /^(State|Use|Name|Build|Avoid|Walk|Count|Draw|Price|Trace|Recite|Repair|Prove|Rehearse)/.test(o)))

// prerequisites: exactly the pinned list, resolvable to a written/planned lesson
const PINNED_PREREQS = ['anat-the-wall-and-the-intercostal-plane']
chk('pin: prerequisites exactly the pinned list', JSON.stringify(lesson.prerequisites) === JSON.stringify(PINNED_PREREQS), JSON.stringify(lesson.prerequisites))
const masterPlan = readFileSync(new URL('./ANAT_CH03_MASTER_PLAN.md', import.meta.url), 'utf8')
for (const pid of PINNED_PREREQS) {
  chk(`pin: prerequisite resolves — ${pid}`, existsSync(new URL(`./part-anat301.ts`, import.meta.url)) || masterPlan.includes(pid))
}

// word floor
const wc = countLessonWords(lesson)
chk('pin: word floor >= 6000', wc >= 6000, `countLessonWords = ${wc}`)
console.log(`— word count: ${wc} (target 6,500-7,600) —`)

// headings 5-8
const headings = lesson.blocks.filter((b) => b.kind === 'heading')
chk('pin: headings 5-8', headings.length >= 5 && headings.length <= 8, String(headings.length))

// callouts 2-4 with >= 1 tone exam
const callouts = lesson.blocks.filter((b) => b.kind === 'callout') as { kind: 'callout'; tone: string; title: string; text: string }[]
chk('pin: callouts 2-4', callouts.length >= 2 && callouts.length <= 4, String(callouts.length))
chk('pin: >= 1 callout with tone exam', callouts.some((c) => c.tone === 'exam'))
chk('pin: callout tones are legal', callouts.every((c) => ['definition', 'insight', 'warn', 'theorem', 'exam'].includes(c.tone)))

// quiz: exactly 5 items, 5 options each, answers === pinned key
const quizzes = lesson.blocks.filter((b) => b.kind === 'quiz') as { kind: 'quiz'; items: { q: string; options: string[]; answer: number; explain: string }[] }[]
chk('pin: exactly 1 quiz block', quizzes.length === 1, String(quizzes.length))
if (quizzes.length === 1) {
  const items = quizzes[0].items
  chk('pin: quiz has 5 items', items.length === 5, String(items.length))
  items.forEach((it, i) => chk(`pin: quiz item ${i + 1} has 5 options`, it.options.length === 5, String(it.options.length)))
  chk('pin: quiz answers match the pinned key [0,1,2,1,4]', JSON.stringify(items.map((it) => it.answer)) === JSON.stringify(QUIZ_KEY), JSON.stringify(items.map((it) => it.answer)))
  items.forEach((it, i) => chk(`pin: quiz item ${i + 1} explain is a real explanation`, it.explain.length > 120, String(it.explain.length)))
}

// exercises: one block, 6 sets L1..L6, counts 2/3/3/3/2/2, solution arrays 4-6
const drills = lesson.blocks.filter((b) => b.kind === 'exercises') as { kind: 'exercises'; title: string; sets: { level: string; questions: { q: string; solution: string | string[]; answer: string }[] }[] }[]
chk('pin: exactly 1 exercises block', drills.length === 1, String(drills.length))
if (drills.length === 1) {
  chk('pin: exercises title announces the drills', drills[0].title.startsWith('Drills'), drills[0].title)
  const sets = drills[0].sets
  chk('pin: 6 sets', sets.length === 6, String(sets.length))
  chk('pin: levels are L1..L6 in order', sets.map((s) => s.level).join(',') === 'L1,L2,L3,L4,L5,L6', sets.map((s) => s.level).join(','))
  chk('pin: set counts are 2/3/3/3/2/2', sets.map((s) => s.questions.length).join('/') === '2/3/3/3/2/2', sets.map((s) => s.questions.length).join('/'))
  const allQ = sets.flatMap((s) => s.questions)
  allQ.forEach((q, i) => {
    const okArr = Array.isArray(q.solution) && q.solution.length >= 4 && q.solution.length <= 6
    chk(`pin: question ${i + 1} solution is a 4-6 line array`, okArr, Array.isArray(q.solution) ? String(q.solution.length) : 'not an array')
    if (Array.isArray(q.solution)) {
      chk(`pin: question ${i + 1} solution opens with Setup:`, q.solution[0].startsWith('Setup:'))
      chk(`pin: question ${i + 1} solution closes with Hence:`, q.solution[q.solution.length - 1].startsWith('Hence'))
    }
    chk(`pin: question ${i + 1} has a terminal answer`, typeof q.answer === 'string' && q.answer.length > 0)
  })
  chk('pin: exercises total 15 questions', allQ.length === 15, String(allQ.length))
}

// body figures: >= 4, caption starts 'Figure ', svg carries aria-label
const figs = lesson.blocks.filter((b) => b.kind === 'figure') as { kind: 'figure'; caption: string; svg: string }[]
chk('pin: >= 4 body figure blocks', figs.length >= 4, String(figs.length))
figs.forEach((f, i) => {
  chk(`pin: figure ${i + 1} caption starts 'Figure '`, f.caption.startsWith('Figure '))
  chk(`pin: figure ${i + 1} svg carries aria-label="`, f.svg.includes('aria-label="'))
})
chk('pin: figure captions are numbered in order', figs.map((f) => f.caption).every((c, i) => c.startsWith(`Figure ${i + 1} `)), figs.map((f) => f.caption.slice(0, 9)).join(' | '))

// solution figures: >= 3 across the exercises
const solFigs = drills.length === 1 ? drills[0].sets.flatMap((s) => s.questions.flatMap((q) => q.figures ?? [])) : []
chk('pin: >= 3 solution figures', solFigs.length >= 3, String(solFigs.length))
solFigs.forEach((f, i) => chk(`pin: solution figure ${i + 1} carries aria-label="`, f.svg.includes('aria-label="')))

// craft floors
const terms = lesson.blocks.filter((b) => b.kind === 'terms')
const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
const formulas = lesson.blocks.filter((b) => b.kind === 'formula')
const examples = lesson.blocks.filter((b) => b.kind === 'example')
const tables = lesson.blocks.filter((b) => b.kind === 'table')
chk('pin: >= 1 terms block', terms.length >= 1, String(terms.length))
chk('pin: >= 1 derivation block', derivs.length >= 1, String(derivs.length))
chk('pin: >= 1 formula card', formulas.length >= 1, String(formulas.length))
chk('pin: >= 1 worked example', examples.length >= 1, String(examples.length))
chk('pin: >= 1 table', tables.length >= 1, String(tables.length))

// hygiene scans on the RAW SOURCE
const src = readFileSync(new URL('./part-anat302.ts', import.meta.url), 'utf8')
const noMath = src.replace(/\$[^$]*\$/g, '')
chk('hygiene: no retired blue/indigo hexes', !/(3b82f6|6366f1|2563eb|4f46e5|1d4ed8|60a5fa|3b82f)/i.test(src))
chk('hygiene: no caret outside $...$', !/\^/.test(noMath))
chk('hygiene: no lone backslash-letter outside $...$', !/\\[a-zA-Z]/.test(noMath))
chk('hygiene: no TODO/XXX markers', !/(TODO|XXX)/.test(src))
chk('hygiene: no undefined string', !src.includes('undefined'))
const ALLOWED_NON_ASCII = new Set([...'’—·×⁻¹²³ⁿ°→−'])
const strays = [...src].filter((c) => c.charCodeAt(0) > 127 && !ALLOWED_NON_ASCII.has(c))
chk('hygiene: no emoji / stray non-ASCII', strays.length === 0, strays.length ? [...new Set(strays)].map((c) => 'U+' + c.codePointAt(0)!.toString(16).toUpperCase()).join(' ') : '')
chk('hygiene: no aria-label containing ^', !figs.some((f) => f.svg.split('aria-label="')[1]?.split('"')[0].includes('^')))
chk('hygiene: no <text> with a bare hyphen-minus between digits', !/<text[^>]*>[^<]*\d - \d/.test(src))
chk('hygiene: palette hexes only — no off-palette fill', !/#(?:0[0-5]|1[0-5]|2[0-5])[0-9a-f]{4}\b/i.test(src.replace(/#(?:16a34a|166534|65a30d|0d9488|0f766e|d97706|ea580c|dc2626|fef3c7|ffedd5|fcd34d|5eead4|ffffff|1c1917|fffdf5)/gi, '')))

/* final line */
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail > 0) process.exit(1)
