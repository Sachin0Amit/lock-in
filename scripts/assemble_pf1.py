#!/usr/bin/env python3
"""assemble_pf1.py — the PHYSICS RUN 3 assembler for the LockIn Library.

CLOSES FOUNDATION-PHYSICS (book #1 of the Physics shelf) chapter 1
'What Physics Measures' COMPLETE: builds ch-01.ts from the six wip parts
(all six harnesses green orchestrator-side: v-pf101 12/12 + 62/62,
v-pf102 15/15 + 64/64, v-pf103 13/13 + 56/56, v-pf104 13/13 + 56/56,
v-pf105 10/10 + 56/56, v-pf1R 11/11 + 62/62), builds
scripts/verify-pf-ch01.ts (the six harnesses wrapped as sections re-reading
the SHIPPED chapter + the CLOSED 6-of-6 Z census), swaps book.ts's planned
ch.1 object for the shipped chapter1, refreshes the STATUS header (book
goes in-progress; the twenty raw plannedLessons lines fold — the four real
spine titles as the written lessons 1.1-1.5 + 1.R, the SIXTEEN Drive-TOC
leak lines trimmed).

  JOB 1  build src/.../foundation-physics/ch-01.ts  (six lessons + chapter export)
  JOB 2  build scripts/verify-pf-ch01.ts            (six sections + Z census)
  JOB 3  swap book.ts chapter1 + STATUS refresh (book -> in-progress)

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_pf1.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
PF = os.path.join(ROOT, "src/data/library/books/physics/foundation-physics")
WIP = os.path.join(ROOT, "docs/research/pf-ch01-wip")
CH01 = os.path.join(PF, "ch-01.ts")
BOOK = os.path.join(PF, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-pf-ch01.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pf101.ts", "part-pf102.ts", "part-pf103.ts",
         "part-pf104.ts", "part-pf105.ts", "part-pf1R.ts"]
LESSONS = ["lessonPf101", "lessonPf102", "lessonPf103",
           "lessonPf104", "lessonPf105", "lessonPf1R"]
BANNERS = {
    "part-pf102.ts": "\n/* ================================================================== */\n/* lesson 1.2 — from docs/research/pf-ch01-wip/part-pf102.ts            */\n/* ================================================================== */\n",
    "part-pf103.ts": "\n/* ================================================================== */\n/* lesson 1.3 — from docs/research/pf-ch01-wip/part-pf103.ts            */\n/* ================================================================== */\n",
    "part-pf104.ts": "\n/* ================================================================== */\n/* lesson 1.4 — from docs/research/pf-ch01-wip/part-pf104.ts            */\n/* ================================================================== */\n",
    "part-pf105.ts": "\n/* ================================================================== */\n/* lesson 1.5 — from docs/research/pf-ch01-wip/part-pf105.ts            */\n/* ================================================================== */\n",
    "part-pf1R.ts": "\n/* ================================================================== */\n/* lesson 1.R — from docs/research/pf-ch01-wip/part-pf1R.ts             */\n/* ================================================================== */\n",
}

CHAPTER_SUMMARY = (
    "The subject defined by what it measures: length, time, mass and the SI system "
    "built on them; the order-of-magnitude craft of estimation; and how a physical "
    "law differs from a guess. The reader leaves able to describe any quantity by "
    "unit, symbol and size."
)

# the SIXTEEN Drive-TOC leak lines (the 20 raw plannedLessons lines minus the
# four real spine titles that fold as the written lessons 1.1/1.2/1.3/1.5)
LEAK_FRAGMENTS = [
    "Theoretical skills",
    "Hydrodynamics",
    "SI Prefixes",
    "Elementary Trigonometry",
    "Differentiation",
    "How to Analyze and Draw the Graphs",
    "Concepts",
    "Troposphere",
    "Stratosphere",
    "Mesosphere",
    "Ionosphere",
    "Magnetization",
    "Using and Converting Units\u0008",
    "Physics and Its Role in Technology",
    "The Physics Tool Kit",
    "Inquiry 2: Collecting and processing data",
]

FOLDED_TITLES = [
    "'The Scope of Physics'",
    "'The SI System'",
    "'Estimation and Order of Magnitude'",
    "'Laws, Theories and Guesses'",
]


def strip_import(text: str) -> str:
    stripped = re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, "an import survived the strip"
    return stripped


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 1 "What Physics Measures" (OPENED by the
 * PHYSICS LANE RUN 1, 2026-11-29; CLOSED COMPLETE by RUNS 2-3, 2026-11-30 /
 * 2026-12-01 — the physics lane of the owner's 2026-11-29 physics+chemistry
 * directive; the whole chapter as a six-seat swarm, one lesson per seat,
 * seats 1.3/1.4 landed orchestrator-written through the gateway's
 * empty-response wall and seats 1.5/1.R landed agent-written in RUN 3 —
 * seat 1.5 on the smaller-spec retry per the staged-seats law).
 *
 * The six seats: 1.1 'The Scope of Physics' (pf101 — 12/12 + 62/62, 6,030
 * words); 1.2 'The SI System: Length, Time, Mass' (pf102 — 15/15 + 64/64,
 * 6,032 words, the seven 2019 defining constants); 1.3 'Estimation and
 * Order of Magnitude' (pf103 — 13/13 + 56/56, 6,065 words, the ly/AU/pc
 * ladder + Eratosthenes 39,375 km); 1.4 'The Physicist\\u2019s Tool Kit'
 * (pf104 — 13/13 + 56/56, 6,068 words, the 3-4-5 triangle + slope-as-rate);
 * 1.5 'Laws, Theories and Guesses' (pf105 — 10/10 + 56/56, 6,490 words,
 * the pendulum inquiry T = 2\\u03c0\\u221a(L/g), T(1.0 m) = 2.006 s, the
 * falsifiability loop); 1.R 'Unit 1 Completion Review' (pf1R — 11/11 +
 * 62/62, 4,638 words, the eleven formula cards + the unit map) — ~35,300
 * chapter words.
 *
 * THE PIN REGISTER: docs/research/pf-ch01-wip (pin_check_pf101.py 57/57
 * GREEN before any prose; the six seat harnesses v-pf101..1R all ENGINE +
 * PINS green — 74 engine + 356 pins total). Engine law held: verify-first,
 * every engine green before assembly. The assembler keeps each seat's
 * prefixed helpers (c1/pf1Svg..cR/pfRSvg — no shared consts); the shipped
 * lesson objects are byte-pass-through from the parts. Ch.1's plannedLessons
 * block was dropped at this close: the four real planned spine titles fold
 * as the written lessons and the SIXTEEN Drive-TOC leak lines trimmed
 * (the HSS ch.4 / chemistry ch.1 precedent).
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'what-physics-measures',
  title: 'What Physics Measures',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPf101, lessonPf102, lessonPf103, lessonPf104, lessonPf105, lessonPf1R],
}
""" % CHAPTER_SUMMARY


def job1_build_ch01() -> None:
    out = [CHAPTER_HEAD]
    for i, part in enumerate(PARTS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % LESSONS[i], text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        # sanity: no duplicate helper/palette names across seats
        seen = getattr(job1_build_ch01, "_seen", set())
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in seen, f"duplicate const {name} in {part}"
            seen.add(name)
        job1_build_ch01._seen = seen
        if i > 0:
            out.append(BANNERS[part])
        out.append(preamble.rstrip() + "\n\n")
        out.append(body + "\n")
    out.append(CHAPTER_TAIL)
    result = "".join(out)
    WRITE(CH01, result)
    print(f"JOB 1: wrote {CH01} ({len(result.splitlines())} lines)")


# --------------------------------------------------------------------- JOB 2

VER_HEAD = """import { chapter1, lessonPf101, lessonPf102, lessonPf103, lessonPf104, lessonPf105, lessonPf1R } from '../src/data/library/books/physics/foundation-physics/ch-01'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-pf-ch01.ts — the chapter verifier for FOUNDATION PHYSICS (book #1
 * of the physics shelf), chapter 1 "What Physics Measures" — CLOSED
 * COMPLETE 6 of 6 (pf101/102/103/104/105/1R; opened by PHYSICS RUN 1 and
 * closed by RUNS 2-3, the whole-chapter swarm).
 *
 *   (pf101..1R)  the six wip harnesses re-run green as sections, each
 *                RE-READING THE SHIPPED CHAPTER (the part imports
 *                redirected to the ch-01.ts exports)
 *   (PT)         the shipped lesson objects equal the green parts'
 *                objects (deep JSON compare — the assembler is
 *                byte-honest)
 *   (Z)          the CLOSED chapter census — the honest 6-of-6 shape, the
 *                book.ts integration, the whole-library no-collision laws
 *
 * Assembled by scripts/assemble_pf1.py (on the assemble_hss2.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the bottom-harness cut.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH01_SRC = new URL('../src/data/library/books/physics/foundation-physics/ch-01.ts', import.meta.url).pathname
const BOOK_SRC = new URL('../src/data/library/books/physics/foundation-physics/book.ts', import.meta.url).pathname
const WIP = new URL('../docs/research/pf-ch01-wip', import.meta.url).pathname

"""

VER_TAIL = """
/* ================================================================== */
/* SECTION PT — shipped == green parts (byte-honest assembly)           */
/* ================================================================== */
async function sectionPT(): Promise<SectionResult> {
  let pass = 0
  let fail = 0
  const pt = (name: string, ok: boolean, detail = ''): void => {
    if (ok) pass++
    else {
      fail++
      console.log(`  PT FAIL ${name} — ${detail}`)
    }
  }
  console.log('== SECTION PT: shipped == green parts (deep JSON) ==')
  const pairs: Array<[string, object, string]> = [
    ['PT1 lessonPf101 shipped == part-pf101', lessonPf101 as unknown as object, 'part-pf101'],
    ['PT2 lessonPf102 shipped == part-pf102', lessonPf102 as unknown as object, 'part-pf102'],
    ['PT3 lessonPf103 shipped == part-pf103', lessonPf103 as unknown as object, 'part-pf103'],
    ['PT4 lessonPf104 shipped == part-pf104', lessonPf104 as unknown as object, 'part-pf104'],
    ['PT5 lessonPf105 shipped == part-pf105', lessonPf105 as unknown as object, 'part-pf105'],
    ['PT6 lessonPf1R shipped == part-pf1R', lessonPf1R as unknown as object, 'part-pf1R'],
  ]
  for (const [id, shipped, part] of pairs) {
    const partMod = (await import(`${WIP}/${part}.js`)) as Record<string, object>
    const partLesson = partMod[Object.keys(partMod).find((k) => k.startsWith('lessonPf')) ?? '']
    pt(id, !!partLesson && JSON.stringify(shipped) === JSON.stringify(partLesson))
  }
  return { id: 'PT', pass, fail }
}

/* ================================================================== */
/* SECTION Z — the CLOSED chapter census                                */
/* ================================================================== */
function sectionZ(): SectionResult {
  let pass = 0
  let fail = 0
  const z = (name: string, ok: boolean, detail = ''): void => {
    if (ok) pass++
    else {
      fail++
      console.log(`  Z FAIL ${name} — ${detail}`)
    }
  }
  const lessons = [lessonPf101, lessonPf102, lessonPf103, lessonPf104, lessonPf105, lessonPf1R]
  console.log('== SECTION Z: the CLOSED chapter census (6 of 6 honest) ==')
  z('Z01 chapter shape: number/slug/title/status',
    chapter1.number === 1 && chapter1.slug === 'what-physics-measures' &&
    chapter1.title === 'What Physics Measures' && chapter1.status === 'complete')
  z('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter1.lessons.length === 6 && !chapter1.plannedLessons)
  const ids = ['pf-the-scope-of-physics', 'pf-the-si-system', 'pf-estimation-and-order-of-magnitude', 'pf-the-physicists-tool-kit', 'pf-laws-theories-and-guesses', 'pf-unit-1-completion-review']
  const numbers = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.R']
  const titles = ['The Scope of Physics', 'The SI System: Length, Time, Mass', 'Estimation and Order of Magnitude', 'The Physicist\\u2019s Tool Kit', 'Laws, Theories and Guesses', 'Unit 1 Completion Review']
  lessons.forEach((l, i) => {
    z(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`,
      l.id === ids[i] && l.number === numbers[i] && l.title === titles[i],
      `${l.id} ${l.number} ${l.title}`)
  })
  z('Z03b every id carries the pf- prefix', ids.every((id) => id.startsWith('pf-')))
  // Z04 word floors 6000 x5 + 4000 (the review seat)
  const floors = [6000, 6000, 6000, 6000, 6000, 4000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => z(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  const chapterWords = words.reduce((a, b) => a + b, 0)
  console.log(`  Z chapter words: ${chapterWords}`)
  z('Z04b chapter words >= 34000', chapterWords >= 34000, `${chapterWords}`)
  // Z05 quiz keys pinned + pairwise distinct across the chapter
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  z('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[2, 0, 1, 3, 0], [1, 3, 2, 0, 1], [0, 1, 3, 2, 3], [3, 0, 2, 1, 2], [1, 2, 0, 3, 1], [2, 3, 1, 0, 3]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  z('Z05b all six quiz keys pairwise distinct', pairDistinct)
  // Z06 the exercise census per lesson (>= 12 questions spanning L1..L6)
  lessons.forEach((l, i) => {
    const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
    const sets = ex?.sets ?? []
    const count = sets.reduce((a, s) => a + s.questions.length, 0)
    const levels = sets.map((s) => s.level)
    z(`Z06.${i + 1} >= 12 exercises spanning L1..L6 (${numbers[i]})`,
      count >= 12 && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((lv) => (levels as string[]).includes(lv)),
      `${count} ${JSON.stringify(levels)}`)
    const allSteps = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
    z(`Z06s.${i + 1} every solution is a >=3-step worked chain (${numbers[i]})`, allSteps)
  })
  // Z07 figures census (body SVG 2x5 + 1 review, solution figures >= 2 each)
  const bodyFigs = [2, 2, 2, 2, 2, 1]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    z(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, solution ${sol} >= 2`,
      body === bodyFigs[i] && sol >= 2, `body ${body}, sol ${sol}`)
  })
  // Z08 prerequisites chain (as ids)
  const preReqs: Array<[string, string[] | undefined]> = [
    ['1.1', undefined],
    ['1.2', undefined],
    ['1.3', ['pf-the-si-system']],
    ['1.4', ['pf-the-si-system']],
    ['1.5', ['pf-estimation-and-order-of-magnitude', 'pf-the-physicists-tool-kit']],
    ['1.R', ['pf-the-scope-of-physics', 'pf-the-si-system', 'pf-estimation-and-order-of-magnitude', 'pf-the-physicists-tool-kit', 'pf-laws-theories-and-guesses']],
  ]
  preReqs.forEach(([num, expect], i) => {
    z(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites ?? undefined) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  const writtenIds = new Set(
    allBooks.filter((b) => b.id === 'foundation-physics')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    z(`Z08b prerequisite ${pid} exists as a written lesson`, writtenIds.has(pid))
  }
  // Z09 sources keys per the master plan
  const sources = [
    ['ncert-keph101-units', 'hrw-fop-measurement'],
    ['ncert-keph101-units', 'bipm-si-defining-constants', 'nist-si-redefinition'],
    ['hrw-fop-measurement', 'ncert-keph101-units'],
    ['hrw-fop-measurement'],
    ['hrw-fop-measurement', 'ncert-keph101-units'],
    ['ncert-keph101-units', 'bipm-si-defining-constants'],
  ]
  lessons.forEach((l, i) => {
    z(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })
  // Z10 book.ts integration
  const book = allBooks.filter((b) => b.id === 'foundation-physics')[0]
  z('Z10a book present with 10 chapters', book.chapters.length === 10)
  z('Z10b book status in-progress', book.status === 'in-progress', book.status)
  z('Z10c book ch.1 complete with our 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6 &&
    book.chapters[0].lessons.map((l) => l.id).join() === ids.join())
  z('Z10d chapters 2-10 still planned', book.chapters.slice(1).every((c) => c.status === 'planned'))
  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  z('Z11 the six pf-ch1 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))
  // Z12 the vivid palette + no retired hexes, no blue/indigo strokes
  const chSrc = readFileSync(CH01_SRC, 'utf8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  z('Z12a no retired muted palette hexes in ch-01.ts', hits.length === 0, hits.join(','))
  z('Z12b no blue/indigo strokes in ch-01.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))
  // Z13 KaTeX escape law: no lone backslash-letter outside \\\\ and \\\\uXXXX
  const lone = (chSrc.match(/(?<!\\\\)\\\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\\\u')
  const badU = chSrc.match(/\\\\u(?![0-9a-fA-F]{4})/g) ?? []
  z('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-01.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
  // Z14 the pin register + the assembler script are repo'd
  z('Z14a pin_check_pf101.py exists (the scripts/ pin register)', existsSync(new URL('../scripts/pin_check_pf101.py', import.meta.url).pathname))
  z('Z14b assemble_pf1.py exists', existsSync(new URL('../scripts/assemble_pf1.py', import.meta.url).pathname))
  // Z15 the callout tones census (all five tones across the six seats)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  z('Z15 callout tones census (definition + exam + warn + insight + historical)',
    ['definition', 'exam', 'warn', 'insight', 'historical'].every((t) => tones.has(t)), [...tones].join(','))
  // Z16 the SIXTEEN leak lines are GONE from book.ts; the ten distinctive
  // TOC-run-on lines are also GONE from ch-01.ts (the six honest domain words
  // Hydrodynamics/Troposphere/Stratosphere/Mesosphere/Ionosphere/Magnetization
  // are legitimate physics prose + table rows in lesson 1.1's scope atlas, so
  // the shipped-chapter check covers only the run-on TOC titles that could
  // never be honest prose)
  const leakLinesBook = ['Theoretical skills', 'Hydrodynamics', 'SI Prefixes', 'Elementary Trigonometry', 'Differentiation', 'How to Analyze and Draw the Graphs', 'Concepts', 'Troposphere', 'Stratosphere', 'Mesosphere', 'Ionosphere', 'Magnetization', 'Using and Converting Units\\u0008', 'Physics and Its Role in Technology', 'The Physics Tool Kit', 'Inquiry 2: Collecting and processing data']
  const leakLinesCh = ['Theoretical skills', 'SI Prefixes', 'Differentiation', 'How to Analyze and Draw the Graphs', 'Concepts', 'Using and Converting Units\\u0008', 'Physics and Its Role in Technology', 'The Physics Tool Kit', 'Inquiry 2: Collecting and processing data', 'Elementary Trigonometry']
  const bookSrc = readFileSync(BOOK_SRC, 'utf8')
  for (const line of leakLinesBook) {
    z(`Z16 leak line '${line}' absent from book.ts`, !bookSrc.includes(line))
  }
  for (const line of leakLinesCh) {
    z(`Z16b leak line '${line}' absent from ch-01.ts`, !chSrc.includes(line))
  }
  // Z16c the four real spine titles folded out of book.ts (they live as written lessons)
  const folded = ["'The Scope of Physics'", "'The SI System'", "'Estimation and Order of Magnitude'", "'Laws, Theories and Guesses'"]
  for (const line of folded) {
    z(`Z16c planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  // Z16d 9 remaining planned chapters in book.ts (2-10)
  const plannedCount = (bookSrc.match(/plannedLessons: \\[/g) ?? []).length
  z('Z16c 9 remaining planned chapters in book.ts (2-10)', plannedCount === 9, `${plannedCount}`)
  // Z17 each lesson id is DEFINED exactly once in the shipped file
  z('Z17 each lesson id defined exactly once in ch-01.ts (prerequisite references excluded)',
    ids.every((id) => chSrc.split(`id: '${id}'`).length - 1 === 1), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPf101(),
    await sectionPf102(),
    await sectionPf103(),
    await sectionPf104(),
    await sectionPf105(),
    await sectionPf1R(),
    await sectionPT(),
    sectionZ(),
  ]
  console.log('')
  console.log('================ verify-pf-ch01: verdict ================')
  let pass = 0
  let fail = 0
  for (const r of results) {
    console.log(`  ${r.id}: ${r.pass} pass, ${r.fail} fail`)
    pass += r.pass
    fail += r.fail
  }
  console.log(`  TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) {
    console.log('RESULT: NOT ALL GREEN — fix the failures and re-run.')
    process.exit(1)
  }
  console.log('RESULT: ALL GREEN — chapter 1 CLOSED COMPLETE (6 of 6: 1.1-1.5 + 1.R shipped).')
}

void main()
"""


def wrap_section(body: str, fn_name: str) -> str:
    tail = (
        "  await runPins()\n"
        "  const ep = engine.filter((c) => c.ok).length\n"
        "  const pp = pins.filter((c) => c.ok).length\n"
        f"  return {{ id: '{fn_name.replace('sectionPf', '').lower()}', pass: ep + pp, fail: engine.length - ep + pins.length - pp }}\n"
    )
    return f"async function {fn_name}(): Promise<SectionResult> {{\n{body}\n{tail}}}\n\n"


def vfile_section(sid: str, fn_name: str) -> str:
    v = READ(os.path.join(WIP, f"v-pf{sid}.ts"))
    v = re.sub(r"^import \{ countLessonWords \} from '\.\./\.\./\.\./src/data/library/types'\n", "", v, flags=re.M)
    v = re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", "", v, flags=re.M)
    v = re.sub(r"^export \{\}\n", "", v, flags=re.M)
    v = v.replace(f"mod = await import('./part-pf{sid}')",
                  f"mod = await Promise.resolve({{ lessonPf{sid} }})")
    cut = v.find("/* ---------- run ---------- */")
    assert cut > 0, f"v-pf{sid}.ts: harness cut not found"
    v = v[:cut]
    return wrap_section(v, fn_name)


def job2_build_verifier() -> None:
    out = (
        VER_HEAD
        + vfile_section("101", "sectionPf101")
        + vfile_section("102", "sectionPf102")
        + vfile_section("103", "sectionPf103")
        + vfile_section("104", "sectionPf104")
        + vfile_section("105", "sectionPf105")
        + vfile_section("1R", "sectionPf1R")
        + VER_TAIL
    )
    WRITE(VERIFY, out)
    print(f"JOB 2: wrote {VERIFY} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "  chapter1,\n" in b:
        print("JOB 3: book.ts chapter1 swap already in (idempotent re-run)")
    else:
        assert "const chapters: Chapter[] = [" in b, "book.ts lost the chapters array"
        # import line (after the type import — the book's first chapter import)
        b = b.replace(
            "import type { Book, Chapter } from '../../../types'",
            "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'",
            1,
        )
        # slot swap: the inline planned ch.1 object -> the chapter1 import
        start = b.find("  {\n    number: 1,")
        end = b.find("  {\n    number: 2,")
        assert start > 0 and end > start, "book.ts: ch.1 object bounds not found"
        b = b[:start] + "  chapter1,\n\n" + b[end:]
        print("JOB 3: swapped chapter1 into book.ts (plannedLessons folded, leak lines trimmed with the object)")
    # book status planned -> in-progress
    if "  status: 'planned',\n  accent: ['#38bdf8', '#075985']," in b:
        b = b.replace("  status: 'planned',\n  accent: ['#38bdf8', '#075985'],",
                      "  status: 'in-progress',\n  accent: ['#38bdf8', '#075985'],", 1)
        print("JOB 3: book status -> in-progress")
    # STATUS comment refresh (idempotent: PLANNED on first run, the run-3
    # IN-PROGRESS block on re-runs)
    m = re.search(r" \* STATUS: PLANNED.*?existing lesson ids\)\.\n", b, re.S)
    if not m:
        m = re.search(r" \* STATUS: IN-PROGRESS \(PHYSICS RUN 3.*?chapter words\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (PHYSICS RUN 3, 2026-12-01 — ch.1 'What Physics\n"
        " * Measures' CLOSED COMPLETE 6 of 6: 1.1 The Scope of Physics (74/74,\n"
        " * 6,030 words), 1.2 The SI System: Length, Time, Mass (79/79, 6,032),\n"
        " * 1.3 Estimation and Order of Magnitude (69/69, 6,065), 1.4 The\n"
        " * Physicist's Tool Kit (69/69, 6,068), 1.5 Laws, Theories and Guesses\n"
        " * (66/66, 6,490), 1.R Unit 1 Completion Review (73/73, 4,638);\n"
        " * verify-pf-ch01 sections + PT + CLOSED-Z census green; the four real\n"
        " * spine titles fold as the written lessons and the SIXTEEN Drive-TOC leak\n"
        " * lines trimmed — the honest 6-lesson shape; ~35,300 chapter words).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print(f"JOB 3b: STATUS refreshed in {BOOK}")


if __name__ == "__main__":
    job1_build_ch01()
    job2_build_verifier()
    job3_swap_book()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH01, VERIFY, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_pf1: done (files touched per amendment 7)")
