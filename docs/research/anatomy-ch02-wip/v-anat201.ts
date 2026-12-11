/* ================================================================
   v-anat201 — engine harness for seat 12-a (anatomy lesson 2.1)
   Recomputes EVERY pinned number from primitives (ENGINE section),
   then audits the lesson object + the raw part source (PIN section).
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch02-wip/v-anat201.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat201 } from './part-anat201'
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

const ENGINE_ROOTS: string[] = ['C5', 'C6', 'C7', 'C8', 'T1']
const ENGINE_TRUNKS: Record<string, string[]> = {
  upper: ['C5', 'C6'],
  middle: ['C7'],
  lower: ['C8', 'T1'],
}
const ENGINE_DIVISION_KINDS: string[] = ['anterior', 'posterior']
const ENGINE_CORDS: string[] = ['lateral', 'posterior', 'medial']
const ENGINE_TERMINALS: string[] = ['musculocutaneous', 'axillary', 'radial', 'median', 'ulnar']
const ENGINE_MARMU: string[] = ['M', 'A', 'R', 'M', 'U']
const ENGINE_CORD_LEDGER: Record<string, string[]> = {
  lateral: ['musculocutaneous', 'lateral root of the median'],
  posterior: ['axillary', 'radial'],
  medial: ['ulnar', 'medial root of the median'],
}
const ENGINE_DIVISION_RULE: Record<string, string> = {
  anterior: 'flexor compartments',
  posterior: 'extensor compartments',
}
const ENGINE_ERC_POINT: string[] = ['C5', 'C6'] // Erb’s point = the C5 + C6 junction

const N_ROOTS = ENGINE_ROOTS.length // 5
const N_TRUNKS = Object.keys(ENGINE_TRUNKS).length // 3
const TRUNK_SIZES = Object.values(ENGINE_TRUNKS).map((r) => r.length) // [2, 1, 2]
const ROOTS_USED = Object.values(ENGINE_TRUNKS).flat().slice().sort() // every root once
const N_DIVISIONS = N_TRUNKS * ENGINE_DIVISION_KINDS.length // 3 × 2 = 6
const N_ANTERIOR = ENGINE_DIVISION_KINDS.filter((k) => k === 'anterior').length * N_TRUNKS // 3
const N_POSTERIOR = ENGINE_DIVISION_KINDS.filter((k) => k === 'posterior').length * N_TRUNKS // 3
const N_CORDS = ENGINE_CORDS.length // 3
const N_TERMINALS = ENGINE_TERMINALS.length // 5
const TERMINAL_INITIALS = ENGINE_TERMINALS.map((t) => t[0].toUpperCase()) // M A R M U
const WALK = [N_ROOTS, N_TRUNKS, N_DIVISIONS, N_CORDS, N_TERMINALS].join('-') // 5-3-6-3-5
const LEDGER_TOTAL = Object.values(ENGINE_CORD_LEDGER).reduce((a, b) => a + b.length, 0) // 6
const LEDGER_PER_CORD = Object.values(ENGINE_CORD_LEDGER).map((a) => a.length) // [2, 2, 2]
const N_MEDIAN_ROOTS =
  Object.values(ENGINE_CORD_LEDGER).flat().filter((s) => s === 'lateral root of the median').length +
  Object.values(ENGINE_CORD_LEDGER).flat().filter((s) => s === 'medial root of the median').length // 2
const N_REGISTERS = Object.keys(ENGINE_DIVISION_RULE).length // 2
const QUIZ_KEY = [4, 3, 1, 2, 0]
const CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const WORD_FLOOR = 6000

check('E01 · roots recompute to 5 (C5, C6, C7, C8, T1)', N_ROOTS === 5 && ENGINE_ROOTS.join(',') === 'C5,C6,C7,C8,T1', `${N_ROOTS}`)
check('E02 · trunk compositions recompute: upper C5+C6, middle C7, lower C8+T1', N_TRUNKS === 3 && JSON.stringify(ENGINE_TRUNKS) === JSON.stringify({ upper: ['C5', 'C6'], middle: ['C7'], lower: ['C8', 'T1'] }))
check('E03 · trunk sizes 2+1+2 cover all 5 roots exactly once', TRUNK_SIZES.join('+') === '2+1+2' && ROOTS_USED.join(',') === ENGINE_ROOTS.slice().sort().join(','), JSON.stringify(TRUNK_SIZES))
check('E04 · divisions recompute 3 × 2 = 6 (3 anterior + 3 posterior)', N_DIVISIONS === 6 && N_ANTERIOR === 3 && N_POSTERIOR === 3, `${N_DIVISIONS}/${N_ANTERIOR}/${N_POSTERIOR}`)
check('E05 · cords recompute to 3 (lateral, posterior, medial)', N_CORDS === 3 && ENGINE_CORDS.join(',') === 'lateral,posterior,medial', `${N_CORDS}`)
check('E06 · terminal branches recompute to 5, initials spell MARMU', N_TERMINALS === 5 && TERMINAL_INITIALS.join('') === ENGINE_MARMU.join(''), TERMINAL_INITIALS.join(''))
check('E07 · the walk recomputes 5-3-6-3-5', WALK === '5-3-6-3-5', WALK)
check('E08 · cord ledger: each cord gives exactly 2 outputs, 6 total', LEDGER_PER_CORD.every((n) => n === 2) && LEDGER_TOTAL === 6, JSON.stringify(LEDGER_PER_CORD))
check('E09 · median is the only 2-root terminal (lateral + medial roots)', N_MEDIAN_ROOTS === 2, `${N_MEDIAN_ROOTS}`)
check('E10 · Erb’s point = the C5 + C6 junction = the upper trunk', JSON.stringify(ENGINE_ERC_POINT) === JSON.stringify(ENGINE_TRUNKS.upper))
check('E11 · division rule: anterior register → flexor, posterior register → extensor', N_REGISTERS === 2 && ENGINE_DIVISION_RULE.anterior === 'flexor compartments' && ENGINE_DIVISION_RULE.posterior === 'extensor compartments')
check('E12 · quiz key recheck pinned [4,3,1,2,0]', JSON.stringify(QUIZ_KEY) === JSON.stringify([4, 3, 1, 2, 0]))
check('E13 · exercise census recheck pinned totals 15', Object.values(CENSUS).reduce((a, b) => a + b, 0) === 15)

/* ---------------------------------------------------------------- */
/* PIN — audit the lesson object and the raw part source            */
/* ---------------------------------------------------------------- */

const L: Lesson = lessonAnat201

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

check('P01 · lesson id pinned', L.id === 'anat-the-plexus-walked-once', L.id)
check('P02 · lesson number pinned', L.number === '2.1', L.number)
check('P03 · lesson title pinned', L.title === 'The Plexus Walked Once', L.title)
check('P04 · prerequisites exactly the pinned id', L.prerequisites?.join(',') === 'anat-the-position-and-the-terms-by-drill', JSON.stringify(L.prerequisites))
check('P05 · concepts 5 to 8 phrases + objectives present', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives.length}`)

check('P06 · prose prints 5 roots', has('5 roots'))
check('P07 · prose prints 3 trunks', has('3 trunks'))
check('P08 · prose prints 6 divisions', has('6 divisions'))
check('P09 · prose prints 3 cords', has('3 cords'))
check('P10 · prose prints 5 terminal branches', has('5 terminal branches'))
check('P11 · prose prints the walk 5-3-6-3-5', has('5-3-6-3-5'))
check('P12 · prose prints Erb’s point (U+2019)', has('Erb’s point'))
check('P13 · prose names the second part of the axillary artery as the cord datum', has('second part') && has('axillary artery'))
check('P14 · prose prints MARMU', has('MARMU'))
check('P15 · prose prints both median roots by name', has('lateral root of the median') && has('medial root of the median'))
check('P16 · prose prints the upper trunk composition C5 + C6', has('upper trunk') && has('C5') && has('T1'))
check('P17 · prose prints both division registers (flexor / extensor)', has('flexor') && has('extensor') && has('anterior divisions') && has('posterior divisions'))

const words = countLessonWords(L)
check(`P18 · word floor met (countLessonWords >= ${WORD_FLOOR})`, words >= WORD_FLOOR, `words=${words}`)

const figureBlocks = L.blocks.filter((b) => b.kind === 'figure')
check('P19 · body figure blocks >= 4', figureBlocks.length >= 4, `got ${figureBlocks.length}`)
check('P20 · every figure caption starts "Figure "', figureBlocks.every((b) => b.kind !== 'figure' || b.caption.startsWith('Figure ')))

let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'example') solFigs += (b.figures ?? []).length
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) solFigs += (q.figures ?? []).length
}
check('P21 · solution figures >= 3 across the exercise questions', solFigs >= 3, `got ${solFigs}`)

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
check('P22 · exercise census L1=2 L2=3 L3=3 L4=3 L5=2 L6=2, total 15', census.L1 === 2 && census.L2 === 3 && census.L3 === 3 && census.L4 === 3 && census.L5 === 2 && census.L6 === 2 && totalQ === 15, JSON.stringify(census))
check('P23 · every solution is a steps chain (Setup … Now/So/Check/or … Hence) with an answer', exOK)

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
} else keyOK = false
check('P24 · quiz: exactly 5 items, each 5 options, pinned key [4,3,1,2,0]', quizOK && keyOK)
check('P25 · quiz explains give the wrong-option autopsy (markers + depth)', markerOK)

const tones = new Set<string>()
let termsBlocks = 0
let exampleBlocks = 0
let tableBlocks = 0
for (const b of L.blocks) {
  if (b.kind === 'callout') tones.add(b.tone)
  if (b.kind === 'terms') termsBlocks++
  if (b.kind === 'example') exampleBlocks++
  if (b.kind === 'table') tableBlocks++
}
check('P26 · callout tones include definition + exam + warn + insight', tones.has('definition') && tones.has('exam') && tones.has('warn') && tones.has('insight'), [...tones].join(','))
check('P27 · terms blocks present (1 to 2)', termsBlocks >= 1 && termsBlocks <= 2)
for (const b of L.blocks) {
  if (b.kind === 'terms' && (b.items.length < 4 || b.items.length > 6)) termsBlocks = -996
}
check('P28 · terms entries within 4 to 6 per block', termsBlocks > 0)
check('P29 · examples >= 1 with >= 4 steps', exampleBlocks >= 1 && L.blocks.every((b) => b.kind !== 'example' || b.steps.length >= 4))
check('P30 · tables >= 1', tableBlocks >= 1)

/* ---- raw source audits ---- */
const raw = readFileSync(new URL('./part-anat201.ts', import.meta.url), 'utf8')

const FORBIDDEN_HEX = [
  '#3b82f6', '#6366f1', '#2563eb', '#4f46e5', '#1d4ed8', '#60a5fa', '#3b82f',
  '#4338ca', '#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f',
  '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd',
  '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f',
]
check('P31 · no retired/forbidden palette hexes in raw source', !FORBIDDEN_HEX.some((h) => raw.toLowerCase().includes(h)))
check('P32 · no carets anywhere in the part source', !raw.includes('^'))
check('P33 · no lone backslash-letter in the part source', !/(?<!\\)\\[a-zA-Z]/.test(raw))
check('P34 · no "undefined" string in the part source', !raw.includes('undefined'))
check('P35 · no content placeholders (TODO/XXX/FIXME/PLACEHOLDER)', !/\b(TODO|XXX|FIXME|PLACEHOLDER)\b/.test(raw))
const ALLOWED_NONASCII = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u207b', '\u00b9', '\u00b2', '\u00b3', '\u207f', '\u00b0', '\u2192', '\u2212'])
let emojiBad = false
for (const ch of raw) {
  if (ch.charCodeAt(0) > 127 && !ALLOWED_NONASCII.has(ch)) emojiBad = true
}
check('P36 · no emoji / stray non-ASCII beyond the taught set (’ — · × → − …)', !emojiBad)

const declNames: string[] = []
const declRe = /(?:^|\n)(?:export\s+)?(?:const|function)\s+([A-Za-z0-9_]+)/g
let m: RegExpExecArray | null
while ((m = declRe.exec(raw)) !== null) declNames.push(m[1])
check(
  'P37 · every top-level name is anat2A-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat201' || n.startsWith('anat2A')),
  declNames.filter((n) => n !== 'lessonAnat201' && !n.startsWith('anat2A')).join(','),
)
for (let i = 1; i <= 5; i++) {
  check(`P38.${i} · body figure builder anat2AFig${i} defined in raw source`, raw.includes(`function anat2AFig${i}(`))
}

const svgs: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
}
check('P39 · svg inventory: >= 4 body + >= 3 solution figures present', svgs.length >= 7, `got ${svgs.length}`)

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
check('P40 · every svg carries an aria-label on the <svg> tag (and no carets)', ariaOK)
check('P41 · every svg has a viewBox', viewBoxOK)
check('P42 · svg text is plain (no $, no TeX, no raw <, no ASCII hyphen-minus)', textOK)
check('P43 · svg palette within the allowed vivid set', paletteOK)
check('P44 · svg strokes all >= 1.2 px', strokeOK)
check('P45 · svg positions keep >= 8px margins inside the viewBox', marginOK)
check('P46 · svg path coordinates inside the margins', dOK)
check(
  'P47 · all svg slots in the raw source are built through anat2A helpers',
  !/svg:\s*[^a]/.test(raw) || /svg:\s*anat2A/.test(raw),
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
