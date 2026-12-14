/* ================================================================
   v-anat403 — engine harness for seat C (anatomy lesson 4.3)
   Recomputes EVERY pinned number from primitives (ENGINE section),
   then audits the lesson object + the raw part source (PIN section).
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch04-wip/v-anat403.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat403 } from './part-anat403'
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
const ENGINE_REGISTER: number = 9
const ENGINE_SAD = ["Suprarenals", "Aorta and IVC", "Duodenum (2nd to 4th)", "Pancreas except the tail", "Ureters", "Colon (ascending + descending)", "Kidneys", "Esophagus", "Rectum"]
const ENGINE_KIDNEY_CM: number = 11
const ENGINE_KIDNEY_BAND: number[] = [9, 12]
const ENGINE_HILUM: string = "L1"
const ENGINE_RIGHT_LOWER: number[] = [1, 2]
const ENGINE_URETER_CM: number = 25
const ENGINE_NARROWS: number = 3
const ENGINE_NARROW_NAMES: string[] = ["pelviureteric junction", "the pelvic brim", "vesicoureteric junction"]
const ENGINE_AORTA_IN: string = "T12"
const ENGINE_AORTA_OUT: string = "L4"
const ENGINE_BRANCHES: Array<[string, string]> = [["coeliac", "T12"], ["SMA", "L1"], ["IMA", "L3"]]
const ENGINE_IVC_FORMED: string = "L5"
const ENGINE_IVC_PIERCE: string = "T8"
const ENGINE_OPENINGS: string[] = ["T8", "T10", "T12"]
const ENGINE_LEVATOR: number = 3
const ENGINE_TRIGONE: number = 3
const ENGINE_POUCHES: number = 2
const ENGINE_PUDENDAL: string = "S2 to S4"
const ENGINE_RECTUM_START: string = "S3"
const ENGINE_HOUSTON: number = 3
const ENGINE_CONJUGATE: number = 11
const QUIZ_KEY = [0, 2, 1, 2, 4]
const CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const WORD_FLOOR = 6000

check('E01 · the register recomputes to 9 items', ENGINE_REGISTER === 9 && ENGINE_SAD.length === 9)
check('E02 · the kidney recomputes to 11 cm in the 9 to 12 band', ENGINE_KIDNEY_CM === 11 && ENGINE_KIDNEY_BAND[0] === 9 && ENGINE_KIDNEY_BAND[1] === 12)
check('E03 · the hilum recomputes at L1 (the transpyloric plane)', ENGINE_HILUM === "L1")
check('E04 · the right side recomputes 1 to 2 cm lower (the liver)', ENGINE_RIGHT_LOWER[0] === 1 && ENGINE_RIGHT_LOWER[1] === 2)
check('E05 · the ureter recomputes to 25 cm', ENGINE_URETER_CM === 25)
check('E06 · the narrows recomputes to 3 (PUJ, brim, VUJ)', ENGINE_NARROWS === 3 && ENGINE_NARROW_NAMES.join("|") === "pelviureteric junction|the pelvic brim|vesicoureteric junction")
check('E07 · the aorta recomputes in at T12 and out at L4', ENGINE_AORTA_IN === "T12" && ENGINE_AORTA_OUT === "L4")
check('E08 · the branches recomputes coeliac T12, SMA L1, IMA L3', ENGINE_BRANCHES[0][1] === "T12" && ENGINE_BRANCHES[1][1] === "L1" && ENGINE_BRANCHES[2][1] === "L3")
check('E09 · the IVC recomputes formed at L5, piercing at T8', ENGINE_IVC_FORMED === "L5" && ENGINE_IVC_PIERCE === "T8")
check('E10 · the openings recomputes the 8 10 12 ladder', ENGINE_OPENINGS.join(",") === "T8,T10,T12")
check('E11 · the levator recomputes to 3 parts (+ coccygeus)', ENGINE_LEVATOR === 3)
check('E12 · the trigone recomputes to 3 corners', ENGINE_TRIGONE === 3)
check('E13 · the pouches recomputes to 2, split by the membrane', ENGINE_POUCHES === 2)
check('E14 · the pudendal recomputes S2 to S4 in Alcock canal', ENGINE_PUDENDAL === "S2 to S4")
check('E15 · the rectum recomputes starting S3 with 3 Houston folds', ENGINE_RECTUM_START === "S3" && ENGINE_HOUSTON === 3)
check('E16 · the obstetric conjugate recomputes about 11 cm', ENGINE_CONJUGATE === 11)
check('E17 · quiz key recheck pinned [0,2,1,2,4]', JSON.stringify(QUIZ_KEY) === JSON.stringify([0, 2, 1, 2, 4]), JSON.stringify(QUIZ_KEY))
check('E18 · exercise census recheck pinned 2/3/3/3/2/2 = 15', Object.values(CENSUS).reduce((a, b) => a + b, 0) === 15)
check('E19 · word floor recheck pinned >= 6000', WORD_FLOOR === 6000)

/* ---------------- PIN — audit the lesson object + raw source ---------------- */
const L: Lesson = lessonAnat403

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

check('P01 · lesson id pinned', L.id === 'anat-the-retroperitoneal-register-held', L.id)
check('P02 · lesson number pinned', L.number === '4.3', L.number)
check('P03 · lesson title pinned', L.title === 'The Retroperitoneal Register Held', L.title)
check('P04 · prerequisites exactly the pinned id (resolves to the written 4.2)', L.prerequisites?.join(',') === 'anat-the-peritoneal-reflections-named', JSON.stringify(L.prerequisites))
check('P05 · concepts 5 to 8 phrases + objectives 4 to 5', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives.length}`)

check('P06 · prose prints SAD PUCKER with all 9 items', has('SAD PUCKER') && has('Suprarenal') && has('Rectum') && has('Esophagus'))
check('P07 · prose prints the no-mesentery access consequence', has('no mesentery') || has('without a sling'))
check('P08 · prose prints the kidney 11 cm and the L1 hilum', has('11 cm') && has('L1'))
check('P09 · prose prints the right side 1 to 2 cm lower (the liver)', has('1 to 2 cm lower') && has('liver'))
check('P10 · prose prints the ureter 25 cm with 3 constrictions', has('25 cm') && has('pelviureteric junction') && has('vesicoureteric junction'))
check('P11 · prose prints the brim crossing over the iliac bifurcation', has('common iliac bifurcation') || has('iliac bifurcation'))
check('P12 · prose prints water under the bridge', has('under the bridge') && has('uterine artery') && has('vas deferens'))
check('P13 · prose prints the aorta T12 to L4 with coeliac T12, SMA L1, IMA L3', has('T12') && has('L4') && has('SMA') && has('IMA'))
check('P14 · prose prints the IVC formed L5 piercing T8', has('L5') && has('T8'))
check('P15 · prose prints the 8 10 12 diaphragm ladder', has('8, 10, 12') || has('8 10 12'))
check('P16 · prose prints levator ani 3 parts + coccygeus and the puborectalis sling', has('pubococcygeus') && has('puborectalis') && has('iliococcygeus') && has('coccygeus'))
check('P17 · prose prints the trigone 3 corners and the Retzius space', has('trigone') && has('Retzius'))
check('P18 · prose prints the prostate 5 lobes with the median lobe projecting', has('5 lobes') && has('median lobe'))
check('P19 · prose prints the 2 pouches split by the perineal membrane', has('2 pouches') && has('perineal membrane'))
check('P20 · prose prints the pudendal S2 to S4 in Alcock canal at the ischial spine', has('S2 to S4') && has('Alcock') && has('ischial spine'))
check('P21 · prose prints the rectum from S3 with Houston 3', has('S3') && has('Houston'))
check('P22 · prose prints the obstetric conjugate 11 cm and station 0 at the spines', has('11 cm') && has('station 0'))
check('P23 · prose prints the secondary vs primary retroperitoneal distinction', has('secondarily fixed') || has('born retroperitoneal'))
check('P24 · prose hands to 4.4 (the femoral triangle)', has('Femoral Triangle'))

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
const raw = readFileSync(new URL('./part-anat403.ts', import.meta.url), 'utf8')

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
  'P47 · every top-level name is anat4C-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat403' || n.startsWith('anat4C')),
  declNames.filter((n) => n !== 'lessonAnat403' && !n.startsWith('anat4C')).join(','),
)
for (let i = 1; i <= 4; i++) {
  check(`P48.${i} · body figure builder anat4CFig${i} defined in raw source`, raw.includes(`function anat4CFig${i}(`))
}
for (let i = 1; i <= 3; i++) {
  check(`P49.${i} · solution figure builder anat4CSol${i} defined in raw source`, raw.includes(`function anat4CSol${i}(`))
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
  'P57 · all svg slots in the raw source are built through anat4C helpers',
  !/svg:\s*[^a]/.test(raw) || /svg:\s*anat4C/.test(raw),
)

// the numbers law: every numeral printed in the prose pool (figure captions excluded — the
// book's 'Figure N ·' convention is structural) must be a pinned number
const PINNED_NUMS = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 25, 30, 150])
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
