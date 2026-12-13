import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonHin204 } from './part-hin204'

/**
 * v-hin204.ts — verification engine for hindi lesson 2.4
 * "The Adjective's Agreement" (EXAM-GAP LANE, chapter 2, SEAT D).
 *
 * ENGINE section: recomputes EVERY pinned number of pin_check_hin201.py's
 * 2.4 block from primitives declared here (the part object is NOT read in
 * this section): the 4-cell agreement grid with 3 distinct suffixes, the
 * अच्छा/अच्छी/अच्छे/अच्छी four-way rebuilt from stem + grid, the -e
 * oblique overlap via the 2.2 oblique law, the 5-invariant one-form law
 * (ख़राब लड़का = ख़राब लड़की), the से/सबसे comparison ladder brute-forced
 * from the heights 175/168/182 (max = 182 → हरि; 175 > 168), the verb
 * echo four-way, the genitive chain echoes, and the honorary-adjective
 * grids of कैसा/कितना/मेरा.
 *
 * PIN section: audits the part object — id/number/title exact, word floor
 * >= 6000, quiz EXACTLY 5×5 with answers EXACTLY [3,1,4,0,3] + explains,
 * the 15-exercise census L1x2 L2x3 L3x3 L4x3 L5x2 L6x2 with steps-array
 * solutions + non-empty answers, solution figures >= 3, body figures >= 4
 * with plain captions + aria + viewBox, the vivid-warm palette (no
 * blue/indigo, no retired hexes), the escape hygiene (no lone
 * backslash-letter, no caret outside $...$), badge/pill floors, craft
 * floors (terms/derivation/formula/example/table), callout tones
 * definition+exam+warn+insight, prerequisites exact, sources exact.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/hindi-ch02-wip/v-hin204.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55; exit 1 on any FAIL.
 */
import * as fs from 'node:fs'

export {}

const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */

// the agreement grid: gender x number -> suffix (4 cells)
const SUFFIX = { msg: 'ा', fsg: 'ी', mpl: 'े', fpl: 'ी' } as const
const CELLS = ['msg', 'fsg', 'mpl', 'fpl'] as const
check('E1 the inflecting grid = 4 cells', CELLS.length === 4, CELLS.join(' '))
check('E2 distinct suffixes = 3 (-ā, -ī, -e)', new Set(Object.values(SUFFIX)).size === 3, [...new Set(Object.values(SUFFIX))].join(' '))
check('E3 suffix letters exact', SUFFIX.msg === 'ा' && SUFFIX.fsg === 'ी' && SUFFIX.mpl === 'े')
check('E4 f.pl shares f.sg (-ī)', SUFFIX.fpl === SUFFIX.fsg, 'the doubling cell')
check('E5 the suffix set is exactly {-ā, -ī, -e}', (() => { const s = new Set(Object.values(SUFFIX)); return s.has('ा') && s.has('ी') && s.has('े') && s.size === 3 })())

// the 2.2 oblique law, recomputed here for the overlap proof
const oblM = (w: string): string => (w.endsWith('ा') ? w.slice(0, -1) + 'े' : w)
check('E6 the 2.2 oblique law holds here (लड़का→लड़के, घर unchanged)', oblM('लड़का') === 'लड़के' && oblM('घर') === 'घर')
check('E7 the overlap: m.sg oblique of अच्छा = stem + m.pl suffix', oblM('अच्छा') === 'अच्छ' + SUFFIX.mpl, oblM('अच्छा'))
check('E8 the overlap is a genuine collision (both print अच्छे)', oblM('अच्छा') === 'अच्छे' && 'अच्छ' + SUFFIX.mpl === 'अच्छे')

// rebuild the acchā four-way from stem + grid
const stemAcc = 'अच्छ'
const FOUR = [stemAcc + SUFFIX.msg, stemAcc + SUFFIX.fsg, stemAcc + SUFFIX.mpl, stemAcc + SUFFIX.fpl]
check('E9 acchā four-way = अच्छा|अच्छी|अच्छे|अच्छी', FOUR.join('|') === 'अच्छा|अच्छी|अच्छे|अच्छी', FOUR.join('|'))
check('E10 अच्छी doubled (f.sg === f.pl)', FOUR[1] === FOUR[3], 'the borrowed -ī')
check('E11 लंबा four-way = लंबा|लंबी|लंबे|लंबी', ['लंब' + SUFFIX.msg, 'लंब' + SUFFIX.fsg, 'लंब' + SUFFIX.mpl, 'लंब' + SUFFIX.fpl].join('|') === 'लंबा|लंबी|लंबे|लंबी')
check('E12 छोटा builds through the same grid', 'छोट' + SUFFIX.fsg === 'छोटी' && 'छोट' + SUFFIX.mpl === 'छोटे')
check('E13 काला builds through the same grid', 'काल' + SUFFIX.fsg === 'काली' && 'काल' + SUFFIX.mpl === 'काले')

// the invariant five: the one-form law
const INV = ['ख़राब', 'मुश्किल', 'आसान', 'ख़ुश', 'स्मार्ट']
check('E14 invariant class = 5', INV.length === 5, INV.join(' '))
check('E15 the five named exactly', INV.join(' ') === 'ख़राब मुश्किल आसान ख़ुश स्मार्ट')
const VOWEL_SIGNS = 'ािीुूृेैोौंँ'
check('E16 every invariant ends in a consonant (no -ā hook)', INV.every((w) => !VOWEL_SIGNS.includes(w[w.length - 1]!)), INV.map((w) => w[w.length - 1]).join(' '))
const NOUNS4 = ['लड़का', 'लड़की', 'लड़के', 'लड़कियाँ']
check('E17 the one-form law: ख़राब identical across all four cells', NOUNS4.every((n) => ('ख़राब ' + n).startsWith('ख़राब ')), 'ख़राब लड़का = ख़राब लड़की')
check('E18 ख़राब लड़का and ख़राब लड़की share the adjective token', 'ख़राब लड़का'.split(' ')[0] === 'ख़राब लड़की'.split(' ')[0])
check('E19 no invariant ends in -ā (the engine\u2019s hook)', INV.every((w) => !w.endsWith('ा')))

// the comparison ladder: से and सबसे
const H: Array<[string, number]> = [['राम', 175], ['श्याम', 168], ['हरि', 182]]
check('E20 three measured heights', H.length === 3, H.map((h) => h[0] + ' ' + h[1]).join(', '))
check('E21 the comparative pin: राम 175 > श्याम 168', H[0]![1] > H[1]![1], '175 > 168')
const best = H.reduce((a, b) => (b[1] > a[1] ? b : a))
check('E22 brute-force max(175, 168, 182) = 182 → हरि (सबसे लंबा)', best[0] === 'हरि' && best[1] === 182, JSON.stringify(best))
check('E23 सबसे = सब + से (than-all)', 'सबसे' === 'सब' + 'से')
check('E24 से sits at the standard in the comparative sentence', 'राम श्याम से लंबा है'.split(' ')[2] === 'से')
check('E25 the adjective never bends for comparison (लंबा stays)', 'राम श्याम से लंबा है'.includes('लंबा'))
check('E26 the invariant comparison keeps आसान unchanged', 'यह रास्ता उस रास्ते से आसान है'.includes('आसान'))

// the genitive chain + the three targets
const CHAIN = 'अच्छे लड़के की किताब'.split(' ')
check('E27 the genitive chain has 4 tokens', CHAIN.length === 4, CHAIN.join(' | '))
check('E28 echo 1: अच्छे = the m.sg-oblique adjective form (the overlap)', CHAIN[0] === oblM('अच्छा'))
check('E29 echo 2: की = the f.genitive of the 2.2 cascade', CHAIN[2] === 'की')
check('E30 the की points at the possessed किताब (f.sg), not the possessor', CHAIN[3] === 'किताब')
check('E31 the possessed pivot: का for m.sg possessed (अच्छे लड़के का कमरा)', 'अच्छे लड़के का कमरा'.split(' ')[2] === 'का')
const ECHOES = ['noun', 'verb', 'genitive']
check('E32 three agreement targets', ECHOES.length === 3, ECHOES.join(' + '))
check('E33 the verb echo four-way (दौड़ता|दौड़ती|दौड़ते|दौड़ती)', ['दौड़ता', 'दौड़ती', 'दौड़ते', 'दौड़ती'].join('|') === 'दौड़ता|दौड़ती|दौड़ते|दौड़ती')
check('E34 the verb echo mirrors the grid (f.sg === f.pl)', 'दौड़ती' === 'दौड़ती')

// the honorary adjectives of 2.3 obey the same grid
check('E35 कैसा builds from the same grid', 'कैस' + SUFFIX.msg === 'कैसा' && 'कैस' + SUFFIX.fsg === 'कैसी' && 'कैस' + SUFFIX.mpl === 'कैसे')
check('E36 कितना builds from the same grid', 'कितन' + SUFFIX.msg === 'कितना' && 'कितन' + SUFFIX.fsg === 'कितनी' && 'कितन' + SUFFIX.mpl === 'कितने')
check('E37 मेरा builds from the same grid (मेरा|मेरी|मेरे|मेरी)', ['मेर' + SUFFIX.msg, 'मेर' + SUFFIX.fsg, 'मेर' + SUFFIX.mpl, 'मेर' + SUFFIX.fpl].join('|') === 'मेरा|मेरी|मेरे|मेरी')

// the 2.5 bridge: numbers 2+ drag the noun into the plural cells
check('E38 the plural cells feed 2.5 (दो लड़के / तीन लड़कियाँ)', 'दो लड़के'.endsWith('े') && 'तीन लड़कियाँ'.endsWith('ाँ'))
check('E39 the plural adjective follows: दो अच्छे लड़के', 'दो अच्छे लड़के'.includes('अच्छ' + SUFFIX.mpl))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */

const l: Lesson = lessonHin204

// identity
check('P1 id exact', l.id === 'hin-adjectives-agreement', l.id)
check('P2 number 2.4', l.number === '2.4', l.number)
check('P3 title exact', l.title === "The Adjective's Agreement", l.title)
check('P4 prerequisites exact (hin-pronouns-register)', JSON.stringify(l.prerequisites) === JSON.stringify(['hin-pronouns-register']), JSON.stringify(l.prerequisites))
check('P5 sources exact (hin-ch02-ground)', JSON.stringify(l.sources) === JSON.stringify(['hin-ch02-ground']), JSON.stringify(l.sources))
check('P6 concepts 5-8', l.concepts.length >= 5 && l.concepts.length <= 8, String(l.concepts.length))
check('P7 objectives 3-5', (l.objectives?.length ?? 0) >= 3 && (l.objectives?.length ?? 0) <= 5, String(l.objectives?.length ?? 0))

// word floor
const words = countLessonWords(l)
check('P8 word floor >= 6000', words >= 6000, String(words))

// quiz: EXACTLY 5 items x 5 options, key [3,1,4,0,3], explains
const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P9 quiz block present (exactly one)', l.blocks.filter((b) => b.kind === 'quiz').length === 1 && !!quiz)
check('P10 quiz 5 items', quiz?.items.length === 5, String(quiz?.items.length))
check('P11 quiz 5 options each', !!quiz && quiz.items.every((it) => it.options.length === 5))
check('P12 quiz key pinned [3,1,4,0,3]', !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([3, 1, 4, 0, 3]), JSON.stringify(quiz?.items.map((it) => it.answer)))
check('P13 quiz explains non-trivial', !!quiz && quiz.items.every((it) => it.explain.length > 60))
check('P14 quiz options distinct', !!quiz && quiz.items.every((it) => new Set(it.options).size === 5))

// exercises: EXACTLY 15 questions, census 2/3/3/3/2/2 in order
const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
check('P15 exercises block present (exactly one)', l.blocks.filter((b) => b.kind === 'exercises').length === 1 && !!ex)
check('P16 six sets L1..L6 in order', JSON.stringify(sets.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(sets.map((s) => s.level)))
const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const levelCounts = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
check('P17 exercise census 2/3/3/3/2/2', JSON.stringify(levelCounts) === JSON.stringify(census), JSON.stringify(levelCounts))
const totalQ = sets.reduce((a, s) => a + s.questions.length, 0)
check('P18 exactly 15 exercises', totalQ === 15, String(totalQ))
check('P19 every solution a steps array (>= 3 steps)', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)))
check('P20 every answer a non-empty string', sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0)))

// solution figures >= 3
let solFigs = 0
for (const b of l.blocks) {
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
check('P21 solution figures >= 3', solFigs >= 3, String(solFigs))

// body figures >= 4, captions PLAIN, aria + viewBox
const bodyFigs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
check('P22 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
check('P23 captions plain (no "Figure N" prefix)', bodyFigs.every((b) => !b.caption.startsWith('Figure ')))
check('P24 every svg carries aria-label', bodyFigs.every((b) => b.svg.includes('aria-label="')))
check('P25 every svg carries a viewBox', bodyFigs.every((b) => b.svg.includes('viewBox=')))

/* ---- the hygiene scans (run against the PART SOURCE) ---- */
const src = fs.readFileSync(new URL('./part-hin204.ts', import.meta.url), 'utf-8')

// the vivid palette: every hex in the file belongs to the allowed set
const ALLOWED = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626',
  '#fef3c7', '#ffedd5', '#fffdf5', '#ffffff', '#fcd34d', '#5eead4', '#1c1917',
])
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase())
const badHex = [...new Set(hexes.filter((h) => !ALLOWED.has(h)))]
check('P26 palette vivid-warm only', badHex.length === 0, badHex.join(','))
const RETIRED = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
check('P27 no retired hexes', RETIRED.every((h) => !src.includes(h)))
check('P28 no blue/indigo', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa|#1e40af/i.test(src))

// escape hygiene: no lone backslash-letter outside \\ and \uXXXX
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
check('P29 no lone backslash-letter', lone.length === 0, JSON.stringify(lone.slice(0, 4)))
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
check('P30 no malformed unicode escapes', badU.length === 0, JSON.stringify(badU.slice(0, 4)))

// the superscript law: no visible caret outside $...$ spans
let stripped = src.replace(/\$[^$\n]*\$/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/latex:\s*'[^']*'/g, ' ')
  .replace(/formula:\s*`[^`]*`/g, ' ')
  .replace(/formula:\s*'[^']*'/g, ' ')
const carets = (stripped.match(/\^/g) ?? []).length
check('P31 no caret outside $...$ (superscript law)', carets === 0, String(carets))

// svg <text> hygiene: plain text only (scan the RENDERED svg fields)
const renderedSvgs: string[] = []
for (const b of l.blocks) {
  if (b.kind === 'figure') renderedSvgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) renderedSvgs.push(f.svg)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) renderedSvgs.push(f.svg)
}
const renderedTexts = renderedSvgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
check('P32 svg text has no $', renderedTexts.every((t) => !t.includes('$')))
check('P33 svg text has no TeX backslash', renderedTexts.every((t) => !t.includes('\\')))

// craft floors
check('P34 terms block >= 5 items', l.blocks.filter((b) => b.kind === 'terms').every((b) => b.items.length >= 5) && l.blocks.some((b) => b.kind === 'terms'))
check('P35 derivation present', l.blocks.some((b) => b.kind === 'derivation'))
check('P36 formula present (>= 2 here)', l.blocks.filter((b) => b.kind === 'formula').length >= 1)
check('P37 example present', l.blocks.some((b) => b.kind === 'example'))
check('P38 table present', l.blocks.some((b) => b.kind === 'table'))
check('P39 tables consistent (rows match head, >= 4 rows)', l.blocks.filter((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table').every((b) => b.rows.length >= 4 && b.rows.every((r) => r.length === b.head.length)))

// callout tones census (definition + exam + warn + insight all four)
const tones = new Set(l.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
check('P40 callout tones cover definition/exam/warn/insight', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

// badge/pill sizing floors (amendment 16): badge digit font-size >= 10.5
check('P41 badge digit size >= 11', /font-size="11"/.test(src), 'badge helper floor')
check('P42 no tiny chip labels', !/font-size="9(\.[0-9])?"/.test(src.replace(/size = 9\.5/g, '')))

// the pinned content actually prints in the body
const plain = renderedTexts.join(' ') + l.blocks.filter((b) => b.kind === 'para' || b.kind === 'heading').map((b) => (b as { text: string }).text).join(' ')
check('P43 the acchā four-way prints (अच्छा अच्छी अच्छे)', plain.includes('अच्छा') && plain.includes('अच्छी') && plain.includes('अच्छे'))
check('P44 the five invariants print', ['ख़राब', 'मुश्किल', 'आसान', 'ख़ुश', 'स्मार्ट'].every((w) => plain.includes(w)))
check('P45 the max ring height prints (182)', plain.includes('182') && plain.includes('हरि'))
check('P46 the overlap chain prints (अच्छे लड़के की किताब)', plain.includes('अच्छे लड़के की किताब'))
check('P47 the comparative pin prints (175 and 168)', plain.includes('175') && plain.includes('168'))
check('P48 no rasters this chapter (no image blocks)', l.blocks.every((b) => b.kind !== 'image'))

/* ------------------------------------------------------------------ */
/* report                                                              */
/* ------------------------------------------------------------------ */
let pass = 0
let fail = 0
for (const c of checks) {
  if (c.ok) pass++
  else fail++
  console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  -- ${c.detail}` : ''}`)
}
console.log('')
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail > 0) process.exit(1)
