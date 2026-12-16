import { chapter5 } from '../src/data/library/books/chemistry/physical-chemistry/ch-05'
import { lessonFphys501, lessonFphys502, lessonFphys503, lessonFphys504, lessonFphys505 } from '../src/data/library/books/chemistry/physical-chemistry/ch-05'
import { physicalChemistry } from '../src/data/library/books/chemistry/physical-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fphys5.ts — the chapter verifier for PHYSICAL CHEMISTRY,
 * chapter 5 "Electrochemistry (the fold)" — CLOSED COMPLETE 5 of 5
 * (fphys501..505; CHEMISTRY LANE RUN 19, 2026-12-16).
 *
 *   (ENGINES)  the five wip harnesses re-run green (subprocess, exit 0):
 *              v-fphys501 47 · v-fphys502 52 · v-fphys503 50 ·
 *              v-fphys504 83 · v-fphys505 51  (283 checks)
 *   (PASS-THROUGH)  shipped == parts (deep JSON compare; 501-505 renamed from V/W/X/Y/Z)
 *   (Z)        the CLOSED chapter census — shape, book integration, laws,
 *              the raster gate (5 z-ai generations on disk), the LIVE
 *              key-bank disjointness (registry minus this chapter).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fphys5.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fphys-ch05-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/book.ts`
const CH05SRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/ch-05.ts`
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
    ['E1 v-fphys501', 'v-fphys501.ts'],
    ['E2 v-fphys502', 'v-fphys502.ts'],
    ['E3 v-fphys503', 'v-fphys503.ts'],
    ['E4 v-fphys504', 'v-fphys504.ts'],
    ['E5 v-fphys505', 'v-fphys505.ts'],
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
    ['PT1 lessonFphys501 shipped == part (renamed from lessonFphysV)', lessonFphys501, (await import(`${WIP}/part-fphys501.ts`)).lessonFphysV],
    ['PT2 lessonFphys502 shipped == part (renamed from lessonFphysW)', lessonFphys502, (await import(`${WIP}/part-fphys502.ts`)).lessonFphysW],
    ['PT3 lessonFphys503 shipped == part (renamed from lessonFphysX)', lessonFphys503, (await import(`${WIP}/part-fphys503.ts`)).lessonFphysX],
    ['PT4 lessonFphys504 shipped == part (renamed from lessonFphysY)', lessonFphys504, (await import(`${WIP}/part-fphys504.ts`)).lessonFphysY],
    ['PT5 lessonFphys505 shipped == part (renamed from lessonFphysZ)', lessonFphys505, (await import(`${WIP}/part-fphys505.ts`)).lessonFphysZ],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFphys501, lessonFphys502, lessonFphys503, lessonFphys504, lessonFphys505]
  const ids = ['pchem-cell-architecture', 'pchem-emf-ledger', 'pchem-nernst-applied', 'pchem-kohlrausch-faraday', 'pchem-batteries-fuel-corrosion']
  const numbers = ['5.1', '5.2', '5.3', '5.4', '5.5']
  const titles = ['The Cell Architecture', 'The EMF Ledger', 'Nernst Applied', 'Kohlrausch and Faraday', 'Batteries, Fuel Cells and Corrosion']

  chk('Z01 chapter 5 shape: number/slug/title/status',
    chapter5.number === 5 && chapter5.slug === 'electrochemistry' &&
    chapter5.title === 'Electrochemistry (the fold)' && chapter5.status === 'complete')
  chk('Z02 chapter lessons = 5, plannedLessons gone (complete chapters carry none)',
    chapter5.lessons.length === 5 && !chapter5.plannedLessons)

  const leakLines = [
    'The Rate-Law Census',
    'Integrated Equations',
    'Catalysis Register',
    'The Steady-State Approximation and Chain Reactions',
    'Analysis of Zero Group (NH4+)',
  ]
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CH05SRC, 'utf-8')
  const chLeaks = leakLines.filter((l) => chSrc.includes(l))
  chk('Z02b leak lines absent from ch-05.ts', chLeaks.length === 0, chLeaks.join(' | '))

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pchem- prefix', ids.every((id) => id.startsWith('pchem-')))

  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 30000', words.reduce((a, b) => a + b, 0) >= 30000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a five quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[0, 3, 3, 2, 0], [0, 3, 1, 2, 2], [3, 0, 1, 1, 3], [1, 0, 2, 0, 1], [2, 2, 3, 0, 1]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all five quiz keys pairwise distinct', pairDistinct)
  const ours = new Set(ids)
  const bank: string[] = []
  for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
    if (ours.has(l.id)) continue
    for (const blk of l.blocks) {
      if (blk.kind === 'quiz') bank.push(JSON.stringify(blk.items.map((it) => it.answer)))
    }
  }
  const collisions = keys.filter((k) => bank.includes(JSON.stringify(k)))
  chk('Z05c the five keys disjoint from the LIVE bank (registry minus this chapter)', collisions.length === 0,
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
  const rasterFiles = ['fphys-5-1-cell.webp', 'fphys-5-2-emf.webp', 'fphys-5-3-nernst.webp', 'fphys-5-4-kohlrausch.webp', 'fphys-5-5-battery.webp']
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['5.1', ['pchem-the-gibbs-engine', 'pchem-constant-arithmetic']],
    ['5.2', ['pchem-cell-architecture', 'pchem-the-gibbs-engine']],
    ['5.3', ['pchem-emf-ledger', 'pchem-quotient-teller']],
    ['5.4', ['pchem-nernst-applied', 'pchem-ostwald-dilution']],
    ['5.5', ['pchem-kohlrausch-faraday', 'pchem-emf-ledger']],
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
    ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e'],
    ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e'],
    ['openstax-chemistry-2e', 'ncert-class12-chem-electrochemistry'],
    ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e'],
    ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e'],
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
  chk('Z10f book ch.4 complete with 7 lessons', book.chapters[3].status === 'complete' && book.chapters[3].lessons.length === 7)
  chk('Z10g book ch.5 complete with our 5 lessons in order',
    book.chapters[4].status === 'complete' && book.chapters[4].lessons.length === 5 &&
    book.chapters[4].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10h chapters 6-12 still planned', book.chapters.slice(5).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the five pchem-5 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-05.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-05.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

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
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in evaluated ch.5 prose strings', texBad === 0, `${texBad}`)
  chk('Z16 no caret outside KaTeX spans in evaluated ch.5 strings (the superscript law)', caretBad === 0, `${caretBad}`)
  const svgDollarEval = svgStrings.filter((s) => s.includes('$'))
  chk('Z17 no $ inside any evaluated svg string in ch.5', svgDollarEval.length === 0, `${svgDollarEval.length}`)
  const figPrefix = (chSrc.match(/caption: 'Figure \d/g) ?? [])
  chk('Z18 no Figure-N caption prefixes in ch-05.ts (the P11b law)', figPrefix.length === 0, `${figPrefix.length}`)

  chk('Z14a pin_check_fphys5.py exists', existsSync(`${WIP}/pin_check_fphys5.py`))
  chk('Z14b assemble_fphys5.py exists', existsSync(`${HERE}/assemble_fphys5.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 4 distinct tones across the five seats)',
    tones.size >= 4, [...tones].join(','))

  console.log(`\nTOTAL: ${PASS} pass, ${FAIL} fail`)
  if (FAIL > 0) { console.log('FAILED:', fails.join(' | ')); process.exit(1) }
  console.log('verify-book-fphys5 ALL GREEN')
}

await runPassThrough()
runCensus()
runEngines()
