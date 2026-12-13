import { chapter3, lessonAnat301, lessonAnat302, lessonAnat303, lessonAnat304, lessonAnat305 } from '../src/data/library/books/medical-sciences/anatomy/ch-03'
import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-anat-ch03.ts — the chapter verifier for ANATOMY (the medical-
 * sciences shelf), chapter 3 "The Thorax" — CLOSED COMPLETE 5 of 5
 * (anat301..anat305; closed by the EXAM-GAP LANE run 17, the 555249 fire,
 * 2026-12-13 — the ALL-SUBJECTS rotation slot 3, the anatomy book's third
 * exam-gap chapter; the DBMS slot-8 skip carried the fire here).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-anat-ch03.ts
 */

type SectionResult = { id: string; pass: number; fail: number }

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/anatomy-ch03-wip`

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
    ['E1 v-anat301 (>= 60 checks)', 'v-anat301.ts', 60],
    ['E2 v-anat302 (>= 60 checks)', 'v-anat302.ts', 60],
    ['E3 v-anat303 (>= 60 checks)', 'v-anat303.ts', 60],
    ['E4 v-anat304 (>= 60 checks)', 'v-anat304.ts', 60],
    ['E5 v-anat305 (>= 60 checks)', 'v-anat305.ts', 60],
  ] as const) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], {
        encoding: 'utf-8',
        timeout: 120_000,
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
    ['PT1 lessonAnat301 shipped == part-anat301', lessonAnat301, (await import(`${WIP}/part-anat301.ts`)).lessonAnat301],
    ['PT2 lessonAnat302 shipped == part-anat302', lessonAnat302, (await import(`${WIP}/part-anat302.ts`)).lessonAnat302],
    ['PT3 lessonAnat303 shipped == part-anat303', lessonAnat303, (await import(`${WIP}/part-anat303.ts`)).lessonAnat303],
    ['PT4 lessonAnat304 shipped == part-anat304', lessonAnat304, (await import(`${WIP}/part-anat304.ts`)).lessonAnat304],
    ['PT5 lessonAnat305 shipped == part-anat305', lessonAnat305, (await import(`${WIP}/part-anat305.ts`)).lessonAnat305],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonAnat301, lessonAnat302, lessonAnat303, lessonAnat304, lessonAnat305]

  // Z01 the chapter shape
  chk('Z01 chapter 3 shape: number/slug/title/status',
    chapter3.number === 3 && chapter3.slug === 'thorax' &&
    chapter3.title === 'The Thorax' && chapter3.status === 'complete')
  chk('Z02 chapter lessons = 5, plannedLessons gone (complete chapters carry none)',
    chapter3.lessons.length === 5 && !chapter3.plannedLessons)

  // Z02b the planned-lesson lines are GONE from book.ts (folded into ch-03)
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/medical-sciences/anatomy/book.ts`, 'utf-8')
  for (const line of ["'The Wall and the Intercostal Plane'", "'The Pleural Recess and Its Consequences'", "'The Mediastinal Map Held'", "'The Surface Anatomy with the Auscultation Points'", "'Veterinary Anatomy (Gross Anatomy, Histology And Embryology, Splanchnology)'"]) {
    chk(`Z02b planned line ${line.slice(0, 36)}... removed from book.ts`, !bookSrc.includes(line))
  }
  // Z02c the remaining chapters' plannedLessons are INTACT (5 chapters, 4-8)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 5 remaining planned chapters in book.ts (4-8)', plannedCount === 5)

  // Z03 lesson identities
  const ids = ['anat-the-wall-and-the-intercostal-plane', 'anat-the-pleural-recess-and-its-consequences', 'anat-the-mediastinal-map-held', 'anat-the-surface-anatomy-with-the-auscultation-points', 'anat-veterinary-anatomy-four-divisions']
  const numbers = ['3.1', '3.2', '3.3', '3.4', '3.5']
  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]}`, l.id === ids[i] && l.number === numbers[i])
  })
  chk('Z03b the veterinary lesson title string verbatim (the coverage obligation)',
    lessons[4].title === 'Veterinary Anatomy (Gross Anatomy, Histology And Embryology, Splanchnology)')

  // Z04 word floors
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 30000', words.reduce((a, b) => a + b, 0) >= 30000, `${words.reduce((a, b) => a + b, 0)}`)

  // Z05 quiz keys pinned (this chapter) + whole-book distinctness
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a five quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[0, 0, 1, 4, 2], [0, 1, 2, 1, 4], [0, 2, 4, 0, 3], [0, 4, 0, 2, 1], [1, 0, 0, 3, 4]]), JSON.stringify(keys))
  const ch1Keys = [[2, 0, 4, 1, 3], [0, 3, 2, 4, 1], [4, 1, 3, 0, 2], [1, 4, 0, 2, 3]]
  const ch2Keys = [[4, 3, 1, 2, 0], [1, 4, 2, 0, 4], [0, 4, 1, 2, 4], [4, 1, 0, 3, 1]]
  const allKeys = [...keys, ...ch1Keys, ...ch2Keys].map((k) => JSON.stringify(k))
  chk('Z05b the five anat-3 keys pairwise distinct + distinct from ch.1 and ch.2', new Set(allKeys).size === 13)
  lessons.forEach((l, i) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    chk(`Z05c quiz ${numbers[i]} has exactly 5 items with 5 options + explain`,
      !!quiz && quiz.items.length === 5 && quiz.items.every((it) => it.options.length === 5 && !!it.explain))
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
    const allAns = sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
    chk(`Z06a.${i + 1} every question carries an answer (${numbers[i]})`, allAns)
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
    const caps = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').every((b) => b.caption.startsWith('Figure '))
    chk(`Z07c.${i + 1} every body-figure caption starts "Figure " (${numbers[i]})`, caps)
    const aria = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').every((b) => b.svg.includes('aria-label="'))
    chk(`Z07a.${i + 1} every body figure carries aria-label (${numbers[i]})`, aria)
  })

  // Z08 prerequisites chain (all resolve to WRITTEN lessons of this book)
  const wanted = [
    [['anat-the-three-planes-with-the-imaging-correlate'], '3.1'],
    [['anat-the-wall-and-the-intercostal-plane'], '3.2'],
    [['anat-the-pleural-recess-and-its-consequences'], '3.3'],
    [['anat-the-mediastinal-map-held'], '3.4'],
    [['anat-the-surface-anatomy-with-the-auscultation-points'], '3.5'],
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
  chk('Z09c book ch.3 complete with our 5 lessons',
    anat.chapters[2].status === 'complete' && anat.chapters[2].lessons.length === 5 &&
    anat.chapters[2].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09d chapters 4-8 still planned', anat.chapters.slice(3).every((c) => c.status === 'planned'))
  chk('Z09e ch.1 + ch.2 still complete (4 + 4 lessons)',
    anat.chapters[0].status === 'complete' && anat.chapters[0].lessons.length === 4 &&
    anat.chapters[1].status === 'complete' && anat.chapters[1].lessons.length === 4)

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the five anat-3 ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/medical-sciences/anatomy/ch-03.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-03.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo strokes in ch-03.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/.test(chSrc))

  // Z12 KaTeX escape law: no lone backslash-letter outside \\ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z12 KaTeX escape law: no lone backslash-letter TeX in ch-03.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z12b the superscript notation law: no visible carets in plain text
  const caretHits = chSrc.match(/[^$]\^/g) ?? []
  chk('Z12b no visible carets outside $...$ KaTeX in ch-03.ts', caretHits.length === 0, `${caretHits.length}`)

  // Z13 the pin register file exists + the assembler script is repo'd
  chk('Z13a pin_check_anat301.py exists', existsSync(`${WIP}/pin_check_anat301.py`))
  chk('Z13b assemble_anat3.py exists', existsSync(`${HERE}/assemble_anat3.py`))

  // Z14 the chapter carries the callout tones census (union across lessons)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z14 callout tones census (definition + exam + warn + insight in the union)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

  // Z15 craft floors per lesson (terms + derivation + formula + example + table)
  lessons.forEach((l, i) => {
    const terms = l.blocks.filter((b) => b.kind === 'terms').length
    const derivs = l.blocks.filter((b) => b.kind === 'derivation').length
    const examples = l.blocks.filter((b) => b.kind === 'example').length
    const formulas = l.blocks.filter((b) => b.kind === 'formula').length
    const tables = l.blocks.filter((b) => b.kind === 'table').length
    chk(`Z15.${i + 1} craft floors (${numbers[i]}): terms ${terms} >= 1, derivations ${derivs} >= 1, formulas ${formulas} >= 1, examples ${examples} >= 1, tables ${tables} >= 1`,
      terms >= 1 && derivs >= 1 && formulas >= 1 && examples >= 1 && tables >= 1)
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
