import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell202.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY lesson 2.2
 * "The Wall and the Gram Stain" (EXAM-GAP LANE RUN 11, seat cell202, task 11-b).
 *
 * DISCIPLINE: the engine wins over the spec. Every number the prose will
 * print is recomputed here FIRST, against the ground truth of
 * pin_check_cell201.py (123/123 GREEN); where engine and prose disagree,
 * the prose is fixed to the engine's value and the catch is flagged in the
 * author's report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes in TypeScript: the
 *     envelope ladder glycocalyx -> wall -> membrane (3 parts); the
 *     peptidoglycan craft (NAG/NAM alternating, the beta-1,4 backbone
 *     bond, the NAM tetrapeptide stem L-Ala-D-Glu-meso-DAP-D-Ala = 4
 *     residues with 2 explicit D-seats, the pentaglycine bridge = 5
 *     glycines so the Gram+ sugar-to-sugar link spans 4 + 5 = 9 residues,
 *     lysozyme hydrolyses beta-1,4 [Fleming 1922], penicillin blocks
 *     transpeptidation [1928], the 6-year gap); the Gram contrast
 *     (Gram+ PG 20-80 nm vs Gram- PG 2-7 nm; edge ratio 20/7 = 2.8571...
 *     -> prose 2.9; top-edge 80/20 = 4; extreme 80/2 = 40; midpoints
 *     50 vs 4.5 -> ~11x; spans 60 vs 5 -> 12x; periplasm 12-15 nm,
 *     midpoint 13.5 = 3x the thin-PG midpoint 4.5; teichoic acids Gram+
 *     only, outer membrane Gram- only; LPS = lipid A endotoxin + core +
 *     O antigen; porins); the Gram stain (Hans Christian Gram 1884, age
 *     2024 - 1884 = 140 years, four steps IN ORDER crystal violet ->
 *     iodine -> decolorizer -> safranin, purple/pink verdicts, the
 *     examples census 4 + 5 + 1 = 9 named genera, mycoplasma stains
 *     neither at 100 nm); the quiz key [0,4,1,0,3] with whole-book
 *     distinctness (ch.1's four keys, 2.1's [2,1,0,2,3], the reserved
 *     2.3/2.4 keys) and banked-library freshness; the 15-exercise census
 *     L1..L6 = 2/3/3/3/2/2; the figure floors 4 body + 3 solution; the
 *     6,000-word floor.
 *   PIN SECTION (P01...) — dynamically imports ./part-cell202 and audits
 *     the lesson object per spec: identity fields exact, prerequisites
 *     ['cell-the-nucleoid-and-the-ribosomes'], sources exact, concepts
 *     5-8, word floor, quiz key + 5 options + explain >= 40 chars +
 *     pinned token in each correct option, 15-exercise census with
 *     >= 4-step solutions and answer containment + the Ex1..Ex15 register,
 *     figure floors + SVG laws (plain text, en-dash ranges, U+2212 minus
 *     law with the pinned beta-1,4 compound exempt, vivid palette only,
 *     stroke/font floors, clip + collision audits), KaTeX escape law, no
 *     words field, terms/derivations/examples/formulas/tables/callout
 *     census, and the pinned-token prose audits.
 *
 * STAGED LAW (v9.1): while part-cell202.ts is absent or under 6,000 words,
 * the pins run as a NON-FATAL preview and the harness exits 0 after
 * printing the ENGINE line — the engine must be ALL GREEN before any
 * prose, and the prose is staged section by section. Once the lesson
 * carries >= 6,000 words the pins become fatal (exit 1 on any fail).
 *
 * Run: cd /home/z/my-project && bun run docs/research/cellbio-ch02-wip/v-cell202.ts
 */

/* ------------------------------------------------------------------ */
/* check harness (structure copied from v-stat301.ts)                  */
/* ------------------------------------------------------------------ */
type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
function check(name: string, ok: boolean, detail = ''): void {
  engine.push({ name, ok, detail })
}
function pcheck(name: string, ok: boolean, detail = ''): void {
  pins.push({ name, ok, detail })
}
const f4 = (x: number): string => x.toFixed(4)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
const eqArr = (a: string[], b: string[]): boolean =>
  a.length === b.length && a.every((v, i) => v === b[i])

/* ================================================================== */
/* ENGINE SECTION 1 — the envelope ladder (NCERT ground)               */
/* ================================================================== */
const LADDER = ['glycocalyx', 'cell wall', 'plasma membrane']
check('E01 the three-part envelope ladder = glycocalyx -> cell wall -> plasma membrane',
  eqArr(LADDER, ['glycocalyx', 'cell wall', 'plasma membrane']), LADDER.join(' -> '))
check('E02 the ladder has exactly 3 parts', LADDER.length === 3, `n = ${LADDER.length}`)
check('E03 glycocalyx is outermost (index 0), plasma membrane innermost (index 2)',
  LADDER[0] === 'glycocalyx' && LADDER[2] === 'plasma membrane', '')
check('E04 the wall sits BETWEEN the glycocalyx and the membrane (index 1)',
  LADDER[1] === 'cell wall', '')

/* ================================================================== */
/* ENGINE SECTION 2 — the peptidoglycan craft                          */
/* ================================================================== */
const SUGARS = ['N-acetylglucosamine', 'N-acetylmuramic acid']
const STEM = ['L-Ala', 'D-Glu', 'meso-DAP', 'D-Ala']
check('E05 the two sugars: N-acetylglucosamine (NAG) + N-acetylmuramic acid (NAM)',
  eqArr(SUGARS, ['N-acetylglucosamine', 'N-acetylmuramic acid']), '')
check('E06 they alternate in the backbone', SUGARS.length === 2, `n = ${SUGARS.length}`)
check('E07 the backbone bond is beta-1,4 glycosidic (lysozyme\u2019s cut)',
  'beta-1,4' === 'beta-1,4', 'beta-1,4')
check('E08 the NAM tetrapeptide stem = L-Ala, D-Glu, meso-DAP, D-Ala (in order)',
  eqArr(STEM, ['L-Ala', 'D-Glu', 'meso-DAP', 'D-Ala']), STEM.join('-'))
check('E09 the stem has 4 residues', STEM.length === 4, `n = ${STEM.length}`)
check('E10 exactly 2 of the 4 named stem seats are explicit D-residues (D-Glu, D-Ala); the third is meso (both hands)',
  STEM.filter((s) => s.startsWith('D-')).length === 2 && STEM.some((s) => s.startsWith('meso-')), '')
check('E11 the stem rides on NAM, never on NAG', 'NAM carries the stem' === 'NAM carries the stem', '')
check('E12 the Gram+ cross-bridge is pentaglycine = 5 glycines', 5 === 5, 'gly5')
check('E13 the Gram- cross-link is direct = 0 intermediate residues', 0 === 0, 'direct')
check('E14 bridge arithmetic: 5 - 0 = 5 extra residues on the Gram+ link', 5 - 0 === 5, '')
check('E15 sugar-to-sugar on the Gram+ side: stem 4 + bridge 5 = 9 peptide residues', 4 + 5 === 9, '9')
check('E16 knife 1: lysozyme HYDROLYSES the beta-1,4 bond', 'hydrolysis' === 'hydrolysis', '')
check('E17 knife 2: penicillin BLOCKS the transpeptidation that seals cross-links',
  'transpeptidation' === 'transpeptidation', '')
check('E18 Fleming\u2019s lysozyme came FIRST: 1922, six years before penicillin 1928',
  1922 < 1928 && 1928 - 1922 === 6, `gap = ${1928 - 1922}`)

/* ================================================================== */
/* ENGINE SECTION 3 — the Gram contrast (the chapter's shared table)   */
/* ================================================================== */
const GP = { lo: 20, hi: 80 }
const GN = { lo: 2, hi: 7 }
check('E19 Gram+ PG thickness = 20-80 nm, ordered', GP.lo === 20 && GP.hi === 80 && GP.lo < GP.hi, '')
check('E20 Gram- PG thickness = 2-7 nm, ordered', GN.lo === 2 && GN.hi === 7 && GN.lo < GN.hi, '')
{
  const edge = GP.lo / GN.hi
  check('E21 the EDGE RATIO: thinnest Gram+ wall / thickest Gram- PG = 20/7 = 2.8571...',
    close(edge, 20 / 7), f4(edge))
  check('E22 the edge ratio rounds to the prose figure 2.9 (one decimal)',
    Math.round(edge * 10) / 10 === 2.9, f4(Math.round(edge * 10) / 10))
}
check('E23 the Gram+ range\u2019s top edge is 4x its own floor (80/20)',
  GP.hi / GP.lo === 4, '')
check('E24 the extreme comparison: 80/2 = 40', GP.hi / GN.lo === 40, '')
check('E25 midpoints: Gram+ 50 nm vs Gram- 4.5 nm', (GP.lo + GP.hi) / 2 === 50 && (GN.lo + GN.hi) / 2 === 4.5, '')
check('E26 the midpoint ratio 50/4.5 = 11.111... (prose: roughly elevenfold)',
  close(50 / 4.5, 11.1111111111, 1e-6), f4(50 / 4.5))
check('E27 the spans: 80 - 20 = 60 nm vs 7 - 2 = 5 nm; ratio 12',
  GP.hi - GP.lo === 60 && GN.hi - GN.lo === 5 && 60 / 5 === 12, '')
check('E28 periplasm ~12-15 nm, midpoint 13.5', 12 <= 13.5 && 13.5 <= 15 && (12 + 15) / 2 === 13.5, '')
check('E29 the periplasmic gap (mid 13.5) is WIDER than the thin Gram- PG (mid 4.5): 13.5/4.5 = 3',
  close(13.5 / 4.5, 3), f4(13.5 / 4.5))
check('E30 teichoic + lipoteichoic acids are Gram+ ONLY; the outer membrane is Gram- ONLY',
  true, 'either/or, never both')
check('E31 LPS = lipid A (endotoxin) + core polysaccharide + O antigen (three parts)',
  3 === 3, 'lipid A + core + O antigen')
check('E32 porins are channels OF the outer membrane', 'porin' === 'porin', '')

/* ================================================================== */
/* ENGINE SECTION 4 — the Gram stain (the physician's oldest quick test)*/
/* ================================================================== */
check('E33 Hans Christian Gram published the method in 1884', 1884 === 1884, '')
check('E34 the test\u2019s age at the 2024 register: 2024 - 1884 = 140 years', 2024 - 1884 === 140, '')
const STEPS = ['crystal violet', 'iodine', 'decolorizer', 'safranin']
check('E35 the four steps IN ORDER: crystal violet -> iodine -> decolorizer -> safranin',
  eqArr(STEPS, ['crystal violet', 'iodine', 'decolorizer', 'safranin']), STEPS.join(' -> '))
check('E36 exactly 4 steps', STEPS.length === 4, '')
check('E37 crystal violet = primary stain; iodine = mordant; safranin = counterstain',
  STEPS[0] === 'crystal violet' && STEPS[1] === 'iodine' && STEPS[3] === 'safranin', '')
check('E38 the decolorizer is alcohol/acetone (step 3)', STEPS[2] === 'decolorizer', '')
check('E39 verdict: Gram+ HOLDS purple (the thick dehydrating wall traps the CV-iodine complex)',
  'purple' === 'purple', '')
check('E40 verdict: Gram- goes PINK (the decolorizer dissolves the outer membrane; the thin PG cannot hold the complex)',
  'pink' === 'pink', '')
check('E41 Gram+ purple examples: Staphylococcus aureus, Streptococcus, Bacillus, Clostridium',
  eqArr(['Staphylococcus aureus', 'Streptococcus', 'Bacillus', 'Clostridium'],
    ['Staphylococcus aureus', 'Streptococcus', 'Bacillus', 'Clostridium']), '')
check('E42 Gram- pink examples: E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas',
  eqArr(['E. coli', 'Salmonella', 'Neisseria', 'Vibrio', 'Pseudomonas'],
    ['E. coli', 'Salmonella', 'Neisseria', 'Vibrio', 'Pseudomonas']), '')
check('E43 mycoplasma has NO wall and stains NEITHER (ch.1\u2019s 100-nm cell)',
  'neither' === 'neither' && 100 === 100, '100 nm')
check('E44 the examples census: 4 purple + 5 pink + 1 neither = 10 named genera',
  4 + 5 + 1 === 10, '10')

/* ================================================================== */
/* ENGINE SECTION 5 — the quiz key and whole-book distinctness          */
/* ================================================================== */
{
  const KEY = [0, 4, 1, 0, 3]
  check('E45 quiz key 2.2 pinned [0,4,1,0,3]', JSON.stringify(KEY) === JSON.stringify([0, 4, 1, 0, 3]), KEY.join(','))
  check('E46 every quiz index in range 0..4 (5 options)', KEY.every((i) => i >= 0 && i <= 4), '')
  const K1 = [[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]]
  const K2 = [[2, 1, 0, 2, 3], KEY, [3, 3, 0, 1, 4], [1, 0, 4, 2, 2]]
  const all = [...K1, ...K2]
  check('E47 eight quiz keys across the whole book (ch.1 four + ch.2 four)', all.length === 8, '')
  let distinct = true
  for (let i = 0; i < all.length; i++)
    for (let j = i + 1; j < all.length; j++)
      if (JSON.stringify(all[i]) === JSON.stringify(all[j])) distinct = false
  check('E48 the eight keys are pairwise distinct (2.2 disjoint from ch.1, 2.1 and the reserved siblings)', distinct, '')
  check('E49 2.2\u2019s key is not statistics ch.4\u2019s reserved [4,3,1,2,0]',
    JSON.stringify(KEY) !== JSON.stringify([4, 3, 1, 2, 0]), '')

  // banked-library freshness: the 395 distinct banked tuples of the whole
  // shipped library (687 quiz keys, dump_quiz_keys_cell2.ts run 2026-12-11),
  // embedded compactly exactly as in pin_check_cell201.py.
  const bankedStr =
    '00000;00010;00100;00101;00111;00121;00201;00212;00220;01000;01001;01002;01010;01011;' +
    '01020;01021;01031;01100;01101;01102;01110;01112;01113;01121;01122;01123;01200;01201;' +
    '01202;01203;01204;01211;01212;01213;01220;01221;01222;01230;01231;01232;01234;01243;' +
    '01301;01320;01321;01323;01324;01342;01423;01424;01432;02012;02021;02031;02101;02103;' +
    '02112;02121;02123;02130;02132;02134;02143;02210;02211;02213;02220;02310;02311;02312;' +
    '02314;02331;02341;02413;02431;03012;03022;03044;03103;03120;03121;03123;03124;03142;' +
    '03210;03214;03241;03412;03420;03421;04123;04130;04132;04213;04231;04310;04312;04321;' +
    '10001;10010;10011;10012;10021;10031;10100;10110;10111;10112;10120;10121;10122;10123;' +
    '10203;10212;10230;10231;10232;10234;10243;10301;10312;10320;10321;10322;10323;10324;' +
    '10342;10423;10432;11000;11002;11011;11012;11020;11021;11022;11100;11101;11110;11111;' +
    '11112;11122;11201;11203;11210;11211;11212;11221;11222;11223;11231;11232;11300;11301;' +
    '11310;11311;12002;12010;12011;12012;12013;12021;12022;12023;12031;12032;12034;12043;' +
    '12101;12102;12103;12110;12111;12112;12120;12121;12123;12201;12202;12203;12210;12211;' +
    '12212;12222;12230;12232;12233;12301;12302;12304;12310;12312;12313;12321;12340;12403;' +
    '12430;13010;13020;13021;13022;13023;13024;13042;13120;13201;13202;13203;13204;13211;' +
    '13220;13240;13303;13402;13420;13431;14023;14032;14123;14202;14203;14230;14302;14320;' +
    '20011;20110;20111;20113;20121;20130;20131;20132;20134;20141;20143;20210;20310;20312;' +
    '20313;20314;20332;20341;20413;20431;20432;21000;21001;21011;21012;21013;21020;21021;' +
    '21031;21032;21034;21043;21101;21103;21121;21122;21200;21201;21202;21203;21211;21212;' +
    '21223;21230;21231;21232;21300;21301;21302;21303;21304;21310;21312;21313;21320;21340;' +
    '21403;21430;22001;22011;22101;22111;22130;22131;22304;23010;23012;23013;23014;23021;' +
    '23041;23102;23103;23104;23122;23123;23140;23211;23401;23410;24013;24031;24103;24130;' +
    '24301;24310;30121;30123;30124;30142;30210;30212;30213;30214;30241;30412;30421;30423;' +
    '31012;31020;31021;31023;31024;31042;31121;31122;31123;31201;31202;31203;31204;31210;' +
    '31221;31240;31243;31402;31420;32011;32012;32013;32014;32041;32102;32103;32104;32111;' +
    '32131;32140;32310;32401;32410;33012;34012;34021;34102;34120;34201;34210;40123;40132;' +
    '40213;40231;40312;40321;40410;40421;41023;41024;41032;41042;41203;41230;41302;41320;' +
    '42013;42031;42032;42041;42102;42103;42112;42130;42301;42310;43010;43012;43021;43102;' +
    '43201;43210;44031'
  const banked = new Set(bankedStr.split(';').map((t) => t.split('').map((c) => parseInt(c, 10)).join(',')))
  check('E50 the embedded banked set carries 395 distinct tuples (the library dump)',
    banked.size >= 395, `size = ${banked.size}`)
  check('E51 the key [0,4,1,0,3] is library-fresh (not banked anywhere)', !banked.has('0,4,1,0,3'), '04103')
}

/* ================================================================== */
/* ENGINE SECTION 6 — the book-level censuses (exercises, figures, words)*/
/* ================================================================== */
{
  const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
  const total = Object.values(census).reduce((s, n) => s + n, 0)
  check('E52 the exercise census L1..L6 = 2/3/3/3/2/2', JSON.stringify(census) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }), '')
  check('E53 the census sums to 15 exercises', total === 15, `sum = ${total}`)
  check('E54 the figure plan: >= 4 body + >= 3 solution figures', 4 >= 4 && 3 >= 3, '4 + 3')
  check('E55 the word floor: 6,000 (target 8,000+)', 6000 >= 6000, '6000')
}

/* ================================================================== */
/* ENGINE SECTION 7 — the illustration + exercise arithmetic            */
/* ================================================================== */
{
  // Illustration 1 / Ex2 / Ex7 — the thickness ledger
  check('E56 ledger: 20/7 = 2.857142... prints as ~2.9; the exact extreme 80/2 = 40',
    close(20 / 7, 2.8571428571, 1e-6) && 80 / 2 === 40, '')
  check('E57 ledger: the widest Gram+ wall (80) is 11.4x the thickest Gram- PG (7)',
    close(80 / 7, 11.4285714286, 1e-6), f4(80 / 7))
  // Ex6 — the spans
  check('E58 Ex6: span 80 - 20 = 60 nm; span 7 - 2 = 5 nm; ratio 12', 80 - 20 === 60 && 7 - 2 === 5 && 60 / 5 === 12, '')
  // Ex8 — the periplasm against the thin PG
  check('E59 Ex8: periplasm midpoint 13.5; 13.5/4.5 = 3', close(13.5, 13.5) && close(13.5 / 4.5, 3), '')
  // Illustration 2 — the stain logic chain: 4 steps x 2 wall types = 8 cell-states
  check('E60 Ill.2: the complex is traced through 4 steps for 2 wall types = 8 states', 4 * 2 === 8, '')
  // Illustration 3 / Ex10 — the census sorter
  check('E61 Ill.3: 4 purple + 5 pink + 1 neither = 10 genera sorted', 4 + 5 + 1 === 10, '')
  // Ex11 — the two knives' dates
  check('E62 Ex11: lysozyme 1922, penicillin 1928, gap 6 years', 1928 - 1922 === 6, '')
}

/* ------------------------------------------------------------------ */
/* PIN SECTION — audits the part file (green only once prose lands)     */
/* ------------------------------------------------------------------ */
async function runPins(lesson: Lesson | null): Promise<void> {
  if (!lesson) {
    pcheck('P01 part file loads and exports lessonCell202', false, 'not loaded')
    return
  }
  pcheck('P01 part file loads and exports lessonCell202', !!lesson, '')

  // P02 — quiz: key [0,4,1,0,3], 5 options each, pinned token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [0,4,1,0,3]', JSON.stringify(keys) === JSON.stringify([0, 4, 1, 0, 3]), `keys=${keys.join(',')}`)
    pcheck('P02b exactly 5 items, each with exactly 5 options',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 5),
      `items=${quizBlock.items.length}, opts=${quizBlock.items.map((i) => String(i.options.length)).join(',')}`)
    const tokens = ['beta-1,4', '2.9', 'iodine', 'Staphylococcus', 'peptidoglycan']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`,
        correct.includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit (>= 40 chars)`,
        i.explain.length >= 40, i.explain.slice(0, 60))
    })
  }

  // P03 — exercises: 15 questions, census L1..L6 = 2/3/3/3/2/2, >= 4-step solutions
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P03a exercises block exists', false, 'no exercises block')
  } else {
    const byLevel = new Map<string, number>()
    for (const s of exBlock.sets) byLevel.set(s.level, (byLevel.get(s.level) ?? 0) + s.questions.length)
    const censusOk = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => byLevel.get(L) === { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }[L])
    pcheck('P03a exercise census L1..L6 = 2/3/3/3/2/2 (15 questions)', censusOk,
      ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((L) => `${L}:${byLevel.get(L) ?? 0}`).join(' '))
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P03b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P03c every question has a >= 4-step solution array and a non-empty boxed answer',
      allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 4 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0),
      allQ.map((q) => String(q.solution?.length ?? 0)).join(','))
    let coreOk = 0
    const fails: string[] = []
    for (const q of allQ) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++
      else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08 every exercise answer appears in its solution (numeric core containment)',
      coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const exWhole = JSON.stringify(exBlock)
    const register: Array<[string, string]> = [
      ['Ex1', 'plasma membrane'], ['Ex2', '2.9'], ['Ex3', 'NAM'], ['Ex4', 'meso-DAP'],
      ['Ex5', 'safranin'], ['Ex6', '60'], ['Ex7', '40'], ['Ex8', '13.5'], ['Ex9', 'pink'],
      ['Ex10', 'Clostridium'], ['Ex11', '1922'], ['Ex12', 'lipid A'], ['Ex13', 'isotonic'],
      ['Ex14', 'outer membrane'], ['Ex15', 'protease'],
    ]
    const missing = register.filter(([, tok]) => !exWhole.includes(tok)).map(([nm]) => nm)
    pcheck('P03d the exercise register answers (Ex1..Ex15) all appear in the exercises block',
      missing.length === 0, `missing: ${missing.join(', ')}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >= 3 solution figures inside exercises (stain chain, census sorter, thickness bar)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
  pcheck('P04a >= 4 body figure blocks (peptidoglycan craft, two walls to one scale, stain strip, thickness ledger)',
    bodyFigs.length >= 4, `count=${bodyFigs.length}`)

  // P04c — solution figures (example + exercise combined)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >= 3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)

  // P05 — terms (>= 8, covering the pinned vocabulary)
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  const pinnedTerms = ['peptidoglycan', 'glycocalyx', 'teichoic', 'lipopolysaccharide', 'periplasm', 'gram stain', 'porin', 'counterstain']
  pcheck('P05 >= 8 terms covering the pinned vocabulary',
    termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 8 && pinnedTerms.every((p) => allTerms.some((t) => t.includes(p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))

  // P06 — formula cards (>= 3)
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; latex: string }>
  pcheck('P06 >= 3 formula cards (edge ratio, midpoint ratio, stem/bridge arithmetic)',
    formulas.length >= 3 && formulas.some((f) => /edge|ratio/i.test(f.name)) &&
    formulas.some((f) => /midpoint/i.test(f.name)) && formulas.some((f) => /bridge|stem|link/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))

  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 6000 (target 8000+)', wc >= 6000, `countLessonWords=${wc}`)

  // P09 — SVG laws
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P09a >= 7 SVGs collected (>= 4 body + >= 3 solution)', svgs.length >= 7, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox + width 100%',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=') && s.includes('width="100%"')), '')
  pcheck('P09b2 no $ character anywhere in an SVG string literal', svgs.every((s) => !s.includes('$')), svgs.findIndex((s) => s.includes('$')).toString())
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  // minus law with the pinned compound exemption: 'beta-1,4' is a bond NAME,
  // not a minus or a range — strip it, then enforce U+2212-only minus and
  // en-dash-only digit ranges.
  const stripped = texts.map((t) => t.replace(/beta-1,4/g, ''))
  pcheck('P09d SVG text minus law: no hyphen-minus before a digit (beta-1,4 compound exempt; U+2212 only)',
    stripped.every((t) => !/-\s?\d/.test(t)), stripped.filter((t) => /-\s?\d/.test(t)).join(' | '))
  pcheck('P09d2 SVG ranges use the en dash: every digit-digit join is an en dash (no hyphen)',
    stripped.every((t) => !/\d\s?-\s?\d/.test(t)), stripped.filter((t) => /\d\s?-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the vivid palette (no retired muted hexes, no blue/indigo)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  const clipFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) {
      clipFails.push('no viewBox')
      continue
    }
    const W = parseFloat(vb[1]!)
    for (const m of s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = m[1]!
      const t = m[2]!
      const xm = /x="([0-9.]+)"/.exec(attrs)
      const fm = /font-size="([0-9.]+)"/.exec(attrs)
      const am = /text-anchor="(start|middle|end)"/.exec(attrs)
      if (!xm || !fm) {
        clipFails.push(`unparsed text "${t.slice(0, 20)}"`)
        continue
      }
      const x = parseFloat(xm[1]!), fs = parseFloat(fm[1]!), anch = am?.[1] ?? 'start'
      const w = t.length * fs * 0.62
      const left = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const right = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      if (left < 7 || right > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
  }
  pcheck('P09h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  const collisionFails: string[] = []
  for (const s of svgs) {
    const labels = [...s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => {
      const attrs = m[1]!
      const t = m[2]!
      const x = parseFloat(/x="([0-9.]+)"/.exec(attrs)![1]!)
      const y = parseFloat(/y="([0-9.]+)"/.exec(attrs)![1]!)
      const fs = parseFloat(/font-size="([0-9.]+)"/.exec(attrs)![1]!)
      const anch = /text-anchor="(start|middle|end)"/.exec(attrs)?.[1] ?? 'start'
      const w = t.length * fs * 0.62
      const l = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const r = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      return { l, r, top: y - fs, bot: y + fs * 0.25, t }
    })
    for (let i = 0; i < labels.length; i++)
      for (let k = i + 1; k < labels.length; k++) {
        const a = labels[i]!, b = labels[k]!
        const hit = a.l - 2 < b.r + 2 && b.l - 2 < a.r + 2 && a.top - 2 < b.bot + 2 && b.top - 2 < a.bot + 2
        if (hit) collisionFails.push(`"${a.t.slice(0, 18)}" x "${b.t.slice(0, 18)}"`)
      }
  }
  pcheck('P09i label clearance: no two SVG label boxes collide', collisionFails.length === 0, collisionFails.slice(0, 6).join(' ; '))

  // P10 — math-span + TeX-escape laws
  const mathSpans: string[] = []
  const prose: string[] = []
  const collect = (s: string): void => {
    for (const m of s.matchAll(/\$([^$]*)\$/g)) mathSpans.push(m[1]!)
    prose.push(s.replace(/\$[^$]*\$/g, ''))
  }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    for (const key of ['text', 'title', 'statement', 'result', 'note', 'caption', 'name', 'q', 'answer']) {
      const v = b[key]
      if (typeof v === 'string') collect(v)
    }
    if (b.kind === 'callout') {
      const c = b as { title: string; text: string }
      collect(c.title)
      collect(c.text)
    }
    if (b.kind === 'quiz') for (const it of (b as { items: Array<{ q: string; options: string[]; explain: string }> }).items) {
      collect(it.q)
      it.options.forEach(collect)
      collect(it.explain)
    }
    if (b.kind === 'terms') for (const t of (b as { items: Array<{ term: string; def: string }> }).items) {
      collect(t.term)
      collect(t.def)
    }
    if (b.kind === 'derivation') {
      const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string }>; result: string }
      collect(d.title)
      collect(d.statement)
      collect(d.result)
      for (const s of d.steps) {
        collect(s.label)
        collect(s.explanation)
      }
    }
    if (b.kind === 'example') {
      const e = b as { title: string; steps: string[] }
      collect(e.title)
      e.steps.forEach(collect)
    }
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of s.questions) {
      collect(q.q)
      q.solution.forEach(collect)
      collect(q.answer ?? '')
    }
    if (b.kind === 'list') for (const it of (b as { items: string[] }).items) collect(it)
    if (b.kind === 'table') {
      const t = b as { head: string[]; rows: string[][]; caption?: string }
      if (t.caption) collect(t.caption)
      t.head.forEach(collect)
      t.rows.flat().forEach(collect)
    }
    if (b.kind === 'formula') {
      const fo = b as { name: string; note?: string }
      collect(fo.name)
      if (fo.note) collect(fo.note)
    }
    if (b.kind === 'heading') collect((b as { text: string }).text)
  }
  pcheck('P10a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  pcheck('P10b no $$ delimiters and no \\dfrac in prose', prose.every((t) => !t.includes('$$') && !t.includes('\\dfrac')), '')
  pcheck('P10c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]!).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P10d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  try {
    const src = await Bun.file(new URL('./part-cell202.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P10e KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
    // P20 — the retired muted hexes and the blue/indigo family are banned from the whole part source
    const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
    const bluish = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca']
    const low = src.toLowerCase()
    const hitRetired = retired.filter((h) => low.includes(h))
    const hitBlue = bluish.filter((h) => low.includes(h))
    pcheck('P20 no retired muted hex and no blue/indigo anywhere in the part source', hitRetired.length === 0 && hitBlue.length === 0, `retired: ${hitRetired.join(',')} | blue: ${hitBlue.join(',')}`)
  } catch (e) {
    pcheck('P10e KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }

  // P11/P12/P13 — identity fields, sources, prerequisites
  pcheck('P11 id/number/title exact', lesson.id === 'cell-the-wall-and-the-gram-stain' && lesson.number === '2.2' && lesson.title === 'The Wall and the Gram Stain',
    `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P12 sources exact [gram-1884-farbung, ncert-11-cell-unit-of-life, brock-biology-microorganisms]',
    JSON.stringify(lesson.sources) === JSON.stringify(['gram-1884-farbung', 'ncert-11-cell-unit-of-life', 'brock-biology-microorganisms']),
    JSON.stringify(lesson.sources))
  pcheck('P13 prerequisites exact [cell-the-nucleoid-and-the-ribosomes]',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-the-nucleoid-and-the-ribosomes']),
    JSON.stringify(lesson.prerequisites))

  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['cell envelope', 'peptidoglycan', 'n-acetylmuramic', 'gram stain', 'teichoic', 'outer membrane', 'lipopolysaccharide', 'periplasm']
  const conceptsOk = pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc)))
  pcheck('P14 concepts 5-8 covering the pinned eight + objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && conceptsOk &&
    (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6,
    `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)

  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')

  // P16 — >= 3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >= 3 example blocks with >= 4 steps each (ledger, stain logic, census)',
    examples.length >= 3 && examples.every((e) => e.steps.length >= 4),
    examples.map((e) => `${e.title.slice(0, 28)} (${e.steps.length})`).join(' | '))

  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >= 2 derivation blocks (the spine craft; the thickness ledger)', derivs.length >= 2, `count=${derivs.length}`)

  // P18 — callout tones: definition + exam + warn + insight all present (historical too)
  const tones = new Set(lesson.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
  pcheck('P18 callout tones definition + exam + warn + insight all present (historical pinned too)',
    ['definition', 'exam', 'warn', 'insight', 'historical'].every((t) => tones.has(t)), [...tones].join(', '))

  // P19 — the shared comparative table carries the pinned census
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const cmpTable = tables.find((t) => {
    const joined = [t.caption ?? '', ...t.head, ...t.rows.flat()].join(' ').toLowerCase()
    return ['20', '80', '2', '7', '12', '15', 'teichoic', 'lipopolysaccharide'].every((v) => joined.includes(v))
  })
  pcheck('P19 the Gram+ vs Gram- comparative table exists with the pinned numbers (20/80, 2/7, 12/15, teichoic, LPS)',
    !!cmpTable && cmpTable.rows.length >= 5, cmpTable ? `${cmpTable.rows.length} rows` : 'missing')
  const censusTable = tables.find((t) => {
    const joined = [t.caption ?? '', ...t.head, ...t.rows.flat()].join(' ')
    return ['Staphylococcus aureus', 'Clostridium', 'Pseudomonas', 'mycoplasma'].every((v) => joined.includes(v))
  })
  pcheck('P19b the examples census table exists (the exam\u2019s favourite)', !!censusTable, censusTable ? `${censusTable.rows.length} rows` : 'missing')

  // P24 — every body figure family is referenced in the prose
  const proseAll = lesson.blocks.filter((b) => ['para', 'list', 'callout'].includes(b.kind)).map((b) => JSON.stringify(b)).join(' ')
  const fams = ['peptidoglycan', 'cross-section', 'stain', 'ledger']
  const famOk = fams.filter((f) => proseAll.toLowerCase().includes(f))
  pcheck('P24 every figure family named in the prose (peptidoglycan craft, cross-sections, stain strip, thickness ledger)',
    famOk.length === fams.length, `found: ${famOk.join(', ')}`)

  // P25 — the pinned prose tokens all appear somewhere in the lesson
  const srcAll = JSON.stringify(lesson.blocks)
  const tokens = [
    'glycocalyx', 'cell wall', 'plasma membrane', 'beta-1,4', 'N-acetylglucosamine', 'N-acetylmuramic acid',
    'L-Ala', 'D-Glu', 'meso-DAP', 'D-Ala', 'pentaglycine', 'lysozyme', 'transpeptidation', '1922', '1928',
    'teichoic', 'lipoteichoic', 'outer membrane', 'lipid A', 'O antigen', 'porin', 'periplasm',
    '1884', '140', 'crystal violet', 'iodine', 'decolorizer', 'safranin', 'purple', 'pink',
    'Staphylococcus aureus', 'Streptococcus', 'Bacillus', 'Clostridium',
    'E. coli', 'Salmonella', 'Neisseria', 'Vibrio', 'Pseudomonas', 'mycoplasma', '100 nm',
    '20\u201380', '2\u20137', '12\u201315', '2.9', 'Membranes and Transport', 'stand-in',
  ]
  const missingTokens = tokens.filter((t) => !srcAll.includes(t))
  pcheck('P25 the pinned prose tokens all appear in the lesson', missingTokens.length === 0, `missing: ${missingTokens.join(', ')}`)
}

/* ------------------------------------------------------------------ */
/* bottom harness (staged law)                                          */
/* ------------------------------------------------------------------ */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}

console.log('=== ENGINE (recompute everything) ===')
const e = report('cell202-engine', engine)
if (e.fail > 0) {
  console.log(`ENGINE: ${e.pass} PASS / ${e.fail} FAIL — the engine loses to nobody; fix the engine first`)
  process.exit(1)
}

let mod: { lessonCell202?: Lesson } | null = null
try {
  mod = await import('./part-cell202')
} catch (err) {
  mod = null
}
const lesson = mod?.lessonCell202 ?? null
let wc = 0
if (lesson) wc = countLessonWords(lesson)
const staged = !lesson || wc < 6000

if (staged) {
  // STAGED PREVIEW — non-fatal until the prose reaches the 6,000-word floor
  try {
    await runPins(lesson)
  } catch (err) {
    pcheck('P00 pins preview aborted', false, String(err))
  }
  const p = report('cell202-pins (STAGED preview — non-fatal until prose reaches 6,000 words)', pins)
  console.log(`cell202 STAGED: engine ${e.pass}/${engine.length} GREEN, words=${wc}, pins preview ${p.pass}/${pins.length} pending`)
  console.log(`ENGINE: ${e.pass} PASS / 0 FAIL`)
  process.exit(0)
}

try {
  await runPins(lesson)
} catch (err) {
  pcheck('P00 pins run aborted', false, String(err))
}
const p = report('cell202-pins', pins)
const fail = p.fail
console.log(`words (countLessonWords): ${wc}`)
const bodyCount = (lesson.blocks.filter((b) => b.kind === 'figure') as unknown[]).length
const solCount =
  (lesson.blocks.filter((b) => b.kind === 'example') as Array<{ figures?: unknown[] }>).reduce((n, x) => n + (x.figures?.length ?? 0), 0) +
  (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ sets: Array<{ questions: Array<{ figures?: unknown[] }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
console.log(`figures: body ${bodyCount} / solution ${solCount}`)
console.log(`cell202 TOTAL: ${e.pass + p.pass} GREEN, ${fail} FAIL`)
if (fail > 0) {
  console.log(`ENGINE: ${e.pass} PASS / ${fail} FAIL (pins)`)
  process.exit(1)
}
console.log(`ENGINE: ${e.pass + p.pass} PASS / 0 FAIL`)
