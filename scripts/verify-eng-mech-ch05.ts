import { chapter5, lessonMech501, lessonMech502, lessonMech503, lessonMech504 } from '../src/data/library/books/engineering/engineering-mechanics/ch-05'
import { engineeringMechanics } from '../src/data/library/books/engineering/engineering-mechanics/book'
import { countLessonWords } from '../src/data/library/types'
import { execSync } from 'node:child_process'
import { readFileSync, existsSync } from 'node:fs'

export {}

/**
 * verify-eng-mech-ch05.ts — the chapter verifier for ENGINEERING MECHANICS
 * (book #1 of the Engineering shelf), chapter 5 "Centroids, Centre of Gravity
 * and Moments of Inertia" — CLOSED COMPLETE 4 of 4 (mech501..mech504; RUN 8
 * banked the engine + seats 5.1/5.2, RUN 9 banked 5.3 orchestrator-written +
 * 5.4 agent seat and closed, 2026-12-13).
 *
 *   (PINS)     the shared pin engine re-run GREEN as a subprocess (167/167)
 *   (MECH501)  5.1 re-derivations + shipped-structure checks
 *   (MECH502)  5.2 Pappus re-derivations + shipped-structure checks
 *   (MECH503)  5.3 inertia/parallel-axis re-derivations + structure checks
 *   (MECH504)  5.4 products/principal re-derivations + structure checks
 *   (Z)        the CLOSED chapter census — the honest 4-of-4 shape
 *
 * Every 6-dp string mirrors scripts/pin_check_mech5.py (167/167 ALL GREEN);
 * the 5.4 rotation formulas mirror the engine's convention exactly
 * (Ix' = Imean + (Ix-Iy)/2 cos2t - Ixy sin2t, the Hibbeler reading).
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

const CH05_SRC = new URL('../src/data/library/books/engineering/engineering-mechanics/ch-05.ts', import.meta.url).pathname

/* ---------- structure probes shared by the four seat sections ---------- */
type Lesson = typeof lessonMech501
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
  ok(`${id} identity`, l.id === id.replace('MECH5', 'mech-') ? true : l.id.startsWith('mech-') && l.number.startsWith('5.'), `${l.number}|${l.id}`)
  const wc = countLessonWords(l)
  ok(`${id} word floor >= ${floor}`, wc >= floor, String(wc))
  ok(`${id} quiz key ${wantKey}`, quizKey(l) === wantKey, quizKey(l))
  ok(`${id} exercises ${wantEx}`, exCensus(l) === wantEx, exCensus(l))
  ok(`${id} 6 body figures`, bodyFigs(l) >= 6, String(bodyFigs(l)))
  ok(`${id} >= 2 solution figures`, solFigs(l) >= 2, String(solFigs(l)))
  ok(`${id} terms + formula present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
  ok(`${id} sources exact`, JSON.stringify(l.sources ?? []) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(l.sources))
  const q = l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ explain: string }> } | undefined
  ok(`${id} quiz explains >= 60`, !!q && q.items.every((i) => i.explain.length >= 60), '')
}

async function sectionPins(): Promise<SectionResult> {
  console.log('== SECTION PINS: the shared engine re-run ==')
  const out = execSync('python3 scripts/pin_check_mech5.py', { encoding: 'utf8', cwd: new URL('..', import.meta.url).pathname })
  ok('engine exit clean (PASS 167 FAIL 0)', out.includes('PASS 167  FAIL 0'), out.split('\n').slice(-3).join(' | '))
  return { id: 'PINS', pass: P, fail: F }
}

function reset(): void { P = 0; F = 0 }

function section501(): SectionResult {
  reset()
  console.log('== SECTION 501: 5.1 Centroids by Composite Parts ==')
  const ybar = (6000 * 185 + 5100 * 85) / 11100
  pin('501 ybar_T 6dp', ybar, 139.054054)
  ok('501 ybar_T exact fraction', near(ybar, 5145 / 37, 1e-12), String(ybar))
  pin('501 U-channel ybar', (9600 * 90 + 4800 * 15) / 14400, 65)
  pin('501 trapezoid ybar', 120 * (160 + 160) / (3 * 240), 160 / 3)
  pin('501 semicircle register 4r/3pi r=60', (4 * 60) / (3 * Math.PI), 25.464791)
  pin('501 arc register 2r/pi r=100', 200 / Math.PI, 63.661977)
  ok('501 between-ness 85 <= ybar <= 185', ybar >= 85 && ybar <= 185, String(ybar))
  seatStructure('MECH501', lessonMech501, '23120', 'L1:3,L2:3,L3:2,L4:2,L5:2,L6:1', 6000)
  return { id: '501', pass: P, fail: F }
}

function section502(): SectionResult {
  reset()
  console.log('== SECTION 502: 5.2 Theorems of Pappus-Guldinus ==')
  pin('502 V cylinder = 2 pi xbar A', 2 * Math.PI * 15 * (80 * 30), 226194.671058)
  pin('502 V nozzle = 2 pi (30/3) A', 2 * Math.PI * (30 / 3) * (45 * 30 / 2), 42411.500823)
  pin('502 A hemisphere shell = 2 pi r^2', 2 * Math.PI * 120 * 120, 90477.868423)
  pin('502 V torus = 2 pi^2 R r^2', 2 * Math.PI * Math.PI * 90 * 25 * 25, 1110330.495123)
  ok('502 Pappus form V = 2 pi xbar A agrees on the cylinder', near(2 * Math.PI * 15 * 2400, Math.PI * 30 * 30 * 80, 1e-6), '')
  seatStructure('MECH502', lessonMech502, '31022', 'L1:3,L2:3,L3:3,L4:2,L5:2,L6:1', 6000)
  return { id: '502', pass: P, fail: F }
}

function section503(): SectionResult {
  reset()
  console.log('== SECTION 503: 5.3 Moments of Inertia and the Parallel-Axis Theorem ==')
  pin('503 Ix rect bh^3/12', (120 * 180 ** 3) / 12, 58320000)
  pin('503 Ibase rect bh^3/3', (120 * 180 ** 3) / 3, 233280000)
  pin('503 PA walk A d^2', 120 * 180 * 90 * 90, 174960000)
  ok('503 PA identity closes', near(233280000 - 58320000, 120 * 180 * 90 * 90, 1e-9), '')
  const Ix_T_base = 200 * 30 ** 3 / 12 + 6000 * 185 ** 2 + 30 * 170 ** 3 / 3
  pin('503 Ix T base', Ix_T_base, 254930000)
  const Ic_T = 450000 + 6000 * (1700 / 37) ** 2 + 12282500 + 5100 * (2000 / 37) ** 2
  pin('503 Ic T 6dp', Ic_T, 40300067.567568)
  ok('503 Ic cross-route (Ibase - A ybar^2)', near(Ix_T_base - 11100 * (5145 / 37) ** 2, Ic_T, 1e-6), '')
  pin('503 shift_fl', 6000 * (1700 / 37) ** 2, 12666179.693207)
  pin('503 shift_web', 5100 * (2000 / 37) ** 2, 14901387.874361)
  pin('503 k_base^2 = I/A', 254930000 / 11100, 22966.666667)
  pin('503 k_base 6dp', Math.sqrt(254930000 / 11100), 151.547572)
  pin('503 k_c 6dp', Math.sqrt(40300067.567568 / 11100), 60.254765)
  pin('503 circle Ix pi r^4/4', (Math.PI * 70 ** 4) / 4, 18857409.903173)
  pin('503 J = pi r^4/2', (Math.PI * 70 ** 4) / 2, 37714819.806345)
  ok('503 J = 2 Ix exactly', near((Math.PI * 70 ** 4) / 2, 2 * (Math.PI * 70 ** 4) / 4, 1e-9), '')
  pin('503 semicircle pi r^4/8', (Math.PI * 70 ** 4) / 8, 9428704.951586)
  pin('503 quarter edge pi r^4/16', (Math.PI * 90 ** 4) / 16, 12882493.375127)
  pin('503 quarter shift 4r^4/9pi', 29160000 / Math.PI, 9281916.281119)
  pin('503 quarter centroidal', (Math.PI * 90 ** 4) / 16 - 29160000 / Math.PI, 3600577.094007)
  pin('503 hollow box', 160 * 120 ** 3 / 12 - 120 * 80 ** 3 / 12, 17920000)
  pin('503 U drill all-parts bh^3/3', 2 * (40 * 120 ** 3 / 3) + 160 * 30 ** 3 / 3, 47520000)
  pin('503 L base', 90 * 30 ** 3 / 3 + 30 * (90 ** 3 - 30 ** 3) / 3, 7830000)
  ok('503 L PA closure', near(7830000 - 4500 * 33 * 33, 2929500, 1e-9), '')
  pin('503 annulus', (Math.PI * (90 ** 4 - 50 ** 4)) / 4, 46621234.979273)
  pin('503 triangle base', (150 * 120 ** 3) / 12, 21600000)
  pin('503 triangle centroidal', (150 * 120 ** 3) / 36, 7200000)
  ok('503 triangle PA closure', near(21600000 - 7200000, 9000 * 40 * 40, 1e-9), '')
  pin('503 I-beam', 2 * (120 * 20 ** 3 / 12 + 120 * 20 * 90 * 90) + 20 * 160 ** 3 / 12, 45866666.666667)
  pin('503 I-beam k', Math.sqrt(45866666.666667 / 8000), 75.718778)
  seatStructure('MECH503', lessonMech503, '13203', 'L1:3,L2:3,L3:2,L4:2,L5:2,L6:1', 6000)
  return { id: '503', pass: P, fail: F }
}

function section504(): SectionResult {
  reset()
  console.log('== SECTION 504: 5.4 Products of Inertia and Principal Axes ==')
  pin('504 Ixy rect corner b^2h^2/4', 100 * 100 * 80 * 80 / 4, 16000000)
  ok('504 product-PA identity', near(0 + 8000 * 50 * 40, 16000000, 1e-12), '')
  pin('504 Ixy tri corner', 120 * 120 * 90 * 90 / 24, 4860000)
  pin('504 Ixy tri centroidal', -120 * 120 * 90 * 90 / 72, -1620000)
  ok('504 tri closure', near(-1620000 + 5400 * 40 * 30, 4860000, 1e-12), '')
  pin('504 Ixy quarter corner r^4/8', 90 ** 4 / 8, 8201250)
  pin('504 Ixy quarter centroidal', 90 ** 4 / 8 - 29160000 / Math.PI, -1080666.281119)
  const Ix_rc = 100 * 80 ** 3 / 12 + 8000 * 40 * 40
  const Iy_rc = 80 * 100 ** 3 / 12 + 8000 * 50 * 50
  pin('504 Ix corner', Ix_rc, 17066666.666667)
  pin('504 Iy corner', Iy_rc, 26666666.666667)
  const t = (30 * Math.PI) / 180
  const c2 = Math.cos(2 * t), s2 = Math.sin(2 * t)
  const Ix_p = (Ix_rc + Iy_rc) / 2 + ((Ix_rc - Iy_rc) / 2) * c2 - 16000000 * s2
  const Iy_p = (Ix_rc + Iy_rc) / 2 - ((Ix_rc - Iy_rc) / 2) * c2 + 16000000 * s2
  const Ixy_p = ((Ix_rc - Iy_rc) / 2) * s2 + 16000000 * c2
  pin('504 Ix 30deg', Ix_p, 5610260.206116)
  pin('504 Iy 30deg', Iy_p, 38123073.127218)
  pin('504 Ixy 30deg', Ixy_p, 3843078.061835)
  ok('504 invariant sum', near(Ix_p + Iy_p, Ix_rc + Iy_rc, 1e-9), '')
  ok('504 invariant det', near(Ix_p * Iy_p - Ixy_p * Ixy_p, Ix_rc * Iy_rc - 16000000 * 16000000, 1e-3), '')
  const tan2t = (-2 * 16000000) / (Ix_rc - Iy_rc)
  ok('504 tan2t = 10/3 exact', near(tan2t, 32000000 / 9600000, 1e-12), '')
  pin('504 2theta deg', (180 * Math.atan(tan2t)) / Math.PI, 73.300757)
  pin('504 theta1', (180 * Math.atan(tan2t)) / Math.PI / 2, 36.650378)
  const Imean = (Ix_rc + Iy_rc) / 2
  const Rm = Math.sqrt(((Ix_rc - Iy_rc) / 2) ** 2 + 16000000 ** 2)
  pin('504 Imean', Imean, 21866666.666667)
  pin('504 R', Rm, 16704490.414257)
  pin('504 Imax', Imean + Rm, 38571157.080923)
  pin('504 Imin', Imean - Rm, 5162176.252410)
  ok('504 det invariant at principal', near((Imean + Rm) * (Imean - Rm), Ix_rc * Iy_rc - 16000000 * 16000000, 1e-3), '')
  pin('504 Ix 45deg = Imean - Ixy', Imean + ((Ix_rc - Iy_rc) / 2) * Math.cos(Math.PI / 2) - 16000000 * Math.sin(Math.PI / 2), 5866666.666667)
  pin('504 composite Ixy = 16M + 1200*120*95', 16000000 + 1200 * 120 * 95, 29680000)
  pin('504 composite Ix', 100 * 80 ** 3 / 12 + 8000 * 40 * 40 + 40 * 30 ** 3 / 12 + 1200 * 95 * 95, 27986666.666667)
  seatStructure('MECH504', lessonMech504, '02313', 'L1:3,L2:3,L3:2,L4:2,L5:2,L6:1', 6000)
  return { id: '504', pass: P, fail: F }
}

function sectionZ(): SectionResult {
  reset()
  console.log('== SECTION Z: the CLOSED chapter census (4 of 4 honest) ==')
  ok('Z01 chapter number is 5', chapter5.number === 5, String(chapter5.number))
  ok('Z02 chapter slug', chapter5.slug === 'centroids-and-inertia', chapter5.slug)
  ok('Z03 chapter status complete (4 of 4 shipped)', chapter5.status === 'complete', chapter5.status)
  ok('Z04 FOUR lessons shipped', chapter5.lessons.length === 4, String(chapter5.lessons.length))
  ok('Z05 plannedLessons empty', JSON.stringify(chapter5.plannedLessons ?? []) === '[]', JSON.stringify(chapter5.plannedLessons ?? []))
  ok('Z06 lesson identities exact', chapter5.lessons[0]?.id === 'mech-centroids-by-composite-parts' && chapter5.lessons[1]?.id === 'mech-pappus-guldinus-theorems' && chapter5.lessons[2]?.id === 'mech-moments-of-inertia-parallel-axis' && chapter5.lessons[3]?.id === 'mech-products-of-inertia-principal-axes'
    && chapter5.lessons.map((l) => l.number).join(',') === '5.1,5.2,5.3,5.4', chapter5.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  const words = chapter5.lessons.map((l) => countLessonWords(l))
  ok('Z07 all four word floors >= 6000', words.every((w) => w >= 6000), words.join(','))
  const total = words.reduce((a, b) => a + b, 0)
  ok('Z08 chapter words > 24000', total > 24000, String(total))
  const keys = chapter5.lessons.map(quizKey)
  const wantKeys = ['23120', '31022', '13203', '02313']
  ok('Z09 quiz keys are the pinned four', JSON.stringify(keys) === JSON.stringify(wantKeys), keys.join(','))
  const prior = ['12031', '20312', '03120', '31023', '10231', '23102', '01320', '32013', '13023', '20313', '02133', '31203']
  ok('Z10 keys pairwise distinct + disjoint from chs 1-4 twelve', new Set(keys).size === 4 && keys.every((k) => !prior.includes(k)), keys.join(','))
  ok('Z11 prereq chain wires the chapter', JSON.stringify(chapter5.lessons[0].prerequisites) === JSON.stringify(['mech-distributed-loads-and-their-resultants', 'mech-moments-couples-and-their-algebra'])
    && JSON.stringify(chapter5.lessons[1].prerequisites) === JSON.stringify(['mech-centroids-by-composite-parts'])
    && JSON.stringify(chapter5.lessons[2].prerequisites) === JSON.stringify(['mech-centroids-by-composite-parts', 'mech-moments-couples-and-their-algebra'])
    && JSON.stringify(chapter5.lessons[3].prerequisites) === JSON.stringify(['mech-moments-of-inertia-parallel-axis', 'mech-centroids-by-composite-parts']), chapter5.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
  ok('Z12 the mech- prefix in use', chapter5.lessons.every((l) => l.id.startsWith('mech-')), '')
  ok('Z13 book status in-progress (5 chapters remain)', engineeringMechanics.status === 'in-progress', engineeringMechanics.status)
  ok('Z14 ten chapters planned in the book', engineeringMechanics.chapters.length === 10, String(engineeringMechanics.chapters.length))
  ok('Z15 chapters 1-5 complete, 6-10 planned', engineeringMechanics.chapters.slice(0, 5).every((c) => c.status === 'complete') && engineeringMechanics.chapters.slice(5).every((c) => c.status === 'planned'), engineeringMechanics.chapters.map((c) => c.status).join(','))
  ok('Z16 lesson 5.4 closes on the exercises block', chapter5.lessons[3].blocks[chapter5.lessons[3].blocks.length - 1]?.kind === 'exercises', '')
  const src = existsSync(CH05_SRC) ? readFileSync(CH05_SRC, 'utf8') : ''
  ok('Z17 the shipped source exists', existsSync(CH05_SRC))
  ok('Z18 the shipped source exports all four lessons', ['lessonMech501', 'lessonMech502', 'lessonMech503', 'lessonMech504'].every((n) => src.includes(`export const ${n}`)), '')
  ok('Z19 each lesson id DEFINED exactly once', ['mech-centroids-by-composite-parts', 'mech-pappus-guldinus-theorems', 'mech-moments-of-inertia-parallel-axis', 'mech-products-of-inertia-principal-axes'].every((id) => src.split(`id: '${id}'`).length - 1 === 1), '')
  const bookText = readFileSync(new URL('../src/data/library/books/engineering/engineering-mechanics/book.ts', import.meta.url).pathname, 'utf8')
  ok('Z20 book.ts swap landed (chapter5 import, planned object gone)', bookText.includes("import { chapter5 } from './ch-05'") && !bookText.includes("'Moments of Inertia and the Parallel-Axis Theorem',"), '')
  const hexes = Array.from(new Set((src.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase())))
  const DLD = ['#ffffff', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626']
  ok('Z21 the shipped palette sits on the DLD slate census (2284c81f)', hexes.every((h) => DLD.includes(h)), hexes.filter((h) => !DLD.includes(h)).join(','))
  ok('Z22 all four palettes present as separate value-identical consts', ['c51', 'c52', 'c53', 'c54'].every((n) => src.includes(`const ${n} = {`)), '')
  /* amendment-15 caret law spot-check: quiz text/options/explains and figure captions
     caret-free OUTSIDE $...$ KaTeX spans (carets inside math spans are the sanctioned form) */
  const stripMath = (s: string): string => s.replace(/\$[^$]*\$/g, '')
  let caretHits = 0
  for (const l of chapter5.lessons) {
    const q = l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; explain: string }> } | undefined
    if (q) for (const i of q.items) {
      if (stripMath(i.q).includes('^') || stripMath(i.explain).includes('^') || i.options.some((o) => stripMath(o).includes('^'))) caretHits++
    }
    for (const b of l.blocks) if (b.kind === 'figure' && (b as { caption: string }).caption.includes('^')) caretHits++
  }
  ok('Z23 amendment-15: quiz + captions caret-free outside $...$', caretHits === 0, String(caretHits))
  return { id: 'Z', pass: P, fail: F }
}

async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPins(),
    section501(),
    section502(),
    section503(),
    section504(),
    sectionZ(),
  ]
  console.log('')
  console.log('============ verify-eng-mech-ch05: verdict ============')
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
  console.log('RESULT: ALL GREEN — chapter 5 CLOSED COMPLETE (4 of 4: 5.1 + 5.2 + 5.3 + 5.4 shipped).')
}

main()
