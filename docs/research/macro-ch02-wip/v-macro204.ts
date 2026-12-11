import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro204 } from './part-macro204'

/**
 * v-macro204.ts — verification engine for macroeconomics lesson 2.4
 * "The Rate Ladder Previewed" (EXAM-GAP LANE RUN 13, seat 13-d, third-wave
 * relaunch).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro204.md from
 * primitives declared here (the part object is NOT read in this section):
 * the 4% CPI target with the ±2% band (2–6%), the three-consecutive-quarter
 * failure clause, the six-member MPC with its 3+3 census and casting vote,
 * the at-least-one-meeting-every-two-months calendar, the 50 bp LAF corridor
 * (SDF = repo − 25 bp, MSF = repo + 25 bp) at repo 6.00% → 5.75%/6.25% and
 * repo 6.50% → 6.25%/6.75%, the illustrative NDTL 10,000 → CRR 400 + SLR
 * 1,800 → lendable 7,800, the 5-rung transmission ladder, the 7-instrument
 * census, the quiz key [1,4,4,0,4] and the 2/3/3/3/2/2 exercise census.
 * PIN section: audits the part object — identity, concepts, objectives,
 * prerequisites (exact + resolving), sources, block census, callout tones,
 * quiz 5×5 with explains and exact key, 15 exercises with array solutions,
 * figure counts + caption prefixes, pinned numbers printed, svg hygiene
 * (plain text, U+2212, no caret, aria, palette hexes, font sizes, stroke
 * widths), raw-source hygiene (no blue/indigo/retired hexes, no caret, no
 * lone backslash-letter, non-ASCII whitelist), id uniqueness.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macro-ch02-wip/v-macro204.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */
import * as fs from 'node:fs'
import * as path from 'node:path'

export {}
const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }
const r2 = (v: number): number => Math.round(v * 100) / 100
const r4 = (v: number): number => Math.round(v * 10000) / 10000

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */

/* the mandate (RBI Act section 45ZA frame) */
const TGT = 4            // CPI target, percent a year
const BAND_HALF = 2      // ±2 tolerance
const LOW = TGT - BAND_HALF
const HIGH = TGT + BAND_HALF
const FAIL_QUARTERS = 3  // consecutive quarters outside the band → report

check('E1  target 4% CPI', TGT === 4, String(TGT))
check('E2  band edges 2 and 6', LOW === 2 && HIGH === 6, `${LOW}\u2013${HIGH}`)
check('E3  band midpoint (2+6)/2 = 4', (LOW + HIGH) / 2 === TGT)
check('E4  band width = 2 x half = 4 points', HIGH - LOW === 2 * BAND_HALF && HIGH - LOW === 4)
check('E5  failure clause = 3 consecutive quarters', FAIL_QUARTERS === 3)

// the breach simulator: a run of >= 3 outside quarters triggers the report
const outsideRun = (prints: number[]): number => {
  let run = 0
  let best = 0
  for (const p of prints) {
    run = p < LOW || p > HIGH ? run + 1 : 0
    best = Math.max(best, run)
  }
  return best
}
const qPersistent = [2.9, 5.9, 6.3, 6.5, 6.2]   // three consecutive outside at the end
const qIsolated = [6.3, 2.9, 6.4]               // outside, inside, outside
check('E6  3 consecutive outside quarters trigger the report', outsideRun(qPersistent) >= FAIL_QUARTERS)
check('E7  out-in-out does NOT trigger (persistence, not one print)', outsideRun(qIsolated) < FAIL_QUARTERS)
check('E8  band drill: 6.4% is outside (above 6)', 6.4 > HIGH)
check('E9  symmetric edge: 1.9% is outside (below 2)', 1.9 < LOW)
check('E10 inside drill: 5.4% and 2.8% are on target', 5.4 <= HIGH && 5.4 >= LOW && 2.8 <= HIGH && 2.8 >= LOW)

/* the MPC census */
const MPC_SIZE = 6
const RBI_SEATS = 3      // Governor (chair) + Deputy Governor + one RBI officer
const EXT_SEATS = 3      // external members appointed by the Government
const MEET_GAP_MONTHS = 2
const MIN_MEETINGS = 12 / MEET_GAP_MONTHS

check('E11 MPC size 6 = 3 RBI + 3 external', MPC_SIZE === RBI_SEATS + EXT_SEATS && MPC_SIZE === 6)
check('E12 casting vote is a tie-breaker: 3+3 split possible only at 6 seats', MPC_SIZE % 2 === 0 && RBI_SEATS + EXT_SEATS === MPC_SIZE)
check('E13 meetings: at least 12/2 = 6 a year', MIN_MEETINGS === 6 && MEET_GAP_MONTHS === 2)

/* the LAF corridor */
const BP_PCT = 0.01      // one basis point = 0.01 percentage points
const HALF_BP = 25
const HALF = HALF_BP * BP_PCT
const REPO_A = 6.00
const SDF_A = r2(REPO_A - HALF)
const MSF_A = r2(REPO_A + HALF)
const REPO_B = 6.50
const SDF_B = r2(REPO_B - HALF)
const MSF_B = r2(REPO_B + HALF)

check('E14 25 bp = 0.25 percentage points', r4(HALF) === 0.25)
check('E15 corridor width = 2 x 25 = 50 bp', 2 * HALF_BP === 50)
check('E16 repo 6.00 -> SDF 5.75', SDF_A === 5.75, String(SDF_A))
check('E17 repo 6.00 -> MSF 6.25', MSF_A === 6.25, String(MSF_A))
check('E18 width at repo 6.00: 6.25 - 5.75 = 0.50', r2(MSF_A - SDF_A) === 0.5)
check('E19 rail order SDF < repo < MSF', SDF_A < REPO_A && REPO_A < MSF_A)
check('E20 repo 6.50 -> SDF 6.25', SDF_B === 6.25, String(SDF_B))
check('E21 repo 6.50 -> MSF 6.75', MSF_B === 6.75, String(MSF_B))
check('E22 corridor shifts whole, does not stretch (width still 0.50)', r2(MSF_B - SDF_B) === 0.5 && r2(MSF_B - SDF_B) === r2(MSF_A - SDF_A))

/* the illustrative reserve arithmetic (the lesson's OWN teaching numbers) */
const NDTL = 10000
const CRR_PCT = 4
const SLR_PCT = 18
const CRR = NDTL * (CRR_PCT / 100)
const SLR = NDTL * (SLR_PCT / 100)
const FENCES = CRR + SLR
const LENDABLE = NDTL - CRR - SLR

check('E23 CRR: 10,000 x 4% = 400', CRR === 400, String(CRR))
check('E24 SLR: 10,000 x 18% = 1,800', SLR === 1800, String(SLR))
check('E25 fences total 400 + 1,800 = 2,200 (22%)', FENCES === 2200 && r4(FENCES / NDTL) === 0.22)
check('E26 lendable = 10,000 - 400 - 1,800 = 7,800', LENDABLE === 7800, String(LENDABLE))
check('E27 lendable formula NDTL x (1 - 0.04 - 0.18) = 7,800', NDTL * (1 - 0.04 - 0.18) === 7800)
check('E28 CRR earns nothing, SLR share 18% of the book', r4(SLR / NDTL) === 0.18 && r4(CRR / NDTL) === 0.04)

/* structural pins */
const RUNGS = ['policy rate', 'overnight market', 'deposit and lending rates', 'credit demand', 'aggregate demand']
check('E29 transmission ladder has exactly 5 rungs', RUNGS.length === 5)
check('E30 rung order: policy rate first, aggregate demand last', RUNGS[0] === 'policy rate' && RUNGS[4] === 'aggregate demand')
const INSTRUMENTS = ['repo', 'SDF', 'MSF', 'bank rate', 'CRR', 'SLR', 'OMO']
check('E31 instrument census = 7 named', INSTRUMENTS.length === 7)
const rateDials = ['repo', 'SDF', 'MSF', 'bank rate'].every((x) => INSTRUMENTS.includes(x))
const qtyDials = ['CRR', 'SLR'].every((x) => INSTRUMENTS.includes(x))
check('E32 census sorts 4 rate dials + 2 quantity fences + OMO', rateDials && qtyDials && INSTRUMENTS[6] === 'OMO')
const QUIZ_KEY = [1, 4, 4, 0, 4]
check('E33 quiz key pinned [1,4,4,0,4]', JSON.stringify(QUIZ_KEY) === JSON.stringify([1, 4, 4, 0, 4]))
const SET_CENSUS = [2, 3, 3, 3, 2, 2]
check('E34 exercise census 2/3/3/3/2/2 = 15', JSON.stringify(SET_CENSUS) === JSON.stringify([2, 3, 3, 3, 2, 2]) && SET_CENSUS.reduce((a, b) => a + b, 0) === 15)

const engineChecks = checks.length

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */

const L: Lesson = lessonMacro204

// identity
check('P1  id exact macro-mon-rate-ladder', L.id === 'macro-mon-rate-ladder', L.id)
check('P2  number exact 2.4', L.number === '2.4', L.number)
check('P3  title exact', L.title === 'The Rate Ladder Previewed', L.title)
check('P4  concepts 5-8 (7 pinned)', L.concepts.length >= 5 && L.concepts.length <= 8 && L.concepts.length === 7, String(L.concepts.length))
const pinnedConcepts = ['monetary policy committee', 'inflation targeting 4 \u00b1 2', 'repo rate', 'CRR and SLR', 'open-market operations', 'LAF corridor', 'policy transmission']
check('P5  concepts cover all 7 pinned phrases', pinnedConcepts.every((c) => L.concepts.some((x) => x === c)), pinnedConcepts.filter((c) => !L.concepts.some((x) => x === c)).join(' | '))
check('P6  objectives 4-6', (L.objectives?.length ?? 0) >= 4 && (L.objectives?.length ?? 0) <= 6, String(L.objectives?.length))
check('P7  prerequisites exactly [macro-mon-lm-groundwork]', JSON.stringify(L.prerequisites) === JSON.stringify(['macro-mon-lm-groundwork']), JSON.stringify(L.prerequisites))
check('P8  sources exactly the 3 pinned keys', JSON.stringify(L.sources) === JSON.stringify(['rbi-mpc-framework', 'rbi-act-45za', 'ugc-net-econ-syllabus']), JSON.stringify(L.sources))

// prerequisite resolves to the written/pinned lesson 2.3
const spec203 = fs.readFileSync(new URL('./spec-macro203.md', import.meta.url), 'utf-8')
let prereqResolves = false
let prereqWhere = 'nowhere'
try {
  const part203 = fs.readFileSync(new URL('./part-macro203.ts', import.meta.url), 'utf-8')
  if (part203.includes('macro-mon-lm-groundwork')) { prereqResolves = true; prereqWhere = 'part-macro203.ts' }
} catch { /* seat 13-c's part file not landed yet */ }
if (!prereqResolves && spec203.includes('macro-mon-lm-groundwork')) { prereqResolves = true; prereqWhere = 'spec-macro203.md (2.3 pinned; part file pending)' }
check('P9  prerequisite macro-mon-lm-groundwork resolves', prereqResolves, prereqWhere)

// global id uniqueness
const partSrc = fs.readFileSync(new URL('./part-macro204.ts', import.meta.url), 'utf-8')
check('P10 lesson id appears exactly once in the part file', (partSrc.match(/macro-mon-rate-ladder/g) ?? []).length === 1)
const booksDir = path.join(import.meta.dir, '../../../src/data/library/books')
let bookHits = 0
const walk = (dir: string): void => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p)
    else if (e.name.endsWith('.ts')) {
      if (fs.readFileSync(p, 'utf-8').includes('macro-mon-rate-ladder')) bookHits++
    }
  }
}
walk(booksDir)
check('P11 id unique in the book tree (0 pre-assembly, 1 in shipped ch-02)', bookHits <= 1, String(bookHits))

// block census
const kinds = new Map<string, number>()
for (const b of L.blocks) kinds.set(b.kind, (kinds.get(b.kind) ?? 0) + 1)
const k = (s: string): number => kinds.get(s) ?? 0
check('P12 exactly one quiz block', k('quiz') === 1, String(k('quiz')))
check('P13 exactly one exercises block', k('exercises') === 1)
check('P14 headings 6-9', k('heading') >= 6 && k('heading') <= 9, String(k('heading')))
check('P15 paragraphs 12-24', k('para') >= 12 && k('para') <= 24, String(k('para')))
const termsBlocks = L.blocks.filter((b) => b.kind === 'terms') as Array<Extract<typeof L.blocks[number], { kind: 'terms' }>>
const termCount = termsBlocks.reduce((a, t) => a + t.items.length, 0)
const termNames = termsBlocks.flatMap((t) => t.items.map((i) => i.term))
check('P16 terms: 2 blocks, >= 8 entries, repo rate + CRR pinned', termsBlocks.length === 2 && termCount >= 8 && termNames.includes('repo rate') && termNames.includes('CRR (cash reserve ratio)'), `${termsBlocks.length} blocks / ${termCount} entries`)
const derivs = L.blocks.filter((b) => b.kind === 'derivation') as Array<Extract<typeof L.blocks[number], { kind: 'derivation' }>>
check('P17 derivations >= 1 with >= 4 steps each', derivs.length >= 1 && derivs.every((d) => d.steps.length >= 4 && d.result.length > 0), `${derivs.length}, steps ${derivs.map((d) => d.steps.length).join('/')}`)
check('P18 derivation titles + step labels plain (no $)', derivs.every((d) => !d.title.includes('$') && d.steps.every((s) => !s.label.includes('$'))))
const formulas = L.blocks.filter((b) => b.kind === 'formula') as Array<Extract<typeof L.blocks[number], { kind: 'formula' }>>
check('P19 formulas >= 2 carrying latex', formulas.length >= 2 && formulas.every((f) => f.latex.length > 0), String(formulas.length))
check('P20 equation block present', k('equation') === 1)
const examples = L.blocks.filter((b) => b.kind === 'example') as Array<Extract<typeof L.blocks[number], { kind: 'example' }>>
check('P21 examples >= 1 with >= 4 steps', examples.length >= 1 && examples.every((e) => e.steps.length >= 4), String(examples.length))
const tables = L.blocks.filter((b) => b.kind === 'table') as Array<Extract<typeof L.blocks[number], { kind: 'table' }>>
check('P22 tables >= 1', tables.length >= 1, String(tables.length))
const rackTable = tables.find((t) => t.head.includes('Instrument'))
check('P23 instrument rack table lists all 7 in order', !!rackTable && JSON.stringify(rackTable.rows.map((r) => r[0])) === JSON.stringify(['repo rate', 'SDF', 'MSF', 'bank rate', 'CRR', 'SLR', 'OMO']), rackTable ? String(rackTable.rows.length) : 'missing')
const mpcTable = tables.find((t) => t.head.includes('Seat'))
check('P24 MPC census table carries the six seats', !!mpcTable && mpcTable.rows.length === 4 && mpcTable.rows[0][1].includes('the Governor') && mpcTable.rows[3][1].includes('three external members'), mpcTable ? String(mpcTable.rows.length) : 'missing')
check('P25 no image / no algorithm blocks', k('image') === 0 && k('algorithm') === 0)

// callout tones
const tones = new Set(L.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
check('P26 callout tone definition present', tones.has('definition'))
check('P27 callout tone exam present', tones.has('exam'))
check('P28 callout tone warn present', tones.has('warn'))
check('P29 callout tone insight present', tones.has('insight'))
const calloutCount = L.blocks.filter((b) => b.kind === 'callout').length
check('P30 callouts 4-8', calloutCount >= 4 && calloutCount <= 8, String(calloutCount))

// quiz audit
const quiz = L.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
check('P31 quiz has 5 items', quiz?.items.length === 5, String(quiz?.items.length))
check('P32 every quiz item has 5 options', quiz?.items.every((i) => i.options.length === 5) ?? false)
check('P33 every quiz item has a rich explain (>= 120 chars, names >= 4 option texts)', quiz?.items.every((i) => i.explain.length >= 120 && i.options.filter((o) => i.explain.includes(o)).length >= 4) ?? false)
check('P34 quiz key exactly [1,4,4,0,4]', JSON.stringify(quiz?.items.map((i) => i.answer)) === JSON.stringify([1, 4, 4, 0, 4]), JSON.stringify(quiz?.items.map((i) => i.answer)))
check('P35 quiz answer indices in range', quiz?.items.every((i) => i.answer >= 0 && i.answer < i.options.length) ?? false)

// exercises audit
const ex = L.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
check('P36 six sets L1..L6 in order', JSON.stringify(sets.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(sets.map((s) => s.level)))
const counts = sets.map((s) => s.questions.length)
check('P37 set sizes 2/3/3/3/2/2', JSON.stringify(counts) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(counts))
const allQ = sets.flatMap((s) => s.questions)
check('P38 fifteen questions total', allQ.length === 15, String(allQ.length))
check('P39 every question has a non-empty answer', allQ.every((q) => typeof q.answer === 'string' && q.answer.length > 5))
check('P40 every solution is an array of 4-6 lines', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 4 && q.solution.length <= 6), JSON.stringify(allQ.map((q) => q.solution.length)))
check('P41 Cengage chain: every solution closes with Hence', allQ.every((q) => Array.isArray(q.solution) && /hence/i.test(q.solution[q.solution.length - 1] ?? '')))
check('P42 Cengage chain: every solution opens with a connective', allQ.every((q) => /^(split|take|check|now|so|or|hence)/i.test(q.solution[0] ?? '')))
const figQs = allQ.filter((q) => (q.figures?.length ?? 0) > 0)
check('P43 >= 6 of the 15 questions carry figures', figQs.length >= 6, String(figQs.length))
const solFigs = allQ.flatMap((q) => q.figures ?? [])
check('P44 >= 3 solution figures total', solFigs.length >= 3, String(solFigs.length))
check('P45 every solution figure has caption + svg', solFigs.every((f) => f.caption.length > 10 && f.svg.includes('<svg')))

// word floor
const wc = countLessonWords(L)
check('P46 word count >= 6000', wc >= 6000, String(wc))
check('P47 word count in the 6,200-7,200 band', wc >= 6200 && wc <= 7200, String(wc))

// body figures
const bodyFigs = L.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
check('P48 4-5 body figures (the spec plans 5)', bodyFigs.length >= 4 && bodyFigs.length <= 5, String(bodyFigs.length))
check('P49 captions prefix Figure 1..5 \u00b7 in order', bodyFigs.every((f, i) => f.caption.startsWith(`Figure ${i + 1} \u00b7 `)), JSON.stringify(bodyFigs.map((f) => f.caption.slice(0, 9))))

/* pinned numbers printed in the body */
const plainStrings: string[] = []
for (const b of L.blocks) {
  switch (b.kind) {
    case 'para': case 'heading': plainStrings.push(b.text); break
    case 'callout': plainStrings.push(b.title, b.text); break
    case 'terms': for (const t of b.items) plainStrings.push(t.term, t.def); break
    case 'equation': if (b.note) plainStrings.push(b.note); break
    case 'derivation': plainStrings.push(b.title, b.statement, b.result); for (const s of b.steps) plainStrings.push(s.label, s.explanation); break
    case 'example': plainStrings.push(b.title, ...(b.figures ?? []).map((f) => f.caption), ...b.steps); if (b.answer) plainStrings.push(b.answer); break
    case 'figure': plainStrings.push(b.caption); break
    case 'table': if (b.caption) plainStrings.push(b.caption); plainStrings.push(...b.head, ...b.rows.flat()); break
    case 'list': plainStrings.push(...b.items); break
    case 'quiz': for (const i of b.items) plainStrings.push(i.q, i.explain, ...i.options); break
    case 'exercises': for (const s of b.sets) for (const q of s.questions) { plainStrings.push(q.q); plainStrings.push(...(Array.isArray(q.solution) ? q.solution : [q.solution])); if (q.answer) plainStrings.push(q.answer); for (const f of q.figures ?? []) plainStrings.push(f.caption); } break
    case 'formula': plainStrings.push(b.name); if (b.note) plainStrings.push(b.note); break
    case 'algorithm': plainStrings.push(b.title); break
  }
}
plainStrings.push(...L.concepts, ...(L.objectives ?? []))
const joined = plainStrings.join(' ')
check('P50 mandate printed: 4%, \u00b12%, 2\u20136, three consecutive quarters', joined.includes('4%') && joined.includes('\u00b12%') && joined.includes('2\u20136%') && joined.includes('three consecutive quarters'))
check('P51 MPC census printed: six members, casting vote, every two months', joined.includes('six members') && joined.includes('casting vote') && joined.includes('every two months'))
check('P52 corridor at 6.00 printed: 5.75 / 6.25 / 50 bp', joined.includes('5.75') && joined.includes('6.25') && joined.includes('50 bp'))
check('P53 shifted corridor printed: repo 6.50 -> 6.25\u20136.75', joined.includes('6.50') && joined.includes('6.25\u20136.75'))
check('P54 reserve arithmetic printed: 10,000 / 400 / 1,800 / 7,800', joined.includes('10,000') && joined.includes('400') && joined.includes('1,800') && joined.includes('7,800'))
check('P55 ladder sentence printed', joined.includes('policy rate \u2192 overnight market \u2192 deposit and lending rates \u2192 credit demand \u2192 aggregate demand'))
check('P56 instrument census printed', ['repo', 'SDF', 'MSF', 'bank rate', 'CRR', 'SLR', 'OMO'].every((i) => joined.includes(i)))
check('P57 SDF = repo \u2212 25 bp and MSF = repo + 25 bp printed plain', joined.includes('SDF = repo \u2212 25 bp') && joined.includes('MSF = repo + 25 bp'))
check('P58 no-duplication doorway named', joined.includes('monetary-economics book') && joined.includes('term structure'))
check('P59 quiz key facts printed', joined.includes('4% CPI') && joined.includes('cash') && joined.includes('Reserve Bank'))
check('P60 illustrative marking present (the NDTL is OURS)', joined.includes('illustrative') && joined.includes('teaching'))

/* ---------------- runtime svg hygiene ------------------------------ */
const allSvgs: string[] = [
  ...bodyFigs.map((f) => f.svg),
  ...solFigs.map((f) => f.svg),
  ...examples.flatMap((e) => (e.figures ?? []).map((f) => f.svg)),
]
const ALLOWED = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c',
  '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#1c1917', '#fffdf5',
])
const textContents = (svg: string): string[] => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1])
const attrs = (svg: string, name: string): number[] => [...svg.matchAll(new RegExp(`${name}="([0-9.]+)"`, 'g'))].map((m) => Number(m[1]))

check('P61 every svg carries role="img" + aria-label + viewBox', allSvgs.length > 0 && allSvgs.every((s) => s.includes('role="img"') && s.includes('aria-label="') && s.includes('viewBox="0 0')))
check('P62 total svg count = 11 (5 body + 6 solution)', allSvgs.length === 11, String(allSvgs.length))
check('P63 aria labels carry no caret and no $', allSvgs.every((s) => !s.match(/aria-label="[^"]*[\^$]/)))
check('P64 svg text is plain: no $, no backslash, no caret', allSvgs.every((s) => textContents(s).every((t) => !/[$\\^]/.test(t))))
check('P65 svg text: no hyphen-minus before a digit', allSvgs.every((s) => textContents(s).every((t) => !/-\d/.test(t))), allSvgs.flatMap((s) => textContents(s)).find((t) => /-\d/.test(t)) ?? '')
check('P66 svg text uses Unicode minus U+2212 for the corridor floors', allSvgs.some((s) => textContents(s).some((t) => t.includes('\u2212'))))
check('P67 svg font sizes >= 10.5', allSvgs.every((s) => attrs(s, 'font-size').every((v) => v >= 10.5)), String(Math.min(...allSvgs.flatMap((s) => attrs(s, 'font-size')))))
check('P68 svg stroke widths >= 1.2', allSvgs.every((s) => attrs(s, 'stroke-width').every((v) => v >= 1.2)), String(Math.min(...allSvgs.flatMap((s) => attrs(s, 'stroke-width')))))
const svgHexes = allSvgs.flatMap((s) => [...s.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase()))
check('P69 svg palette hexes only (warm vivid set)', svgHexes.every((h) => ALLOWED.has(h)), JSON.stringify([...new Set(svgHexes)]))
check('P70 badge pattern used with the dark digit ink', partSrc.includes('macro2DBadge') && partSrc.includes('#1c1917'))

/* ---------------- raw-source hygiene ------------------------------- */
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
check('P71 no retired hexes', retired.every((h) => !partSrc.includes(h)))
const blue = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca', '#60a5fa', '#0ea5e9']
check('P72 no blue/indigo hexes', blue.every((h) => !partSrc.includes(h)))
const srcHexes = [...new Set((partSrc.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((h) => h.toLowerCase()))]
check('P73 palette subset law (raw source)', srcHexes.every((h) => ALLOWED.has(h)), srcHexes.join(','))

const noMath = partSrc.replace(/\$[^$]*\$/g, ' M ').replace(/(latex|formula): '[^']*'/g, ' L ')
check('P74 no caret outside $...$/latex/formula', !noMath.includes('^'))
const lone = (noMath.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
const badU = partSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
check('P75 no lone backslash-letter outside $...$/latex/formula', lone.length === 0 && badU.length === 0, [...lone.slice(0, 4), ...badU.slice(0, 2)].join(' '))

const allowedNonAscii = new Set(['\u2019', '\u2014', '\u00b7', '\u00d7', '\u2212', '\u2192', '\u00b1', '\u2013', '\u201c', '\u201d', '\u00f7'])
const badChars = [...new Set([...partSrc].filter((c) => c.charCodeAt(0) > 126 && !allowedNonAscii.has(c)))]
check('P76 no unlisted non-ASCII in source', badChars.length === 0, badChars.map((c) => `U+${c.charCodeAt(0).toString(16)}`).join(','))

check('P77 no placeholders or console.log in part', !/TODO|XXX|FIXME|\u3010|console\.log/.test(partSrc))
check('P78 lists: one roman 5-rung ladder', (() => {
  const lists = L.blocks.filter((b) => b.kind === 'list') as Array<Extract<typeof b, { kind: 'list' }>>
  return lists.some((l) => l.marker === 'roman' && l.items.length === 5)
})())
check('P79 plain strings carry no caret', plainStrings.every((s) => !s.includes('^')))
check('P80 prose carries no lone backslash-TeX outside $...$', plainStrings.every((s) => !/\\[a-zA-Z]/.test(s.replace(/\$[^$]*\$/g, ''))))

/* ------------------------------------------------------------------ */
/* report                                                              */
/* ------------------------------------------------------------------ */
let pass = 0
const fails: Array<{ name: string; detail: string }> = []
for (const c of checks) {
  if (c.ok) pass++
  else fails.push({ name: c.name, detail: c.detail })
  console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  \u2014 ${c.detail}` : ''}`)
}
console.log('')
console.log(`engine checks: ${engineChecks}  pin checks: ${checks.length - engineChecks}  total: ${checks.length}`)
if (fails.length > 0) {
  console.log(`\nFAILS (${fails.length}):`)
  for (const f of fails) console.log(`  ${f.name} \u2014 ${f.detail}`)
  console.log(`ENGINE: ${pass} PASS / ${fails.length} FAIL`)
  process.exit(1)
}
console.log(`\nwords (countLessonWords): ${wc}`)
console.log(`figures: body ${bodyFigs.length} / solution ${solFigs.length} (questions with figures: ${figQs.length})`)
console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
