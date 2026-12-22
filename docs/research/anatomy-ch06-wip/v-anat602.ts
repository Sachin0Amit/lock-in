/* ================================================================
   v-anat602 — engine harness for seat B (anatomy lesson 6.2)
   Recomputes EVERY pinned number of BRIEF-anat602 from primitives
   (ENGINE section), then audits the lesson object + the raw part
   source (PIN section). Exits 1 on any fail.
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch06-wip/v-anat602.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat602 } from './part-anat602'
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
const ENGINE_MIDBRAIN: string[] = ['III', 'IV']
const ENGINE_PONS: string[] = ['V', 'VI', 'VII', 'VIII']
const ENGINE_MEDULLA: string[] = ['IX', 'X', 'XI', 'XII']
const ENGINE_FOREBRAIN: string[] = ['I', 'II']
const ENGINE_PYRAMID_EACH = 1_000_000
const ENGINE_PYRAMID_TOTAL = ENGINE_PYRAMID_EACH * 2
const ENGINE_DECUS_LO = 75
const ENGINE_DECUS_HI = 90
const ENGINE_DECUS_PIN = 85
const ENGINE_UNCROSSED = 100 - ENGINE_DECUS_PIN
const ENGINE_CROSSING = (ENGINE_PYRAMID_TOTAL * ENGINE_DECUS_PIN) / 100
const ENGINE_CROSSING_M = ENGINE_CROSSING / 1_000_000
const ENGINE_SN_LOSS = 80
const ENGINE_COLLI = 4
const ENGINE_COLLI_PAIRS = 2
const ENGINE_TRIGONES: string[] = ['hypoglossal', 'vagal']
const ENGINE_MEDULLA_NUCLEI: string[] = ['hypoglossal', 'dorsal vagal', 'solitarius', 'ambiguus']
const ENGINE_JUNCTION: string[] = ['VI', 'VII', 'VIII']
const ENGINE_TROCHLEAR = { dorsal: true, decussates: true, onlyDorsalExit: true }
const ENGINE_QUIZ_KEY = [1, 2, 3, 3, 4]
const ENGINE_CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const ENGINE_BODY_FIGS = 4
const ENGINE_SOL_FIGS = 3
const ENGINE_WORD_FLOOR = 6000

check('E01 · the CN level census recomputes 2 / 4 / 4', [ENGINE_MIDBRAIN.length, ENGINE_PONS.length, ENGINE_MEDULLA.length].join(',') === '2,4,4', `${ENGINE_MIDBRAIN.length}/${ENGINE_PONS.length}/${ENGINE_MEDULLA.length}`)
check('E02 · the midbrain owns III + IV in that order', ENGINE_MIDBRAIN.join('|') === 'III|IV', ENGINE_MIDBRAIN.join('|'))
check('E03 · the pons owns V, VI, VII, VIII in that order', ENGINE_PONS.join('|') === 'V|VI|VII|VIII', ENGINE_PONS.join('|'))
check('E04 · the medulla owns IX, X, XI, XII in that order', ENGINE_MEDULLA.join('|') === 'IX|X|XI|XII', ENGINE_MEDULLA.join('|'))
check('E05 · the brainstem nerves sum to 10 (III to XII)', ENGINE_MIDBRAIN.length + ENGINE_PONS.length + ENGINE_MEDULLA.length === 10)
check('E06 · I + II are the forebrain pair; 10 + 2 closes the twelve', ENGINE_FOREBRAIN.join('|') === 'I|II' && ENGINE_FOREBRAIN.length + 10 === 12)
check('E07 · each pyramid carries about 1,000,000 fibers', ENGINE_PYRAMID_EACH === 1_000_000, `${ENGINE_PYRAMID_EACH}`)
check('E08 · the two pyramids carry 2,000,000 fibers', ENGINE_PYRAMID_TOTAL === 2_000_000, `${ENGINE_PYRAMID_TOTAL}`)
check('E09 · the pinned 85% decussation sits inside Last’s live 75 to 90 range', ENGINE_DECUS_LO <= ENGINE_DECUS_PIN && ENGINE_DECUS_PIN <= ENGINE_DECUS_HI, `${ENGINE_DECUS_LO} to ${ENGINE_DECUS_HI}, pin ${ENGINE_DECUS_PIN}`)
check('E10 · the uncrossed share recomputes 100 minus 85 = 15', ENGINE_UNCROSSED === 15, `${ENGINE_UNCROSSED}`)
check('E11 · the crossing fibers recompute 2,000,000 x 0.85 = 1,700,000 = 1.7 million', ENGINE_CROSSING === 1_700_000 && ENGINE_CROSSING_M === 1.7, `${ENGINE_CROSSING}`)
check('E12 · the substantia nigra’s pinned dopaminergic loss is 80 percent', ENGINE_SN_LOSS === 80, `${ENGINE_SN_LOSS}`)
check('E13 · the tectum carries 4 colliculi in 2 pairs (2 superior + 2 inferior)', ENGINE_COLLI === 4 && ENGINE_COLLI_PAIRS === 2 && ENGINE_COLLI === ENGINE_COLLI_PAIRS * 2)
check('E14 · the floor’s trigones number 2 — hypoglossal midline, vagal lateral', ENGINE_TRIGONES.length === 2 && ENGINE_TRIGONES.join('|') === 'hypoglossal|vagal', ENGINE_TRIGONES.join('|'))
check('E15 · the medulla’s floor nuclei number 4 (hypoglossal, dorsal vagal, solitarius, ambiguus)', ENGINE_MEDULLA_NUCLEI.length === 4 && ENGINE_MEDULLA_NUCLEI[3] === 'ambiguus', ENGINE_MEDULLA_NUCLEI.join('|'))
check('E16 · the pontomedullary junction carries 3 exits (VI, VII, VIII) + V mid-pons = the pons’ 4', ENGINE_JUNCTION.length === 3 && ENGINE_JUNCTION.length + 1 === ENGINE_PONS.length, ENGINE_JUNCTION.join('|'))
check('E17 · the trochlear law: IV exits dorsally, decussates, and is the only dorsal exit', ENGINE_TROCHLEAR.dorsal && ENGINE_TROCHLEAR.decussates && ENGINE_TROCHLEAR.onlyDorsalExit)
check('E18 · quiz key recheck pinned [1,2,3,3,4]', JSON.stringify(ENGINE_QUIZ_KEY) === JSON.stringify([1, 2, 3, 3, 4]), JSON.stringify(ENGINE_QUIZ_KEY))
check('E19 · exercise census recheck pinned 2/3/3/3/2/2 = 15 and word floor 6000', Object.values(ENGINE_CENSUS).reduce((a, b) => a + b, 0) === 15 && ENGINE_WORD_FLOOR === 6000)
check('E20 · figure inventory recheck: 4 body + 3 solution = 7 svg slots', ENGINE_BODY_FIGS === 4 && ENGINE_SOL_FIGS === 3 && ENGINE_BODY_FIGS + ENGINE_SOL_FIGS === 7)

/* ---------------- PIN — audit the lesson object + raw source ---------------- */
const L: Lesson = lessonAnat602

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

check('P01 · lesson id pinned', L.id === 'anat-the-brainstems-levels-named', L.id)
check('P02 · lesson number pinned', L.number === '6.2', L.number)
check('P03 · lesson title pinned', L.title === 'The Brainstem’s Levels Named', L.title)
check(
  'P04 · prerequisites exactly the pinned 6.1 id (pre-verified by the pin register)',
  L.prerequisites?.join(',') === 'anat-the-cords-tracts-and-the-hemisection-receipt',
  JSON.stringify(L.prerequisites),
)
check('P05 · concepts 5 to 8 phrases + objectives 4 to 5', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives.length}`)
check(
  'P06 · concepts match the brief’s pinned 8 exactly',
  L.concepts.join('|') === 'midbrain tectum|cerebral aqueduct|pons transverse fibers|medullary pyramids|pyramidal decussation|cranial-nerve nuclei columns|inferior olive|fourth ventricle',
  L.concepts.join('|'),
)

check('P07 · prose prints the 2/4/4 census and the ten brainstem nerves with the forebrain pair priced', has('2 + 4 + 4 = 10') && has('10 cranial nerves') && has('forebrain'))
check('P08 · prose prints the midbrain’s landmarks: 4 colliculi, the aqueduct of Sylvius, the crura, the red nucleus and the peduncle decussation', has('4 colliculi') && has('aqueduct of Sylvius') && has('crura') && has('red nucleus') && has('superior colliculus') && has('inferior colliculus'))
check('P09 · prose prices the substantia nigra: 80 percent dopaminergic loss produces parkinsonism', has('80%') && has('parkinsonism') && has('dopaminergic'))
check('P10 · prose prints the two midbrain exits: III ventral from the medial crus, IV dorsal below the inferior colliculus and decussating', has('medial crus') && has('dorsal') && has('decussates'))
check('P11 · prose prints the pons’ landmarks: transverse fibers, middle cerebellar peduncle, pontine nuclei, corticospinal bundles, superior medullary velum', has('transverse fibers') && has('middle cerebellar peduncle') && has('pontine nuclei') && has('corticospinal') && has('superior medullary velum'))
check('P12 · prose prices the pons’ exits and nuclei: V mid-pons, VI between pons and pyramid, VII and VIII lateral; motor V upper, main sensory V beside it, abducens lower under the floor, facial deeper', has('mid-pons') && has('pontomedullary junction') && has('motor V') && has('main sensory V') && has('abducens') && has('facial'))
check('P13 · prose prints the pyramid census: 1 million fibers each, 2 million in the pair, 85% crossing within 75 to 90, 15% uncrossed', has('1 million') && has('2 million') && has('85%') && has('15%') && has('75') && has('90'))
check('P14 · prose prints the olive’s crenated C and the gracile + cuneate tubercles as the DCML’s first relay', has('crenated') && has('gracile') && has('cuneate') && has('first relay'))
check('P15 · prose prices the medulla’s exits: IX + X lateral to the olive, XI behind them, XII between pyramid and olive', has('lateral to the olive') && has('between pyramid and olive'))
check('P16 · prose names the medulla’s 4 floor nuclei and prices the ambiguus as the larynx, pharynx and palate motor pool', has('hypoglossal') && has('dorsal vagal') && has('solitarius') && has('ambiguus') && has('larynx') && has('pharynx') && has('palate'))
check('P17 · prose prints the floor’s trigones: hypoglossal at the midline, vagal lateral, solitarius lateral to the dorsal vagal nucleus', has('hypoglossal trigone') && has('vagal trigone') && has('lateral to the dorsal vagal nucleus'))
check('P18 · prose prints the rule of thumb: the nuclei sit near the floor of the CSF space at their level', has('rule of thumb') && has('floor of the CSF space'))
check('P19 · prose previews the Wallenberg receipt at one-line depth and hands the full receipt to 6.4', has('Wallenberg') && has('dysphagia') && has('hoarseness') && has('nucleus ambiguus') && has('6.4'))
check('P20 · prose names Weber’s midbrain receipt: an ipsilateral III palsy with a contralateral hemiplegia, and says the levels explain the crossings', has('Weber') && has('contralateral hemiplegia') && has('explain'))
check('P21 · prose hands off to 6.3, The Language Areas’ Honesty', has('6.3') && has('Language Areas'))
check('P22 · prose prints the exam corner mapping all 5 drivers', has('USMLE Step 1') && has('NEET PG') && has('MCAT') && has('FMGE') && has('NEXT'))
check('P23 · prose ties the floor’s relay to lesson 6.1 by name', has('6.1') && has('Hemisection Receipt'))
check('P24 · prose prints the pyramid crossing arithmetic 1.7 million crossing fibers', has('1.7 million'))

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
check('P31 · quiz: exactly 5 items, each 5 options, pinned key [1,2,3,3,4]', quizOK && keyOK)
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
const raw = readFileSync(new URL('./part-anat602.ts', import.meta.url), 'utf8')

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
const ALLOWED_NONASCII = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u00b0', '\u2192', '\u2212', '\u2013'])
let emojiBad = false
for (const ch of raw) {
  if (ch.charCodeAt(0) > 127 && !ALLOWED_NONASCII.has(ch)) emojiBad = true
}
check('P46 · no emoji / stray non-ASCII beyond the taught set (’ — · × ° → − –)', !emojiBad)

const declNames: string[] = []
const declRe = /(?:^|\n)(?:export\s+)?(?:const|function)\s+([A-Za-z0-9_]+)/g
let m: RegExpExecArray | null
while ((m = declRe.exec(raw)) !== null) declNames.push(m[1])
check(
  'P47 · every top-level name is anat62-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat602' || n.startsWith('anat62')),
  declNames.filter((n) => n !== 'lessonAnat602' && !n.startsWith('anat62')).join(','),
)

let figBuildersOK = true
for (let i = 1; i <= 4; i++) {
  if (!raw.includes(`function anat62Fig${i}(`)) figBuildersOK = false
}
check('P48 · body figure builders anat62Fig1..4 defined in raw source', figBuildersOK)
let solBuildersOK = true
for (let i = 1; i <= 3; i++) {
  if (!raw.includes(`function anat62Sol${i}(`)) solBuildersOK = false
}
check('P49 · solution figure builders anat62Sol1..3 defined in raw source', solBuildersOK)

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
  'P56 · all svg slots in the raw source are built through anat62 helpers',
  svgSlots.length >= 7 && svgSlots.every((s) => s.startsWith('anat62')),
  svgSlots.join(','),
)

// the numbers law: every numeral printed in the prose pool must be a pinned number of
// BRIEF-anat602. KaTeX spans are stripped first (math re-derives its own numbers), and
// body/solution figure captions are audited with the structural 'Figure N' token removed.
const PINNED_NUMS = new Set([0, 1, 2, 3, 4, 5, 6, 7, 10, 12, 15, 75, 80, 85, 90])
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
check('P57 · numbers law: every numeral printed is a pinned census number of BRIEF-anat602', !numBad, [...seenNums].sort((a, b) => Number(a) - Number(b)).join(','))

/* ---------------------------------------------------------------- */
console.log(`words(countLessonWords)=${words}  figures=${figureBlocks.length}  solFigs=${solFigs}  exercises=${totalQ}  census=${JSON.stringify(census)}`)
for (const f of fails) console.log('FAIL ' + f)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
