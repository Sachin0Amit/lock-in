import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro201 } from './part-macro201'

/**
 * v-macro201.ts — verification engine for macroeconomics lesson 2.1
 * "The Measures Census" (EXAM-GAP LANE RUN 13, seat 13-a).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro201.md from
 * primitives declared here (the part object is NOT read in this section).
 * PIN section: audits the part object — block census, quiz key, 5×5 quiz
 * with explains, the 15-exercise census 2/3/3/3/2/2, array solutions,
 * solution figures, word floor, body-figure captions, svg hygiene
 * (plain text, U+2212 minus, no caret, aria, palette hexes, font sizes,
 * stroke widths), prerequisites exact and resolving, id uniqueness.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macro-ch02-wip/v-macro201.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */
import * as fs from 'node:fs'
import * as path from 'node:path'

export {}
const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }
const close = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol
const r3 = (v: number): number => Math.round(v * 1000) / 1000

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */

// the illustrative measures census (teaching numbers pinned by the spec)
const CUR = 400          // currency with the public
const DD = 350           // demand deposits
const OD = 10            // other deposits with the RBI
const PO_SAV = 25        // post-office savings deposits
const TD = 440           // time deposits with commercial banks
const PO_TOT = 35        // total post-office deposits (excluding NSCs)

const M1 = CUR + DD + OD
const M2 = M1 + PO_SAV
const M3 = M1 + TD
const M4 = M3 + PO_TOT

check('E1  M1 = 400+350+10 = 760', M1 === 760, String(M1))
check('E2  M2 = 760+25 = 785', M2 === 785, String(M2))
check('E3  M3 = 760+440 = 1,200', M3 === 1200, String(M3))
check('E4  M4 = 1,200+35 = 1,235', M4 === 1235, String(M4))
check('E5  ring deltas 25 / 440 / 35 off the core', M2 - M1 === 25 && M3 - M1 === 440 && M4 - M3 === 35)
check('E6  size order 760 < 785 < 1,200 < 1,235', M1 < M2 && M2 < M3 && M3 < M4)
check('E7  nesting M1 <= M2 <= M3 <= M4', M1 <= M2 && M2 <= M3 && M3 <= M4)

// high-powered money census
const CIRC = 380         // currency in circulation
const BANKERS = 60       // bankers' deposits with the RBI
const OD2 = 10           // other deposits with the RBI
const H = CIRC + BANKERS + OD2
check('E8  H = 380+60+10 = 450', H === 450, String(H))
check('E9  OD shared by both ledgers (OD = OD2 = 10)', OD === 10 && OD2 === 10)
check('E10 currency is the largest slab of H', CIRC > BANKERS && CIRC > OD2)

// the multipliers
const rrSimple = 0.10
const simpleM = 1 / rrSimple
check('E11 simple deposit multiplier 1/0.10 = 10', close(simpleM, 10))

const crBase = 0.5
const rrBase = 0.1
const mBase = (1 + crBase) / (crBase + rrBase)
check('E12 refined multiplier (1+0.5)/(0.5+0.1) = 2.5', close(mBase, 2.5))
const Hworld = 1000
const Mworld = mBase * Hworld
check('E13 M = 2.5 × 1,000 = 2,500', close(Mworld, 2500))

const crLever = 0.6
const mCr = (1 + crLever) / (crLever + rrBase)
check('E14 lever 1: 1.6/0.7 ≈ 2.286', r3(mCr) === 2.286, String(r3(mCr)))
const rrLever = 0.2
const mRr = (1 + crBase) / (crBase + rrLever)
check('E15 lever 2: 1.5/0.7 ≈ 2.143', r3(mRr) === 2.143, String(r3(mRr)))
check('E16 m falls as cr rises (2.5 -> 2.286)', mBase > mCr)
check('E17 m falls as rr rises (2.5 -> 2.143)', mBase > mRr)

// limit cases and reverse drills
const mNoLeak = (1 + 0) / (0 + rrBase)
check('E18 cr = 0 collapses to 1/rr = 10', close(mNoLeak, 10) && close(mNoLeak, simpleM))
const mReverse = mBase * 800
check('E19 reverse drill m=2.5, H=800 -> M=2,000', close(mReverse, 2000))
const mSeed = 1 / 0.125
check('E20 ladder seed rr=12.5% -> 8', close(mSeed, 8))

// structural pins
const FUNCTIONS_OF_MONEY = ['medium of exchange', 'measure of value', 'standard of deferred payments', 'store of value']
check('E21 four functions of money', FUNCTIONS_OF_MONEY.length === 4)
const QUIZ_KEY = [0, 0, 2, 1, 1]
check('E22 quiz key pinned [0,0,2,1,1]', JSON.stringify(QUIZ_KEY) === JSON.stringify([0, 0, 2, 1, 1]))
const SET_CENSUS = [2, 3, 3, 3, 2, 2]
check('E23 exercise census 2/3/3/3/2/2 = 15', SET_CENSUS.reduce((a, b) => a + b, 0) === 15)
check('E24 M4 builds from the core + time deposits + post-office total', CUR + DD + OD + TD + PO_TOT === 1235)

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */

const L: Lesson = lessonMacro201

// identity
check('P1  id exact', L.id === 'macro-mon-measures-census', L.id)
check('P2  number exact 2.1', L.number === '2.1', L.number)
check('P3  title exact', L.title === 'The Measures Census', L.title)
check('P4  concepts 5-8', L.concepts.length >= 5 && L.concepts.length <= 8, String(L.concepts.length))
check('P5  objectives 4-6', (L.objectives?.length ?? 0) >= 4 && (L.objectives?.length ?? 0) <= 6, String(L.objectives?.length))
check('P6  prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['macro-nia-three-lenses']))
check('P7  sources exact', JSON.stringify(L.sources) === JSON.stringify(['ncert-12-macro-leec103', 'rbi-money-supply-measures', 'ugc-net-econ-syllabus']))

// prerequisites resolve to WRITTEN lessons (ch.1 of the macroeconomics book)
const ch1Path = path.join(import.meta.dir, '../../../src/data/library/books/economics-commerce/macroeconomics/ch-01.ts')
const ch1Src = fs.readFileSync(ch1Path, 'utf-8')
check('P8  prerequisite macro-nia-three-lenses written in ch.1', ch1Src.includes("id: 'macro-nia-three-lenses'"))

// global id uniqueness: the lesson id appears exactly once (the part file),
// and nowhere in the book tree
const partPath = path.join(import.meta.dir, 'part-macro201.ts')
const partSrc = fs.readFileSync(partPath, 'utf-8')
const partHits = partSrc.split("id: 'macro-mon-measures-census'").length - 1
check('P9  id declared exactly once in the part file', partHits === 1, String(partHits))
const booksDir = path.join(import.meta.dir, '../../../src/data/library/books')
let bookHits = 0
const walk = (dir: string): void => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p)
    else if (e.name.endsWith('.ts')) {
      if (fs.readFileSync(p, 'utf-8').includes("id: 'macro-mon-measures-census'")) bookHits++
    }
  }
}
walk(booksDir)
check('P10 id unique in the book tree (0 pre-assembly, 1 in shipped ch-02)', bookHits <= 1, String(bookHits))

// block census
const kinds = new Map<string, number>()
for (const b of L.blocks) kinds.set(b.kind, (kinds.get(b.kind) ?? 0) + 1)
const k = (s: string): number => kinds.get(s) ?? 0
check('P11 exactly one quiz block', k('quiz') === 1)
check('P12 exactly one exercises block', k('exercises') === 1)
check('P13 headings >= 5', k('heading') >= 5, String(k('heading')))
check('P14 paras >= 10', k('para') >= 10, String(k('para')))
check('P15 terms blocks with >= 2 total terms', k('terms') >= 1 && L.blocks.filter(b => b.kind === 'terms').reduce((a, b) => a + (b.kind === 'terms' ? b.items.length : 0), 0) >= 2)
check('P16 derivations >= 1', k('derivation') >= 1)
check('P17 formulas >= 2', k('formula') >= 2, String(k('formula')))
check('P18 examples >= 1', k('example') >= 1)
check('P19 tables >= 1', k('table') >= 1)
check('P20 no image / no algorithm blocks', k('image') === 0 && k('algorithm') === 0)

// callout tones
const tones = new Set(L.blocks.filter(b => b.kind === 'callout').map(b => (b as { tone: string }).tone))
check('P21 callout tone definition present', tones.has('definition'))
check('P22 callout tone exam present', tones.has('exam'))
check('P23 callout tone warn present', tones.has('warn'))
check('P24 callout tone insight present', tones.has('insight'))

// quiz audit
const quiz = L.blocks.find(b => b.kind === 'quiz') as Extract<typeof L.blocks[number], { kind: 'quiz' }>
check('P25 quiz has 5 items', quiz.items.length === 5, String(quiz.items.length))
check('P26 every quiz item has 5 options', quiz.items.every(i => i.options.length === 5))
check('P27 every quiz item has an explain', quiz.items.every(i => typeof i.explain === 'string' && i.explain.length > 40))
check('P28 quiz key exactly [0,0,2,1,1]', JSON.stringify(quiz.items.map(i => i.answer)) === JSON.stringify([0, 0, 2, 1, 1]), JSON.stringify(quiz.items.map(i => i.answer)))

// exercises audit
const ex = L.blocks.find(b => b.kind === 'exercises') as Extract<typeof L.blocks[number], { kind: 'exercises' }>
check('P29 six sets L1..L6 in order', JSON.stringify(ex.sets.map(s => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']))
const counts = ex.sets.map(s => s.questions.length)
check('P30 set sizes 2/3/3/3/2/2', JSON.stringify(counts) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(counts))
const allQ = ex.sets.flatMap(s => s.questions)
check('P31 fifteen questions total', allQ.length === 15, String(allQ.length))
check('P32 every question has a non-empty answer string', allQ.every(q => typeof q.answer === 'string' && q.answer.length > 5))
check('P33 every solution is an array of >= 3 lines', allQ.every(q => Array.isArray(q.solution) && q.solution.length >= 3))
const figQs = allQ.filter(q => (q.figures?.length ?? 0) > 0)
check('P34 >= 6 questions carry figures', figQs.length >= 6, String(figQs.length))
const solFigs = allQ.flatMap(q => q.figures ?? [])
check('P35 >= 3 solution figures total', solFigs.length >= 3, String(solFigs.length))
check('P36 every solution figure has caption + svg', solFigs.every(f => f.caption.length > 10 && f.svg.includes('<svg')))

// word floor
const wc = countLessonWords(L)
check('P37 word count >= 6000', wc >= 6000, String(wc))
check('P38 word count in the 6,200-7,200 band', wc >= 6200 && wc <= 7200, String(wc))

// body figures
const bodyFigs = L.blocks.filter(b => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
check('P39 4-5 body figures', bodyFigs.length >= 4 && bodyFigs.length <= 5, String(bodyFigs.length))
check('P40 captions prefix Figure 1..5 · in order', bodyFigs.every((f, i) => f.caption.startsWith(`Figure ${i + 1} · `)))

// the census table prints the pinned running totals
const tab = L.blocks.find(b => b.kind === 'table') as Extract<typeof L.blocks[number], { kind: 'table' }>
check('P41 census table totals 760/785/1,200/1,235', JSON.stringify(tab.rows.map(r => r[3])) === JSON.stringify(['760', '785', '1,200', '1,235']), JSON.stringify(tab.rows.map(r => r[3])))

/* ---------------- svg hygiene ------------------------------------- */
const allSvgs: string[] = [
  ...bodyFigs.map(f => f.svg),
  ...solFigs.map(f => f.svg),
]
const ALLOWED = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c',
  '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#1c1917', '#fffdf5',
])
const textContents = (svg: string): string[] => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1])
const attrs = (svg: string, name: string): number[] => [...svg.matchAll(new RegExp(`${name}="([0-9.]+)"`, 'g'))].map(m => Number(m[1]))

check('P42 every svg carries role="img" + aria-label', allSvgs.every(s => s.includes('role="img"') && s.includes('aria-label=')))
check('P43 aria labels carry no caret', allSvgs.every(s => !s.match(/aria-label="[^"]*\^/)))
check('P44 svg text is plain: no $ and no TeX', allSvgs.every(s => textContents(s).every(t => !t.includes('$') && !t.includes('\\'))))
check('P45 svg text: no caret anywhere', allSvgs.every(s => textContents(s).every(t => !t.includes('^'))))
check('P46 svg text: no hyphen-minus before a digit (U+2212 only)', allSvgs.every(s => textContents(s).every(t => !/-\s*\d/.test(t))))
check('P47 svg font sizes >= 10.5', allSvgs.every(s => attrs(s, 'font-size').every(v => v >= 10.5)), JSON.stringify(allSvgs.map(s => Math.min(...attrs(s, 'font-size')))))
check('P48 svg stroke widths >= 1.2', allSvgs.every(s => attrs(s, 'stroke-width').every(v => v >= 1.2)))
const hexes = allSvgs.flatMap(s => [...s.matchAll(/#[0-9a-fA-F]{6}/g)].map(m => m[0].toLowerCase()))
check('P49 palette hexes only (no blue/indigo/retired)', hexes.every(h => ALLOWED.has(h)), JSON.stringify([...new Set(hexes)]))
check('P50 svg geometry: every svg has a viewBox with margin', allSvgs.every(s => /viewBox="0 0 \d+(\.\d+)? \d+(\.\d+)?"/.test(s)))

/* ---------------- plain-text hygiene (caret + lone backslash law) -- */
const plainStrings: string[] = []
for (const b of L.blocks) {
  switch (b.kind) {
    case 'para': case 'heading': plainStrings.push(b.text); break
    case 'callout': plainStrings.push(b.title, b.text); break
    case 'terms': for (const t of b.items) plainStrings.push(t.term, t.def); break
    case 'equation': if (b.note) plainStrings.push(b.note); break
    case 'derivation': plainStrings.push(b.title, b.statement, b.result); for (const s of b.steps) plainStrings.push(s.label, s.explanation); break
    case 'example': plainStrings.push(b.title, ...(b.figures ?? []).map(f => f.caption), ...b.steps); if (b.answer) plainStrings.push(b.answer); break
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
check('P51 no caret ^ in any plain-rendered string', plainStrings.every(s => !s.includes('^')))
check('P52 no lone backslash in prose (TeX only inside $...$ with double backslashes in source)', plainStrings.every(s => !/\\[a-zA-Z]/.test(s.replace(/\$[^$]*\$/g, ''))))
check('P53 no caret in concepts/objectives', ![...L.concepts, ...(L.objectives ?? [])].some(s => s.includes('^')))

// source-level law: every TeX command in the TS source is double-backslashed
const loneInSrc = partSrc.match(/(^|[^\\])\\[a-zA-Z]/g) ?? []
check('P54 TS source has zero lone backslash-letter sequences', loneInSrc.length === 0, JSON.stringify(loneInSrc.slice(0, 3)))

// pinned numbers actually printed where the spec demands them
const joined = plainStrings.join(' ')
check('P55 census numbers 760/785/1,200/1,235 printed in the body', joined.includes('760') && joined.includes('785') && joined.includes('1,200') && joined.includes('1,235'))
check('P56 H = 450 printed in the body', joined.includes('450'))
check('P57 multiplier world 2.5 and 2,500 printed', joined.includes('2.5') && joined.includes('2,500'))
check('P58 lever values 2.286 and 2.143 printed', joined.includes('2.286') && joined.includes('2.143'))
check('P59 simple multiplier 10 printed', joined.includes('10'))
check('P60 fiat money taught and named', joined.includes('fiat money'))
check('P61 liquidity ordering M1 > M2 > M3 > M4 printed', joined.includes('M1 > M2 > M3 > M4'))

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
