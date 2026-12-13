import { chapter2 } from '../src/data/library/books/chemistry/physical-chemistry/ch-02'
import { lessonFphys201, lessonFphys202, lessonFphys203, lessonFphys204 } from '../src/data/library/books/chemistry/physical-chemistry/ch-02'
import { physicalChemistry } from '../src/data/library/books/chemistry/physical-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fphys2.ts — the chapter verifier for PHYSICAL CHEMISTRY,
 * chapter 2 "Thermodynamics Advanced (the fold)" — CLOSED COMPLETE 4 of 4
 * (fphys201/202/203/204; CHEMISTRY LANE RUN 14, 2026-12-13).
 *
 *   (ENGINES)  the four wip harnesses re-run green (subprocess, exit 0):
 *              v-fphys201 65 · v-fphys202 59 · v-fphys203 59 · v-fphys204 64
 *   (PASS-THROUGH)  shipped == parts (deep JSON compare)
 *   (Z)        the CLOSED chapter census — shape, book integration, laws,
 *              the raster gate (4 z-ai generations on disk).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fphys2.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fphys-ch02-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/book.ts`
const CH02SRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/ch-02.ts`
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
    ['E1 v-fphys201', 'v-fphys201.ts'],
    ['E2 v-fphys202', 'v-fphys202.ts'],
    ['E3 v-fphys203', 'v-fphys203.ts'],
    ['E4 v-fphys204', 'v-fphys204.ts'],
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
    ['PT1 lessonFphys201 shipped == part', lessonFphys201, (await import(`${WIP}/part-fphys201.js`)).lessonFphys201],
    ['PT2 lessonFphys202 shipped == part', lessonFphys202, (await import(`${WIP}/part-fphys202.js`)).lessonFphys202],
    ['PT3 lessonFphys203 shipped == part', lessonFphys203, (await import(`${WIP}/part-fphys203.js`)).lessonFphys203],
    ['PT4 lessonFphys204 shipped == part', lessonFphys204, (await import(`${WIP}/part-fphys204.js`)).lessonFphys204],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFphys201, lessonFphys202, lessonFphys203, lessonFphys204]
  const ids = ['pchem-partial-molar-quantities', 'pchem-chemical-potential', 'pchem-activity-coefficients', 'pchem-phase-rule']
  const numbers = ['2.1', '2.2', '2.3', '2.4']
  const titles = ['Partial Molar Quantities', 'The Chemical Potential', 'Activity Coefficients', 'The Phase Rule']

  chk('Z01 chapter 2 shape: number/slug/title/status',
    chapter2.number === 2 && chapter2.slug === 'thermodynamics-advanced' &&
    chapter2.title === 'Thermodynamics Advanced (the fold)' && chapter2.status === 'complete')
  chk('Z02 chapter lessons = 4, plannedLessons gone (complete chapters carry none)',
    chapter2.lessons.length === 4 && !chapter2.plannedLessons)

  const leakLine = 'Fields of advanced difficulty releasable only via the annual'
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CH02SRC, 'utf-8')
  chk('Z02b leak line absent from ch-02.ts', !chSrc.includes(leakLine))
  chk('Z02c leak line absent from book.ts ch.2 pool (trimmed at the open)', !bookSrc.includes(leakLine))
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02d 10 remaining planned chapters in book.ts (3-12)', plannedCount === 10, `${plannedCount}`)

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pchem- prefix', ids.every((id) => id.startsWith('pchem-')))

  const floors = [6000, 6000, 6000, 6000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 24000', words.reduce((a, b) => a + b, 0) >= 24000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a four quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[1, 0, 2, 3, 3], [3, 0, 1, 3, 2], [1, 2, 3, 0, 3], [3, 1, 2, 2, 0]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all four quiz keys pairwise distinct', pairDistinct)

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

  const bodyFigs = [4, 4, 4, 4]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    const imgs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'image' }> => b.kind === 'image').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, raster ${imgs} >= 1, solution ${sol} >= 2`,
      body >= bodyFigs[i] && imgs >= 1 && sol >= 2, `body ${body}, raster ${imgs}, sol ${sol}`)
    for (const b of l.blocks) {
      if (b.kind === 'image') {
        chk(`Z07r.${i + 1} raster src under /figures/physical-chemistry/ (${numbers[i]})`,
          b.src.startsWith('/figures/physical-chemistry/') && b.alt.length >= 30 && b.caption.length >= 20, b.src)
      }
    }
  })
  const rasterFiles = ['fphys-2-1-mix.webp', 'fphys-2-2-waterfall.webp', 'fphys-2-3-still.webp', 'fphys-2-4-dryice.webp']
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['2.1', ['pchem-enthalpy-ledger', 'fchem-mole-ledger']],
    ['2.2', ['pchem-partial-molar-quantities', 'pchem-the-gibbs-engine']],
    ['2.3', ['pchem-chemical-potential', 'fchem-mole-ledger']],
    ['2.4', ['pchem-chemical-potential', 'pchem-entropys-direction']],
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
    ['devoe-thermodynamics-chemistry', 'atkins-physical-chemistry'],
    ['devoe-thermodynamics-chemistry', 'atkins-physical-chemistry'],
    ['devoe-thermodynamics-chemistry', 'ncert-class11-chem-thermo'],
    ['devoe-thermodynamics-chemistry', 'ncert-class11-chem-thermo'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'physical-chemistry')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b book status in-progress', book.status === 'in-progress')
  chk('Z10c book ch.1 complete with 6 lessons', book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6)
  chk('Z10d book ch.2 complete with our 4 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 4 &&
    book.chapters[1].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10e chapters 3-12 still planned', book.chapters.slice(2).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the four pchem-2 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-02.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-02.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  const maskedEsc = chSrc.replace(/\$[^$]*\$/g, '')
  const lone = (maskedEsc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = maskedEsc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-02.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  chk('Z14a pin_check_fphys2.py exists', existsSync(`${WIP}/pin_check_fphys2.py`))
  chk('Z14b assemble_fphys2.py exists', existsSync(`${HERE}/assemble_fphys2.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 4 distinct tones across the four seats)',
    tones.size >= 4, [...tones].join(','))

  const maskedSrc = chSrc.replace(/\$[^$]*\$/g, '')
  const caret = maskedSrc.match(/\^/g) ?? []
  chk('Z16 no caret outside KaTeX spans in ch-02.ts (the superscript law)', caret.length === 0, `${caret.length} carets`)

}

void (async () => {
  runEngines()
  await runPassThrough()
  runCensus()
  console.log(`\nverify-book-fphys2: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL > 0) {
    fails.forEach((f) => console.log('  FAIL ' + f))
    process.exit(1)
  }
})()
