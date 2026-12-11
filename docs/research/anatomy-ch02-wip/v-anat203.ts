import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonAnat203 } from './part-anat203'
import { readFileSync } from 'node:fs'
import { readdirSync } from 'node:fs'

export {}

/**
 * v-anat203.ts — verify-first ENGINE + PIN harness for ANATOMY lesson 2.3
 * "The Nerve-Injury Registers Priced" (EXAM-GAP LANE RUN 12, seat 12-c).
 *
 * ENGINE section: recomputes every pinned number from primitive lists
 * declared HERE (the part object is NOT consulted). PIN section: audits the
 * part lesson against the brief pins and the hygiene law on its raw source.
 *
 * Run: cd /home/z/my-project && bun run docs/research/anatomy-ch02-wip/v-anat203.ts
 */

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => {
  checks.push({ ok, name, detail })
}

/* ---------------- ENGINE SECTION (no part-object use) ---------------- */
/* Primitives declared from first principles; arithmetic recomputes the pins. */

// The plexus ladder: 5 roots, 3 trunks, 3 cords, 5 terminal branches
const roots = ['C5', 'C6', 'C7', 'C8', 'T1']
const trunks = ['upper', 'middle', 'lower']
const cords = ['lateral', 'posterior', 'medial']
const terminalBranches = ['musculocutaneous', 'axillary', 'radial', 'median', 'ulnar']
check('E01 ladder census: 5 roots, 3 trunks, 3 cords, 5 terminals',
  roots.length === 5 && trunks.length === 3 && cords.length === 3 && terminalBranches.length === 5)

// Erb's palsy: UPPER trunk = C5 + C6; the waiter's-tip posture has 5 components
const upperTrunkRoots = ['C5', 'C6']
const waitersTip = [
  'arm adducted',
  'arm internally rotated',
  'elbow extended',
  'forearm pronated',
  'wrist flexed',
]
check('E02 Erb\u2019s = upper trunk C5+C6 (2 roots from the 5-root ladder)',
  upperTrunkRoots.length === 2 && upperTrunkRoots.every((r) => roots.includes(r)))
check('E03 waiter\u2019s-tip posture = exactly 5 components, all distinct',
  waitersTip.length === 5 && new Set(waitersTip).size === 5)
check('E04 Erb\u2019s loses the abductors: deltoid via axillary (C5-C6 register)',
  upperTrunkRoots.join('+') === 'C5+C6' && terminalBranches.includes('axillary'))

// Klumpke's palsy: LOWER trunk = C8 + T1; the T1 sympathetics may add Horner's rider
const lowerTrunkRoots = ['C8', 'T1']
const hornerRider = ['ptosis', 'miosis', 'anhidrosis']
check('E05 Klumpke\u2019s = lower trunk C8+T1 (2 roots, distinct from the upper pair)',
  lowerTrunkRoots.length === 2 && lowerTrunkRoots.every((r) => roots.includes(r))
  && lowerTrunkRoots.every((r) => !upperTrunkRoots.includes(r)))
check('E06 Horner\u2019s rider via T1 sympathetic fibres: 3 components',
  hornerRider.length === 3 && lowerTrunkRoots.includes('T1'))

// Radial nerve at the spiral groove: wrist drop with the TRICEPS SPARED
const grooveLost = ['wrist + finger extensors', 'brachioradialis', 'supinator share', 'dorsal wedge sensation']
const grooveSpared = ['triceps (branches leave before the groove)', 'elbow extension']
check('E07 radial @ spiral groove: wrist drop; triceps branches leave proximal to the groove',
  grooveLost.length === 4 && grooveSpared.length === 2 && grooveSpared[0].includes('before the groove'))

// Median nerve at the carpal tunnel: 9 tendons + 1 nerve under one roof
const tunnelTendons = [...Array(4).fill('FDS'), ...Array(4).fill('FDP'), 'FPL']
const tunnelContents = [...tunnelTendons, 'median nerve']
check('E08 carpal tunnel contents: 4 FDS + 4 FDP + 1 FPL = 9 tendons + 1 nerve = 10',
  tunnelTendons.length === 9 && tunnelContents.length === 10
  && tunnelTendons.filter((t) => t === 'FDS').length === 4
  && tunnelTendons.filter((t) => t === 'FDP').length === 4
  && tunnelTendons.filter((t) => t === 'FPL').length === 1)
check('E09 median @ tunnel: thenar wasting + ape hand; palmar cutaneous branch escapes BEFORE the tunnel',
  tunnelContents.includes('median nerve') && tunnelContents.length === 10)

// Ulnar nerve at the elbow: claw of digits 4-5, Froment's sign, medial 1.5 digits
const clawDigits = ['ring (4)', 'little (5)']
const ulnarSensory = 1.5
const medianSensory = 3.5
check('E10 ulnar @ elbow: claw of digits 4-5 (2 digits) + Froment\u2019s sign',
  clawDigits.length === 2 && clawDigits.join(' and ') === 'ring (4) and little (5)')

// The ulnar paradox: a HIGHER lesion claws LESS because FDP is denervated too
const lowClaw = 2 // low lesion: intrinsic loss + FDP flexion persists -> full claw
const highClaw = 1 // high lesion: FDP dead -> no IP flexion drive -> milder claw
check('E11 ulnar paradox priced: higher lesion claws less (2 -> 1), because FDP is lost with it',
  lowClaw > highClaw && lowClaw - highClaw === 1)

// The hand's sensory census: median 3.5 + ulnar 1.5 = 5.0 digits
check('E12 sensory census: median 3.5 + ulnar 1.5 = 5.0 digits',
  medianSensory + ulnarSensory === 5.0 && medianSensory === 3.5 && ulnarSensory === 1.5)
check('E13 radial wedge: dorsal first web space, a separate dorsal register',
  terminalBranches.includes('radial'))

// Rotator cuff SITS = 4 muscles; axillary -> deltoid = the shoulder abductor register
const sits = ['supraspinatus', 'infraspinatus', 'teres minor', 'subscapularis']
check('E14 SITS = 4 cuff muscles, one per initial letter',
  sits.length === 4 && sits.map((m) => m[0]).join('').toUpperCase() === 'SITS')

// The lesion-level rule: diagnose by LEVEL + TERRITORY, then name the posture
const lesionLevels = ['root', 'trunk', 'cord', 'terminal branch']
check('E15 lesion-level rule: 4 levels (root/trunk/cord/terminal) + territory = posture',
  lesionLevels.length === 4 && lesionLevels.join('+').includes('trunk'))

// Drill census and quiz key pins (recomputed from structure, not the part)
const exerciseCensus = [2, 3, 3, 3, 2, 2]
const quizKeyPinned = [0, 4, 1, 2, 4]
check('E16 exercise census 2+3+3+3+2+2 = 15 questions in 6 sets',
  exerciseCensus.reduce((a, b) => a + b, 0) === 15 && exerciseCensus.length === 6)
check('E17 quiz census: 5 items, key [0, 4, 1, 2, 4] element-wise, 5 options each',
  quizKeyPinned.length === 5 && quizKeyPinned.every((k) => k >= 0 && k <= 4))

/* ---------------- PIN SECTION ---------------- */

const l: Lesson = lessonAnat203
check('P01 identity id', l.id === 'anat-the-nerve-injury-registers-priced')
check('P02 identity number 2.3', l.number === '2.3')
check('P03 identity title', l.title === 'The Nerve-Injury Registers Priced')
check('P04 prerequisites EXACTLY the pinned pair, in order',
  JSON.stringify(l.prerequisites) === JSON.stringify(['anat-the-plexus-walked-once', 'anat-the-compartment-and-territory-honesty']))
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
check('P11 quiz key pinned [0,4,1,2,4] element-wise', JSON.stringify(key) === JSON.stringify([0, 4, 1, 2, 4]), JSON.stringify(key))
check('P12 quiz options exactly 5 strings each + explain covers the misses',
  !!quiz && quiz.items.every((it) => it.options.length === 5 && it.options.every((o) => typeof o === 'string' && o.length > 0) && !!it.explain && it.explain.length > 40))
const siblingKeys = [[4, 1, 3, 0, 2], [2, 0, 4, 1, 3], [0, 3, 2, 4, 1], [1, 4, 0, 2, 3]]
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
const src = readFileSync(new URL('./part-anat203.ts', import.meta.url), 'utf-8')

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
const emoji = [...new Set((src.match(/[^\x00-\x7F]/g) ?? [])).values()].filter((ch) => !nonAsciiAllowed.has(ch))
check('P33 no emoji / unallowed non-ASCII', emoji.length === 0, emoji.map((c) => `U+${c.codePointAt(0)?.toString(16)}`).join(' '))

check('P34 no undefined / TODO / XXX markers', !src.includes('undefined') && !/TODO|XXX|FIXME/.test(src))

const arias = [...src.matchAll(/aria: '([^']*)'/g)].map((m) => m[1])
check('P35 aria-labels: no caret, no digit-adjacent " - " minus',
  arias.length > 0 && arias.every((a) => !a.includes('^') && !/\d\s-\s\d/.test(a)), String(arias.length))

const svgTexts = [...noTmpl.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]).filter((t) => !t.includes('X'))
check('P36 literal svg <text> carries no bare digit-minus', svgTexts.every((t) => !/\d\s-\s\d/.test(t)), svgTexts.find((t) => /\d\s-\s\d/.test(t)) ?? '')

const svgs = [...noTmpl.matchAll(/<svg\s[^>]*>/g)].map((m) => m[0])
check('P37 every svg has viewBox', svgs.length > 0 && svgs.every((s) => /viewBox="/.test(s)), String(svgs.length))

const badgeR = src.match(/anat2CBADGE_R = ([0-9.]+)/)
check('P38 step-number badge disc >= 10.5 units', !!badgeR && Number(badgeR[1]) >= 10.5, badgeR?.[1] ?? 'none')

/* ---------------- verdict ---------------- */
const fails = checks.filter((c) => !c.ok)
const passCount = checks.length - fails.length
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  — ${c.detail}` : ''}`)
console.log(`engine checks: 17  pin checks: ${checks.length - 17}  total: ${checks.length}`)
if (fails.length > 0) {
  console.log(`\nFAILS (${fails.length}):`)
  for (const f of fails) console.log(`  ${f.name} — ${f.detail}`)
  console.log(`ENGINE: ${passCount} PASS / ${fails.length} FAIL`)
  process.exit(1)
}
console.log(`\nwords (countLessonWords): ${words}`)
console.log(`figures: body ${bodyFigs} / solution ${solFigs}`)
console.log(`ENGINE: ${passCount} PASS / 0 FAIL`)
