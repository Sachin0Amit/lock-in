#!/usr/bin/env python3
"""assemble_fchem2.py — the CHEMISTRY LANE RUN 4 assembler for the LockIn Library.

CLOSES FOUNDATION-CHEMISTRY (book #1 of the Chemistry shelf) chapter 2
'The Measurement Craft and the Mole' COMPLETE: builds ch-02.ts from the seven
wip parts (all seven harnesses green orchestrator-side: v-fchem201 10/10 + 25/25,
v-fchem202 10/10 + 25/25, v-fchem203 11/11 + 25/25, v-fchem204 10/10 + 25/25,
v-fchem205 9/9 + 25/25, v-fchem206 9/9 + 25/25, v-fchem2R 7/7 + 25/25), builds
scripts/verify-book-fchem2.ts (the seven engines re-run + PASS-THROUGH + the
CLOSED 7-of-7 Z census), swaps book.ts's trimmed planned ch.2 object for the
shipped chapter2, refreshes the STATUS header (the six spine titles fold as the
written lessons 2.1-2.6 + 2.R; the THIRTEEN Drive-TOC leak lines were already
trimmed at the chapter open — the RUN 4 step-(a) bank commit).

  JOB 1  build src/.../foundation-chemistry/ch-02.ts  (seven lessons + chapter export)
  JOB 2  build scripts/verify-book-fchem2.ts          (ENGINES + PASS-THROUGH + Z)
  JOB 3  swap book.ts chapter2 + STATUS refresh (book stays in-progress)

Run:  cd /home/z/my-project && python3 scripts/assemble_fchem2.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
FCHEM = os.path.join(ROOT, "src/data/library/books/chemistry/foundation-chemistry")
WIP = os.path.join(ROOT, "docs/research/fchem-ch02-wip")
CH02 = os.path.join(FCHEM, "ch-02.ts")
BOOK = os.path.join(FCHEM, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-book-fchem2.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-fchem201.ts", "part-fchem202.ts", "part-fchem203.ts",
         "part-fchem204.ts", "part-fchem205.ts", "part-fchem206.ts",
         "part-fchem2R.ts"]
LESSONS = ["lessonFchem201", "lessonFchem202", "lessonFchem203",
           "lessonFchem204", "lessonFchem205", "lessonFchem206",
           "lessonFchem2R"]

SEEN: set = set()

CHAPTER_SUMMARY = (
    "Chemistry\\u2019s arithmetic engine: the unit discipline \\u2014 SI units, least counts, "
    "precision against accuracy, the significant-figure rules; the combination laws \\u2014 "
    "conservation, definite proportions, multiple proportions told as one story; the mole as "
    "the counting ledger with Avogadro\\u2019s number; first stoichiometry with the limiting "
    "reagent and the yield; the concentration family \\u2014 molarity, molality, mole fraction, "
    "normality, dilution; and the reaction census with the balancing craft."
)

LEAK_FRAGMENTS = [
    "The Amount of Chemical Change: Reaction Stoichiometry",
    "Balancing equations, empirical formulae",
    "Derived Units",
    "Important Features of Enthalpy",
    "A Note-able Achievement",
    "The Importance of Being cis",
    "Using organometallic reagents",
    "Some Basic Concepts in Chemistry",
    "Determination of Atomic Weights",
    "Reactivity 2.1",
    "Reactivity 2.3",
    "Chemical Energetics",
]

PLANNED_TITLES_FOLDED = [
    "The Unit Discipline",
    "The Combination Laws",
    "The Mole Ledger",
    "First Stoichiometry",
    "Molarity, Molality, Mole Fraction and Normality",
    "The Reaction Census: Types and Balancing",
]

RASTERS = [
    "fchem-2-1-balance.webp",
    "fchem-2-2-lavoisier.webp",
    "fchem-2-3-moles.webp",
    "fchem-2-4-magnesium.webp",
    "fchem-2-5-glassware.webp",
    "fchem-2-6-copper.webp",
    "fchem-2R-lab.webp",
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
 * Foundation Chemistry — chapter 2 "The Measurement Craft and the Mole"
 * (OPENED and CLOSED COMPLETE by the CHEMISTRY LANE RUN 4, 2026-12-01 —
 * the chemistry lane of the owner's 2026-11-29 physics+chemistry directive;
 * the whole chapter as a seven-seat swarm, one lesson per seat, the five
 * empty-response seats relaunched solo per the staged-seats law and landed
 * green on their relaunches).
 *
 * The seven seats: 2.1 'The Unit Discipline' (fchem201 — 10/10 + 25/25,
 * 6,929 words); 2.2 'The Combination Laws' (fchem202 — 10/10 + 25/25,
 * 6,910 words); 2.3 'The Mole Ledger' (fchem203 — 11/11 + 25/25, 6,920
 * words); 2.4 'First Stoichiometry' (fchem204 — 10/10 + 25/25, 6,796
 * words); 2.5 'Molarity, Molality, Mole Fraction and Normality'
 * (fchem205 — 9/9 + 25/25, 6,782 words); 2.6 'The Reaction Census: Types
 * and Balancing' (fchem206 — 9/9 + 25/25, 7,126 words); 2.R 'Unit 2
 * Completion Review' (fchem2R — 7/7 + 25/25, 4,650 words) — ~45,100
 * chapter words.
 *
 * THE PIN REGISTER: docs/research/fchem-ch02-wip (pin_check_fchem2.py
 * 65/65 GREEN before any prose; the seven seat harnesses v-fchem201..2R all
 * ENGINE + PINS green; the seven AI rasters cleared the NO-WATERMARK GATE
 * by inspection — one regeneration after the pseudo-text rejection on the
 * balance scene). Engine law held: verify-first, every engine green before
 * assembly. The assembler keeps each seat's prefixed helpers
 * (fcA/fB2..fcR/fR2 — no shared consts); the shipped lesson objects are
 * byte-pass-through from the parts. Ch.2's plannedLessons block was trimmed
 * AT THE CHAPTER OPEN (the RUN 4 step-(a) bank commit): the six real spine
 * titles fold as the written lessons and the THIRTEEN Drive-TOC leak lines
 * were trimmed before any seat wrote.
 */

"""

CHAPTER_TAIL = """
export const chapter2: Chapter = {
  number: 2,
  slug: 'measurement-and-mole',
  title: 'The Measurement Craft and the Mole',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonFchem201, lessonFchem202, lessonFchem203, lessonFchem204, lessonFchem205, lessonFchem206, lessonFchem2R],
}
""" % CHAPTER_SUMMARY


def build_ch02() -> str:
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
import { chapter2 } from '../src/data/library/books/chemistry/foundation-chemistry/ch-02'
import { lessonFchem201, lessonFchem202, lessonFchem203, lessonFchem204, lessonFchem205, lessonFchem206, lessonFchem2R } from '../src/data/library/books/chemistry/foundation-chemistry/ch-02'
import { foundationChemistry } from '../src/data/library/books/chemistry/foundation-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fchem2.ts — the chapter verifier for FOUNDATION CHEMISTRY
 * (book #1 of the Chemistry shelf), chapter 2 "The Measurement Craft and
 * the Mole" — CLOSED COMPLETE 7 of 7 (fchem201/202/203/204/205/206/2R;
 * opened and closed by the CHEMISTRY LANE RUN 4, 2026-12-01).
 *
 *   (ENGINES)  the seven wip engines re-run green (subprocess, exit 0):
 *              v-fchem201 10/10 + 25/25 · v-fchem202 10/10 + 25/25 ·
 *              v-fchem203 11/11 + 25/25 · v-fchem204 10/10 + 25/25 ·
 *              v-fchem205 9/9 + 25/25 · v-fchem206 9/9 + 25/25 ·
 *              v-fchem2R 7/7 + 25/25
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census — the honest 7-of-7 shape, the
 *              book.ts integration, the whole-library no-collision laws,
 *              the raster gate (7 AI images on disk under
 *              public/figures/foundation-chemistry/).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fchem2.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\\/$/, '')
const WIP = `${HERE}/../docs/research/fchem-ch02-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/foundation-chemistry/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/chemistry/foundation-chemistry/ch-02.ts`
const FIGDIR = `${HERE}/../public/figures/foundation-chemistry`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

/* ------------------------------------------------------------------ */
/* (ENGINES) the seven wip engines, re-run as subprocesses              */
/* ------------------------------------------------------------------ */
function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-fchem201 (ENGINE 10 + PINS 25)', 'v-fchem201.ts', 35],
    ['E2 v-fchem202 (ENGINE 10 + PINS 25)', 'v-fchem202.ts', 35],
    ['E3 v-fchem203 (ENGINE 11 + PINS 25)', 'v-fchem203.ts', 36],
    ['E4 v-fchem204 (ENGINE 10 + PINS 25)', 'v-fchem204.ts', 35],
    ['E5 v-fchem205 (ENGINE 9 + PINS 25)', 'v-fchem205.ts', 34],
    ['E6 v-fchem206 (ENGINE 9 + PINS 25)', 'v-fchem206.ts', 34],
    ['E7 v-fchem2R (ENGINE 7 + PINS 25)', 'v-fchem2R.ts', 32],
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
    ['PT1 lessonFchem201 shipped == part-fchem201', lessonFchem201, (await import(`${WIP}/part-fchem201.js`)).lessonFchem201],
    ['PT2 lessonFchem202 shipped == part-fchem202', lessonFchem202, (await import(`${WIP}/part-fchem202.js`)).lessonFchem202],
    ['PT3 lessonFchem203 shipped == part-fchem203', lessonFchem203, (await import(`${WIP}/part-fchem203.js`)).lessonFchem203],
    ['PT4 lessonFchem204 shipped == part-fchem204', lessonFchem204, (await import(`${WIP}/part-fchem204.js`)).lessonFchem204],
    ['PT5 lessonFchem205 shipped == part-fchem205', lessonFchem205, (await import(`${WIP}/part-fchem205.js`)).lessonFchem205],
    ['PT6 lessonFchem206 shipped == part-fchem206', lessonFchem206, (await import(`${WIP}/part-fchem206.js`)).lessonFchem206],
    ['PT7 lessonFchem2R shipped == part-fchem2R', lessonFchem2R, (await import(`${WIP}/part-fchem2R.js`)).lessonFchem2R],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonFchem201, lessonFchem202, lessonFchem203, lessonFchem204, lessonFchem205, lessonFchem206, lessonFchem2R]

  // Z01 the chapter shape
  chk('Z01 chapter 2 shape: number/slug/title/status',
    chapter2.number === 2 && chapter2.slug === 'measurement-and-mole' &&
    chapter2.title === 'The Measurement Craft and the Mole' && chapter2.status === 'complete')
  chk('Z02 chapter lessons = 7, plannedLessons gone (complete chapters carry none)',
    chapter2.lessons.length === 7 && !chapter2.plannedLessons)

  // Z02b the THIRTEEN Drive-TOC leak lines are GONE from book.ts + ch-02.ts
  const leakLines = ['The Amount of Chemical Change: Reaction Stoichiometry', 'Balancing equations, empirical formulae', 'Derived Units', 'Important Features of Enthalpy', 'A Note-able Achievement', 'The Importance of Being cis', 'Using organometallic reagents', 'Some Basic Concepts in Chemistry', 'Determination of Atomic Weights', 'Reactivity 2.1', 'Reactivity 2.3', 'Chemical Energetics']
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CHSRC, 'utf-8')
  for (const line of leakLines) {
    chk(`Z02b leak line '${line}' absent from book.ts + ch-02.ts`, !bookSrc.includes(line) && !chSrc.includes(line))
  }
  // Z02c the six real planned titles folded (gone from book.ts plannedLessons)
  for (const line of ["'The Unit Discipline'", "'The Combination Laws'", "'The Mole Ledger'", "'First Stoichiometry'", "'Molarity, Molality, Mole Fraction and Normality'", "'The Reaction Census: Types and Balancing'"]) {
    chk(`Z02c planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  // Z02d the remaining chapters' plannedLessons are INTACT (8 chapters, 3-10)
  const plannedCount = (bookSrc.match(/plannedLessons: \\[/g) ?? []).length
  chk('Z02d 8 remaining planned chapters in book.ts (3-10)', plannedCount === 8, `${plannedCount}`)

  // Z03 lesson identities (ids + numbers + titles)
  const ids = ['fchem-unit-discipline', 'fchem-combination-laws', 'fchem-mole-ledger', 'fchem-first-stoichiometry', 'fchem-concentration-ledger', 'fchem-reaction-census', 'fchem-unit-2-review']
  const numbers = ['2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.R']
  const titles = ['The Unit Discipline', 'The Combination Laws', 'The Mole Ledger', 'First Stoichiometry', 'Molarity, Molality, Mole Fraction and Normality', 'The Reaction Census: Types and Balancing', 'Unit 2 Completion Review']
  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the fchem- prefix', ids.every((id) => id.startsWith('fchem-')))

  // Z04 word floors 6000 x6 + 4000 (the review seat)
  const floors = [6000, 6000, 6000, 6000, 6000, 6000, 4000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 42000', words.reduce((a, b) => a + b, 0) >= 42000, `${words.reduce((a, b) => a + b, 0)}`)

  // Z05 quiz keys pinned + pairwise distinct across the chapter
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a seven quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[2, 0, 3, 1, 2], [0, 3, 1, 0, 3], [1, 2, 3, 2, 1], [3, 1, 0, 2, 3], [2, 3, 0, 1, 2], [1, 0, 2, 3, 0], [3, 2, 1, 3, 1]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all seven quiz keys pairwise distinct', pairDistinct)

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

  // Z07 figures census (body SVG 3 x6 + 2 review, solution >= 1 each, raster 1 each)
  const bodyFigs = [3, 3, 3, 3, 3, 3, 2]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    const imgs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'image' }> => b.kind === 'image').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, raster ${imgs} >= 1, solution ${sol} >= 1`,
      body >= bodyFigs[i] && imgs >= 1 && sol >= 1, `body ${body}, raster ${imgs}, sol ${sol}`)
    // every raster sits under the book's figure dir with an honest alt + caption
    for (const b of l.blocks) {
      if (b.kind === 'image') {
        chk(`Z07r.${i + 1} raster src under /figures/foundation-chemistry/ (${numbers[i]})`,
          b.src.startsWith('/figures/foundation-chemistry/') && b.alt.length >= 30 && b.caption.length >= 20, b.src)
      }
    }
  })
  // the seven raster FILES exist on disk (the no-watermark gate ran at capture time)
  const rasterFiles = ['fchem-2-1-balance.webp', 'fchem-2-2-lavoisier.webp', 'fchem-2-3-moles.webp', 'fchem-2-4-magnesium.webp', 'fchem-2-5-glassware.webp', 'fchem-2-6-copper.webp', 'fchem-2R-lab.webp']
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  // Z08 prerequisites chain (as ids)
  const preReqs: Array<[string, string[] | undefined]> = [
    ['2.1', ['fchem-properties-read']],
    ['2.2', ['fchem-particulate-nature', 'fchem-pure-against-mixed']],
    ['2.3', ['fchem-combination-laws']],
    ['2.4', ['fchem-mole-ledger']],
    ['2.5', ['fchem-mole-ledger']],
    ['2.6', ['fchem-first-stoichiometry']],
    ['2.R', ['fchem-unit-discipline', 'fchem-combination-laws', 'fchem-mole-ledger', 'fchem-first-stoichiometry', 'fchem-concentration-ledger', 'fchem-reaction-census']],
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

  // Z09 sources keys per SOURCE_LOG
  const sources = [
    ['ncert-class11-chem-u1', 'nist-si-units'],
    ['ncert-class9-atoms-molecules', 'ncert-class11-chem-u1'],
    ['ncert-class9-atoms-molecules', 'ncert-class11-chem-u1'],
    ['ncert-class11-chem-u1', 'libretexts-stoichiometry'],
    ['ncert-class11-chem-u1', 'libretexts-solutions'],
    ['ncert-class9-atoms-molecules', 'ncert-class11-chem-u1'],
    ['ncert-class11-chem-u1', 'ncert-class9-atoms-molecules'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  // Z10 book.ts integration
  const book = allBooks.filter((b) => b.id === 'foundation-chemistry')[0]
  chk('Z10a book present with 10 chapters', book.chapters.length === 10)
  chk('Z10b book status in-progress', book.status === 'in-progress')
  chk('Z10c book ch.1 complete with 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6 &&
    book.chapters[0].lessons.map((l) => l.id).join() === ['fchem-the-classification', 'fchem-particulate-nature', 'fchem-pure-against-mixed', 'fchem-separation-census', 'fchem-properties-read', 'fchem-unit-1-review'].join())
  chk('Z10d book ch.2 complete with our 7 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 7 &&
    book.chapters[1].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10e chapters 3-10 still planned', book.chapters.slice(2).every((c) => c.status === 'planned'))

  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the seven fchem-2 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z12 the vivid palette + no retired hexes, no blue/indigo strokes
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-02.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-02.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  // Z13 KaTeX escape law: no lone backslash-letter outside \\\\ and \\\\uXXXX
  const lone = (chSrc.match(/(?<!\\\\)\\\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\\\u')
  const badU = chSrc.match(/\\\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-02.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z14 the pin register + the assembler script are repo'd
  chk('Z14a pin_check_fchem2.py exists', existsSync(`${WIP}/pin_check_fchem2.py`))
  chk('Z14b assemble_fchem2.py exists', existsSync(`${HERE}/assemble_fchem2.py`))

  // Z15 the chapter carries the callout tones census (all five tones across the seven seats)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (definition + exam + warn + insight + historical)',
    ['definition', 'exam', 'warn', 'insight', 'historical'].every((t) => tones.has(t)), [...tones].join(','))
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
async function main(): Promise<void> {
  console.log('=== (ENGINES) the seven wip engines re-run ===')
  runEngines()
  console.log('\\n=== (PASS-THROUGH) shipped == green parts ===')
  await runPassThrough()
  console.log('\\n=== (Z) the CLOSED chapter census ===')
  runCensus()
  console.log('\\n' + '='.repeat(64))
  console.log(`VERIFY-BOOK-FCHEM2: ${PASS}/${PASS + FAIL}` + (FAIL === 0 ? '  --  ALL GREEN' : `  --  ${FAIL} FAIL`))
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
    # 1) the import (after the chapter1 import line) — idempotent on re-assembly
    if "import { chapter2 } from './ch-02'" not in book:
        assert "import { chapter1 } from './ch-01'" in book, "book.ts lacks the chapter1 import"
        book = book.replace(
            "import { chapter1 } from './ch-01'",
            "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'",
            1,
        )
    # 2) replace the trimmed planned ch.2 object (six plannedLessons lines kept at the
    #    step-(a) trim) with the shipped chapter
    m = re.search(
        r"  \{\n    number: 2,\n    slug: 'measurement-and-mole',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter2,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the runs-1-4 block -> the runs-1-4 close block)
    planned_left = len(re.findall(r"plannedLessons: \[", book))
    new_status = (
        " * STATUS: IN-PROGRESS (chemistry lane runs 1-4, 2026-11-29 — 2026-12-01) — ch.1 'Matter and\n"
        " * Its Purity' COMPLETE (6 written lessons); ch.2 'The Measurement Craft and the Mole'\n"
        " * COMPLETE (7 written lessons — the RUN 4 seven-seat swarm close; its plannedLessons were\n"
        " * trimmed AT THE CHAPTER OPEN to the honest six-title spine with the THIRTEEN Drive-TOC leak\n"
        " * lines trimmed, and the six real titles folded as the written lessons 2.1-2.6 + 2.R);\n"
        f" * chapters 3-10 planned (their plannedLessons blocks intact — {planned_left} of them; their own\n"
        " * Drive-TOC leaks ride their own step-(a) trims at their chapter opens). Lesson ids use the\n"
        " * `fchem-` prefix (verified unused across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(chemistry lane runs 1-4, 2026-11-29 — 2026-12-01\).*?existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    assert n == 1, f"STATUS refresh matched {n} times (expected 1)"
    WRITE(BOOK, book)


def main() -> None:
    # JOB 1 — the chapter file
    ch02 = build_ch02()
    assert "export const chapter2: Chapter" in ch02
    assert ch02.count("kind: 'quiz'") == 7, ch02.count("kind: 'quiz'")
    assert ch02.count("kind: 'exercises'") == 7
    assert ch02.count("kind: 'image'") == 7, ch02.count("kind: 'image'")
    for leak in LEAK_FRAGMENTS:
        assert leak not in ch02, f"leak line in assembled chapter: {leak}"
    for title in PLANNED_TITLES_FOLDED:
        assert f"title: '{title}'" in ch02, f"folded title missing: {title}"
    for raster in RASTERS:
        assert raster in ch02, f"raster missing from assembled chapter: {raster}"
    WRITE(CH02, ch02)
    print(f"[JOB 1] wrote {CH02} ({len(ch02):,} bytes, {ch02.count(chr(10)):,} lines)")
    # JOB 2 — the chapter verifier
    assert "VERIFY-BOOK-FCHEM2" in VERIFY_SRC
    WRITE(VERIFY, VERIFY_SRC)
    print(f"[JOB 2] wrote {VERIFY} ({len(VERIFY_SRC):,} bytes)")
    # JOB 3 — the book swap
    swap_book()
    book = READ(BOOK)
    print("[JOB 3] book.ts swapped: chapter2 imported, ch.2 object replaced, STATUS refreshed")
    print(f"[census] chapter2 import present: {'import { chapter2 } from ' + chr(39) + './ch-02' + chr(39) in book}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")
    for leak in LEAK_FRAGMENTS:
        print(f"[census] leak line absent: {leak!r} -> {leak not in book}")


if __name__ == "__main__":
    main()
