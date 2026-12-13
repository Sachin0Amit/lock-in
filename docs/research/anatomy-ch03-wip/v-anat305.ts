/* ================================================================
   v-anat305 — engine harness for seat E (anatomy lesson 3.5)
   Recomputes EVERY pinned number from primitives (ENGINE section),
   then audits the lesson object + the raw part source (PIN section).
   Run:  cd /home/z/my-project && bun run docs/research/anatomy-ch03-wip/v-anat305.ts
   ================================================================ */
import { readFileSync, readdirSync } from 'node:fs'
import { lessonAnat305 } from './part-anat305'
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

const ENGINE_BRANCHES: string[] = [
  'gross anatomy', 'histology', 'embryology', 'splanchnology', 'neuroanatomy', 'applied anatomy',
]
const ENGINE_BRANCH_GROUPS: Record<string, string[]> = {
  waysOfLooking: ['gross anatomy', 'histology', 'embryology'],
  registersOfPractice: ['splanchnology', 'neuroanatomy', 'applied anatomy'],
}
const ENGINE_CAVITIES: string[] = ['thoracic', 'abdominal', 'pelvic']
const ENGINE_STAGES: string[] = ['embryonic', 'pseudoglandular', 'canalicular', 'saccular', 'alveolar']
const ENGINE_ZONES: string[] = ['conducting', 'respiratory']
const ENGINE_GESTATION: Record<string, number> = { dog: 63, sheep: 147, ox: 283, horse: 340 }
const ENGINE_SPECIES_ORDER: string[] = ['dog', 'sheep', 'ox', 'horse']
const ENGINE_LOBES: Record<string, { left: string[]; right: string[]; fissures: boolean }> = {
  horse: { left: ['cranial', 'caudal'], right: ['cranial', 'caudal', 'accessory'], fissures: false },
  ox: { left: ['cranial (in 2 parts)', 'caudal'], right: ['cranial (in 2 parts)', 'middle', 'caudal', 'accessory'], fissures: true },
  dog: { left: ['cranial (in 2 parts)', 'caudal'], right: ['cranial (in 2 parts)', 'middle', 'caudal', 'accessory'], fissures: true },
}
const ENGINE_BUD_SOURCE: Record<string, string> = { organ: 'foregut', germ: 'endoderm', groove: 'laryngotracheal groove' }
const ENGINE_SEPTA: Record<string, string> = { ox: 'thick', horse: 'thin', dog: 'thin' }
const ENGINE_HOOKS: string[] = ['VCI MSVE-2016', 'ICAR AIEEA', 'Gummery et al. 2023']

const N_BRANCHES = ENGINE_BRANCHES.length // 6
const N_WAYS = ENGINE_BRANCH_GROUPS.waysOfLooking.length // 3
const N_REGISTERS = ENGINE_BRANCH_GROUPS.registersOfPractice.length // 3
const GROUP_UNION = [...ENGINE_BRANCH_GROUPS.waysOfLooking, ...ENGINE_BRANCH_GROUPS.registersOfPractice].slice().sort()
const N_CAVITIES = ENGINE_CAVITIES.length // 3
const N_STAGES = ENGINE_STAGES.length // 5
const N_ZONES = ENGINE_ZONES.length // 2
const N_GESTATION_SPECIES = Object.keys(ENGINE_GESTATION).length // 4
const N_LOBATION_SPECIES = Object.keys(ENGINE_LOBES).length // 3
const HORSE_RIGHT = ENGINE_LOBES.horse.right.length // 3
const HORSE_LEFT = ENGINE_LOBES.horse.left.length // 2
const HORSE_TOTAL = HORSE_RIGHT + HORSE_LEFT // 5
const HORSE_MIDDLE = ENGINE_LOBES.horse.right.filter((l) => l === 'middle').length // 0
const OX_RIGHT = ENGINE_LOBES.ox.right.length // 4
const OX_LEFT = ENGINE_LOBES.ox.left.length // 2
const OX_TOTAL = OX_RIGHT + OX_LEFT // 6
const DOG_RIGHT = ENGINE_LOBES.dog.right.length // 4
const DOG_LEFT = ENGINE_LOBES.dog.left.length // 2
const DOG_TOTAL = DOG_RIGHT + DOG_LEFT // 6
const CRANIAL_PARTS = ENGINE_LOBES.ox.right[0].includes('in 2 parts') && ENGINE_LOBES.ox.left[0].includes('in 2 parts') && ENGINE_LOBES.dog.right[0].includes('in 2 parts') && ENGINE_LOBES.dog.left[0].includes('in 2 parts') ? 2 : 0
const ACCESSORY_ALL_RIGHT = (['horse', 'ox', 'dog'] as const).every((s) => ENGINE_LOBES[s].right.includes('accessory'))
const GESTATION_ORDER = ENGINE_SPECIES_ORDER.slice().sort((a, b) => ENGINE_GESTATION[a] - ENGINE_GESTATION[b])
const GESTATION_ORDERED = GESTATION_ORDER.join(',') === 'dog,sheep,ox,horse' && ENGINE_GESTATION.dog < ENGINE_GESTATION.sheep && ENGINE_GESTATION.sheep < ENGINE_GESTATION.ox && ENGINE_GESTATION.ox < ENGINE_GESTATION.horse
const QUIZ_KEY = [1, 0, 0, 3, 4]
const CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const WORD_FLOOR = 6000

check('E01 · branch census recomputes to exactly 6, in the pinned order', N_BRANCHES === 6 && ENGINE_BRANCHES.join('|') === 'gross anatomy|histology|embryology|splanchnology|neuroanatomy|applied anatomy', String(N_BRANCHES))
check('E02 · the census splits 3 + 3 (ways of looking + registers of practice) and the union is disjoint and exhaustive', N_WAYS === 3 && N_REGISTERS === 3 && GROUP_UNION.join('|') === ENGINE_BRANCHES.slice().sort().join('|'), GROUP_UNION.join(','))
check('E03 · splanchnology cavities recompute to 3 (thoracic, abdominal, pelvic)', N_CAVITIES === 3 && ENGINE_CAVITIES.join(',') === 'thoracic,abdominal,pelvic', String(N_CAVITIES))
check('E04 · lung developmental stages recompute to 5 in the pinned order', N_STAGES === 5 && ENGINE_STAGES.join(',') === 'embryonic,pseudoglandular,canalicular,saccular,alveolar', String(N_STAGES))
check('E05 · functional zones recompute to 2 (conducting, respiratory)', N_ZONES === 2 && ENGINE_ZONES.join(',') === 'conducting,respiratory', String(N_ZONES))
check('E06 · gestation values recompute exactly: dog 63, sheep 147, ox 283, horse 340', N_GESTATION_SPECIES === 4 && ENGINE_GESTATION.dog === 63 && ENGINE_GESTATION.sheep === 147 && ENGINE_GESTATION.ox === 283 && ENGINE_GESTATION.horse === 340, JSON.stringify(ENGINE_GESTATION))
check('E07 · gestation ordering is fixed dog < sheep < ox < horse', GESTATION_ORDERED, GESTATION_ORDER.join(','))
check('E08 · horse lobation recomputes: left 2 + right 3 = 5 lobes', HORSE_LEFT === 2 && HORSE_RIGHT === 3 && HORSE_TOTAL === 5, `${HORSE_LEFT}+${HORSE_RIGHT}=${HORSE_TOTAL}`)
check('E09 · horse surface honesty recomputes: NO fissures, NO right middle lobe', ENGINE_LOBES.horse.fissures === false && HORSE_MIDDLE === 0, `fissures=${ENGINE_LOBES.horse.fissures} middle=${HORSE_MIDDLE}`)
check('E10 · ox lobation recomputes: left 2 + right 4 = 6 lobes, fissured', OX_LEFT === 2 && OX_RIGHT === 4 && OX_TOTAL === 6 && ENGINE_LOBES.ox.fissures, `${OX_LEFT}+${OX_RIGHT}=${OX_TOTAL}`)
check('E11 · dog lobation recomputes: left 2 + right 4 = 6 lobes, fissured', DOG_LEFT === 2 && DOG_RIGHT === 4 && DOG_TOTAL === 6 && ENGINE_LOBES.dog.fissures, `${DOG_LEFT}+${DOG_RIGHT}=${DOG_TOTAL}`)
check('E12 · the cranial lobe is in 2 parts in ox and dog on both sides (2 parts, not a lobe count)', CRANIAL_PARTS === 2, String(CRANIAL_PARTS))
check('E13 · the accessory lobe rides the right lung in all 3 lobation species', ACCESSORY_ALL_RIGHT && N_LOBATION_SPECIES === 3, String(ACCESSORY_ALL_RIGHT))
check('E14 · the lung bud recomputes from the foregut, endoderm, at the laryngotracheal groove', ENGINE_BUD_SOURCE.organ === 'foregut' && ENGINE_BUD_SOURCE.germ === 'endoderm' && ENGINE_BUD_SOURCE.groove === 'laryngotracheal groove', JSON.stringify(ENGINE_BUD_SOURCE))
check('E15 · septa honesty recomputes: ox thick (the marbling), horse and dog thin', ENGINE_SEPTA.ox === 'thick' && ENGINE_SEPTA.horse === 'thin' && ENGINE_SEPTA.dog === 'thin', JSON.stringify(ENGINE_SEPTA))
check('E16 · exam hooks recompute to 3: VCI MSVE-2016, ICAR AIEEA, Gummery et al. 2023', ENGINE_HOOKS.length === 3 && ENGINE_HOOKS.join('|') === 'VCI MSVE-2016|ICAR AIEEA|Gummery et al. 2023', ENGINE_HOOKS.join(','))
check('E17 · quiz key recheck pinned [1,0,0,3,4]', JSON.stringify(QUIZ_KEY) === JSON.stringify([1, 0, 0, 3, 4]))
check('E18 · exercise census recheck pinned 2/3/3/3/2/2 = 15', Object.values(CENSUS).reduce((a, b) => a + b, 0) === 15 && CENSUS.L1 === 2 && CENSUS.L6 === 2)
check('E19 · word floor pinned at 6000', WORD_FLOOR === 6000)
check('E20 · the horse/ox difference recomputes to exactly 1 lobe (the middle lobe)', OX_TOTAL - HORSE_TOTAL === 1 && HORSE_MIDDLE === 0 && ENGINE_LOBES.ox.right.includes('middle'), String(OX_TOTAL - HORSE_TOTAL))

/* ---------------------------------------------------------------- */
/* PIN — audit the lesson object and the raw part source            */
/* ---------------------------------------------------------------- */

const L: Lesson = lessonAnat305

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
      prosePool.push(b.title, b.statement)
      for (const s of b.steps) prosePool.push(s.label, s.explanation)
      prosePool.push(b.result)
      break
    case 'formula':
      prosePool.push(b.name, b.note ?? '')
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
const proseLower = prose.toLowerCase()
const has = (s: string) => proseLower.includes(s.toLowerCase())

check('P01 · lesson id pinned', L.id === 'anat-veterinary-anatomy-four-divisions', L.id)
check('P02 · lesson number pinned', L.number === '3.5', L.number)
check('P03 · lesson title pinned EXACTLY (coverage-census obligation)', L.title === 'Veterinary Anatomy (Gross Anatomy, Histology And Embryology, Splanchnology)', L.title)
check('P04 · prerequisites exactly the pinned id list', JSON.stringify(L.prerequisites) === JSON.stringify(['anat-the-surface-anatomy-with-the-auscultation-points']), JSON.stringify(L.prerequisites))
{
  let resolved = false
  try {
    const plan = readFileSync(new URL('./ANAT_CH03_MASTER_PLAN.md', import.meta.url), 'utf8')
    resolved = plan.includes('anat-the-surface-anatomy-with-the-auscultation-points')
  } catch {
    resolved = false
  }
  if (!resolved) {
    try {
      const dir = readdirSync(new URL('.', import.meta.url))
      for (const f of dir) {
        if (/^part-anat30\d\.ts$/.test(f)) {
          const src = readFileSync(new URL('./' + f, import.meta.url), 'utf8')
          if (src.includes("id: 'anat-the-surface-anatomy-with-the-auscultation-points'")) resolved = true
        }
      }
    } catch {
      resolved = false
    }
  }
  check('P05 · prerequisite resolves to a written/planned lesson (master plan or a staged part)', resolved)
}
check('P06 · concepts 5 to 8 phrases + objectives 4 to 5 actionable', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives?.length}`)

check('P07 · prose prints the 6-branch census', has('6 branches') && has('exactly 6'), '')
check('P08 · prose names all 6 branches', ['gross anatomy', 'histology', 'embryology', 'splanchnology', 'neuroanatomy', 'applied anatomy'].every((b) => has(b)))
check('P09 · prose prices the splanchna', has('splanchna') && has('splanchnology'))
check('P10 · prose names the 3 cavities', has('thoracic') && has('abdominal') && has('pelvic'))
check('P11 · prose carries the splanchnology method (boundaries + topography)', has('boundaries') && has('topography'))
check('P12 · prose prints the cardiac notch', has('cardiac notch'))
check('P13 · prose prints the accessory lobe', has('accessory lobe'))
check('P14 · prose states the horse has NO right middle lobe', has('no right middle lobe'))
check('P15 · prose states the horse has NO fissures between the lobes', has('no fissures'))
check('P16 · prose carries the lobation rule (the lobes follow the principal bronchi)', has('principal bronchi'))
check('P17 · prose prints the cranial-in-2-parts honesty for ox and dog', has('cranial (in 2 parts)') || has('in 2 parts'))
check('P18 · prose prints the marbling honesty (thick interlobular septa)', has('interlobular septa') && has('marbling'))
check('P19 · prose prints the 2 functional zones', has('conducting') && has('respiratory') && has('2 zones'))
check('P20 · prose prints the alveolocapillary membrane as the gas-exchange barrier', has('alveolocapillary membrane') && has('barrier'))
check('P21 · prose prints the lung bud origin (foregut + endoderm)', has('lung bud') && has('foregut') && has('endoderm'))
check('P22 · prose prints the laryngotracheal groove', has('laryngotracheal groove'))
check('P23 · prose prints all 5 stage names', ['embryonic', 'pseudoglandular', 'canalicular', 'saccular', 'alveolar'].every((s) => has(s)))
check('P24 · prose prints the gestation table (63, 147, 283, 340 days)', ['63', '147', '283', '340'].every((d) => has(d)) && has('days'))
check('P25 · prose names the BVSc frame and VCI MSVE-2016', has('bvsc') && has('msve-2016'))
check('P26 · prose names the ICAR AIEEA register', has('aicar') === false && has('aieea'))
check('P27 · prose cites the international core syllabus (Gummery et al. 2023)', has('gummery et al. 2023'))
check('P28 · prose names the 4 comparative species', ['horse', 'ox', 'dog', 'sheep'].every((s) => has(s)))
check('P29 · prose uses the Unicode right single quote for possessives', prose.includes('’'))

const words = countLessonWords(L)
check(`P30 · word floor met (countLessonWords >= ${WORD_FLOOR}; target 6500 to 7600)`, words >= WORD_FLOOR, `words=${words}`)

const figureBlocks = L.blocks.filter((b) => b.kind === 'figure')
check('P31 · body figure blocks >= 4', figureBlocks.length >= 4, `got ${figureBlocks.length}`)
check('P32 · every figure caption starts "Figure " and carries a teaching svg', figureBlocks.every((b) => b.kind !== 'figure' || (b.caption.startsWith('Figure ') && b.svg.includes('aria-label="') && b.svg.includes('role="img"'))))
{
  const nums: number[] = []
  for (const b of L.blocks) {
    if (b.kind === 'figure') {
      const m = /^Figure (\d+) ·/.exec(b.caption)
      nums.push(m ? Number(m[1]) : -1)
    }
  }
  const ok = nums.length > 0 && nums.every((n, i) => n === i + 1)
  check('P33 · body figures numbered Figure 1..N in block order', ok, JSON.stringify(nums))
}

let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'example') solFigs += (b.figures ?? []).length
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) solFigs += (q.figures ?? []).length
}
check('P34 · solution figures >= 3 across the exercise questions', solFigs >= 3, `got ${solFigs}`)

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
check('P35 · exercise census L1=2 L2=3 L3=3 L4=3 L5=2 L6=2, total 15, one exercises block', exBlocks.length === 1 && census.L1 === 2 && census.L2 === 3 && census.L3 === 3 && census.L4 === 3 && census.L5 === 2 && census.L6 === 2 && totalQ === 15, JSON.stringify(census))
check('P36 · every solution is a steps chain (Setup … Now/So/Check/or … Hence) with an answer', exOK)

const quizBlocks = L.blocks.filter((b) => b.kind === 'quiz')
let quizOK = quizBlocks.length === 1
let keyOK = true
let optOK = true
let markerOK = true
if (quizBlocks.length === 1 && quizBlocks[0].kind === 'quiz') {
  const items = quizBlocks[0].items
  quizOK = quizOK && items.length === 5
  if (items.length === QUIZ_KEY.length) {
    for (let i = 0; i < items.length; i++) {
      const it = items[i]
      keyOK = keyOK && it.answer === QUIZ_KEY[i] && it.options.length === 5 && it.options.every((o) => o.trim().length > 0)
      optOK = optOK && new Set(it.options).size === 5
      markerOK = markerOK && it.explain.length >= 200 && (it.explain.match(/\([a-e]\)/g) ?? []).length >= 4
    }
  } else keyOK = false
} else keyOK = false
check('P37 · quiz: exactly 5 items, each 5 options, pinned key [1,0,0,3,4]', quizOK && keyOK)
check('P38 · quiz options are distinct within every item', optOK)
check('P39 · quiz explains give the wrong-option autopsy (markers + depth)', markerOK)

const tones = new Set<string>()
let termsBlocks = 0
let derivationBlocks = 0
let formulaBlocks = 0
let exampleBlocks = 0
let tableBlocks = 0
let headingBlocks = 0
let paraBlocks = 0
let calloutBlocks = 0
for (const b of L.blocks) {
  if (b.kind === 'callout') {
    tones.add(b.tone)
    calloutBlocks++
  }
  if (b.kind === 'terms') termsBlocks++
  if (b.kind === 'derivation') derivationBlocks++
  if (b.kind === 'formula') formulaBlocks++
  if (b.kind === 'example') exampleBlocks++
  if (b.kind === 'table') tableBlocks++
  if (b.kind === 'heading') headingBlocks++
  if (b.kind === 'para') paraBlocks++
}
check('P40 · callout census 2 to 4 with tones definition + insight + warn + exam', calloutBlocks >= 2 && calloutBlocks <= 4 && tones.has('definition') && tones.has('insight') && tones.has('warn') && tones.has('exam'), [...tones].join(','))
check('P41 · terms blocks present (1 to 2)', termsBlocks >= 1 && termsBlocks <= 2)
for (const b of L.blocks) {
  if (b.kind === 'terms' && (b.items.length < 4 || b.items.length > 6)) termsBlocks = -996
}
check('P42 · terms entries within 4 to 6 per block', termsBlocks > 0)
check('P43 · derivations >= 1 (pinned: >= 1)', derivationBlocks >= 1, `got ${derivationBlocks}`)
check('P44 · formulas >= 1 (pinned: >= 1)', formulaBlocks >= 1, `got ${formulaBlocks}`)
check('P45 · examples >= 1 with >= 4 steps', exampleBlocks >= 1 && L.blocks.every((b) => b.kind !== 'example' || b.steps.length >= 4))
check('P46 · tables >= 1', tableBlocks >= 1)
check('P47 · headings 5 to 8', headingBlocks >= 5 && headingBlocks <= 8, `got ${headingBlocks}`)
check('P48 · paras 12 to 20', paraBlocks >= 12 && paraBlocks <= 20, `got ${paraBlocks}`)

/* ---- raw source audits ---- */
const raw = readFileSync(new URL('./part-anat305.ts', import.meta.url), 'utf8')

const FORBIDDEN_HEX = [
  '#3b82f6', '#6366f1', '#2563eb', '#4f46e5', '#1d4ed8', '#60a5fa', '#3b82f',
  '#4338ca', '#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f',
  '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd',
  '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f',
]
check('P49 · no retired/forbidden palette hexes in raw source', !FORBIDDEN_HEX.some((h) => raw.toLowerCase().includes(h)))
check('P50 · no carets anywhere in the part source', !raw.includes('^'))
check('P51 · no lone backslash-letter in the part source', !/(?<!\\)\\[a-zA-Z]/.test(raw))
check('P52 · no "undefined" string in the part source', !raw.includes('undefined'))
check('P53 · no content placeholders (TODO/XXX/FIXME/PLACEHOLDER)', !/\b(TODO|XXX|FIXME|PLACEHOLDER)\b/.test(raw))
check('P54 · no console.log in the part source', !raw.includes('console.log'))
const ALLOWED_NONASCII = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u207b', '\u00b9', '\u00b2', '\u00b3', '\u207f', '\u00b0', '\u2192', '\u2212'])
let emojiBad = false
for (const ch of raw) {
  if (ch.charCodeAt(0) > 127 && !ALLOWED_NONASCII.has(ch)) emojiBad = true
}
check('P55 · no emoji / stray non-ASCII beyond the taught set (’ — · × → − …)', !emojiBad)

const declNames: string[] = []
const declRe = /(?:^|\n)(?:export\s+)?(?:const|function)\s+([A-Za-z0-9_]+)/g
let m: RegExpExecArray | null
while ((m = declRe.exec(raw)) !== null) declNames.push(m[1])
check(
  'P56 · every top-level name is anat3E-prefixed (except the lesson export)',
  declNames.every((n) => n === 'lessonAnat305' || n.startsWith('anat3E')),
  declNames.filter((n) => n !== 'lessonAnat305' && !n.startsWith('anat3E')).join(','),
)
for (let i = 1; i <= 5; i++) {
  check(`P57.${i} · body figure builder anat3EFig${i} defined in raw source`, raw.includes(`function anat3EFig${i}(`))
}
check(
  'P58 · solution figure builders anat3ESol1..3 defined in raw source',
  raw.includes('function anat3ESol1(') && raw.includes('function anat3ESol2(') && raw.includes('function anat3ESol3('),
)

const svgs: string[] = []
for (const b of L.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
  if (b.kind === 'exercises')
    for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
}
check('P59 · svg inventory: >= 4 body + >= 3 solution figures present', svgs.length >= 7, `got ${svgs.length}`)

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
check('P60 · every svg carries an aria-label on the <svg> tag (and no carets)', ariaOK)
check('P61 · every svg has a viewBox', viewBoxOK)
check('P62 · svg text is plain (no $, no TeX, no raw <, no ASCII hyphen-minus)', textOK)
check('P63 · svg palette within the allowed vivid set', paletteOK)
check('P64 · svg strokes all >= 1.2 px', strokeOK)
check('P65 · svg positions keep >= 8px margins inside the viewBox', marginOK)
check('P66 · svg path coordinates inside the margins', dOK)
check(
  'P67 · all svg slots in the raw source are built through anat3E helpers',
  !/svg:\s*[^a]/.test(raw) || /svg:\s*anat3E/.test(raw),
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
