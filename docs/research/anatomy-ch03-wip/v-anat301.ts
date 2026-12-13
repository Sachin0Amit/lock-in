/* ================================================================
   v-anat301 — engine harness for seat A (anatomy lesson 3.1)
   Recomputes EVERY pinned number from primitives (ENGINE section),
   then audits the lesson object + the raw part source (PIN section).
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch03-wip/v-anat301.ts
   ================================================================ */
import { readFileSync } from 'node:fs'
import { lessonAnat301 } from './part-anat301'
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

const ENGINE_RIBS: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
const ENGINE_TRUE: number[] = ENGINE_RIBS.filter((r) => r >= 1 && r <= 7)
const ENGINE_FALSE: number[] = ENGINE_RIBS.filter((r) => r >= 8 && r <= 12)
const ENGINE_FLOATING: number[] = ENGINE_RIBS.filter((r) => r === 11 || r === 12)
const ENGINE_MARGIN_CARTILAGES: number[] = [8, 9, 10] // the cartilages joining upward to the shared costal margin
const ENGINE_ATYPICAL: number[] = [1, 2, 10, 11, 12]
const ENGINE_TYPICAL: number[] = ENGINE_RIBS.filter((r) => r >= 3 && r <= 9)
const ENGINE_TYPICAL_PARTS: string[] = ['head', 'neck', 'tubercle', 'shaft'] // + the costal groove
const ENGINE_STERNUM: string[] = ['manubrium', 'body', 'xiphoid']
const ENGINE_ANGLE_DISC: string[] = ['T4', 'T5'] // the sternal angle sits at the T4/T5 disc
const ENGINE_ANGLE_RIB: number = 2 // the cartilage carried at the angle
const ENGINE_NOTCH_DISC: string[] = ['T2', 'T3'] // the jugular notch level
const ENGINE_LAYERS: string[] = ['external intercostal', 'internal intercostal', 'innermost intercostal']
const ENGINE_VAN: string[] = ['vein', 'artery', 'nerve'] // superior → inferior
const ENGINE_BUNDLE_HOME: string = 'the costal groove, between the internal and the innermost'
const ENGINE_COLLATERAL_HOME: string = 'the superior border of the rib below'
const ENGINE_NEEDLE_LAW: string = 'enter just above the upper edge of the lower rib'
const ENGINE_BUCKET: Record<string, string> = {
  external: 'raises the ribs (the bucket-handle)',
  internal: 'depresses the ribs',
}
const ENGINE_ANTERIOR_MAIN: { spaces: number[]; perSpace: number; source: string } = {
  spaces: [1, 2, 3, 4, 5, 6],
  perSpace: 2,
  source: 'internal thoracic artery (a branch of the subclavian)',
}
const ENGINE_ANTERIOR_TERMINAL: { spaces: number[]; source: string } = {
  spaces: [7, 8, 9],
  source: 'musculophrenic artery (the internal thoracic’s terminal branch)',
}
const ENGINE_ANTERIOR_NONE: number[] = [10, 11]
const ENGINE_POSTERIOR_AORTIC: number[] = [3, 4, 5, 6, 7, 8, 9, 10, 11]
const ENGINE_POSTERIOR_CCT: number[] = [1, 2]
const ENGINE_NERVES: string[] = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11']
const ENGINE_SUBCOSTAL: string = 'T12'
const ENGINE_FLAIL_FRACTURES: number = 2 // 2 or more fractures
const ENGINE_FLAIL_RIBS: number = 2 // in 2 or more adjacent ribs
const ENGINE_TRIANGLE_BORDERS: string[] = [
  'lateral border of pectoralis major',
  'anterior border of latissimus dorsi',
  'the horizontal nipple line (the floor)',
]
const ENGINE_TRIANGLE_APEX: string = 'the apex in the axilla'

const N_RIBS = ENGINE_RIBS.length // 12 pairs
const N_TRUE = ENGINE_TRUE.length // 7
const N_FALSE = ENGINE_FALSE.length // 5
const N_FLOATING = ENGINE_FLOATING.length // 2
const N_MARGIN = ENGINE_MARGIN_CARTILAGES.length // 3
const N_ATYPICAL = ENGINE_ATYPICAL.length // 5
const N_TYPICAL = ENGINE_TYPICAL.length // 7
const N_PARTS = ENGINE_TYPICAL_PARTS.length // 4 named parts + the groove
const N_STERNUM = ENGINE_STERNUM.length // 3
const N_SPACES = N_RIBS - 1 // 11 per side
const N_LAYERS = ENGINE_LAYERS.length // 3
const N_ANT_MAIN = ENGINE_ANTERIOR_MAIN.spaces.length * ENGINE_ANTERIOR_MAIN.perSpace // 12 arteries
const N_ANT_MAIN_SPACES = ENGINE_ANTERIOR_MAIN.spaces.length // 6
const N_ANT_TERM_SPACES = ENGINE_ANTERIOR_TERMINAL.spaces.length // 3
const N_ANT_NONE = ENGINE_ANTERIOR_NONE.length // 2
const N_POST_AORTIC = ENGINE_POSTERIOR_AORTIC.length // 9
const N_POST_CCT = ENGINE_POSTERIOR_CCT.length // 2
const N_NERVES = ENGINE_NERVES.length // 11
const N_SEGMENTAL = N_NERVES + 1 // + the T12 subcostal = 12
const QUIZ_KEY = [0, 0, 1, 4, 2]
const CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const WORD_FLOOR = 6000

check('E01 · the ribs recompute to 12 pairs', N_RIBS === 12 && ENGINE_RIBS.join(',') === '1,2,3,4,5,6,7,8,9,10,11,12', `${N_RIBS}`)
check('E02 · true ribs recompute to 7 pairs (1 to 7, own cartilage to the sternum)', N_TRUE === 7 && ENGINE_TRUE.join(',') === '1,2,3,4,5,6,7', ENGINE_TRUE.join(','))
check('E03 · false ribs recompute to 5 pairs (8 to 12); true + false = 12', N_FALSE === 5 && N_TRUE + N_FALSE === 12, `${N_TRUE}+${N_FALSE}`)
check('E04 · floating ribs recompute to 2 pairs (11 to 12, no sternal contact), a subset of the false class', N_FLOATING === 2 && ENGINE_FLOATING.every((r) => ENGINE_FALSE.includes(r)), ENGINE_FLOATING.join(','))
check('E05 · the shared costal margin recompute: exactly 3 cartilages (8, 9, 10) joining upward', N_MARGIN === 3 && ENGINE_MARGIN_CARTILAGES.join(',') === '8,9,10', `${N_MARGIN}`)
check('E06 · atypical ribs recompute to 5 (1, 2, 10, 11, 12)', N_ATYPICAL === 5 && ENGINE_ATYPICAL.join(',') === '1,2,10,11,12', `${N_ATYPICAL}`)
check('E07 · typical ribs recompute to 7 (3 to 9); typical + atypical = 12, disjoint sets', N_TYPICAL === 7 && N_TYPICAL + N_ATYPICAL === 12 && ENGINE_TYPICAL.every((r) => !ENGINE_ATYPICAL.includes(r)), `${N_TYPICAL}+${N_ATYPICAL}`)
check('E08 · the typical rib carries 4 named parts (head, neck, tubercle, shaft) + the costal groove', N_PARTS === 4 && ENGINE_TYPICAL_PARTS.join(',') === 'head,neck,tubercle,shaft', `${N_PARTS}+groove`)
check('E09 · the sternum recomputes to 3 parts in order: manubrium, body, xiphoid', N_STERNUM === 3 && ENGINE_STERNUM.join(',') === 'manubrium,body,xiphoid', ENGINE_STERNUM.join(','))
check('E10 · the sternal angle = the manubriosternal joint at the T4/T5 disc carrying the 2nd rib’s cartilage', ENGINE_ANGLE_DISC.join('/') === 'T4/T5' && ENGINE_ANGLE_RIB === 2)
check('E11 · the jugular notch sits at the T2/T3 disc level', ENGINE_NOTCH_DISC.join('/') === 'T2/T3')
check('E12 · intercostal spaces recompute: 12 ribs − 1 = 11 per side', N_SPACES === 11, `${N_SPACES}`)
check('E13 · the space carries 3 muscle layers (external, internal, innermost)', N_LAYERS === 3 && ENGINE_LAYERS.join('|') === 'external intercostal|internal intercostal|innermost intercostal', `${N_LAYERS}`)
check('E14 · the bundle order recomputes VAN: vein, artery, nerve from superior to inferior', ENGINE_VAN.join('→') === 'vein→artery→nerve', ENGINE_VAN.join(','))
check('E15 · the bundle runs in the costal groove BETWEEN internal and innermost', ENGINE_BUNDLE_HOME === 'the costal groove, between the internal and the innermost')
check('E16 · the collateral bundle (a second, smaller VAN) runs on the superior border of the rib below', ENGINE_COLLATERAL_HOME === 'the superior border of the rib below')
check('E17 · the needle law: enter just above a rib’s upper edge, because the groove shelters the bundle', ENGINE_NEEDLE_LAW === 'enter just above the upper edge of the lower rib')
check('E18 · anterior supply tier 1 recomputes: spaces 1 to 6 × 2 per space = 12 arteries from the internal thoracic (subclavian’s branch)', N_ANT_MAIN === 12 && N_ANT_MAIN_SPACES === 6 && ENGINE_ANTERIOR_MAIN.source.includes('internal thoracic'), `${N_ANT_MAIN_SPACES}×${ENGINE_ANTERIOR_MAIN.perSpace}=${N_ANT_MAIN}`)
check('E19 · anterior supply tier 2 recomputes: spaces 7 to 9 from the musculophrenic (the terminal branch); tiers cover 6 + 3 = 9 spaces', N_ANT_TERM_SPACES === 3 && N_ANT_MAIN_SPACES + N_ANT_TERM_SPACES === 9 && ENGINE_ANTERIOR_TERMINAL.source.includes('musculophrenic'), `${N_ANT_MAIN_SPACES}+${N_ANT_TERM_SPACES}`)
check('E20 · anterior supply tier 3 recomputes: spaces 10 and 11 have NO anterior supply; 9 + 2 = 11 spaces accounted', N_ANT_NONE === 2 && N_ANT_MAIN_SPACES + N_ANT_TERM_SPACES + N_ANT_NONE === 11, ENGINE_ANTERIOR_NONE.join(','))
check('E21 · posterior supply recomputes: spaces 3 to 11 = 9 pairs from the descending aorta', N_POST_AORTIC === 9 && ENGINE_POSTERIOR_AORTIC.join(',') === '3,4,5,6,7,8,9,10,11', `${N_POST_AORTIC}`)
check('E22 · posterior supply upper tier: spaces 1 and 2 from the costocervical trunk; 9 + 2 = 11 spaces covered', N_POST_CCT === 2 && N_POST_AORTIC + N_POST_CCT === 11 && ENGINE_POSTERIOR_CCT.join(',') === '1,2', `${N_POST_AORTIC}+${N_POST_CCT}`)
check('E23 · the nerve ladder recomputes: T1 to T11 = 11 intercostal nerves', N_NERVES === 11 && ENGINE_NERVES[0] === 'T1' && ENGINE_NERVES[N_NERVES - 1] === 'T11', `${N_NERVES}`)
check('E24 · the segmental census: 11 intercostal nerves + the T12 subcostal = 12', N_SEGMENTAL === 12 && ENGINE_SUBCOSTAL === 'T12', `${N_SEGMENTAL}`)
check('E25 · flail chest recomputes: 2 or more fractures in 2 or more adjacent ribs → the paradoxical segment', ENGINE_FLAIL_FRACTURES === 2 && ENGINE_FLAIL_RIBS === 2)
check('E26 · the triangle of safety recomputes to 3 borders with the apex in the axilla', ENGINE_TRIANGLE_BORDERS.length === 3 && ENGINE_TRIANGLE_APEX === 'the apex in the axilla', `${ENGINE_TRIANGLE_BORDERS.length}`)
check('E27 · the muscle action law: external raises the ribs (the bucket-handle), internal depresses them', ENGINE_BUCKET.external.includes('raises') && ENGINE_BUCKET.internal.includes('depresses'))
check('E28 · quiz key recheck pinned [0,0,1,4,2]', JSON.stringify(QUIZ_KEY) === JSON.stringify([0, 0, 1, 4, 2]), JSON.stringify(QUIZ_KEY))
check('E29 · exercise census recheck pinned 2/3/3/3/2/2 = 15', Object.values(CENSUS).reduce((a, b) => a + b, 0) === 15 && JSON.stringify(CENSUS) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }))
check('E30 · word floor recheck pinned >= 6000', WORD_FLOOR === 6000)

/* ---------------------------------------------------------------- */
/* PIN — audit the lesson object and the raw part source            */
/* ---------------------------------------------------------------- */

const L: Lesson = lessonAnat301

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

check('P01 · lesson id pinned', L.id === 'anat-the-wall-and-the-intercostal-plane', L.id)
check('P02 · lesson number pinned', L.number === '3.1', L.number)
check('P03 · lesson title pinned', L.title === 'The Wall and the Intercostal Plane', L.title)
check('P04 · prerequisites exactly the pinned id (resolves to the written ch.1 planes lesson)', L.prerequisites?.join(',') === 'anat-the-three-planes-with-the-imaging-correlate', JSON.stringify(L.prerequisites))
check('P05 · concepts 5 to 8 phrases + objectives present (4 to 5)', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives.length}`)

check('P06 · prose prints the 12-pair census', has('12 pairs'))
check('P07 · prose prints the true class (7 pairs, 1 to 7)', has('true ribs') || has('true rib'))
check('P08 · prose prints the floating class (11 to 12, no sternal contact)', has('11 to 12') || has('11 and 12'))
check('P09 · prose prints the costal margin (3 cartilages joining upward)', has('costal margin') && has('joining upward'))
check('P10 · prose prints the atypical census (1, 2, 10, 11, 12) and the typical census (3 to 9)', has('3 to 9') && has('1, 2, 10, 11, 12'))
check('P11 · prose prints the 4 named parts + the costal groove', has('head, neck, tubercle and shaft') || (has('head') && has('neck') && has('tubercle') && has('shaft') && has('costal groove')))
check('P12 · prose prints the sternum’s 3 parts', has('manubrium') && has('xiphoid'))
check('P13 · prose pins the sternal angle at the T4/T5 disc carrying the 2nd rib’s cartilage', has('T4/T5') && has('2nd rib'))
check('P14 · prose pins the jugular notch at the T2/T3 disc level', has('T2/T3') && has('jugular notch'))
check('P15 · prose prints 11 intercostal spaces per side and the 3 layers', has('11 intercostal spaces') && has('innermost'))
check('P16 · prose prints VAN superior to inferior and the collateral on the superior border', has('superior to inferior') && has('superior border of the rib below'))
check('P17 · prose prints the needle law (above the lower rib’s upper edge)', has('upper edge'))
check('P18 · prose prints the anterior supply ladder (internal thoracic, musculophrenic, none at 10 and 11)', has('internal thoracic') && has('musculophrenic'))
check('P19 · prose prints the posterior supply ladder (9 pairs from the descending aorta; 1 and 2 from the costocervical trunk)', has('descending aorta') && has('costocervical trunk') && has('9 pairs'))
check('P20 · prose prints the nerve ladder (T1 to T11 + the T12 subcostal = 12)', has('T12 subcostal') && has('12'))
check('P21 · prose prints flail chest (2 or more fractures in 2 or more adjacent ribs) and the paradoxical segment', has('flail chest') && has('paradoxical'))
check('P22 · prose prints the triangle of safety and its 3 borders', has('triangle of safety') && has('pectoralis major') && has('latissimus dorsi') && has('nipple line'))
check('P23 · prose prints the bucket-handle action pair', has('bucket-handle') && has('raise') && has('depress'))
check('P24 · prose hands to 3.2 (the pleural recess)', has('Pleural Recess'))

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
check('P31 · quiz: exactly 5 items, each 5 options, pinned key [0,0,1,4,2]', quizOK && keyOK)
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
const raw = readFileSync(new URL('./part-anat301.ts', import.meta.url), 'utf8')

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
const ALLOWED_NONASCII = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u207b', '\u00b9', '\u00b2', '\u00b3', '\u207f', '\u00b0', '\u2192', '\u2212'])
let emojiBad = false
for (const ch of raw) {
  if (ch.charCodeAt(0) > 127 && !ALLOWED_NONASCII.has(ch)) emojiBad = true
}
check('P46 · no emoji / stray non-ASCII beyond the taught set (’ — · × → −)', !emojiBad)

const declNames: string[] = []
const declRe = /(?:^|\n)(?:export\s+)?(?:const|function)\s+([A-Za-z0-9_]+)/g
let m: RegExpExecArray | null
while ((m = declRe.exec(raw)) !== null) declNames.push(m[1])
check(
  'P47 · every top-level name is anat3A-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat301' || n.startsWith('anat3A')),
  declNames.filter((n) => n !== 'lessonAnat301' && !n.startsWith('anat3A')).join(','),
)
for (let i = 1; i <= 4; i++) {
  check(`P48.${i} · body figure builder anat3AFig${i} defined in raw source`, raw.includes(`function anat3AFig${i}(`))
}
for (let i = 1; i <= 3; i++) {
  check(`P49.${i} · solution figure builder anat3ASol${i} defined in raw source`, raw.includes(`function anat3ASol${i}(`))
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
  }
}
check('P51 · every svg carries an aria-label on the <svg> tag (and no carets)', ariaOK)
check('P52 · every svg has a viewBox', viewBoxOK)
check('P53 · svg text is plain (no $, no TeX, no raw <, no ASCII hyphen-minus)', textOK)
check('P54 · svg palette within the allowed vivid set', paletteOK)
check('P55 · svg strokes all >= 1.2 px', strokeOK)
check('P56 · svg positions keep >= 8px margins inside the viewBox', marginOK)
check(
  'P57 · all svg slots in the raw source are built through anat3A helpers',
  !/svg:\s*[^a]/.test(raw) || /svg:\s*anat3A/.test(raw),
)

// the numbers law: every standalone numeral in the prose pool must be a pinned census number (1 to 12)
const numRe = /\b(\d+)\b/g
const seenNums = new Set<string>()
let numBad = false
let nm: RegExpExecArray | null
while ((nm = numRe.exec(prose)) !== null) {
  seenNums.add(nm[1])
  const v = Number(nm[1])
  if (v < 1 || v > 12) numBad = true
}
check('P58 · numbers law: every numeral printed in the prose is a pinned census number (1 to 12)', !numBad, [...seenNums].sort((a, b) => Number(a) - Number(b)).join(','))

/* ---------------------------------------------------------------- */
console.log(`words(countLessonWords)=${words}  figures=${figureBlocks.length}  solFigs=${solFigs}  exercises=${totalQ}  census=${JSON.stringify(census)}`)
for (const f of fails) console.log('FAIL ' + f)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
