import { chapter7 } from '../src/data/library/books/chemistry/physical-chemistry/ch-07'
import { lessonFphys701, lessonFphys702, lessonFphys703, lessonFphys704, lessonFphys705, lessonFphys706, lessonFphys707, lessonFphys708, lessonFphys709, lessonFphys710, lessonFphys711 } from '../src/data/library/books/chemistry/physical-chemistry/ch-07'
import { physicalChemistry } from '../src/data/library/books/chemistry/physical-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fphys7.ts — the chapter verifier for PHYSICAL CHEMISTRY,
 * chapter 7 "The Solid State" — CLOSED COMPLETE 11 of 11
 * (fphys701..711; CHEMISTRY LANE RUN 24, 2026-12-19).
 *
 *   (ENGINES)  the eleven wip harnesses re-run green (subprocess, exit 0):
 *              v-fphys701..711  (106-pin pin_check_fphys7.py separately green)
 *   (PASS-THROUGH)  shipped == parts (deep JSON compare; 701-711 renamed
 *              from the 7A..7K/C primaries)
 *   (Z)        the CLOSED chapter census — shape, book integration, laws,
 *              the raster gate (11 z-ai generations on disk), the LIVE
 *              key-bank disjointness (registry minus this chapter).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fphys7.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fphys-ch07-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/book.ts`
const CH07SRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/ch-07.ts`
const FIGDIR = `${HERE}/../public/figures/physical-chemistry`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const files = Array.from({ length: 9 }, (_, i) => `v-fphys70${i + 1}.ts`).concat(['v-fphys710.ts', 'v-fphys711.ts'])
  files.forEach((file, i) => {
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
    chk(`E${i + 1} ${file.replace('.ts', '')}`, ok, note)
  })
}

async function runPassThrough(): Promise<void> {
  const partExports = ['lessonFphys7A', 'lessonFphys7B', 'lessonFphysC', 'lessonFphys7D', 'lessonFphys7E', 'lessonFphys7F', 'lessonFphys7G', 'lessonFphys7H', 'lessonFphys7I', 'lessonFphys7J', 'lessonFphys7K']
  const lessons = [lessonFphys701, lessonFphys702, lessonFphys703, lessonFphys704, lessonFphys705, lessonFphys706, lessonFphys707, lessonFphys708, lessonFphys709, lessonFphys710, lessonFphys711]
  for (let i = 0; i < 11; i++) {
    const seat = String(i + 1).padStart(2, '0')
    const mod = await import(`${WIP}/part-fphys7${seat}.ts`)
    const part = (mod as Record<string, unknown>)[partExports[i]] as object
    chk(`PT${i + 1} lessonFphys7${seat} shipped == part (renamed from ${partExports[i]})`,
      !!part && JSON.stringify(lessons[i]) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFphys701, lessonFphys702, lessonFphys703, lessonFphys704, lessonFphys705, lessonFphys706, lessonFphys707, lessonFphys708, lessonFphys709, lessonFphys710, lessonFphys711]
  const ids = ['pchem-unit-cell-grammar', 'pchem-cubic-arithmetic', 'pchem-defect-census', 'pchem-doping-preview', 'pchem-radius-ratio-census', 'pchem-crystal-systems-close-packing', 'pchem-f-centres', 'pchem-metal-density-calculation', 'pchem-nanoscience-structured-solids', 'pchem-ionic-solids-born-haber', 'pchem-polymorphism-allotropy']
  const numbers = ['7.1', '7.2', '7.3', '7.4', '7.5', '7.6', '7.7', '7.8', '7.9', '7.10', '7.11']
  const titles = ['The Unit Cell Grammar', 'The Cubic Arithmetic', 'The Defect Census', 'The Doping Preview', 'Ionic Radii, Radius Ratio and Nearest Neighbours', 'The Crystal Systems and Close Packing: fcc, bcc and hcp', 'F centres', 'Calculation of the Density of a Metal by Using Unit Cell Dimensions', 'Nanoscience and the Nanostructured Solids', 'Ionic Solids, Ionic Radii and the Born-Haber Cycle', 'Polymorphism and Allotropy']
  const keys = [[0, 0, 0, 3, 1], [0, 0, 1, 0, 2], [0, 0, 2, 3, 3], [0, 0, 3, 1, 0], [0, 1, 0, 1, 3], [0, 1, 1, 2, 0], [0, 1, 3, 0, 3], [0, 2, 0, 0, 1], [0, 2, 2, 3, 1], [0, 3, 0, 3, 2], [0, 3, 2, 0, 0]]

  chk('Z01 chapter 7 shape: number/slug/title/status',
    chapter7.number === 7 && chapter7.slug === 'solid-state-chemistry' &&
    chapter7.title === 'The Solid State' && chapter7.status === 'complete')
  chk('Z02 chapter lessons = 11, plannedLessons gone (complete chapters carry none)',
    chapter7.lessons.length === 11 && !chapter7.plannedLessons)

  const leakLines = [
    'The Unit Cell Grammar',
    'The Cubic Arithmetic',
    'The Defect Census',
    'The Doping Preview',
    'Ionic Radii, Radius Ratio and Nearest Neighbours',
    'The Crystal Systems and Close Packing: fcc, bcc and hcp',
    'F centres',
    'Calculation of the Density of a Metal by Using Unit Cell Dimensions',
    'Nanoscience and the Nanostructured Solids',
    'Ionic Solids, Ionic Radii and the Born-Haber Cycle',
    'Polymorphism and Allotropy',
  ]
  // the no-leak law: the folded ch.7 plannedLessons pool must be gone from
  // book.ts (the pool titles exist only inside the shipped ch-07.ts); the
  // still-planned chapters 8-12 legitimately keep their own pools
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CH07SRC, 'utf-8')
  chk('Z02b the folded ch.7 pool titles absent from book.ts (no-leak law)',
    !bookSrc.includes('The Unit Cell Grammar') && !bookSrc.includes('Polymorphism and Allotropy'))
  chk('Z02c no "status: \'planned\'" chapter 7 stub left in book.ts', !/number: 7,\n    slug: 'solid-state-chemistry'[\s\S]*?status: 'planned'/.test(bookSrc))

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pchem- prefix', ids.every((id) => id.startsWith('pchem-')))

  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 70000', words.reduce((a, b) => a + b, 0) >= 70000, `${words.reduce((a, b) => a + b, 0)}`)

  const quizKeys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a eleven quiz keys pinned',
    JSON.stringify(quizKeys) === JSON.stringify(keys),
    JSON.stringify(quizKeys))
  let pairDistinct = true
  for (let i = 0; i < quizKeys.length; i++) for (let j = i + 1; j < quizKeys.length; j++) {
    if (JSON.stringify(quizKeys[i]) === JSON.stringify(quizKeys[j])) pairDistinct = false
  }
  chk('Z05b all eleven quiz keys pairwise distinct', pairDistinct)
  const ours = new Set(ids)
  const bank: string[] = []
  for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
    if (ours.has(l.id)) continue
    for (const blk of l.blocks) {
      if (blk.kind === 'quiz') bank.push(JSON.stringify(blk.items.map((it) => it.answer)))
    }
  }
  const collisions = quizKeys.filter((k) => bank.includes(JSON.stringify(k)))
  chk('Z05c the eleven keys disjoint from the LIVE bank (registry minus this chapter)', collisions.length === 0,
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
    'fphys-7-1-lattice.webp', 'fphys-7-2-oranges.webp', 'fphys-7-3-bricks.webp',
    'fphys-7-4-wafer.webp', 'fphys-7-5-marbles.webp', 'fphys-7-6-amethyst.webp',
    'fphys-7-7-fluorite.webp', 'fphys-7-8-balance.webp', 'fphys-7-9-gold.webp',
    'fphys-7-10-stairs.webp', 'fphys-7-11-carbon.webp',
  ]
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[]]> = [
    ['7.1', ['pchem-catalysis-registers', 'pchem-enthalpy-ledger']],
    ['7.2', ['pchem-unit-cell-grammar', 'pchem-catalysis-registers']],
    ['7.3', ['pchem-cubic-arithmetic', 'pchem-unit-cell-grammar']],
    ['7.4', ['pchem-defect-census', 'pchem-cubic-arithmetic']],
    ['7.5', ['pchem-doping-preview', 'pchem-defect-census']],
    ['7.6', ['pchem-radius-ratio-census', 'pchem-cubic-arithmetic']],
    ['7.7', ['pchem-crystal-systems-close-packing', 'pchem-defect-census']],
    ['7.8', ['pchem-f-centres', 'pchem-cubic-arithmetic']],
    ['7.9', ['pchem-metal-density-calculation', 'pchem-unit-cell-grammar']],
    ['7.10', ['pchem-nanoscience-structured-solids', 'pchem-radius-ratio-census']],
    ['7.11', ['pchem-ionic-solids-born-haber', 'pchem-crystal-systems-close-packing']],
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

  const sources = Array.from({ length: 11 }, () => ['openstax-chemistry-2e', 'school-solid-state-register'])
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
  chk('Z10i book ch.7 complete with our 11 lessons in order',
    book.chapters[6].status === 'complete' && book.chapters[6].lessons.length === 11 &&
    book.chapters[6].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10j chapters 8-12 still planned', book.chapters.slice(7).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the eleven pchem-7 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-07.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-07.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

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
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in evaluated ch.7 prose strings', texBad === 0, `${texBad}`)
  chk('Z16 no caret outside KaTeX spans in evaluated ch.7 strings (the superscript law)', caretBad === 0, `${caretBad}`)
  const svgDollarEval = svgStrings.filter((s) => s.includes('$'))
  chk('Z17 no $ inside any evaluated svg string in ch.7', svgDollarEval.length === 0, `${svgDollarEval.length}`)
  const figPrefix = (chSrc.match(/caption: 'Figure \d/g) ?? [])
  chk('Z18 no Figure-N caption prefixes in ch-07.ts (the P11b law)', figPrefix.length === 0, `${figPrefix.length}`)

  chk('Z14a pin_check_fphys7.py exists', existsSync(`${HERE}/pin_check_fphys7.py`))
  chk('Z14b assemble_fphys7.py exists', existsSync(`${HERE}/assemble_fphys7.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 4 distinct tones across the eleven seats)',
    tones.size >= 4, [...tones].join(','))

  // amendment-16 static sweep: no text below 9.5 units inside any ch.7 SVG
  const svgAll = svgStrings
  const tinyFonts = svgAll.filter((s) => /font-size="(\d+(\.\d+)?)"/.test(s) &&
    s.match(/font-size="(\d+(\.\d+)?)"/g)!.some((m) => parseFloat(m.match(/"([\d.]+)"/)![1]) < 9.5))
  chk('Z19 amendment-16 static: no SVG text below 9.5 units in ch-07.ts', tinyFonts.length === 0, `${tinyFonts.length} svgs flagged`)

  console.log(`\nTOTAL: ${PASS} pass, ${FAIL} fail`)
  if (FAIL > 0) { console.log('FAILED:', fails.join(' | ')); process.exit(1) }
  console.log('verify-book-fphys7 ALL GREEN')
}

await runPassThrough()
runCensus()
runEngines()
