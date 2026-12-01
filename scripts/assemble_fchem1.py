#!/usr/bin/env python3
"""assemble_fchem1.py — the CHEMISTRY LANE RUN 3 assembler for the LockIn Library.

CLOSES FOUNDATION-CHEMISTRY (book #1 of the Chemistry shelf) chapter 1
'Matter and Its Purity' COMPLETE: builds ch-01.ts from the six wip parts
(all six harnesses green orchestrator-side: v-fchem101 12/12 + 21/21,
v-fchem102 11/11 + 21/21 (re-authored first-thing this run after its two
recycle losses), v-fchem103 9/9 + 21/21, v-fchem104 10/10 + 21/21,
v-fchem105 9/9 + 21/21, v-fchem1R 9/9 + 21/21), builds
scripts/verify-book-fchem1.ts (the six engines re-run + PASS-THROUGH + the
CLOSED 6-of-6 Z census), swaps book.ts's inline planned ch.1 object for the
shipped chapter1, refreshes the STATUS header, sets the book to in-progress,
and drops ch.1's plannedLessons block entirely — the five real titles fold
as the written lessons 1.1-1.5 + 1.R and the SEVEN Drive-TOC leak lines
('Interdisciplinary topics', 'Comparison Between AO's and MO's',
'Comparison Between sigma and pi MO's', 'A1.2 Logarithms A4',
'TO THE STUDENT', 'Isolation Of Metals', 'Principles Of Stereochemistry')
are trimmed at this close (the HSS ch.4 precedent; recorded in WORKLOG).

  JOB 1  build src/.../foundation-chemistry/ch-01.ts  (six lessons + chapter export)
  JOB 2  build scripts/verify-book-fchem1.ts          (ENGINES + PASS-THROUGH + Z)
  JOB 3  swap book.ts chapter1 + STATUS refresh + book status in-progress

Run:  cd /home/z/my-project && python3 scripts/assemble_fchem1.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
FCHEM = os.path.join(ROOT, "src/data/library/books/chemistry/foundation-chemistry")
WIP = os.path.join(ROOT, "docs/research/fchem-ch01-wip")
CH01 = os.path.join(FCHEM, "ch-01.ts")
BOOK = os.path.join(FCHEM, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-book-fchem1.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-fchem101.ts", "part-fchem102.ts", "part-fchem103.ts",
         "part-fchem104.ts", "part-fchem105.ts", "part-fchem1R.ts"]
LESSONS = ["lessonFchem101", "lessonFchem102", "lessonFchem103",
           "lessonFchem104", "lessonFchem105", "lessonFchem1R"]

SEEN: set = set()

CHAPTER_SUMMARY = (
    "Matter classified — solid, liquid, gas with the particle picture; mixtures against pure "
    "substances with the separation census — filtration, crystallisation, distillation, "
    "chromatography — each priced as a first craft; and the properties that chemistry reads."
)

LEAK_LINES = [
    "Interdisciplinary topics",
    "Comparison Between AO\u2019s and MO\u2019s",
    "Comparison Between \u03c3 and \u03c0 MO\u2019s",
    "A1.2 Logarithms A4",
    "TO THE STUDENT",
    "Isolation Of Metals",
    "Principles Of Stereochemistry",
]

PLANNED_TITLES_FOLDED = [
    "The Classification",
    "The Separation Census",
    "Pure against Mixed",
    "Properties Read",
    "The Particulate Nature of Matter",
]

# ASCII-anchored fragments of the seven leak lines (the sigma line carried as
# its literal \\u03c3 escape form in book.ts raw text)
LEAK_FRAGMENTS = [
    "Interdisciplinary topics",
    "Comparison Between AO",
    "Comparison Between \\u03c3 and \\u03c0",
    "A1.2 Logarithms",
    "TO THE STUDENT",
    "Isolation Of Metals",
    "Principles Of Stereochemistry",
]


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Chemistry — chapter 1 "Matter and Its Purity" (OPENED by the
 * CHEMISTRY LANE RUN 1, 2026-11-29; CLOSED COMPLETE by RUNS 2-3,
 * 2026-11-30/2026-12-01 — the chemistry lane of the owner's 2026-11-29
 * physics+chemistry directive; the whole chapter as a six-seat swarm, one
 * lesson per seat, the twice-recycle-lost seat 1.2 re-authored green on
 * the first try in RUN 3 and bank-committed before all else).
 *
 * The six seats: 1.1 'The Classification' (fchem101 — 12/12 + 21/21); 1.2
 * 'The Particulate Nature of Matter' (fchem102 — 11/11 + 21/21, 7,105
 * words, the diffusion ring 59.4/40.6 cm pinned, the x1244 expansion
 * ladder, v_rms 515 m/s, latent heats 334/2257 with the 6.8x honesty);
 * 1.3 'Pure against Mixed' (fchem103 — 9/9 + 21/21); 1.4 'The Separation
 * Census' (fchem104 — 10/10 + 21/21); 1.5 'Properties Read' (fchem105 —
 * 9/9 + 21/21); 1.R 'Unit 1 Completion Review' (fchem1R — 9/9 + 21/21).
 *
 * THE PIN REGISTER: docs/research/fchem-ch01-wip (pin_check_fchem101.py
 * 65/65 GREEN before any prose; the six seat harnesses v-fchem101..1R all
 * ENGINE + PINS green). Engine law held: verify-first, every engine green
 * before assembly. The assembler keeps each seat's prefixed helpers
 * (fc1/fA..fcR/fR — no shared consts); the shipped lesson objects are
 * byte-pass-through from the parts. Ch.1's plannedLessons block was dropped
 * at this close: the five real planned titles folded as the written lessons
 * and the seven Drive-TOC leak lines trimmed (the HSS ch.4 precedent).
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'matter-and-purity',
  title: 'Matter and Its Purity',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonFchem101, lessonFchem102, lessonFchem103, lessonFchem104, lessonFchem105, lessonFchem1R],
}
""" % CHAPTER_SUMMARY


def build_ch01() -> str:
    blocks = []
    for part, lesson in zip(PARTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        # sanity: no duplicate helper/palette names across seats
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        blocks.append((part, preamble, body))
    out = [CHAPTER_HEAD]
    for _, preamble, _ in blocks:
        out.append(preamble.rstrip() + "\n\n")
    for _, _, body in blocks:
        out.append(body + "\n")
    out.append(CHAPTER_TAIL)
    return "".join(out)


# --------------------------------------------------------------------- JOB 2

VERIFY_SRC = """import { chapter1 } from '../src/data/library/books/chemistry/foundation-chemistry/ch-01'
import { lessonFchem101, lessonFchem102, lessonFchem103, lessonFchem104, lessonFchem105, lessonFchem1R } from '../src/data/library/books/chemistry/foundation-chemistry/ch-01'
import { foundationChemistry } from '../src/data/library/books/chemistry/foundation-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fchem1.ts — the chapter verifier for FOUNDATION CHEMISTRY
 * (book #1 of the Chemistry shelf), chapter 1 "Matter and Its Purity" —
 * CLOSED COMPLETE 6 of 6 (fchem101/102/103/104/105/1R; opened by the
 * CHEMISTRY LANE RUN 1, 2026-11-29, closed by RUNS 2-3, 2026-11-30/01).
 *
 *   (ENGINES)  the six wip engines re-run green (subprocess, exit 0):
 *              v-fchem101 12/12 + 21/21 · v-fchem102 11/11 + 21/21 ·
 *              v-fchem103 9/9 + 21/21 · v-fchem104 10/10 + 21/21 ·
 *              v-fchem105 9/9 + 21/21 · v-fchem1R 9/9 + 21/21
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census — the honest 6-of-6 shape, the
 *              book.ts integration, the whole-library no-collision laws.
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fchem1.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\\/$/, '')
const WIP = `${HERE}/../docs/research/fchem-ch01-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/foundation-chemistry/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/chemistry/foundation-chemistry/ch-01.ts`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

/* ------------------------------------------------------------------ */
/* (ENGINES) the six wip engines, re-run as subprocesses               */
/* ------------------------------------------------------------------ */
function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-fchem101 (ENGINE 12 + PINS 21)', 'v-fchem101.ts', 33],
    ['E2 v-fchem102 (ENGINE 11 + PINS 21)', 'v-fchem102.ts', 32],
    ['E3 v-fchem103 (ENGINE 9 + PINS 21)', 'v-fchem103.ts', 30],
    ['E4 v-fchem104 (ENGINE 10 + PINS 21)', 'v-fchem104.ts', 31],
    ['E5 v-fchem105 (ENGINE 9 + PINS 21)', 'v-fchem105.ts', 30],
    ['E6 v-fchem1R (ENGINE 9 + PINS 21)', 'v-fchem1R.ts', 30],
  ]
  for (const [id, file, expect] of seats) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], {
        encoding: 'utf-8', timeout: 120_000, stdio: ['ignore', 'pipe', 'pipe'],
      })
      const eng = [...out.matchAll(/ENGINE (\\d+)\\/(\\d+)/g)]
      const pin = [...out.matchAll(/PINS (\\d+)\\/(\\d+)/g)]
      const engOk = eng.length === 1 && eng[0][1] === eng[0][2]
      const pinOk = pin.length === 1 && pin[0][1] === pin[0][2]
      const total = (Number(eng[0]?.[2] ?? 0)) + (Number(pin[0]?.[2] ?? 0))
      ok = engOk && pinOk && total >= expect
      note = eng[0] && pin[0] ? `${eng[0][1]}/${eng[0][2]} + ${pin[0][1]}/${pin[0][2]}` : 'summary lines missing'
    } catch (e) {
      note = `engine run failed: ${(e as Error).message.slice(0, 80)}`
    }
    chk(id, ok, note)
  }
}

/* ------------------------------------------------------------------ */
/* (PASS-THROUGH) shipped == green parts                               */
/* ------------------------------------------------------------------ */
async function runPassThrough(): Promise<void> {
  const pairs: Array<[string, object, object]> = [
    ['PT1 lessonFchem101 shipped == part-fchem101', lessonFchem101, (await import(`${WIP}/part-fchem101.js`)).lessonFchem101],
    ['PT2 lessonFchem102 shipped == part-fchem102', lessonFchem102, (await import(`${WIP}/part-fchem102.js`)).lessonFchem102],
    ['PT3 lessonFchem103 shipped == part-fchem103', lessonFchem103, (await import(`${WIP}/part-fchem103.js`)).lessonFchem103],
    ['PT4 lessonFchem104 shipped == part-fchem104', lessonFchem104, (await import(`${WIP}/part-fchem104.js`)).lessonFchem104],
    ['PT5 lessonFchem105 shipped == part-fchem105', lessonFchem105, (await import(`${WIP}/part-fchem105.js`)).lessonFchem105],
    ['PT6 lessonFchem1R shipped == part-fchem1R', lessonFchem1R, (await import(`${WIP}/part-fchem1R.js`)).lessonFchem1R],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonFchem101, lessonFchem102, lessonFchem103, lessonFchem104, lessonFchem105, lessonFchem1R]

  // Z01 the chapter shape
  chk('Z01 chapter 1 shape: number/slug/title/status',
    chapter1.number === 1 && chapter1.slug === 'matter-and-purity' &&
    chapter1.title === 'Matter and Its Purity' && chapter1.status === 'complete')
  chk('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter1.lessons.length === 6 && !chapter1.plannedLessons)

  // Z02b the seven Drive-TOC leak lines are GONE from book.ts + ch-01.ts
  // (ASCII-anchored fragments; the sigma line matched on its literal \\u03c3 escape form)
  const leakLines = ['Interdisciplinary topics', 'Comparison Between AO', 'Comparison Between \\\\u03c3 and \\\\u03c0', 'A1.2 Logarithms', 'TO THE STUDENT', 'Isolation Of Metals', 'Principles Of Stereochemistry']
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CHSRC, 'utf-8')
  for (const line of leakLines) {
    chk(`Z02b leak line '${line}' absent from book.ts + ch-01.ts`, !bookSrc.includes(line) && !chSrc.includes(line))
  }
  // Z02c the five real planned titles folded (gone from book.ts plannedLessons)
  for (const line of ["'The Classification'", "'The Separation Census'", "'Pure against Mixed'", "'Properties Read'", "'The Particulate Nature of Matter'"]) {
    chk(`Z02c planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  // Z02d the remaining chapters' plannedLessons are INTACT (9 chapters, 2-10)
  const plannedCount = (bookSrc.match(/plannedLessons: \\[/g) ?? []).length
  chk('Z02d 9 remaining planned chapters in book.ts (2-10)', plannedCount === 9, `${plannedCount}`)

  // Z03 lesson identities (ids + numbers + titles)
  const ids = ['fchem-the-classification', 'fchem-particulate-nature', 'fchem-pure-against-mixed', 'fchem-separation-census', 'fchem-properties-read', 'fchem-unit-1-review']
  const numbers = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.R']
  const titles = ['The Classification', 'The Particulate Nature of Matter', 'Pure against Mixed', 'The Separation Census', 'Properties Read', 'Unit 1 Completion Review']
  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the fchem- prefix', ids.every((id) => id.startsWith('fchem-')))

  // Z04 word floors 6000 x5 + 4000 (the review seat)
  const floors = [6000, 6000, 6000, 6000, 6000, 4000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 34000', words.reduce((a, b) => a + b, 0) >= 34000, `${words.reduce((a, b) => a + b, 0)}`)

  // Z05 quiz keys pinned + pairwise distinct across the chapter
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[1, 3, 0, 2, 0], [3, 0, 2, 1, 3], [0, 2, 1, 3, 2], [2, 1, 3, 0, 1], [1, 0, 3, 2, 0], [0, 1, 3, 2, 1]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all six quiz keys pairwise distinct', pairDistinct)

  // Z06 the exercise census per lesson (6 questions, sets L1/L3/L5 x 2)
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

  // Z07 figures census (body 4/4/4/4/4/2, solution >= 1 each)
  const bodyFigs = [4, 4, 4, 4, 4, 2]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, solution ${sol} >= 1`,
      body >= bodyFigs[i] && sol >= 1, `body ${body}, sol ${sol}`)
  })

  // Z08 prerequisites chain (as ids)
  const preReqs: Array<[string, string[] | undefined, string[]]> = [
    ['1.1', undefined, []],
    ['1.2', ['fchem-the-classification'], ['fchem-the-classification']],
    ['1.3', ['fchem-the-classification', 'fchem-particulate-nature'], ['fchem-the-classification', 'fchem-particulate-nature']],
    ['1.4', ['fchem-pure-against-mixed'], ['fchem-pure-against-mixed']],
    ['1.5', ['fchem-pure-against-mixed', 'fchem-separation-census'], ['fchem-pure-against-mixed', 'fchem-separation-census']],
    ['1.R', ['fchem-the-classification', 'fchem-particulate-nature', 'fchem-pure-against-mixed', 'fchem-separation-census', 'fchem-properties-read'], ids.slice(0, 5)],
  ]
  preReqs.forEach(([num, expect], i) => {
    chk(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites ?? undefined) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  // every referenced prerequisite exists as a written lesson of this book
  const writtenIds = new Set(
    allBooks.filter((b) => b.id === 'foundation-chemistry')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    chk(`Z08b prerequisite ${pid} exists as a written lesson`, writtenIds.has(pid))
  }

  // Z09 sources keys per SOURCE_LOG (the four logged chemistry sources)
  const sources = [
    ['ncert-class9-matter-pure', 'ncert-class11-chem-u1'],
    ['ncert-class9-matter-pure', 'ncert-class11-chem-u1'],
    ['ncert-class9-matter-pure', 'ck12-colloids'],
    ['ncert-class9-matter-pure', 'wiki-solubility-table'],
    ['ncert-class9-matter-pure', 'ncert-class11-chem-u1'],
    ['ncert-class9-matter-pure', 'ncert-class11-chem-u1'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  // Z10 book.ts integration
  const book = allBooks.filter((b) => b.id === 'foundation-chemistry')[0]
  chk('Z10a book present with 10 chapters', book.chapters.length === 10)
  chk('Z10b book status in-progress', book.status === 'in-progress')
  chk('Z10c book ch.1 complete with our 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6 &&
    book.chapters[0].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10d chapters 2-10 still planned', book.chapters.slice(1).every((c) => c.status === 'planned'))

  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the six fchem ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z12 the vivid palette + no retired hexes, no blue/indigo strokes
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-01.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-01.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  // Z13 KaTeX escape law: no lone backslash-letter outside \\ and \\uXXXX
  const lone = (chSrc.match(/(?<!\\\\)\\\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\\\u')
  const badU = chSrc.match(/\\\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-01.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z14 the pin register + the assembler script are repo'd
  chk('Z14a pin_check_fchem101.py exists', existsSync(`${WIP}/pin_check_fchem101.py`))
  chk('Z14b assemble_fchem1.py exists', existsSync(`${HERE}/assemble_fchem1.py`))

  // Z15 the chapter carries the callout tones census (all five tones across the six seats)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (definition + exam + warn + insight + historical)',
    ['definition', 'exam', 'warn', 'insight', 'historical'].every((t) => tones.has(t)), [...tones].join(','))
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
async function main(): Promise<void> {
  console.log('=== (ENGINES) the six wip engines re-run ===')
  runEngines()
  console.log('\\n=== (PASS-THROUGH) shipped == green parts ===')
  await runPassThrough()
  console.log('\\n=== (Z) the CLOSED chapter census ===')
  runCensus()
  console.log('\\n' + '='.repeat(64))
  console.log(`VERIFY-BOOK-FCHEM1: ${PASS}/${PASS + FAIL}` + (FAIL === 0 ? '  --  ALL GREEN' : `  --  ${FAIL} FAIL`))
  if (FAIL > 0) {
    console.log('FAILING:', fails)
    process.exit(1)
  }
}

void main()
"""


# --------------------------------------------------------------------- JOB 3

def swap_book() -> None:
    book = READ(BOOK)
    # 1) the import (after the type import line) — idempotent on re-assembly
    if "import { chapter1 } from './ch-01'" not in book:
        assert "import type { Book, Chapter } from '../../../types'" in book, "book.ts lacks the type import"
        book = book.replace(
            "import type { Book, Chapter } from '../../../types'",
            "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'",
            1,
        )
    # 2) replace the inline planned ch.1 object (12 plannedLessons lines:
    #    5 real titles folded + 7 leak lines trimmed) with the shipped chapter
    m = re.search(
        r"  \{\n    number: 1,\n    slug: 'matter-and-purity',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter1,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the PLANNED block -> the runs-1-3 block)
    planned_left = len(re.findall(r"plannedLessons: \[", book))
    new_status = (
        " * STATUS: IN-PROGRESS (chemistry lane runs 1-3, 2026-11-29 — 2026-12-01) — ch.1 'Matter and\n"
        f" * Its Purity' COMPLETE (6 written lessons); chapters 2-10 planned (their plannedLessons\n"
        f" * blocks intact — {planned_left} of them; their own Drive-TOC leaks ride their own\n"
        " * step-(a) trims at their chapter opens). Lesson ids use the `fchem-` prefix (verified\n"
        " * unused across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: PLANNED \(Chemistry full-shelf planning pass, 2026-11-16\).*?existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    assert n == 1, f"STATUS refresh matched {n} times (expected 1)"
    # 4) the book-level status field: planned -> in-progress
    book, n2 = re.subn(
        r"  status: 'planned',\n  accent: \['#facc15', '#713f12'\],",
        "  status: 'in-progress',\n  accent: ['#facc15', '#713f12'],",
        book,
        count=1,
    )
    assert n2 == 1, f"book status refresh matched {n2} times (expected 1)"
    WRITE(BOOK, book)


def main() -> None:
    # JOB 1 — the chapter file
    ch01 = build_ch01()
    assert "export const chapter1: Chapter" in ch01
    assert ch01.count("kind: 'quiz'") == 6, ch01.count("kind: 'quiz'")
    assert ch01.count("kind: 'exercises'") == 6
    for leak in LEAK_FRAGMENTS:
        assert leak not in ch01, f"leak line in assembled chapter: {leak}"
    for title in PLANNED_TITLES_FOLDED:
        assert f"title: '{title}'" in ch01, f"folded title missing: {title}"
    WRITE(CH01, ch01)
    print(f"[JOB 1] wrote {CH01} ({len(ch01):,} bytes, {ch01.count(chr(10)):,} lines)")
    # JOB 2 — the chapter verifier
    assert "VERIFY-BOOK-FCHEM1" in VERIFY_SRC
    WRITE(VERIFY, VERIFY_SRC)
    print(f"[JOB 2] wrote {VERIFY} ({len(VERIFY_SRC):,} bytes)")
    # JOB 3 — the book swap
    swap_book()
    book = READ(BOOK)
    print("[JOB 3] book.ts swapped: chapter1 imported, ch.1 object replaced, STATUS refreshed, book in-progress")
    print(f"[census] chapter1 import present: {'import { chapter1 } from ' + chr(39) + './ch-01' + chr(39) in book}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")
    for leak in LEAK_FRAGMENTS:
        print(f"[census] leak line trimmed: {leak!r} -> {leak not in book}")


if __name__ == "__main__":
    main()
