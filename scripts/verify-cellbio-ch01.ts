import { chapter1, lessonCell101, lessonCell102, lessonCell103, lessonCell104 } from '../src/data/library/books/biology/cell-biology/ch-01'
import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-cellbio-ch01.ts — the chapter verifier for CELL-BIOLOGY (the
 * biology shelf), chapter 1 "The Theory and the Tools" — CLOSED COMPLETE
 * 4 of 4 (cell101..cell104; opened and closed by the EXAM-GAP LANE RUN 3,
 * 2026-11-30 — the ALL-SUBJECTS rotation slot 2: biology, the shelf's
 * first written lessons).
 *
 *   (ENGINES)  the four wip engines re-run green (subprocess, exit 0):
 *              v-cell101 89 · v-cell102 39 (orchestrator-built, the
 *              amendment-5 double-retry seat) · v-cell103 128 · v-cell104 183
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census — the honest 4-of-4 shape, the
 *              book.ts integration, the whole-book and whole-library
 *              no-collision laws, the vivid-palette + KaTeX-escape hygiene.
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-cellbio-ch01.ts
 */

type SectionResult = { id: string; pass: number; fail: number }

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/cellbio-ch01-wip`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) {
    PASS++
  } else {
    FAIL++
    fails.push(`${id}${note ? ` — ${note}` : ''}`)
  }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

/* ------------------------------------------------------------------ */
/* (ENGINES) the four wip engines, re-run as subprocesses              */
/* ------------------------------------------------------------------ */
async function runEngines(): Promise<void> {
  for (const [id, file, expect] of [
    ['E1 v-cell101 (>= 89 checks)', 'v-cell101.ts', 89],
    ['E2 v-cell102 (>= 39 checks)', 'v-cell102.ts', 39],
    ['E3 v-cell103 (>= 128 checks)', 'v-cell103.ts', 128],
    ['E4 v-cell104 (>= 183 checks)', 'v-cell104.ts', 183],
  ] as const) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], {
        encoding: 'utf-8',
        timeout: 120_000,
      })
      const m = out.match(/ENGINE: (\d+) PASS \/ (\d+) FAIL/)
      if (m && Number(m[1]) >= expect && Number(m[2]) === 0) ok = true
      else note = `engine line: ${m ? m[0] : out.slice(-120)}`
    } catch (e) {
      note = `engine failed to run: ${(e as Error).message.slice(0, 120)}`
    }
    chk(id, ok, note)
  }
}

/* ------------------------------------------------------------------ */
/* (PASS-THROUGH) shipped == green parts                               */
/* ------------------------------------------------------------------ */
async function runPassThrough(): Promise<void> {
  const pairs: Array<[string, object, object]> = [
    ['PT1 lessonCell101 shipped == part-cell101', lessonCell101, (await import(`${WIP}/part-cell101.ts`)).lessonCell101],
    ['PT2 lessonCell102 shipped == part-cell102', lessonCell102, (await import(`${WIP}/part-cell102.ts`)).lessonCell102],
    ['PT3 lessonCell103 shipped == part-cell103', lessonCell103, (await import(`${WIP}/part-cell103.ts`)).lessonCell103],
    ['PT4 lessonCell104 shipped == part-cell104', lessonCell104, (await import(`${WIP}/part-cell104.ts`)).lessonCell104],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonCell101, lessonCell102, lessonCell103, lessonCell104]

  // Z01 the chapter shape
  chk('Z01 chapter 1 shape: number/slug/title/status',
    chapter1.number === 1 && chapter1.slug === 'theory-and-tools' &&
    chapter1.title === 'The Theory and the Tools' && chapter1.status === 'complete')
  chk('Z02 chapter lessons = 4, plannedLessons gone (complete chapters carry none)',
    chapter1.lessons.length === 4 && !chapter1.plannedLessons)

  // Z02b the planned-lesson lines are GONE from book.ts (folded into ch-01);
  // the AP-framework leak line is dropped with the whole planned object.
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/biology/cell-biology/book.ts`, 'utf-8')
  for (const line of ["'The Doctrine\u2019s Arc'", "'Resolution against Magnification'", "'The Two Electron Microscopes'", "'The Centrifuge\u2019s Layers'", "'Unit 3: Cellular Energetics'"]) {
    chk(`Z02b planned line ${line.slice(0, 32)}... removed from book.ts`, !bookSrc.includes(line))
  }
  // Z02c the remaining chapters' plannedLessons are INTACT (8 chapters, 2-9)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 8 remaining planned chapters in book.ts (2-9)', plannedCount === 8)

  // Z03 lesson identities
  const ids = ['cell-the-doctrines-arc', 'cell-resolution-against-magnification', 'cell-the-two-electron-microscopes', 'cell-the-centrifuges-layers']
  const numbers = ['1.1', '1.2', '1.3', '1.4']
  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]}`, l.id === ids[i] && l.number === numbers[i])
  })

  // Z04 word floors
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 24000', words.reduce((a, b) => a + b, 0) >= 24000, `${words.reduce((a, b) => a + b, 0)}`)

  // Z05 quiz keys pinned (this chapter) + whole-book distinctness
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a four quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]]), JSON.stringify(keys))
  const statKeys = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2], [3, 1, 4, 0, 2], [0, 4, 2, 3, 1], [2, 0, 1, 4, 3]]
  const allKeys = [...keys, ...statKeys].map((k) => JSON.stringify(k))
  chk('Z05b the four cell keys pairwise distinct + safety-distinct from the six statistics keys', new Set(allKeys).size === 10)
  lessons.forEach((l, i) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    chk(`Z05c quiz ${numbers[i]} has exactly 5 items with >= 4 options + explain`,
      !!quiz && quiz.items.length === 5 && quiz.items.every((it) => it.options.length >= 4 && !!it.explain))
  })

  // Z06 the exercise census per lesson (15, L1..L6 = 2/3/3/3/2/2)
  const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
  lessons.forEach((l, i) => {
    const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
    const sets = ex?.sets ?? []
    const count = sets.reduce((a, s) => a + s.questions.length, 0)
    const levels = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
    chk(`Z06.${i + 1} 15 exercises, census 2/3/3/3/2/2 (${numbers[i]})`,
      count === 15 && JSON.stringify(levels) === JSON.stringify(census), `${count} ${JSON.stringify(levels)}`)
    const allSteps = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution)))
    chk(`Z06s.${i + 1} every solution is a steps array (${numbers[i]})`, allSteps)
  })

  // Z07 figures census
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
      if (b.kind === 'example') sol += b.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= 4, solution ${sol} >= 3`, body >= 4 && sol >= 3, `body ${body}, sol ${sol}`)
  })

  // Z08 prerequisites chain (all resolve to WRITTEN lessons of this book)
  const wanted = [
    [[] as string[], '1.1'],
    [['cell-the-doctrines-arc'], '1.2'],
    [['cell-resolution-against-magnification'], '1.3'],
    [['cell-resolution-against-magnification', 'cell-the-two-electron-microscopes'], '1.4'],
  ] as const
  wanted.forEach(([pre, num], i) => {
    chk(`Z08.${i + 1} prerequisites chain ${num}`, JSON.stringify(lessons[i].prerequisites ?? []) === JSON.stringify([...pre]))
  })
  const cellIds = new Set(
    allBooks.filter((b) => b.id === 'cell-biology')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const pid of lessons.flatMap((l) => l.prerequisites ?? [])) {
    chk(`Z08x prerequisite ${pid} exists as a WRITTEN lesson`, cellIds.has(pid))
  }

  // Z09 book.ts integration
  const cell = allBooks.filter((b) => b.id === 'cell-biology')[0]
  chk('Z09a book present with 9 chapters', cell.chapters.length === 9)
  chk('Z09b book status in-progress', cell.status === 'in-progress')
  chk('Z09c book ch.1 complete with our 4 lessons',
    cell.chapters[0].status === 'complete' && cell.chapters[0].lessons.length === 4 &&
    cell.chapters[0].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09d chapters 2-9 still planned', cell.chapters.slice(1).every((c) => c.status === 'planned'))

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the four cell ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/biology/cell-biology/ch-01.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-01.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo strokes in ch-01.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  // Z12 KaTeX escape law: no lone backslash-letter outside \\ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z12 KaTeX escape law: no lone backslash-letter TeX in ch-01.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z13 the pin register file exists + the assembler script is repo'd
  chk('Z13a pin_check_cell101.py exists', existsSync(`${WIP}/pin_check_cell101.py`))
  chk('Z13b assemble_cellbio1.py exists', existsSync(`${HERE}/assemble_cellbio1.py`))

  // Z14 the chapter carries the callout tones census (definition + exam + warn + insight)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z14 callout tones census (definition + exam + warn + insight)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

  // Z15 terms + derivations + examples + formula floors per lesson
  lessons.forEach((l, i) => {
    const terms = l.blocks.filter((b) => b.kind === 'terms').length
    const derivs = l.blocks.filter((b) => b.kind === 'derivation').length
    const examples = l.blocks.filter((b) => b.kind === 'example').length
    const formulas = l.blocks.filter((b) => b.kind === 'formula').length
    const tables = l.blocks.filter((b) => b.kind === 'table').length
    chk(`Z15.${i + 1} craft floors (${numbers[i]}): terms ${terms} >= 1, derivations ${derivs} >= 1, examples ${examples} >= 2, formulas ${formulas} >= 1, tables ${tables} >= 1`,
      terms >= 1 && derivs >= 1 && examples >= 2 && formulas >= 1 && tables >= 1)
  })
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
async function main(): Promise<void> {
  console.log('=== (ENGINES) the four wip engines re-run ===')
  await runEngines()
  console.log('\n=== (PASS-THROUGH) shipped == green parts ===')
  await runPassThrough()
  console.log('\n=== (Z) the CLOSED chapter census ===')
  runCensus()
  console.log(`\nTOTAL: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL) {
    console.log('FAILS:')
    for (const f of fails) console.log(`  ${f}`)
    process.exit(1)
  }
}

main()
