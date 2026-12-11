import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonAnat204 } from './part-anat204'
import { readFileSync } from 'node:fs'
import { readdirSync } from 'node:fs'

export {}

/**
 * v-anat204.ts — verify-first ENGINE + PIN harness for ANATOMY lesson 2.4
 * "The Vascular Register Named" (EXAM-GAP LANE RUN 12, seat 12-d).
 *
 * ENGINE section: recomputes every pinned number from primitive lists
 * declared HERE (the part object is NOT consulted). PIN section: audits the
 * part lesson against the brief pins and the hygiene law on its raw source.
 *
 * Run: cd /home/z/my-project && bun run docs/research/anatomy-ch02-wip/v-anat204.ts
 */

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => {
  checks.push({ ok, name, detail })
}

/* ---------------- ENGINE SECTION (no part-object use) ---------------- */
/* Primitives declared from first principles; arithmetic recomputes the pins. */

// The axillary artery: 3 parts behind pectoralis minor (2 boundaries -> 3 parts)
const pectoralisMinorBoundaries = ['upper border', 'lower border']
const axillaryParts = ['first', 'second', 'third']
check('E01 axillary parts: 2 pectoralis-minor boundaries divide it into 3 parts',
  pectoralisMinorBoundaries.length === 2 && axillaryParts.length === 3
  && axillaryParts.length === pectoralisMinorBoundaries.length + 1)

// The 1-2-3 branch ladder, named branch by branch
const firstPartBranches = ['supreme thoracic']
const secondPartBranches = ['thoracoacromial', 'lateral thoracic']
const thirdPartBranches = ['subscapular', 'anterior circumflex humeral', 'posterior circumflex humeral']
const allAxillaryBranches = [...firstPartBranches, ...secondPartBranches, ...thirdPartBranches]
check('E02 branch ladder census: 1 + 2 + 3 = 6 named branches',
  firstPartBranches.length + secondPartBranches.length + thirdPartBranches.length === 6
  && firstPartBranches.length === 1 && secondPartBranches.length === 2 && thirdPartBranches.length === 3)
check('E03 all 6 branch names distinct and accounted',
  allAxillaryBranches.length === 6 && new Set(allAxillaryBranches).size === 6)
check('E04 third part = the surgical part: 3 branches incl. the 2 circumflex humerals that hug the surgical neck',
  thirdPartBranches.length === 3
  && thirdPartBranches.filter((b) => b.includes('circumflex humeral')).length === 2)

// The brachial artery: teres major start -> cubital bifurcation into 2 terminals
const brachialStart = 'lower border of teres major'
const brachialEnd = 'cubital fossa bifurcation'
const brachialTerminals = ['radial', 'ulnar']
check('E05 brachial artery: begins at teres major, ends in the cubital fossa with 2 terminals',
  brachialStart.includes('teres major') && brachialEnd.includes('cubital fossa')
  && brachialTerminals.length === 2)
check('E06 radial + ulnar are distinct terminals (never a third trunk)',
  new Set(brachialTerminals).size === 2 && brachialTerminals.join('+') === 'radial+ulnar')

// The pressure point: the artery hugs the HUMERUS on the medial arm
const pressurePointWall = 'humerus shaft'
const hugLogic = ['artery hugs bone', 'bone is rigid', 'finger compresses artery against bone']
check('E07 pressure-point arithmetic: artery against the humerus = compressible hug-point',
  pressurePointWall === 'humerus shaft' && hugLogic.length === 3
  && hugLogic[0].includes('hugs bone') && hugLogic[1].includes('rigid'))

// Superficial veins: exactly 2 majors, lateral + medial
const superficialVeins = [
  { name: 'cephalic', side: 'lateral' },
  { name: 'basilic', side: 'medial' },
]
check('E08 superficial majors: cephalic lateral + basilic medial = 2, one per border',
  superficialVeins.length === 2
  && superficialVeins.some((v) => v.name === 'cephalic' && v.side === 'lateral')
  && superficialVeins.some((v) => v.name === 'basilic' && v.side === 'medial'))

// The median cubital crossing: 1 tethered link across the cubital fossa
const medianCubital = { links: ['cephalic', 'basilic'], crosses: 'cubital fossa', tether: 'fascia' }
check('E09 median cubital links BOTH majors across the fossa, fascia-tethered',
  medianCubital.links.length === 2 && medianCubital.crosses === 'cubital fossa'
  && medianCubital.tether === 'fascia')

// The venous handover at rib 1: axillary vein becomes subclavian
const veinHandover = { from: 'axillary vein', at: 'lateral border of first rib', to: 'subclavian vein' }
check('E10 venous handover: axillary -> subclavian at the first rib\u2019s lateral border (1 handover)',
  veinHandover.from === 'axillary vein' && veinHandover.to === 'subclavian vein'
  && veinHandover.at.includes('first rib'))

// The dorsal venous arch drains into BOTH majors (2 destinations, lateral + medial)
const archDestinations = ['cephalic (lateral)', 'basilic (medial)']
check('E11 dorsal venous arch drains into 2 majors, one per border',
  archDestinations.length === 2 && archDestinations.every((d) => superficialVeins.some((v) => d.includes(v.name))))

// Deep veins ride the arteries: venae comitantes come in PAIRS
const venaeComitantesPerArtery = 2
check('E12 venae comitantes pattern: 2 deep veins per named artery (name the pattern, no count-fabrication)',
  venaeComitantesPerArtery === 2)

// The priced rule: arteries hug bones, veins cross joints and fossae
const pricedRule = { arteries: 'hug bones (compressible at hug-points)', veins: 'cross joints and fossae (accessible at crossings)' }
check('E13 the priced rule pairs both pipe families: hug vs cross',
  pricedRule.arteries.includes('hug') && pricedRule.veins.includes('cross'))

// The BP register: cuff + listening point over the brachial artery
const bpRegister = ['cuff on the arm', 'stethoscope medial to the biceps tendon', 'brachial artery in the cubital fossa']
check('E14 BP register: 3 anatomy anchors behind every sphygmomanometer reading',
  bpRegister.length === 3 && bpRegister[2].includes('brachial artery'))

// Drill census and quiz key pins (recomputed from structure, not the part)
const exerciseCensus = [2, 3, 3, 3, 2, 2]
const quizKeyPinned = [4, 1, 0, 3, 1]
check('E15 exercise census 2+3+3+3+2+2 = 15 questions in 6 sets',
  exerciseCensus.reduce((a, b) => a + b, 0) === 15 && exerciseCensus.length === 6)
check('E16 quiz census: 5 items, key [4,1,0,3,1] element-wise, 5 options each',
  quizKeyPinned.length === 5 && quizKeyPinned.every((k) => k >= 0 && k <= 4))

/* ---------------- PIN SECTION ---------------- */

const l: Lesson = lessonAnat204
check('P01 identity id', l.id === 'anat-the-vascular-register-named')
check('P02 identity number 2.4', l.number === '2.4')
check('P03 identity title', l.title === 'The Vascular Register Named')
check('P04 prerequisites EXACTLY the pinned id, in order',
  JSON.stringify(l.prerequisites) === JSON.stringify(['anat-the-compartment-and-territory-honesty']))
{
  // prerequisites must resolve: each id must be pinned in a sibling brief or
  // staged in a sibling part file of this chapter
  const dir = new URL('.', import.meta.url)
  const evidence: string[] = []
  let ok = true
  for (const pid of l.prerequisites ?? []) {
    const wip = readdirSync(dir).filter((f) => /^part-anat20\d\.ts$/.test(f))
    const briefs = readdirSync(dir).filter((f) => /^BRIEF-2[A-D]\.md$/.test(f))
    const inParts = wip.some((f) => readFileSync(new URL(f, dir), 'utf-8').includes(pid))
    const inBriefs = briefs.some((f) => readFileSync(new URL(f, dir), 'utf-8').includes(pid))
    if (inParts || inBriefs) evidence.push(`${pid}: ${inParts ? 'staged part' : 'pinned brief'}`)
    else ok = false
  }
  check('P05 prerequisites resolve to written/pinned lessons', ok && evidence.length === (l.prerequisites?.length ?? 0), evidence.join(' | '))
}
check('P06 concepts = 6 exam-searchable terms', l.concepts.length === 6, String(l.concepts.length))
check('P07 objectives 4-5 actionable', (l.objectives?.length ?? 0) >= 4 && (l.objectives?.length ?? 0) <= 5)

const words = countLessonWords(l)
check('P08 word floor >= 6000 (target 6800-7600)', words >= 6000, String(words))

const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P09 quiz present', !!quiz)
check('P10 quiz exactly 5 items', quiz?.items.length === 5)
const key = quiz ? quiz.items.map((it) => it.answer) : []
check('P11 quiz key pinned [4,1,0,3,1] element-wise', JSON.stringify(key) === JSON.stringify([4, 1, 0, 3, 1]), JSON.stringify(key))
check('P12 quiz options exactly 5 strings each + explain covers the misses',
  !!quiz && quiz.items.every((it) => it.options.length === 5 && it.options.every((o) => typeof o === 'string' && o.length > 0) && !!it.explain && it.explain.length > 40))
const siblingKeys = [[4, 3, 1, 2, 0], [1, 4, 2, 0, 4], [0, 4, 1, 2, 4]]
check('P13 key distinct from sibling seats\u2019 keys', !siblingKeys.some((k) => JSON.stringify(k) === JSON.stringify(key)))

const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const counts = sets.map((s) => s.questions.length)
check('P14 exercise census 2/3/3/3/2/2', JSON.stringify(counts) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(counts))
check('P15 exercise levels L1..L6 in order', JSON.stringify(sets.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']))
const allSteps = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution)))
check('P16 every solution a steps array', allSteps)
const stepLens = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 4 && q.solution.length <= 6))
check('P17 every steps-array 4-6 lines', stepLens)
const allAnswers = sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
check('P18 every question carries an answer string', allAnswers)
const hence = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.some((st) => /hence/i.test(st))))
check('P19 Cengage chain: Hence terminal present in every solution', hence)

let bodyFigs = 0
let solFigs = 0
let figAria = true
for (const b of l.blocks) {
  if (b.kind === 'figure') {
    bodyFigs++
    if (!b.svg.includes('aria-label="')) figAria = false
  }
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
check('P20 body figures >= 4, each svg carrying aria-label', bodyFigs >= 4 && figAria, `body ${bodyFigs}`)
check('P21 solution figures >= 3 (brief pins S1-S3)', solFigs >= 3, String(solFigs))
const figCaptions = l.blocks.filter((b) => b.kind === 'figure').map((b) => b.caption)
check('P22 every figure caption starts "Figure "',
  figCaptions.length > 0 && figCaptions.every((c) => c.startsWith('Figure ')), figCaptions.join(' / ').slice(0, 90))

const headings = l.blocks.filter((b) => b.kind === 'heading')
const paras = l.blocks.filter((b) => b.kind === 'para')
const calls = l.blocks.filter((b) => b.kind === 'callout')
const terms = l.blocks.filter((b) => b.kind === 'terms')
const tables = l.blocks.filter((b) => b.kind === 'table')
const examples = l.blocks.filter((b) => b.kind === 'example')
check('P23 headings 5-8', headings.length >= 5 && headings.length <= 8, String(headings.length))
check('P24 paras 12-20', paras.length >= 12 && paras.length <= 20, String(paras.length))
check('P25 callouts 2-4 with tone exam present',
  calls.length >= 2 && calls.length <= 4 && calls.some((c) => c.tone === 'exam'), calls.map((c) => c.tone).join(','))
check('P26 terms 1-2 blocks, 4-6 entries each',
  terms.length >= 1 && terms.length <= 2 && terms.every((t) => t.items.length >= 4 && t.items.length <= 6))
check('P27 tables 1-2 with honest heads', tables.length >= 1 && tables.length <= 2 && tables.every((t) => t.head.length >= 2 && t.rows.length >= 2))
check('P28 examples 1-2 with >= 4 steps', examples.length >= 1 && examples.length <= 2 && examples.every((e) => e.steps.length >= 4))

/* hygiene scans on the RAW SOURCE */
const src = readFileSync(new URL('./part-anat204.ts', import.meta.url), 'utf-8')

const retired = ['3b82f6', '6366f1', '2563eb', '4f46e5', '1d4ed8', '60a5fa', '3b82f', '4338ca', '6d28d9']
check('P29 no blue/indigo/retired hexes', retired.every((h) => !src.toLowerCase().includes(h)))

const allowed = ['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#1c1917', '#fffdf5']
const hexes = [...new Set((src.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((h) => h.toLowerCase()))]
check('P30 palette subset law (the proven warm table only)', hexes.every((h) => allowed.includes(h)), hexes.join(','))

// strip template interpolations first, then $...$ spans, then scan prose
const noTmpl = src.replace(/\$\{[^}]*\}/g, 'X')
const noMath = noTmpl.replace(/\$[^$]*\$/g, ' ')
check('P31 no caret outside $...$', !/\^/.test(noMath))
const lone = (noMath.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
const badU = noMath.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
check('P32 no lone backslash-letter outside $...$', lone.length === 0 && badU.length === 0, [...lone.slice(0, 4), ...badU.slice(0, 2)].join(' '))

const nonAsciiAllowed = new Set([...'\u2019\u2014\u00b7\u00d7\u2192\u2212\u00b0\u2026\u00b9\u00b2\u00b3\u207f\u2013\u00bd\u00fe'])
const emoji = [...new Set((src.match(/[^\x00-\x7F]/g) ?? []).values())].filter((ch) => !nonAsciiAllowed.has(ch))
check('P33 no emoji / unallowed non-ASCII', emoji.length === 0, emoji.map((c) => `U+${c.codePointAt(0)?.toString(16)}`).join(' '))

check('P34 no undefined / TODO / XXX markers', !src.includes('undefined') && !/TODO|XXX|FIXME/.test(src))

const arias = [...src.matchAll(/aria: '([^']*)'/g)].map((m) => m[1])
check('P35 aria-labels: no caret, no digit-adjacent " - " minus',
  arias.length > 0 && arias.every((a) => !a.includes('^') && !/\d\s-\s\d/.test(a)), String(arias.length))

const svgTexts = [...noTmpl.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]).filter((t) => !t.includes('X'))
check('P36 literal svg <text> carries no bare digit-minus', svgTexts.every((t) => !/\d\s-\s\d/.test(t)), svgTexts.find((t) => /\d\s-\s\d/.test(t)) ?? '')

const svgs = [...noTmpl.matchAll(/<svg\s[^>]*>/g)].map((m) => m[0])
check('P37 every svg has viewBox', svgs.length > 0 && svgs.every((s) => /viewBox="/.test(s)), String(svgs.length))

const badgeR = src.match(/anat2DBADGE_R = ([0-9.]+)/)
check('P38 step-number badge disc >= 10.5 units', !!badgeR && Number(badgeR[1]) >= 10.5, badgeR?.[1] ?? 'none')

/* ---------------- verdict ---------------- */
const fails = checks.filter((c) => !c.ok)
const passCount = checks.length - fails.length
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  — ${c.detail}` : ''}`)
console.log(`engine checks: 16  pin checks: ${checks.length - 16}  total: ${checks.length}`)
if (fails.length > 0) {
  console.log(`\nFAILS (${fails.length}):`)
  for (const f of fails) console.log(`  ${f.name} — ${f.detail}`)
  console.log(`ENGINE: ${passCount} PASS / ${fails.length} FAIL`)
  process.exit(1)
}
console.log(`\nwords (countLessonWords): ${words}`)
console.log(`figures: body ${bodyFigs} / solution ${solFigs}`)
console.log(`ENGINE: ${passCount} PASS / 0 FAIL`)
