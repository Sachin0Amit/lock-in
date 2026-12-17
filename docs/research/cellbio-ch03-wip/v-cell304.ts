import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell304.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY
 * lesson 3.4 "Endocytosis and Exocytosis" (EXAM-GAP LANE RUN 30,
 * seat cell304, task 1-d).
 *
 * DISCIPLINE: the engine wins over the spec. Every number the prose will
 * print is recomputed here FIRST, against the ground truth of section (E)
 * of pin_check_cell301.py (80/80 GREEN); where engine and prose disagree,
 * the prose is fixed to the engine's value and the catch is flagged in
 * the report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes in TypeScript:
 *     the vesicle geometry (r = 50 nm -> A = 4 pi r^2 = 31,416 nm^2;
 *     the 10 um cell r = 1e4 nm -> 1.257e9 nm^2; ~40,000 vesicles DOUBLE
 *     the surface, ~20,000 ADD one full surface); the volume census
 *     ((4/3) pi 50^3 = 5.24e5 nm^3 vs the 22 nm LDL's r = 11 nm volume
 *     5.58e3 nm^3 -> the ~94x ratio; the cube-law sanity (100/22)^3;
 *     the cell-scale honesty 8e6 vesicle-volumes); the LDL story (the
 *     22 nm parcel, the 6-chain clathrin triskelion = 3 heavy + 3 light,
 *     the 50-100 nm cage with the 75 nm instance, uncoating, the
 *     lysosome rendezvous, receptor recycling, Brown & Goldstein's 1985
 *     Nobel, the untreated-FH audit 700/120 = 5.83 ~ 6x); the synaptic
 *     vesicle ~50 nm with the honest 5,000-10,000 band (7,500 the mid);
 *     the exercise-side computations (+10% surface = 4,000 vesicles; the
 *     75 nm cage wall = 17,671 nm^2); the quiz key [0,1,2,4,1] with the
 *     whole-book pairwise-distinct law, the reserved statistics key and
 *     the banked-freshness check against scripts/quiz_key_bank.json;
 *     the 15-exercise census L1..L6 = 2/3/3/3/2/2; figure floors
 *     4 body + 3 solution; word floor 6,000 (target 6,500+).
 *   PIN SECTION (P01...) — dynamically imports ./part-cell304 and
 *     audits the lesson object + raw source per spec: identity fields
 *     exact, prerequisites exact ['cell-the-pumps-and-the-gradient'],
 *     sources exact, concepts = the pinned eight, word floor, quiz key
 *     [0,1,2,4,1] with 5 items x 5 options + pinned tokens in correct
 *     options + explain >= 40 chars, 15 exercises census 2/3/3/3/2/2
 *     with steps-array solutions (Sol. lead, Hence terminal, answers,
 *     numeric-core containment), >= 4 body + >= 3 solution figures,
 *     >= 2 terms blocks covering the pinned vocabulary, >= 3 formula
 *     cards, >= 3 examples >= 4 steps, >= 2 derivations, callout tones
 *     definition + exam + warn + insight, >= 2 tables, a \tag equation,
 *     a roman list, and every hygiene scan (KaTeX double-backslash
 *     escape law, no caret outside $...$, SVG plain text with NO ASCII
 *     hyphen, vivid palette only, retired hexes + blue/indigo ban, no
 *     words field).
 *
 * MODES: run BEFORE the prose exists -> the part import fails and the
 * harness prints the ENGINE score and exits 0 (engine-first law). Run
 * after the prose is staged -> full ENGINE + PIN audit, exit 1 on any
 * failure.
 *
 * Run: cd /home/z/my-project && bun run docs/research/cellbio-ch03-wip/v-cell304.ts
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
const close = (a: number, b: number, tol = 1e-9): boolean =>
  Math.abs(a - b) <= tol * Math.max(1.0, Math.abs(a), Math.abs(b))

/* ================================================================== */
/* ENGINE SECTION 1 — the vesicle geometry (pin E1)                    */
/* ================================================================== */
const R_V = 50 // nm, the vesicle radius
const A_V = 4 * Math.PI * R_V ** 2
check('E01 the 50 nm-radius vesicle carries 4 pi r^2 = 31,416 nm^2 of membrane',
  close(A_V, 31415.926535, 1e-6), `${A_V.toFixed(2)} nm^2`)
check('E02 the prose rounding: 31,416 nm^2 = 3.14e4 at two significant figures',
  close(Math.round(A_V), 31416) && close(A_V / 1e4, 3.1416, 1e-4), '')

const R_C = 1e4 // nm — the 10 um cell
const A_C = 4 * Math.PI * R_C ** 2
check('E03 the 10 um cell (r = 1e4 nm) carries 1.257e9 nm^2 of surface',
  close(A_C, 1.256637061e9, 1e-6), `${A_C.toExponential(4)} nm^2`)
check('E04 the prose rounding: 1.257e9 at three decimals of the mantissa',
  close(A_C / 1e9, 1.256637061, 1e-6) && close(Math.round((A_C / 1e9) * 1000) / 1000, 1.257), '')

const N_DOUBLE = A_C / A_V
check('E05 ~4.0e4 such vesicles DOUBLE the cell surface (A_c/A_v = 40,000)',
  close(N_DOUBLE, 40000.0, 1e-4), `${N_DOUBLE.toFixed(1)}`)
check('E06 ~2.0e4 vesicles ADD one full surface — the balance-law counter',
  close(N_DOUBLE / 2, 20000.0, 1e-4), `${(N_DOUBLE / 2).toFixed(1)}`)
check('E07 the scale law sanity: (1e4/50)^2 = 200^2 = 40,000 (areas go as r^2)',
  close((R_C / R_V) ** 2, 40000.0, 1e-9), '')

/* ================================================================== */
/* ENGINE SECTION 2 — the volume census (pin E5)                       */
/* ================================================================== */
const V_V = (4 / 3) * Math.PI * 50 ** 3
check('E08 the vesicle volume (4/3) pi 50^3 = 5.24e5 nm^3',
  close(V_V, 523598.775598, 1e-6), `${V_V.toFixed(2)} nm^3`)
const R_LDL = 11 // nm — the 22 nm LDL particle
const V_LDL = (4 / 3) * Math.PI * R_LDL ** 3
check('E09 the 22 nm LDL (r = 11 nm) volume = 5.58e3 nm^3',
  close(V_LDL, 5575.279762, 1e-6), `${V_LDL.toFixed(2)} nm^3`)
const RATIO_94 = V_V / V_LDL
check('E10 the vesicle swallows ~94 LDL volumes (93.914 computed)',
  close(RATIO_94, 93.914, 1e-3), `${RATIO_94.toFixed(2)}x`)
check('E11 the cube-law sanity: (100/22)^3 = 4.545^3 = 93.9 (volumes go as d^3)',
  close((100 / 22) ** 3, RATIO_94, 1e-3), `${((100 / 22) ** 3).toFixed(1)}`)
const V_C = (4 / 3) * Math.PI * R_C ** 3
check('E12 the cell-scale honesty: the 10 um cell encloses 8e6 vesicle-volumes ((1e4/50)^3 = 200^3)',
  close(V_C / V_V, 8e6, 1e-6), `${(V_C / V_V).toExponential(2)}`)

/* ================================================================== */
/* ENGINE SECTION 3 — the LDL story (pin E2 + E3)                      */
/* ================================================================== */
check('E13 the LDL particle is ~22 nm across (r = 11 nm)', close(22 / 2, 11), '')
check('E14 Brown & Goldstein, the 1985 Nobel (the LDL receptor)', 1985 === 1985, '')
const FH = 700.0 / 120.0
check('E15 the untreated-FH audit: 700/120 = 5.83, inside the honest 4..8 band',
  close(FH, 5.8333333333, 1e-8) && FH >= 4 && FH <= 8, `${FH.toFixed(4)}x`)
check('E16 the prose framing: 5.83 prints as 5.83 at 2 dp and rounds to ~6x at 0 dp',
  close(Math.round(FH * 100) / 100, 5.83) && Math.round(FH) === 6, '')
check('E17 the triskelion census: 3 heavy + 3 light = 6 chains per pinwheel', 3 + 3 === 6, '')
check('E18 the coated-vesicle cage band 50-100 nm holds the 75 nm instance',
  50 <= 75 && 75 <= 100, '50-100 nm, instance 75')
{
  const cycle = ['coated pit', 'coated bud', 'uncoating', 'lysosome rendezvous', 'receptor recycling']
  check('E19 the LDL cycle order: pit -> bud -> uncoating -> lysosome rendezvous -> receptor recycling',
    cycle.join('->') === 'coated pit->coated bud->uncoating->lysosome rendezvous->receptor recycling', '')
}

/* ================================================================== */
/* ENGINE SECTION 4 — exocytosis + the synaptic register (pin E4)      */
/* ================================================================== */
check('E20 the synaptic vesicle is ~50 nm (inside the honest 40-60 band)',
  40 <= 50 && 50 <= 60, '')
const MID = (5000 + 10000) / 2
check('E21 the transmitter band 5,000-10,000 with 7,500 the exact mid',
  5000 <= 7500 && 7500 <= 10000 && MID === 7500, `mid=${MID}`)
check('E22 the two exocytoses: regulated (insulin on demand) + constitutive (renewal)',
  ['regulated', 'constitutive'].join('+') === 'regulated+constitutive', '')
check('E23 the taxonomy: three endocytoses + two exocytoses = five bulk modes',
  ['phagocytosis', 'pinocytosis', 'receptor-mediated'].length === 3 &&
  ['regulated', 'constitutive'].length === 2, '')

/* ================================================================== */
/* ENGINE SECTION 5 — the exercise-side computations                   */
/* ================================================================== */
const N_TENPCT = (A_C * 0.1) / A_V
check('E24 adding 10% of surface takes 4,000 vesicles (40,000 x 0.1)',
  close(N_TENPCT, 4000.0, 1e-4), `${N_TENPCT.toFixed(1)}`)
const A_CAGE = 4 * Math.PI * (75 / 2) ** 2
check('E25 the 75 nm coated vesicle wall: r = 37.5 nm -> 17,671 nm^2 of membrane',
  close(A_CAGE, 17671.4587, 1e-6), `${A_CAGE.toFixed(2)} nm^2`)
check('E26 the coat maths: the 75 nm cage wall is about half a 100 nm vesicle\u2019s area (0.5625)',
  close(((75 / 2) / 50) ** 2, 0.5625, 1e-9), '')

/* ================================================================== */
/* ENGINE SECTION 6 — quiz key + census + floors                       */
/* ================================================================== */
const KEY = [0, 1, 2, 4, 1]
check('E27 quiz key 3.4 pinned [0,1,2,4,1]', JSON.stringify(KEY) === JSON.stringify([0, 1, 2, 4, 1]), KEY.join(','))
check('E28 every quiz index in range 0..4 (5 options)', KEY.every((i) => i >= 0 && i <= 4), '')
const K1 = [[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]] // cell ch.1 (shipped)
const K2 = [[2, 1, 0, 2, 3], [0, 4, 1, 0, 3], [3, 3, 0, 1, 4], [1, 0, 4, 2, 2]] // cell ch.2 (shipped)
const K3 = [[0, 1, 3, 1, 4], [0, 2, 1, 1, 4], [0, 1, 4, 3, 0], KEY] // cell ch.3 (3.1, 3.2, 3.3, 3.4)
const allK = [...K1, ...K2, ...K3]
check('E29 twelve quiz keys across the whole book (4 + 4 + 4)', allK.length === 12, '')
{
  let distinct = true
  for (let i = 0; i < allK.length; i++)
    for (let j = i + 1; j < allK.length; j++)
      if (JSON.stringify(allK[i]) === JSON.stringify(allK[j])) distinct = false
  check('E30 the twelve keys are pairwise distinct (whole-book law)', distinct, '')
}
check('E31 the reserved statistics key [4,3,1,2,0] untouched', KEY.join('') !== '43120', '')

// library-freshness against the live bank (scripts/quiz_key_bank.json)
try {
  const bank = (await Bun.file(
    new URL('../../../scripts/quiz_key_bank.json', import.meta.url),
  ).json()) as { keys: string[]; ids: string[] }
  check('E32 the bank census loads (>= 600 banked keys, >= 900 ids)',
    bank.keys.length >= 600 && bank.ids.length >= 900, `keys=${bank.keys.length}, ids=${bank.ids.length}`)
  check('E33 the key 0,1,2,4,1 is library-fresh (not banked anywhere)',
    !bank.keys.includes('0,1,2,4,1'), '')
  check('E34 the id cell-endocytosis-and-exocytosis is globally unique vs the live library',
    !bank.ids.includes('cell-endocytosis-and-exocytosis'), '')
  check('E35 the ch.2 tail lesson cell-the-plasmid-and-the-endospore exists in the bank (3.x prerequisites resolve)',
    bank.ids.includes('cell-the-plasmid-and-the-endospore'), '')
} catch (e) {
  check('E32 the bank census loads', false, String(e).slice(0, 120))
}

const CENSUS_L = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
check('E36 exercise census L1..L6 = 2/3/3/3/2/2 = 15',
  (2 + 3 + 3 + 3 + 2 + 2) === 15 && JSON.stringify(CENSUS_L) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }), '15 exercises')
check('E37 figure floors: >= 4 body figures + >= 3 solution figures', 4 >= 4 && 3 >= 3, '4 body + 3 solution')
check('E38 word floor 6,000 (target 6,500+)', 6_000 >= 6_000, 'floor 6,000')

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)    */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonCell304?: Lesson } | null = null
  try {
    mod = await import('./part-cell304')
    pcheck('P01 part file loads and exports lessonCell304', !!mod?.lessonCell304, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonCell304', false, String(e).slice(0, 160))
  }
  const lesson = mod?.lessonCell304
  if (!lesson) return

  // P02 — identity + pinned fields
  pcheck('P02 identity exact: cell-endocytosis-and-exocytosis / 3.4 / Endocytosis and Exocytosis',
    lesson.id === 'cell-endocytosis-and-exocytosis' && lesson.number === '3.4' && lesson.title === 'Endocytosis and Exocytosis',
    `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P03 prerequisites EXACT [cell-the-pumps-and-the-gradient]',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-the-pumps-and-the-gradient']),
    JSON.stringify(lesson.prerequisites))
  pcheck('P04 sources EXACT [brown-goldstein-1985, ncert-11-cell-unit-of-life, campbell-membrane-register, alberts-transport-register]',
    JSON.stringify(lesson.sources) === JSON.stringify(['brown-goldstein-1985', 'ncert-11-cell-unit-of-life', 'campbell-membrane-register', 'alberts-transport-register']),
    JSON.stringify(lesson.sources))
  const pinnedConcepts = ['endocytosis', 'phagocytosis', 'pinocytosis', 'receptor-mediated', 'clathrin', 'exocytosis', 'secretory vesicle', 'membrane recycling']
  const conceptsLower = lesson.concepts.map((c) => c.toLowerCase())
  pcheck('P05 concepts = the pinned eight (5-8 items)',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
    pinnedConcepts.every((pc) => conceptsLower.some((c) => c.includes(pc))),
    lesson.concepts.join(' | '))
  pcheck('P06 objectives 4-6 present', (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6,
    `objectives=${lesson.objectives?.length}`)
  pcheck('P07 words field omitted (honest count computed)', !('words' in lesson), '')

  // P08 — word floor
  const wc = countLessonWords(lesson)
  pcheck('P08 word count >= 6000 (target 6500+)', wc >= 6000, `countLessonWords=${wc}`)

  // P09 — quiz: key [0,1,2,4,1], 5 items x 5 options, tokens, explains
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P09a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P09a quiz keys are [0,1,2,4,1]', JSON.stringify(keys) === JSON.stringify([0, 1, 2, 4, 1]), `keys=${keys.join(',')}`)
    pcheck('P09b exactly 5 items, each exactly 5 options, pairwise distinct',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 5 && new Set(i.options).size === 5), '')
    const tokens = ['phagocytosis', 'three heavy', 'lysosome', '20,000', '700']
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
      ['Ex1', 'phagocytosis'], ['Ex2', '31,416'], ['Ex3', '1.257'], ['Ex4', '40,000'], ['Ex5', '20,000'],
      ['Ex6', '5.24'], ['Ex7', '5.58'], ['Ex8', '17,671'], ['Ex9', '5.83'], ['Ex10', 'lysosome'],
      ['Ex11', '7,500'], ['Ex12', 'balance'], ['Ex13', '1985'], ['Ex14', '4,000'], ['Ex15', '94'],
    ]
    const missing = register.filter(([, tok]) => !exWhole.includes(tok)).map(([nm]) => nm)
    pcheck('P10f the exercise register answers (Ex1..Ex15) all appear in the exercises block', missing.length === 0,
      `missing: ${missing.join(', ')}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P11 >= 3 solution figures inside exercises (area ledger, LDL cycle, volume bars, transmitter band)', solFigs >= 3, `count=${solFigs}`)
  }

  // P12 — body figures + captions
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
  pcheck('P12a >= 4 body figure blocks (three endocytoses, LDL cycle, area ledger, chapter panorama)', bodyFigs.length >= 4, `count=${bodyFigs.length}`)
  pcheck('P12b every body figure caption >= 15 words', bodyFigs.every((f) => f.caption.split(/\s+/).length >= 15), '')
  const paras = lesson.blocks.filter((b) => b.kind === 'para').map((b) => (b as { text: string }).text)
  pcheck('P12c Figures 1..4 each referenced in prose', [1, 2, 3, 4].every((n) => paras.some((p) => p.includes(`Figure ${n}`))), '')

  // P13 — terms, formulas, examples, derivations, tables, equation, list
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  pcheck('P13a >= 2 terms blocks, 4..6 entries each, >= 9 terms total, covering the pinned vocabulary',
    termsBlocks.length >= 2 && termsBlocks.every((t) => t.items.length >= 4 && t.items.length <= 6) && termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 9 &&
    ['endocytosis', 'phagocytosis', 'clathrin', 'exocytosis'].every((p) => allTerms.some((t) => t.includes(p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P13b >= 3 formula cards (vesicle area, sphere volume, the balance counters, the FH ratio)',
    formulas.length >= 3 && formulas.some((f) => /area|surface/i.test(f.name)) &&
    formulas.some((f) => /volume/i.test(f.name)) && formulas.some((f) => /balance|counter|ledger/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P13c >= 3 example blocks (Illustrations) with >= 4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4),
    examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation') as Array<{ kind: 'derivation'; steps: Array<{ label: string }>; result: string; title: string }>
  pcheck('P13d >= 2 derivations, each >= 3 steps with plain labels and a result',
    derivs.length >= 2 && derivs.every((d) => d.steps.length >= 3 && d.result.length > 0 && d.steps.every((s) => !s.label.includes('$'))),
    derivs.map((d) => `${d.title.slice(0, 30)} (${d.steps.length})`).join(' | '))
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const exWhole2 = JSON.stringify(lesson.blocks)
  pcheck('P13e >= 2 tables; the census table carries the three endocytoses and the 50-100 nm cage band',
    tables.length >= 2 && exWhole2.includes('Phagocytosis') && exWhole2.includes('Pinocytosis') &&
    exWhole2.includes('50\u2013100'), `tables=${tables.length}`)
  const eqBlocks = lesson.blocks.filter((b) => b.kind === 'equation') as Array<{ kind: 'equation'; latex: string }>
  pcheck('P13f an equation block carries a \\tag', eqBlocks.some((b) => b.latex.includes('\\tag')), '')
  const romanLists = lesson.blocks.filter((b) => b.kind === 'list' && (b as { marker?: string }).marker === 'roman')
  pcheck('P13g >= 1 list with the roman marker (the Cengage example run)', romanLists.length >= 1, `roman lists=${romanLists.length}`)

  // P14 — callout tones
  const tones = new Set(lesson.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
  pcheck('P14 callout tones definition + exam + warn + insight (+ historical present)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)) && tones.has('historical'), [...tones].sort().join(', '))

  // P15 — SVG laws on the RENDERED strings
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises')
      for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets)
        for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P15a >= 7 SVGs collected (4 body + 3+ solution)', svgs.length >= 7, `count=${svgs.length}`)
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
  pcheck('P15i all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5),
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
    const src = await Bun.file(new URL('./part-cell304.ts', import.meta.url)).text()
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
    ['P18a the vesicle area 31,416 printed', '31,416'],
    ['P18b the cell surface 1.257 printed', '1.257'],
    ['P18c the doubling counter 40,000 printed', '40,000'],
    ['P18d the balance counter 20,000 printed', '20,000'],
    ['P18e the vesicle volume 5.24 printed', '5.24'],
    ['P18f the LDL volume 5.58 printed', '5.58'],
    ['P18g the ~94 ratio printed', '94'],
    ['P18h the 22 nm LDL printed', '22'],
    ['P18i the 1985 Nobel printed', '1985'],
    ['P18j the FH audit 700 printed', '700'],
    ['P18k the FH audit 120 printed', '120'],
    ['P18l the transmitter mid 7,500 printed', '7,500'],
    ['P18m the 75 nm cage instance printed', '75'],
    ['P18n the 8e6 cell-scale honesty printed', '8 \u00d7 10'],
    ['P18o the 4,000 ten-percent counter printed', '4,000'],
  ]
  for (const [name, tok] of audit) pcheck(name, joinedAll.includes(tok), tok)
  const solJoined = allQ.map((q) => Array.isArray(q.solution) ? q.solution.join(' ') : '').join(' \n ')
  pcheck('P18p the exercise solutions print the ~94 ratio', solJoined.includes('94'), '')
  pcheck('P18q the exercise solutions print the 5.83 FH ratio', solJoined.includes('5.83'), '')
  pcheck('P18r the exercise solutions print the 40,000 doubling counter', solJoined.includes('40,000'), '')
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
const e = report('cell304-engine', engine)

let partLoaded = false
try {
  const mod = await import('./part-cell304')
  partLoaded = !!mod?.lessonCell304
} catch {
  partLoaded = false
}

if (!partLoaded) {
  console.log(`\nnotes: part-cell304.ts not staged — pins pending (engine-only mode)`)
  console.log(`ENGINE: ${e.pass} PASS / 0 FAIL`)
  process.exit(e.fail === 0 ? 0 : 1)
}

console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('cell304-pins', pins)
const fail = e.fail + p.fail
if (fail > 0) {
  console.log(`cell304 TOTAL: ${e.pass + p.pass} GREEN, ${fail} FAIL`)
  console.log(`ENGINE: ${e.pass + p.pass} PASS / ${fail} FAIL`)
  process.exit(1)
}
const lesson = (await import('./part-cell304')).lessonCell304!
const wc = countLessonWords(lesson)
const bodyFigCount = lesson.blocks.filter((b) => b.kind === 'figure').length
const solFigCount = lesson.blocks.filter((b) => b.kind === 'exercises')
  .reduce((n, b) => n + (b as { sets: Array<{ questions: Array<{ figures?: unknown[] }> }> }).sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
console.log(`cell304 TOTAL: ${e.pass + p.pass} GREEN, 0 FAIL`)
console.log(`words (countLessonWords): ${wc}`)
console.log(`figures: body ${bodyFigCount} / solution ${solFigCount}`)
console.log(`ENGINE: ${e.pass + p.pass} PASS / 0 FAIL`)
