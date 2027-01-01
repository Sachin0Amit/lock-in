import { chapter9, lessonFphys901, lessonFphys902, lessonFphys903, lessonFphys904, lessonFphys905, lessonFphys906, lessonFphys907, lessonFphys908, lessonFphys909, lessonFphys910 } from '../src/data/library/books/chemistry/physical-chemistry/ch-09'
import { physicalChemistry } from '../src/data/library/books/chemistry/physical-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fphys9.ts — the chapter verifier for PHYSICAL CHEMISTRY,
 * chapter 9 "The Gaseous and Surface Registers" — CLOSED COMPLETE 10 of 10
 * (fphys901..910; CHEMISTRY LANE RUN 27, 2027-01-01).
 *
 *   (PIN)      pin_check_fphys9.py re-run green (subprocess, exit 0 — 92 pins)
 *   (PASS-THROUGH)  shipped == parts (deep JSON compare; the parts carry the
 *              final lessonFphys901..910 names directly)
 *   (Z)        the CLOSED chapter census — shape, book integration, laws,
 *              the raster gate (10 z-ai generations on disk), the LIVE
 *              key-bank disjointness (registry minus this chapter), the
 *              born-ELI5 marker (amendments 17+18) and the Cengage
 *              solution staircase.
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fphys9.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fphys-ch09-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/book.ts`
const CH09SRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/ch-09.ts`
const FIGDIR = `${HERE}/../public/figures/physical-chemistry`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runPinEngine(): void {
  let ok = false
  let note = ''
  try {
    const out = execFileSync('python3', [`${WIP}/pin_check_fphys9.py`], {
      encoding: 'utf-8', timeout: 120_000, stdio: ['ignore', 'pipe', 'pipe'],
    })
    const total = /TOTAL: (\d+) (?:pass|PASS), (\d+) (?:fail|FAIL)/.exec(out)
    ok = !!total && total[2] === '0'
    note = total ? `${total[1]} PASS / ${total[2]} FAIL` : 'summary line missing'
  } catch (e) {
    note = `pin engine failed: ${(e as Error).message.slice(0, 80)}`
  }
  chk('PIN pin_check_fphys9.py', ok, note)
}

async function runPassThrough(): Promise<void> {
  const lessons = [lessonFphys901, lessonFphys902, lessonFphys903, lessonFphys904, lessonFphys905, lessonFphys906, lessonFphys907, lessonFphys908, lessonFphys909, lessonFphys910]
  const partExports = ['lessonFphys901', 'lessonFphys902', 'lessonFphys903', 'lessonFphys904', 'lessonFphys905', 'lessonFphys906', 'lessonFphys907', 'lessonFphys908', 'lessonFphys909', 'lessonFphys910']
  for (let i = 0; i < 10; i++) {
    const mod = await import(`${WIP}/part-fphys9${String(i + 1).padStart(2, '0')}.ts`)
    const part = (mod as Record<string, unknown>)[partExports[i]] as object
    chk(`PT${i + 1} lessonFphys9${String(i + 1).padStart(2, '0')} shipped == part (same-name export)`,
      !!part && JSON.stringify(lessons[i]) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFphys901, lessonFphys902, lessonFphys903, lessonFphys904, lessonFphys905, lessonFphys906, lessonFphys907, lessonFphys908, lessonFphys909, lessonFphys910]
  const ids = ['pchem-real-gases-again', 'pchem-adsorption-crafts', 'pchem-colloid-census', 'pchem-kinetic-molecular-speeds', 'pchem-isotherm-crafts', 'pchem-emulsions-surfactants-micelles', 'pchem-intermolecular-forces-liquid-state', 'pchem-vapour-surface-viscosity', 'pchem-surfaces-interfaces', 'pchem-maxwell-speeds']
  const numbers = ['9.1', '9.2', '9.3', '9.4', '9.5', '9.6', '9.7', '9.8', '9.9', '9.10']
  const titles = ['Real Gases Again', 'Adsorption Crafts', 'The Colloid Census', 'The Kinetic Theory and the Molecular Speeds', 'Physisorption against Chemisorption: The Isotherm Crafts', 'Emulsions, Surfactants and Micelles', 'Intermolecular Forces and the Liquid State', 'Vapour Pressure, Surface Tension and Viscosity of Liquids', 'Surfaces and Interfaces', 'Maxwell\u2019s Distribution of Speeds']
  const keys = [[0, 1, 4, 4, 2], [0, 2, 0, 3, 4], [0, 2, 1, 0, 4], [0, 2, 1, 4, 1], [0, 2, 3, 2, 4], [0, 2, 4, 1, 1], [0, 3, 2, 4, 4], [0, 4, 0, 1, 2], [0, 4, 1, 2, 0], [0, 4, 1, 3, 3]]

  chk('Z01 chapter 9 shape: number/slug/title/status',
    chapter9.number === 9 && chapter9.slug === 'gaseous-and-surface' &&
    chapter9.title === 'The Gaseous and Surface Registers' && chapter9.status === 'complete')
  chk('Z02 chapter lessons = 10, plannedLessons gone (complete chapters carry none)',
    chapter9.lessons.length === 10 && !chapter9.plannedLessons)

  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CH09SRC, 'utf-8')
  chk('Z02b the folded ch.9 pool titles absent from book.ts (no-leak law)',
    !bookSrc.includes('Adsorption Crafts') && !bookSrc.includes('The Colloid Census') &&
    !bookSrc.includes('Vapour Pressure, Surface Tension and Viscosity of Liquids') &&
    !bookSrc.includes('Maxwell\u2019s Distribution of Speeds'))
  chk('Z02c no "status: \'planned\'" chapter 9 stub left in book.ts', !/number: 9,\n    slug: 'gaseous-and-surface'[\s\S]*?status: 'planned'/.test(bookSrc))
  chk('Z02d book.ts imports the shipped chapter9', bookSrc.includes("import { chapter9 } from './ch-09'"))

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pchem- prefix', ids.every((id) => id.startsWith('pchem-')))

  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 60000', words.reduce((a, b) => a + b, 0) >= 60000, `${words.reduce((a, b) => a + b, 0)}`)

  const quizKeys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a ten quiz keys pinned',
    JSON.stringify(quizKeys) === JSON.stringify(keys),
    JSON.stringify(quizKeys))
  let pairDistinct = true
  for (let i = 0; i < quizKeys.length; i++) for (let j = i + 1; j < quizKeys.length; j++) {
    if (JSON.stringify(quizKeys[i]) === JSON.stringify(quizKeys[j])) pairDistinct = false
  }
  chk('Z05b all ten quiz keys pairwise distinct', pairDistinct)
  const ours = new Set(ids)
  const bank: string[] = []
  for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
    if (ours.has(l.id)) continue
    for (const blk of l.blocks) {
      if (blk.kind === 'quiz') bank.push(JSON.stringify(blk.items.map((it) => it.answer)))
    }
  }
  const collisions = quizKeys.filter((k) => bank.includes(JSON.stringify(k)))
  chk('Z05c the ten keys disjoint from the LIVE bank (registry minus this chapter)', collisions.length === 0,
    `${bank.length} banked keys, collisions: ${collisions.join(' ')}`)

  lessons.forEach((l, i) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    const lastIdx = l.blocks.length - 1
    chk(`Z05d.${i + 1} quiz is the LAST block (${numbers[i]})`, !!quiz && l.blocks[lastIdx].kind === 'quiz')
    const fiveOpt = quiz ? quiz.items.every((it) => it.options.length === 5 && it.explain.length >= 60) : false
    chk(`Z05e.${i + 1} quiz 5x5 with explains >= 60 chars (${numbers[i]})`, !!quiz && quiz.items.length === 5 && fiveOpt)
  })

  lessons.forEach((l, i) => {
    const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
    const sets = ex?.sets ?? []
    const count = sets.reduce((a, s) => a + s.questions.length, 0)
    const levels = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
    chk(`Z06.${i + 1} 6 exercises, 2 sets x 3, valid level tags (${numbers[i]})`,
      count === 6 && sets.length === 2 &&
      sets.every((s) => s.questions.length === 3) &&
      sets.every((s) => ['L1', 'L2', 'L3', 'L4', 'L5'].includes(s.level)),
      `${count} ${JSON.stringify(levels)}`)
    // the ch.9 contract allows two shapes: a >=3-step chain (array) or a
    // single staircase string carrying Sol./Now,/So,/Hence inline (seat 9.1's
    // steps-free form). Both must teach the full walk.
    const walkOk = (sol: string | string[]): boolean =>
      Array.isArray(sol)
        ? sol.length >= 3
        : sol.includes('Sol.') && sol.includes('Now,') && sol.includes('So,') && sol.includes('Hence,')
    const allSteps = sets.every((s) => s.questions.every((q) => walkOk(q.solution)))
    chk(`Z06s.${i + 1} every solution is a worked chain - >=3 steps or the inline staircase (${numbers[i]})`, allSteps)
  })

  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    const imgs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'image' }> => b.kind === 'image').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body >= 4, raster >= 1, solution >= 2`,
      body >= 4 && imgs >= 1 && sol >= 2, `body ${body}, raster ${imgs}, sol ${sol}`)
    for (const b of l.blocks) {
      if (b.kind === 'image') {
        chk(`Z07r.${i + 1} raster src under /figures/physical-chemistry/ (${numbers[i]})`,
          b.src.startsWith('/figures/physical-chemistry/') && b.alt.length >= 30 && b.caption.length >= 20, b.src)
      }
    }
  })
  const rasterFiles = [
    'fphys-9-1-fog.webp', 'fphys-9-2-charcoal.webp', 'fphys-9-3-milk.webp',
    'fphys-9-4-splash.webp', 'fphys-9-5-sponge.webp', 'fphys-9-6-soap.webp',
    'fphys-9-7-dew.webp', 'fphys-9-8-raindrops.webp', 'fphys-9-9-haber.webp',
    'fphys-9-10-crowd.webp',
  ]
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[]]> = [
    ['9.1', ['pchem-abnormal-register']],
    ['9.2', ['pchem-real-gases-again']],
    ['9.3', ['pchem-adsorption-crafts']],
    ['9.4', ['pchem-real-gases-again']],
    ['9.5', ['pchem-adsorption-crafts']],
    ['9.6', ['pchem-colloid-census']],
    ['9.7', ['pchem-abnormal-register']],
    ['9.8', ['pchem-intermolecular-forces-liquid-state']],
    ['9.9', ['pchem-isotherm-crafts']],
    ['9.10', ['pchem-kinetic-molecular-speeds']],
  ]
  preReqs.forEach(([num, expect], i) => {
    chk(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  const writtenIds = new Set(
    allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id))),
  )
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    chk(`Z08b prerequisite ${pid} exists as a written lesson`, writtenIds.has(pid))
  }

  const srcA = ['ncert-class-11-states-of-matter', 'openstax-chemistry-2e', 'libretexts-vdw-a8']
  const srcB = ['ncert-class-12-surface-chemistry', 'openstax-chemistry-2e', 'libretexts-vdw-a8']
  const srcFor = [srcA, srcB, srcB, srcA, srcB, srcB, srcA, srcA, srcB, srcA]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(srcFor[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'physical-chemistry')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b book status in-progress', book.status === 'in-progress')
  chk('Z10c book ch.1 complete with 6 lessons', book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6)
  chk('Z10d book ch.2 complete with 4 lessons', book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 4)
  chk('Z10e book ch.3 complete with 4 lessons', book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 4)
  chk('Z10f book ch.4 complete with 7 lessons', book.chapters[3].status === 'complete' && book.chapters[3].lessons.length === 7)
  chk('Z10g book ch.5 complete with 5 lessons', book.chapters[4].status === 'complete' && book.chapters[4].lessons.length === 5)
  chk('Z10h book ch.6 complete with 7 lessons', book.chapters[5].status === 'complete' && book.chapters[5].lessons.length === 7)
  chk('Z10i book ch.7 complete with 11 lessons', book.chapters[6].status === 'complete' && book.chapters[6].lessons.length === 11)
  chk('Z10j book ch.8 complete with 4 lessons', book.chapters[7].status === 'complete' && book.chapters[7].lessons.length === 4)
  chk('Z10k book ch.9 complete with our 10 lessons in order',
    book.chapters[8].status === 'complete' && book.chapters[8].lessons.length === 10 &&
    book.chapters[8].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10l chapters 10-12 still planned', book.chapters.slice(9).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the ten pchem-9 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const hits = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca'].filter((h) => chSrc.includes(h))
  chk('Z12b no blue/indigo strokes in ch-09.ts', hits.length === 0, hits.join(','))

  // Z13/Z16/Z17 run on the EVALUATED strings (the RUN 15 arbiter).
  const evStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') evStrings.push(s) }
  const walkB = (b: Record<string, unknown>): void => {
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.note); pushS(b.statement); pushS(b.result)
    if (Array.isArray(b.items)) for (const it of b.items as Record<string, unknown>[]) {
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
    if (Array.isArray((b as any).steps) && b.kind === 'derivation') for (const s of (b as any).steps as Array<Record<string, unknown>>) pushS(s.formula)
  }
  for (const l of lessons) for (const b of l.blocks) walkB(b as Record<string, unknown>)
  let caretBad = 0
  let texBad = 0
  const svgStrings = evStrings.filter((s) => s.startsWith('<svg'))
  const formulaStrings: string[] = []
  for (const l of lessons) for (const b of l.blocks) {
    if (b.kind === 'derivation') for (const s of b.steps) if (s.formula) formulaStrings.push(s.formula)
  }
  for (const s of evStrings) {
    if (formulaStrings.includes(s)) continue // derivation formulas are KaTeX source without $ delimiters (the fchem precedent)
    if (s.startsWith('<svg')) { if (s.includes('$') || s.includes('^')) caretBad++ }
    else {
      const bare = s.replace(/\$[^$]*\$/g, '')
      if (bare.includes('^')) caretBad++
      if (/(?<!\\)\\[a-zA-Z]/.test(bare.replace(/\\u[0-9a-fA-F]{4}/g, ''))) texBad++
    }
  }
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in evaluated ch.9 prose strings', texBad === 0, `${texBad}`)
  chk('Z16 no caret outside KaTeX spans in evaluated ch.9 strings (the superscript law)', caretBad === 0, `${caretBad}`)
  const svgDollarEval = svgStrings.filter((s) => s.includes('$'))
  chk('Z17 no $ inside any evaluated svg string in ch.9', svgDollarEval.length === 0, `${svgDollarEval.length}`)
  const figPrefix = (chSrc.match(/caption: 'Figure \d/g) ?? [])
  chk('Z18 no Figure-N caption prefixes in ch-09.ts (the P11b law)', figPrefix.length === 0, `${figPrefix.length}`)

  chk('Z14a pin_check_fphys9.py exists', existsSync(`${WIP}/pin_check_fphys9.py`))
  chk('Z14b assemble_fphys9.py exists', existsSync(`${HERE}/assemble_fphys9.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 3 distinct tones across the ten seats)',
    tones.size >= 3, [...tones].join(','))

  // born-ELI5 marker (amendments 17+18): every seat carries the
  // 'In five-year-old words:' gloss line inside its definition callouts,
  // and the Cengage staircase (Now,/So,/Hence) survives in the solutions.
  lessons.forEach((l, i) => {
    const defCallouts = l.blocks.filter((b) => b.kind === 'callout' && b.tone === 'definition')
    const glossed = defCallouts.filter((b) => b.text.includes('In five-year-old words:'))
    chk(`Z20.${i + 1} born-ELI5: >= 2 definition callouts, each carrying its five-year-old gloss (${numbers[i]})`,
      defCallouts.length >= 2 && glossed.length === defCallouts.length, `${glossed.length}/${defCallouts.length}`)
    let steps = 0
    let hence = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) {
        if (Array.isArray(q.solution)) {
          steps += q.solution.length
          hence += q.solution.some((t: string) => t.startsWith('Hence,')) ? 1 : 0
        } else {
          steps += 1
          hence += q.solution.includes('Hence,') ? 1 : 0
        }
      }
    }
    chk(`Z21.${i + 1} Cengage staircase: every exercise chain ends its walk with a Hence line (${numbers[i]})`,
      hence === 6, `${hence}/6 chains, ${steps} steps`)
  })

  // amendment-16 static sweep: no text below 9.5 units inside any ch.9 SVG
  const svgAll = svgStrings
  const tinyFonts = svgAll.filter((s) => /font-size="(\d+(\.\d+)?)"/.test(s) &&
    s.match(/font-size="(\d+(\.\d+)?)"/g)!.some((m) => parseFloat(m.match(/"([\d.]+)"/)![1]) < 9.5))
  chk('Z19 amendment-16 static: no SVG text below 9.5 units in ch-09.ts', tinyFonts.length === 0, `${tinyFonts.length} svgs flagged`)

  console.log(`\nTOTAL: ${PASS} pass, ${FAIL} fail`)
  if (FAIL > 0) { console.log('FAILED:', fails.join(' | ')); process.exit(1) }
  console.log('verify-book-fphys9 ALL GREEN')
}

await runPassThrough()
runCensus()
runPinEngine()
