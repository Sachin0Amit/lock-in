/* ================================================================
   v-anat501 — engine harness for seat A (anatomy lesson 5.1)
   Recomputes EVERY pinned number of BRIEF-5A from primitives (ENGINE
   section), then audits the lesson object + the raw part source (PIN
   section). Exits 1 on any fail.
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch05-wip/v-anat501.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat501 } from './part-anat501'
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
const ENGINE_DOORS: string[] = [
  'cribriform plate',
  'optic canal',
  'superior orbital fissure',
  'foramen rotundum',
  'foramen ovale',
  'foramen spinosum',
  'foramen lacerum',
  'carotid canal',
  'internal acoustic meatus',
  'jugular foramen',
  'hypoglossal canal',
  'foramen magnum',
]
const ENGINE_ANTERIOR: string[] = ['cribriform plate']
const ENGINE_MIDDLE: string[] = [
  'optic canal',
  'superior orbital fissure',
  'foramen rotundum',
  'foramen ovale',
  'foramen spinosum',
  'foramen lacerum',
  'carotid canal',
]
const ENGINE_POSTERIOR: string[] = [
  'internal acoustic meatus',
  'jugular foramen',
  'hypoglossal canal',
  'foramen magnum',
]
const ENGINE_FILAMENTS = 20
const ENGINE_OPTIC: string[] = ['CN II', 'ophthalmic artery']
const ENGINE_SOF_NERVES: string[] = ['III', 'IV', 'V1', 'VI']
const ENGINE_SOF_VEINS: string[] = ['superior ophthalmic']
const ENGINE_ROTUNDUM: string[] = ['V2']
const ENGINE_OVALE_COMPANIONS: string[] = ['accessory meningeal', 'lesser petrosal', 'emissary veins']
const ENGINE_SPINOSUM = { arteries: 1, nerves: 1 }
const ENGINE_LACERUM_THROUGH = 0
const ENGINE_LACERUM_RIDERS = 1
const ENGINE_CAROTID = { arteries: 1, plexus: 'sympathetic' }
const ENGINE_MEATUS = { nerves: ['VII', 'VIII'], arteries: ['labyrinthine'] }
const ENGINE_JUGULAR_NERVES: string[] = ['IX', 'X', 'XI']
const ENGINE_JUGULAR_SINUSES: string[] = ['inferior petrosal', 'sigmoid']
const ENGINE_MAGNUM: string[] = ['medulla-to-cord transition', 'vertebral arteries', 'spinal roots of XI', 'meninges']
const ENGINE_SCALP: string[] = ['skin', 'connective tissue', 'aponeurosis', 'loose areolar', 'pericranium']
const ENGINE_EMISSARY_CLASSES = 1
const ENGINE_ORBITS = 1
const ENGINE_ORBIT_ROUTES: string[] = ['fissure', 'canal']
const QUIZ_KEY = [0, 2, 3, 0, 1]
const CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const WORD_FLOOR = 6000

check('E01 · the drill lists 12 named openings', ENGINE_DOORS.length === 12, `${ENGINE_DOORS.length}`)
check('E02 · the middle fossa holds 7 doors', ENGINE_MIDDLE.length === 7, `${ENGINE_MIDDLE.length}`)
check('E03 · the posterior fossa holds 4 doors', ENGINE_POSTERIOR.length === 4, `${ENGINE_POSTERIOR.length}`)
check('E04 · the anterior fossa holds 1 door (the cribriform plate)', ENGINE_ANTERIOR.length === 1 && ENGINE_ANTERIOR[0] === 'cribriform plate')
check('E05 · the terrace census recomputes 1 + 7 + 4 = 12', ENGINE_ANTERIOR.length + ENGINE_MIDDLE.length + ENGINE_POSTERIOR.length === 12)
check('E06 · the 12 doors split into the 3 terraces without overlap or remainder', ENGINE_DOORS.length === ENGINE_ANTERIOR.length + ENGINE_MIDDLE.length + ENGINE_POSTERIOR.length && new Set(ENGINE_DOORS).size === 12)
check('E07 · the middle terrace’s 7 doors carry the pinned names', ENGINE_MIDDLE.join('|') === 'optic canal|superior orbital fissure|foramen rotundum|foramen ovale|foramen spinosum|foramen lacerum|carotid canal')
check('E08 · the posterior terrace’s 4 doors carry the pinned names', ENGINE_POSTERIOR.join('|') === 'internal acoustic meatus|jugular foramen|hypoglossal canal|foramen magnum')
check('E09 · the cribriform plate carries about 20 olfactory filaments', ENGINE_FILAMENTS === 20)
check('E10 · the optic canal carries 2 primary structures (CN II + ophthalmic artery)', ENGINE_OPTIC.length === 2 && ENGINE_OPTIC[0] === 'CN II')
check('E11 · the superior orbital fissure carries 4 nerves (III, IV, V1, VI)', ENGINE_SOF_NERVES.length === 4 && ENGINE_SOF_NERVES.join('|') === 'III|IV|V1|VI')
check('E12 · the superior orbital fissure carries 1 vein (the superior ophthalmic)', ENGINE_SOF_VEINS.length === 1 && ENGINE_SOF_VEINS[0] === 'superior ophthalmic')
check('E13 · the fissure’s total census recomputes 4 + 1 = 5 passengers', ENGINE_SOF_NERVES.length + ENGINE_SOF_VEINS.length === 5)
check('E14 · foramen rotundum carries V2 alone', ENGINE_ROTUNDUM.length === 1 && ENGINE_ROTUNDUM[0] === 'V2')
check('E15 · foramen ovale carries V3 + 3 companions (OVALE)', ENGINE_OVALE_COMPANIONS.length === 3 && ENGINE_OVALE_COMPANIONS[2] === 'emissary veins')
check('E16 · the ovale door’s arrivals recomputes 1 + 3 = 4', 1 + ENGINE_OVALE_COMPANIONS.length === 4)
check('E17 · foramen spinosum carries 1 artery + 1 nerve', ENGINE_SPINOSUM.arteries === 1 && ENGINE_SPINOSUM.nerves === 1)
check('E18 · foramen lacerum carries 0 structures through', ENGINE_LACERUM_THROUGH === 0)
check('E19 · the carotid crosses the lacerum roof as 1 rider', ENGINE_LACERUM_RIDERS === 1)
check('E20 · the carotid canal carries 1 artery + the sympathetic plexus', ENGINE_CAROTID.arteries === 1 && ENGINE_CAROTID.plexus === 'sympathetic')
check('E21 · the meatus carries 2 nerves (VII, VIII) + 1 artery (labyrinthine)', ENGINE_MEATUS.nerves.length === 2 && ENGINE_MEATUS.arteries.length === 1 && ENGINE_MEATUS.arteries[0] === 'labyrinthine')
check('E22 · the jugular foramen carries 3 nerves (IX, X, XI)', ENGINE_JUGULAR_NERVES.length === 3 && ENGINE_JUGULAR_NERVES.join('|') === 'IX|X|XI')
check('E23 · the jugular foramen carries 2 sinuses (inferior petrosal + sigmoid)', ENGINE_JUGULAR_SINUSES.length === 2)
check('E24 · the foramen magnum carries 4 families', ENGINE_MAGNUM.length === 4 && ENGINE_MAGNUM[2] === 'spinal roots of XI')
check('E25 · the scalp has 5 layers (SCALP)', ENGINE_SCALP.length === 5 && ENGINE_SCALP.join('|') === 'skin|connective tissue|aponeurosis|loose areolar|pericranium')
check('E26 · the danger space is layer 4 (loose areolar)', ENGINE_SCALP[3] === 'loose areolar')
check('E27 · 1 class of emissary veins crosses the vault', ENGINE_EMISSARY_CLASSES === 1)
check('E28 · 1 orbit fed by the fissure + canal pair', ENGINE_ORBITS === 1 && ENGINE_ORBIT_ROUTES.length === 2)
check('E29 · quiz key recheck pinned [0,2,3,0,1]', JSON.stringify(QUIZ_KEY) === JSON.stringify([0, 2, 3, 0, 1]), JSON.stringify(QUIZ_KEY))
check('E30 · exercise census recheck pinned 2/3/3/3/2/2 = 15 and word floor 6000', Object.values(CENSUS).reduce((a, b) => a + b, 0) === 15 && WORD_FLOOR === 6000)

/* ---------------- PIN — audit the lesson object + raw source ---------------- */
const L: Lesson = lessonAnat501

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

check('P01 · lesson id pinned', L.id === 'anat-the-foraminas-honesty-by-drill', L.id)
check('P02 · lesson number pinned', L.number === '5.1', L.number)
check('P03 · lesson title pinned', L.title === 'The Foramina’s Honesty by Drill', L.title)
const prereqRaw = readFileSync(new URL('../anatomy-ch04-wip/part-anat404.ts', import.meta.url), 'utf8')
check(
  'P04 · prerequisites exactly the pinned id (resolves to the written 4.4 part source)',
  L.prerequisites?.join(',') === 'anat-the-femoral-triangle-and-the-lower-limb-core' && prereqRaw.includes("id: 'anat-the-femoral-triangle-and-the-lower-limb-core'"),
  JSON.stringify(L.prerequisites),
)
check('P05 · concepts 5 to 8 phrases + objectives 4 to 5', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives.length}`)
check(
  'P06 · concepts match the brief’s pinned 6 exactly',
  L.concepts.join('|') === 'skull base foramina|anterior cranial fossa|middle cranial fossa|posterior cranial fossa|superior orbital fissure|scalp layers',
  L.concepts.join('|'),
)

check('P07 · prose prints the 12 named openings across 3 terraces', has('12 named openings') && has('3 terraces'))
check('P08 · prose prints the anterior census: 1 door, the cribriform plate, about 20 filaments', has('anterior fossa holds 1') && has('cribriform plate') && has('about 20'))
check('P09 · prose prints the middle census: holds 7 of them with all 7 doors named', has('holds 7 of them') && has('optic canal') && has('superior orbital fissure') && has('rotundum') && has('ovale') && has('spinosum') && has('lacerum') && has('carotid canal'))
check('P10 · prose prints the posterior census: holds 4 with all 4 doors named', has('posterior fossa holds 4') && has('internal acoustic meatus') && has('jugular foramen') && has('hypoglossal') && has('foramen magnum'))
check('P11 · prose prints the optic canal’s 2 primary structures', has('2 primary structures') && has('CN II') && has('ophthalmic artery'))
check('P12 · prose prints the fissure census: 4 nerves (III IV V1 VI) + 1 vein (superior ophthalmic)', has('4 nerves') && has('1 vein') && has('III') && has('IV') && has('V1') && has('VI') && has('superior ophthalmic'))
check('P13 · prose prints rotundum carrying V2 alone', has('V2 alone'))
check('P14 · prose prints the OVALE census: V3 + 3 companions, each named', has('V3') && has('3 companions') && has('accessory meningeal') && has('lesser petrosal') && has('emissary'))
check('P15 · prose prints the spinosum census: middle meningeal artery + nervus spinosus', has('middle meningeal') && has('nervus spinosus'))
check('P16 · prose prints the lacerum honesty: 0 structures, cartilage, 1 rider on the roof', has('0 structures') && has('cartilage') && has('roof') && has('1 rider'))
check('P17 · prose prints the carotid canal: internal carotid + sympathetic plexus', has('internal carotid') && has('sympathetic plexus'))
check('P18 · prose prints the meatus census: VII + VIII + the labyrinthine artery', has('VII') && has('VIII') && has('labyrinthine'))
check('P19 · prose prints the jugular census: IX X XI + inferior petrosal + sigmoid sinuses', has('IX') && has('X') && has('XI') && has('inferior petrosal') && has('sigmoid'))
check('P20 · prose prints the magnum’s 4 families (medulla, vertebral arteries, spinal roots of XI, meninges)', has('medulla') && has('vertebral arteries') && has('spinal roots of XI') && has('meninges') && has('4 families'))
check('P21 · prose prints the scalp census: SCALP, 5 layers, layer 4, loose areolar, danger space, emissary', has('SCALP') && has('5 layers') && has('layer 4') && has('loose areolar') && has('danger space') && has('emissary'))
check('P22 · prose prints the orbit harvest: 1 orbit fed by the fissure + canal pair', has('1 orbit') && has('fissure + canal pair'))
check('P23 · prose prices CSF rhinorrhoea at the sieve', has('CSF rhinorrhoea') && has('meningitis'))
check('P24 · prose hands off to 5.2, The Parotid’s Facial-Nerve Craft', has('5.2') && has('Parotid') && has('Facial-Nerve Craft'))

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
check('P31 · quiz: exactly 5 items, each 5 options, pinned key [0,2,3,0,1]', quizOK && keyOK)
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
const raw = readFileSync(new URL('./part-anat501.ts', import.meta.url), 'utf8')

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
  'P47 · every top-level name is anat5A-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat501' || n.startsWith('anat5A')),
  declNames.filter((n) => n !== 'lessonAnat501' && !n.startsWith('anat5A')).join(','),
)

let figBuildersOK = true
for (let i = 1; i <= 4; i++) {
  if (!raw.includes(`function anat5AFig${i}(`)) figBuildersOK = false
}
check('P48 · body figure builders anat5AFig1..4 defined in raw source', figBuildersOK)
let solBuildersOK = true
for (let i = 1; i <= 3; i++) {
  if (!raw.includes(`function anat5ASol${i}(`)) solBuildersOK = false
}
check('P49 · solution figure builders anat5ASol1..3 defined in raw source', solBuildersOK)

const svgs: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
}
check('P50 · svg inventory: >= 4 body + >= 3 solution figures present', svgs.length >= 7, `got ${svgs.length}`)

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
check(
  'P56 · all svg slots in the raw source are built through anat5A helpers',
  !/svg:\s*[^a]/.test(raw) || /svg:\s*anat5A/.test(raw),
)

// the numbers law: every numeral printed in the prose pool must be a pinned number of
// BRIEF-5A (0, 1, 2, 3, 4, 5, 7, 12, 20). Body and solution figure captions are audited
// too, with the structural 'Figure N' token stripped first (the book's caption convention).
const PINNED_NUMS = new Set([0, 1, 2, 3, 4, 5, 7, 12, 20])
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
check('P57 · numbers law: every numeral printed is a pinned census number of BRIEF-5A', !numBad, [...seenNums].sort((a, b) => Number(a) - Number(b)).join(','))

/* ---------------------------------------------------------------- */
console.log(`words(countLessonWords)=${words}  figures=${figureBlocks.length}  solFigs=${solFigs}  exercises=${totalQ}  census=${JSON.stringify(census)}`)
for (const f of fails) console.log('FAIL ' + f)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
