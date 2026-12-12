import { chapter1 } from '../src/data/library/books/chemistry/foundation-chemistry/ch-01'
import { chapter2 } from '../src/data/library/books/chemistry/foundation-chemistry/ch-02'
import { chapter3 } from '../src/data/library/books/chemistry/foundation-chemistry/ch-03'
import { chapter4 } from '../src/data/library/books/chemistry/foundation-chemistry/ch-04'
import { lessonFchem401, lessonFchem402, lessonFchem403, lessonFchem404, lessonFchem4R } from '../src/data/library/books/chemistry/foundation-chemistry/ch-04'
import { foundationChemistry } from '../src/data/library/books/chemistry/foundation-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fchem4.ts — the chapter verifier for FOUNDATION CHEMISTRY
 * (book #1 of the Chemistry shelf), chapter 4 "The Periodic Table at First
 * Pass" — CLOSED COMPLETE 5 of 5 (fchem401/402/403/404/4R; opened by the
 * RUN 6/8 swarm, closed by the CHEMISTRY LANE RUN 9, 2026-12-10).
 *
 *   (ENGINES)  the five wip engines re-run green (subprocess, exit 0):
 *              v-fchem401 9/9 + 25/25 · v-fchem402 9/9 + 25/25 ·
 *              v-fchem403 9/9 + 25/25 · v-fchem404 9/9 + 25/25 ·
 *              v-fchem4R 8/8 + 25/25
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census — the honest 5-of-5 shape, the
 *              book.ts integration, the whole-library no-collision laws,
 *              the raster gate (5 instrument-(c) images on disk under
 *              public/figures/foundation-chemistry/).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fchem4.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fchem-ch04-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/foundation-chemistry/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/chemistry/foundation-chemistry/ch-04.ts`
const FIGDIR = `${HERE}/../public/figures/foundation-chemistry`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-fchem401 (ENGINE 9 + PINS 25)', 'v-fchem401.ts', 34],
    ['E2 v-fchem402 (ENGINE 9 + PINS 25)', 'v-fchem402.ts', 34],
    ['E3 v-fchem403 (ENGINE 9 + PINS 25)', 'v-fchem403.ts', 34],
    ['E4 v-fchem404 (ENGINE 9 + PINS 25)', 'v-fchem404.ts', 34],
    ['E5 v-fchem4R (ENGINE 8 + PINS 25)', 'v-fchem4R.ts', 33],
  ]
  for (const [id, file, expect] of seats) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], {
        encoding: 'utf-8', timeout: 120_000, stdio: ['ignore', 'pipe', 'pipe'],
      })
      const eng = [...out.matchAll(/ENGINE (\d+)\/(\d+)/g)]
      const pin = [...out.matchAll(/PINS (\d+)\/(\d+)/g)]
      const engOk = eng.length === 1 && eng[0][1] === eng[0][2]
      const pinOk = pin.length === 1 && pin[0][1] === pin[0][2]
      const total = (Number(eng[0]?.[2] ?? 0)) + (Number(pin[0]?.[2] ?? 0))
      ok = engOk && pinOk && total >= expect
      note = eng[0] && pin[0] ? `${eng[0][1]}/${eng[0][2]} + ${pin[0][1]}/${pin[0][2]}` : 'summary lines missing'
    } catch (e) {
      note = `engine run failed: ${(e as Error).message.slice(0, 80)}`
    }
    chk(id, ok, note)
  }
}

async function runPassThrough(): Promise<void> {
  const pairs: Array<[string, object, object]> = [
    ['PT1 lessonFchem401 shipped == part-fchem401', lessonFchem401, (await import(`${WIP}/part-fchem401.js`)).lessonFchem401],
    ['PT2 lessonFchem402 shipped == part-fchem402', lessonFchem402, (await import(`${WIP}/part-fchem402.js`)).lessonFchem402],
    ['PT3 lessonFchem403 shipped == part-fchem403', lessonFchem403, (await import(`${WIP}/part-fchem403.js`)).lessonFchem403],
    ['PT4 lessonFchem404 shipped == part-fchem404', lessonFchem404, (await import(`${WIP}/part-fchem404.js`)).lessonFchem404],
    ['PT5 lessonFchem4R shipped == part-fchem4R', lessonFchem4R, (await import(`${WIP}/part-fchem4R.js`)).lessonFchem4R],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFchem401, lessonFchem402, lessonFchem403, lessonFchem404, lessonFchem4R]
  const ids = ['fchem-periodic-map-history', 'fchem-groups-periods', 'fchem-first-trends', 'fchem-family-census', 'fchem-unit-4-review']
  const numbers = ['4.1', '4.2', '4.3', '4.4', '4.R']
  const titles = ['The Map\u2019s History', 'Groups and Periods', 'The First Trends', 'The Family Census', 'Unit 4 Completion Review']

  chk('Z01 chapter 4 shape: number/slug/title/status',
    chapter4.number === 4 && chapter4.slug === 'periodic-table-first-pass' &&
    chapter4.title === 'The Periodic Table at First Pass' && chapter4.status === 'complete')
  chk('Z02 chapter lessons = 5, plannedLessons gone (complete chapters carry none)',
    chapter4.lessons.length === 5 && !chapter4.plannedLessons)

  const leakLines = ['Variation of IE Across the Periods and Down the Group', 'Population Issues - Gender and Special Groups', 'Hydrophilic And Hydrophobic Groups, Micelle And Bilayer Formation', 'Screening or Shielding Effect of Inner Shell Electrons on the Valence Shell Electron', 'Atomic Structure and Periodicity']
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CHSRC, 'utf-8')
  for (const line of leakLines) {
    chk(`Z02b leak line '${line.slice(0, 40)}…' absent from ch-04.ts`, !chSrc.includes(line))
  }
  // book.ts still carries the planned chapters 5-10 with their raw TOC pools; only the
  // trim-documentation comment names a leak line there — the SHIPPED chapter must be clean.
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02d 6 remaining planned chapters in book.ts (5-10)', plannedCount === 6, `${plannedCount}`)

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the fchem- prefix', ids.every((id) => id.startsWith('fchem-')))

  const floors = [6000, 6000, 6000, 6000, 4500]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 29000', words.reduce((a, b) => a + b, 0) >= 29000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a five quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[1, 0, 3, 2, 1], [2, 3, 0, 1, 2], [0, 1, 2, 3, 0], [3, 2, 1, 0, 3], [2, 0, 3, 1, 2]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all five quiz keys pairwise distinct', pairDistinct)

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

  const bodyFigs = [3, 3, 3, 3, 2]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    const imgs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'image' }> => b.kind === 'image').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, raster ${imgs} >= 1, solution ${sol} >= 1`,
      body >= bodyFigs[i] && imgs >= 1 && sol >= 1, `body ${body}, raster ${imgs}, sol ${sol}`)
    for (const b of l.blocks) {
      if (b.kind === 'image') {
        chk(`Z07r.${i + 1} raster src under /figures/foundation-chemistry/ (${numbers[i]})`,
          b.src.startsWith('/figures/foundation-chemistry/') && b.alt.length >= 30 && b.caption.length >= 20, b.src)
      }
    }
  })
  const rasterFiles = ['fchem-4-1-mendeleev.webp', 'fchem-4-2-citymap.webp', 'fchem-4-3-terraces.webp', 'fchem-4-4-families.webp', 'fchem-4R-workbench.webp']
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['4.1', ['fchem-model-ladder']],
    ['4.2', ['fchem-periodic-map-history', 'fchem-electron-address']],
    ['4.3', ['fchem-groups-periods', 'fchem-bohr-limits']],
    ['4.4', ['fchem-groups-periods', 'fchem-first-trends']],
    ['4.R', ['fchem-periodic-map-history', 'fchem-groups-periods', 'fchem-first-trends', 'fchem-family-census']],
  ]
  preReqs.forEach(([num, expect], i) => {
    chk(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites ?? undefined) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  const writtenIds = new Set(
    allBooks.filter((b) => b.id === 'foundation-chemistry')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    chk(`Z08b prerequisite ${pid} exists as a written lesson`, writtenIds.has(pid))
  }

  const sources = [
    ['ncert-class11-chem-u3', 'libretexts-4-8-mendeleev'],
    ['ncert-class11-chem-u3', 'jdlee-concise-inorganic'],
    ['ncert-class11-chem-u3', 'jdlee-concise-inorganic'],
    ['ncert-class11-chem-u3', 'jdlee-concise-inorganic'],
    ['ncert-class11-chem-u3', 'libretexts-4-8-mendeleev'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'foundation-chemistry')[0]
  chk('Z10a book present with 10 chapters', book.chapters.length === 10)
  chk('Z10b book status in-progress', book.status === 'in-progress')
  chk('Z10c book ch.1 complete with 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6 &&
    book.chapters[0].lessons.map((l) => l.id).join() === ['fchem-the-classification', 'fchem-particulate-nature', 'fchem-pure-against-mixed', 'fchem-separation-census', 'fchem-properties-read', 'fchem-unit-1-review'].join())
  chk('Z10d book ch.2 complete with 7 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 7 &&
    book.chapters[1].lessons.map((l) => l.id).join() === ['fchem-unit-discipline', 'fchem-combination-laws', 'fchem-mole-ledger', 'fchem-first-stoichiometry', 'fchem-concentration-ledger', 'fchem-reaction-census', 'fchem-unit-2-review'].join())
  chk('Z10e book ch.3 complete with 6 lessons in order',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 6 &&
    book.chapters[2].lessons.map((l) => l.id).join() === ['fchem-model-ladder', 'fchem-bohr-spectrum', 'fchem-electron-address', 'fchem-isotopes-counted', 'fchem-bohr-limits', 'fchem-unit-3-review'].join())
  chk('Z10f book ch.4 complete with our 5 lessons in order',
    book.chapters[3].status === 'complete' && book.chapters[3].lessons.length === 5 &&
    book.chapters[3].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10g chapters 5-10 still planned', book.chapters.slice(4).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the five fchem-4 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-04.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-04.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-04.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  chk('Z14a pin_check_fchem4.py exists', existsSync(`${WIP}/pin_check_fchem4.py`))
  chk('Z14b assemble_fchem4.py exists', existsSync(`${HERE}/assemble_fchem4.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 4 distinct tones across the five seats)',
    tones.size >= 4, [...tones].join(','))

  const maskedSrc = chSrc.replace(/\$[^$]*\$/g, '')
  const caret = maskedSrc.match(/\^/g) ?? []
  chk('Z16 no caret outside KaTeX spans in ch-04.ts (the superscript law)', caret.length === 0, `${caret.length} carets`)
}

void (async () => {
  runEngines()
  await runPassThrough()
  runCensus()
  console.log(`\nverify-book-fchem4: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL > 0) {
    fails.forEach((f) => console.log('  FAIL ' + f))
    process.exit(1)
  }
})()
