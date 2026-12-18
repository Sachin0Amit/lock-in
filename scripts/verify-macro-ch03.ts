import { chapter3, lessonMacro301, lessonMacro302, lessonMacro303, lessonMacro304, lessonMacro305 } from '../src/data/library/books/economics-commerce/macroeconomics/ch-03'
import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-macro-ch03.ts — the chapter verifier for MACROECONOMICS
 * (the economics-commerce shelf), chapter 3 "The Keynesian Cross" —
 * CLOSED COMPLETE 5 of 5 (macro301..macro305; closed by the EXAM-GAP
 * LANE RUN 34, 2026-12-19 — the ALL-SUBJECTS rotation slot 4:
 * economics-commerce, the macro book's third exam-gap chapter; all
 * five lessons authored ORCHESTRATOR-SOLO per the amendment-5 ladder).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-macro-ch03.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/macro-ch03-wip`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) PASS++
  else {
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
    ['E1 v-macro301 (>= 55 checks)', 'v-macro301.ts', 55],
    ['E2 v-macro302 (>= 60 checks)', 'v-macro302.ts', 60],
    ['E3 v-macro303 (>= 55 checks)', 'v-macro303.ts', 55],
    ['E4 v-macro304 (>= 50 checks)', 'v-macro304.ts', 50],
    ['E5 v-macro305 (>= 50 checks)', 'v-macro305.ts', 50],
  ] as const) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], { encoding: 'utf-8', timeout: 120_000 })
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
    ['PT1 lessonMacro301 shipped == part-macro301', lessonMacro301, (await import(`${WIP}/part-macro301.ts`)).lessonMacro301],
    ['PT2 lessonMacro302 shipped == part-macro302', lessonMacro302, (await import(`${WIP}/part-macro302.ts`)).lessonMacro302],
    ['PT3 lessonMacro303 shipped == part-macro303', lessonMacro303, (await import(`${WIP}/part-macro303.ts`)).lessonMacro303],
    ['PT4 lessonMacro304 shipped == part-macro304', lessonMacro304, (await import(`${WIP}/part-macro304.ts`)).lessonMacro304],
    ['PT5 lessonMacro305 shipped == part-macro305', lessonMacro305, (await import(`${WIP}/part-macro305.ts`)).lessonMacro305],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonMacro301, lessonMacro302, lessonMacro303, lessonMacro304, lessonMacro305]
  const numbers = ['3.1', '3.2', '3.3', '3.4', '3.5']

  // Z01 the chapter shape
  chk('Z01 chapter 3 shape: number/slug/title/status',
    chapter3.number === 3 && chapter3.slug === 'keynesian-cross' &&
    chapter3.title === 'The Keynesian Cross' && chapter3.status === 'complete')
  chk('Z02 chapter lessons = 5, plannedLessons gone (complete chapters carry none)',
    chapter3.lessons.length === 5 && !chapter3.plannedLessons)

  // Z02b the planned-lesson lines are GONE from book.ts (folded into ch-03)
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/economics-commerce/macroeconomics/book.ts`, 'utf-8')
  for (const line of ['The MPC Ledger', 'The Multiplier Geometry', 'The Thrift Paradox', 'S and I Balance', 'The Determination of Income and Employment']) {
    chk(`Z02b planned line ${line.slice(0, 36)} removed from book.ts`, !bookSrc.includes(`'${line}'`))
  }
  // Z02c the remaining chapters' plannedLessons are INTACT (7 chapters, 4-10)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 7 remaining planned chapters in book.ts (4-10)', plannedCount === 7)

  // Z03 lesson identities
  const ids = ['macro-kc-mpc-ledger', 'macro-kc-multiplier-geometry', 'macro-kc-thrift-paradox', 'macro-kc-s-i-balance', 'macro-kc-income-employment']
  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]}`, l.id === ids[i] && l.number === numbers[i])
  })

  // Z04 word floors
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 30000', words.reduce((a, b) => a + b, 0) >= 30000, `${words.reduce((a, b) => a + b, 0)}`)

  // Z05 quiz keys pinned (this chapter) + whole-book distinctness
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a five quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[0, 0, 0, 1, 4], [3, 3, 3, 4, 2], [4, 4, 4, 0, 1], [1, 2, 1, 2, 4], [2, 3, 2, 0, 2]]), JSON.stringify(keys))
  // the WHOLE-book distinctness: ch.1 + ch.2 keys read from the shipped files
  const ch1 = (async () => (await import('../src/data/library/books/economics-commerce/macroeconomics/ch-01')).chapter1.lessons) as unknown as Array<{ blocks: Array<{ kind: string; items?: Array<{ answer: number }> }> }>
  void ch1
  const chapter1Lessons = (allBooks.filter((b) => b.id === 'macroeconomics')[0].chapters[0].lessons) as Array<{ blocks: Array<{ kind: string; items?: Array<{ answer: number }> }> }>
  const chapter2Lessons = (allBooks.filter((b) => b.id === 'macroeconomics')[0].chapters[1].lessons) as Array<{ blocks: Array<{ kind: string; items?: Array<{ answer: number }> }> }>
  const extractKeys = (ls: Array<{ blocks: Array<{ kind: string; items?: Array<{ answer: number }> }> }>): number[][] =>
    ls.map((l) => {
      const q = l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined
      return q ? q.items.map((it) => it.answer) : []
    })
  const ch1Keys = extractKeys(chapter1Lessons)
  const ch2Keys = extractKeys(chapter2Lessons)
  const allKeys = [...keys, ...ch1Keys, ...ch2Keys].map((k) => JSON.stringify(k))
  chk('Z05b the five macro-3 keys pairwise distinct + distinct from ch.1 + ch.2', new Set(allKeys).size === 14, `distinct ${new Set(allKeys).size} of 14`)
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
    [['macro-mon-ncert-money-banking'], '3.1'],
    [['macro-kc-mpc-ledger'], '3.2'],
    [['macro-kc-multiplier-geometry'], '3.3'],
    [['macro-kc-thrift-paradox'], '3.4'],
    [['macro-kc-s-i-balance'], '3.5'],
  ] as const
  wanted.forEach(([pre, num], i) => {
    chk(`Z08.${i + 1} prerequisites chain ${num}`, JSON.stringify(lessons[i].prerequisites ?? []) === JSON.stringify([...pre]))
  })
  const macroIds = new Set(
    allBooks.filter((b) => b.id === 'macroeconomics')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const pid of lessons.flatMap((l) => l.prerequisites ?? [])) {
    chk(`Z08x prerequisite ${pid} exists as a WRITTEN lesson`, macroIds.has(pid))
  }

  // Z09 book.ts integration
  const macro = allBooks.filter((b) => b.id === 'macroeconomics')[0]
  chk('Z09a book present with 10 chapters', macro.chapters.length === 10)
  chk('Z09b book status in-progress', macro.status === 'in-progress')
  chk('Z09c book ch.3 complete with our 5 lessons',
    macro.chapters[2].status === 'complete' && macro.chapters[2].lessons.length === 5 &&
    macro.chapters[2].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09d chapters 4-10 still planned', macro.chapters.slice(3).every((c) => c.status === 'planned'))
  chk('Z09e ch.1 still complete with its 4 lessons',
    macro.chapters[0].status === 'complete' && macro.chapters[0].lessons.length === 4)
  chk('Z09f ch.2 still complete with its 5 lessons',
    macro.chapters[1].status === 'complete' && macro.chapters[1].lessons.length === 5)

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the five macro-3 ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/economics-commerce/macroeconomics/ch-03.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-03.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo strokes in ch-03.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/.test(chSrc))

  // Z12 KaTeX escape law: no lone backslash-letter outside \\ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z12 KaTeX escape law: no lone backslash-letter TeX in ch-03.ts', lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z12b the superscript notation law: no visible carets in plain text.
  let stripped = chSrc
    .replace(/formula:\s*`[^`]*`/g, ' ')
    .replace(/latex:\s*`[^`]*`/g, ' ')
    .replace(/formula:\s*'[^']*'/g, ' ')
    .replace(/latex:\s*'[^']*'/g, ' ')
    .replace(/\$[^$\n]*\$/g, ' ')
  const caretHits = (stripped.match(/\^/g) ?? []).length
  chk('Z12b no visible carets outside $...$ KaTeX / latex / formula fields in ch-03.ts', caretHits === 0, `${caretHits}`)

  // Z13 the pin register file exists + the assembler script is repo'd
  chk('Z13a pin_check_macro301.py exists', existsSync(`${WIP}/pin_check_macro301.py`))
  chk('Z13b assemble_macro3.py exists', existsSync(`${HERE}/assemble_macro3.py`))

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