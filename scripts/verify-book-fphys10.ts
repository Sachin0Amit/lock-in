import { chapter10, lessonFphys1001, lessonFphys1002, lessonFphys1003, lessonFphys1004, lessonFphys1005, lessonFphys1006 } from '../src/data/library/books/chemistry/physical-chemistry/ch-10'
import { physicalChemistry } from '../src/data/library/books/chemistry/physical-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fphys10.ts — the chapter verifier for PHYSICAL CHEMISTRY,
 * chapter 10 "Spectroscopy Foundations" — CLOSED COMPLETE 6 of 6
 * (fphys1001..1006; CHEMISTRY LANE RUN 28, 2027-01-02).
 *
 *   (PIN)      pin_check_fphys10.py re-run green (subprocess, exit 0 — 103 pins)
 *   (PASS-THROUGH)  shipped == parts (deep JSON compare; the parts carry the
 *              final lessonFphys1001..1006 names directly)
 *   (Z)        the CLOSED chapter census — shape, book integration, laws,
 *              the raster gate (6 z-ai generations on disk), the LIVE
 *              key-bank disjointness (registry minus this chapter), the
 *              born-ELI5 marker (amendments 17+18) and the Cengage
 *              solution staircase.
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fphys10.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fphys-ch10-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/book.ts`
const CH10SRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/ch-10.ts`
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
    const out = execFileSync('python3', [`${WIP}/pin_check_fphys10.py`], {
      encoding: 'utf-8', timeout: 120_000, stdio: ['ignore', 'pipe', 'pipe'],
    })
    const total = /TOTAL: (\d+) (?:pass|PASS), (\d+) (?:fail|FAIL)/.exec(out)
    ok = !!total && total[2] === '0'
    note = total ? `${total[1]} PASS / ${total[2]} FAIL` : 'summary line missing'
  } catch (e) {
    note = `pin engine failed: ${(e as Error).message.slice(0, 80)}`
  }
  chk('PIN pin_check_fphys10.py', ok, note)
}

async function runPassThrough(): Promise<void> {
  const lessons = [lessonFphys1001, lessonFphys1002, lessonFphys1003, lessonFphys1004, lessonFphys1005, lessonFphys1006]
  const partExports = ['lessonFphys1001', 'lessonFphys1002', 'lessonFphys1003', 'lessonFphys1004', 'lessonFphys1005', 'lessonFphys1006']
  for (let i = 0; i < 6; i++) {
    const mod = await import(`${WIP}/part-fphys10${String(i + 1).padStart(2, '0')}.ts`)
    const part = (mod as Record<string, unknown>)[partExports[i]] as object
    chk(`PT${i + 1} lessonFphys10${String(i + 1).padStart(2, '0')} shipped == part (same-name export)`,
      !!part && JSON.stringify(lessons[i]) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFphys1001, lessonFphys1002, lessonFphys1003, lessonFphys1004, lessonFphys1005, lessonFphys1006]
  const ids = ['pchem-em-register-read', 'pchem-beer-lambert-computed', 'pchem-rotational-vibrational-tasters', 'pchem-electronic-preview', 'pchem-inorganic-characterisation-census', 'pchem-light-waves-color']
  const numbers = ['10.1', '10.2', '10.3', '10.4', '10.5', '10.6']
  const titles = ['The EM Register Read', 'Beer-Lambert Computed', 'Rotational and Vibrational Tasters', 'The Electronic Preview', 'The Characterisation Census', 'Light and Color: The Wave Ledger']
  const keys = [[0, 2, 1, 4, 4], [0, 2, 2, 4, 1], [0, 2, 4, 2, 3], [0, 3, 0, 1, 4], [0, 3, 1, 0, 2], [0, 3, 4, 0, 1]]

  chk('Z01 chapter 10 shape: number/slug/title/status',
    chapter10.number === 10 && chapter10.slug === 'spectroscopy-foundations' &&
    chapter10.title === 'Spectroscopy Foundations' && chapter10.status === 'complete')
  chk('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter10.lessons.length === 6 && !chapter10.plannedLessons)

  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CH10SRC, 'utf-8')
  chk('Z02b the folded ch.10 pool titles absent from book.ts (no-leak law)',
    !bookSrc.includes('Beer-Lambert Computed') && !bookSrc.includes('Rotational and Vibrational Tasters') &&
    !bookSrc.includes('The Electronic Preview') && !bookSrc.includes('The Characterisation Census') &&
    !bookSrc.includes('Light and Color: The Wave Ledger'))
  chk('Z02c no "status: \'planned\'" chapter 10 stub left in book.ts', !/number: 10,\n    slug: 'spectroscopy-foundations'[\s\S]*?status: 'planned'/.test(bookSrc))
  chk('Z02d book.ts imports the shipped chapter10', bookSrc.includes("import { chapter10 } from './ch-10'"))

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pchem- prefix', ids.every((id) => id.startsWith('pchem-')))

  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 36000', words.reduce((a, b) => a + b, 0) >= 36000, `${words.reduce((a, b) => a + b, 0)}`)

  const quizKeys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a six quiz keys pinned',
    JSON.stringify(quizKeys) === JSON.stringify(keys),
    JSON.stringify(quizKeys))
  let pairDistinct = true
  for (let i = 0; i < quizKeys.length; i++) for (let j = i + 1; j < quizKeys.length; j++) {
    if (JSON.stringify(quizKeys[i]) === JSON.stringify(quizKeys[j])) pairDistinct = false
  }
  chk('Z05b all six quiz keys pairwise distinct', pairDistinct)
  const ours = new Set(ids)
  const bank: string[] = []
  for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
    if (ours.has(l.id)) continue
    for (const blk of l.blocks) {
      if (blk.kind === 'quiz') bank.push(JSON.stringify(blk.items.map((it) => it.answer)))
    }
  }
  const collisions = quizKeys.filter((k) => bank.includes(JSON.stringify(k)))
  chk('Z05c the six keys disjoint from the LIVE bank (registry minus this chapter)', collisions.length === 0,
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
    'fphys-10-1-prism.webp', 'fphys-10-2-tubes.webp', 'fphys-10-3-spring.webp',
    'fphys-10-4-glow.webp', 'fphys-10-5-lab.webp', 'fphys-10-6-copper.webp',
  ]
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[]]> = [
    ['10.1', ['fchem-bohr-spectrum']],
    ['10.2', ['pchem-em-register-read']],
    ['10.3', ['pchem-em-register-read']],
    ['10.4', ['pchem-rotational-vibrational-tasters']],
    ['10.5', ['pchem-electronic-preview']],
    ['10.6', ['pchem-electronic-preview']],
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

  const srcFor = [
    ['ncert-class-11-structure-of-atom', 'openstax-chemistry-2e', 'pavia-intro-spectroscopy'],
    ['libretexts-spectroscopy-modules', 'openstax-chemistry-2e', 'pavia-intro-spectroscopy'],
    ['libretexts-spectroscopy-modules', 'pavia-intro-spectroscopy', 'openstax-chemistry-2e'],
    ['pavia-intro-spectroscopy', 'openstax-chemistry-2e', 'libretexts-spectroscopy-modules'],
    ['csir-net-chemical-sciences', 'pavia-intro-spectroscopy', 'libretexts-spectroscopy-modules'],
    ['ncert-class-11-structure-of-atom', 'openstax-chemistry-2e', 'libretexts-spectroscopy-modules'],
  ]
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
  chk('Z10k book ch.9 complete with 10 lessons', book.chapters[8].status === 'complete' && book.chapters[8].lessons.length === 10)
  chk('Z10l book ch.10 complete with our 6 lessons in order',
    book.chapters[9].status === 'complete' && book.chapters[9].lessons.length === 6 &&
    book.chapters[9].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10m chapters 11-12 still planned', book.chapters.slice(10).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the six pchem-10 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const hits = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca'].filter((h) => chSrc.includes(h))
  chk('Z12b no blue/indigo strokes in ch-10.ts', hits.length === 0, hits.join(','))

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
    if (formulaStrings.includes(s)) continue
    if (s.startsWith('<svg')) { if (s.includes('$') || s.includes('^')) caretBad++ }
    else {
      const bare = s.replace(/\$[^$]*\$/g, '')
      if (bare.includes('^')) caretBad++
      if (/(?<!\\)\\[a-zA-Z]/.test(bare.replace(/\\u[0-9a-fA-F]{4}/g, ''))) texBad++
    }
  }
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in evaluated ch.10 prose strings', texBad === 0, `${texBad}`)
  chk('Z16 no caret outside KaTeX spans in evaluated ch.10 strings (the superscript law)', caretBad === 0, `${caretBad}`)
  const svgDollarEval = svgStrings.filter((s) => s.includes('$'))
  chk('Z17 no $ inside any evaluated svg string in ch.10', svgDollarEval.length === 0, `${svgDollarEval.length}`)
  const figPrefix = (chSrc.match(/caption: 'Figure \d/g) ?? [])
  chk('Z18 no Figure-N caption prefixes in ch-10.ts (the P11b law)', figPrefix.length === 0, `${figPrefix.length}`)

  chk('Z14a pin_check_fphys10.py exists', existsSync(`${WIP}/pin_check_fphys10.py`))
  chk('Z14b assemble_fphys10.py exists', existsSync(`${HERE}/assemble_fphys10.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 3 distinct tones across the six seats)',
    tones.size >= 3, [...tones].join(','))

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

  const svgAll = svgStrings
  const tinyFonts = svgAll.filter((s) => /font-size="(\d+(\.\d+)?)"/.test(s) &&
    s.match(/font-size="(\d+(\.\d+)?)"/g)!.some((m) => parseFloat(m.match(/"([\d.]+)"/)![1]) < 9.5))
  chk('Z19 amendment-16 static: no SVG text below 9.5 units in ch-10.ts', tinyFonts.length === 0, `${tinyFonts.length} svgs flagged`)

  console.log(`\nTOTAL: ${PASS} pass, ${FAIL} fail`)
  if (FAIL > 0) { console.log('FAILED:', fails.join(' | ')); process.exit(1) }
  console.log('verify-book-fphys10 ALL GREEN')
}

await runPassThrough()
runCensus()
runPinEngine()
