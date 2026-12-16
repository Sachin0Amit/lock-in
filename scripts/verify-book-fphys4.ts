import { chapter4 } from '../src/data/library/books/chemistry/physical-chemistry/ch-04'
import { lessonFphys401, lessonFphys402, lessonFphys403, lessonFphys404, lessonFphys405, lessonFphys406, lessonFphys407 } from '../src/data/library/books/chemistry/physical-chemistry/ch-04'
import { physicalChemistry } from '../src/data/library/books/chemistry/physical-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fphys4.ts — the chapter verifier for PHYSICAL CHEMISTRY,
 * chapter 4 "Ionic Equilibria" — CLOSED COMPLETE 7 of 7
 * (fphys401..407; CHEMISTRY LANE RUN 17, 2026-12-15).
 *
 *   (ENGINES)  the seven wip harnesses re-run green (subprocess, exit 0):
 *              v-fphys401 59 · v-fphys402 58 · v-fphys403 56 · v-fphys404 50 ·
 *              v-fphys405 54 · v-fphys406 51 · v-fphys407 54  (382 checks)
 *   (PASS-THROUGH)  shipped == parts (deep JSON compare; 401-407 renamed from O/P/Q/R/S/T/U)
 *   (Z)        the CLOSED chapter census — shape, book integration, laws,
 *              the raster gate (7 z-ai generations on disk), the LIVE
 *              key-bank disjointness (registry minus this chapter).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fphys4.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fphys-ch04-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/book.ts`
const CH04SRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/ch-04.ts`
const FIGDIR = `${HERE}/../public/figures/physical-chemistry`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const seats: Array<[string, string]> = [
    ['E1 v-fphys401', 'v-fphys401.ts'],
    ['E2 v-fphys402', 'v-fphys402.ts'],
    ['E3 v-fphys403', 'v-fphys403.ts'],
    ['E4 v-fphys404', 'v-fphys404.ts'],
    ['E5 v-fphys405', 'v-fphys405.ts'],
    ['E6 v-fphys406', 'v-fphys406.ts'],
    ['E7 v-fphys407', 'v-fphys407.ts'],
  ]
  for (const [id, file] of seats) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], {
        encoding: 'utf-8', timeout: 120_000, stdio: ['ignore', 'pipe', 'pipe'],
      })
      const total = out.match(/TOTAL: (\d+) pass, (\d+) fail/)
      ok = !!total && total[2] === '0'
      note = total ? `${total[1]} pass, ${total[2]} fail` : 'summary line missing'
    } catch (e) {
      note = `harness run failed: ${(e as Error).message.slice(0, 80)}`
    }
    chk(id, ok, note)
  }
}

async function runPassThrough(): Promise<void> {
  const pairs: Array<[string, object, object]> = [
    ['PT1 lessonFphys401 shipped == part (renamed from lessonFphysO)', lessonFphys401, (await import(`${WIP}/part-fphys401.ts`)).lessonFphysO],
    ['PT2 lessonFphys402 shipped == part (renamed from lessonFphysP)', lessonFphys402, (await import(`${WIP}/part-fphys402.ts`)).lessonFphysP],
    ['PT3 lessonFphys403 shipped == part (renamed from lessonFphysQ)', lessonFphys403, (await import(`${WIP}/part-fphys403.ts`)).lessonFphysQ],
    ['PT4 lessonFphys404 shipped == part (renamed from lessonFphysR)', lessonFphys404, (await import(`${WIP}/part-fphys404.ts`)).lessonFphysR],
    ['PT5 lessonFphys405 shipped == part (renamed from lessonFphysS)', lessonFphys405, (await import(`${WIP}/part-fphys405.ts`)).lessonFphysS],
    ['PT6 lessonFphys406 shipped == part (renamed from lessonFphysT)', lessonFphys406, (await import(`${WIP}/part-fphys406.ts`)).lessonFphysT],
    ['PT7 lessonFphys407 shipped == part (renamed from lessonFphysU)', lessonFphys407, (await import(`${WIP}/part-fphys407.ts`)).lessonFphysU],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFphys401, lessonFphys402, lessonFphys403, lessonFphys404, lessonFphys405, lessonFphys406, lessonFphys407]
  const ids = ['pchem-ostwald-dilution', 'pchem-ph-families', 'pchem-buffers-henderson', 'pchem-polybasic-acids', 'pchem-solubility-product', 'pchem-salt-hydrolysis', 'pchem-acid-strength']
  const numbers = ['4.1', '4.2', '4.3', '4.4', '4.5', '4.6', '4.7']
  const titles = ['Ostwald’s Dilution Law', 'The pH Families', 'Buffers, Henderson and the Titration Map', 'Polybasic Acids and Polyacidic Bases', 'Solubility Product and the Common Ion', 'Salt Hydrolysis Priced', 'Strength of Binary Acids and Oxyacids']

  chk('Z01 chapter 4 shape: number/slug/title/status',
    chapter4.number === 4 && chapter4.slug === 'ionic-equilibria' &&
    chapter4.title === 'Ionic Equilibria' && chapter4.status === 'complete')
  chk('Z02 chapter lessons = 7, plannedLessons gone (complete chapters carry none)',
    chapter4.lessons.length === 7 && !chapter4.plannedLessons)

  const leakLines = [
    'Calculation of pH of Extremely Dilute',
    'DI- and Polybasic Acids and DI- and Polyacidic Bases',
    'Change in pH of an Acidic Buffer',
    'Calculation of Degree of Hydrolysis',
    'Titration Curves Reveal the pKa of Weak Acids',
  ]
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CH04SRC, 'utf-8')
  const chLeaks = leakLines.filter((l) => chSrc.includes(l))
  chk('Z02b leak lines absent from ch-04.ts', chLeaks.length === 0, chLeaks.join(' | '))

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pchem- prefix', ids.every((id) => id.startsWith('pchem-')))

  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 42000', words.reduce((a, b) => a + b, 0) >= 42000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a seven quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[2, 0, 3, 2, 3], [1, 3, 3, 0, 0], [1, 3, 1, 0, 0], [1, 1, 2, 0, 0], [0, 1, 3, 1, 0], [2, 3, 2, 0, 0], [3, 0, 3, 1, 1]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all seven quiz keys pairwise distinct', pairDistinct)
  const ours = new Set(ids)
  const bank: string[] = []
  for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
    if (ours.has(l.id)) continue
    for (const blk of l.blocks) {
      if (blk.kind === 'quiz') bank.push(JSON.stringify(blk.items.map((it) => it.answer)))
    }
  }
  const collisions = keys.filter((k) => bank.includes(JSON.stringify(k)))
  chk('Z05c the seven keys disjoint from the LIVE bank (registry minus this chapter)', collisions.length === 0,
    `${bank.length} banked keys, collisions: ${collisions.join(' ')}`)

  lessons.forEach((l, i) => {
    const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
    const sets = ex?.sets ?? []
    const count = sets.reduce((a, s) => a + s.questions.length, 0)
    const levels = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
    chk(`Z06.${i + 1} 6 exercises, sets L1/L3/L5 x 2 (${numbers[i]})`,
      count === 6 && JSON.stringify(levels) === JSON.stringify({ L1: 2, L3: 2, L5: 2 }), `${count} ${JSON.stringify(levels)}`)
    const allSteps = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
    chk(`Z06s.${i + 1} every solution is a >=3-step worked chain (${numbers[i]})`, allSteps)
  })

  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    const imgs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'image' }> => b.kind === 'image').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body >= 4, raster >= 1, solution >= 2`,
      body >= 4 && imgs >= 1 && sol >= 2, `body ${body}, raster ${imgs}, sol ${sol}`)
    for (const b of l.blocks) {
      if (b.kind === 'image') {
        chk(`Z07r.${i + 1} raster src under /figures/physical-chemistry/ (${numbers[i]})`,
          b.src.startsWith('/figures/physical-chemistry/') && b.alt.length >= 30 && b.caption.length >= 20, b.src)
      }
    }
  })
  const rasterFiles = ['fphys-4-1-flask.webp', 'fphys-4-2-indicator.webp', 'fphys-4-3-buffer.webp', 'fphys-4-4-carbonate.webp', 'fphys-4-5-kettle.webp', 'fphys-4-6-salts.webp', 'fphys-4-7-ladder.webp']
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['4.1', ['pchem-constant-arithmetic', 'pchem-quotient-teller']],
    ['4.2', ['pchem-ostwald-dilution', 'pchem-phase-rule']],
    ['4.3', ['pchem-ph-families', 'pchem-the-gibbs-engine']],
    ['4.4', ['pchem-buffers-henderson', 'pchem-constant-arithmetic']],
    ['4.5', ['pchem-constant-arithmetic', 'pchem-ph-families']],
    ['4.6', ['pchem-solubility-product', 'pchem-ph-families']],
    ['4.7', ['pchem-salt-hydrolysis', 'pchem-quotient-teller']],
  ]
  preReqs.forEach(([num, expect], i) => {
    chk(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites ?? undefined) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  const writtenIds = new Set(
    allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id))),
  )
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    chk(`Z08b prerequisite ${pid} exists as a written lesson`, writtenIds.has(pid))
  }

  const sources = [
    ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
    ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
    ['openstax-chemistry-2e', 'ncert-class11-chem-equilibrium'],
    ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
    ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
    ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
    ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'physical-chemistry')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b book status in-progress', book.status === 'in-progress')
  chk('Z10c book ch.1 complete with 6 lessons', book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6)
  chk('Z10d book ch.2 complete with 4 lessons', book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 4)
  chk('Z10e book ch.3 complete with 4 lessons', book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 4)
  chk('Z10f book ch.4 complete with our 7 lessons in order',
    book.chapters[3].status === 'complete' && book.chapters[3].lessons.length === 7 &&
    book.chapters[3].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10g book ch.5 complete with 5 lessons (the RUN 19 close)', book.chapters[4].status === 'complete' && book.chapters[4].lessons.length === 5)
  chk('Z10g2 chapters 6-12 still planned (after the RUN 19 ch.5 close)', book.chapters.slice(5).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the seven pchem-4 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-04.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-04.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  // Z13/Z16/Z17 run on the EVALUATED strings (the RUN 15 arbiter).
  const evStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') evStrings.push(s) }
  const walkB = (b: Record<string, unknown>): void => {
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.note); pushS(b.statement); pushS(b.result)
    if (Array.isArray(b.items)) for (const it of b.items as Record<string, unknown>[]) {
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) (it.options as unknown[]).forEach(pushS)
      if (Array.isArray(it.steps)) (it.steps as unknown[]).forEach(pushS)
    }
    if (Array.isArray(b.head)) (b.head as unknown[]).forEach(pushS)
    if (Array.isArray(b.rows)) for (const r2 of b.rows as string[][]) r2.forEach(pushS)
    if (Array.isArray(b.steps)) for (const s of b.steps as unknown[]) { if (typeof s === 'string') pushS(s); else { const o = s as Record<string, unknown>; pushS(o.label); pushS(o.explanation); pushS(o.code) } }
    if (Array.isArray(b.sets)) for (const s of b.sets as Array<Record<string, unknown>>) for (const q of (s.questions ?? []) as Array<Record<string, unknown>>) {
      pushS(q.q); pushS(q.answer)
      if (Array.isArray(q.solution)) (q.solution as unknown[]).forEach(pushS)
      if (Array.isArray(q.figures)) for (const fg of q.figures as Array<Record<string, unknown>>) { pushS(fg.caption); pushS(fg.svg) }
    }
    if (Array.isArray(b.figures)) for (const fg of b.figures as Array<Record<string, unknown>>) { pushS(fg.caption); pushS(fg.svg) }
    if (b.kind === 'image') { pushS(b.src); pushS(b.alt) }
    if (typeof b.svg === 'string') pushS(b.svg)
    if (Array.isArray(b.lines)) for (const l of b.lines as Array<Record<string, unknown>>) pushS(l.code)
    if (Array.isArray((b as any).steps) && b.kind === 'derivation') for (const s of (b as any).steps as Array<Record<string, unknown>>) pushS(s.formula)
  }
  for (const l of lessons) for (const b of l.blocks) walkB(b as Record<string, unknown>)
  let caretBad = 0
  let texBad = 0
  const svgStrings = evStrings.filter((s) => s.startsWith('<svg'))
  const formulaStrings: string[] = []
  for (const l of lessons) for (const b of l.blocks) {
    if (b.kind === 'derivation') for (const s of b.steps) if (s.formula) formulaStrings.push(s.formula)
  }
  for (const s of evStrings) {
    if (formulaStrings.includes(s)) continue // derivation formulas are KaTeX source without $ delimiters (the fchem precedent)
    if (s.startsWith('<svg')) { if (s.includes('$') || s.includes('^')) caretBad++ }
    else {
      const bare = s.replace(/\$[^$]*\$/g, '')
      if (bare.includes('^')) caretBad++
      if (/(?<!\\)\\[a-zA-Z]/.test(bare.replace(/\\u[0-9a-fA-F]{4}/g, ''))) texBad++
    }
  }
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in evaluated ch.4 prose strings', texBad === 0, `${texBad}`)
  chk('Z16 no caret outside KaTeX spans in evaluated ch.4 strings (the superscript law)', caretBad === 0, `${caretBad}`)
  const svgDollarEval = svgStrings.filter((s) => s.includes('$'))
  chk('Z17 no $ inside any evaluated svg string in ch.4', svgDollarEval.length === 0, `${svgDollarEval.length}`)
  const figPrefix = (chSrc.match(/caption: 'Figure \d/g) ?? [])
  chk('Z18 no Figure-N caption prefixes in ch-04.ts (the P11b law)', figPrefix.length === 0, `${figPrefix.length}`)

  chk('Z14a pin_check_fphys4.py exists', existsSync(`${WIP}/pin_check_fphys4.py`))
  chk('Z14b assemble_fphys4.py exists', existsSync(`${HERE}/assemble_fphys4.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 4 distinct tones across the seven seats)',
    tones.size >= 4, [...tones].join(','))

  console.log(`\nTOTAL: ${PASS} pass, ${FAIL} fail`)
  if (FAIL > 0) { console.log('FAILED:', fails.join(' | ')); process.exit(1) }
  console.log('verify-book-fphys4 ALL GREEN')
}

await runPassThrough()
runCensus()
runEngines()
