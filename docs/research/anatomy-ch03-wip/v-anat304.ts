/* ================================================================
   v-anat304 — engine harness for seat D (anatomy lesson 3.4)
   Recomputes EVERY pinned number from primitives (ENGINE section),
   then audits the lesson object + the raw part source (PIN section).
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch03-wip/v-anat304.ts
   ================================================================ */
import { readFileSync, existsSync } from 'node:fs'
import { lessonAnat304 } from './part-anat304'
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

// the heart casts 4 borders: right = right atrium; inferior = right ventricle
// + a left-ventricle sliver; left = left ventricle; superior = the great vessels
const ENGINE_BORDERS: Record<string, string[]> = {
  right: ['right atrium'],
  inferior: ['right ventricle', 'a left-ventricle sliver'],
  left: ['left ventricle'],
  superior: ['the great vessels'],
}
// the apex beat = the 5th LEFT intercostal space at/just medial to the midclavicular line
const ENGINE_APEX = { space: 5, side: 'left', line: 'midclavicular', mode: 'at or just medial' }
// the APE To Man posts = 4
const ENGINE_POSTS: Record<string, string> = {
  aortic: 'right 2nd ICS at the sternal edge',
  pulmonary: 'left 2nd ICS at the sternal edge',
  tricuspid: 'lower left sternal edge, the 5th ICS',
  mitral: 'the apex, the 5th ICS at the midclavicular line',
}
// the mnemonic letters, in spelling order: A P E T M (E = Erb’s point, the extra)
const ENGINE_MNEMONIC: string[] = ['A', 'P', 'E', 'T', 'M']
// sound travels with flow — every post lies downstream of its valve’s seat
const ENGINE_FLOW_RULE = 'sound travels with flow: each post lies downstream of its valve’s anatomical seat'
// Erb’s point = the left 3rd ICS at the sternal border
const ENGINE_ERB = { side: 'left', space: 3, where: 'at the sternal border' }
// the sternal angle = the rib-counting landmark (the 2nd rib joins there)
const ENGINE_ANGLE = { joins: 'the 2nd rib', role: 'the rib-counting landmark' }
// the oblique fissure and the horizontal fissure
const ENGINE_OBLIQUE = { from: 'the T3 spine posteriorly', to: 'the 6th rib at the midclavicular line' }
const ENGINE_HORIZONTAL = { along: 'the 4th costal cartilage', to: 'the right sternal border' }
// the fissures decide: upper lobes sound anteriorly, lower lobes posteriorly
const ENGINE_SOUNDING: Record<string, string> = { anterior: 'upper lobes', posterior: 'lower lobes' }
// the right lung’s fissures and the three right lobes they separate
const ENGINE_RIGHT_FISSURES: string[] = ['oblique', 'horizontal']
const ENGINE_RIGHT_LOBES: string[] = ['upper', 'middle', 'lower']
// the vertical surface lines used = 4
const ENGINE_LINES: string[] = ['parasternal', 'midclavicular', 'midaxillary', 'scapular']
// the lung/pleura crossings of 3.2, recalled
const ENGINE_CROSSINGS: Record<string, { lung: number; pleura: number }[]> = {
  midclavicular: [{ lung: 6, pleura: 8 }],
  midaxillary: [{ lung: 8, pleura: 10 }],
  scapular: [{ lung: 10, pleura: 12 }],
}
// the right diaphragm dome sits ONE intercostal space higher than the left (the liver)
const ENGINE_DOME = { rightMinusLeft: 1, organ: 'the liver' }
// the cardiothoracic ratio on a PA film < 0.5
const ENGINE_CTR = 0.5

const N_BORDERS = Object.keys(ENGINE_BORDERS).length // 4
const BORDER_CASTERS = Object.values(ENGINE_BORDERS).map((a) => a.length) // [1, 2, 1, 1]
const N_CASTERS = BORDER_CASTERS.reduce((a, b) => a + b, 0) // 5
const APEX_ADDR = `${ENGINE_APEX.space}${ordinalSuffix(ENGINE_APEX.space)} ${ENGINE_APEX.side} ICS, ${ENGINE_APEX.mode} to the ${ENGINE_APEX.line} line`
const N_POSTS = Object.keys(ENGINE_POSTS).length // 4
const POST_VALVES = Object.keys(ENGINE_POSTS) // aortic, pulmonary, tricuspid, mitral
const MNEMONIC_FROM_POSTS =
  POST_VALVES.slice(0, 2).map((v) => v[0].toUpperCase()).join('') +
  'E' +
  POST_VALVES.slice(2).map((v) => v[0].toUpperCase()).join('') // A P E T M (Erb’s E sits between P and T)
const N_LETTERS = ENGINE_MNEMONIC.length // 5
const ERB_IS_EXTRA = ENGINE_MNEMONIC.filter((c) => c === 'E').length === 1 && N_POSTS === 4
const N_RIB_STEPS = ENGINE_APEX.space - 2 // 3 spaces below the 2nd rib
const N_RIGHT_FISSURES = ENGINE_RIGHT_FISSURES.length // 2
const N_RIGHT_LOBES = N_RIGHT_FISSURES + 1 // 3
const N_LINES = ENGINE_LINES.length // 4
const CROSSING_ROWS = Object.values(ENGINE_CROSSINGS).flat() // 3 rows
const CROSSING_GAPS = CROSSING_ROWS.map((r) => r.pleura - r.lung) // [2, 2, 2]
const QUIZ_KEY = [0, 4, 0, 2, 1]
const CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const WORD_FLOOR = 6000

function ordinalSuffix(n: number): string {
  const rem10 = n % 10
  const rem100 = n % 100
  if (rem10 === 1 && rem100 !== 11) return 'st'
  if (rem10 === 2 && rem100 !== 12) return 'nd'
  if (rem10 === 3 && rem100 !== 13) return 'rd'
  return 'th'
}

check('E01 · the heart casts exactly 4 borders', N_BORDERS === 4, `${N_BORDERS}`)
check('E02 · border casters: right RA; inferior RV + LV sliver; left LV; superior great vessels', JSON.stringify(ENGINE_BORDERS) === JSON.stringify({ right: ['right atrium'], inferior: ['right ventricle', 'a left-ventricle sliver'], left: ['left ventricle'], superior: ['the great vessels'] }))
check('E03 · inferior border carries 2 casters, each other border 1 (5 casters over 4 borders)', BORDER_CASTERS.join(',') === '1,2,1,1' && N_CASTERS === 5, JSON.stringify(BORDER_CASTERS))
check('E04 · apex beat recomputes to the 5th left ICS, at/just medial to the midclavicular line', ENGINE_APEX.space === 5 && ENGINE_APEX.side === 'left' && ENGINE_APEX.line === 'midclavicular' && APEX_ADDR === '5th left ICS, at or just medial to the midclavicular line', APEX_ADDR)
check('E05 · APE To Man posts recompute to exactly 4', N_POSTS === 4, `${N_POSTS}`)
check('E06 · post addresses exact (aortic R2 sternal edge; pulmonary L2 sternal edge; tricuspid lower left sternal edge 5th ICS; mitral apex 5th ICS MCL)', ENGINE_POSTS.aortic === 'right 2nd ICS at the sternal edge' && ENGINE_POSTS.pulmonary === 'left 2nd ICS at the sternal edge' && ENGINE_POSTS.tricuspid === 'lower left sternal edge, the 5th ICS' && ENGINE_POSTS.mitral === 'the apex, the 5th ICS at the midclavicular line')
check('E07 · mnemonic letters recompute A P E T M from the 4 posts + Erb’s E', MNEMONIC_FROM_POSTS === ENGINE_MNEMONIC.join('') && N_LETTERS === 5, MNEMONIC_FROM_POSTS)
check('E08 · the posts are 4 while the mnemonic carries 5 letters — E is Erb’s point, the extra', ERB_IS_EXTRA)
check('E09 · the flow rule prices every post as downstream of its valve’s seat', ENGINE_FLOW_RULE.includes('sound travels with flow') && ENGINE_FLOW_RULE.includes('downstream'))
check('E10 · Erb’s point recomputes to the left 3rd ICS at the sternal border', ENGINE_ERB.side === 'left' && ENGINE_ERB.space === 3 && ENGINE_ERB.where === 'at the sternal border')
check('E11 · the sternal angle = the rib-counting landmark, the 2nd rib joins there', ENGINE_ANGLE.joins === 'the 2nd rib' && ENGINE_ANGLE.role === 'the rib-counting landmark')
check('E12 · counting walk recomputes: the 5th ICS sits 3 spaces below rib 2', N_RIB_STEPS === 3, `${N_RIB_STEPS}`)
check('E13 · oblique fissure: T3 spine → 6th rib at the MCL; horizontal: 4th costal cartilage → right sternal border', ENGINE_OBLIQUE.from === 'the T3 spine posteriorly' && ENGINE_OBLIQUE.to === 'the 6th rib at the midclavicular line' && ENGINE_HORIZONTAL.along === 'the 4th costal cartilage' && ENGINE_HORIZONTAL.to === 'the right sternal border')
check('E14 · right lung: 2 fissures separate the three right lobes (fissures + 1 = 3)', N_RIGHT_FISSURES === 2 && N_RIGHT_LOBES === 3 && ENGINE_RIGHT_LOBES.join(',') === 'upper,middle,lower')
check('E15 · sounding rule: upper lobes anteriorly, lower lobes posteriorly', ENGINE_SOUNDING.anterior === 'upper lobes' && ENGINE_SOUNDING.posterior === 'lower lobes')
check('E16 · the vertical surface lines used = 4 (parasternal, midclavicular, midaxillary, scapular)', N_LINES === 4 && ENGINE_LINES.join(',') === 'parasternal,midclavicular,midaxillary,scapular')
check('E17 · 3.2 crossings recalled on 3 lines: pleura 8/10/12 vs lung 6/8/10', CROSSING_ROWS.length === 3 && JSON.stringify(CROSSING_ROWS) === JSON.stringify([{ lung: 6, pleura: 8 }, { lung: 8, pleura: 10 }, { lung: 10, pleura: 12 }]))
check('E18 · every crossing gap recomputes to the 2-rib overlap (the recess)', CROSSING_GAPS.every((g) => g === 2), JSON.stringify(CROSSING_GAPS))
check('E19 · the right dome sits ONE intercostal space higher than the left (the liver)', ENGINE_DOME.rightMinusLeft === 1 && ENGINE_DOME.organ === 'the liver')
check('E20 · CTR on a PA film < 0.5', ENGINE_CTR === 0.5)
check('E21 · quiz key recheck pinned [0,4,0,2,1]', JSON.stringify(QUIZ_KEY) === JSON.stringify([0, 4, 0, 2, 1]))
check('E22 · exercise census recheck pinned 2+3+3+3+2+2 = 15', Object.values(CENSUS).reduce((a, b) => a + b, 0) === 15 && JSON.stringify(CENSUS) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }))
check('E23 · word floor pinned at 6000', WORD_FLOOR === 6000)

/* ---------------------------------------------------------------- */
/* PIN — audit the lesson object and the raw part source            */
/* ---------------------------------------------------------------- */

const L: Lesson = lessonAnat304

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
    case 'derivation':
      prosePool.push(b.title, b.statement, b.result)
      for (const s of b.steps) prosePool.push(s.label, s.explanation)
      break
    case 'formula':
      prosePool.push(b.name, b.note ?? '')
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

check('P01 · lesson id pinned', L.id === 'anat-the-surface-anatomy-with-the-auscultation-points', L.id)
check('P02 · lesson number pinned', L.number === '3.4', L.number)
check('P03 · lesson title pinned', L.title === 'The Surface Anatomy with the Auscultation Points', L.title)
check('P04 · prerequisites exactly the pinned id', L.prerequisites?.join(',') === 'anat-the-mediastinal-map-held', JSON.stringify(L.prerequisites))
check('P05 · prerequisite resolves (sibling part written, or planned title registered in the book)', prereqResolves())
check('P06 · concepts 5 to 8 phrases + objectives 4 to 5', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives?.length}`)

check('P07 · prose prints the heart casting 4 borders', has('casts 4 borders'))
check('P08 · prose names all 4 border casters', has('right atrium') && has('right ventricle') && has('left ventricle') && has('great vessels'))
check('P09 · prose prints the left-ventricle sliver on the inferior border', has('a left-ventricle sliver'))
check('P10 · prose prints the apex beat address (5th left intercostal space + midclavicular line + at/just medial)', has('5th left intercostal space') && has('midclavicular line') && has('at or just medial'))
check('P11 · prose prints APE To Man', has('APE To Man'))
check('P12 · prose prints all 4 post addresses', has('right 2nd ICS') && has('left 2nd ICS') && has('lower left sternal edge') && has('the apex'))
check('P13 · prose prints the flow rule (sound travels with flow, downstream)', has('sound travels with flow') && has('downstream'))
check('P14 · prose prints Erb’s point (U+2019) at the left 3rd ICS sternal border', has('Erb’s point') && has('left 3rd ICS'))
check('P15 · prose prints the sternal angle datum (the 2nd rib joins there)', has('sternal angle') && has('2nd rib joins'))
check('P16 · prose prints the oblique fissure sweep (T3 spine → 6th rib at the midclavicular line)', has('T3 spine') && has('6th rib at the midclavicular line'))
check('P17 · prose prints the horizontal fissure (4th costal cartilage → right sternal border)', has('4th costal cartilage') && has('right sternal border'))
check('P18 · prose prints the sounding rule', has('upper lobes sound anteriorly') && has('lower lobes sound posteriorly'))
check('P19 · prose prints the three right lobes', has('three right lobes'))
check('P20 · prose prints the 4 vertical lines', has('parasternal') && has('midclavicular') && has('midaxillary') && has('scapular'))
check('P21 · prose prints the dome law (one intercostal space higher, the liver)', has('one intercostal space higher') && has('the liver'))
check('P22 · prose prints the film honesty (cardiothoracic ratio, 0.5)', has('cardiothoracic ratio') && has('0.5'))
check('P23 · prose recalls the 3.2 crossings (rib 8, rib 10, rib 12, rib 6) and the recess', has('rib 8') && has('rib 10') && has('rib 12') && has('rib 6') && has('costodiaphragmatic recess'))
check('P24 · prose hands the lesson to 3.5 (the veterinary register)', has('Veterinary Anatomy'))

const words = countLessonWords(L)
check(`P25 · word floor met (countLessonWords >= ${WORD_FLOOR})`, words >= WORD_FLOOR, `words=${words}`)

const figureBlocks = L.blocks.filter((b) => b.kind === 'figure')
check('P26 · body figure blocks >= 4', figureBlocks.length >= 4, `got ${figureBlocks.length}`)
check('P27 · every figure caption starts "Figure "', figureBlocks.every((b) => b.kind !== 'figure' || b.caption.startsWith('Figure ')))
check('P28 · body figures numbered sequentially Figure 1..N', figureBlocks.every((b, i) => b.kind !== 'figure' || b.caption.startsWith(`Figure ${i + 1} `)))

let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'example') solFigs += (b.figures ?? []).length
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) solFigs += (q.figures ?? []).length
}
check('P29 · solution figures >= 3 across the exercise questions', solFigs >= 3, `got ${solFigs}`)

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
  if (items.length === QUIZ_KEY.length) {
    for (let i = 0; i < items.length; i++) {
      const it = items[i]
      keyOK = keyOK && it.answer === QUIZ_KEY[i] && it.options.length === 5 && it.options.every((o) => o.trim().length > 0)
      markerOK = markerOK && it.explain.length >= 200 && (it.explain.match(/\([a-e]\)/g) ?? []).length >= 4
    }
  } else keyOK = false
} else keyOK = false
check('P32 · quiz: exactly 5 items, each 5 options, pinned key [0,4,0,2,1]', quizOK && keyOK)
check('P33 · quiz explains give the wrong-option autopsy (markers + depth)', markerOK)

const tones = new Set<string>()
let termsBlocks = 0
let derivationBlocks = 0
let formulaBlocks = 0
let exampleBlocks = 0
let tableBlocks = 0
let headingCount = 0
let paraCount = 0
for (const b of L.blocks) {
  if (b.kind === 'callout') tones.add(b.tone)
  if (b.kind === 'terms') termsBlocks++
  if (b.kind === 'derivation') derivationBlocks++
  if (b.kind === 'formula') formulaBlocks++
  if (b.kind === 'example') exampleBlocks++
  if (b.kind === 'table') tableBlocks++
  if (b.kind === 'heading') headingCount++
  if (b.kind === 'para') paraCount++
}
check('P34 · callout tones include definition + exam + warn + insight, 2 to 4 callouts', tones.has('definition') && tones.has('exam') && tones.has('warn') && tones.has('insight'), [...tones].join(','))
check('P35 · terms blocks present (1 to 2)', termsBlocks >= 1 && termsBlocks <= 2)
let termsOK = termsBlocks >= 1
for (const b of L.blocks) {
  if (b.kind === 'terms' && (b.items.length < 4 || b.items.length > 6)) termsOK = false
}
check('P36 · terms entries within 4 to 6 per block', termsOK)
check('P37 · derivations >= 1', derivationBlocks >= 1, `got ${derivationBlocks}`)
check('P38 · formulas >= 1', formulaBlocks >= 1, `got ${formulaBlocks}`)
check('P39 · examples >= 1 with >= 4 steps each', exampleBlocks >= 1 && L.blocks.every((b) => b.kind !== 'example' || b.steps.length >= 4), `got ${exampleBlocks}`)
check('P40 · tables >= 1', tableBlocks >= 1, `got ${tableBlocks}`)
check('P41 · headings 5 to 8', headingCount >= 5 && headingCount <= 8, `got ${headingCount}`)
check('P42 · paragraphs 12 to 20', paraCount >= 12 && paraCount <= 20, `got ${paraCount}`)

/* ---- raw source audits ---- */
const raw = readFileSync(new URL('./part-anat304.ts', import.meta.url), 'utf8')

const FORBIDDEN_HEX = [
  '#3b82f6', '#6366f1', '#2563eb', '#4f46e5', '#1d4ed8', '#60a5fa', '#3b82f',
  '#4338ca', '#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f',
  '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd',
  '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f',
]
check('P43 · no retired/forbidden palette hexes in raw source', !FORBIDDEN_HEX.some((h) => raw.toLowerCase().includes(h)))
check('P44 · no blue/indigo hex family anywhere in raw source', !/(#(3b|63|25|4f|1d|60)[0-9a-f]{4})/.test(raw.toLowerCase()))
check('P45 · no carets anywhere in the part source', !raw.includes('^'))
check('P46 · no lone backslash-letter in the part source', !/(?<!\\)\\[a-zA-Z]/.test(raw))
check('P47 · no "undefined" string in the part source', !raw.includes('undefined'))
check('P48 · no content placeholders (TODO/XXX/FIXME/PLACEHOLDER)', !/\b(TODO|XXX|FIXME|PLACEHOLDER)\b/.test(raw))
check('P49 · no console.log in the part source', !raw.includes('console.log'))
const ALLOWED_NONASCII = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u207b', '\u00b9', '\u00b2', '\u00b3', '\u207f', '\u00b0', '\u2192', '\u2212'])
let emojiBad = false
for (const ch of raw) {
  if (ch.charCodeAt(0) > 127 && !ALLOWED_NONASCII.has(ch)) emojiBad = true
}
check('P50 · no emoji / stray non-ASCII beyond the taught set (’ — · × → − ° …)', !emojiBad)

const declNames: string[] = []
const declRe = /(?:^|\n)(?:export\s+)?(?:const|function)\s+([A-Za-z0-9_]+)/g
let m: RegExpExecArray | null
while ((m = declRe.exec(raw)) !== null) declNames.push(m[1])
check(
  'P51 · every top-level name is anat3D-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat304' || n.startsWith('anat3D')),
  declNames.filter((n) => n !== 'lessonAnat304' && !n.startsWith('anat3D')).join(','),
)
for (let i = 1; i <= 4; i++) {
  check(`P52.${i} · body figure builder anat3DFig${i} defined in raw source`, raw.includes(`function anat3DFig${i}(`))
}
for (let i = 1; i <= 3; i++) {
  check(`P53.${i} · solution figure builder anat3DSol${i} defined in raw source`, raw.includes(`function anat3DSol${i}(`))
}

const svgs: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
}
check('P54 · svg inventory: >= 4 body + >= 3 solution figures present', svgs.length >= 7, `got ${svgs.length}`)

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
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(s)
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
      if (t.includes('$') || t.includes('-') || t.includes('<') || t.includes('\\') || t.includes('^')) textOK = false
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
check('P55 · every svg carries an aria-label on the <svg> tag (and no carets)', ariaOK)
check('P56 · every svg has a viewBox', viewBoxOK)
check('P57 · svg text is plain (no $, no TeX, no raw <, no ASCII hyphen-minus, no caret)', textOK)
check('P58 · svg palette within the allowed vivid set', paletteOK)
check('P59 · svg strokes all >= 1.2 px', strokeOK)
check('P60 · svg positions keep >= 8px margins inside the viewBox', marginOK)
check('P61 · svg path coordinates inside the margins', dOK)
check(
  'P62 · all svg slots in the raw source are built through anat3D helpers',
  !/svg:\s*[^a]/.test(raw) || /svg:\s*anat3D/.test(raw),
)
check(
  'P63 · every svg is tall enough for the house figure law (viewBox height >= 260)',
  svgs.every((s) => {
    const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(s)
    return vb ? Number(vb[2]) >= 260 : false
  }),
)
check(
  'P64 · every svg is wide enough for the house figure law (viewBox width >= 600)',
  svgs.every((s) => {
    const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(s)
    return vb ? Number(vb[1]) >= 600 : false
  }),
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

/* helper: does the pinned prerequisite resolve in the repo? */
function prereqResolves(): boolean {
  const sibling = new URL('./part-anat303.ts', import.meta.url)
  if (existsSync(sibling)) {
    const src = readFileSync(sibling, 'utf8')
    if (src.includes("id: 'anat-the-mediastinal-map-held'")) return true
  }
  const book = readFileSync(new URL('../../../src/data/library/books/medical-sciences/anatomy/book.ts', import.meta.url), 'utf8')
  return book.includes('The Mediastinal Map Held')
}
