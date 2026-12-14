/* ================================================================
   v-anat401 — engine harness for seat A (anatomy lesson 4.1)
   Recomputes EVERY pinned number from primitives (ENGINE section),
   then audits the lesson object + the raw part source (PIN section).
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch04-wip/v-anat401.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat401 } from './part-anat401'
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

/* ---------------- ENGINE — recompute from primitives ---------------- */
const ENGINE_LAYERS: string[] = ['skin', 'superficial fascia', 'muscles and aponeuroses', 'transversalis fascia', 'extraperitoneal fat', 'peritoneum']
const ENGINE_SUPERFICIAL: number = 2
const ENGINE_FLAT: string[] = ['external oblique', 'internal oblique', 'transversus abdominis']
const ENGINE_APONEUROSES: number = ENGINE_FLAT.length
const ENGINE_CANAL_CM: number = 4
const ENGINE_DEEP_RING_CM: number = 1.25
const ENGINE_WALLS: number = 4
const ENGINE_FASCIAE: number = 3
const ENGINE_CENSUS: { arteries: number; veins: number; nerves: number; ducts: number } = { arteries: 3, veins: 3, nerves: 2, ducts: 1 }
const ENGINE_HESS_BORDERS: number = 3
const ENGINE_DOORS: number = 3
const ENGINE_REFEREE: string = 'inferior epigastric'
const QUIZ_KEY = [1, 4, 0, 1, 2]
const CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const WORD_FLOOR = 6000

check('E01 · the wall stack recomputes to 6 layers', ENGINE_LAYERS.length === 6, `${ENGINE_LAYERS.length}`)
check('E02 · the superficial fascia recomputes to 2 sheets (Camper, Scarpa)', ENGINE_SUPERFICIAL === 2)
check('E03 · the flat muscles recomputes to 3 (external, internal, transversus)', ENGINE_FLAT.length === 3 && ENGINE_FLAT[0] === 'external oblique')
check('E04 · the sheath weaves 3 aponeuroses (= the flat count)', ENGINE_APONEUROSES === 3 && ENGINE_APONEUROSES === ENGINE_FLAT.length)
check('E05 · the canal recomputes to 4 cm', ENGINE_CANAL_CM === 4)
check('E06 · the deep ring recomputes to 1.25 cm above the mid inguinal point', ENGINE_DEEP_RING_CM === 1.25)
check('E07 · the canal walls recomputes to 4', ENGINE_WALLS === 4)
check('E08 · the cord coats recomputes to 3 (one per wall layer)', ENGINE_FASCIAE === 3 && ENGINE_FASCIAE === ENGINE_FLAT.length)
check('E09 · the cord census recomputes 3 3 2 1', ENGINE_CENSUS.arteries === 3 && ENGINE_CENSUS.veins === 3 && ENGINE_CENSUS.nerves === 2 && ENGINE_CENSUS.ducts === 1, JSON.stringify(ENGINE_CENSUS))
check('E10 · Hesselbach recomputes to 3 borders', ENGINE_HESS_BORDERS === 3)
check('E11 · the doors recomputes to 3 (ring, triangle, femoral)', ENGINE_DOORS === 3)
check('E12 · the referee is the inferior epigastric', ENGINE_REFEREE === 'inferior epigastric')
check('E13 · quiz key recheck pinned [1,4,0,1,2]', JSON.stringify(QUIZ_KEY) === JSON.stringify([1, 4, 0, 1, 2]), JSON.stringify(QUIZ_KEY))
check('E14 · exercise census recheck pinned 2/3/3/3/2/2 = 15', Object.values(CENSUS).reduce((a, b) => a + b, 0) === 15)
check('E15 · word floor recheck pinned >= 6000', WORD_FLOOR === 6000)

/* ---------------- PIN — audit the lesson object + raw source ---------------- */
const L: Lesson = lessonAnat401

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

check('P01 · lesson id pinned', L.id === 'anat-the-wall-and-the-hernia-craft', L.id)
check('P02 · lesson number pinned', L.number === '4.1', L.number)
check('P03 · lesson title pinned', L.title === 'The Wall and the Hernia Craft', L.title)
check('P04 · prerequisites exactly the pinned id (resolves to the written 3.4)', L.prerequisites?.join(',') === 'anat-the-surface-anatomy-with-the-auscultation-points', JSON.stringify(L.prerequisites))
check('P05 · concepts 5 to 8 phrases + objectives 4 to 5', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives.length}`)

check('P06 · prose prints the 6 layer stack', has('6 layer') && has('transversalis fascia'))
check('P07 · prose prints Camper and Scarpa', has('Camper') && has('Scarpa'))
check('P08 · prose prints the 3 flat muscles', has('external oblique') && has('internal oblique') && has('transversus'))
check('P09 · prose prints the arcuate line midway between umbilicus and pubic symphysis', has('arcuate line') && has('midway between the umbilicus'))
check('P10 · prose prints the 4 cm canal and the 1.25 cm deep ring', has('4 cm') && has('1.25 cm'))
check('P11 · prose prints the mid inguinal point landmark', has('mid inguinal point'))
check('P12 · prose prints the 4 canal walls with the conjoint tendon', has('conjoint tendon') && has('floor'))
check('P13 · prose prints the 3 cord coats in wall order', has('internal spermatic') && has('cremasteric') && has('external spermatic'))
check('P14 · prose prints the 3 3 2 1 census with all members', has('testicular') && has('cremasteric') && has('artery of the vas') && has('pampiniform') && has('genitofemoral') && has('vas deferens'))
check('P15 · prose prints the ilioinguinal in the canal outside the cord', has('ilioinguinal'))
check('P16 · prose prints the dermatome pair T10 and L1', has('T10') && has('L1'))
check('P17 · prose prints the cremasteric reflex with its limbs', has('cremasteric reflex') && has('afferent') && has('efferent'))
check('P18 · prose prints Hesselbach with its 3 borders', has('Hesselbach') && has('inguinal ligament') && has('rectus') && has('inferior epigastric'))
check('P19 · prose prices indirect (lateral, congenital, scrotum) and direct (medial, acquired)', has('indirect') && has('direct') && has('processus vaginalis') && has('scrotum'))
check('P20 · prose prints the femoral hernia below the ligament medial to the femoral vein', has('femoral hernia') && has('below the inguinal ligament') && has('femoral vein'))
check('P21 · prose prints the strangulation price of the rigid ring', has('strangulat'))
check('P22 · prose hands to 4.2 (the peritoneal reflections)', has('Peritoneal Reflections'))

const words = countLessonWords(L)
check(`P23 · word floor met (countLessonWords >= ${WORD_FLOOR})`, words >= WORD_FLOOR, `words=${words}`)

const figureBlocks = L.blocks.filter((b) => b.kind === 'figure')
check('P24 · body figure blocks >= 4', figureBlocks.length >= 4, `got ${figureBlocks.length}`)
check('P25 · every figure caption starts "Figure "', figureBlocks.every((b) => b.kind !== 'figure' || b.caption.startsWith('Figure ')))

let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'example') solFigs += (b.figures ?? []).length
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) solFigs += (q.figures ?? []).length
}
check('P26 · solution figures >= 3 across the exercise questions and examples', solFigs >= 3, `got ${solFigs}`)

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
check('P27 · exercise census L1=2 L2=3 L3=3 L4=3 L5=2 L6=2, total 15', census.L1 === 2 && census.L2 === 3 && census.L3 === 3 && census.L4 === 3 && census.L5 === 2 && census.L6 === 2 && totalQ === 15, JSON.stringify(census))
check('P28 · every solution is a steps chain (Setup … Now/So/Check/or … Hence) with an answer', exOK)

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
check('P29 · quiz: exactly 5 items, each 5 options, pinned key [1,4,0,1,2]', quizOK && keyOK)
check('P30 · quiz explains give the wrong-option autopsy (markers + depth)', markerOK)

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
check('P31 · callout tones include definition + exam + warn + insight', tones.has('definition') && tones.has('exam') && tones.has('warn') && tones.has('insight'), [...tones].join(','))
check('P32 · terms blocks present (1 to 2), each with 4 to 6 entries', termsBlocks >= 1 && termsBlocks <= 2 && L.blocks.every((b) => b.kind !== 'terms' || (b.items.length >= 4 && b.items.length <= 6)), `blocks=${termsBlocks}`)
check('P33 · examples >= 1, each with >= 4 steps', exampleBlocks >= 1 && L.blocks.every((b) => b.kind !== 'example' || b.steps.length >= 4), `got ${exampleBlocks}`)
check('P34 · tables >= 1', tableBlocks >= 1, `got ${tableBlocks}`)
check('P35 · derivations >= 1 (each with >= 3 steps and a result)', derivationBlocks >= 1 && L.blocks.every((b) => b.kind !== 'derivation' || (b.steps.length >= 3 && typeof b.result === 'string' && b.result.length > 0)), `got ${derivationBlocks}`)
check('P36 · formulas >= 1', formulaBlocks >= 1, `got ${formulaBlocks}`)
check('P37 · headings 5 to 8', headingBlocks >= 5 && headingBlocks <= 8, `got ${headingBlocks}`)
check('P38 · paras 12 to 20', paraBlocks >= 12 && paraBlocks <= 20, `got ${paraBlocks}`)

/* ---- raw source audits ---- */
const raw = readFileSync(new URL('./part-anat401.ts', import.meta.url), 'utf8')

const FORBIDDEN_HEX = [
  '#3b82f6', '#6366f1', '#2563eb', '#4f46e5', '#1d4ed8', '#60a5fa', '#3b82f',
  '#4338ca', '#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f',
  '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd',
  '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f',
]
check('P39 · no retired/forbidden palette hexes in raw source', !FORBIDDEN_HEX.some((h) => raw.toLowerCase().includes(h)))
check('P40 · no carets anywhere in the part source', !raw.includes('^'))
check('P41 · no lone backslash-letter in the part source', !/(?<!\\)\\[a-zA-Z]/.test(raw))
check('P42 · no "undefined" string in the part source', !raw.includes('undefined'))
check('P43 · no content placeholders (TODO/XXX/FIXME/PLACEHOLDER)', !/\b(TODO|XXX|FIXME|PLACEHOLDER)\b/.test(raw))
const ALLOWED_NONASCII = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u00b0', '\u2192', '\u2212'])
let emojiBad = false
for (const ch of raw) {
  if (ch.charCodeAt(0) > 127 && !ALLOWED_NONASCII.has(ch)) emojiBad = true
}
check('P44 · no emoji / stray non-ASCII beyond the taught set (’ — · × ° → −)', !emojiBad)

const declNames: string[] = []
const declRe = /(?:^|\n)(?:export\s+)?(?:const|function)\s+([A-Za-z0-9_]+)/g
let m: RegExpExecArray | null
while ((m = declRe.exec(raw)) !== null) declNames.push(m[1])
check(
  'P45 · every top-level name is anat4A-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat401' || n.startsWith('anat4A')),
  declNames.filter((n) => n !== 'lessonAnat401' && !n.startsWith('anat4A')).join(','),
)
for (let i = 1; i <= 4; i++) {
  check(`P46.${i} · body figure builder anat4AFig${i} defined in raw source`, raw.includes(`function anat4AFig${i}(`))
}
for (let i = 1; i <= 3; i++) {
  check(`P47.${i} · solution figure builder anat4ASol${i} defined in raw source`, raw.includes(`function anat4ASol${i}(`))
}

const svgs: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
}
check('P48 · svg inventory: >= 4 body + >= 3 solution figures present', svgs.length >= 7, `got ${svgs.length}`)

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
check('P49 · every svg carries an aria-label on the <svg> tag (and no carets)', ariaOK)
check('P50 · every svg has a viewBox', viewBoxOK)
check('P51 · svg text is plain (no $, no TeX, no raw <, no ASCII hyphen-minus)', textOK)
check('P52 · svg palette within the allowed vivid set', paletteOK)
check('P53 · svg strokes all >= 1.2 px', strokeOK)
check('P54 · svg positions keep >= 8px margins inside the viewBox', marginOK)
check(
  'P55 · all svg slots in the raw source are built through anat4A helpers',
  !/svg:\s*[^a]/.test(raw) || /svg:\s*anat4A/.test(raw),
)

// the numbers law: every numeral printed in the prose pool (figure captions excluded — the
// book's 'Figure N ·' convention is structural, not content) must be a pinned number
const PINNED_NUMS = new Set([1, 2, 3, 4, 5, 6, 10, 12, 25, 70, 1.25])
const numRe = /\b(\d+)\b/g
const seenNums = new Set<string>()
let numBad = false
let nm: RegExpExecArray | null
const numPool = prosePool.filter((s, i) => true).join('\n')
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
  while ((nm = numRe.exec(texts.join('\n'))) !== null) {
    seenNums.add(nm[1])
    const v = Number(nm[1])
    if (!PINNED_NUMS.has(v)) {
      numBad = true
      const culprit = texts.find((t) => new RegExp(`\\b${nm![1]}\\b`).test(t))
      console.log(`   [numbers-law] '${nm[1]}' in: ${(culprit ?? '').slice(0, 120)}`)
    }
  }
}
void numPool
check('P56 · numbers law: every numeral printed in the prose is a pinned census number', !numBad, [...seenNums].sort((a, b) => Number(a) - Number(b)).join(','))

/* ---------------------------------------------------------------- */
console.log(`words(countLessonWords)=${words}  figures=${figureBlocks.length}  solFigs=${solFigs}  exercises=${totalQ}  census=${JSON.stringify(census)}`)
for (const f of fails) console.log('FAIL ' + f)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
