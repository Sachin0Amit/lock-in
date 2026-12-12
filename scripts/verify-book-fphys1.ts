import { chapter1 } from '../src/data/library/books/chemistry/physical-chemistry/ch-01'
import { lessonFphys101, lessonFphys102, lessonFphys103, lessonFphys104, lessonFphys105, lessonFphys1R } from '../src/data/library/books/chemistry/physical-chemistry/ch-01'
import { physicalChemistry } from '../src/data/library/books/chemistry/physical-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fphys1.ts — the chapter verifier for PHYSICAL CHEMISTRY
 * (book #2 of the Chemistry shelf), chapter 1 "Chemical Thermodynamics" —
 * CLOSED COMPLETE 6 of 6 (fphys101/102/103/104/105/1R; opened and closed by
 * the CHEMISTRY LANE RUN 13, 2026-12-13).
 *
 *   (ENGINES)  the six wip engines re-run green (subprocess, exit 0):
 *              v-fphys101 26/26 + 39/39 · v-fphys102 24/24 + 28/28 ·
 *              v-fphys103 20/20 + 29/29 · v-fphys104 25/25 + 36/36 ·
 *              v-fphys105 24/24 + 35/35 · v-fphys1R 31/31 + 32/32
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census — the honest 6-of-6 shape, the
 *              book.ts integration, the whole-library no-collision laws,
 *              the raster gate (6 z-ai generations on disk under
 *              public/figures/physical-chemistry/).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fphys1.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fphys-ch01-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/ch-01.ts`
const FIGDIR = `${HERE}/../public/figures/physical-chemistry`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-fphys101 (ENGINE 26 + PINS 39)', 'v-fphys101.ts', 65],
    ['E2 v-fphys102 (ENGINE 24 + PINS 28)', 'v-fphys102.ts', 52],
    ['E3 v-fphys103 (ENGINE 20 + PINS 29)', 'v-fphys103.ts', 49],
    ['E4 v-fphys104 (ENGINE 25 + PINS 36)', 'v-fphys104.ts', 61],
    ['E5 v-fphys105 (ENGINE 24 + PINS 35)', 'v-fphys105.ts', 59],
    ['E6 v-fphys1R (ENGINE 31 + PINS 32)', 'v-fphys1R.ts', 63],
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
    ['PT1 lessonFphys101 shipped == part-fphys101', lessonFphys101, (await import(`${WIP}/part-fphys101.js`)).lessonFphys101],
    ['PT2 lessonFphys102 shipped == part-fphys102', lessonFphys102, (await import(`${WIP}/part-fphys102.js`)).lessonFphys102],
    ['PT3 lessonFphys103 shipped == part-fphys103', lessonFphys103, (await import(`${WIP}/part-fphys103.js`)).lessonFphys103],
    ['PT4 lessonFphys104 shipped == part-fphys104', lessonFphys104, (await import(`${WIP}/part-fphys104.js`)).lessonFphys104],
    ['PT5 lessonFphys105 shipped == part-fphys105', lessonFphys105, (await import(`${WIP}/part-fphys105.js`)).lessonFphys105],
    ['PT6 lessonFphys1R shipped == part-fphys1R', lessonFphys1R, (await import(`${WIP}/part-fphys1R.js`)).lessonFphys1R],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFphys101, lessonFphys102, lessonFphys103, lessonFphys104, lessonFphys105, lessonFphys1R]
  const ids = ['pchem-enthalpy-ledger', 'pchem-hesss-craft', 'pchem-entropys-direction', 'pchem-the-gibbs-engine', 'pchem-thermochemistry-ledger', 'pchem-unit-1-review']
  const numbers = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.R']
  const titles = ['The Enthalpy Ledger', 'Hess\u2019s Craft', 'Entropy\u2019s Direction', 'The Gibbs Engine', 'Thermochemistry: Heat Capacities and Reaction Enthalpies', 'Unit 1 Completion Review']

  chk('Z01 chapter 1 shape: number/slug/title/status',
    chapter1.number === 1 && chapter1.slug === 'thermochemical' &&
    chapter1.title === 'Chemical Thermodynamics' && chapter1.status === 'complete')
  chk('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter1.lessons.length === 6 && !chapter1.plannedLessons)

  const leakLines = ['Reactivity 1.1 Measuring Enthalpy Change']
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CHSRC, 'utf-8')
  for (const line of leakLines) {
    chk(`Z02b leak line '${line}' absent from ch-01.ts`, !chSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02d 11 remaining planned chapters in book.ts (2-12)', plannedCount === 11, `${plannedCount}`)
  chk('Z02e the bare leak line "Thermodynamics" absent from ch-01.ts as a standalone heading/title',
    !/"Thermodynamics"/.test(chSrc) && !/'Thermodynamics'/.test(chSrc))

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pchem- prefix', ids.every((id) => id.startsWith('pchem-')))

  const floors = [6000, 6000, 6000, 6000, 6000, 4500]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 34000', words.reduce((a, b) => a + b, 0) >= 34000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[3, 0, 3, 1, 0], [1, 2, 2, 3, 1], [0, 3, 0, 3, 1], [2, 1, 0, 3, 0], [0, 3, 3, 1, 2], [3, 2, 3, 0, 1]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all six quiz keys pairwise distinct', pairDistinct)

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

  const bodyFigs = [3, 3, 3, 3, 3, 3]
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
        chk(`Z07r.${i + 1} raster src under /figures/physical-chemistry/ (${numbers[i]})`,
          b.src.startsWith('/figures/physical-chemistry/') && b.alt.length >= 30 && b.caption.length >= 20, b.src)
      }
    }
  })
  const rasterFiles = ['fphys-1-1-steam.webp', 'fphys-1-2-mountain.webp', 'fphys-1-3-inkdrop.webp', 'fphys-1-4-rust.webp', 'fphys-1-5-calorimeter.webp', 'fphys-1R-tea.webp']
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['1.1', ['fchem-mole-ledger', 'fchem-octet-rule']],
    ['1.2', ['pchem-enthalpy-ledger', 'fchem-covalent-ledger']],
    ['1.3', ['pchem-enthalpy-ledger', 'fchem-particulate-nature']],
    ['1.4', ['pchem-hesss-craft', 'pchem-entropys-direction']],
    ['1.5', ['pchem-enthalpy-ledger', 'fchem-mole-ledger']],
    ['1.R', ['pchem-enthalpy-ledger', 'pchem-hesss-craft', 'pchem-entropys-direction', 'pchem-the-gibbs-engine', 'pchem-thermochemistry-ledger']],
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
    ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
    ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
    ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
    ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
    ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
    ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'physical-chemistry')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b book status in-progress', book.status === 'in-progress')
  chk('Z10c book ch.1 complete with our 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6 &&
    book.chapters[0].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10d chapters 2-12 still planned', book.chapters.slice(1).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the six pchem-1 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-01.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-01.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  const maskedEsc = chSrc.replace(/\$[^$]*\$/g, '')
  const lone = (maskedEsc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = maskedEsc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-01.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  chk('Z14a pin_check_fphys1.py exists', existsSync(`${WIP}/pin_check_fphys1.py`))
  chk('Z14b assemble_fphys1.py exists', existsSync(`${HERE}/assemble_fphys1.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 4 distinct tones across the six seats)',
    tones.size >= 4, [...tones].join(','))

  const maskedSrc = chSrc.replace(/\$[^$]*\$/g, '')
  const caret = maskedSrc.match(/\^/g) ?? []
  chk('Z16 no caret outside KaTeX spans in ch-01.ts (the superscript law)', caret.length === 0, `${caret.length} carets`)
}

void (async () => {
  runEngines()
  await runPassThrough()
  runCensus()
  console.log(`\nverify-book-fphys1: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL > 0) {
    fails.forEach((f) => console.log('  FAIL ' + f))
    process.exit(1)
  }
})()
