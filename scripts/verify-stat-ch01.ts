import { chapter1, lessonStat101, lessonStat102, lessonStat103 } from '../src/data/library/books/mathematics/statistics/ch-01'
import { statistics } from '../src/data/library/books/mathematics/statistics/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-stat-ch01.ts — the chapter verifier for STATISTICS (book #19 of
 * the mathematics shelf), chapter 1 "Data and Its Shapes" — CLOSED COMPLETE
 * 3 of 3 (stat101/stat102/stat103; opened and closed by the EXAM-GAP LANE
 * RUN 1, 2026-11-29 — the owner's internet-research gap directive).
 *
 *   (ENGINES)  the three wip engines re-run green (subprocess, exit 0):
 *              v-stat101 80/80 · v-stat102 111/111 · v-stat103 111/111
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census — the honest 3-of-3 shape, the
 *              book.ts integration, the whole-book and whole-library
 *              no-collision laws.
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-stat-ch01.ts
 */

type SectionResult = { id: string; pass: number; fail: number }

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/stat-ch01-wip`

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
/* (ENGINES) the three wip engines, re-run as subprocesses             */
/* ------------------------------------------------------------------ */
async function runEngines(): Promise<void> {
  for (const [id, file, expect] of [
    ['E1 v-stat101 (>= 80 checks)', 'v-stat101.ts', 80],
    ['E2 v-stat102 (>= 111 checks)', 'v-stat102.ts', 111],
    ['E3 v-stat103 (>= 111 checks)', 'v-stat103.ts', 111],
  ] as const) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], {
        encoding: 'utf-8',
        timeout: 120_000,
        stdio: ['ignore', 'pipe', 'pipe'],
      })
      const totals = [...out.matchAll(/(\d+) (?:pass|GREEN), (\d+) (?:fail|FAIL)/g)]
      const m = totals[totals.length - 1] // the LAST total line is the harness TOTAL
      ok = m !== undefined && Number(m[2]) === 0 && Number(m[1]) >= expect
      note = m ? `${m[1]}/${Number(m[1]) + Number(m[2])}` : 'no total line'
    } catch (e) {
      note = `engine run failed: ${(e as Error).message.slice(0, 80)}`
    }
    chk(id, ok, note)
  }
}

/* ------------------------------------------------------------------ */
/* (PASS-THROUGH) shipped == green parts                               */
/* ------------------------------------------------------------------ */
async function runPassThrough(): Promise<void> {
  const pairs: Array<[string, object, object]> = [
    ['PT1 lessonStat101 shipped == part-stat101', lessonStat101, (await import(`${WIP}/part-stat101.js`)).lessonStat101],
    ['PT2 lessonStat102 shipped == part-stat102', lessonStat102, (await import(`${WIP}/part-stat102.js`)).lessonStat102],
    ['PT3 lessonStat103 shipped == part-stat103', lessonStat103, (await import(`${WIP}/part-stat103.js`)).lessonStat103],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonStat101, lessonStat102, lessonStat103]

  // Z01 the chapter shape
  chk('Z01 chapter 1 shape: number/slug/title/status',
    chapter1.number === 1 && chapter1.slug === 'data-and-its-shapes' &&
    chapter1.title === 'Data and Its Shapes' && chapter1.status === 'complete')
  chk('Z02 chapter lessons = 3, plannedLessons gone (complete chapters carry none)',
    chapter1.lessons.length === 3 && !chapter1.plannedLessons)

  // Z02b the three planned-lesson lines are GONE from book.ts (folded into ch-01)
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/mathematics/statistics/book.ts`, 'utf-8')
  for (const line of ["'Populations, Samples and Data Types'", "'Frequency Distributions and Their Graphs'", "'Reading Shape before Numbers'"]) {
    chk(`Z02b planned line ${line} removed from book.ts`, !bookSrc.includes(line))
  }
  // Z02c the remaining chapters' plannedLessons are INTACT (7 chapters, 28 lines)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 7 remaining planned chapters in book.ts', plannedCount === 7)

  // Z03 lesson identities
  const ids = ['stat-populations-samples-data-types', 'stat-frequency-distributions-and-their-graphs', 'stat-reading-shape-before-numbers']
  const numbers = ['1.1', '1.2', '1.3']
  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]}`, l.id === ids[i] && l.number === numbers[i])
  })

  // Z04 word floors
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 27000', words[0] + words[1] + words[2] >= 27000, `${words.reduce((a, b) => a + b, 0)}`)

  // Z05 quiz keys pairwise distinct + pinned
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a three quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2]]), JSON.stringify(keys))
  chk('Z05b quiz keys pairwise distinct',
    JSON.stringify(keys[0]) !== JSON.stringify(keys[1]) &&
    JSON.stringify(keys[0]) !== JSON.stringify(keys[2]) &&
    JSON.stringify(keys[1]) !== JSON.stringify(keys[2]))

  // Z06 the exercise census per lesson (15, L1..L6 = 2/3/3/3/2/2)
  const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
  lessons.forEach((l, i) => {
    const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
    const sets = ex?.sets ?? []
    const count = sets.reduce((a, s) => a + s.questions.length, 0)
    const levels = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
    chk(`Z06.${i + 1} 15 exercises, census 2/3/3/3/2/2 (${numbers[i]})`,
      count === 15 && JSON.stringify(levels) === JSON.stringify(census), `${count} ${JSON.stringify(levels)}`)
    // every solution is a steps array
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

  // Z08 prerequisites chain
  chk('Z08a 1.1 prerequisites -> fm lessons (written)',
    JSON.stringify(lessons[0].prerequisites) === JSON.stringify(['fm-collecting-and-tallying-data', 'fm-mean-median-and-mode']))
  chk('Z08b 1.2 prerequisites -> 1.1 + fm 10.2',
    JSON.stringify(lessons[1].prerequisites) === JSON.stringify(['stat-populations-samples-data-types', 'fm-bar-charts-line-graphs-and-pie-charts']))
  chk('Z08c 1.3 prerequisites -> 1.2 + fm 10.3',
    JSON.stringify(lessons[2].prerequisites) === JSON.stringify(['stat-frequency-distributions-and-their-graphs', 'fm-reading-graphs-critically']))
  // the referenced fm lessons exist and are written; the stat lessons exist
  // in THIS chapter (the cross-book prerequisite check)
  const fmIds = new Set(
    allBooks.filter((b) => b.id === 'foundation-mathematics')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  const statIds = new Set(chapter1.lessons.map((l) => l.id))
  for (const pid of [...lessons[0].prerequisites!, ...lessons[1].prerequisites!, ...lessons[2].prerequisites!]) {
    const ok = pid.startsWith('stat-') ? statIds.has(pid) : fmIds.has(pid)
    chk(`Z08d prerequisite ${pid} exists as a written lesson`, ok)
  }

  // Z09 book.ts integration
  const stat = allBooks.filter((b) => b.id === 'statistics')[0]
  chk('Z09a book present with 8 chapters', stat.chapters.length === 8)
  chk('Z09b book status in-progress', stat.status === 'in-progress')
  chk('Z09c book ch.1 complete with our 3 lessons',
    stat.chapters[0].status === 'complete' && stat.chapters[0].lessons.length === 3 &&
    stat.chapters[0].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09d chapters 2-8 still planned', stat.chapters.slice(1).every((c) => c.status === 'planned'))

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the three stat ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/mathematics/statistics/ch-01.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-01.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo strokes in ch-01.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  // Z12 KaTeX escape law: no lone backslash-letter outside \\ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u') // \uXXXX escapes are legal unicode, checked below
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z12 KaTeX escape law: no lone backslash-letter TeX in ch-01.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z13 the pin register file exists + the assembler script is repo'd
  chk('Z13a pin_check_stat101.py exists', existsSync(`${WIP}/pin_check_stat101.py`))
  chk('Z13b assemble_stat1.py exists', existsSync(`${HERE}/assemble_stat1.py`))

  // Z14 the chapter carries all four callout tones (insight/warn/exam/historical) + definition
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z14 callout tones census (definition + exam + warn + historical + insight)',
    ['definition', 'exam', 'warn', 'historical', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
async function main(): Promise<void> {
  console.log('=== (ENGINES) the three wip engines re-run ===')
  await runEngines()
  console.log('\n=== (PASS-THROUGH) shipped == green parts ===')
  await runPassThrough()
  console.log('\n=== (Z) the CLOSED chapter census ===')
  runCensus()
  console.log('\n' + '='.repeat(64))
  console.log(`VERIFY-STAT-CH01: ${PASS}/${PASS + FAIL}` + (FAIL === 0 ? '  --  ALL GREEN' : `  --  ${FAIL} FAIL`))
  if (FAIL > 0) {
    console.log('FAILING:', fails)
    process.exit(1)
  }
}

void main()
