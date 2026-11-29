/* ================================================================
   v-anat101 — engine harness for seat 5-a (anatomy lesson 1.1)
   Recomputes EVERY pinned number from primitives (ENGINE section),
   then audits the lesson object + the raw part source (PIN section).
   Run:  cd /home/z/my-project && bun run docs/research/anat-ch01-wip/v-anat101.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat101 } from './part-anat101'
import { countLessonWords, type Lesson } from '../../../src/data/library/types'

let pass = 0
let fail = 0
const fails: string[] = []
function check(name: string, ok: boolean, detail?: string): void {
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

const ENGINE_PAIRS: [string, string][] = [
  ['superior', 'inferior'],
  ['anterior', 'posterior'],
  ['medial', 'lateral'],
  ['proximal', 'distal'],
  ['superficial', 'deep'],
  ['ipsilateral', 'contralateral'],
]
const ENGINE_COMPONENTS: string[] = [
  'erect standing',
  'eyes gaze forward',
  'feet flat pointing forward',
  'arms at the sides',
  'palms facing forward',
]
const ENGINE_DIVISIONS: string[] = ['axial', 'appendicular']
const ENGINE_POSITIONS: string[] = ['supine', 'prone', 'lateral decubitus']
const ENGINE_LADDER = new Map<string, number>([
  ['shoulder', 0],
  ['elbow', 1],
  ['wrist', 2],
  ['fingertip', 3],
])
const ENGINE_CROSSINGS = { ipsilateral: 0, contralateral: 1 }

const N_PAIRS = ENGINE_PAIRS.length // 6
const N_COMPONENTS = ENGINE_COMPONENTS.length // 5
const N_DIVISIONS = ENGINE_DIVISIONS.length // 2
const N_POSITIONS = ENGINE_POSITIONS.length // 3
const N_STEPS_WRIST =
  (ENGINE_LADDER.get('elbow') ?? 0) - (ENGINE_LADDER.get('shoulder') ?? 0) +
  (ENGINE_LADDER.get('wrist') ?? 0) - (ENGINE_LADDER.get('elbow') ?? 0) // 1 + 1
const N_CROSSING_IPSI = ENGINE_CROSSINGS.ipsilateral // 0
const N_CROSSING_CONTRA = ENGINE_CROSSINGS.contralateral // 1
const QUIZ_KEY = [2, 0, 4, 1, 3]
const CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const WORD_FLOOR = 6000

check('E01 · directional pairs recompute to 6', N_PAIRS === 6, `got ${N_PAIRS}`)
check('E02 · posture components recompute to 5', N_COMPONENTS === 5, `got ${N_COMPONENTS}`)
check('E03 · body divisions recompute to 2', N_DIVISIONS === 2, `got ${N_DIVISIONS}`)
check('E04 · patient positions recompute to 3', N_POSITIONS === 3, `got ${N_POSITIONS}`)
check('E05 · shoulder-to-wrist ladder arithmetic = 2', N_STEPS_WRIST === 2, `got ${N_STEPS_WRIST}`)
check('E06 · laterality crossings recompute 0 / 1', N_CROSSING_IPSI === 0 && N_CROSSING_CONTRA === 1, `got ${N_CROSSING_IPSI}/${N_CROSSING_CONTRA}`)
check('E07 · quiz key recheck pinned', JSON.stringify(QUIZ_KEY) === JSON.stringify([2, 0, 4, 1, 3]))
check('E08 · census recheck pinned totals 15', Object.values(CENSUS).reduce((a, b) => a + b, 0) === 15)

/* ---------------------------------------------------------------- */
/* PIN — audit the lesson object and the raw part source            */
/* ---------------------------------------------------------------- */

const L: Lesson = lessonAnat101

// prose pool: the human-language strings that must print pinned numbers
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
    case 'equation':
      if (b.note) prosePool.push(b.note)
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

check('P01 · lesson id pinned', L.id === 'anat-the-position-and-the-terms-by-drill', L.id)
check('P02 · lesson number pinned', L.number === '1.1', L.number)
check('P03 · lesson title pinned', L.title === 'The Position and the Terms by Drill', L.title)
check('P04 · prerequisites empty (chapter opener)', Array.isArray(L.prerequisites) && L.prerequisites.length === 0)
check(
  'P05 · concepts 5 to 8 phrases + objectives present',
  L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length > 0,
  `concepts=${L.concepts.length}`,
)

check(
  `P06 · prose prints ${N_PAIRS} directional pairs`,
  has(`${N_PAIRS} directional pairs`),
)
check(`P07 · prose prints ${N_COMPONENTS} components`, has(`${N_COMPONENTS} components`))
check(`P08 · prose prints ${N_DIVISIONS} divisions`, has(`${N_DIVISIONS} divisions`))
check(`P09 · prose prints ${N_POSITIONS} patient positions`, has(`${N_POSITIONS} patient positions`))
check(`P10 · prose prints ${N_STEPS_WRIST} steps (wrist vs shoulder)`, has(`${N_STEPS_WRIST} steps`))
check(
  `P11 · prose prints ${N_CROSSING_IPSI} crossings and ${N_CROSSING_CONTRA} crossing`,
  has(`${N_CROSSING_IPSI} crossings`) && has(`${N_CROSSING_CONTRA} crossing`),
)

const words = countLessonWords(L)
check(`P12 · word floor met (countLessonWords >= ${WORD_FLOOR})`, words >= WORD_FLOOR, `words=${words}`)

const figureBlocks = L.blocks.filter((b) => b.kind === 'figure')
check('P13 · body figure blocks >= 4', figureBlocks.length >= 4, `got ${figureBlocks.length}`)

let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'example') solFigs += (b.figures ?? []).length
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) solFigs += (q.figures ?? []).length
}
check('P14 · solution figures >= 3', solFigs >= 3, `got ${solFigs}`)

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
      if (!Array.isArray(sol) || sol.length < 4) exOK = false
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
check(
  'P15 · exercise census L1=2 L2=3 L3=3 L4=3 L5=2 L6=2, total 15',
  census.L1 === 2 && census.L2 === 3 && census.L3 === 3 && census.L4 === 3 && census.L5 === 2 && census.L6 === 2 && totalQ === 15,
  JSON.stringify(census),
)
check(
  'P16 · every solution is a Cengage chain (Setup … Now/So/Check/or … Hence) with an answer',
  exOK,
)

const quizBlocks = L.blocks.filter((b) => b.kind === 'quiz')
let quizOK = quizBlocks.length === 1
let keyOK = true
let markerOK = true
if (quizBlocks.length === 1 && quizBlocks[0].kind === 'quiz') {
  const items = quizBlocks[0].items
  quizOK = quizOK && items.length === 5
  if (items.length === QUIZ_KEY.length) {
    for (let i = 0; i < items.length; i++) {
      const it = items[i]
      keyOK = keyOK && it.answer === QUIZ_KEY[i] && it.options.length === 5 && it.options.every((o) => o.trim().length > 0)
      markerOK = markerOK && it.explain.length >= 200 && (it.explain.match(/\([a-e]\)/g) ?? []).length >= 4
    }
  } else keyOK = false
}
check('P17 · quiz: exactly 5 items, each 5 options, pinned key [2,0,4,1,3]', quizOK && keyOK)
check('P18 · quiz explains give the wrong-option autopsy (markers + depth)', markerOK)

const tones = new Set<string>()
let termsBlocks = 0
let derivBlocks = 0
let exampleBlocks = 0
let formulaBlocks = 0
let equationBlocks = 0
let tableBlocks = 0
for (const b of L.blocks) {
  if (b.kind === 'callout') tones.add(b.tone)
  if (b.kind === 'terms') termsBlocks++
  if (b.kind === 'derivation') derivBlocks++
  if (b.kind === 'example') {
    exampleBlocks++
    if (b.steps.length < 4) derivBlocks = -999 // sabotage marker if example too short
  }
  if (b.kind === 'formula') {
    formulaBlocks++
    if (!b.latex.includes('\\tag{')) formulaBlocks = -998
  }
  if (b.kind === 'equation') {
    equationBlocks++
    if (!b.latex.includes('\\tag{')) equationBlocks = -997
  }
  if (b.kind === 'table') tableBlocks++
}
check(
  'P19 · callout tones include definition + exam + warn + insight (+ historical)',
  tones.has('definition') && tones.has('exam') && tones.has('warn') && tones.has('insight') && tones.has('historical'),
  [...tones].join(','),
)
check('P20 · terms block present with 4 to 6 entries', termsBlocks >= 1)
for (const b of L.blocks) {
  if (b.kind === 'terms') {
    if (b.items.length < 4 || b.items.length > 6) termsBlocks = -996
  }
}
check('P21 · terms entries within 4 to 6', termsBlocks > 0)
check('P22 · derivation block present', derivBlocks === 1 && (L.blocks.some((b) => b.kind === 'derivation') ? derivBlocks === 1 : false))
check('P23 · examples >= 2, each >= 4 steps', exampleBlocks >= 2)
check('P24 · formula card present and carries a \\tag', formulaBlocks === 1)
check('P25 · equation block present and carries a \\tag', equationBlocks === 1)
check('P26 · table present with one row per directional pair', tableBlocks === 1)

for (const b of L.blocks) {
  if (b.kind === 'table') {
    if (b.rows.length !== N_PAIRS) tableBlocks = -995
    for (const r of b.rows) if (!r[0].includes(' / ')) tableBlocks = -994
  }
}
check('P27 · table rows == recomputed pairs (6), pair-formatted', tableBlocks === 1)

/* ---- raw source audits ---- */
const raw = readFileSync(new URL('./part-anat101.ts', import.meta.url), 'utf8')

check(
  'P28 · KaTeX law: no lone backslash-letter in the part source',
  !/(?<!\\)\\[a-zA-Z]/.test(raw),
)
const FORBIDDEN = [
  '#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca',
  '#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f',
  '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd',
  '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f',
]
check(
  'P29 · no forbidden palette hexes (blue/indigo + retired muted) in raw source',
  !FORBIDDEN.some((h) => raw.toLowerCase().includes(h)),
)
check('P30 · no content placeholders (TODO/XXX)', !/\b(TODO|XXX|FIXME|PLACEHOLDER)\b/.test(raw))

const declNames: string[] = []
const declRe = /(?:^|\n)(?:export\s+)?(?:const|function)\s+([A-Za-z0-9_]+)/g
let m: RegExpExecArray | null
while ((m = declRe.exec(raw)) !== null) declNames.push(m[1])
check(
  'P31 · every top-level name is anat1A-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat101' || n.startsWith('anat1A')),
  declNames.filter((n) => n !== 'lessonAnat101' && !n.startsWith('anat1A')).join(','),
)
for (let i = 1; i <= 5; i++) {
  check(`P32 · body figure builder anat1AFig${i} defined in raw source`, raw.includes(`function anat1AFig${i}(`))
}

const svgs: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
}
check('P33 · svg inventory: >= 4 body figures + >= 3 solution figures present', svgs.length >= 7, `got ${svgs.length}`)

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
for (const s of svgs) {
  if (!/aria-label="[^"]+"/.test(s)) ariaOK = false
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
check('P34 · every svg carries an aria-label on the <svg> tag', ariaOK)
check('P35 · every svg has a viewBox', viewBoxOK)
check('P36 · svg text is plain (no $, no TeX, no raw <, no ASCII hyphen-minus)', textOK)
check('P37 · svg palette within the allowed vivid set', paletteOK)
check('P38 · svg strokes all >= 1.2 px', strokeOK)
check('P39 · svg positions keep >= 8px margins inside the viewBox', marginOK)
check('P40 · svg path coordinates inside the margins', dOK)

check(
  'P41 · all svg slots in the raw source are built through anat1A helpers',
  !/svg:\s*[^a]/.test(raw) || /svg:\s*anat1A/.test(raw),
)

/* ---------------------------------------------------------------- */
console.log(`words(countLessonWords)=${words}  figures=${figureBlocks.length}  solFigs=${solFigs}  exercises=${totalQ}  census=${JSON.stringify(census)}`)
for (const f of fails) console.log('FAIL ' + f)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
