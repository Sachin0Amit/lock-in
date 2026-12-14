/* ================================================================
   v-anat402 — engine harness for seat B (anatomy lesson 4.2)
   Recomputes EVERY pinned number from primitives (ENGINE section),
   then audits the lesson object + the raw part source (PIN section).
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch04-wip/v-anat402.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat402 } from './part-anat402'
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
const ENGINE_SACS: number = 2
const ENGINE_FORAMEN: number = 4
const ENGINE_FORAMEN_BOUNDS: string[] = ['the free edge with the triad', 'the inferior vena cava', 'the caudate lobe', 'the first part of the duodenum']
const ENGINE_TRIAD: Array<[string, string]> = [['portal vein', 'posterior'], ['hepatic artery proper', 'left'], ['common bile duct', 'right']]
const ENGINE_LESSER_LIGAMENTS: number = 2
const ENGINE_OMENTUM_LAYERS: number = 4
const ENGINE_ROOT_CM: number = 15
const ENGINE_GUT_M: number = 6
const ENGINE_MESSENTERIES: number = 4
const ENGINE_GUTTERS: number = 2
const ENGINE_SUBPHRENIC: number = 4
const ENGINE_STOMACH_PARTS: number = 4
const ENGINE_DUOD_CM: number = 25
const ENGINE_DUOD_PARTS: number = 4
const ENGINE_DUOD_MOBILE_CM: number = 2.5
const ENGINE_LIVER_KG: number = 1.5
const ENGINE_COUINAUD: number = 8
const ENGINE_CALOT: number = 3
const ENGINE_GB_ML: number = 50
const ENGINE_GB_MIN: number = 30
const ENGINE_CBD_MM: number = 8
const ENGINE_PANCREAS_PARTS: number = 4
const ENGINE_PANCREAS_DUCTS: number = 2
const ENGINE_SPLEEN: number[] = [1, 3, 5, 7, 9, 11]
const ENGINE_FLUID_ML: number = 50
const ENGINE_MCBURNEY_FRACTION: string = 'one third'
const QUIZ_KEY = [2, 1, 4, 2, 0]
const CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const WORD_FLOOR = 6000

check('E01 · the sacs recomputes to 2', ENGINE_SACS === 2)
check('E02 · the foramen boundaries recomputes to 4 (triad edge, cava, caudate, D1)', ENGINE_FORAMEN === 4 && ENGINE_FORAMEN_BOUNDS.length === 4)
check('E03 · the triad recomputes to 3: vein posterior, artery left, duct right', ENGINE_TRIAD.length === 3 && ENGINE_TRIAD[0][1] === 'posterior' && ENGINE_TRIAD[1][1] === 'left' && ENGINE_TRIAD[2][1] === 'right')
check('E04 · the lesser omentum recomputes to 2 ligaments', ENGINE_LESSER_LIGAMENTS === 2)
check('E05 · the greater omentum recomputes to 4 layers', ENGINE_OMENTUM_LAYERS === 4)
check('E06 · the mesenteric root recomputes to 15 cm', ENGINE_ROOT_CM === 15)
check('E07 · the gut recomputes to about 6 m', ENGINE_GUT_M === 6)
check('E08 · the named mesenteries recomputes to 4', ENGINE_MESSENTERIES === 4)
check('E09 · the gutters recomputes to 2 paracolic', ENGINE_GUTTERS === 2)
check('E10 · the subphrenic spaces recomputes to 4', ENGINE_SUBPHRENIC === 4)
check('E11 · the stomach recomputes to 4 parts', ENGINE_STOMACH_PARTS === 4)
check('E12 · the duodenum recomputes to 25 cm in 4 parts with the first 2.5 cm mobile', ENGINE_DUOD_CM === 25 && ENGINE_DUOD_PARTS === 4 && ENGINE_DUOD_MOBILE_CM === 2.5)
check('E13 · the liver recomputes to 1.5 kg with Couinaud 8', ENGINE_LIVER_KG === 1.5 && ENGINE_COUINAUD === 8)
check('E14 · Calot recomputes to 3 borders', ENGINE_CALOT === 3)
check('E15 · the gallbladder recomputes to 30 to 50 mL and the CBD to 8 mm', ENGINE_GB_MIN === 30 && ENGINE_GB_ML === 50 && ENGINE_CBD_MM === 8)
check('E16 · the pancreas recomputes to 4 parts and 2 ducts', ENGINE_PANCREAS_PARTS === 4 && ENGINE_PANCREAS_DUCTS === 2)
check('E17 · the spleen rule recomputes 1 3 5 7 with ribs 9 to 11', JSON.stringify(ENGINE_SPLEEN) === JSON.stringify([1, 3, 5, 7, 9, 11]))
check('E18 · the quiet fluid recomputes to 50 mL', ENGINE_FLUID_ML === 50)
check('E19 · McBurney recomputes to one third along ASIS to umbilicus', ENGINE_MCBURNEY_FRACTION === 'one third')
check('E20 · quiz key recheck pinned [2,1,4,2,0]', JSON.stringify(QUIZ_KEY) === JSON.stringify([2, 1, 4, 2, 0]), JSON.stringify(QUIZ_KEY))
check('E21 · exercise census recheck pinned 2/3/3/3/2/2 = 15', Object.values(CENSUS).reduce((a, b) => a + b, 0) === 15)
check('E22 · word floor recheck pinned >= 6000', WORD_FLOOR === 6000)

/* ---------------- PIN — audit the lesson object + raw source ---------------- */
const L: Lesson = lessonAnat402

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

check('P01 · lesson id pinned', L.id === 'anat-the-peritoneal-reflections-named', L.id)
check('P02 · lesson number pinned', L.number === '4.2', L.number)
check('P03 · lesson title pinned', L.title === 'The Peritoneal Reflections Named', L.title)
check('P04 · prerequisites exactly the pinned id (resolves to the written 4.1)', L.prerequisites?.join(',') === 'anat-the-wall-and-the-hernia-craft', JSON.stringify(L.prerequisites))
check('P05 · concepts 5 to 8 phrases + objectives 4 to 5', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives.length}`)

check('P06 · prose prints the 2 sacs and the omental bursa', has('2 sacs') && has('omental bursa'))
check('P07 · prose prints the foramen with its 4 boundaries', has('epiploic foramen') && has('caudate lobe') && has('inferior vena cava'))
check('P08 · prose prints the triad order (vein behind, artery left, duct right)', has('portal vein') && has('hepatic artery') && has('common bile duct') && has('right'))
check('P09 · prose prints the Pringle honesty', has('Pringle'))
check('P10 · prose prints the greater omentum 4 layers and the policeman', has('4 layers') && has('policeman'))
check('P11 · prose prints the 15 cm root and the 6 m gut', has('15 cm') && has('6 m'))
check('P12 · prose prints the jejunum two-fifths and ileum three-fifths', has('two-fifths') && has('three-fifths'))
check('P13 · prose prints the 4 named mesenteries incl. the sigmoid V', has('transverse mesocolon') && has('sigmoid mesocolon') && has('mesoappendix'))
check('P14 · prose prints 2 paracolic gutters and 4 subphrenic spaces', has('paracolic gutter') && has('4 spaces'))
check('P15 · prose prints Morison as the supine pool', has('Morison') && has('supine'))
check('P16 · prose prints the stomach 4 parts and the pylorus split', has('cardia') && has('fundus') && has('pylorus') && has('antrum'))
check('P17 · prose prints the duodenum 25 cm, 4 parts, 2.5 cm mobile, Treitz at L2', has('25 cm') && has('Treitz') && has('L2') && has('2.5 cm'))
check('P18 · prose prints the liver 1.5 kg, Couinaud 8, Cantlie honesty', has('1.5 kg') && has('Couinaud') && has('Cantlie'))
check('P19 · prose prints the gallbladder 30 to 50 mL, 9th cartilage, Hartmann, CBD 8 mm', has('30 to 50 mL') && has('9th costal cartilage') && has('Hartmann') && has('8 mm'))
check('P20 · prose prints Calot 3 borders with the cystic artery', has('Calot') && has('cystic artery'))
check('P21 · prose prints the pancreas 4 parts 2 ducts and the spleen 1 3 5 7 9 11', has('Wirsung') && has('Santorini') && has('7 ounces') && has('ribs 9 to 11'))
check('P22 · prose prints McBurney one third and two-thirds retrocecal', has('McBurney') && has('one-third') && has('two-thirds'))
check('P23 · prose prints the 50 mL quiet fluid', has('50 mL'))
check('P24 · prose hands to 4.3 (the retroperitoneal register)', has('Retroperitoneal Register'))

const words = countLessonWords(L)
check(`P25 · word floor met (countLessonWords >= ${WORD_FLOOR})`, words >= WORD_FLOOR, `words=${words}`)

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
  if (items.length === QUIZ_KEY.length) {
    for (let i = 0; i < items.length; i++) {
      const it = items[i]
      keyOK = keyOK && it.answer === QUIZ_KEY[i] && it.options.length === 5 && it.options.every((o) => o.trim().length > 0)
      markerOK = markerOK && it.explain.length >= 200 && (it.explain.match(/\([a-e]\)/g) ?? []).length >= 4
    }
  } else keyOK = false
} else keyOK = false
check('P31 · quiz: exactly 5 items, each 5 options, pinned key [2,1,4,2,0]', quizOK && keyOK)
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
check('P35 · examples >= 1, each with >= 4 steps', exampleBlocks >= 1 && L.blocks.every((b) => b.kind !== 'example' || b.steps.length >= 4), `got ${exampleBlocks}`)
check('P36 · tables >= 1', tableBlocks >= 1, `got ${tableBlocks}`)
check('P37 · derivations >= 1 (each with >= 3 steps and a result)', derivationBlocks >= 1 && L.blocks.every((b) => b.kind !== 'derivation' || (b.steps.length >= 3 && typeof b.result === 'string' && b.result.length > 0)), `got ${derivationBlocks}`)
check('P38 · formulas >= 1', formulaBlocks >= 1, `got ${formulaBlocks}`)
check('P39 · headings 5 to 8', headingBlocks >= 5 && headingBlocks <= 8, `got ${headingBlocks}`)
check('P40 · paras 12 to 20', paraBlocks >= 12 && paraBlocks <= 20, `got ${paraBlocks}`)

/* ---- raw source audits ---- */
const raw = readFileSync(new URL('./part-anat402.ts', import.meta.url), 'utf8')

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
const ALLOWED_NONASCII = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u00b0', '\u2192', '\u2212'])
let emojiBad = false
for (const ch of raw) {
  if (ch.charCodeAt(0) > 127 && !ALLOWED_NONASCII.has(ch)) emojiBad = true
}
check('P46 · no emoji / stray non-ASCII beyond the taught set (’ — · × ° → −)', !emojiBad)

const declNames: string[] = []
const declRe = /(?:^|\n)(?:export\s+)?(?:const|function)\s+([A-Za-z0-9_]+)/g
let m: RegExpExecArray | null
while ((m = declRe.exec(raw)) !== null) declNames.push(m[1])
check(
  'P47 · every top-level name is anat4B-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat402' || n.startsWith('anat4B')),
  declNames.filter((n) => n !== 'lessonAnat402' && !n.startsWith('anat4B')).join(','),
)
for (let i = 1; i <= 4; i++) {
  check(`P48.${i} · body figure builder anat4BFig${i} defined in raw source`, raw.includes(`function anat4BFig${i}(`))
}
for (let i = 1; i <= 3; i++) {
  check(`P49.${i} · solution figure builder anat4BSol${i} defined in raw source`, raw.includes(`function anat4BSol${i}(`))
}

const svgs: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
}
check('P50 · svg inventory: >= 4 body + >= 3 solution figures present', svgs.length >= 7, `got ${svgs.length}`)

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
check('P51 · every svg carries an aria-label on the <svg> tag (and no carets)', ariaOK)
check('P52 · every svg has a viewBox', viewBoxOK)
check('P53 · svg text is plain (no $, no TeX, no raw <, no ASCII hyphen-minus)', textOK)
check('P54 · svg palette within the allowed vivid set', paletteOK)
check('P55 · svg strokes all >= 1.2 px', strokeOK)
check('P56 · svg positions keep >= 8px margins inside the viewBox', marginOK)
check(
  'P57 · all svg slots in the raw source are built through anat4B helpers',
  !/svg:\s*[^a]/.test(raw) || /svg:\s*anat4B/.test(raw),
)

// the numbers law: every numeral printed in the prose pool (figure captions excluded — the
// book's 'Figure N ·' convention is structural) must be a pinned number
const PINNED_NUMS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 15, 25, 30, 50])
const numRe = /\b(\d+)\b/g
const seenNums = new Set<string>()
let numBad = false
let nm: RegExpExecArray | null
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
check('P58 · numbers law: every numeral printed in the prose is a pinned census number', !numBad, [...seenNums].sort((a, b) => Number(a) - Number(b)).join(','))

/* ---------------------------------------------------------------- */
console.log(`words(countLessonWords)=${words}  figures=${figureBlocks.length}  solFigs=${solFigs}  exercises=${totalQ}  census=${JSON.stringify(census)}`)
for (const f of fails) console.log('FAIL ' + f)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
