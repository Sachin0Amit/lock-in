import { chapter6, lessonPol601, lessonPol602, lessonPol603, lessonPol604 } from '../src/data/library/books/humanities/political-science/ch-06'
import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-pol-ch06.ts — the chapter verifier for POLITICAL SCIENCE (the
 * humanities shelf), chapter 6 "The Indian Constitution" — CLOSED COMPLETE
 * 4 of 4 (pol-constitution-making-features, pol-rights-duties-directives,
 * pol-basic-structure-earned, pol-amendments-census; closed by the EXAM-GAP
 * LANE RUN 48, 2026-12-25 — the ALL-SUBJECTS rotation, slot 6 humanities'
 * sixth visit).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-pol-ch06.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/pol-ch06-wip`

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
/* (ENGINES) the four engines re-run as subprocesses + the pin script  */
/* ------------------------------------------------------------------ */
async function runEngines(): Promise<void> {
  const engines: Array<[string, string, RegExp, number, boolean]> = [
    ['E1 v-pol6A', 'v-pol6A.ts', /(?:TOTAL:|ENGINE:) (\d+) (?:pass,|PASS \/) (\d+)/i, 150, false],
    ['E2 v-pol6B', 'v-pol6B.ts', /TOTAL: (\d+)\/(\d+)/, 80, true],
    ['E3 v-pol6C', 'v-pol6C.ts', /ENGINE: (\d+) PASS \/ (\d+) FAIL/, 50, false],
    ['E4 v-pol6D', 'v-pol6D.ts', /ENGINE: (\d+) PASS \/ (\d+) FAIL/, 90, false],
  ]
  for (const [id, file, rx, expect, isRatio] of engines) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], { encoding: 'utf-8', timeout: 120_000 })
      const m = out.match(rx)
      if (isRatio) {
        if (m && Number(m[1]) >= expect && Number(m[1]) === Number(m[2])) ok = true
        else note = `engine line: ${m ? m[0] : out.slice(-120).replace(/\n/g, ' ')}`
      } else {
        if (m && Number(m[1]) >= expect && Number(m[2]) === 0) ok = true
        else note = `engine line: ${m ? m[0] : out.slice(-120).replace(/\n/g, ' ')}`
      }
    } catch (e) {
      note = `engine failed to run: ${(e as Error).message.slice(0, 120)}`
    }
    chk(`${id} (>= ${expect} checks, 0 fail)`, ok, note)
  }
  // the pre-prose pin register, re-run at close
  try {
    const out = execFileSync('python3', [`${WIP}/pin_check_pol601.py`], { encoding: 'utf-8', timeout: 120_000 })
    const m = out.match(/(\d+)\/(\d+) GREEN/)
    chk('E5 pin_check_pol601 re-run GREEN', !!m && m[1] === m[2], out.trim().slice(0, 80))
  } catch (e) {
    chk('E5 pin_check_pol601 re-run GREEN', false, (e as Error).message.slice(0, 120))
  }
}

/* ------------------------------------------------------------------ */
/* (PASS-THROUGH) shipped == green parts                               */
/* ------------------------------------------------------------------ */
async function runPassThrough(): Promise<void> {
  const pairs: Array<[string, object, string, string]> = [
    ['PT1 lessonPol601 shipped == part-pol6A', lessonPol601, 'part-pol6A.ts', 'lessonPol601'],
    ['PT2 lessonPol602 shipped == part-pol6B', lessonPol602, 'part-pol6B.ts', 'lessonPol602'],
    ['PT3 lessonPol603 shipped == part-pol6C', lessonPol603, 'part-pol6C.ts', 'lessonPol603'],
    ['PT4 lessonPol604 shipped == part-pol6D', lessonPol604, 'part-pol6D.ts', 'lessonPol604'],
  ]
  for (const [id, shipped, file, exportName] of pairs) {
    try {
      const part = (await import(`${WIP}/${file}`))[exportName]
      chk(id, JSON.stringify(shipped) === JSON.stringify(part))
    } catch (e) {
      chk(id, false, (e as Error).message.slice(0, 100))
    }
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonPol601, lessonPol602, lessonPol603, lessonPol604]
  const numbers = ['6.1', '6.2', '6.3', '6.4']
  const ids = ['pol-constitution-making-features', 'pol-rights-duties-directives', 'pol-basic-structure-earned', 'pol-amendments-census']

  // Z01 the chapter shape
  chk('Z01 chapter 6 shape: number/slug/title/status',
    chapter6.number === 6 && chapter6.slug === 'the-indian-constitution' &&
    chapter6.title === 'The Indian Constitution' && chapter6.status === 'complete')
  chk('Z02 chapter lessons = 4, plannedLessons gone (complete chapters carry none)',
    chapter6.lessons.length === 4 && !chapter6.plannedLessons)

  // Z02b the planned-lesson lines are GONE from book.ts (folded into ch-06)
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/humanities/political-science/book.ts`, 'utf-8')
  chk('Z02b the registry-debris planned title removed from book.ts', !bookSrc.includes('Pedagogy, Andragogy'))
  chk('Z02b2 the planned ch.6 entry replaced by the chapter6 import', bookSrc.includes("import { chapter6 } from './ch-06'"))
  // Z02c the remaining chapters' plannedLessons are INTACT (chapters 7-10)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 4 remaining planned chapters in book.ts (7-10)', plannedCount === 4)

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
  chk('Z05a four quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[0, 1, 0, 4, 3], [0, 2, 3, 0, 4], [0, 4, 1, 1, 2], [1, 0, 4, 0, 3]]), JSON.stringify(keys))
  const banked: string[] = []
  for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
    if (l.id.startsWith('pol-')) continue
    for (const blk of l.blocks) {
      if (blk.kind === 'quiz') { banked.push(JSON.stringify(blk.items.map((it) => it.answer))); break }
    }
  }
  const ourKeys = keys.map((k) => JSON.stringify(k))
  chk('Z05b the four pol6 keys pairwise distinct', new Set(ourKeys).size === 4)
  chk('Z05c library-fresh: no pol key collides with any banked key (live census)',
    ourKeys.every((k) => !banked.includes(k)), `${banked.length} banked keys censused`)
  // the whole-book pol key census (the 20 shipped ch.1-5 keys + our 4 pairwise distinct)
  const polAll: string[] = []
  for (const b of allBooks.filter((x) => x.id === 'political-science')) for (const c of b.chapters) for (const l of c.lessons) {
    for (const blk of l.blocks) if (blk.kind === 'quiz') polAll.push(JSON.stringify(blk.items.map((it) => it.answer)))
  }
  chk('Z05e the twenty-four pol keys (ch.1-6) pairwise distinct', new Set(polAll).size === polAll.length && polAll.length === 24, `${polAll.length} pol keys`)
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
    [['pol-constitutions-rule-of-law'], '6.1'],
    [['pol-rights-and-citizenship', 'pol-constitution-making-features'], '6.2'],
    [['pol-constitutions-rule-of-law', 'pol-rights-duties-directives'], '6.3'],
    [['pol-constitution-making-features', 'pol-basic-structure-earned'], '6.4'],
  ] as const
  wanted.forEach(([pre, num], i) => {
    chk(`Z08.${i + 1} prerequisites chain ${num}`, JSON.stringify(lessons[i].prerequisites ?? []) === JSON.stringify([...pre]))
  })
  const polIds = new Set(
    allBooks.filter((b) => b.id === 'political-science')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const pid of lessons.flatMap((l) => l.prerequisites ?? [])) {
    chk(`Z08x prerequisite ${pid} exists as a WRITTEN lesson`, polIds.has(pid))
  }

  // Z09 book.ts integration
  const pol = allBooks.filter((b) => b.id === 'political-science')[0]
  chk('Z09a book present with 10 chapters', pol.chapters.length === 10)
  chk('Z09b book status in-progress', pol.status === 'in-progress')
  chk('Z09c the first five chapters complete', pol.chapters.slice(0, 5).every((c) => c.status === 'complete'))
  chk('Z09d book ch.6 complete with our 4 lessons',
    pol.chapters[5].status === 'complete' && pol.chapters[5].lessons.length === 4 &&
    pol.chapters[5].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09e chapters 7-10 still planned', pol.chapters.slice(6).every((c) => c.status === 'planned'))
  chk('Z09f the political-science book is in the humanities discipline', pol.discipline === 'humanities')

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the four pol6 ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/humanities/political-science/ch-06.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-06.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo/violet strokes in ch-06.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa|#7c3aed|#8b5cf6/i.test(chSrc))

  // Z12 KaTeX escape law: no lone backslash-letter outside \\ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z12 KaTeX escape law: no lone backslash-letter TeX in ch-06.ts', lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z12b the superscript notation law: no visible carets in plain text.
  let stripped = chSrc
    .replace(/formula:\s*`[^`]*`/g, ' ')
    .replace(/latex:\s*`[^`]*`/g, ' ')
    .replace(/formula:\s*'[^']*'/g, ' ')
    .replace(/latex:\s*'[^']*'/g, ' ')
    .replace(/\$[^$\n]*\$/g, ' ')
  const caretHits = (stripped.match(/\^/g) ?? []).length
  chk('Z12b no visible carets outside $...$ KaTeX / latex / formula fields in ch-06.ts', caretHits === 0, `${caretHits}`)

  // Z12c the SVG text law: plain text, no TeX debris — checked on the RENDERED
  // figure strings (the source's template-helper fragments and comments are not text nodes)
  const renderedSvgs = lessons.flatMap((l) => l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').map((b) => b.svg))
  const svgTexts = renderedSvgs.flatMap((s) => s.match(/<text[\s\S]*?<\/text>/g) ?? [])
  chk('Z12c SVG text plain (no $, no TeX commands)',
    svgTexts.every((t) => !/\$|\\tfrac|\\times|\\div|\\text\{/.test(t)), `${svgTexts.length} text nodes`)
  const asciiMinus = svgTexts.filter((t) => /[\\d]-[\d]/.test(t.replace(/\u2212/g, ''))).length
  chk('Z12d SVG minus is U+2212 (no ASCII minus before digits in svg text)', asciiMinus === 0, `${asciiMinus} hits`)

  // Z13 the pin register file exists + the assembler script is repo'd
  chk('Z13a pin_check_pol601.py exists', existsSync(`${WIP}/pin_check_pol601.py`))
  chk('Z13b assemble_pol6.py exists', existsSync(`${HERE}/assemble_pol6.py`))
  chk('Z13c the four part files exist', ['part-pol6A.ts', 'part-pol6B.ts', 'part-pol6C.ts', 'part-pol6D.ts'].every((f) => existsSync(`${WIP}/${f}`)))

  // Z14 the chapter carries the callout tones census (union across lessons)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z14 callout tones census (definition + exam + warn + insight in the union)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

  // Z15 craft floors per lesson (terms + formula + example + table; derivations at chapter level)
  lessons.forEach((l, i) => {
    const terms = l.blocks.filter((b) => b.kind === 'terms').length
    const examples = l.blocks.filter((b) => b.kind === 'example').length
    const formulas = l.blocks.filter((b) => b.kind === 'formula').length
    const tables = l.blocks.filter((b) => b.kind === 'table').length
    chk(`Z15.${i + 1} craft floors (${numbers[i]}): terms ${terms} >= 1, formulas ${formulas} >= 1, examples ${examples} >= 1, tables ${tables} >= 1`,
      terms >= 1 && formulas >= 1 && examples >= 1 && tables >= 1)
  })
  const derivs = lessons.reduce((a, l) => a + l.blocks.filter((b) => b.kind === 'derivation').length, 0)
  chk('Z15b derivations present at chapter level (>= 2 across the four lessons)', derivs >= 2, `${derivs}`)

  // Z16 the sources keys consistent (all seats cite the run-48 ground block)
  lessons.forEach((l, i) => {
    chk(`Z16.${i + 1} sources lead with pol-run48-ground (${numbers[i]})`, (l.sources ?? [])[0] === 'source:pol-run48-ground')
  })
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
async function main(): Promise<void> {
  console.log('=== (ENGINES) the four engines re-run + the pin register ===')
  await runEngines()
  console.log('=== (PASS-THROUGH) shipped == green parts ===')
  await runPassThrough()
  console.log('=== (Z) the CLOSED chapter census ===')
  runCensus()
  console.log(`\n=== verify-pol-ch06: ${PASS} PASS / ${FAIL} FAIL ===`)
  if (FAIL > 0) {
    console.log('FAILURES:')
    for (const f of fails) console.log('  ' + f)
    process.exit(1)
  }
}
main()
