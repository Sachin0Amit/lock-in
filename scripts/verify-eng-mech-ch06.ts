import { chapter6, lessonMech601, lessonMech602, lessonMech603 } from '../src/data/library/books/engineering/engineering-mechanics/ch-06'
import { engineeringMechanics } from '../src/data/library/books/engineering/engineering-mechanics/book'
import { countLessonWords } from '../src/data/library/types'
import { execSync } from 'node:child_process'
import { readFileSync, existsSync } from 'node:fs'

export {}

/**
 * verify-eng-mech-ch06.ts — the chapter verifier for ENGINEERING MECHANICS
 * (book #1 of the Engineering shelf), chapter 6 "Virtual Work" — CLOSED
 * COMPLETE 3 of 3 (mech601..mech603; the ground + engine banked at RUN 10,
 * the three seats authored and closed at RUN 11, 2026-12-14).
 *
 *   (PINS)     the shared pin engine re-run GREEN as a subprocess (39/39)
 *   (MECH601)  6.1 virtual-work re-derivations + shipped-structure checks
 *   (MECH602)  6.2 machine/efficiency re-derivations + structure checks
 *   (MECH603)  6.3 potential-energy re-derivations + structure checks
 *   (Z)        the CLOSED chapter census — the honest 3-of-3 shape
 *
 * Every 6-dp string mirrors scripts/pin_check_mech6.py (39/39 ALL GREEN);
 * the 6.3 stability verdicts mirror the engine's bisection convention
 * exactly (200 halvings from the (0, 1.5) bracket).
 */

type SectionResult = { id: string; pass: number; fail: number }

let P = 0
let F = 0
const ok = (name: string, cond: boolean, detail = ''): void => {
  if (cond) P++
  else {
    F++
    console.log(`  FAIL ${name} — ${detail}`)
  }
}
const near = (a: number, b: number, tol: number): boolean => Math.abs(a - b) <= tol * Math.max(1.0, Math.abs(a), Math.abs(b))
const pin = (name: string, computed: number, lit: number): boolean => {
  const good = near(computed, lit, 1e-6)
  ok(name, good, `computed ${computed} != pinned ${lit}`)
  return good
}

const CH06_SRC = new URL('../src/data/library/books/engineering/engineering-mechanics/ch-06.ts', import.meta.url).pathname

/* ---------- structure probes shared by the three seat sections ---------- */
type Lesson = typeof lessonMech601
const quizKey = (l: Lesson): string => {
  const q = l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined
  return q ? q.items.map((i) => i.answer).join('') : 'none'
}
const exCensus = (l: Lesson): string => {
  const e = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: unknown[] }> } | undefined
  return e ? e.sets.map((s) => `${s.level}:${s.questions.length}`).join(',') : 'none'
}
const solFigs = (l: Lesson): number => {
  const e = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ questions: Array<{ figures?: unknown[] }> }> } | undefined
  return e ? e.sets.flatMap((s) => s.questions).filter((q) => (q.figures?.length ?? 0) > 0).length : 0
}
const bodyFigs = (l: Lesson): number => l.blocks.filter((b) => b.kind === 'figure').length

function seatStructure(id: string, l: Lesson, wantKey: string, wantEx: string, floor: number): void {
  ok(`${id} identity`, l.id.startsWith('mech-') && l.number.startsWith('6.'), `${l.number}|${l.id}`)
  const wc = countLessonWords(l)
  ok(`${id} word floor >= ${floor}`, wc >= floor, String(wc))
  ok(`${id} quiz key ${wantKey}`, quizKey(l) === wantKey, quizKey(l))
  ok(`${id} exercises ${wantEx}`, exCensus(l) === wantEx, exCensus(l))
  ok(`${id} 6 body figures`, bodyFigs(l) >= 6, String(bodyFigs(l)))
  ok(`${id} >= 2 solution figures`, solFigs(l) >= 2, String(solFigs(l)))
  ok(`${id} terms + formula present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
  ok(`${id} sources exact`, JSON.stringify(l.sources ?? []) === JSON.stringify(['boresi-schmidt-engineering-mechanics', 'me101-iitg-virtual-work', 'hibbeler-14e-statics']), JSON.stringify(l.sources))
  const q = l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ explain: string }> } | undefined
  ok(`${id} quiz explains >= 60`, !!q && q.items.every((i) => i.explain.length >= 60), '')
}

async function sectionPins(): Promise<SectionResult> {
  console.log('== SECTION PINS: the shared engine re-run ==')
  const out = execSync('python3 scripts/pin_check_mech6.py', { encoding: 'utf8', cwd: new URL('..', import.meta.url).pathname })
  const passLines = out.split('\n').filter((s) => s.startsWith('PASS ')).length
  ok('engine exit clean (ALL PINS GREEN, 39 PASS lines)', out.includes('ALL PINS GREEN') && passLines === 39, `passLines=${passLines} tail=${out.split('\n').slice(-2).join(' | ')}`)
  return { id: 'PINS', pass: P, fail: F }
}

function reset(): void { P = 0; F = 0 }

function section601(): SectionResult {
  reset()
  console.log('== SECTION 601: 6.1 The Principle Stated and First Applied ==')
  pin('601 bell crank P = bW/a', (120 * 600) / 80, 900)
  pin('601 rod-wall P = (W/2)·cot(60°)', (200 / 2) / Math.tan(Math.PI / 3), 57.735026918962596)
  pin('601 rod-wall 3dp', Math.round(((200 / 2) / Math.tan(Math.PI / 3)) * 1000) / 1000, 57.735)
  // the calculus route: yC = (l/2)·sinθ, xA = l·cosθ; P·(−l·sinθ) − W·(l/2)·cosθ = 0
  const l2 = 2.0
  pin('601 rod-wall via calculus', -(200 * (l2 / 2) * Math.cos(Math.PI / 3)) / (-l2 * Math.sin(Math.PI / 3)), 57.735026918962596)
  ok('601 the two routes agree term for term', near((200 / 2) / Math.tan(Math.PI / 3), -(200 * (l2 / 2) * Math.cos(Math.PI / 3)) / (-l2 * Math.sin(Math.PI / 3)), 1e-12), '')
  pin('601 scissor P/Q', (40 / 30) * (1 + 180 / 60), 16 / 3)
  pin('601 scissor P 6dp', Math.round(((40 / 30) * (1 + 180 / 60)) * 1e6) / 1e6, 5.333333)
  pin('601 scissor P for Q=90', (16 / 3) * 90, 480)
  pin('601 couple virtual work', 45 * 0.02, 0.9)
  seatStructure('MECH601', lessonMech601, '14203', 'L1:3,L2:3,L3:2,L4:2,L5:2,L6:1', 6000)
  return { id: '601', pass: P, fail: F }
}

function section602(): SectionResult {
  reset()
  console.log('== SECTION 602: 6.2 Machines and Linked Bodies by Virtual Work ==')
  pin('602 pliers F = P·a/b', (150 * 180) / 60, 450)
  pin('602 pulley-crank P = W·d4/d1', (400 * 0.5) / 2, 100)
  pin('602 pulley delta ratio', 0.5 / 2, 0.25)
  const P7 = (10000 * 6) / (2 * Math.PI * 150)
  pin('602 screw jack ideal P 6dp', P7, 63.66197723675814)
  pin('602 screw jack 3dp', Math.round(P7 * 1000) / 1000, 63.662)
  const lam = (Math.atan(6 / (2 * Math.PI * 150)) * 180) / Math.PI
  const phi = (Math.atan(0.10) * 180) / Math.PI
  pin('602 lead angle 3dp', Math.round(lam * 1000) / 1000, 0.365)
  pin('602 friction angle 3dp', Math.round(phi * 1000) / 1000, 5.711)
  const e62 = Math.tan((lam * Math.PI) / 180) / Math.tan(((lam + phi) * Math.PI) / 180)
  pin('602 screw efficiency 3dp', Math.round(e62 * 1000) / 1000, 0.060)
  pin('602 screw actual effort 6dp', Math.round((P7 / e62) * 1e6) / 1e6, 1064.339557)
  pin('602 work balance', 500 * 6, 3000)
  seatStructure('MECH602', lessonMech602, '41320', 'L1:3,L2:3,L3:2,L4:2,L5:2,L6:1', 6000)
  return { id: '602', pass: P, fail: F }
}

function section603(): SectionResult {
  reset()
  console.log('== SECTION 603: 6.3 The Potential-Energy Reading ==')
  // the spring-board: k = 4 N/mm, arm 150 mm, W = 40 N at 200 mm
  const k10 = 4.0, arm10 = 150.0, W10 = 40.0, armW = 200.0
  const V = (q: number): number => 0.5 * k10 * (arm10 * q) ** 2 - W10 * armW * Math.sin(q)
  const dV = (q: number): number => k10 * arm10 * arm10 * q - W10 * armW * Math.cos(q)
  let lo = 0.0, hi = 1.5
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2
    if (dV(mid) > 0) hi = mid
    else lo = mid
  }
  const qEq = (lo + hi) / 2
  pin('603 q_eq 6dp', Math.round(qEq * 1e6) / 1e6, 0.088541)
  ok('603 dV at equilibrium ~ 0', Math.abs(dV(qEq)) < 1e-6, String(dV(qEq)))
  pin('603 d2V = 90000 + 8000·sin(q)', k10 * arm10 * arm10 + W10 * armW * Math.sin(qEq), 90707.40045148377)
  // the value register
  pin('603 spring term 6dp', Math.round(0.5 * k10 * (arm10 * qEq) ** 2 * 1e6) / 1e6, 352.77547)
  pin('603 weight term 6dp', Math.round(-W10 * armW * Math.sin(qEq) * 1e6) / 1e6, -707.400451)
  pin('603 V at q_eq 6dp', Math.round(V(qEq) * 1e6) / 1e6, -354.624981)
  ok('603 V(0) = 0', Math.abs(V(0)) < 1e-12, String(V(0)))
  ok('603 term sum closes', near(352.77547 - 707.400451, -354.624981, 1e-6), '')
  // the honest inverted crest
  ok('603 inverted dV/dq at 0 = 0', Math.abs(-W10 * armW * Math.sin(0)) < 1e-12, '')
  pin('603 inverted d2V(0)', -W10 * armW, -8000)
  // the honest neutral rail (finite difference at two positions)
  const Vrail = (q: number): number => W10 * 0.6
  for (const qq of [0.3, 0.9]) {
    const dVfd = (Vrail(qq + 1e-6) - Vrail(qq - 1e-6)) / 2e-6
    ok(`603 rail dV/dq at ${qq} (fd) = 0`, Math.abs(dVfd) < 1e-6, String(dVfd))
  }
  pin('603 rail V = W·h', W10 * 0.6, 24)
  // the quadratic well + the spring seat
  const c14 = 12.0, q0 = 0.4
  ok('603 well dV(q0) = 0', Math.abs(c14 * (q0 - q0)) < 1e-12, '')
  pin('603 well d2V', c14, 12)
  pin('603 spring seat s = W/(2k)', 24 / (2 * 3), 4.0)
  // the E10 board (k = 5, arm 120, W = 50 at 180) and E12 board (k = 2, arm 100, W = 25 at 150)
  const board = (k: number, arm: number, W: number, aw: number): number => {
    const dv = (q: number): number => k * arm * arm * q - W * aw * Math.cos(q)
    let lo2 = 0.0, hi2 = 1.5
    for (let i = 0; i < 200; i++) {
      const mid = (lo2 + hi2) / 2
      if (dv(mid) > 0) hi2 = mid
      else lo2 = mid
    }
    return (lo2 + hi2) / 2
  }
  const q10 = board(5, 120, 50, 180)
  pin('603 E10 q_eq 6dp', Math.round(q10 * 1e6) / 1e6, 0.12404)
  pin('603 E10 d2V', 5 * 120 * 120 + 50 * 180 * Math.sin(q10), 73113.49608641505)
  const q12 = board(2, 100, 25, 150)
  pin('603 E12 q_eq 6dp', Math.round(q12 * 1e6) / 1e6, 0.184324)
  pin('603 E12 d2V', 2 * 100 * 100 + 25 * 150 * Math.sin(q12), 20687.30695876483)
  seatStructure('MECH603', lessonMech603, '20413', 'L1:3,L2:3,L3:2,L4:2,L5:2,L6:1', 6000)
  return { id: '603', pass: P, fail: F }
}

function sectionZ(): SectionResult {
  reset()
  console.log('== SECTION Z: the CLOSED chapter census (3 of 3 honest) ==')
  ok('Z01 chapter number is 6', chapter6.number === 6, String(chapter6.number))
  ok('Z02 chapter slug', chapter6.slug === 'virtual-work', chapter6.slug)
  ok('Z03 chapter status complete (3 of 3 shipped)', chapter6.status === 'complete', chapter6.status)
  ok('Z04 THREE lessons shipped', chapter6.lessons.length === 3, String(chapter6.lessons.length))
  ok('Z05 plannedLessons empty', JSON.stringify(chapter6.plannedLessons ?? []) === '[]', JSON.stringify(chapter6.plannedLessons ?? []))
  ok('Z06 lesson identities exact', chapter6.lessons[0]?.id === 'mech-virtual-work-principle' && chapter6.lessons[1]?.id === 'mech-machines-linked-bodies-virtual-work' && chapter6.lessons[2]?.id === 'mech-potential-energy-reading'
    && chapter6.lessons.map((l) => l.number).join(',') === '6.1,6.2,6.3', chapter6.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  const words = chapter6.lessons.map((l) => countLessonWords(l))
  ok('Z07 all three word floors >= 6000', words.every((w) => w >= 6000), words.join(','))
  const total = words.reduce((a, b) => a + b, 0)
  ok('Z08 chapter words > 18000', total > 18000, String(total))
  const keys = chapter6.lessons.map(quizKey)
  const wantKeys = ['14203', '41320', '20413']
  ok('Z09 quiz keys are the pinned three', JSON.stringify(keys) === JSON.stringify(wantKeys), keys.join(','))
  const prior = ['12031', '20312', '03120', '31023', '10231', '23102', '01320', '32013', '13023', '20313', '02133', '31203', '23120', '31022', '13203', '02313']
  ok('Z10 keys pairwise distinct + disjoint from chs 1-5 sixteen', new Set(keys).size === 3 && keys.every((k) => !prior.includes(k)), keys.join(','))
  ok('Z11 prereq chain wires the chapter', JSON.stringify(chapter6.lessons[0].prerequisites) === JSON.stringify(['mech-frames-and-machines-multi-force-members', 'mech-moments-couples-and-their-algebra'])
    && JSON.stringify(chapter6.lessons[1].prerequisites) === JSON.stringify(['mech-frames-and-machines-multi-force-members', 'mech-wedges-and-the-screw-jack'])
    && JSON.stringify(chapter6.lessons[2].prerequisites) === JSON.stringify(['mech-centroids-by-composite-parts', 'mech-moments-couples-and-their-algebra']), chapter6.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
  ok('Z12 the mech- prefix in use', chapter6.lessons.every((l) => l.id.startsWith('mech-')), '')
  ok('Z13 book status in-progress (4 chapters remain)', engineeringMechanics.status === 'in-progress', engineeringMechanics.status)
  ok('Z14 ten chapters planned in the book', engineeringMechanics.chapters.length === 10, String(engineeringMechanics.chapters.length))
  ok('Z15 chapters 1-6 complete, 7-10 planned', engineeringMechanics.chapters.slice(0, 6).every((c) => c.status === 'complete') && engineeringMechanics.chapters.slice(6).every((c) => c.status === 'planned'), engineeringMechanics.chapters.map((c) => c.status).join(','))
  ok('Z16 lesson 6.3 closes on the exercises block', chapter6.lessons[2].blocks[chapter6.lessons[2].blocks.length - 1]?.kind === 'exercises', '')
  const src = existsSync(CH06_SRC) ? readFileSync(CH06_SRC, 'utf8') : ''
  ok('Z17 the shipped source exists', existsSync(CH06_SRC))
  ok('Z18 the shipped source exports all three lessons', ['lessonMech601', 'lessonMech602', 'lessonMech603'].every((n) => src.includes(`export const ${n}`)), '')
  ok('Z19 each lesson id DEFINED exactly once', ['mech-virtual-work-principle', 'mech-machines-linked-bodies-virtual-work', 'mech-potential-energy-reading'].every((id) => src.split(`id: '${id}'`).length - 1 === 1), '')
  const bookText = readFileSync(new URL('../src/data/library/books/engineering/engineering-mechanics/book.ts', import.meta.url).pathname, 'utf8')
  ok('Z20 book.ts swap landed (chapter6 import, planned object gone)', bookText.includes("import { chapter6 } from './ch-06'") && !bookText.includes("'The Principle Stated and First Applied',"), '')
  const hexes = Array.from(new Set((src.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase())))
  const DLD = ['#ffffff', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626']
  ok('Z21 the shipped palette sits on the DLD slate census (2284c81f)', hexes.every((h) => DLD.includes(h)), hexes.filter((h) => !DLD.includes(h)).join(','))
  ok('Z22 all three palettes present as separate value-identical consts', ['c61', 'c62', 'c63'].every((n) => src.includes(`const ${n} = {`)), '')
  /* amendment-15 caret law spot-check: quiz text/options/explains and figure captions
     caret-free OUTSIDE $...$ KaTeX spans (carets inside math spans are the sanctioned form) */
  const stripMath = (s: string): string => s.replace(/\$[^$]*\$/g, '')
  let caretHits = 0
  for (const l of chapter6.lessons) {
    const q = l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; explain: string }> } | undefined
    if (q) for (const i of q.items) {
      if (stripMath(i.q).includes('^') || stripMath(i.explain).includes('^') || i.options.some((o) => stripMath(o).includes('^'))) caretHits++
    }
    for (const b of l.blocks) if (b.kind === 'figure' && stripMath((b as { caption: string }).caption).includes('^')) caretHits++
  }
  ok('Z23 amendment-15: quiz + captions caret-free outside $...$', caretHits === 0, String(caretHits))
  return { id: 'Z', pass: P, fail: F }
}

async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPins(),
    section601(),
    section602(),
    section603(),
    sectionZ(),
  ]
  console.log('')
  console.log('============ verify-eng-mech-ch06: verdict ============')
  let pass = 0
  let fail = 0
  for (const r of results) {
    console.log(`  ${r.id}: ${r.pass} pass, ${r.fail} fail`)
    pass += r.pass
    fail += r.fail
  }
  console.log(`  TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) {
    console.log('RESULT: NOT ALL GREEN — fix the failures and re-run.')
    process.exit(1)
  }
  console.log('RESULT: ALL GREEN — chapter 6 CLOSED COMPLETE (3 of 3: 6.1 + 6.2 + 6.3 shipped).')
}

main()
