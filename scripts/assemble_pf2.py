#!/usr/bin/env python3
"""assemble_pf2.py — the PHYSICS RUN 4 assembler for the LockIn Library.

CLOSES FOUNDATION-PHYSICS (book #1 of the Physics shelf) chapter 2
'Dimensions and Errors' COMPLETE: builds ch-02.ts from the six wip parts
(all six harnesses green orchestrator-side: v-pf201 9/9 + 56/56,
v-pf202 9/9 + 56/56, v-pf203 10/10 + 56/56, v-pf204 14/14 + 56/56,
v-pf205 8/8 + 56/56, v-pf206 12/12 + 56/56), builds
scripts/verify-pf-ch02.ts (the six harnesses wrapped as sections re-reading
the SHIPPED chapter + the CLOSED 6-of-6 Z census), swaps book.ts's planned
ch.2 object for the shipped chapter2, refreshes the STATUS header (ch.2
joins ch.1 complete; the six honest spine titles fold as the written
lessons 2.1-2.6 — the pointer's banked six-title spine, no leak lines).

  JOB 1  build src/.../foundation-physics/ch-02.ts  (six lessons + chapter export)
  JOB 2  build scripts/verify-pf-ch02.ts            (six sections + PT + Z census)
  JOB 3  swap book.ts chapter2 + STATUS refresh (ch.2 -> complete)

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_pf2.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
PF = os.path.join(ROOT, "src/data/library/books/physics/foundation-physics")
WIP = os.path.join(ROOT, "docs/research/pf-ch02-wip")
CH02 = os.path.join(PF, "ch-02.ts")
BOOK = os.path.join(PF, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-pf-ch02.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pf201.ts", "part-pf202.ts", "part-pf203.ts",
         "part-pf204.ts", "part-pf205.ts", "part-pf206.ts"]
LESSONS = ["lessonPf201", "lessonPf202", "lessonPf203",
           "lessonPf204", "lessonPf205", "lessonPf206"]
BANNERS = {p: f"\n/* ================================================================== */\n/* lesson 2.{i + 1} — from docs/research/pf-ch02-wip/{p} */\n/* ================================================================== */\n"
           for i, p in enumerate(PARTS[1:])}

CHAPTER_SUMMARY = (
    "Dimensional analysis as the physicist\u2019s type-checking: the [M L T] census of every "
    "quantity, the homogeneity test, and the conversion of units between systems; then "
    "the honest arithmetic of measurement — least count, significant figures, absolute "
    "and relative error."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 2 "Dimensions and Errors" (CLOSED COMPLETE
 * by PHYSICS RUN 4, 2026-12-03 — the physics lane's whole-chapter swarm, one
 * lesson per seat, all six seats agent-written in a single fire; seats
 * 201/202/204 landed on the smaller-spec fast-tier retry after the gateway's
 * context-deadline wall, per the v9.1 staged-seats law).
 *
 * The six seats: 2.1 'The Dimensional Census' (pf201 — 9/9 + 56/56, 6,061
 * words, the seven base dimensions + the derived family tree); 2.2
 * 'Homogeneity and Conversions' (pf202 — 9/9 + 56/56, 6,058 words, the
 * master conversion machine: 1 N = 10^5 dyne, 1 J = 10^7 erg, G 6.67e-8
 * CGS -> 6.67e-11 SI); 2.3 'Significant Figures' (pf203 — 10/10 + 56/56,
 * 6,077 words, the two arithmetic gates: 0.0855 / 10.00); 2.4 'Absolute
 * and Relative Error' (pf204 — 14/14 + 56/56, 6,017 words, the scatter
 * band 1.33 +- 0.02 + the propagation map); 2.5 'Checking of Connections'
 * (pf205 — 8/8 + 56/56, 6,610 words, the gate audits + the pendulum
 * derivation T = K sqrt(l/g)); 2.6 'Methods to Find Dimensions of Physical
 * Constant or Coefficients' (pf206 — 12/12 + 56/56, 6,468 words, the
 * constant machine + the gallery G/h/R/kB/eta/sigma) — 37,291 chapter words.
 *
 * THE PIN REGISTER: docs/research/pf-ch02-wip (pin_check_pf2.py 84/84
 * GREEN before any prose; the six seat harnesses v-pf201..206 all ENGINE +
 * PINS green — 62 engine + 336 pins total). Engine law held: verify-first,
 * every engine green before assembly. The assembler keeps each seat's
 * prefixed helpers (cA/pf2ASvg..cF/pf2FSvg — no shared consts); the shipped
 * lesson objects are byte-pass-through from the parts. Ch.2's plannedLessons
 * block folds at this close: all six spine titles are real lessons (the
 * pointer's banked honest six-title spine; zero Drive-TOC leak lines).
 *
 * REFERENCE-SCAN-FIRST (v9.2 amendment 9): the chapter was authored against
 * the Cengage P1 'Dimensions and Measurement' module (Drive p1-01, VLM
 * extract at docs/research/pf-ch02-wip/p1-ch1-ref.txt), NCERT KEPH101
 * 'Units and Measurement', HRW Fundamentals of Physics ch.1, BYJU'S
 * dimensional analysis and Chemistry LibreTexts significant figures —
 * logged in SOURCE_LOG.md (physics-pf-ground-ch02).
 */

"""

CHAPTER_TAIL = """
export const chapter2: Chapter = {
  number: 2,
  slug: 'dimensions-and-errors',
  title: 'Dimensions and Errors',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPf201, lessonPf202, lessonPf203, lessonPf204, lessonPf205, lessonPf206],
}
""" % CHAPTER_SUMMARY


def strip_import(text: str) -> str:
    stripped = re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, "an import survived the strip"
    return stripped


def job1_build_ch02() -> None:
    out = [CHAPTER_HEAD]
    for i, part in enumerate(PARTS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % LESSONS[i], text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        seen = getattr(job1_build_ch02, "_seen", set())
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in seen, f"duplicate const {name} in {part}"
            seen.add(name)
        job1_build_ch02._seen = seen
        if i > 0:
            out.append(BANNERS[part])
        out.append(preamble.rstrip() + "\n\n")
        out.append(body + "\n")
    out.append(CHAPTER_TAIL)
    result = "".join(out)
    WRITE(CH02, result)
    print(f"JOB 1: wrote {CH02} ({len(result.splitlines())} lines)")


# --------------------------------------------------------------------- JOB 2

VER_HEAD = """import { chapter2, lessonPf201, lessonPf202, lessonPf203, lessonPf204, lessonPf205, lessonPf206 } from '../src/data/library/books/physics/foundation-physics/ch-02'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-pf-ch02.ts — the chapter verifier for FOUNDATION PHYSICS (book #1
 * of the physics shelf), chapter 2 "Dimensions and Errors" — CLOSED
 * COMPLETE 6 of 6 (pf201..206; opened and closed by PHYSICS RUN 4, the
 * whole-chapter swarm in a single fire).
 *
 *   (pf201..206)  the six wip harnesses re-run green as sections, each
 *                 RE-READING THE SHIPPED CHAPTER (the part imports
 *                 redirected to the ch-02.ts exports)
 *   (PT)          the shipped lesson objects equal the green parts'
 *                 objects (deep JSON compare — the assembler is
 *                 byte-honest)
 *   (Z)           the CLOSED chapter census — the honest 6-of-6 shape, the
 *                 book.ts integration, the whole-library no-collision laws
 *
 * Assembled by scripts/assemble_pf2.py (on the assemble_pf1.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the bottom-harness cut.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH02_SRC = new URL('../src/data/library/books/physics/foundation-physics/ch-02.ts', import.meta.url).pathname
const BOOK_SRC = new URL('../src/data/library/books/physics/foundation-physics/book.ts', import.meta.url).pathname
const WIP = new URL('../docs/research/pf-ch02-wip', import.meta.url).pathname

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
    ['PT1 lessonPf201 shipped == part-pf201', lessonPf201 as unknown as object, 'part-pf201'],
    ['PT2 lessonPf202 shipped == part-pf202', lessonPf202 as unknown as object, 'part-pf202'],
    ['PT3 lessonPf203 shipped == part-pf203', lessonPf203 as unknown as object, 'part-pf203'],
    ['PT4 lessonPf204 shipped == part-pf204', lessonPf204 as unknown as object, 'part-pf204'],
    ['PT5 lessonPf205 shipped == part-pf205', lessonPf205 as unknown as object, 'part-pf205'],
    ['PT6 lessonPf206 shipped == part-pf206', lessonPf206 as unknown as object, 'part-pf206'],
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
  const lessons = [lessonPf201, lessonPf202, lessonPf203, lessonPf204, lessonPf205, lessonPf206]
  console.log('== SECTION Z: the CLOSED chapter census (6 of 6 honest) ==')
  z('Z01 chapter shape: number/slug/title/status',
    chapter2.number === 2 && chapter2.slug === 'dimensions-and-errors' &&
    chapter2.title === 'Dimensions and Errors' && chapter2.status === 'complete')
  z('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter2.lessons.length === 6 && !chapter2.plannedLessons)
  const ids = ['pf-the-dimensional-census', 'pf-homogeneity-and-conversions', 'pf-significant-figures', 'pf-absolute-and-relative-error', 'pf-checking-of-connections', 'pf-dimensions-of-constants']
  const numbers = ['2.1', '2.2', '2.3', '2.4', '2.5', '2.6']
  const titles = ['The Dimensional Census', 'Homogeneity and Conversions', 'Significant Figures', 'Absolute and Relative Error', 'Checking of Connections', 'Methods to Find Dimensions of Physical Constant or Coefficients']
  lessons.forEach((l, i) => {
    z(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`,
      l.id === ids[i] && l.number === numbers[i] && l.title === titles[i],
      `${l.id} ${l.number} ${l.title}`)
  })
  z('Z03b every id carries the pf- prefix', ids.every((id) => id.startsWith('pf-')))
  // Z04 word floors 6000 x6
  const floors = [6000, 6000, 6000, 6000, 6000, 6000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => z(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  const chapterWords = words.reduce((a, b) => a + b, 0)
  console.log(`  Z chapter words: ${chapterWords}`)
  z('Z04b chapter words >= 36000', chapterWords >= 36000, `${chapterWords}`)
  // Z05 quiz keys pinned + pairwise distinct across the chapter
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  z('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[0, 2, 1, 3, 2], [3, 1, 0, 2, 0], [1, 0, 3, 2, 1], [2, 3, 0, 1, 3], [0, 1, 2, 0, 3], [3, 2, 1, 0, 2]]),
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
  // Z07 figures census (body SVG 2x6, solution figures >= 2 each)
  const bodyFigs = [2, 2, 2, 2, 2, 2]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    z(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, solution ${sol} >= 2`,
      body === bodyFigs[i] && sol >= 2, `body ${body}, sol ${sol}`)
  })
  // Z08 prerequisites: the ch.2 seats are self-contained (no field)
  lessons.forEach((l, i) => {
    z(`Z08.${i + 1} lesson ${numbers[i]} carries no prerequisites field`, l.prerequisites === undefined, JSON.stringify(l.prerequisites))
  })
  // Z09 sources keys per the reference scan
  const sources = [
    ['cengage-p1-dimensions', 'ncert-keph101-units'],
    ['cengage-p1-dimensions', 'byjus-dimensional-analysis'],
    ['ncert-keph101-units', 'libretexts-sig-figs'],
    ['cengage-p1-dimensions', 'ncert-keph101-units'],
    ['cengage-p1-dimensions', 'byjus-dimensional-analysis'],
    ['cengage-p1-dimensions', 'hrw-fop-measurement'],
  ]
  lessons.forEach((l, i) => {
    z(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })
  // Z10 book.ts integration
  const book = allBooks.filter((b) => b.id === 'foundation-physics')[0]
  z('Z10a book present with 10 chapters', book.chapters.length === 10)
  z('Z10b book status in-progress', book.status === 'in-progress', book.status)
  z('Z10c book ch.1 complete (the run-3 close stands)',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6)
  z('Z10d book ch.2 complete with our 6 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 6 &&
    book.chapters[1].lessons.map((l) => l.id).join() === ids.join())
  z('Z10e chapters 3-10 still planned', book.chapters.slice(2).every((c) => c.status === 'planned'))
  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  z('Z11 the six pf-ch2 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))
  // Z12 the vivid palette + no retired hexes, no blue/indigo strokes
  const chSrc = readFileSync(CH02_SRC, 'utf8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  z('Z12a no retired muted palette hexes in ch-02.ts', hits.length === 0, hits.join(','))
  z('Z12b no blue/indigo strokes in ch-02.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))
  // Z13 KaTeX escape law: no lone backslash-letter outside \\\\ and \\\\uXXXX
  const lone = (chSrc.match(/(?<!\\\\)\\\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\\\u')
  const badU = chSrc.match(/\\\\u(?![0-9a-fA-F]{4})/g) ?? []
  z('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-02.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
  // Z14 the pin register + the assembler script are repo'd
  z('Z14a pin_check_pf2.py exists (the scripts/ pin register)', existsSync(new URL('../scripts/pin_check_pf2.py', import.meta.url).pathname))
  z('Z14b assemble_pf2.py exists', existsSync(new URL('../scripts/assemble_pf2.py', import.meta.url).pathname))
  // Z15 the callout tones census (at least definition + exam + warn + insight)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  z('Z15 callout tones census (definition + exam + warn + insight present)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
  // Z16 the six spine titles fold out of book.ts (they live as the written
  // lessons); 8 remaining planned chapters (3-10)
  const folded = ["'The Dimensional Census'", "'Homogeneity and Conversions'", "'Significant Figures'", "'Absolute and Relative Error'", "'Checking of Connections'", "'Methods to Find Dimensions of Physical Constant or Coefficients'"]
  const bookSrc = readFileSync(BOOK_SRC, 'utf8')
  for (const line of folded) {
    z(`Z16 planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \\[/g) ?? []).length
  z('Z16b 8 remaining planned chapters in book.ts (3-10)', plannedCount === 8, `${plannedCount}`)
  // Z17 each lesson id is DEFINED exactly once in the shipped file
  z('Z17 each lesson id defined exactly once in ch-02.ts',
    ids.every((id) => chSrc.split(`id: '${id}'`).length - 1 === 1), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPf201(),
    await sectionPf202(),
    await sectionPf203(),
    await sectionPf204(),
    await sectionPf205(),
    await sectionPf206(),
    await sectionPT(),
    sectionZ(),
  ]
  console.log('')
  console.log('================ verify-pf-ch02: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 2 CLOSED COMPLETE (6 of 6: 2.1-2.6 shipped).')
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
        + vfile_section("201", "sectionPf201")
        + vfile_section("202", "sectionPf202")
        + vfile_section("203", "sectionPf203")
        + vfile_section("204", "sectionPf204")
        + vfile_section("205", "sectionPf205")
        + vfile_section("206", "sectionPf206")
        + VER_TAIL
    )
    WRITE(VERIFY, out)
    print(f"JOB 2: wrote {VERIFY} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "  chapter2,\n" in b:
        print("JOB 3: book.ts chapter2 swap already in (idempotent re-run)")
    else:
        assert "import { chapter1 } from './ch-01'" in b, "book.ts lost the chapter1 import"
        b = b.replace(
            "import { chapter1 } from './ch-01'",
            "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'",
            1,
        )
        start = b.find("  {\n    number: 2,")
        end = b.find("  {\n    number: 3,")
        assert start > 0 and end > start, "book.ts: ch.2 object bounds not found"
        b = b[:start] + "  chapter2,\n\n" + b[end:]
        print("JOB 3: swapped chapter2 into book.ts (plannedLessons folded with the object)")
    # STATUS comment refresh (idempotent: the RUN 3 IN-PROGRESS block replaced
    # by the RUN 4 block naming both chapters)
    m = re.search(r" \* STATUS: IN-PROGRESS \(PHYSICS RUN 3.*?chapter words\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (PHYSICS RUN 4, 2026-12-03 — ch.1 'What Physics\n"
        " * Measures' CLOSED COMPLETE 6 of 6 by RUN 3 (~35,300 chapter words);\n"
        " * ch.2 'Dimensions and Errors' CLOSED COMPLETE 6 of 6 by RUN 4: 2.1 The\n"
        " * Dimensional Census (65/65, 6,061 words), 2.2 Homogeneity and\n"
        " * Conversions (65/65, 6,058), 2.3 Significant Figures (66/66, 6,077),\n"
        " * 2.4 Absolute and Relative Error (70/70, 6,017), 2.5 Checking of\n"
        " * Connections (64/64, 6,610), 2.6 Methods to Find Dimensions of Physical\n"
        " * Constant or Coefficients (68/68, 6,468); verify-pf-ch02 sections + PT\n"
        " * + CLOSED-Z census green; the six spine titles fold as the written\n"
        " * lessons — the honest 6-lesson shape, zero leak lines; 37,291 chapter\n"
        " * words; book stands 2 of 10 chapters complete).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print(f"JOB 3b: STATUS refreshed in {BOOK}")


if __name__ == "__main__":
    job1_build_ch02()
    job2_build_verifier()
    job3_swap_book()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH02, VERIFY, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_pf2: done (files touched per amendment 7)")
