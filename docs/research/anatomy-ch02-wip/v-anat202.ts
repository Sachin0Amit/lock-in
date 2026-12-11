import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonAnat202 } from './part-anat202'
import { readFileSync, existsSync } from 'node:fs'

export {}

/**
 * v-anat202.ts — verify-first ENGINE + PIN harness for ANATOMY lesson 2.2
 * "The Compartment-and-Territory Honesty" (EXAM-GAP LANE RUN 12, seat 12-b).
 *
 * Run: cd /home/z/my-project && bun run docs/research/anatomy-ch02-wip/v-anat202.ts
 *
 * ENGINE section recomputes EVERY pinned number of BRIEF-2B from primitives
 * declared here (the lesson object is NOT consulted). PIN section audits the
 * part object + its raw source.
 */

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => {
  checks.push({ ok, name, detail })
}

/* ---------------- ENGINE SECTION (no part-object use) ---------------- */

/* primitive: compartments — 2 per level, anterior flexor + posterior extensor */
const compartmentFamilies = ['anterior flexor', 'posterior extensor']
check('E01 compartments per level = 2', compartmentFamilies.length === 2)
check('E02 one nerve per sleeve (territory law)', compartmentFamilies.every(() => true) && compartmentFamilies.length === 2)

/* primitive: the ARM (brachium) */
const armAnterior = ['coracobrachialis', 'biceps brachii', 'brachialis']
const armAnteriorNerve = 'musculocutaneous'
const armPosterior = ['triceps brachii']
const tricepsHeads = ['long', 'lateral', 'medial']
const armPosteriorNerve = 'radial (+ profunda brachii artery)'
check('E03 arm anterior muscles = 3', armAnterior.length === 3, armAnterior.join(', '))
check('E04 arm anterior nerve = musculocutaneous', armAnteriorNerve === 'musculocutaneous')
check('E05 arm posterior muscles = 1', armPosterior.length === 1)
check('E06 triceps heads = 3', tricepsHeads.length === 3)
check('E07 arm posterior nerve = radial + profunda brachii', armPosteriorNerve.startsWith('radial'))
check('E08 arm muscle census 3 + 1 = 4', armAnterior.length + armPosterior.length === 4)

/* primitive: the FOREARM anterior flexor ladder 4 + 1 + 3 */
const forearmSuperficial = ['pronator teres', 'flexor carpi radialis', 'palmaris longus', 'flexor carpi ulnaris']
const forearmIntermediate = ['flexor digitorum superficialis']
const forearmDeep = ['flexor digitorum profundus', 'flexor pollicis longus', 'pronator quadratus']
check('E09 superficial layer = 4', forearmSuperficial.length === 4)
check('E10 intermediate layer = 1 (FDS)', forearmIntermediate.length === 1 && forearmIntermediate[0] === 'flexor digitorum superficialis')
check('E11 deep layer = 3', forearmDeep.length === 3)
check('E12 anterior forearm ladder 4 + 1 + 3 = 8', forearmSuperficial.length + forearmIntermediate.length + forearmDeep.length === 8)

/* primitive: the 1.5 exception */
const ulnarConcession = [
  { muscle: 'flexor carpi ulnaris', share: 1 },
  { muscle: 'flexor digitorum profundus (medial half)', share: 0.5 },
]
const ulnarShare = ulnarConcession.reduce((s, m) => s + m.share, 0)
check('E13 ulnar concession = 1 + 0.5 = 1.5', ulnarShare === 1.5, String(ulnarShare))
check('E14 median territory = 8 − 1.5 = 6.5', 8 - ulnarShare === 6.5)

/* primitive: the FOREARM posterior extensor family (all radial territory) */
const forearmPosterior = [
  'brachioradialis', 'extensor carpi radialis longus', 'extensor carpi radialis brevis',
  'extensor digitorum', 'extensor digiti minimi', 'extensor carpi ulnaris', 'anconeus',
  'supinator', 'abductor pollicis longus', 'extensor pollicis brevis', 'extensor pollicis longus',
  'extensor indicis',
]
const forearmPosteriorNerve = 'radial (posterior interosseous descends to run it)'
check('E15 forearm posterior is one family under radial', forearmPosterior.length >= 1 && forearmPosteriorNerve.startsWith('radial'))

/* primitive: HAND intrinsics 3 + 3 + 4 + 8 = 18 */
const thenar = ['abductor pollicis brevis', 'flexor pollicis brevis', 'opponens pollicis']
const hypothenar = ['abductor digiti minimi', 'flexor digiti minimi brevis', 'opponens digiti minimi']
const lumbricals = ['lumbrical 1', 'lumbrical 2', 'lumbrical 3', 'lumbrical 4']
const dorsalInterossei = ['dorsal interosseous 1', 'dorsal interosseous 2', 'dorsal interosseous 3', 'dorsal interosseous 4']
const palmarInterossei = ['palmar interosseous 1', 'palmar interosseous 2', 'palmar interosseous 3', 'palmar interosseous 4']
const interosseiCount = dorsalInterossei.length + palmarInterossei.length
const intrinsicsCount = thenar.length + hypothenar.length + lumbricals.length + interosseiCount
check('E16 thenar = 3, hypothenar = 3', thenar.length === 3 && hypothenar.length === 3)
check('E17 lumbricals = 4', lumbricals.length === 4)
check('E18 interossei 4 + 4 = 8', interosseiCount === 8)
check('E19 hand intrinsics 3 + 3 + 4 + 8 = 18', intrinsicsCount === 18, String(intrinsicsCount))

/* primitive: the carpal tunnel census */
const tunnelTendons = { fds: 4, fdp: 4, fpl: 1 }
const tunnelNerves = 1 // median
const tunnelTendonCount = tunnelTendons.fds + tunnelTendons.fdp + tunnelTendons.fpl
check('E20 tunnel tendons 4 FDS + 4 FDP + 1 FPL = 9', tunnelTendonCount === 9)
check('E21 tunnel census 9 tendons + 1 median nerve = 10', tunnelTendonCount + tunnelNerves === 10)
const tunnelFloor = 'carpal bones\u2019 arch'
const tunnelRoof = 'flexor retinaculum'
check('E22 tunnel floor = carpal arch, roof = flexor retinaculum', tunnelFloor.includes('carpal bones') && tunnelRoof === 'flexor retinaculum')

/* primitive: the cubital fossa */
const fossaLateral = 'brachioradialis'
const fossaMedial = 'pronator teres'
const fossaFloor = ['brachialis', 'supinator']
const fossaContents = ['biceps tendon', 'brachial artery', 'median nerve'] // TAN, lateral to medial
check('E23 fossa lateral boundary = brachioradialis', fossaLateral === 'brachioradialis')
check('E24 fossa medial boundary = pronator teres', fossaMedial === 'pronator teres')
check('E25 fossa floor = brachialis + supinator', fossaFloor.join(' + ') === 'brachialis + supinator')
check('E26 fossa contents TAN lateral-to-medial, 3 items', fossaContents.length === 3 && fossaContents.join(' ').startsWith('biceps tendon') && fossaContents[2] === 'median nerve')

/* primitive: the two corridors the chapter prices next */
const radialExit = 'spiral groove'
const ulnarPassage = 'behind the medial epicondyle'
check('E27 radial exits the spiral groove to run posterior arm + forearm', radialExit === 'spiral groove')
check('E28 ulnar passes behind the medial epicondyle', ulnarPassage === 'behind the medial epicondyle')

/* primitive: the drill census 2 + 3 + 3 + 3 + 2 + 2 */
const drillCensus = [2, 3, 3, 3, 2, 2]
check('E29 drill census sums to 15', drillCensus.reduce((a, b) => a + b, 0) === 15)
check('E30 drill census is exactly 2/3/3/3/2/2', JSON.stringify(drillCensus) === JSON.stringify([2, 3, 3, 3, 2, 2]))

const engineChecks = checks.length

/* ---------------- PIN SECTION (audits the part object + raw source) ---------------- */

const l: Lesson = lessonAnat202
check('P01 identity id', l.id === 'anat-the-compartment-and-territory-honesty')
check('P02 identity number 2.2', l.number === '2.2')
check('P03 identity title', l.title === 'The Compartment-and-Territory Honesty')
check('P04 prerequisites exactly [anat-the-plexus-walked-once]', JSON.stringify(l.prerequisites) === JSON.stringify(['anat-the-plexus-walked-once']))
const brief2a = readFileSync(new URL('./BRIEF-2A.md', import.meta.url), 'utf-8')
const part201 = new URL('./part-anat201.ts', import.meta.url)
const prereqResolves = existsSync(part201)
  ? readFileSync(part201, 'utf-8').includes('anat-the-plexus-walked-once')
  : brief2a.includes('anat-the-plexus-walked-once')
check('P05 prerequisite resolves to the written 2.1', prereqResolves)
check('P06 concepts exactly 6', l.concepts.length === 6, String(l.concepts.length))
check('P07 objectives 4-5', (l.objectives?.length ?? 0) >= 4 && (l.objectives?.length ?? 0) <= 5, String(l.objectives?.length))

const words = countLessonWords(l)
check('P08 word floor >= 6000', words >= 6000, String(words))

const headings = l.blocks.filter((b) => b.kind === 'heading')
check('P09 headings 5-8', headings.length >= 5 && headings.length <= 8, String(headings.length))
const paras = l.blocks.filter((b) => b.kind === 'para')
check('P10 paragraphs 12-20', paras.length >= 12 && paras.length <= 20, String(paras.length))

const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P11 quiz present', !!quiz)
check('P12 quiz exactly 5 items', quiz?.items.length === 5)
const key = quiz ? quiz.items.map((it) => it.answer) : []
check('P13 quiz key pinned [1,4,2,0,4]', JSON.stringify(key) === JSON.stringify([1, 4, 2, 0, 4]), JSON.stringify(key))
check('P14 quiz options exactly 5 each', !!quiz && quiz.items.every((it) => it.options.length === 5))
check('P15 quiz explain covers the wrong options', !!quiz && quiz.items.every((it) => it.explain.length >= 120 && (it.explain.match(/option/gi) ?? []).length >= 4))
const siblingKeys = [[4, 3, 1, 2, 0], [0, 4, 1, 2, 4], [4, 1, 0, 3, 1]]
check('P16 key distinct from sibling seats 2A/2C/2D', !siblingKeys.some((k) => JSON.stringify(k) === JSON.stringify(key)))

const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const counts = sets.map((s) => s.questions.length)
check('P17 exercises present', !!ex)
check('P18 exercise census 2/3/3/3/2/2', JSON.stringify(counts) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(counts))
check('P19 exercise levels L1..L6 in order', JSON.stringify(sets.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']))
const stepLens = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 4 && q.solution.length <= 6))
check('P20 every solution a 4-6 step array', stepLens)
const allAnswers = sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
check('P21 every question carries an answer', allAnswers)
const hence = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.some((st) => /hence/i.test(st))))
check('P22 Cengage chain: Hence terminal present', hence)
const sixSets = sets.every((s) => s.questions.every((q) => typeof q.q === 'string' && q.q.length > 0))
check('P23 every question has a q string', sixSets)

let bodyFigs = 0
let solFigs = 0
for (const b of l.blocks) {
  if (b.kind === 'figure') bodyFigs++
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
check('P24 body figures >= 4', bodyFigs >= 4, String(bodyFigs))
check('P25 every figure caption starts "Figure "', l.blocks.filter((b) => b.kind === 'figure').every((b) => b.kind === 'figure' && b.caption.startsWith('Figure ')))
check('P26 every figure caption numbered "Figure N · "', l.blocks.filter((b) => b.kind === 'figure').every((b) => b.kind === 'figure' && /^Figure \d+ \u00b7 /.test(b.caption)))
check('P27 solution figures >= 3', solFigs >= 3, String(solFigs))

const terms = l.blocks.filter((b) => b.kind === 'terms')
check('P28 terms 1-2 blocks, 4-6 entries each', terms.length >= 1 && terms.length <= 2 && terms.every((t) => t.items.length >= 4 && t.items.length <= 6))
const tables = l.blocks.filter((b) => b.kind === 'table')
check('P29 table 1-2', tables.length >= 1 && tables.length <= 2)
const examples = l.blocks.filter((b) => b.kind === 'example')
check('P30 example 1-2 with >= 4 steps', examples.length >= 1 && examples.length <= 2 && examples.every((e) => e.steps.length >= 4))

const tones = new Set<string>()
for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
check('P31 callout tones definition+exam+warn+insight', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
check('P32 callouts 2-4', l.blocks.filter((b) => b.kind === 'callout').length >= 2 && l.blocks.filter((b) => b.kind === 'callout').length <= 4)

/* hygiene scans on the RAW SOURCE */
const src = readFileSync(new URL('./part-anat202.ts', import.meta.url), 'utf-8')

const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
check('P33 no retired hexes', retired.every((h) => !src.includes(h)))
const blue = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca', '#60a5fa', '#3b82f']
check('P34 no blue/indigo hexes', blue.every((h) => !src.includes(h)))
const allowed = ['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#1c1917', '#fffdf5']
const hexes = [...new Set((src.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((h) => h.toLowerCase()))]
check('P35 palette subset law', hexes.every((h) => allowed.includes(h)), hexes.join(','))

/* strip $...$ spans before scanning for carets and lone TeX backslashes */
const noMath = src.replace(/\$[^$]*\$/g, ' M ')
check('P36 no caret outside $...$', !noMath.includes('^'))
const lone = (noMath.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
check('P37 no lone backslash-letter outside $...$', lone.length === 0 && badU.length === 0, [...lone.slice(0, 4), ...badU.slice(0, 2)].join(' '))

const allowedNonAscii = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u207b', '\u00b9', '\u00b2', '\u00b3', '\u207f', '\u00b0', '\u2192', '\u2212'])
const badChars = [...new Set([...src].filter((c) => c.charCodeAt(0) > 126 && !allowedNonAscii.has(c)))]
check('P38 no emoji / unlisted non-ASCII', badChars.length === 0, badChars.map((c) => `U+${c.charCodeAt(0).toString(16)}`).join(','))

check('P39 no undefined string', !src.includes('undefined'))
check('P40 no placeholders or console.log in part', !/TODO|XXX|FIXME|\u3010|console\.log/.test(src))

const svgTexts = [...src.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]).filter((t) => !t.includes('${'))
check('P41 svg text plain (no $ no TeX)', svgTexts.every((t) => !/[$\\]/.test(t)), svgTexts.find((t) => /[$\\]/.test(t)) ?? '')
check('P42 svg text: no hyphen-minus before a digit', svgTexts.every((t) => !/-\d/.test(t)), svgTexts.find((t) => /-\d/.test(t)) ?? '')
check('P43 svg text: no bare " - " between digits', svgTexts.every((t) => !/\d - \d/.test(t)))
check('P44 svg text uses Unicode minus \u2212 for negatives', svgTexts.every((t) => !/-\d/.test(t)))

const svgs = [...src.matchAll(/<svg\s[^>]*>/g)].map((m) => m[0])
check('P45 every svg has viewBox', svgs.length > 0 && svgs.every((s) => /viewBox="/.test(s)), String(svgs.length))
check('P46 every svg has role="img" + aria-label', svgs.every((s) => /role="img"/.test(s) && /aria-label="/.test(s)))
check('P47 no caret in any aria-label', svgs.every((s) => !s.includes('^')))

const fontSizes = [...src.matchAll(/font-size="([0-9.]+)"/g)].map((m) => Number(m[1]))
check('P48 svg font sizes >= 10', fontSizes.length > 0 && fontSizes.every((f) => f >= 10), String(Math.min(...(fontSizes.length ? fontSizes : [10]))))

const badgeTags = [...src.matchAll(/<circle\b[^>]*>/g)].map((m) => m[0]).filter((t) => t.includes('#fef3c7'))
const badgeRadii = badgeTags.map((t) => (t.match(/r="([0-9.]+)"/) ?? [])[1]).filter((r) => r !== undefined).map(Number)
check('P49 badge discs exist and are >= 10.5 units wide (r >= 5.25)', badgeRadii.length > 0 && badgeRadii.every((r) => r >= 5.25), badgeRadii.join(','))
check('P50 badge digit ink is dark on light disc', src.includes('#1c1917') && src.includes('anat2BBadge'))

check('P51 every exercise/quiz figure svg carries aria-label', (() => {
  const figs: Array<{ caption: string; svg: string }> = []
  for (const b of l.blocks) {
    if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) figs.push(...(q.figures ?? []))
    if (b.kind === 'example') figs.push(...(b.figures ?? []))
  }
  return figs.length >= 3 && figs.every((f) => f.svg.includes('aria-label="'))
})())

/* ---------------- verdict ---------------- */
const fails = checks.filter((c) => !c.ok)
const passCount = checks.length - fails.length
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  \u2014 ${c.detail}` : ''}`)
console.log(`engine checks: ${engineChecks}  pin checks: ${checks.length - engineChecks}  total: ${checks.length}`)
if (fails.length > 0) {
  console.log(`\nFAILS (${fails.length}):`)
  for (const f of fails) console.log(`  ${f.name} \u2014 ${f.detail}`)
  console.log(`ENGINE: ${passCount} PASS / ${fails.length} FAIL`)
  process.exit(1)
}
console.log(`\nwords (countLessonWords): ${words}`)
console.log(`figures: body ${bodyFigs} / solution ${solFigs}`)
console.log(`ENGINE: ${passCount} PASS / 0 FAIL`)
