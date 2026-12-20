import { chapter8 } from '../src/data/library/books/chemistry/physical-chemistry/ch-08'
import { lessonFphys801, lessonFphys802, lessonFphys803, lessonFphys804 } from '../src/data/library/books/chemistry/physical-chemistry/ch-08'
import { physicalChemistry } from '../src/data/library/books/chemistry/physical-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fphys8.ts — the chapter verifier for PHYSICAL CHEMISTRY,
 * chapter 8 "Solutions and Colligative Properties" — CLOSED COMPLETE 4 of 4
 * (fphys801..804; CHEMISTRY LANE RUN 25, 2026-12-20).
 *
 *   (PIN)      pin_check_fphys8.py re-run green (subprocess, exit 0 — 78 pins)
 *   (PASS-THROUGH)  shipped == parts (deep JSON compare; 801-804 renamed
 *              from the 8A..8D primaries)
 *   (Z)        the CLOSED chapter census — shape, book integration, laws,
 *              the raster gate (4 z-ai generations on disk), the LIVE
 *              key-bank disjointness (registry minus this chapter).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fphys8.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fphys-ch08-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/book.ts`
const CH08SRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/ch-08.ts`
const FIGDIR = `${HERE}/../public/figures/physical-chemistry`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runPinEngine(): void {
  let ok = false
  let note = ''
  try {
    const out = execFileSync('python3', [`${WIP}/pin_check_fphys8.py`], {
      encoding: 'utf-8', timeout: 120_000, stdio: ['ignore', 'pipe', 'pipe'],
    })
    const total = out.match(/TOTAL: (\d+) PASS \/ (\d+) FAIL/)
    ok = !!total && total[2] === '0'
    note = total ? `${total[1]} PASS / ${total[2]} FAIL` : 'summary line missing'
  } catch (e) {
    note = `pin engine failed: ${(e as Error).message.slice(0, 80)}`
  }
  chk('PIN pin_check_fphys8.py', ok, note)
}

async function runPassThrough(): Promise<void> {
  const partExports = ['lessonFphys8A', 'lessonFphys8B', 'lessonFphys8C', 'lessonFphys8D']
  const lessons = [lessonFphys801, lessonFphys802, lessonFphys803, lessonFphys804]
  for (let i = 0; i < 4; i++) {
    const seat = String(i + 1).padStart(2, '0')
    const mod = await import(`${WIP}/part-fphys80${i + 1}.ts`)
    const part = (mod as Record<string, unknown>)[partExports[i]] as object
    chk(`PT${i + 1} lessonFphys80${i + 1} shipped == part (renamed from ${partExports[i]})`,
      !!part && JSON.stringify(lessons[i]) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFphys801, lessonFphys802, lessonFphys803, lessonFphys804]
  const ids = ['pchem-raoult-ledger', 'pchem-elevation-depression', 'pchem-osmotic-pressure', 'pchem-abnormal-register']
  const numbers = ['8.1', '8.2', '8.3', '8.4']
  const titles = ['Raoult\u2019s Ledger', 'Elevation and Depression', 'Osmotic Pressure', 'The Abnormal Register']
  const keys = [[0, 3, 2, 1, 3], [1, 2, 3, 2, 0], [1, 3, 1, 0, 2], [2, 0, 1, 2, 3]]

  chk('Z01 chapter 8 shape: number/slug/title/status',
    chapter8.number === 8 && chapter8.slug === 'solutions-and-colligatives' &&
    chapter8.title === 'Solutions and Colligative Properties' && chapter8.status === 'complete')
  chk('Z02 chapter lessons = 4, plannedLessons gone (complete chapters carry none)',
    chapter8.lessons.length === 4 && !chapter8.plannedLessons)

  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CH08SRC, 'utf-8')
  chk('Z02b the folded ch.8 pool titles absent from book.ts (no-leak law)',
    !bookSrc.includes('Elevation and Depression') && !bookSrc.includes('The Abnormal Register'))
  chk('Z02c no "status: \'planned\'" chapter 8 stub left in book.ts', !/number: 8,\n    slug: 'solutions-and-colligatives'[\s\S]*?status: 'planned'/.test(bookSrc))

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pchem- prefix', ids.every((id) => id.startsWith('pchem-')))

  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 24000', words.reduce((a, b) => a + b, 0) >= 24000, `${words.reduce((a, b) => a + b, 0)}`)

  const quizKeys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a four quiz keys pinned',
    JSON.stringify(quizKeys) === JSON.stringify(keys),
    JSON.stringify(quizKeys))
  let pairDistinct = true
  for (let i = 0; i < quizKeys.length; i++) for (let j = i + 1; j < quizKeys.length; j++) {
    if (JSON.stringify(quizKeys[i]) === JSON.stringify(quizKeys[j])) pairDistinct = false
  }
  chk('Z05b all four quiz keys pairwise distinct', pairDistinct)
  const ours = new Set(ids)
  const bank: string[] = []
  for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
    if (ours.has(l.id)) continue
    for (const blk of l.blocks) {
      if (blk.kind === 'quiz') bank.push(JSON.stringify(blk.items.map((it) => it.answer)))
    }
  }
  const collisions = quizKeys.filter((k) => bank.includes(JSON.stringify(k)))
  chk('Z05c the four keys disjoint from the LIVE bank (registry minus this chapter)', collisions.length === 0,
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
  const rasterFiles = [
    'fphys-8-1-still.webp', 'fphys-8-2-pond.webp',
    'fphys-8-3-crisps.webp', 'fphys-8-4-electrolyte.webp',
  ]
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[]]> = [
    ['8.1', ['pchem-polymorphism-allotropy', 'pchem-acid-strength']],
    ['8.2', ['pchem-raoult-ledger', 'pchem-acid-strength']],
    ['8.3', ['pchem-elevation-depression', 'pchem-raoult-ledger']],
    ['8.4', ['pchem-osmotic-pressure', 'pchem-acid-strength']],
  ]
  preReqs.forEach(([num, expect], i) => {
    chk(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  const writtenIds = new Set(
    allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id))),
  )
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    chk(`Z08b prerequisite ${pid} exists as a written lesson`, writtenIds.has(pid))
  }

  const sources = Array.from({ length: 4 }, () => ['ncert-class-12-solutions', 'openstax-chemistry-2e'])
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
  chk('Z10g book ch.5 complete with 5 lessons', book.chapters[4].status === 'complete' && book.chapters[4].lessons.length === 5)
  chk('Z10h book ch.6 complete with 7 lessons', book.chapters[5].status === 'complete' && book.chapters[5].lessons.length === 7)
  chk('Z10i book ch.7 complete with 11 lessons', book.chapters[6].status === 'complete' && book.chapters[6].lessons.length === 11)
  chk('Z10j book ch.8 complete with our 4 lessons in order',
    book.chapters[7].status === 'complete' && book.chapters[7].lessons.length === 4 &&
    book.chapters[7].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10k chapters 9-12 still planned', book.chapters.slice(8).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the four pchem-8 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const hits = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca'].filter((h) => chSrc.includes(h))
  chk('Z12b no blue/indigo strokes in ch-08.ts', hits.length === 0, hits.join(','))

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
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in evaluated ch.8 prose strings', texBad === 0, `${texBad}`)
  chk('Z16 no caret outside KaTeX spans in evaluated ch.8 strings (the superscript law)', caretBad === 0, `${caretBad}`)
  const svgDollarEval = svgStrings.filter((s) => s.includes('$'))
  chk('Z17 no $ inside any evaluated svg string in ch.8', svgDollarEval.length === 0, `${svgDollarEval.length}`)
  const figPrefix = (chSrc.match(/caption: 'Figure \d/g) ?? [])
  chk('Z18 no Figure-N caption prefixes in ch-08.ts (the P11b law)', figPrefix.length === 0, `${figPrefix.length}`)

  chk('Z14a pin_check_fphys8.py exists', existsSync(`${WIP}/pin_check_fphys8.py`))
  chk('Z14b assemble_fphys8.py exists', existsSync(`${HERE}/assemble_fphys8.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 3 distinct tones across the four seats)',
    tones.size >= 3, [...tones].join(','))

  // amendment-16 static sweep: no text below 9.5 units inside any ch.8 SVG
  const svgAll = svgStrings
  const tinyFonts = svgAll.filter((s) => /font-size="(\d+(\.\d+)?)"/.test(s) &&
    s.match(/font-size="(\d+(\.\d+)?)"/g)!.some((m) => parseFloat(m.match(/"([\d.]+)"/)![1]) < 9.5))
  chk('Z19 amendment-16 static: no SVG text below 9.5 units in ch-08.ts', tinyFonts.length === 0, `${tinyFonts.length} svgs flagged`)

  console.log(`\nTOTAL: ${PASS} pass, ${FAIL} fail`)
  if (FAIL > 0) { console.log('FAILED:', fails.join(' | ')); process.exit(1) }
  console.log('verify-book-fphys8 ALL GREEN')
}

await runPassThrough()
runCensus()
runPinEngine()
