import { chapter2, lessonStat201, lessonStat202, lessonStat203 } from '../src/data/library/books/mathematics/statistics/ch-02'
import { statistics } from '../src/data/library/books/mathematics/statistics/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-stat-ch02.ts — the chapter verifier for STATISTICS (book #19 of
 * the mathematics shelf), chapter 2 "Central Tendency" — CLOSED COMPLETE
 * 3 of 3 (stat201/stat202/stat203; opened and closed by the EXAM-GAP LANE
 * RUN 2, 2026-11-29/30 — rotation slot 1: mathematics).
 *
 *   (ENGINES)  the three wip engines re-run green (subprocess, exit 0):
 *              v-stat201 104/104 · v-stat202 103/103 · v-stat203 98/98
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census — the honest 3-of-3 shape, the
 *              book.ts integration, the whole-book and whole-library
 *              no-collision laws.
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-stat-ch02.ts
 */

type SectionResult = { id: string; pass: number; fail: number }

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/stat-ch02-wip`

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
    ['E1 v-stat201 (>= 104 checks)', 'v-stat201.ts', 104],
    ['E2 v-stat202 (>= 103 checks)', 'v-stat202.ts', 103],
    ['E3 v-stat203 (>= 98 checks)', 'v-stat203.ts', 98],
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
    ['PT1 lessonStat201 shipped == part-stat201', lessonStat201, (await import(`${WIP}/part-stat201.js`)).lessonStat201],
    ['PT2 lessonStat202 shipped == part-stat202', lessonStat202, (await import(`${WIP}/part-stat202.js`)).lessonStat202],
    ['PT3 lessonStat203 shipped == part-stat203', lessonStat203, (await import(`${WIP}/part-stat203.js`)).lessonStat203],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonStat201, lessonStat202, lessonStat203]

  // Z01 the chapter shape
  chk('Z01 chapter 2 shape: number/slug/title/status',
    chapter2.number === 2 && chapter2.slug === 'central-tendency' &&
    chapter2.title === 'Central Tendency' && chapter2.status === 'complete')
  chk('Z02 chapter lessons = 3, plannedLessons gone (complete chapters carry none)',
    chapter2.lessons.length === 3 && !chapter2.plannedLessons)

  // Z02b the three planned-lesson lines are GONE from book.ts (folded into ch-02)
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/mathematics/statistics/book.ts`, 'utf-8')
  for (const line of ["'The Mean, Ungrouped and Grouped'", "'Median and Mode'", "'The Empirical Relation and Combined Means'"]) {
    chk(`Z02b planned line ${line} removed from book.ts`, !bookSrc.includes(line))
  }
  // Z02c the remaining chapters' plannedLessons are INTACT (6 chapters, 3-8)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 6 remaining planned chapters in book.ts (3-8)', plannedCount === 6)

  // Z03 lesson identities
  const ids = ['stat-the-mean-ungrouped-and-grouped', 'stat-median-and-mode', 'stat-the-empirical-relation-and-combined-means']
  const numbers = ['2.1', '2.2', '2.3']
  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]}`, l.id === ids[i] && l.number === numbers[i])
  })

  // Z04 word floors
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 18000', words[0] + words[1] + words[2] >= 18000, `${words.reduce((a, b) => a + b, 0)}`)

  // Z05 quiz keys pinned (this chapter) + the whole-book distinctness (run 1's three + run 2's three)
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a three quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[3, 1, 4, 0, 2], [0, 4, 2, 3, 1], [2, 0, 1, 4, 3]]), JSON.stringify(keys))
  const ch1Keys = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2]]
  const allKeys = [...ch1Keys, ...keys]
  let pairDistinct = true
  for (let i = 0; i < allKeys.length; i++) for (let j = i + 1; j < allKeys.length; j++) {
    if (JSON.stringify(allKeys[i]) === JSON.stringify(allKeys[j])) pairDistinct = false
  }
  chk('Z05b all six quiz keys across the whole book pairwise distinct', pairDistinct)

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
  chk('Z08a 2.1 prerequisites -> 1.1 + fm 10.4',
    JSON.stringify(lessons[0].prerequisites) === JSON.stringify(['stat-populations-samples-data-types', 'fm-mean-median-and-mode']))
  chk('Z08b 2.2 prerequisites -> 2.1 + 1.2',
    JSON.stringify(lessons[1].prerequisites) === JSON.stringify(['stat-the-mean-ungrouped-and-grouped', 'stat-frequency-distributions-and-their-graphs']))
  chk('Z08c 2.3 prerequisites -> 2.2 + 1.3',
    JSON.stringify(lessons[2].prerequisites) === JSON.stringify(['stat-median-and-mode', 'stat-reading-shape-before-numbers']))
  // the referenced fm lessons exist and are written; the stat lessons exist
  // in the book (ch.1's + this chapter's — the cross-book prerequisite check)
  const fmIds = new Set(
    allBooks.filter((b) => b.id === 'foundation-mathematics')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  const statIds = new Set(
    allBooks.filter((b) => b.id === 'statistics')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const pid of [...lessons[0].prerequisites!, ...lessons[1].prerequisites!, ...lessons[2].prerequisites!]) {
    const ok = pid.startsWith('stat-') ? statIds.has(pid) : fmIds.has(pid)
    chk(`Z08d prerequisite ${pid} exists as a written lesson`, ok)
  }

  // Z09 book.ts integration
  const stat = allBooks.filter((b) => b.id === 'statistics')[0]
  chk('Z09a book present with 8 chapters', stat.chapters.length === 8)
  chk('Z09b book status in-progress', stat.status === 'in-progress')
  chk('Z09c book ch.1 complete with the run-1 lessons',
    stat.chapters[0].status === 'complete' && stat.chapters[0].lessons.length === 3 &&
    stat.chapters[0].lessons.map((l) => l.id).join() === 'stat-populations-samples-data-types,stat-frequency-distributions-and-their-graphs,stat-reading-shape-before-numbers')
  chk('Z09d book ch.2 complete with our 3 lessons',
    stat.chapters[1].status === 'complete' && stat.chapters[1].lessons.length === 3 &&
    stat.chapters[1].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09e chapters 3-8 still planned', stat.chapters.slice(2).every((c) => c.status === 'planned'))

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the three stat ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/mathematics/statistics/ch-02.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-02.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo strokes in ch-02.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  // Z12 KaTeX escape law: no lone backslash-letter outside \\ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u') // \uXXXX escapes are legal unicode, checked below
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z12 KaTeX escape law: no lone backslash-letter TeX in ch-02.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z13 the pin register file exists + the assembler script is repo'd
  chk('Z13a pin_check_stat201.py exists', existsSync(`${WIP}/pin_check_stat201.py`))
  chk('Z13b assemble_stat2.py exists', existsSync(`${HERE}/assemble_stat2.py`))

  // Z14 the chapter carries the callout tones census (definition + exam + warn + insight)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z14 callout tones census (definition + exam + warn + insight)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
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
  console.log(`VERIFY-STAT-CH02: ${PASS}/${PASS + FAIL}` + (FAIL === 0 ? '  --  ALL GREEN' : `  --  ${FAIL} FAIL`))
  if (FAIL > 0) {
    console.log('FAILING:', fails)
    process.exit(1)
  }
}

void main()
