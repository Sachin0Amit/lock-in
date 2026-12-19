import { chapter4, lessonHin401, lessonHin402, lessonHin403, lessonHin404 } from '../src/data/library/books/languages/hindi/ch-04'
import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-hindi-ch04.ts — the chapter verifier for HINDI (the languages
 * shelf), chapter 4 "The Sentence's Craft" — CLOSED COMPLETE 4 of 4
 * (hin-sov-core-discipline, hin-negation-interrogation,
 * hin-relative-correlative-engine, hin-complex-sentence-craft; closed by
 * the EXAM-GAP LANE RUN 35, 2026-12-19 — the ALL-SUBJECTS rotation, slot
 * 5 languages' fourth visit).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-hindi-ch04.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/hindi-ch04-wip`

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
    ['E1 v-hin401 (>= 45 checks)', 'v-hin401.ts', 45],
    ['E2 v-hin402 (>= 45 checks)', 'v-hin402.ts', 45],
    ['E3 v-hin403 (>= 45 checks)', 'v-hin403.ts', 45],
    ['E4 v-hin404 (>= 45 checks)', 'v-hin404.ts', 45],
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
    ['PT1 lessonHin401 shipped == part-hin401', lessonHin401, (await import(`${WIP}/part-hin401.ts`)).lessonHin401],
    ['PT2 lessonHin402 shipped == part-hin402', lessonHin402, (await import(`${WIP}/part-hin402.ts`)).lessonHin402],
    ['PT3 lessonHin403 shipped == part-hin403', lessonHin403, (await import(`${WIP}/part-hin403.ts`)).lessonHin403],
    ['PT4 lessonHin404 shipped == part-hin404', lessonHin404, (await import(`${WIP}/part-hin404.ts`)).lessonHin404],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonHin401, lessonHin402, lessonHin403, lessonHin404]
  const numbers = ['4.1', '4.2', '4.3', '4.4']
  const ids = ['hin-sov-core-discipline', 'hin-negation-interrogation', 'hin-relative-correlative-engine', 'hin-complex-sentence-craft']

  // Z01 the chapter shape
  chk('Z01 chapter 4 shape: number/slug/title/status',
    chapter4.number === 4 && chapter4.slug === 'sentence-craft' &&
    chapter4.title === 'The Sentence\u2019s Craft' && chapter4.status === 'complete')
  chk('Z02 chapter lessons = 4, plannedLessons gone (complete chapters carry none)',
    chapter4.lessons.length === 4 && !chapter4.plannedLessons)

  // Z02b the planned-lesson lines are GONE from book.ts (folded into ch-04)
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/languages/hindi/book.ts`, 'utf-8')
  for (const line of ['The SOV Core\\u2019s Discipline', 'The Negation and the Interrogation', 'The Relative-Correlative Engine', 'The Complex Sentence\\u2019s Craft']) {
    chk(`Z02b planned line ${line.slice(0, 36)} removed from book.ts`, !bookSrc.includes(`'${line}'`))
  }
  // Z02c the remaining chapters' plannedLessons are INTACT (chapters 5-9)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 5 remaining planned chapters in book.ts (5-9)', plannedCount === 5)

  // Z03 lesson identities
  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]}`, l.id === ids[i] && l.number === numbers[i])
  })

  // Z04 word floors
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= 6000 (${numbers[i]})`, w >= 6000, `${w}`))
  chk('Z04 chapter words >= 24000', words.reduce((a, b) => a + b, 0) >= 24000, `${words.reduce((a, b) => a + b, 0)}`)

  // Z05 quiz keys pinned (this chapter) + library-fresh against the LIVE census
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a four quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[0, 1, 1, 3, 4], [0, 1, 2, 2, 4], [0, 1, 2, 4, 4], [3, 0, 1, 3, 4]]), JSON.stringify(keys))
  const banked: string[] = []
  for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
    if (l.id.startsWith('hin-')) continue
    for (const blk of l.blocks) {
      if (blk.kind === 'quiz') { banked.push(JSON.stringify(blk.items.map((it) => it.answer))); break }
    }
  }
  const ourKeys = keys.map((k) => JSON.stringify(k))
  chk('Z05b the four hin4 keys pairwise distinct', new Set(ourKeys).size === 4)
  chk('Z05c library-fresh: no hin key collides with any banked key (live census)',
    ourKeys.every((k) => !banked.includes(k)), `${banked.length} banked keys censused`)
  // the whole-book hin key census (ch.1's four + ch.2's five + ch.3's four + ch.4's four pairwise distinct)
  const hinAll: string[] = []
  for (const b of allBooks.filter((x) => x.id === 'hindi')) for (const c of b.chapters) for (const l of c.lessons) {
    for (const blk of l.blocks) if (blk.kind === 'quiz') hinAll.push(JSON.stringify(blk.items.map((it) => it.answer)))
  }
  chk('Z05e the seventeen hin keys (ch.1-4) pairwise distinct', new Set(hinAll).size === 17, `${hinAll.length} hin keys`)
  lessons.forEach((l, i) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    chk(`Z05d quiz ${numbers[i]} has exactly 5 items with 5 options + explain`,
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
    const caps = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').every((b) => !b.caption.startsWith('Figure '))
    chk(`Z07c.${i + 1} body-figure captions plain — the reader auto-numbers "Figure N —" (${numbers[i]})`, caps)
    const aria = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').every((b) => b.svg.includes('aria-label="'))
    chk(`Z07a.${i + 1} every body figure carries aria-label (${numbers[i]})`, aria)
  })

  // Z08 prerequisites chain (all resolve to WRITTEN lessons of this book)
  const wanted = [
    [['hin-conjunctive-participle'], '4.1'],
    [['hin-sov-core-discipline'], '4.2'],
    [['hin-negation-interrogation'], '4.3'],
    [['hin-relative-correlative-engine'], '4.4'],
  ] as const
  wanted.forEach(([pre, num], i) => {
    chk(`Z08.${i + 1} prerequisites chain ${num}`, JSON.stringify(lessons[i].prerequisites ?? []) === JSON.stringify([...pre]))
  })
  const hinIds = new Set(
    allBooks.filter((b) => b.id === 'hindi')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const pid of lessons.flatMap((l) => l.prerequisites ?? [])) {
    chk(`Z08x prerequisite ${pid} exists as a WRITTEN lesson`, hinIds.has(pid))
  }

  // Z09 book.ts integration
  const hindi = allBooks.filter((b) => b.id === 'hindi')[0]
  chk('Z09a book present with 9 chapters', hindi.chapters.length === 9)
  chk('Z09b book status in-progress', hindi.status === 'in-progress')
  chk('Z09c book ch.1 complete with 4 lessons', hindi.chapters[0].status === 'complete' && hindi.chapters[0].lessons.length === 4)
  chk('Z09d book ch.2 complete with 5 lessons', hindi.chapters[1].status === 'complete' && hindi.chapters[1].lessons.length === 5)
  chk('Z09e book ch.3 complete with 4 lessons', hindi.chapters[2].status === 'complete' && hindi.chapters[2].lessons.length === 4)
  chk('Z09f book ch.4 complete with our 4 lessons',
    hindi.chapters[3].status === 'complete' && hindi.chapters[3].lessons.length === 4 &&
    hindi.chapters[3].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09g chapters 5-9 still planned', hindi.chapters.slice(4).every((c) => c.status === 'planned'))
  chk('Z09h the hindi book is in the languages discipline', hindi.discipline === 'languages')

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the four hin4 ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/languages/hindi/ch-04.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-04.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo strokes in ch-04.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/i.test(chSrc))

  // Z12 KaTeX escape law: no lone backslash-letter outside \\ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z12 KaTeX escape law: no lone backslash-letter TeX in ch-04.ts', lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z12b the superscript notation law: no visible carets in plain text.
  let stripped = chSrc
    .replace(/formula:\s*`[^`]*`/g, ' ')
    .replace(/latex:\s*`[^`]*`/g, ' ')
    .replace(/formula:\s*'[^']*'/g, ' ')
    .replace(/latex:\s*'[^']*'/g, ' ')
    .replace(/\$[^$\n]*\$/g, ' ')
  const caretHits = (stripped.match(/\^/g) ?? []).length
  chk('Z12b no visible carets outside $...$ KaTeX / latex / formula fields in ch-04.ts', caretHits === 0, `${caretHits}`)

  // Z13 the pin register file exists + the assembler script is repo'd
  chk('Z13a pin_check_hin401.py exists', existsSync(`${WIP}/pin_check_hin401.py`))
  chk('Z13b assemble_hin4.py exists', existsSync(`${HERE}/assemble_hin4.py`))
  chk('Z13c SPEC_CORE.md exists', existsSync(`${WIP}/SPEC_CORE.md`))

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

  // Z16 the sources key is consistent + Devanagari genuinely taught
  lessons.forEach((l, i) => {
    chk(`Z16.${i + 1} sources = hin-ch04-ground (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(['hin-ch04-ground']))
  })
  const devCount = (chSrc.match(/[\u0900-\u097F]/g) ?? []).length
  chk('Z16b the chapter carries substantial Devanagari', devCount > 3000, `${devCount} Devanagari codepoints`)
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
