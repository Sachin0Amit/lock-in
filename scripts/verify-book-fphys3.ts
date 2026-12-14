import { chapter3 } from '../src/data/library/books/chemistry/physical-chemistry/ch-03'
import { lessonFphys301, lessonFphys302, lessonFphys303, lessonFphys304 } from '../src/data/library/books/chemistry/physical-chemistry/ch-03'
import { physicalChemistry } from '../src/data/library/books/chemistry/physical-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fphys3.ts — the chapter verifier for PHYSICAL CHEMISTRY,
 * chapter 3 "Chemical Equilibrium" — CLOSED COMPLETE 4 of 4
 * (fphys301/302/303/304; CHEMISTRY LANE RUN 16, 2026-12-14).
 *
 *   (ENGINES)  the four wip harnesses re-run green (subprocess, exit 0):
 *              v-fphys301 59 · v-fphys302 51 · v-fphys303 49 · v-fphys304 53
 *   (PASS-THROUGH)  shipped == parts (deep JSON compare; 3.2/3.3 renamed)
 *   (Z)        the CLOSED chapter census — shape, book integration, laws,
 *              the raster gate (4 z-ai generations on disk), the LIVE
 *              key-bank disjointness (registry minus this chapter).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fphys3.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fphys-ch03-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/book.ts`
const CH03SRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/ch-03.ts`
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
    ['E1 v-fphys301', 'v-fphys301.ts'],
    ['E2 v-fphys302', 'v-fphys302.ts'],
    ['E3 v-fphys303', 'v-fphys303.ts'],
    ['E4 v-fphys304', 'v-fphys304.ts'],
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
    ['PT1 lessonFphys301 shipped == part', lessonFphys301, (await import(`${WIP}/part-fphys301.js`)).lessonFphys301],
    ['PT2 lessonFphys302 shipped == part (renamed from lessonFphysL)', lessonFphys302, (await import(`${WIP}/part-fphys302.js`)).lessonFphysL],
    ['PT3 lessonFphys303 shipped == part (renamed from lessonFphysM)', lessonFphys303, (await import(`${WIP}/part-fphys303.js`)).lessonFphysM],
    ['PT4 lessonFphys304 shipped == part', lessonFphys304, (await import(`${WIP}/part-fphys304.js`)).lessonFphys304],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFphys301, lessonFphys302, lessonFphys303, lessonFphys304]
  const ids = ['pchem-constant-arithmetic', 'pchem-quotient-teller', 'pchem-le-chatelier-priced', 'pchem-vant-hoff-named']
  const numbers = ['3.1', '3.2', '3.3', '3.4']
  const titles = ['The Constant Arithmetic', 'The Quotient Teller', 'Le Chatelier Priced', "van't Hoff Named"]

  chk('Z01 chapter 3 shape: number/slug/title/status',
    chapter3.number === 3 && chapter3.slug === 'chemical-equilibrium' &&
    chapter3.title === 'Chemical Equilibrium' && chapter3.status === 'complete')
  chk('Z02 chapter lessons = 4, plannedLessons gone (complete chapters carry none)',
    chapter3.lessons.length === 4 && !chapter3.plannedLessons)

  const leakLines = ['The Extent of Reaction: Equilibrium Constants', 'Calculations with the Equilibrium Constan', 'Chemical Equilibria']
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CH03SRC, 'utf-8')
  const chLeaks = leakLines.filter((l) => chSrc.includes(l))
  chk('Z02b leak lines absent from ch-03.ts', chLeaks.length === 0, chLeaks.join(' | '))
  const bookLeaks = leakLines.filter((l) => bookSrc.includes(l))
  chk('Z02c leak lines absent from book.ts ch.3 pool (trimmed at the open)', bookLeaks.length === 0, bookLeaks.join(' | '))
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02d 9 remaining planned chapters in book.ts (4-12)', plannedCount === 9, `${plannedCount}`)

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
    JSON.stringify(keys) === JSON.stringify([[2, 3, 0, 1, 1], [3, 2, 0, 1, 0], [0, 1, 3, 2, 2], [0, 3, 2, 0, 1]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all four quiz keys pairwise distinct', pairDistinct)
  const ours = new Set(ids)
  const bank: string[] = []
  for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
    if (ours.has(l.id)) continue
    for (const blk of l.blocks) {
      if (blk.kind === 'quiz') bank.push(JSON.stringify(blk.items.map((it) => it.answer)))
    }
  }
  const collisions = keys.filter((k) => bank.includes(JSON.stringify(k)))
  chk('Z05c the four keys disjoint from the LIVE bank (registry minus this chapter)', collisions.length === 0,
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
  const rasterFiles = ['fphys-3-1-reactor.webp', 'fphys-3-2-bench.webp', 'fphys-3-3-field.webp', 'fphys-3-4-furnace.webp']
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['3.1', ['pchem-enthalpy-ledger', 'fchem-mole-ledger']],
    ['3.2', ['pchem-activity-coefficients', 'pchem-the-gibbs-engine']],
    ['3.3', ['pchem-quotient-teller', 'pchem-phase-rule']],
    ['3.4', ['pchem-le-chatelier-priced', 'pchem-the-gibbs-engine']],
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
    ['ncert-class11-chem-equilibrium', 'devoe-thermodynamics-chemistry'],
    ['devoe-thermodynamics-chemistry', 'ncert-class11-chem-equilibrium'],
    ['ncert-class11-chem-equilibrium', 'devoe-thermodynamics-chemistry'],
    ['devoe-thermodynamics-chemistry', 'atkins-physical-chemistry'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'physical-chemistry')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b book status in-progress', book.status === 'in-progress')
  chk('Z10c book ch.1 complete with 6 lessons', book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6)
  chk('Z10d book ch.2 complete with 4 lessons', book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 4)
  chk('Z10e book ch.3 complete with our 4 lessons in order',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 4 &&
    book.chapters[2].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10f chapters 4-12 still planned', book.chapters.slice(3).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the four pchem-3 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-03.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-03.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  // Z13/Z16/Z17 run on the EVALUATED strings (the RUN 15 arbiter — source-level
  // $-masking false-positives on SVG template literals carrying ${...}).
  const evStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') evStrings.push(s) }
  const walkB = (b: Record<string, unknown>): void => {
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.note); pushS(b.statement); pushS(b.result)
    if (Array.isArray(b.items)) for (const it of b.items as Record<string, unknown>) {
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
  }
  for (const l of lessons) for (const b of l.blocks) walkB(b as Record<string, unknown>)
  let caretBad = 0
  let texBad = 0
  const svgStrings = evStrings.filter((s) => s.startsWith('<svg'))
  for (const s of evStrings) {
    if (s.startsWith('<svg')) { if (s.includes('$') || s.includes('^')) caretBad++ }
    else {
      const bare = s.replace(/\$[^$]*\$/g, '')
      if (bare.includes('^')) caretBad++
      if (/(?<!\\)\\[a-zA-Z]/.test(bare.replace(/\\u[0-9a-fA-F]{4}/g, ''))) texBad++
    }
  }
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in evaluated ch.3 strings', texBad === 0, `${texBad}`)
  chk('Z16 no caret outside KaTeX spans in evaluated ch.3 strings (the superscript law)', caretBad === 0, `${caretBad}`)
  const svgDollarEval = svgStrings.filter((s) => s.includes('$'))
  chk('Z17 no $ inside any evaluated svg string in ch.3', svgDollarEval.length === 0, `${svgDollarEval.length}`)
  const figPrefix = (chSrc.match(/caption: 'Figure \d/g) ?? [])
  chk('Z18 no Figure-N caption prefixes in ch-03.ts (the P11b law)', figPrefix.length === 0, `${figPrefix.length}`)

  chk('Z14a pin_check_fphys3.py exists', existsSync(`${WIP}/pin_check_fphys3.py`))
  chk('Z14b assemble_fphys3.py exists', existsSync(`${HERE}/assemble_fphys3.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 4 distinct tones across the four seats)',
    tones.size >= 4, [...tones].join(','))

}

void (async () => {
  runEngines()
  await runPassThrough()
  runCensus()
  console.log(`\nverify-book-fphys3: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL > 0) {
    fails.forEach((f) => console.log('  FAIL ' + f))
    process.exit(1)
  }
})()
