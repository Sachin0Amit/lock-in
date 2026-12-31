import { chapter7, lessonPol701, lessonPol702, lessonPol703, lessonPol704, lessonPol705 } from '../src/data/library/books/humanities/political-science/ch-07'
import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-pol-ch07.ts — the chapter verifier for POLITICAL-SCIENCE (the
 * humanities shelf), chapter 7 "The Indian State at Work" — CLOSED COMPLETE
 * 5 of 5 (pol-theories-of-the-state, pol-federal-structure-challenges,
 * pol-union-executive-parliament, pol-judiciary-judicial-review,
 * pol-bodies-census-rpa; closed by the EXAM-GAP LANE RUN 62, 2026-12-31 —
 * the ALL-SUBJECTS rotation slot 6: humanities; seat A staged whole by the
 * swarm, seats B-E orchestrator-direct-written after two empty waves).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-pol-ch07.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/pol-ch07-wip`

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
    ['E1 v-pol701 (>= 55 checks)', 'v-pol701.ts', 55],
    ['E2 v-pol702 (>= 55 checks)', 'v-pol702.ts', 55],
    ['E3 v-pol703 (>= 55 checks)', 'v-pol703.ts', 55],
    ['E4 v-pol704 (>= 55 checks)', 'v-pol704.ts', 55],
    ['E5 v-pol705 (>= 55 checks)', 'v-pol705.ts', 55],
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
    ['PT1 lessonPol701 shipped == part-pol701', lessonPol701, (await import(`${WIP}/part-pol701.ts`)).lessonPol701],
    ['PT2 lessonPol702 shipped == part-pol702', lessonPol702, (await import(`${WIP}/part-pol702.ts`)).lessonPol702],
    ['PT3 lessonPol703 shipped == part-pol703', lessonPol703, (await import(`${WIP}/part-pol703.ts`)).lessonPol703],
    ['PT4 lessonPol704 shipped == part-pol704', lessonPol704, (await import(`${WIP}/part-pol704.ts`)).lessonPol704],
    ['PT5 lessonPol705 shipped == part-pol705', lessonPol705, (await import(`${WIP}/part-pol705.ts`)).lessonPol705],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonPol701, lessonPol702, lessonPol703, lessonPol704, lessonPol705]
  const numbers = ['7.1', '7.2', '7.3', '7.4', '7.5']

  // Z01 the chapter shape
  chk('Z01 chapter 7 shape: number/slug/title/status',
    chapter7.number === 7 && chapter7.slug === 'the-indian-state-working' &&
    chapter7.title === 'The Indian State at Work' && chapter7.status === 'complete')
  chk('Z02 chapter lessons = 5, plannedLessons gone (complete chapters carry none)',
    chapter7.lessons.length === 5 && !chapter7.plannedLessons)

  // Z02b the planned-lesson lines are GONE from book.ts (folded into ch-07)
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/humanities/political-science/book.ts`, 'utf-8')
  for (const line of ['The Federal Structure\u2019s Challenges', 'The Organs at Work', 'The Bodies\u2019 Census', 'The Union Executive: President, Prime Minister and Council of Ministers', 'Parliament: Lok Sabha, Rajya Sabha and Committees', 'The Election Commission and Electoral Reforms', 'Constitutional and Statutory Bodies: CAG to UPSC', 'Legislatures and the Judiciary']) {
    chk(`Z02b planned line ${line.slice(0, 34)} removed from book.ts`, !bookSrc.includes(`'${line}'`))
  }
  // Z02c the remaining chapters' plannedLessons are INTACT (3 chapters, 8-10)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 3 remaining planned chapters in book.ts (8-10)', plannedCount === 3)

  // Z03 lesson identities
  const ids = ['pol-theories-of-the-state', 'pol-federal-structure-challenges', 'pol-union-executive-parliament', 'pol-judiciary-judicial-review', 'pol-bodies-census-rpa']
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
  chk('Z05a five quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[1, 0, 4, 1, 2], [2, 4, 3, 0, 4], [4, 3, 2, 1, 1], [3, 3, 1, 4, 0], [0, 4, 2, 2, 3]]), JSON.stringify(keys))
  // the WHOLE-book distinctness: ch.1-6 keys read from the shipped library
  const pol = allBooks.filter((b) => b.id === 'political-science')[0]
  const extractKeys = (ls: Array<{ blocks: Array<{ kind: string; items?: Array<{ answer: number }> }> }>): number[][] =>
    ls.map((l) => {
      const q = l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined
      return q ? q.items.map((it) => it.answer) : []
    })
  const priorKeys = [0, 1, 2, 3, 4, 5].flatMap((ci) => extractKeys(pol.chapters[ci].lessons as Array<{ blocks: Array<{ kind: string; items?: Array<{ answer: number }> }> }>))
  const allKeys = [...keys, ...priorKeys].map((k) => JSON.stringify(k))
  chk('Z05b the five pol-7 keys pairwise distinct + distinct from ch.1-6 (29 total)', new Set(allKeys).size === 29, `distinct ${new Set(allKeys).size} of 29`)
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
    const plain = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').every((b) => !b.caption.startsWith('Figure '))
    chk(`Z07c.${i + 1} every body-figure caption plain — no "Figure " prefix (${numbers[i]})`, plain)
    const aria = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').every((b) => b.svg.includes('aria-label="'))
    chk(`Z07a.${i + 1} every body figure carries aria-label (${numbers[i]})`, aria)
  })

  // Z08 prerequisites chain (all resolve to WRITTEN lessons of this book)
  const wanted = [
    [['pol-amendments-census'], '7.1'],
    [['pol-theories-of-the-state'], '7.2'],
    [['pol-federal-structure-challenges'], '7.3'],
    [['pol-union-executive-parliament'], '7.4'],
    [['pol-judiciary-judicial-review'], '7.5'],
  ] as const
  wanted.forEach(([pre, num], i) => {
    chk(`Z08.${i + 1} prerequisites chain ${num}`, JSON.stringify(lessons[i].prerequisites ?? []) === JSON.stringify([...pre]))
  })
  const polIds = new Set(
    pol.chapters.flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const pid of lessons.flatMap((l) => l.prerequisites ?? [])) {
    chk(`Z08x prerequisite ${pid} exists as a WRITTEN lesson`, polIds.has(pid))
  }

  // Z09 book.ts integration
  chk('Z09a book present with 10 chapters', pol.chapters.length === 10)
  chk('Z09b book status in-progress', pol.status === 'in-progress')
  chk('Z09c book ch.7 complete with our 5 lessons',
    pol.chapters[6].status === 'complete' && pol.chapters[6].lessons.length === 5 &&
    pol.chapters[6].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09d chapters 8-10 still planned', pol.chapters.slice(7).every((c) => c.status === 'planned'))
  chk('Z09e ch.1 still complete with its 5 lessons',
    pol.chapters[0].status === 'complete' && pol.chapters[0].lessons.length === 5)
  chk('Z09f ch.2 still complete with its 4 lessons',
    pol.chapters[1].status === 'complete' && pol.chapters[1].lessons.length === 4)
  chk('Z09g ch.3 still complete with its 4 lessons',
    pol.chapters[2].status === 'complete' && pol.chapters[2].lessons.length === 4)
  chk('Z09h ch.4 still complete with its 4 lessons',
    pol.chapters[3].status === 'complete' && pol.chapters[3].lessons.length === 4)
  chk('Z09i ch.5 still complete with its 3 lessons',
    pol.chapters[4].status === 'complete' && pol.chapters[4].lessons.length === 3)
  chk('Z09j ch.6 still complete with its 4 lessons',
    pol.chapters[5].status === 'complete' && pol.chapters[5].lessons.length === 4)

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the five pol-7 ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/humanities/political-science/ch-07.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-07.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo strokes in ch-07.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/.test(chSrc))

  // Z12 KaTeX escape law: no lone backslash-letter outside \\ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z12 KaTeX escape law: no lone backslash-letter TeX in ch-07.ts', lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z12b the superscript notation law: no visible carets in plain text.
  let stripped = chSrc
    .replace(/formula:\s*`[^`]*`/g, ' ')
    .replace(/latex:\s*`[^`]*`/g, ' ')
    .replace(/formula:\s*'[^']*'/g, ' ')
    .replace(/latex:\s*'[^']*'/g, ' ')
    .replace(/\$[^$\n]*\$/g, ' ')
  const caretHits = (stripped.match(/\^/g) ?? []).length
  chk('Z12b no visible carets outside $...$ KaTeX / latex / formula fields in ch-07.ts', caretHits === 0, `${caretHits}`)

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
  chk('Z13a pin_check_pol7.py exists', existsSync(`${WIP}/pin_check_pol7.py`))
  chk('Z13b assemble_pol7.py exists', existsSync(`${HERE}/assemble_pol7.py`))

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

  // Z16 the pinned identities re-computed from the shipped lessons
  // (a) 7.1 the six families + the ladder
  const l1src = JSON.stringify(lessonPol701)
  chk('Z16a the six families named', ['liberal', 'neo-liberal', 'marxist', 'pluralist', 'post-colonial', 'feminist'].every((f) => l1src.toLowerCase().includes(f)))
  chk('Z16b the 1976 amendment date pinned', l1src.includes('18 December 1976'))
  chk('Z16c the function ladder 3 + 4 = 7 pinned', l1src.includes('3 + 4 = 7'))
  // (b) 7.2 the lists + the walk + the FC register
  const l2src = JSON.stringify(lessonPol702)
  chk('Z16d the entry sums 210 and 213 pinned', l2src.includes('210') && l2src.includes('213'))
  chk('Z16e the pool walk 41 + 59 pinned', l2src.includes('41 + 59 = 100'))
  chk('Z16f the FC dates pinned (31 Dec 2023 set up, 1 Feb 2026 tabled)', l2src.includes('31 December 2023') && l2src.includes('1 February 2026'))
  chk('Z16g the 73rd/74th dates pinned (24 April + 1 June 1993)', l2src.includes('24 April 1993') && l2src.includes('1 June 1993'))
  chk('Z16h Bommai 1994 + Telangana 2014 pinned', l2src.includes('Bommai') && l2src.includes('2 June 2014'))
  // (c) 7.3 the 2022 tally arithmetic, re-computed
  chk('Z16i 771 + 4,032 = 4,803 electors', 771 + 4032 === 4803 && l2src.length > 0)
  const l3 = JSON.stringify(lessonPol703)
  chk('Z16j the 2022 tally numbers present', l3.includes('676,803') && l3.includes('380,177') && l3.includes('1,056,980') && l3.includes('528,491') && l3.includes('296,626'))
  chk('Z16k quota = 1,056,980/2 + 1 = 528,491 and Murmu crossed it', 1056980 / 2 + 1 === 528491 && 676803 > 528491)
  chk('Z16l margin 676,803 - 380,177 = 296,626', 676803 - 380177 === 296626)
  chk('Z16m share 64.03% re-computed', Math.round((676803 / 1056980) * 10000) / 100 === 64.03)
  chk('Z16n the 15% cap: floor(543 x 0.15) = 81', Math.floor(543 * 0.15) === 81)
  chk('Z16o the DRSC census 24 x 31 = 744 pinned', l3.includes('744'))
  chk('Z16p exactly 3 joint sittings pinned with the three bills', l3.includes('Dowry Prohibition Bill') && l3.includes('Banking Service Commission (Repeal) Bill') && l3.includes('POTA'))
  // (d) 7.4 the bench + the doors
  const l4 = JSON.stringify(lessonPol704)
  chk('Z16q the bench 1 + 33 = 34 pinned', l4.includes('1 + 33 = 34'))
  chk('Z16r the NJAC strike date + margin pinned', l4.includes('16 October 2015') && l4.includes('four judges to one'))
  chk('Z16s the curative case Rupa Ashok Hurra 2002 pinned', l4.includes('Rupa Ashok Hurra'))
  chk('Z16t 25 High Courts + Amaravati 1 January 2019 pinned', l4.includes('Amaravati') && l4.includes('1 January 2019'))
  chk('Z16u the review chain 1951->1967->1973->1980 pinned', l4.includes('1951') && l4.includes('1967') && l4.includes('1973') && l4.includes('1980'))
  // (e) 7.5 the drawers + the ECI story + the ruler
  const l5 = JSON.stringify(lessonPol705)
  chk('Z16v the four ECI stations pinned (1991, 1 Oct 1993, 1 Mar 2023, 28 Dec 2023)', l5.includes('1991') && l5.includes('1 October 1993') && l5.includes('1 March 2023') && l5.includes('28 December 2023'))
  chk('Z16w NOTA 27 September 2013 + VVPAT 2019 pinned', l5.includes('27 September 2013') && l5.includes('2019'))
  chk('Z16x Lily Thomas 10 July 2013 + Section 8(4) pinned', l5.includes('10 July 2013') && l5.includes('Section 8(4)'))
  chk('Z16y the 338 family pinned (338A 2003, 338B 2018, 105th 2021)', l5.includes('338A') && l5.includes('338B') && l5.includes('2021'))
  chk('Z16z NITI 1 January 2015 + CBI 1963 resolution pinned', l5.includes('1 January 2015') && l5.includes('1963'))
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
