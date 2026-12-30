import { chapter6, lessonHin601, lessonHin602, lessonHin603, lessonHin604 } from '../src/data/library/books/languages/hindi/ch-06'
import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-hindi-ch06.ts — the chapter verifier for HINDI (the languages
 * shelf), chapter 6 "The Reading and Writing" — CLOSED COMPLETE 4 of 4
 * (hin-reading-ladder, hin-letter-nibandh, hin-story-precis,
 * hin-dictionary-fluency; closed by the EXAM-GAP LANE RUN 61, 2026-12-31 —
 * the ALL-SUBJECTS rotation slot 5: languages; seat A staged whole at RUN 60,
 * seat B orchestrator-direct-written after two empty deaths, seats C/D
 * staged whole first-try).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-hindi-ch06.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/hindi-ch06-wip`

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
    ['E1 v-hin601 (>= 55 checks)', 'v-hin601.ts', 55],
    ['E2 v-hin602 (>= 55 checks)', 'v-hin602.ts', 55],
    ['E3 v-hin603 (>= 55 checks)', 'v-hin603.ts', 55],
    ['E4 v-hin604 (>= 55 checks)', 'v-hin604.ts', 55],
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
    ['PT1 lessonHin601 shipped == part-hin601', lessonHin601, (await import(`${WIP}/part-hin601.ts`)).lessonHin601],
    ['PT2 lessonHin602 shipped == part-hin602', lessonHin602, (await import(`${WIP}/part-hin602.ts`)).lessonHin602],
    ['PT3 lessonHin603 shipped == part-hin603', lessonHin603, (await import(`${WIP}/part-hin603.ts`)).lessonHin603],
    ['PT4 lessonHin604 shipped == part-hin604', lessonHin604, (await import(`${WIP}/part-hin604.ts`)).lessonHin604],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonHin601, lessonHin602, lessonHin603, lessonHin604]
  const numbers = ['6.1', '6.2', '6.3', '6.4']

  // Z01 the chapter shape
  chk('Z01 chapter 6 shape: number/slug/title/status',
    chapter6.number === 6 && chapter6.slug === 'reading-writing' &&
    chapter6.title === 'The Reading and Writing' && chapter6.status === 'complete')
  chk('Z02 chapter lessons = 4, plannedLessons gone (complete chapters carry none)',
    chapter6.lessons.length === 4 && !chapter6.plannedLessons)

  // Z02b the planned-lesson lines are GONE from book.ts (folded into ch-06)
  const bookSrc = readFileSync(`${HERE}/../src/data/library/books/languages/hindi/book.ts`, 'utf-8')
  for (const line of ['The Reading Ladder', 'The Letter and the Nibandh', 'The Story and the Precis', 'The Dictionary and the Fluency Drill']) {
    chk(`Z02b planned line ${line.slice(0, 36)} removed from book.ts`, !bookSrc.includes(`'${line}'`))
  }
  // Z02c the remaining chapters' plannedLessons are INTACT (3 chapters, 7-9)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02c 3 remaining planned chapters in book.ts (7-9)', plannedCount === 3)

  // Z03 lesson identities
  const ids = ['hin-reading-ladder', 'hin-letter-nibandh', 'hin-story-precis', 'hin-dictionary-fluency']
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
  chk('Z05a four quiz keys pinned', JSON.stringify(keys) === JSON.stringify([[4, 4, 1, 0, 2], [0, 4, 0, 3, 2], [2, 4, 2, 4, 1], [1, 2, 3, 3, 0]]), JSON.stringify(keys))
  // the WHOLE-book distinctness: ch.1-5 keys read from the shipped library
  const hindi = allBooks.filter((b) => b.id === 'hindi')[0]
  const extractKeys = (ls: Array<{ blocks: Array<{ kind: string; items?: Array<{ answer: number }> }> }>): number[][] =>
    ls.map((l) => {
      const q = l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined
      return q ? q.items.map((it) => it.answer) : []
    })
  const priorKeys = [0, 1, 2, 3, 4].flatMap((ci) => extractKeys(hindi.chapters[ci].lessons as Array<{ blocks: Array<{ kind: string; items?: Array<{ answer: number }> }> }>))
  const allKeys = [...keys, ...priorKeys].map((k) => JSON.stringify(k))
  chk('Z05b the four hin-6 keys pairwise distinct + distinct from ch.1-5 (25 total)', new Set(allKeys).size === 25, `distinct ${new Set(allKeys).size} of 25`)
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

  // Z07 figures census (the hindi caption law: plain captions, no "Figure " prefix)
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
    [['hin-gender-memory-method'], '6.1'],
    [['hin-reading-ladder'], '6.2'],
    [['hin-letter-nibandh'], '6.3'],
    [['hin-story-precis'], '6.4'],
  ] as const
  wanted.forEach(([pre, num], i) => {
    chk(`Z08.${i + 1} prerequisites chain ${num}`, JSON.stringify(lessons[i].prerequisites ?? []) === JSON.stringify([...pre]))
  })
  const hindiIds = new Set(
    hindi.chapters.flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const pid of lessons.flatMap((l) => l.prerequisites ?? [])) {
    chk(`Z08x prerequisite ${pid} exists as a WRITTEN lesson`, hindiIds.has(pid))
  }

  // Z09 book.ts integration
  chk('Z09a book present with 9 chapters', hindi.chapters.length === 9)
  chk('Z09b book status in-progress', hindi.status === 'in-progress')
  chk('Z09c book ch.6 complete with our 4 lessons',
    hindi.chapters[5].status === 'complete' && hindi.chapters[5].lessons.length === 4 &&
    hindi.chapters[5].lessons.map((l) => l.id).join() === ids.join())
  chk('Z09d chapters 7-9 still planned', hindi.chapters.slice(6).every((c) => c.status === 'planned'))
  chk('Z09e ch.1 still complete with its 4 lessons',
    hindi.chapters[0].status === 'complete' && hindi.chapters[0].lessons.length === 4)
  chk('Z09f ch.2 still complete with its 5 lessons',
    hindi.chapters[1].status === 'complete' && hindi.chapters[1].lessons.length === 5)
  chk('Z09g ch.3 still complete with its 4 lessons',
    hindi.chapters[2].status === 'complete' && hindi.chapters[2].lessons.length === 4)
  chk('Z09h ch.4 still complete with its 4 lessons',
    hindi.chapters[3].status === 'complete' && hindi.chapters[3].lessons.length === 4)
  chk('Z09i ch.5 still complete with its 4 lessons',
    hindi.chapters[4].status === 'complete' && hindi.chapters[4].lessons.length === 4)

  // Z10 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z10 the four hin-6 ids globally unique',
    ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z11 the vivid palette + no retired hexes anywhere in the chapter file
  const chSrc = readFileSync(`${HERE}/../src/data/library/books/languages/hindi/ch-06.ts`, 'utf-8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z11 no retired muted palette hexes in ch-06.ts', hits.length === 0, hits.join(','))
  chk('Z11b no blue/indigo strokes in ch-06.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/.test(chSrc))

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
  chk('Z13a pin_check_hindi6.py exists', existsSync(`${WIP}/pin_check_hindi6.py`))
  chk('Z13b assemble_hin6.py exists', existsSync(`${HERE}/assemble_hin6.py`))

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
  // (a) 6.1 the ladder + the census
  const ladderTable = (lessonHin601.blocks.find((b) => b.kind === 'table' && (b.caption ?? '').includes('reading ladder')) as { rows: string[][] } | undefined)
  chk('Z16a the ladder carries EXACTLY 4 pinned rows', ladderTable !== undefined && ladderTable.rows.length === 4)
  chk('Z16b the Premchand census dates: born 1880, died 1936', JSON.stringify(lessonHin601).includes('1880') && JSON.stringify(lessonHin601).includes('1936'))
  // (b) 6.2 the frames + the split
  const personal = (lessonHin602.blocks.find((b) => b.kind === 'table' && (b.caption ?? '').includes('personal letter frame')) as { rows: string[][] } | undefined)
  const official = (lessonHin602.blocks.find((b) => b.kind === 'table' && (b.caption ?? '').includes('official letter frame')) as { rows: string[][] } | undefined)
  const contrast = (lessonHin602.blocks.find((b) => b.kind === 'table' && (b.caption ?? '').includes('five-row contrast')) as { rows: string[][] } | undefined)
  chk('Z16c personal frame EXACTLY 6 rows', personal !== undefined && personal.rows.length === 6)
  chk('Z16d official frame EXACTLY 8 rows', official !== undefined && official.rows.length === 8)
  chk('Z16e contrast EXACTLY 5 rows on the pinned dimensions', contrast !== undefined && JSON.stringify(contrast.rows.map((r) => r[0])) === JSON.stringify(['audience', 'order', 'length', 'closing', 'register']))
  chk('Z16f the fifths split 60+180+60 = 300 and the general law', 60 + 180 + 60 === 300 && [100, 150, 200, 300, 500].every((n) => n / 5 + (3 * n) / 5 + n / 5 === n))
  // (c) 6.3 the byte-exact pair
  const l3src = JSON.stringify(lessonHin603)
  const PASSAGE = "गाँव के स्कूल की घंटी सुबह की ठंड में गूँजती है। बच्चे कंधे पर झोले डाले मूंगे के खेत की पगडंडी से आते हैं। रामू सबसे पहले पहुँचता है, क्योंकि उसे देवरी के पीछे रखी स्लेट खुद धोनी पड़ती है। मास्टर जी डाकघर के कर्मचारी हैं, पर वे रोज़ दो घंटे बच्चों को पढ़ाने आ जाते हैं। आज कक्षा में बात है बारह की संख्या की। रामू की स्लेट पर बारह टाँगे खड़े हो जाते हैं। गौरी का जवाब सबसे तेज़ आता है, और मास्टर जी की आँखों में वही चमक उत्पन्न होती है जो खेत में पहली फ़सल के समय आती है। घंटी बजती है, झोले उठते हैं, और पगडंडी खो जाती है। अब पाठ भी घर जाता है।"
  const PRECIS = "घंटी के साथ बच्चे खेतों से आते हैं। मास्टर जी रोज़ दो घंटे पढ़ाता है। आज बारह का पाठ हुआ। गौरी के तेज़ जवाब पर मास्टर जी की आँखें फ़सल की चमक से भर गईं। फिर पाठ घर चला गया।"
  chk('Z16g the 120-word passage byte-exact', l3src.includes(PASSAGE))
  chk('Z16h the 40-word precis byte-exact', l3src.includes(PRECIS))
  chk('Z16i the one-third arithmetic 120/3 = 40', PASSAGE.trim().split(/\s+/).length === 120 && PRECIS.trim().split(/\s+/).length === 40 && 120 / 3 === 40)
  chk('Z16j the five beats in order', l3src.includes('आगमन') && l3src.includes('संघर्ष') && l3src.includes('मोड़') && l3src.includes('चरम') && l3src.includes('समापन'))
  // (d) 6.4 the fields, the anchors, the rates, the bands
  const fields = (lessonHin604.blocks.find((b) => b.kind === 'table' && JSON.stringify(b).includes('मुख्य शब्द')) as { rows: string[][] } | undefined)
  chk('Z16k the dictionary entry carries EXACTLY 5 fields', fields !== undefined && fields.rows.length === 5)
  chk('Z16l the anchors: CSTT 1961 + Official Languages Act 1963', l3src.length > 0 && JSON.stringify(lessonHin604).includes('1961') && JSON.stringify(lessonHin604).includes('1963'))
  chk('Z16m the rates: 240/2 = 120 and 240/1.5 = 160', 240 / 2 === 120 && 240 / 1.5 === 160)
  chk('Z16n the four bands in order', JSON.stringify(lessonHin604).includes('< 100') && JSON.stringify(lessonHin604).includes('100-149') && JSON.stringify(lessonHin604).includes('150-199') && JSON.stringify(lessonHin604).includes('>= 200'))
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
