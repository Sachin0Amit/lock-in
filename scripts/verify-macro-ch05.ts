import { chapter5, lessonMacro5A, lessonMacro5B, lessonMacro5C, lessonMacro5D } from '../src/data/library/books/economics-commerce/macroeconomics/ch-05'
import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-macro-ch05.ts — the chapter verifier for MACROECONOMICS
 * (the economics-commerce shelf), chapter 5 "Aggregate Demand and Supply" —
 * CLOSED COMPLETE 4 of 4 (macro-ad-assembled, macro-as-register,
 * macro-phillips-arithmetic, macro-sacrifice-ratio; closed by the
 * EXAM-GAP LANE RUN 59, 2026-12-30 — the ALL-SUBJECTS rotation slot 4:
 * economics-commerce; all four seats staged whole across the two-wave
 * swarm under the empty-death ladder).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-macro-ch05.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/macro-ch05-wip`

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
/* (ENGINES) the four wip engines, re-run as subprocesses              */
/* ------------------------------------------------------------------ */
async function runEngines(): Promise<void> {
  for (const [id, file, expect] of [
    ['E1 v-macro5A (>= 55 checks)', 'v-macro5A.ts', 55],
    ['E2 v-macro5B (>= 55 checks)', 'v-macro5B.ts', 55],
    ['E3 v-macro5C (>= 55 checks)', 'v-macro5C.ts', 55],
    ['E4 v-macro5D (>= 55 checks)', 'v-macro5D.ts', 55],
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
    ['PT1 lessonMacro5A shipped == part-macro5A', lessonMacro5A, (await import(`${WIP}/part-macro5A.ts`)).lessonMacro5A],
    ['PT2 lessonMacro5B shipped == part-macro5B', lessonMacro5B, (await import(`${WIP}/part-macro5B.ts`)).lessonMacro5B],
    ['PT3 lessonMacro5C shipped == part-macro5C', lessonMacro5C, (await import(`${WIP}/part-macro5C.ts`)).lessonMacro5C],
    ['PT4 lessonMacro5D shipped == part-macro5D', lessonMacro5D, (await import(`${WIP}/part-macro5D.ts`)).lessonMacro5D],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonMacro5A, lessonMacro5B, lessonMacro5C, lessonMacro5D]
  const numbers = ['5.1', '5.2', '5.3', '5.4']

  // Z01 the chapter shape
  chk('Z01 chapter 5 shape: number/slug/title/status',
    chapter5.number === 5 && chapter5.slug === 'aggregate-demand-and-supply' &&
    chapter5.title === 'Aggregate Demand and Supply' && chapter5.status === 'complete')
  chk('Z02 chapter lessons = 4, plannedLessons gone (complete chapters carry none)',
    chapter5.lessons.length === 4 && !chapter5.plannedLessons)

  // Z02b the planned-lesson lines are GONE from book.ts (folded into ch-05)
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/economics-commerce/macroeconomics/book.ts`, 'utf-8')
  for (const line of ['AD Assembled', 'The AS Register', 'The Phillips Arithmetic', 'The Sacrifice Ratio']) {
    chk(`Z02b planned line ${line.slice(0, 36)} removed from book.ts`, !bookSrc.includes(`'${line}'`))
  }
  // Z02c the remaining chapters' plannedLessons are INTACT (5 chapters, 6-10)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 5 remaining planned chapters in book.ts (6-10)', plannedCount === 5)

  // Z03 lesson identities
  const ids = ['macro-ad-assembled', 'macro-as-register', 'macro-phillips-arithmetic', 'macro-sacrifice-ratio']
  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]}`, l.id === ids[i] && l.number === numbers[i])
  })

  // Z04 word floors
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 24000', words.reduce((a, b) => a + b, 0) >= 24000, `${words.reduce((a, b) => a + b, 0)}`)

  // Z05 quiz keys pinned (this chapter) + whole-book distinctness
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a four quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[2, 4, 1, 3, 0], [3, 1, 4, 2, 0], [4, 2, 0, 3, 1], [1, 0, 3, 4, 2]]), JSON.stringify(keys))
  // the WHOLE-book distinctness: ch.1-4 keys read from the shipped library
  const macro = allBooks.filter((b) => b.id === 'macroeconomics')[0]
  const extractKeys = (ls: Array<{ blocks: Array<{ kind: string; items?: Array<{ answer: number }> }> }>): number[][] =>
    ls.map((l) => {
      const q = l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined
      return q ? q.items.map((it) => it.answer) : []
    })
  const priorKeys = [0, 1, 2, 3].flatMap((ci) => extractKeys(macro.chapters[ci].lessons as Array<{ blocks: Array<{ kind: string; items?: Array<{ answer: number }> }> }>))
  const allKeys = [...keys, ...priorKeys].map((k) => JSON.stringify(k))
  chk('Z05b the four macro-5 keys pairwise distinct + distinct from ch.1-4 (22 total)', new Set(allKeys).size === 22, `distinct ${new Set(allKeys).size} of 22`)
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
    const allHence = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && /Hence/i.test(q.solution[q.solution.length - 1] as string)))
    chk(`Z06h.${i + 1} every steps-array ends with Hence (${numbers[i]})`, allHence)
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
    [['macro-isl-is-derived', 'macro-isl-lm-derived'], '5.1'],
    [['macro-ad-assembled'], '5.2'],
    [['macro-as-register'], '5.3'],
    [['macro-phillips-arithmetic'], '5.4'],
  ] as const
  wanted.forEach(([pre, num], i) => {
    chk(`Z08.${i + 1} prerequisites chain ${num}`, JSON.stringify(lessons[i].prerequisites ?? []) === JSON.stringify([...pre]))
  })
  const macroIds = new Set(
    macro.chapters.flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const pid of lessons.flatMap((l) => l.prerequisites ?? [])) {
    chk(`Z08x prerequisite ${pid} exists as a WRITTEN lesson`, macroIds.has(pid))
  }

  // Z09 book.ts integration
  chk('Z09a book present with 10 chapters', macro.chapters.length === 10)
  chk('Z09b book status in-progress', macro.status === 'in-progress')
  chk('Z09c book ch.5 complete with our 4 lessons',
    macro.chapters[4].status === 'complete' && macro.chapters[4].lessons.length === 4 &&
    macro.chapters[4].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09d chapters 6-10 still planned', macro.chapters.slice(5).every((c) => c.status === 'planned'))
  chk('Z09e ch.1 still complete with its 4 lessons',
    macro.chapters[0].status === 'complete' && macro.chapters[0].lessons.length === 4)
  chk('Z09f ch.2 still complete with its 5 lessons',
    macro.chapters[1].status === 'complete' && macro.chapters[1].lessons.length === 5)
  chk('Z09g ch.3 still complete with its 5 lessons',
    macro.chapters[2].status === 'complete' && macro.chapters[2].lessons.length === 5)
  chk('Z09h ch.4 still complete with its 4 lessons',
    macro.chapters[3].status === 'complete' && macro.chapters[3].lessons.length === 4)

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the four macro-5 ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/economics-commerce/macroeconomics/ch-05.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-05.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo strokes in ch-05.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/.test(chSrc))

  // Z12 KaTeX escape law: no lone backslash-letter outside \\ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z12 KaTeX escape law: no lone backslash-letter TeX in ch-05.ts', lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z12b the superscript notation law: no visible carets in plain text.
  let stripped = chSrc
    .replace(/formula:\s*`[^`]*`/g, ' ')
    .replace(/latex:\s*`[^`]*`/g, ' ')
    .replace(/formula:\s*'[^']*'/g, ' ')
    .replace(/latex:\s*'[^']*'/g, ' ')
    .replace(/\$[^$\n]*\$/g, ' ')
  const caretHits = (stripped.match(/\^/g) ?? []).length
  chk('Z12b no visible carets outside $...$ KaTeX / latex / formula fields in ch-05.ts', caretHits === 0, `${caretHits}`)

  // Z12c SVG text hygiene over the EVALUATED lesson svgs: no $ or caret inside <text>
  let svgTextBad = 0
  const evalSvgs: string[] = []
  for (const l of lessons) {
    for (const b of l.blocks) {
      if (b.kind === 'figure') evalSvgs.push(b.svg)
      if (b.kind === 'example') for (const f of b.figures ?? []) evalSvgs.push(f.svg)
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) evalSvgs.push(f.svg)
    }
  }
  for (const svg of evalSvgs) svgTextBad += (svg.match(/<text[^>]*>[^<]*[\$\^]/g) ?? []).length
  chk(`Z12c evaluated svg <text> elements carry plain text only (no $, no caret; ${evalSvgs.length} svgs)`, svgTextBad === 0, `${svgTextBad}`)

  // Z13 the pin register file exists + the assembler script is repo'd
  chk('Z13a pin_check_macro5.py exists', existsSync(`${WIP}/pin_check_macro5.py`))
  chk('Z13b assemble_macro5.py exists', existsSync(`${HERE}/assemble_macro5.py`))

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

  // Z16 the world-W identity spine across all four lessons (re-solve from scratch)
  const AD = (P: number, M = 1000): number => 1800 + M / P
  chk('Z16a AD(1) = 2800 (the ch.4 cross carried)', AD(1) === 2800)
  chk('Z16b the AD table P=0.625/0.8/1/1.25/2 -> Y=3400/3050/2800/2600/2300',
    [AD(0.625), AD(0.8), AD(1), AD(1.25), AD(2)].join() === '3400,3050,2800,2600,2300')
  chk('Z16c the r chain r = 18 - 10/P at the five rows',
    [18 - 10 / 0.625, 18 - 10 / 0.8, 18 - 10 / 1, 18 - 10 / 1.25, 18 - 10 / 2].join() === '2,5.5,8,10,13')
  chk('Z16d the Keynes ladder: dI = 412.5 - 350 = 62.5 and 4 x 62.5 = 250',
    550 - 25 * 5.5 === 412.5 && 412.5 - 350 === 62.5 && 4 * 62.5 === 250)
  chk('Z16e fiscal AD Y = 2000 + 1000/P (+200 at every P)',
    2000 + 1000 / 1 === 3000 && 3000 - 2800 === 200 && 2000 + 1000 / 0.8 - (1800 + 1000 / 0.8) === 200)
  chk('Z16f monetary AD Y = 1800 + 1250/P (+250 at P=1)', 1800 + 1250 === 3050 && 3050 - 2800 === 250)
  chk('Z16g SRAS table Y=2000/2400/2800/3200/3600 -> P=0.5/0.75/1/1.25/1.5',
    [1 + (2000 - 2800) / 1600, 1 + (2400 - 2800) / 1600, 1 + (2800 - 2800) / 1600, 1 + (3200 - 2800) / 1600, 1 + (3600 - 2800) / 1600].join() === '0.5,0.75,1,1.25,1.5')
  chk('Z16h the classical crossing (3050, 0.8) and the gap 250',
    1000 / (3050 - 1800) === 0.8 && 3050 - 2800 === 250)
  chk('Z16i neutrality: M +25% -> P_FE 0.8 -> 1.0', 1250 / (3050 - 1800) === 1 && 1 / 0.8 === 1.25)
  chk('Z16j SRPC0 pi = 16 - 2u at u=2/3/4/5/6/7 -> 12/10/8/6/4/2',
    [16 - 2 * 2, 16 - 2 * 3, 16 - 2 * 4, 16 - 2 * 5, 16 - 2 * 6, 16 - 2 * 7].join() === '12,10,8,6,4,2')
  chk('Z16k the sacrifice world: cost 2 point-years, SR 0.5, overshoot 0',
    (8 - 4) / 2 === 2 && 2 / 4 === 0.5 && 8 - 2 * (9 - 5) === 0)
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
  console.log(`\nTOTAL: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL) {
    console.log('FAILS:')
    for (const f of fails) console.log(`  ${f}`)
    process.exit(1)
  }
}

main()
