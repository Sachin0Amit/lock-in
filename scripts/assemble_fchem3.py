#!/usr/bin/env python3
"""assemble_fchem3.py — the CHEMISTRY LANE RUN 5 assembler for the LockIn Library.

CLOSES FOUNDATION-CHEMISTRY chapter 3 'Atomic Structure at First Pass' COMPLETE:
builds ch-03.ts from the six wip parts (all six harnesses green: v-fchem301 8/8+25/25,
v-fchem302 9/9+25/25, v-fchem303 9/9+25/25, v-fchem304 8/8+25/25, v-fchem305 9/9+25/25,
v-fchem3R 7/7+25/25), builds scripts/verify-book-fchem3.ts (ENGINES + PASS-THROUGH +
the CLOSED 6-of-6 Z census), swaps book.ts's trimmed planned ch.3 object for the
shipped chapter3, refreshes the STATUS header (the five spine titles fold as the
written lessons 3.1-3.5 + 3.R; the THIRTEEN Drive-TOC leak lines were trimmed at the
chapter open — the RUN 5 step-(a) bank commit).

  JOB 1  build src/.../foundation-chemistry/ch-03.ts  (six lessons + chapter export)
  JOB 2  build scripts/verify-book-fchem3.ts          (ENGINES + PASS-THROUGH + Z)
  JOB 3  swap book.ts chapter3 + STATUS refresh (book stays in-progress)

Run:  cd /home/z/my-project && python3 scripts/assemble_fchem3.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
FCHEM = os.path.join(ROOT, "src/data/library/books/chemistry/foundation-chemistry")
WIP = os.path.join(ROOT, "docs/research/fchem-ch03-wip")
CH03 = os.path.join(FCHEM, "ch-03.ts")
BOOK = os.path.join(FCHEM, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-book-fchem3.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-fchem301.ts", "part-fchem302.ts", "part-fchem303.ts",
         "part-fchem304.ts", "part-fchem305.ts", "part-fchem3R.ts"]
LESSONS = ["lessonFchem301", "lessonFchem302", "lessonFchem303",
           "lessonFchem304", "lessonFchem305", "lessonFchem3R"]

SEEN: set = set()

CHAPTER_SUMMARY = (
    "From Dalton\\u2019s indivisible atom to Thomson\\u2019s plum pudding and Rutherford\\u2019s "
    "nuclear rescue; Bohr\\u2019s quantised orbits with the hydrogen spectrum explained at "
    "school depth; shells, subshells and the electron\\u2019s address; and isotopes with "
    "their honest arithmetic."
)

LEAK_FRAGMENTS = [
    "Screening or Shielding Effect of Inner Shell Electrons on the Valence Shell Electron",
    "Atomic Structure and Periodicity",
    "Properties of Cathode Rays",
    "Factors Affecting the Magnitude of Screening Effect",
    "Explanation of Heisenberg's Uncertainty Principle",
    "The Nature of the Nucleu",
    "What Does the Negative Electron Energy (En) Mean?",
    "Stability of Completely Filled and Half-filled Sub-shells",
]

PLANNED_TITLES_FOLDED = [
    "The Model Ladder",
    "Bohr and the Spectrum",
    "The Electron\u2019s Address",
    "Isotopes Counted",
    "The Bohr Model Worked and Its Limits",
]

RASTERS = [
    "fchem-3-1-models.webp",
    "fchem-3-2-prism.webp",
    "fchem-3-3-clouds.webp",
    "fchem-3-4-isotopes.webp",
    "fchem-3-5-motion.webp",
    "fchem-3R-bench.webp",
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
 * Foundation Chemistry — chapter 3 "Atomic Structure at First Pass"
 * (OPENED and CLOSED COMPLETE by the CHEMISTRY LANE RUN 5, 2026-12-02 —
 * the chemistry lane of the owner's 2026-11-29 physics+chemistry directive;
 * the whole chapter as a six-seat swarm, one lesson per seat, the four
 * empty-response seats relaunched fast-tier per the staged-seats law and
 * landed green on their relaunches).
 *
 * The six seats: 3.1 'The Model Ladder' (fchem301 — 8/8 + 25/25, 6,910
 * words); 3.2 'Bohr and the Spectrum' (fchem302 — 9/9 + 25/25, 6,990
 * words); 3.3 'The Electron's Address' (fchem303 — 9/9 + 25/25, 6,416
 * words); 3.4 'Isotopes Counted' (fchem304 — 8/8 + 25/25, 6,860 words);
 * 3.5 'The Bohr Model Worked and Its Limits' (fchem305 — 9/9 + 25/25,
 * 6,890 words); 3.R 'Unit 3 Completion Review' (fchem3R — 7/7 + 25/25,
 * 4,935 words) — ~39,000 chapter words.
 *
 * THE PIN REGISTER: docs/research/fchem-ch03-wip (pin_check_fchem3.py ALL
 * GREEN before any prose; the six seat harnesses v-fchem301..3R all ENGINE
 * + PINS green; the six AI rasters cleared the NO-WATERMARK GATE by
 * native-resolution inspection + VLM audit — the ch.2 debt-first riders ran
 * FIRST this run: the deferred e2e battery + the seven-raster VLM
 * adjudication, two real regeneration fixes banked). Engine law held:
 * verify-first, every engine green before assembly. The assembler keeps
 * each seat's prefixed helpers (fcA/fB3..fcR/fR3 — no shared consts); the
 * shipped lesson objects are byte-pass-through from the parts. Ch.3's
 * plannedLessons block was trimmed AT THE CHAPTER OPEN (the RUN 5 step-(a)
 * bank commit): the five real spine titles fold as the written lessons and
 * the THIRTEEN Drive-TOC leak lines were trimmed before any seat wrote.
 */

"""

CHAPTER_TAIL = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'atomic-structure-first-pass',
  title: 'Atomic Structure at First Pass',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonFchem301, lessonFchem302, lessonFchem303, lessonFchem304, lessonFchem305, lessonFchem3R],
}
""" % CHAPTER_SUMMARY


def build_ch03() -> str:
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
import { chapter3 } from '../src/data/library/books/chemistry/foundation-chemistry/ch-03'
import { lessonFchem301, lessonFchem302, lessonFchem303, lessonFchem304, lessonFchem305, lessonFchem3R } from '../src/data/library/books/chemistry/foundation-chemistry/ch-03'
import { foundationChemistry } from '../src/data/library/books/chemistry/foundation-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fchem3.ts — the chapter verifier for FOUNDATION CHEMISTRY
 * (book #1 of the Chemistry shelf), chapter 3 "Atomic Structure at First
 * Pass" — CLOSED COMPLETE 6 of 6 (fchem301/302/303/304/305/3R; opened and
 * closed by the CHEMISTRY LANE RUN 5, 2026-12-02).
 *
 *   (ENGINES)  the six wip engines re-run green (subprocess, exit 0):
 *              v-fchem301 8/8 + 25/25 · v-fchem302 9/9 + 25/25 ·
 *              v-fchem303 9/9 + 25/25 · v-fchem304 8/8 + 25/25 ·
 *              v-fchem305 9/9 + 25/25 · v-fchem3R 7/7 + 25/25
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census — the honest 6-of-6 shape, the
 *              book.ts integration, the whole-library no-collision laws,
 *              the raster gate (6 AI images on disk under
 *              public/figures/foundation-chemistry/).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fchem3.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\\/$/, '')
const WIP = `${HERE}/../docs/research/fchem-ch03-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/foundation-chemistry/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/chemistry/foundation-chemistry/ch-03.ts`
const FIGDIR = `${HERE}/../public/figures/foundation-chemistry`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

/* ------------------------------------------------------------------ */
/* (ENGINES) the six wip engines, re-run as subprocesses                */
/* ------------------------------------------------------------------ */
function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-fchem301 (ENGINE 8 + PINS 25)', 'v-fchem301.ts', 33],
    ['E2 v-fchem302 (ENGINE 9 + PINS 25)', 'v-fchem302.ts', 34],
    ['E3 v-fchem303 (ENGINE 9 + PINS 25)', 'v-fchem303.ts', 34],
    ['E4 v-fchem304 (ENGINE 8 + PINS 25)', 'v-fchem304.ts', 33],
    ['E5 v-fchem305 (ENGINE 9 + PINS 25)', 'v-fchem305.ts', 34],
    ['E6 v-fchem3R (ENGINE 7 + PINS 25)', 'v-fchem3R.ts', 32],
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
    ['PT1 lessonFchem301 shipped == part-fchem301', lessonFchem301, (await import(`${WIP}/part-fchem301.js`)).lessonFchem301],
    ['PT2 lessonFchem302 shipped == part-fchem302', lessonFchem302, (await import(`${WIP}/part-fchem302.js`)).lessonFchem302],
    ['PT3 lessonFchem303 shipped == part-fchem303', lessonFchem303, (await import(`${WIP}/part-fchem303.js`)).lessonFchem303],
    ['PT4 lessonFchem304 shipped == part-fchem304', lessonFchem304, (await import(`${WIP}/part-fchem304.js`)).lessonFchem304],
    ['PT5 lessonFchem305 shipped == part-fchem305', lessonFchem305, (await import(`${WIP}/part-fchem305.js`)).lessonFchem305],
    ['PT6 lessonFchem3R shipped == part-fchem3R', lessonFchem3R, (await import(`${WIP}/part-fchem3R.js`)).lessonFchem3R],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

/* ------------------------------------------------------------------ */
/* (Z) the CLOSED chapter census                                       */
/* ------------------------------------------------------------------ */
function runCensus(): void {
  const lessons = [lessonFchem301, lessonFchem302, lessonFchem303, lessonFchem304, lessonFchem305, lessonFchem3R]

  // Z01 the chapter shape
  chk('Z01 chapter 3 shape: number/slug/title/status',
    chapter3.number === 3 && chapter3.slug === 'atomic-structure-first-pass' &&
    chapter3.title === 'Atomic Structure at First Pass' && chapter3.status === 'complete')
  chk('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter3.lessons.length === 6 && !chapter3.plannedLessons)

  // Z02b the ch.3 Drive-TOC leak lines are GONE from book.ts + ch-03.ts
  const leakLines = ['Screening or Shielding Effect of Inner Shell Electrons on the Valence Shell Electron', 'Atomic Structure and Periodicity', 'Properties of Cathode Rays', 'Factors Affecting the Magnitude of Screening Effect', "Explanation of Heisenberg's Uncertainty Principle", 'The Nature of the Nucleu', 'What Does the Negative Electron Energy (En) Mean?', 'Stability of Completely Filled and Half-filled Sub-shells']
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CHSRC, 'utf-8')
  for (const line of leakLines) {
    chk(`Z02b leak line '${line}' absent from book.ts + ch-03.ts`, !bookSrc.includes(line) && !chSrc.includes(line))
  }
  // Z02c the five real planned titles folded (gone from book.ts plannedLessons)
  for (const line of ["'The Model Ladder'", "'Bohr and the Spectrum'", "'Isotopes Counted'", "'The Bohr Model Worked and Its Limits'"]) {
    chk(`Z02c planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  // Z02d the remaining chapters' plannedLessons are INTACT (7 chapters, 4-10)
  const plannedCount = (bookSrc.match(/plannedLessons: \\[/g) ?? []).length
  chk('Z02d 7 remaining planned chapters in book.ts (4-10)', plannedCount === 7, `${plannedCount}`)

  // Z03 lesson identities (ids + numbers + titles)
  const ids = ['fchem-model-ladder', 'fchem-bohr-spectrum', 'fchem-electron-address', 'fchem-isotopes-counted', 'fchem-bohr-limits', 'fchem-unit-3-review']
  const numbers = ['3.1', '3.2', '3.3', '3.4', '3.5', '3.R']
  const titles = ['The Model Ladder', 'Bohr and the Spectrum', 'The Electron\u2019s Address', 'Isotopes Counted', 'The Bohr Model Worked and Its Limits', 'Unit 3 Completion Review']
  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the fchem- prefix', ids.every((id) => id.startsWith('fchem-')))

  // Z04 word floors 6000 x5 + 4000 (the review seat)
  const floors = [6000, 6000, 6000, 6000, 6000, 4000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 36000', words.reduce((a, b) => a + b, 0) >= 36000, `${words.reduce((a, b) => a + b, 0)}`)

  // Z05 quiz keys pinned + pairwise distinct across the chapter
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[1, 2, 3, 0, 1], [3, 0, 1, 2, 3], [0, 2, 1, 3, 0], [2, 1, 0, 3, 2], [1, 3, 2, 0, 1], [0, 3, 1, 2, 0]]),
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

  // Z07 figures census (body SVG 3 x5 + 2 review, raster 1 each, solution >= 1 each)
  const bodyFigs = [3, 3, 3, 3, 3, 2]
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
  // the six raster FILES exist on disk (the no-watermark gate ran at capture time)
  const rasterFiles = ['fchem-3-1-models.webp', 'fchem-3-2-prism.webp', 'fchem-3-3-clouds.webp', 'fchem-3-4-isotopes.webp', 'fchem-3-5-motion.webp', 'fchem-3R-bench.webp']
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  // Z08 prerequisites chain (as ids)
  const preReqs: Array<[string, string[] | undefined]> = [
    ['3.1', ['fchem-particulate-nature', 'fchem-unit-discipline']],
    ['3.2', ['fchem-model-ladder']],
    ['3.3', ['fchem-bohr-spectrum']],
    ['3.4', ['fchem-model-ladder', 'fchem-mole-ledger']],
    ['3.5', ['fchem-bohr-spectrum']],
    ['3.R', ['fchem-model-ladder', 'fchem-bohr-spectrum', 'fchem-electron-address', 'fchem-isotopes-counted', 'fchem-bohr-limits']],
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
    ['ncert-class11-chem-u2', 'openstax-chem2e-ch6'],
    ['ncert-class11-chem-u2', 'openstax-chem2e-ch6'],
    ['ncert-class11-chem-u2', 'openstax-chem2e-ch6'],
    ['ncert-class9-atoms-molecules', 'ncert-class11-chem-u2'],
    ['ncert-class11-chem-u2', 'openstax-chem2e-ch6'],
    ['ncert-class11-chem-u2', 'openstax-chem2e-ch6'],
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
  chk('Z10d book ch.2 complete with 7 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 7 &&
    book.chapters[1].lessons.map((l) => l.id).join() === ['fchem-unit-discipline', 'fchem-combination-laws', 'fchem-mole-ledger', 'fchem-first-stoichiometry', 'fchem-concentration-ledger', 'fchem-reaction-census', 'fchem-unit-2-review'].join())
  chk('Z10e book ch.3 complete with our 6 lessons in order',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 6 &&
    book.chapters[2].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10f chapters 4-10 still planned', book.chapters.slice(3).every((c) => c.status === 'planned'))

  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the six fchem-3 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // Z12 the palette law: no retired hexes, no blue/indigo strokes
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-03.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-03.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  // Z13 KaTeX escape law: no lone backslash-letter outside \\\\ and \\\\uXXXX
  const lone = (chSrc.match(/(?<!\\\\)\\\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\\\u')
  const badU = chSrc.match(/\\\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-03.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  // Z14 the pin register + the assembler script are repo'd
  chk('Z14a pin_check_fchem3.py exists', existsSync(`${WIP}/pin_check_fchem3.py`))
  chk('Z14b assemble_fchem3.py exists', existsSync(`${HERE}/assemble_fchem3.py`))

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
  console.log(`VERIFY-BOOK-FCHEM3: ${PASS}/${PASS + FAIL}` + (FAIL === 0 ? '  --  ALL GREEN' : `  --  ${FAIL} FAIL`))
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
    # 1) the import (after the chapter2 import line) — idempotent on re-assembly
    if "import { chapter3 } from './ch-03'" not in book:
        assert "import { chapter2 } from './ch-02'" in book, "book.ts lacks the chapter2 import"
        book = book.replace(
            "import { chapter2 } from './ch-02'",
            "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'",
            1,
        )
    # 2) replace the trimmed planned ch.3 object (five plannedLessons lines kept at the
    #    step-(a) trim) with the shipped chapter
    m = re.search(
        r"  \{\n    number: 3,\n    slug: 'atomic-structure-first-pass',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter3,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment
    planned_left = len(re.findall(r"plannedLessons: \[", book))
    new_status = (
        " * STATUS: IN-PROGRESS (chemistry lane runs 1-5, 2026-11-29 — 2026-12-02) — ch.1 'Matter and\n"
        " * Its Purity' COMPLETE (6 written lessons); ch.2 'The Measurement Craft and the Mole'\n"
        " * COMPLETE (7 written lessons — the RUN 4 seven-seat swarm close); ch.3 'Atomic Structure\n"
        " * at First Pass' COMPLETE (6 written lessons — the RUN 5 six-seat swarm close; its\n"
        " * plannedLessons were trimmed AT THE CHAPTER OPEN to the honest five-title spine with the\n"
        " * THIRTEEN Drive-TOC leak lines trimmed, and the five real titles folded as the written\n"
        " * lessons 3.1-3.5 + 3.R);\n"
        f" * chapters 4-10 planned (their plannedLessons blocks intact — {planned_left} of them; their own\n"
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
    if n != 1:
        if "STATUS: IN-PROGRESS (chemistry lane runs 1-5, 2026-11-29 — 2026-12-02)" in book:
            print("[JOB 3] STATUS already refreshed (idempotent re-run) — skipped")
            return
        # tolerate a partial-status drift: fall back to a fresh full-regex on the first line
        book2, n2 = re.subn(
            r" \* STATUS: IN-PROGRESS \(chemistry lane runs 1-4.*?existing lesson ids\)\.",
            new_status.replace("\\", "\\\\"),
            book,
            count=1,
            flags=re.S,
        )
        assert n2 == 1, f"STATUS refresh matched {n}/{n2} times"
        book = book2
    WRITE(BOOK, book)


def main() -> None:
    # JOB 1 — the chapter file
    ch03 = build_ch03()
    assert "export const chapter3: Chapter" in ch03
    assert ch03.count("kind: 'quiz'") == 6, ch03.count("kind: 'quiz'")
    assert ch03.count("kind: 'exercises'") == 6
    assert ch03.count("kind: 'image'") == 6, ch03.count("kind: 'image'")
    for leak in LEAK_FRAGMENTS:
        assert leak not in ch03, f"leak line in assembled chapter: {leak}"
    for title in PLANNED_TITLES_FOLDED:
        raw = f"title: '{title}'"
        esc = title.replace("\u2019", "\\u2019")
        esc_form = f"title: '{esc}'"
        assert raw in ch03 or esc_form in ch03, f"folded title missing: {title}"
    for raster in RASTERS:
        assert raster in ch03, f"raster missing from assembled chapter: {raster}"
    WRITE(CH03, ch03)
    print(f"[JOB 1] wrote {CH03} ({len(ch03):,} bytes, {ch03.count(chr(10)):,} lines)")
    # JOB 2 — the chapter verifier
    assert "VERIFY-BOOK-FCHEM3" in VERIFY_SRC
    WRITE(VERIFY, VERIFY_SRC)
    print(f"[JOB 2] wrote {VERIFY} ({len(VERIFY_SRC):,} bytes)")
    # JOB 3 — swap book.ts
    swap_book()
    print(f"[JOB 3] book.ts swapped: chapter3 import + planned object folded + STATUS refreshed")


if __name__ == "__main__":
    main()
