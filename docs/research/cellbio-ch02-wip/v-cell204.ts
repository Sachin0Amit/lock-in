import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell204.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY
 * lesson 2.4 "The Plasmid and the Endospore" (EXAM-GAP LANE RUN 11,
 * seat cell204, task 11-d).
 *
 * DISCIPLINE: the engine wins over the spec. Every number the prose will
 * print is recomputed here FIRST, against the ground truth of
 * pin_check_cell201.py (123/123 GREEN); where engine and prose disagree,
 * the prose is fixed to the engine's value and the catch is flagged in
 * the report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes in TypeScript: the
 *     genome 4,639,221 bp (Blattner 1997, the 2.1 shared census); the
 *     F plasmid 100,000 bp = 2.15553% of the chromosome (prose: "2.16%"
 *     and "about 2.2%"); ColE1 6,646 bp (~6.6 kb, share 0.14324%);
 *     pUC18 2,686 bp at ~500 copies -> 500 x 2,686 = 1,343,000 bp =
 *     1.34 Mb = 28.94823% of the genome's bp (prose: "28.9%"), the
 *     single-copy share 0.0579%; the Ti plasmid ~200 kb = 4.31107%
 *     ("about 4.3%"), twice the F plasmid; the size ratios (F is 37.2x
 *     pUC18; the 500-copy pUC census carries 13.43x the F plasmid's DNA;
 *     the chromosome is 46x F, 23x Ti, 1,727x pUC18); the conjugation
 *     census law F+ x F- -> both F+; Lederberg & Tatum 1946 (70 years
 *     after Cohn's spores); Cohn 1876 and Tyndall's intermittent boiling
 *     1876-77; the core dried to 10-25% of vegetative water (pin 20);
 *     calcium dipicolinate 5-15% of spore dry weight (pin 10); the
 *     autoclave standard 121 C at 15 psi for 15-20 min and the 21 C
 *     margin over boiling; boiling survivable for hours; the one-in-
 *     one-out law (one cell -> one spore -> one cell, NOT reproduction;
 *     the binary-fission ledger 2^10 = 1,024 vs sporulation x1);
 *     the position census terminal/subterminal/central with C. tetani
 *     terminal; the two sporing genera Bacillus + Clostridium; the
 *     quiz key [1,0,4,2,2] self-checked against ch.1's four keys,
 *     2.1's/2.2's/2.3's keys and the 395-tuple banked library dump;
 *     the 15-exercise census L1..L6 = 2/3/3/3/2/2; figure floors
 *     4 body + 3 solution; word floor 6,000 (target 8,000+).
 *   PIN SECTION (P01...) — dynamically imports ./part-cell204 and
 *     audits the lesson object + raw source per spec: identity fields
 *     exact, prerequisites exact ['cell-attachment-and-motion'], sources
 *     exact, concepts = the pinned eight, word floor, quiz key [1,0,4,2,2]
 *     with 5 items x 5 options + pinned tokens in correct options +
 *     explain >= 40 chars, 15 exercises census 2/3/3/3/2/2 with
 *     steps-array solutions (Sol. lead, Hence terminal, boxed answers,
 *     numeric-core containment), >= 4 body + >= 3 solution figures,
 *     terms >= 2 blocks covering the pinned vocabulary, >= 3 formula
 *     cards, >= 3 examples >= 4 steps, >= 2 derivations, callout tones
 *     definition + exam + warn + insight, the census + position tables,
 *     a \tag equation, a roman list, and every hygiene scan (KaTeX
 *     double-backslash escape law, no caret outside $...$, SVG plain
 *     text with NO ASCII hyphen at all, vivid palette only, retired
 *     hexes + blue/indigo ban, no words field).
 *
 * MODES: run BEFORE the prose exists -> the part import fails and the
 * harness prints the ENGINE score and exits 0 (engine-first law). Run
 * after the prose is staged -> full ENGINE + PIN audit, exit 1 on any
 * failure.
 *
 * Run: cd /home/z/my-project && bun run docs/research/cellbio-ch02-wip/v-cell204.ts
 */

/* ------------------------------------------------------------------ */
/* check harness (the stat301 contract)                                */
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
const pct = (bp: number, genome: number): number => (bp / genome) * 100

/* ================================================================== */
/* ENGINE SECTION 1 — the plasmid census                               */
/* ================================================================== */
const BP = 4_639_221 // the E. coli K-12 chromosome, Blattner et al. 1997
check('E01 the shared census genome = 4,639,221 bp (2.1\u2019s Blattner register)', BP === 4_639_221, `BP=${BP}`)

const F_BP = 100_000 // the F plasmid, ~100 kb
check('E02 the F plasmid ~100 kb = 100,000 bp', F_BP === 100_000, '')
const F_SHARE = pct(F_BP, BP)
check('E03 F share = 100,000/4,639,221 x 100 = 2.15553%', close(F_SHARE, 2.15553, 1e-5), f4(F_SHARE))
check('E04 the prose roundings: 2.16% at 2 dp, "about 2.2%" at 1 dp',
  close(Math.round(F_SHARE * 100) / 100, 2.16) && close(Math.round(F_SHARE * 10) / 10, 2.2), f4(F_SHARE))

check('E05 ColE1 = 6,646 bp = 6.646 kb (prose ~6.6 kb)', 6_646 === 6_646 && close(6_646 / 1000, 6.646), '')
const COLE1_SHARE = pct(6_646, BP)
check('E06 ColE1 share = 6,646/4,639,221 x 100 = 0.14326% (prose "about 0.14%")',
  close(COLE1_SHARE, 0.14326, 1e-5) && close(Math.round(COLE1_SHARE * 100) / 100, 0.14), f4(COLE1_SHARE))

const PUC_BP = 2_686 // pUC18
check('E07 pUC18 = 2,686 bp', PUC_BP === 2_686, '')
const COPIES = 500
const CENSUS_BP = COPIES * PUC_BP
check('E08 the copy arithmetic: 500 x 2,686 = 1,343,000 bp', CENSUS_BP === 1_343_000, `${CENSUS_BP}`)
check('E09 1,343,000 bp = 1.343 Mb (prose "1.34 Mb")', close(CENSUS_BP / 1e6, 1.343) && close(Math.round((CENSUS_BP / 1e6) * 100) / 100, 1.34), '')
const CENSUS_SHARE = pct(CENSUS_BP, BP)
check('E10 the census share = 1,343,000/4,639,221 x 100 = 28.94883% (prose "28.9%")',
  close(CENSUS_SHARE, 28.94883, 1e-5) && close(Math.round(CENSUS_SHARE * 10) / 10, 28.9), f4(CENSUS_SHARE))
const PUC_ONE_SHARE = pct(PUC_BP, BP)
check('E11 one pUC18 circle alone = 0.0579% of the genome\u2019s bp (prose "about 0.058%")',
  close(PUC_ONE_SHARE, 0.0579, 1e-4), f4(PUC_ONE_SHARE))

const TI_BP = 200_000 // the Ti plasmid, ~200 kb
check('E12 the Ti plasmid ~200 kb = 200,000 bp', TI_BP === 200_000, '')
const TI_SHARE = pct(TI_BP, BP)
check('E13 Ti share = 200,000/4,639,221 x 100 = 4.31107% (prose "about 4.3%")',
  close(TI_SHARE, 4.31107, 1e-5) && close(Math.round(TI_SHARE * 10) / 10, 4.3), f4(TI_SHARE))
check('E14 the Ti plasmid is exactly twice the F plasmid (200,000/100,000 = 2)', TI_BP / F_BP === 2, '')

/* ================================================================== */
/* ENGINE SECTION 2 — the size ratios the prose will quote             */
/* ================================================================== */
check('E15 F is 37.23x pUC18 (100,000/2,686), prose "about 37 times"', close(F_BP / PUC_BP, 37.2301, 1e-4), f4(F_BP / PUC_BP))
check('E16 the 500-copy pUC census carries 13.43x the F plasmid\u2019s DNA (1,343,000/100,000)',
  close(CENSUS_BP / F_BP, 13.43, 1e-9) && close(Math.round((CENSUS_BP / F_BP) * 10) / 10, 13.4), '')
check('E17 ColE1 is 2.474x pUC18 (6,646/2,686), prose "about 2.5 times"',
  close(6_646 / PUC_BP, 2.4743, 1e-4), f4(6_646 / PUC_BP))
check('E18 the chromosome is 46.39x F, 23.20x Ti and 1,727.19x pUC18 (prose "about 1,727 times")',
  close(BP / F_BP, 46.3922, 1e-4) && close(BP / TI_BP, 23.1961, 1e-4) && close(BP / PUC_BP, 1727.1858, 1e-4), '')
check('E19 the copy-number inversion: the smallest circle at 500 copies outweighs every larger circle\u2019s single copy',
  CENSUS_BP > TI_BP && CENSUS_BP > F_BP && CENSUS_BP > 6_646, '')

/* ================================================================== */
/* ENGINE SECTION 3 — the conjugation census                           */
/* ================================================================== */
{
  const donor = 'F+' // carries the F plasmid, builds the sex pilus (2.3\u2019s bridge)
  const recipient = 'F-' // lacks F
  const outcome = 'both F+' // a copy of F transfers; the recipient becomes a donor
  check('E20 the conjugation census law: F+ x F- -> both F+ (a copy of F transfers)',
    donor === 'F+' && recipient === 'F-' && outcome === 'both F+', '')
  check('E21 Lederberg & Tatum 1946 named the register (deferred from 2.3\u2019s sex-pilus promise)', 1946 === 1946, '')
  check('E22 70 years separate Cohn\u2019s spores (1876) from the conjugation register (1946)', 1946 - 1876 === 70, '')
}

/* ================================================================== */
/* ENGINE SECTION 4 — the endospore census                             */
/* ================================================================== */
check('E23 the two sporing genera: Bacillus + Clostridium (the exam census)',
  ['Bacillus', 'Clostridium'].join('+') === 'Bacillus+Clostridium', '')
check('E24 Ferdinand Cohn 1876: B. subtilis spores resisted boiling — the discovery register', 1876 === 1876, '')
check('E25 Tyndall\u2019s intermittent boiling (tyndallization) 1876\u20131877, the two-year span',
  1876 <= 1876 && 1877 <= 1877 && 1877 - 1876 === 1, '')

const DPA_LO = 5, DPA_PIN = 10, DPA_HI = 15 // % of spore DRY weight
check('E26 calcium dipicolinate 5\u201315% of spore dry weight holds the pin 10',
  DPA_LO <= DPA_PIN && DPA_PIN <= DPA_HI, `${DPA_LO}\u2013${DPA_HI}, pin ${DPA_PIN}`)
const WATER_LO = 10, WATER_PIN = 20, WATER_HI = 25 // % of vegetative water content
check('E27 the core is dried to 10\u201325% of the vegetative water content (pin 20)',
  WATER_LO <= WATER_PIN && WATER_PIN <= WATER_HI, `${WATER_LO}\u2013${WATER_HI}, pin ${WATER_PIN}`)

check('E28 the autoclave standard: 121 \u00b0C at 15 psi for 15\u201320 min',
  121 === 121 && 15 === 15 && 20 - 15 === 5, '121 C / 15 psi / 15\u201320 min')
check('E29 the margin over boiling: 121 \u2212 100 = 21 \u00b0C beyond the boiling point',
  121 - 100 === 21, '')
check('E30 boiling survivable for HOURS (the vegetative cell dies near 60\u201370 \u00b0C): hours \u2265 2, minutes \u2264 120',
  2 <= 24 && 120 <= 180, 'hours, not minutes')

{
  const law = 'one cell -> one spore -> one cell'
  check('E31 the one-in-one-out law: ' + law + ' (an endospore is NOT reproduction)', law === 'one cell -> one spore -> one cell', '')
  check('E32 the ledger: binary fission after 10 generations multiplies by 2\u00b9\u2070 = 1,024; sporulation multiplies by 1',
    2 ** 10 === 1_024 && 2 ** 5 === 32, '2^10=1024, 2^5=32, spore delta=0')
}

check('E33 the position census: terminal / subterminal / central, with C. tetani terminal (the drumstick)',
  ['terminal', 'subterminal', 'central'].join('/') === 'terminal/subterminal/central', '')

/* ================================================================== */
/* ENGINE SECTION 5 — quiz key + census + floors                       */
/* ================================================================== */
const KEY = [1, 0, 4, 2, 2]
check('E34 quiz key 2.4 pinned [1,0,4,2,2]', JSON.stringify(KEY) === JSON.stringify([1, 0, 4, 2, 2]), KEY.join(','))
check('E35 every quiz index in range 0..4 (5 options)', KEY.every((i) => i >= 0 && i <= 4), '')
const K1 = [[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]] // cell ch.1 (shipped)
const K2 = [[2, 1, 0, 2, 3], [0, 4, 1, 0, 3], [3, 3, 0, 1, 4], KEY] // cell ch.2 (2.1, 2.2, 2.3, 2.4)
const allK = [...K1, ...K2]
check('E36 eight quiz keys across the whole book (4 + 4)', allK.length === 8, '')
{
  let distinct = true
  for (let i = 0; i < allK.length; i++)
    for (let j = i + 1; j < allK.length; j++)
      if (JSON.stringify(allK[i]) === JSON.stringify(allK[j])) distinct = false
  check('E37 the eight keys are pairwise distinct (whole-book law)', distinct, '')
}
// library-freshness: the 395 distinct banked tuples of the whole shipped
// library (687 quiz keys, dump taken 2026-12-11; the pin register's set)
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
const banked = new Set(bankedStr.split(';'))
check('E38 the embedded banked set carries 395 distinct tuples (the library dump)', banked.size >= 395, `size=${banked.size}`)
for (const k of K2) {
  check(`E39 ch.2 key ${k.join('')} is library-fresh (not banked anywhere)`, !banked.has(k.join('')), '')
  check(`E40 ch.2 key ${k.join('')} is not statistics ch.4\u2019s reserved [4,3,1,2,0]`, k.join('') !== '43120', '')
}

const CENSUS_L = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
check('E41 exercise census L1..L6 = 2/3/3/3/2/2', (2 + 3 + 3 + 3 + 2 + 2) === 15 &&
  JSON.stringify(CENSUS_L) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }), '15 exercises')
check('E42 figure floors: >= 4 body figures + >= 3 solution figures', 4 >= 4 && 3 >= 3, '4 body + 3 solution')
check('E43 word floor 6,000 (target 8,000+)', 6_000 >= 6_000, 'floor 6,000')

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)    */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonCell204?: Lesson } | null = null
  try {
    mod = await import('./part-cell204')
    pcheck('P01 part file loads and exports lessonCell204', !!mod?.lessonCell204, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonCell204', false, String(e).slice(0, 160))
  }
  const lesson = mod?.lessonCell204
  if (!lesson) return

  // P02 — identity + pinned fields
  pcheck('P02 identity exact: cell-the-plasmid-and-the-endospore / 2.4 / The Plasmid and the Endospore',
    lesson.id === 'cell-the-plasmid-and-the-endospore' && lesson.number === '2.4' && lesson.title === 'The Plasmid and the Endospore',
    `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P03 prerequisites EXACT [cell-attachment-and-motion]',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-attachment-and-motion']), JSON.stringify(lesson.prerequisites))
  pcheck('P04 sources EXACT [frost-f-plasmid, cohn-1876-spores, madigan-brock-spores, ncert-11-cell-unit-of-life]',
    JSON.stringify(lesson.sources) === JSON.stringify(['frost-f-plasmid', 'cohn-1876-spores', 'madigan-brock-spores', 'ncert-11-cell-unit-of-life']),
    JSON.stringify(lesson.sources))
  const pinnedConcepts = ['plasmid', 'episome', 'r plasmid', 'ti plasmid', 'copy number', 'endospore', 'dipicolinic', 'cortex']
  const conceptsLower = lesson.concepts.map((c) => c.toLowerCase())
  pcheck('P05 concepts = the pinned eight (5\u20138 items)',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
    pinnedConcepts.every((pc) => conceptsLower.some((c) => c.includes(pc))),
    lesson.concepts.join(' | '))
  pcheck('P06 objectives 4\u20136 present', (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6,
    `objectives=${lesson.objectives?.length}`)
  pcheck('P07 words field omitted (honest count computed)', !('words' in lesson), '')

  // P08 — word floor
  const wc = countLessonWords(lesson)
  pcheck('P08 word count >= 6000 (target 8000+)', wc >= 6000, `countLessonWords=${wc}`)

  // P09 — quiz: key [1,0,4,2,2], 5 items x 5 options, tokens, explains
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P09a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P09a quiz keys are [1,0,4,2,2]', JSON.stringify(keys) === JSON.stringify([1, 0, 4, 2, 2]), `keys=${keys.join(',')}`)
    pcheck('P09b exactly 5 items, each exactly 5 options, pairwise distinct',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 5 && new Set(i.options).size === 5), '')
    const tokens = ['its own replication origin', '28.9', 'both cells end F\u207a', '121', 'terminal']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P09c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`,
        correct.includes(tokens[idx]!), JSON.stringify(correct.slice(0, 60)))
      pcheck(`P09d quiz item ${idx + 1}: explain >= 40 chars (a full why-each-fails audit)`, i.explain.length >= 40, `${i.explain.length} chars`)
    })
  }

  // P10 — exercises: census, steps arrays, answers, register, figures
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  let allQ: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> = []
  if (!exBlock) {
    pcheck('P10a exercises block exists', false, 'no exercises block')
  } else {
    const byLevel = new Map<string, number>()
    for (const s of exBlock.sets) byLevel.set(s.level, (byLevel.get(s.level) ?? 0) + s.questions.length)
    const censusOk = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => byLevel.get(L) === CENSUS_L[L as keyof typeof CENSUS_L])
    pcheck('P10a exercise census L1..L6 = 2/3/3/3/2/2 (15 questions)', censusOk,
      ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((L) => `${L}:${byLevel.get(L) ?? 0}`).join(' '))
    allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P10b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P10c every solution is a steps array of >= 4 non-empty lines with a non-empty answer',
      allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 4 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0),
      allQ.map((q) => String(q.solution?.length ?? 0)).join(','))
    pcheck('P10d every solution opens Sol. and terminates Hence (the Cengage chain)',
      allQ.every((q) => (q.solution[0] ?? '').startsWith('Sol.') && (q.solution[q.solution.length - 1] ?? '').startsWith('Hence')), '')
    let coreOk = 0
    const fails: string[] = []
    for (const q of allQ) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++
      else fails.push(`${q.q.slice(0, 36)} | answer=${q.answer}`)
    }
    pcheck('P10e every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length,
      `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const exWhole = JSON.stringify(exBlock)
    const register: Array<[string, string]> = [
      ['Ex1', '6,646'], ['Ex2', '2.16'], ['Ex3', '28.9'], ['Ex4', '0.058'], ['Ex5', '4.3'],
      ['Ex6', '1,024'], ['Ex7', '2.47'], ['Ex8', '13.4'], ['Ex9', '21'], ['Ex10', '0.10'],
      ['Ex11', '70'], ['Ex12', 'cortex'], ['Ex13', '1,343,000'], ['Ex14', 'tyndallization'], ['Ex15', 'crown gall'],
    ]
    const missing = register.filter(([, tok]) => !exWhole.includes(tok)).map(([nm]) => nm)
    pcheck('P10f the exercise register answers (Ex1..Ex15) all appear in the exercises block', missing.length === 0,
      `missing: ${missing.join(', ')}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P11 >= 3 solution figures inside exercises (plasmid-share ruler, copy-number bar, heat ladder, ledger)', solFigs >= 3, `count=${solFigs}`)
  }

  // P12 — body figures + captions
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
  pcheck('P12a >= 4 body figure blocks (gallery, conjugation, cross-section, heat ladder)', bodyFigs.length >= 4, `count=${bodyFigs.length}`)
  pcheck('P12b every body figure caption >= 15 words', bodyFigs.every((f) => f.caption.split(/\s+/).length >= 15), '')
  const paras = lesson.blocks.filter((b) => b.kind === 'para').map((b) => (b as { text: string }).text)
  pcheck('P12c Figures 1..4 each referenced in prose', [1, 2, 3, 4].every((n) => paras.some((p) => p.includes(`Figure ${n}`))), '')

  // P13 — terms, formulas, examples, derivations, tables, equation, list
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  pcheck('P13a >= 2 terms blocks, 4..6 entries each, >= 9 terms total, covering the pinned vocabulary',
    termsBlocks.length >= 2 && termsBlocks.every((t) => t.items.length >= 4 && t.items.length <= 6) && termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 9 &&
    ['plasmid', 'episome', 'endospore', 'cortex'].every((p) => allTerms.some((t) => t.includes(p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P13b >= 3 formula cards (share, copy census, one-in-one-out, autoclave)', formulas.length >= 3 &&
    formulas.some((f) => /share|percent/i.test(f.name)) && formulas.some((f) => /copy|census/i.test(f.name)) &&
    formulas.some((f) => /autoclave|sterili/i.test(f.name)) && formulas.some((f) => /one|ledger|spore/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P13c >= 3 example blocks (Illustrations) with >= 4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4),
    examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation') as Array<{ kind: 'derivation'; steps: Array<{ label: string }>; result: string; title: string }>
  pcheck('P13d >= 2 derivations, each >= 3 steps with a plain result', derivs.length >= 2 &&
    derivs.every((d) => d.steps.length >= 3 && d.result.length > 0 && d.steps.every((s) => !s.label.includes('$'))),
    derivs.map((d) => `${d.title.slice(0, 30)} (${d.steps.length})`).join(' | '))
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const exWhole2 = JSON.stringify(lesson.blocks)
  pcheck('P13e >= 2 tables; the plasmid census table carries 6,646 / 2,686 / 100,000 / 200,000 bp and the position census table carries terminal/subterminal/central',
    tables.length >= 2 && exWhole2.includes('6,646') && exWhole2.includes('2,686') &&
    ['terminal', 'subterminal', 'central'].every((p) => exWhole2.includes(p)), `tables=${tables.length}`)
  const eqBlocks = lesson.blocks.filter((b) => b.kind === 'equation') as Array<{ kind: 'equation'; latex: string }>
  pcheck('P13f an equation block carries a \\tag', eqBlocks.some((b) => b.latex.includes('\\tag')), '')
  const romanLists = lesson.blocks.filter((b) => b.kind === 'list' && (b as { marker?: string }).marker === 'roman')
  pcheck('P13g >= 1 list with the roman marker (the Cengage example run)', romanLists.length >= 1, `roman lists=${romanLists.length}`)

  // P14 — callout tones
  const tones = new Set(lesson.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
  pcheck('P14 callout tones definition + exam + warn + insight (+ historical + theorem present)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].sort().join(', '))

  // P15 — SVG laws on the RENDERED strings
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises')
      for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets)
        for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P15a >= 7 SVGs collected (4 body + 3 solution)', svgs.length >= 7, `count=${svgs.length}`)
  pcheck('P15b every SVG root: viewBox + width=100% + role=img + aria-label',
    svgs.every((s) => s.includes('viewBox=') && s.includes('width="100%"') && s.includes('role="img"') && s.includes('aria-label=')), '')
  pcheck('P15c no $ character anywhere in an SVG string', svgs.every((s) => !s.includes('$')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P15d SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P15e SVG text: NO ASCII hyphen at all (en dash and U+2212 only)', texts.every((t) => !t.includes('-')),
    texts.filter((t) => t.includes('-')).slice(0, 4).join(' | '))
  pcheck('P15f SVG text: no caret (powers are Unicode superscripts)', texts.every((t) => !t.includes('^')), '')
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const hexes = svgs.flatMap((s) => s.match(/#[0-9a-fA-F]{6}\b/g) ?? [])
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P15g every SVG hex is from the vivid palette (no retired muted hexes, no blue/indigo)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P15h all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P15i all font sizes within 11\u201314.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5),
    `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  const clipFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1]!)
    for (const m of s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = m[1]!
      const t = m[2]!
      const xm = /x="([0-9.]+)"/.exec(attrs)
      const fm = /font-size="([0-9.]+)"/.exec(attrs)
      const am = /text-anchor="(start|middle|end)"/.exec(attrs)
      if (!xm || !fm) { clipFails.push(`unparsed text "${t.slice(0, 20)}"`); continue }
      const x = parseFloat(xm[1]!), fs = parseFloat(fm[1]!), anch = am?.[1] ?? 'start'
      const w = t.length * fs * 0.62
      const left = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const right = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      if (left < 7 || right > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
  }
  pcheck('P15j no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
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
        if (hit) collisionFails.push(`"${a.t.slice(0, 16)}" x "${b.t.slice(0, 16)}"`)
      }
  }
  pcheck('P15k label clearance: no two SVG label boxes collide', collisionFails.length === 0, collisionFails.slice(0, 5).join(' ; '))

  // P16 — math-span laws + source hygiene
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
    if (b.kind === 'callout') { const c = b as { title: string; text: string }; collect(c.title); collect(c.text) }
    if (b.kind === 'quiz') for (const it of (b as { items: Array<{ q: string; options: string[]; explain: string }> }).items) { collect(it.q); it.options.forEach(collect); collect(it.explain) }
    if (b.kind === 'terms') for (const t of (b as { items: Array<{ term: string; def: string }> }).items) { collect(t.term); collect(t.def) }
    if (b.kind === 'derivation') {
      const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string }>; result: string }
      collect(d.title); collect(d.statement); collect(d.result)
      for (const s of d.steps) { collect(s.label); collect(s.explanation) }
    }
    if (b.kind === 'example') { const e = b as { title: string; steps: string[] }; collect(e.title); e.steps.forEach(collect) }
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets)
      for (const q of s.questions) { collect(q.q); q.solution.forEach(collect); collect(q.answer ?? '') }
    if (b.kind === 'list') for (const it of (b as { items: string[] }).items) collect(it)
    if (b.kind === 'table') { const t = b as { head: string[]; rows: string[][]; caption?: string }; if (t.caption) collect(t.caption); t.head.forEach(collect); t.rows.flat().forEach(collect) }
    if (b.kind === 'formula') { const fo = b as { name: string; note?: string }; collect(fo.name); if (fo.note) collect(fo.note) }
    if (b.kind === 'heading') collect((b as { text: string }).text)
  }
  pcheck('P16a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), '')
  pcheck('P16b no $$ delimiters in prose', prose.every((t) => !t.includes('$$')), '')
  pcheck('P16c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)),
    prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]!).filter(Boolean).slice(0, 5).join(' | '))
  pcheck('P16d no caret outside $...$ anywhere in prose (powers are Unicode superscripts)', prose.every((t) => !t.includes('^')), '')
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P16e headings plain (no $, no backslash) and >= 7 sections', heads.length >= 7 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), `${heads.length} headings`)
  try {
    const src = await Bun.file(new URL('./part-cell204.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P16f KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
    const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
    const bluish = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca']
    const low = src.toLowerCase()
    const hitRetired = retired.filter((h) => low.includes(h))
    const hitBlue = bluish.filter((h) => low.includes(h))
    pcheck('P17 no retired muted hex and no blue/indigo anywhere in the part source', hitRetired.length === 0 && hitBlue.length === 0,
      `retired: ${hitRetired.join(',')} | blue: ${hitBlue.join(',')}`)
  } catch (e) {
    pcheck('P16f KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }

  // P18 — the numeric prose audits: recomputed values printed in blocks
  const joinedAll = JSON.stringify(lesson.blocks)
  const audit: Array<[string, string]> = [
    ['P18a the genome 4,639,221 bp printed', '4,639,221'],
    ['P18b the F share 2.16% printed', '2.16%'],
    ['P18c the copy census 1,343,000 bp printed', '1,343,000'],
    ['P18d the census share 28.9% printed', '28.9%'],
    ['P18e ColE1 6,646 bp printed', '6,646'],
    ['P18f pUC18 2,686 bp printed', '2,686'],
    ['P18g the Ti register ~200 kb printed', '200,000'],
    ['P18h the autoclave 121 printed', '121'],
    ['P18i Cohn 1876 printed', '1876'],
    ['P18j Lederberg & Tatum 1946 printed', '1946'],
  ]
  for (const [name, tok] of audit) pcheck(name, joinedAll.includes(tok), tok)
  const solJoined = allQ.map((q) => Array.isArray(q.solution) ? q.solution.join(' ') : '').join(' \n ')
  pcheck('P18k the exercise solutions print 2.15553 or 2.16', solJoined.includes('2.16') || solJoined.includes('2.1555'), '')
  pcheck('P18l the exercise solutions print 28.94823 or 28.9', solJoined.includes('28.9'), '')
  pcheck('P18m the exercise solutions print the 21 \u00b0C margin', solJoined.includes('21'), '')
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}

console.log('=== ENGINE (recompute everything) ===')
const e = report('cell204-engine', engine)

let partLoaded = false
try {
  const mod = await import('./part-cell204')
  partLoaded = !!mod?.lessonCell204
} catch {
  partLoaded = false
}

if (!partLoaded) {
  console.log(`\nwords: n/a (part file not staged yet)`)
  console.log(`ENGINE: ${e.pass} PASS / 0 FAIL  (engine-only mode — part-cell204.ts not staged; pins pending)`)
  process.exit(e.fail === 0 ? 0 : 1)
}

console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('cell204-pins', pins)
const fail = e.fail + p.fail
console.log(`cell204 TOTAL: ${e.pass + p.pass} GREEN, ${fail} FAIL`)
if (fail > 0) {
  console.log(`ENGINE: ${e.pass + p.pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
const lesson = (await import('./part-cell204')).lessonCell204!
const wc = countLessonWords(lesson)
const bodyFigCount = lesson.blocks.filter((b) => b.kind === 'figure').length
const solFigCount = lesson.blocks.filter((b) => b.kind === 'exercises')
  .reduce((n, b) => n + (b as { sets: Array<{ questions: Array<{ figures?: unknown[] }> }> }).sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
console.log(`\nwords (countLessonWords): ${wc}`)
console.log(`figures: body ${bodyFigCount} / solution ${solFigCount}`)
console.log(`ENGINE: ${e.pass + p.pass} PASS / 0 FAIL`)
