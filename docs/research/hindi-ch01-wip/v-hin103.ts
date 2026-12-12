/**
 * v-hin103.ts — the verify-first ENGINE for lesson 1.3 "The Conjuncts and
 * the Nasals" (seat C of the hindi-ch01 authoring swarm; task 14-C).
 *
 * ENGINE section recomputes every pinned number from primitives declared
 * here: E1 the halant glyph, E2 the taught conjunct dozen + witness
 * containment, E3 the join rebuilds (क्+ष==क्ष ...), E4 the akshara-join
 * identities (''.join(parts)===word, all eight counting 2), E5 the
 * nasalisation-trio censuses (4/6/2), E6 the है/हैं phonemic pair, E7 the
 * अ आ उ ऊ chandrabindu line.
 *
 * PIN section audits the part file: P1 identity, P2 word floor, P3 quiz
 * 5x5 + pinned key [2,2,0,1,3] + explains that dissect every wrong option,
 * P4 the 15-question census 2/3/3/3/2/2 in order, P5 steps-array solutions
 * + answers, P6 solution figures >= 3, P7 body figures >= 4 with captions,
 * aria and the system-ui stack, P8 the vivid-palette law, P9 the
 * KaTeX lone-backslash law, P10 the caret law, P11 svg text hygiene,
 * P12 the helper-prefix law, P13 craft floors + callout tones — then the
 * pinned vocabulary sweep.
 *
 * Run: cd /home/z/my-project && bun run docs/research/hindi-ch01-wip/v-hin103.ts
 * GREEN = ENGINE: N PASS / 0 FAIL, exit 0. Any failure exits 1.
 */
import * as fs from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import { lessonHin103 } from './part-hin103'

export {}

/* ------------------------------------------------------------------ */
/* harness                                                             */
/* ------------------------------------------------------------------ */
let pass = 0
let fail = 0
const fails: string[] = []

function check(name: string, cond: boolean): void {
  if (cond) {
    pass++
  } else {
    fail++
    fails.push(name)
    console.error(`  FAIL: ${name}`)
  }
}

/* ------------------------------------------------------------------ */
/* ENGINE — recompute the pinned numbers from primitives               */
/* ------------------------------------------------------------------ */
/* E1 the halant glyph */
const HALANT = '्'
check('E1 the halant glyph is U+094D (virama)', HALANT.codePointAt(0) === 0x094d)
check('E1 क + halant = क् (inherent a killed)', 'क' + HALANT === 'क्')
check('E1 क् + ष = क्ष — two consonants, ONE akshara', 'क्' + 'ष' === 'क्ष')
check('E1 क्ष carries 3 glyphs (क, ्, ष) fused into one akshara', [...'क्ष'].length === 3)

/* E2 the taught conjunct dozen with witnesses */
const DOZEN: [string, string, string, string, string][] = [
  ['क्ष', 'क् + ष', 'रक्षा', 'rakshaa', 'protection'],
  ['त्र', 'त् + र', 'पत्र', 'patra', 'letter'],
  ['ज्ञ', 'ज् + ञ', 'ज्ञान', 'gyaan', 'knowledge'],
  ['श्र', 'श् + र', 'श्रम', 'shram', 'labour'],
  ['द्व', 'द् + व', 'द्वार', 'dvaar', 'door'],
  ['स्व', 'स् + व', 'स्वर', 'swar', 'voice'],
  ['स्थ', 'स् + थ', 'स्थान', 'sthaan', 'place'],
  ['स्प', 'स् + प', 'स्पर्श', 'sparsh', 'touch'],
  ['न्द', 'न् + द', 'गन्दा', 'gandaa', 'dirty'],
  ['न्ध', 'न् + ध', 'बन्धन', 'bandhan', 'bond'],
  ['म्प', 'म् + प', 'सम्पूर्ण', 'sampurn', 'complete'],
  ['न्न', 'न् + न', 'अन्न', 'ann', 'grain'],
]
check('E2 the taught conjunct dozen = 12', DOZEN.length === 12)
check('E2 the twelve conjuncts are distinct', new Set(DOZEN.map((d) => d[0])).size === 12)
check('E2 every witness word contains its conjunct', DOZEN.every((d) => d[2].includes(d[0])))
check('E2 every entry carries transliteration + gloss', DOZEN.every((d) => d[3].length > 0 && d[4].length > 0))
check('E2 every build string carries a halant and a join sign', DOZEN.every((d) => d[1].includes(HALANT) && d[1].includes(' + ')))

/* E3 the join rebuilds */
check('E3 क् + ष === क्ष', 'क्' + 'ष' === 'क्ष')
check('E3 त् + र === त्र', 'त्' + 'र' === 'त्र')
check('E3 ज् + ञ === ज्ञ', 'ज्' + 'ञ' === 'ज्ञ')
check('E3 द् + व === द्व', 'द्' + 'व' === 'द्व')
check('E3 न् + द === न्द', 'न्' + 'द' === 'न्द')

/* E4 the akshara-join identities: ''.join(parts) === word, all counting 2 */
const CENSUS: [string, string[]][] = [
  ['रक्षा', ['र', 'क्षा']],
  ['पत्र', ['प', 'त्र']],
  ['ज्ञान', ['ज्ञा', 'न']],
  ['स्वच्छ', ['स्व', 'च्छ']],
  ['स्पष्ट', ['स्प', 'ष्ट']],
  ['द्वार', ['द्वा', 'र']],
  ['श्रम', ['श्र', 'म']],
  ['मित्र', ['मि', 'त्र']],
]
for (const [w, parts] of CENSUS) {
  check(`E4 ${w} joins from its akshara (${parts.join(' + ')})`, parts.join('') === w)
}
check('E4 all eight census words count exactly 2 akshara', CENSUS.every((c) => c[1].length === 2))

/* E4b further identities the prose prints */
const EXTRA: [string, string[]][] = [
  ['अन्न', ['अ', 'न्न']],
  ['स्वर', ['स्व', 'र']],
  ['स्थान', ['स्था', 'न']],
  ['स्पर्श', ['स्प', 'र्श']],
]
for (const [w, parts] of EXTRA) {
  check(`E4b ${w} joins from its akshara (${parts.join(' + ')})`, parts.join('') === w)
}

/* E5 the nasalisation trio censuses */
const NAS_SIGNS: [string, string, string[]][] = [
  ['ं', 'anusvara', ['हैं', 'अंगूर', 'अंदर', 'किताबें']],
  ['ँ', 'chandrabindu', ['मैँ', 'हूँ', 'यहाँ', 'माँ', 'आँख', 'गाँव']],
  ['ः', 'visarga', ['दुःख', 'पुनः']],
]
check('E5 the nasalisation trio = 3 signs', NAS_SIGNS.length === 3)
check('E5 the trio censuses are 4 / 6 / 2 witnesses', NAS_SIGNS[0]![2].length === 4 && NAS_SIGNS[1]![2].length === 6 && NAS_SIGNS[2]![2].length === 2)
check('E5 every witness carries its own sign', NAS_SIGNS.every((s) => s[2].every((w) => w.includes(s[0]))))
check('E5 the three signs sit at U+0901 / U+0902 / U+0903', new Set(NAS_SIGNS.map((s) => s[0].codePointAt(0))).size === 3)
check('E5 the anusvara codepoint is U+0902', NAS_SIGNS[0]![0].codePointAt(0) === 0x0902)
check('E5 the chandrabindu codepoint is U+0901', NAS_SIGNS[1]![0].codePointAt(0) === 0x0901)
check('E5 the visarga codepoint is U+0903', NAS_SIGNS[2]![0].codePointAt(0) === 0x0903)

/* E6 the है/हैं phonemic pair */
const HAI: string = 'है'
const HAIM: string = 'हैं'
check('E6 हैं differs from है', HAIM !== HAI)
check('E6 हैं contains है', HAIM.includes(HAI))
check('E6 हैं = है + anusvara (one sign)', HAI + NAS_SIGNS[0]![0] === HAIM)
check('E6 the pair differs by exactly one glyph', [...HAIM].length === [...HAI].length + 1)

/* E7 the अ आ उ ऊ chandrabindu line */
const LINE = ['अ', 'आ', 'उ', 'ऊ']
check('E7 the chandrabindu vowel line (a aa u uu) = 4', LINE.length === 4)
check('E7 the line vowels are distinct', new Set(LINE).size === 4)
check('E7 यहाँ, माँ, गाँव carry the aa matra ा', ['यहाँ', 'माँ', 'गाँव'].every((w) => w.includes('ा')))
check('E7 आँख opens with the full vowel आ (no matra needed)', 'आँख'.startsWith('आ'))
check('E7 हूँ carries the uu matra ू', 'हूँ'.includes('ू'))
check('E7 मैँ rides ै — the noted everyday exception', 'मैँ'.includes('ै') && !'मैँ'.includes('ा'))
check('E7 the anusvara witnesses never take the moon-dot', NAS_SIGNS[0]![2].every((w) => !w.includes(NAS_SIGNS[1]![0])))

/* ------------------------------------------------------------------ */
/* PIN — audit the part file                                           */
/* ------------------------------------------------------------------ */
const L = lessonHin103
const blocks = L.blocks

/* P1 identity */
check('P1 lesson id is hin-conjuncts-and-nasals', L.id === 'hin-conjuncts-and-nasals')
check('P1 lesson number is 1.3', L.number === '1.3')
check('P1 lesson title is The Conjuncts and the Nasals', L.title === 'The Conjuncts and the Nasals')
check('P1 prerequisites are exactly [hin-consonant-vargas]', L.prerequisites?.length === 1 && L.prerequisites[0] === 'hin-consonant-vargas')
check('P1 sources are exactly [hin-ch01-ground]', L.sources?.length === 1 && L.sources![0] === 'hin-ch01-ground')
check('P1 concepts count is 5-8', L.concepts.length >= 5 && L.concepts.length <= 8)
check('P1 objectives count is 4-6', (L.objectives?.length ?? 0) >= 4 && (L.objectives?.length ?? 0) <= 6)

/* P2 word floor */
const words = countLessonWords(L)
check(`P2 countLessonWords >= 6000 (actual ${words})`, words >= 6000)

/* P3 quiz: 5 items x 5 options, pinned key, explains dissect every wrong option */
const quizBlocks = blocks.filter((b) => b.kind === 'quiz')
check('P3 exactly one quiz block', quizBlocks.length === 1)
const quiz = quizBlocks[0] && quizBlocks[0].kind === 'quiz' ? quizBlocks[0].items : []
const pinnedKey = [2, 2, 0, 1, 3]
const quizKey = quiz.map((it) => it.answer)
check('P3 quiz has exactly 5 items', quiz.length === 5)
check('P3 every item carries exactly 5 options', quiz.every((it) => it.options.length === 5))
check('P3 the quiz key is exactly [2,2,0,1,3]', JSON.stringify(quizKey) === JSON.stringify(pinnedKey))
check('P3 every pinned answer is a valid non-empty option', quiz.every((it, i) => it.answer === pinnedKey[i] && it.options[it.answer]!.length > 0))
check('P3 every explain dissects every wrong option (verbatim)', quiz.every((it, i) => it.options.every((opt, j) => j === pinnedKey[i] || it.explain.includes(opt))))
check('P3 every explain teaches (>= 250 chars)', quiz.every((it) => it.explain.length >= 250))

/* P4 exercise census 2/3/3/3/2/2 in order */
const exBlocks = blocks.filter((b) => b.kind === 'exercises')
check('P4 exactly one exercises block', exBlocks.length === 1)
const ex = exBlocks[0] && exBlocks[0].kind === 'exercises' ? exBlocks[0].sets : []
const allQ = ex.flatMap((s) => s.questions)
const census: Record<string, number> = {}
for (const s of ex) census[s.level] = (census[s.level] ?? 0) + s.questions.length
check('P4 exercises total exactly 15', allQ.length === 15)
check('P4 L1 census = 2', census['L1'] === 2)
check('P4 L2 census = 3', census['L2'] === 3)
check('P4 L3 census = 3', census['L3'] === 3)
check('P4 L4 census = 3', census['L4'] === 3)
check('P4 L5 census = 2', census['L5'] === 2)
check('P4 L6 census = 2', census['L6'] === 2)
check('P4 levels appear in order L1..L6', JSON.stringify(ex.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']))

/* P5 solution format law: steps arrays + answers */
check('P5 every solution is a steps array', allQ.every((q) => Array.isArray(q.solution)))
check('P5 every solution has >= 2 steps', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 2))
check('P5 every exercise carries a non-empty answer', allQ.every((q) => typeof q.answer === 'string' && q.answer.length > 0))

/* P6 solution figures (examples + exercises) */
const exampleBlocks = blocks.filter((b) => b.kind === 'example')
const solutionFigures = exampleBlocks
  .flatMap((b) => (b.kind === 'example' ? b.figures ?? [] : []))
  .concat(allQ.flatMap((q) => q.figures ?? []))
check(`P6 solution figures >= 3 (actual ${solutionFigures.length})`, solutionFigures.length >= 3)

/* P7 body figures */
const bodyFigs = blocks.filter((b) => b.kind === 'figure')
check(`P7 body figures >= 4 (actual ${bodyFigs.length})`, bodyFigs.length >= 4)
check('P7 every caption plain — the reader auto-numbers "Figure N —"', bodyFigs.every((f) => (f.kind === 'figure' ? !f.caption.startsWith('Figure ') : false)))
check('P7 every caption teaches (>= 30 chars)', bodyFigs.every((f) => (f.kind === 'figure' ? f.caption.length >= 30 : false)))
check('P7 every body svg is self-contained (viewBox, width, role, aria, xmlns)', bodyFigs.every((f) => f.kind === 'figure' && f.svg.startsWith('<svg') && f.svg.includes('viewBox=') && f.svg.includes('width="100%"') && f.svg.includes('role="img"') && f.svg.includes('aria-label=') && f.svg.includes('xmlns')))
check('P7 every body svg carries the system-ui font stack', bodyFigs.every((f) => f.kind === 'figure' && f.svg.includes('font-family="system-ui, sans-serif"')))
check('P7 no rasters (no image blocks)', blocks.every((b) => b.kind !== 'image'))

/* P8 the vivid-palette law (source-level scan) */
const srcPath = new URL('./part-hin103.ts', import.meta.url).pathname
const src = fs.readFileSync(srcPath, 'utf8')
const allowed = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c',
  '#dc2626', '#fef3c7', '#ffedd5', '#fffdf5', '#ffffff', '#fcd34d', '#5eead4',
  '#1c1917',
])
const retired = [
  '#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d',
  '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd',
  '#b9c4bd', '#9a6b2f',
]
const hexes = src.match(/#[0-9a-fA-F]{6}\b/g) ?? []
check('P8 every hex is from the allowed vivid palette (+ ink #1c1917)', hexes.length > 0 && hexes.every((h) => allowed.has(h.toLowerCase())))
check('P8 no retired hex appears in the part', retired.every((h) => !src.toLowerCase().includes(h)))
check('P8 the warm ink #1c1917 is present', src.includes('#1c1917'))
const srcNoComments = src.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/\/\/[^\n]*/g, ' ')
check('P8 no 3-digit hex shorthand, no blue/indigo in code or prose', !/#[0-9a-fA-F]{3}(?![0-9a-fA-F])/.test(srcNoComments) && !/blue|indigo/i.test(srcNoComments))

/* P9 the KaTeX lone-backslash law (source-level scan) */
const srcNoUnicode = src.replace(/\\u[0-9a-fA-F]{4}/g, 'U')
check('P9 no lone backslash-letter anywhere in the part', !/(^|[^\\])\\[a-zA-Z]/.test(srcNoUnicode))

/* P10 the caret law: no ^ outside $...$ (latex/formula fields allowed) */
const srcNoMath = src.replace(/\$[^$\n]*\$/g, ' ')
const srcNoFields = srcNoMath.replace(/(latex|formula):\s*'[^']*'/g, ' ')
check('P10 no ^ outside $...$', !srcNoFields.includes('^'))

/* P11 svg text hygiene */
const allSvg = bodyFigs.flatMap((f) => (f.kind === 'figure' ? [f.svg] : [])).concat(solutionFigures.map((f) => f.svg))
check('P11 every svg is plain text (no $, no backslash, no TeX)', allSvg.every((s) => !s.includes('$') && !s.includes('\\')))
check('P11 no hyphen-minus between digits inside any svg', allSvg.every((s) => !/\d\s*-\s*\d/.test(s)))
const fontSizes = allSvg.flatMap((s) => [...s.matchAll(/font-size="([\d.]+)"/g)].map((m) => Number(m[1])))
check(`P11 every svg font-size >= 10.5 (${fontSizes.length} sized nodes)`, fontSizes.length > 0 && fontSizes.every((v) => v >= 10.5))
const strokes = allSvg.flatMap((s) => [...s.matchAll(/stroke-width="([\d.]+)"/g)].map((m) => Number(m[1])))
check(`P11 every svg stroke-width >= 1.2 (${strokes.length} strokes)`, strokes.length > 0 && strokes.every((v) => v >= 1.2))

/* P12 helper-prefix law */
check('P12 every helper carries the hin1C prefix (no foreign seat prefixes)', src.includes('const hin1C') && !src.includes('hin1A') && !src.includes('hin1B') && !src.includes('hin1D'))

/* P13 craft floors + callout tones */
const termsBlocks = blocks.filter((b) => b.kind === 'terms')
const derivations = blocks.filter((b) => b.kind === 'derivation')
const tables = blocks.filter((b) => b.kind === 'table')
const formulas = blocks.filter((b) => b.kind === 'formula')
const callouts = blocks.filter((b) => b.kind === 'callout')
check('P13 craft floors: terms + derivation + formula + example + table each >= 1', termsBlocks.length >= 1 && derivations.length >= 1 && formulas.length >= 1 && exampleBlocks.length >= 1 && tables.length >= 1)
const tones = new Set(callouts.map((b) => (b.kind === 'callout' ? b.tone : '')))
check('P13 callout tone definition present', tones.has('definition'))
check('P13 callout tone exam present', tones.has('exam'))
check('P13 callout tone warn present', tones.has('warn'))
check('P13 callout tone insight present', tones.has('insight'))

/* ------------------------------------------------------------------ */
/* pinned vocabulary sweep (flat JSON of the lesson)                   */
/* ------------------------------------------------------------------ */
const flat = JSON.stringify(L)
const pinGroup = (name: string, pins: string[]): void =>
  check(`pins: ${name}`, pins.every((p) => flat.includes(p)))

pinGroup('the dozen transliterations', ['rakshaa', 'patra', 'gyaan', 'shram', 'dvaar', 'swar', 'sthaan', 'sparsh', 'gandaa', 'bandhan', 'sampurn', 'ann'])
pinGroup('the dozen conjunct glyphs', DOZEN.map((d) => d[0]))
pinGroup('the dozen witness words', DOZEN.map((d) => d[2]))
pinGroup('the schwa ladder witnesses', ['kə-mə-lə', '[kəməl]', 'nə-gə-rə', '[nəgər]', 'mi-tə-rə', '[mitr]'])
pinGroup('the chandrabindu translits', ['maiṃ', 'huṃ', 'yahāṃ', 'maaṃ', 'aaṃkh', 'gaaṃv'])
pinGroup('the anusvara translits', ['haiṃ', 'aṃguur', 'aṃdar', 'kitaabeṃ'])
pinGroup('the visarga translits', ['duḥkh', 'punaḥ'])
pinGroup('the exam-corner ground', ['302', 'CUET(UG) 2026', 'अपठित बोध', 'संयुक्ताक्षर', '+5/−1'])
pinGroup('the three join classes', ['vertical-merge', 'half-form', 'stacked'])
pinGroup('the script glyphs (halant + trio)', [HALANT, 'ं', 'ँ', 'ः'])
pinGroup('the chandrabindu vowel line', ['अ आ उ ऊ'])
pinGroup('the phonemic witness pair', ['है hai', 'हैं haiṃ'])

/* ------------------------------------------------------------------ */
/* verdict                                                             */
/* ------------------------------------------------------------------ */
console.log(`word count: ${words}`)
console.log(`body figures: ${bodyFigs.length} · solution figures: ${solutionFigures.length}`)
console.log(`quiz key: [${quizKey.join(',')}] · census: L1:${census['L1']} L2:${census['L2']} L3:${census['L3']} L4:${census['L4']} L5:${census['L5']} L6:${census['L6']}`)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.error(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  for (const f of fails) console.error(`  - ${f}`)
  process.exit(1)
}
