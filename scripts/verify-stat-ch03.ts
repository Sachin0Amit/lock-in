import { chapter3, lessonStat301, lessonStat302, lessonStat303, lessonStat304 } from '../src/data/library/books/mathematics/statistics/ch-03'
import { statistics } from '../src/data/library/books/mathematics/statistics/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-stat-ch03.ts — the chapter verifier for STATISTICS (book #19 of
 * the mathematics shelf), chapter 3 "Dispersion" — CLOSED COMPLETE 4 of 4
 * (stat301/stat302/stat303/stat304; opened and closed by the EXAM-GAP LANE
 * RUN 10, 2026-12-11 — rotation slot 1: mathematics, the cycle restarts).
 *
 *   (ENGINES)  the four wip engines re-run green (subprocess, exit 0):
 *              v-stat301 132/132 · v-stat302 117/117 · v-stat303 105/105
 *              · v-stat304 109/109
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census — the honest 4-of-4 shape, the
 *              book.ts integration, the whole-book and whole-library
 *              no-collision laws.
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-stat-ch03.ts
 */

type SectionResult = { id: string; pass: number; fail: number }

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/stat-ch03-wip`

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
    ['E1 v-stat301 (>= 132 checks)', 'v-stat301.ts', 132],
    ['E2 v-stat302 (>= 117 checks)', 'v-stat302.ts', 117],
    ['E3 v-stat303 (>= 105 checks)', 'v-stat303.ts', 105],
    ['E4 v-stat304 (>= 109 checks)', 'v-stat304.ts', 109],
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
    ['PT1 lessonStat301 shipped == part-stat301', lessonStat301, (await import(`${WIP}/part-stat301.js`)).lessonStat301],
    ['PT2 lessonStat302 shipped == part-stat302', lessonStat302, (await import(`${WIP}/part-stat302.js`)).lessonStat302],
    ['PT3 lessonStat303 shipped == part-stat303', lessonStat303, (await import(`${WIP}/part-stat303.js`)).lessonStat303],
    ['PT4 lessonStat304 shipped == part-stat304', lessonStat304, (await import(`${WIP}/part-stat304.js`)).lessonStat304],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonStat301, lessonStat302, lessonStat303, lessonStat304]
  const numbers = ['3.1', '3.2', '3.3', '3.4']

  // Z01 the chapter shape
  chk('Z01 chapter 3 shape: number/slug/title/status',
    chapter3.number === 3 && chapter3.slug === 'dispersion' &&
    chapter3.title === 'Dispersion' && chapter3.status === 'complete')
  chk('Z02 chapter lessons = 4, plannedLessons gone (complete chapters carry none)',
    chapter3.lessons.length === 4 && !chapter3.plannedLessons)

  // Z02b the four planned-lesson lines are GONE from book.ts (folded into ch-03)
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/mathematics/statistics/book.ts`, 'utf-8')
  for (const line of ['Range, Quartiles and Box Plots', 'Mean Deviation', 'Variance and Standard Deviation, Derived', 'The Coefficient of Variation']) {
    chk(`Z02b planned line "${line}" removed from book.ts`, !bookSrc.includes(line))
  }
  // Z02c the remaining chapters' plannedLessons are INTACT (5 chapters, 4-8)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 5 remaining planned chapters in book.ts (4-8)', plannedCount === 5)

  // Z03 lesson identities
  const ids = ['stat-range-quartiles-and-box-plots', 'stat-mean-deviation', 'stat-variance-and-standard-deviation-derived', 'stat-the-coefficient-of-variation']
  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]}`, l.id === ids[i] && l.number === numbers[i] &&
      l.title === ['Range, Quartiles and Box Plots', 'Mean Deviation', 'Variance and Standard Deviation, Derived', 'The Coefficient of Variation'][i])
  })

  // Z04 word floors
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 24000', words.reduce((a, b) => a + b, 0) >= 24000, `${words.reduce((a, b) => a + b, 0)}`)

  // Z05 quiz keys pinned (this chapter) + whole-book distinctness + LIBRARY-freshness
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a four quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[3, 2, 0, 4, 1], [4, 2, 3, 1, 0], [4, 3, 0, 1, 2], [4, 3, 1, 0, 2]]), JSON.stringify(keys))
  const ch1Keys = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2]]
  const ch2Keys = [[3, 1, 4, 0, 2], [0, 4, 2, 3, 1], [2, 0, 1, 4, 3]]
  const allKeys = [...ch1Keys, ...ch2Keys, ...keys]
  let pairDistinct = true
  for (let i = 0; i < allKeys.length; i++) for (let j = i + 1; j < allKeys.length; j++) {
    if (JSON.stringify(allKeys[i]) === JSON.stringify(allKeys[j])) pairDistinct = false
  }
  chk('Z05b all ten quiz keys across the whole book pairwise distinct', pairDistinct)
  // the library-fresh law: zero collisions against EVERY quiz key in the library
  // EXCLUDING our own four (they are in the library through this very import)
  const ownIds = new Set(ids)
  const bankedAll: string[] = allBooks.flatMap((b) =>
    b.chapters.filter((c) => !c.lessons.some((l) => ownIds.has(l.id)))
      .flatMap((c) => c.lessons.flatMap((l) => {
        const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
        return quiz ? [JSON.stringify(quiz.items.map((it) => it.answer))] : []
      })))
  let libFresh = true
  for (const k of keys) if (bankedAll.includes(JSON.stringify(k))) libFresh = false
  chk('Z05c ch.3 keys library-fresh (0 collisions in the whole library)', libFresh, `${bankedAll.length} banked keys scanned`)

  // Z06 the exercise census per lesson (15, L1..L6 = 2/3/3/3/2/2)
  const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
  lessons.forEach((l, i) => {
    const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
    const sets = ex?.sets ?? []
    const count = sets.reduce((a, s) => a + s.questions.length, 0)
    const levels = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
    chk(`Z06.${i + 1} 15 exercises, census 2/3/3/3/2/2 (${numbers[i]})`,
      count === 15 && JSON.stringify(levels) === JSON.stringify(census), `${count} ${JSON.stringify(levels)}`)
    // every solution is a steps array with a boxed answer
    const allSteps = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 4 && typeof q.answer === 'string'))
    chk(`Z06s.${i + 1} every solution is a >= 4-step array with a boxed answer (${numbers[i]})`, allSteps)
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
  chk('Z08a 3.1 prerequisites -> 2.2 + 1.2',
    JSON.stringify(lessons[0].prerequisites) === JSON.stringify(['stat-median-and-mode', 'stat-frequency-distributions-and-their-graphs']))
  chk('Z08b 3.2 prerequisites -> 3.1 + 2.1',
    JSON.stringify(lessons[1].prerequisites) === JSON.stringify(['stat-range-quartiles-and-box-plots', 'stat-the-mean-ungrouped-and-grouped']))
  chk('Z08c 3.3 prerequisites -> 3.2 + 2.1',
    JSON.stringify(lessons[2].prerequisites) === JSON.stringify(['stat-mean-deviation', 'stat-the-mean-ungrouped-and-grouped']))
  chk('Z08d 3.4 prerequisites -> 3.3 + 2.1',
    JSON.stringify(lessons[3].prerequisites) === JSON.stringify(['stat-variance-and-standard-deviation-derived', 'stat-the-mean-ungrouped-and-grouped']))
  // the referenced lessons exist and are written (cross-book + in-book)
  const fmIds = new Set(
    allBooks.filter((b) => b.id === 'foundation-mathematics')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  const statIds = new Set(
    allBooks.filter((b) => b.id === 'statistics')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const pid of lessons.flatMap((l) => l.prerequisites ?? [])) {
    const ok = pid.startsWith('stat-') ? statIds.has(pid) : fmIds.has(pid)
    chk(`Z08e prerequisite ${pid} exists as a written lesson`, ok)
  }

  // Z09 book.ts integration
  const stat = allBooks.filter((b) => b.id === 'statistics')[0]
  chk('Z09a book present with 8 chapters', stat.chapters.length === 8)
  chk('Z09b book status in-progress', stat.status === 'in-progress')
  chk('Z09c book ch.1 complete with the run-1 lessons',
    stat.chapters[0].status === 'complete' && stat.chapters[0].lessons.length === 3 &&
    stat.chapters[0].lessons.map((l) => l.id).join() === 'stat-populations-samples-data-types,stat-frequency-distributions-and-their-graphs,stat-reading-shape-before-numbers')
  chk('Z09d book ch.2 complete with the run-2 lessons',
    stat.chapters[1].status === 'complete' && stat.chapters[1].lessons.length === 3 &&
    stat.chapters[1].lessons.map((l) => l.id).join() === 'stat-the-mean-ungrouped-and-grouped,stat-median-and-mode,stat-the-empirical-relation-and-combined-means')
  chk('Z09e book ch.3 complete with our 4 lessons',
    stat.chapters[2].status === 'complete' && stat.chapters[2].lessons.length === 4 &&
    stat.chapters[2].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09f chapters 4-8 still planned', stat.chapters.slice(3).every((c) => c.status === 'planned'))

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the four stat ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/mathematics/statistics/ch-03.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-03.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo strokes in ch-03.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  // Z12 KaTeX escape law: no lone backslash-letter outside \\ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u') // \uXXXX escapes are legal unicode, checked below
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z12 KaTeX escape law: no lone backslash-letter TeX in ch-03.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z12b the SVG text laws: minus U+2212, no raw $ inside SVG string literals
  const svgMatches = chSrc.match(/<svg[^>]*>[\s\S]*?<\/svg>/g) ?? []
  let svgBad = 0
  for (const svg of svgMatches) {
    for (const m of svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) {
      const t = m[1].replace(/\$\{[^}]*\}/g, '')
      if (t.includes('$')) svgBad++
      if (/-\d/.test(t.replace(/−/g, ''))) svgBad++
    }
  }
  chk(`Z12b SVG text plain: ${svgMatches.length} SVGs, 0 raw-$ or hyphen-minus in text nodes`, svgBad === 0, `${svgBad} bad text nodes`)

  // Z13 the pin register file exists + the assembler script is repo'd
  chk('Z13a pin_check_stat301.py exists', existsSync(`${WIP}/pin_check_stat301.py`))
  chk('Z13b assemble_stat3.py exists', existsSync(`${HERE}/assemble_stat3.py`))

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
  console.log('=== (ENGINES) the four wip engines re-run ===')
  await runEngines()
  console.log('\n=== (PASS-THROUGH) shipped == green parts ===')
  await runPassThrough()
  console.log('\n=== (Z) the CLOSED chapter census ===')
  runCensus()
  console.log('\n' + '='.repeat(64))
  console.log(`VERIFY-STAT-CH03: ${PASS}/${PASS + FAIL}` + (FAIL === 0 ? '  --  ALL GREEN' : `  --  ${FAIL} FAIL`))
  if (FAIL > 0) {
    console.log('FAILING:', fails)
    process.exit(1)
  }
}

void main()
