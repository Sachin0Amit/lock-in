/**
 * verify-cellbio-ch04.ts — the RUN 43 close-chain verifier for CELL-BIOLOGY
 * chapter 4 "The Endomembrane System" (EXAM-GAP LANE RUN 43; the
 * verify-cellbio-ch03.ts pattern).
 *
 * Sections:
 *   (ENGINES)      the five wip engines re-run as subprocesses
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest;
 *              the per-seat helper rename (cell4A..cell4E) touches helper
 *              identifiers only, never lesson-object values)
 *   (Z)        the CLOSED chapter census — the honest 5-of-5 shape, the
 *              book.ts integration, the whole-book and whole-library
 *              no-collision laws, the vivid-palette + KaTeX-escape hygiene.
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-cellbio-ch04.ts
 */

import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { readFileSync, existsSync } from 'node:fs'
import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { chapter4, lessonCell401, lessonCell402, lessonCell403, lessonCell404, lessonCell405 } from '../src/data/library/books/biology/cell-biology/ch-04'

type SectionResult = { id: string; pass: number; fail: number }

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/cellbio-ch04-wip`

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
/* (ENGINES) the five wip engines, re-run as subprocesses              */
/* ------------------------------------------------------------------ */
async function runEngines(): Promise<void> {
  for (const [id, file, expect] of [
    ['E1 v-cell401 (>= 99 checks)', 'v-cell401.ts', 99],
    ['E2 v-cell402 (>= 91 checks)', 'v-cell402.ts', 91],
    ['E3 v-cell403 (>= 94 checks)', 'v-cell403.ts', 94],
    ['E4 v-cell404 (>= 91 checks)', 'v-cell404.ts', 91],
    ['E5 v-cell405 (>= 86 checks)', 'v-cell405.ts', 86],
  ] as const) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], {
        encoding: 'utf-8',
        timeout: 120_000,
        cwd: `${HERE}/..`,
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
    ['PT1 lessonCell401 shipped == part-cell401', lessonCell401, (await import(`${WIP}/part-cell401.ts`)).lessonCell401],
    ['PT2 lessonCell402 shipped == part-cell402', lessonCell402, (await import(`${WIP}/part-cell402.ts`)).lessonCell402],
    ['PT3 lessonCell403 shipped == part-cell403', lessonCell403, (await import(`${WIP}/part-cell403.ts`)).lessonCell403],
    ['PT4 lessonCell404 shipped == part-cell404', lessonCell404, (await import(`${WIP}/part-cell404.ts`)).lessonCell404],
    ['PT5 lessonCell405 shipped == part-cell405', lessonCell405, (await import(`${WIP}/part-cell405.ts`)).lessonCell405],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonCell401, lessonCell402, lessonCell403, lessonCell404, lessonCell405]

  // Z01 the chapter shape
  chk('Z01 chapter 4 shape: number/slug/title/status',
    chapter4.number === 4 && chapter4.slug === 'endomembrane-system' &&
    chapter4.title === 'The Endomembrane System' && chapter4.status === 'complete')
  chk('Z02 chapter lessons = 5, plannedLessons gone (complete chapters carry none)',
    chapter4.lessons.length === 5 && !chapter4.plannedLessons)

  // Z02b the planned-lesson lines are GONE from book.ts (folded into ch-04)
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/biology/cell-biology/book.ts`, 'utf-8')
  for (const line of ['The Envelope and Its Pores', 'The Two Faces of the ER', 'The Golgi\u2019s Sorting Craft', 'Lysosomes and Vacuoles', 'Membrane Assembly and Protein Targeting']) {
    chk(`Z02b planned line ${line.slice(0, 32)}... removed from book.ts`, !bookSrc.includes(line))
  }
  // Z02c the remaining chapters' plannedLessons are INTACT (5 chapters, 5-9)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 5 remaining planned chapters in book.ts (5-9)', plannedCount === 5)

  // Z03 lesson identities
  const ids = ['cell-the-envelope-and-its-pores', 'cell-the-two-faces-of-the-er', 'cell-the-golgis-sorting-craft', 'cell-lysosomes-and-vacuoles', 'cell-membrane-assembly-and-protein-targeting']
  const numbers = ['4.1', '4.2', '4.3', '4.4', '4.5']
  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]}`, l.id === ids[i] && l.number === numbers[i])
  })

  // Z04 word floors
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 30000', words.reduce((a, b) => a + b, 0) >= 30000, `${words.reduce((a, b) => a + b, 0)}`)

  // Z05 quiz keys pinned (this chapter) + whole-book distinctness
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a five quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[0, 2, 0, 4, 3], [0, 2, 4, 2, 1], [0, 3, 1, 3, 2], [0, 3, 2, 0, 4], [0, 4, 2, 1, 0]]), JSON.stringify(keys))
  const ch1Keys = [[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]]
  const ch2Keys = [[2, 1, 0, 2, 3], [0, 4, 1, 0, 3], [3, 3, 0, 1, 4], [1, 0, 4, 2, 2]]
  const ch3Keys = [[0, 1, 3, 1, 4], [0, 2, 1, 1, 4], [0, 1, 4, 3, 0], [0, 1, 2, 4, 1]]
  const allKeys = [...keys, ...ch1Keys, ...ch2Keys, ...ch3Keys].map((k) => JSON.stringify(k))
  chk('Z05b the seventeen whole-book cell keys pairwise distinct', new Set(allKeys).size === 17)
  chk('Z05c none of the ch.4 keys equals statistics ch.4\'s reserved [4,3,1,2,0]', keys.every((k) => JSON.stringify(k) !== JSON.stringify([4, 3, 1, 2, 0])))
  // Z05d library-fresh: none of the ch.4 keys appears in ANY other shipped lesson
  const bankKeys = new Set<string>()
  for (const b of allBooks) {
    for (const c of b.chapters) {
      for (const l of c.lessons) {
        if (ids.includes(l.id)) continue
        for (const blk of l.blocks) {
          if (blk.kind === 'quiz') bankKeys.add(blk.items.map((it) => it.answer).join(','))
        }
      }
    }
  }
  chk('Z05d the five ch.4 keys library-fresh vs the live all-books census', keys.every((k) => !bankKeys.has(k.join(','))))
  lessons.forEach((l, i) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    chk(`Z05e quiz ${numbers[i]} has exactly 5 items with >= 4 options + explain`,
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
    const allAnswered = sets.every((s) => s.questions.every((q) => !!q.answer))
    chk(`Z06a.${i + 1} every exercise carries an answer (${numbers[i]})`, allAnswered)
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
    [['cell-endocytosis-and-exocytosis'], '4.1'],
    [['cell-the-envelope-and-its-pores'], '4.2'],
    [['cell-the-two-faces-of-the-er'], '4.3'],
    [['cell-the-golgis-sorting-craft'], '4.4'],
    [['cell-lysosomes-and-vacuoles'], '4.5'],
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
  chk('Z09c book ch.1 complete with its 4 lessons', cell.chapters[0].status === 'complete' && cell.chapters[0].lessons.length === 4)
  chk('Z09d book ch.2 complete with its 4 lessons', cell.chapters[1].status === 'complete' && cell.chapters[1].lessons.length === 4)
  chk('Z09e book ch.3 complete with its 4 lessons', cell.chapters[2].status === 'complete' && cell.chapters[2].lessons.length === 4)
  chk('Z09f book ch.4 complete with our 5 lessons',
    cell.chapters[3].status === 'complete' && cell.chapters[3].lessons.length === 5 &&
    cell.chapters[3].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09g chapters 5-9 still planned', cell.chapters.slice(4).every((c) => c.status === 'planned'))

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the five cell ch.4 ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/biology/cell-biology/ch-04.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-04.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo strokes in ch-04.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  // Z12 KaTeX escape law: no lone backslash-letter outside \\ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z12 KaTeX escape law: no lone backslash-letter TeX in ch-04.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z13 the pin register file exists + the assembler script is repo'd
  chk('Z13a pin_check_cell401.py exists', existsSync(`${WIP}/pin_check_cell401.py`))
  chk('Z13b assemble_cellbio4.py exists', existsSync(`${HERE}/assemble_cellbio4.py`))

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
  console.log('=== (ENGINES) the five wip engines re-run ===')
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
