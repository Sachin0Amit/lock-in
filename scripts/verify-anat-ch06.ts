/**
 * verify-anat-ch06.ts — the RUN 44 close-chain verifier for ANATOMY
 * chapter 6 "The Neuroanatomy Core" (EXAM-GAP LANE RUN 44; the
 * verify-cellbio-ch04.ts pattern).
 *
 * Sections:
 *   (ENGINES)      the four wip engines re-run as subprocesses
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest;
 *              the seats used disjoint helper prefixes a61..a64)
 *   (Z)        the CLOSED chapter census — the honest 4-of-4 shape, the
 *              book.ts integration, the whole-book and whole-library
 *              no-collision laws, the vivid-palette + KaTeX-escape hygiene.
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-anat-ch06.ts
 */

import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { readFileSync, existsSync } from 'node:fs'
import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { chapter6, lessonAnat601, lessonAnat602, lessonAnat603, lessonAnat604 } from '../src/data/library/books/medical-sciences/anatomy/ch-06'

type SectionResult = { id: string; pass: number; fail: number }

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/anatomy-ch06-wip`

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
    ['E1 v-anat601 (>= 85 checks)', 'v-anat601.ts', 85],
    ['E2 v-anat602 (>= 77 checks)', 'v-anat602.ts', 77],
    ['E3 v-anat603 (>= 82 checks)', 'v-anat603.ts', 82],
    ['E4 v-anat604 (>= 77 checks)', 'v-anat604.ts', 77],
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
    ['PT1 lessonAnat601 shipped == part-anat601', lessonAnat601, (await import(`${WIP}/part-anat601.ts`)).lessonAnat601],
    ['PT2 lessonAnat602 shipped == part-anat602', lessonAnat602, (await import(`${WIP}/part-anat602.ts`)).lessonAnat602],
    ['PT3 lessonAnat603 shipped == part-anat603', lessonAnat603, (await import(`${WIP}/part-anat603.ts`)).lessonAnat603],
    ['PT4 lessonAnat604 shipped == part-anat604', lessonAnat604, (await import(`${WIP}/part-anat604.ts`)).lessonAnat604],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonAnat601, lessonAnat602, lessonAnat603, lessonAnat604]
  const numbers = ['6.1', '6.2', '6.3', '6.4']
  const ids = ['anat-the-cords-tracts-and-the-hemisection-receipt', 'anat-the-brainstems-levels-named', 'anat-the-language-areas-honesty', 'anat-the-circle-and-the-stroke-register']

  // Z01 the chapter shape
  chk('Z01 chapter 6 shape: number/slug/title/status',
    chapter6.number === 6 && chapter6.slug === 'neuroanatomy' &&
    chapter6.title === 'The Neuroanatomy Core' && chapter6.status === 'complete')
  chk('Z02 chapter lessons = 4, plannedLessons gone (complete chapters carry none)',
    chapter6.lessons.length === 4 && !chapter6.plannedLessons)

  // Z02b the planned-lesson lines are GONE from book.ts (folded into ch-06)
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/medical-sciences/anatomy/book.ts`, 'utf-8')
  for (const line of ['The Cord\u2019s Tracts with the Hemisection Receipt', 'The Brainstem\u2019s Levels Named', 'The Language Areas\u2019 Honesty', 'The Circle-and-Stroke Register Priced Straight']) {
    chk(`Z02b planned line ${line.slice(0, 32)}... removed from book.ts`, !bookSrc.includes(line))
  }
  // Z02c the remaining chapters' plannedLessons are INTACT (2 chapters, 7-8)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 2 remaining planned chapters in book.ts (7-8)', plannedCount === 2)

  // Z03 lesson identities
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
  chk('Z05a four quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[1, 2, 2, 3, 4], [1, 2, 3, 3, 4], [3, 2, 1, 0, 0], [4, 3, 2, 2, 1]]), JSON.stringify(keys))
  const bookKeys = new Set<string>()
  for (const b of allBooks) {
    if (b.id !== 'anatomy') continue
    for (const c of b.chapters) {
      for (const l of c.lessons) {
        if (ids.includes(l.id)) continue
        for (const blk of l.blocks) {
          if (blk.kind === 'quiz') bookKeys.add(blk.items.map((it) => it.answer).join(','))
        }
      }
    }
  }
  chk('Z05b the 21 pre-existing anatomy keys counted', bookKeys.size === 21, `${bookKeys.size}`)
  const allKeys = [...keys.map((k) => JSON.stringify(k)), ...bookKeys]
  chk('Z05c the twenty-five whole-book anatomy keys pairwise distinct', new Set(allKeys).size === 25, `${new Set(allKeys).size}`)
  // Z05d library-fresh: none of the ch.6 keys appears in ANY other shipped lesson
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
  chk('Z05d the four ch.6 keys library-fresh vs the live all-books census', keys.every((k) => !bankKeys.has(k.join(','))))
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
    [['anat-the-recurrent-laryngeal-honesty-priced'], '6.1'],
    [['anat-the-cords-tracts-and-the-hemisection-receipt'], '6.2'],
    [['anat-the-brainstems-levels-named'], '6.3'],
    [['anat-the-brainstems-levels-named'], '6.4'],
  ] as const
  wanted.forEach(([pre, num], i) => {
    chk(`Z08.${i + 1} prerequisites chain ${num}`, JSON.stringify(lessons[i].prerequisites ?? []) === JSON.stringify([...pre]))
  })
  const anatIds = new Set(
    allBooks.filter((b) => b.id === 'anatomy')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const pid of lessons.flatMap((l) => l.prerequisites ?? [])) {
    chk(`Z08x prerequisite ${pid} exists as a WRITTEN lesson`, anatIds.has(pid))
  }

  // Z09 book.ts integration
  const anat = allBooks.filter((b) => b.id === 'anatomy')[0]
  chk('Z09a book present with 8 chapters', anat.chapters.length === 8)
  chk('Z09b book status in-progress', anat.status === 'in-progress')
  for (const n of [1, 2, 3, 4, 5]) {
    chk(`Z09c book ch.${n} complete`, anat.chapters[n - 1].status === 'complete')
  }
  chk('Z09d book ch.6 complete with our 4 lessons',
    anat.chapters[5].status === 'complete' && anat.chapters[5].lessons.length === 4 &&
    anat.chapters[5].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09e chapters 7-8 still planned', anat.chapters.slice(6).every((c) => c.status === 'planned'))

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the four anat ch.6 ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/medical-sciences/anatomy/ch-06.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-06.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo strokes in ch-06.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  // Z12 KaTeX escape law: no lone backslash-letter outside \\ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z12 KaTeX escape law: no lone backslash-letter TeX in ch-06.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z13 the pin register file exists + the assembler script is repo'd
  chk('Z13a pin_check_anat601.py exists', existsSync(`${WIP}/pin_check_anat601.py`))
  chk('Z13b assemble_anat6.py exists', existsSync(`${HERE}/assemble_anat6.py`))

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
