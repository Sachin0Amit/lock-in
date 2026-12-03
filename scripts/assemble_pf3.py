#!/usr/bin/env python3
"""assemble_pf3.py — the PHYSICS RUN 5 assembler for the LockIn Library.

CLOSES FOUNDATION-PHYSICS (book #1 of the Physics shelf) chapter 3
'Motion in One Dimension' COMPLETE: builds ch-03.ts from the six wip parts
(all six harnesses green: v-pf301 10/10 + 56/56, v-pf302 11/11 + 56/56,
v-pf303 8/8 + 56/56, v-pf304 11/11 + 56/56, v-pf305 11/11 + 56/56,
v-pf306 10/10 + 56/56), builds scripts/verify-pf-ch03.ts (the six harnesses
wrapped as sections re-reading the SHIPPED chapter + the CLOSED 6-of-6
Z census), swaps book.ts's planned ch.3 object for the shipped chapter3,
refreshes the STATUS header (ch.3 joins ch.1-2 complete; the 13 Drive-TOC
planned titles fold into the six honest seats — zero leak lines).

  JOB 1  build src/.../foundation-physics/ch-03.ts  (six lessons + chapter export)
  JOB 2  build scripts/verify-pf-ch03.ts            (six sections + PT + Z census)
  JOB 3  swap book.ts chapter3 + STATUS refresh (ch.3 -> complete)

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_pf3.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
PF = os.path.join(ROOT, "src/data/library/books/physics/foundation-physics")
WIP = os.path.join(ROOT, "docs/research/pf-ch03-wip")
CH03 = os.path.join(PF, "ch-03.ts")
BOOK = os.path.join(PF, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-pf-ch03.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pf301.ts", "part-pf302.ts", "part-pf303.ts",
         "part-pf304.ts", "part-pf305.ts", "part-pf306.ts"]
LESSONS = ["lessonPf301", "lessonPf302", "lessonPf303",
           "lessonPf304", "lessonPf305", "lessonPf306"]
BANNERS = {p: f"\n/* ================================================================== */\n/* lesson 3.{i + 1} — from docs/research/pf-ch03-wip/{p} */\n/* ================================================================== */\n"
           for i, p in enumerate(PARTS[1:])}

CHAPTER_SUMMARY = (
    "Distance against displacement, speed against velocity, uniform and non-uniform motion read off graphs; average and instantaneous values; and the three equations of uniformly accelerated motion derived graphically and used on the classic trains-and-braking register."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 3 "Motion in One Dimension" (CLOSED COMPLETE
 * by PHYSICS RUN 5, 2026-12-03 — the physics lane's whole-chapter swarm, one
 * lesson per seat: four seats agent-written, seat 303 orchestrator-written
 * after four empty-response gateway deaths (the v9.1 staged-seats law,
 * orchestrator-writes as the final remedy; seat 302/304 first-try, 301 on
 * the third launch, 305/306 on the fast-tier staged retry)).
 *
 * The six seats fold the 13 plannedLessons titles into an honest 6-lesson
 * spine: 3.1 'Position, Distance and Displacement' (pf301 — 10/10 + 56/56,
 * folds Position and Displacement + Scalars and Vectors Introduced +
 * Distance Formulae); 3.2 'Speed, Velocity and Acceleration' (pf302 —
 * 11/11 + 56/56, folds Defining Instantaneous Velocity and Instantaneous
 * Acceleration + Average Acceleration); 3.3 'Motion Graphs Read Honestly'
 * (pf303 — 8/8 + 56/56, the reading ladder + signed areas); 3.4 'The Three
 * Equations' (pf304 — 11/11 + 56/56, folds The Three Equations + Distance
 * Formulae); 3.5 'Classic One-Dimensional Problems' (pf305 — 11/11 + 56/56,
 * folds Velocity of Approach + Instantaneous Impulse); 3.6 'Vector
 * Operations in the Plane' (pf306 — 10/10 + 56/56, folds Subtraction of
 * Vectors + Finding a Vector if x and y Components of the Vector are Given
 * + Vector Operations).
 *
 * THE PIN REGISTER: docs/research/pf-ch03-wip (pin_check_pf3.py 107/107
 * GREEN before any prose; the six seat harnesses v-pf301..306 all ENGINE +
 * PINS green). Engine law held: verify-first, every engine green before
 * assembly. The assembler keeps each seat's prefixed helpers (cA/
 * pf3ASvg..cF/pf3FSvg — no shared consts; the RUN 5 conditional-halo label
 * law in every seat); the shipped lesson objects are byte-pass-through
 * from the parts.
 *
 * REFERENCE-SCAN-FIRST (v9.2 amendment 9): the chapter was authored against
 * the Cengage P1 'Kinematics I' module (Drive P1 file 4, id
 * 1CXu5mjCYWIENpbHTu2LDMfW656-PQPIa, 65 MB scan, 80 pp; pages 1-24
 * rendered 100 DPI and VLM-extracted in seven batches; the bank at
 * docs/research/pf-ch03-wip/p1-ch4-ref.txt), NCERT KEPH101 'Motion in a
 * Straight Line' and KEPH104 'Motion in a Plane' — logged in SOURCE_LOG.md
 * (physics-pf-ground-ch03).
 */

"""

CHAPTER_TAIL = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'motion-in-one-dimension',
  title: 'Motion in One Dimension',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPf301, lessonPf302, lessonPf303, lessonPf304, lessonPf305, lessonPf306],
}
""" % CHAPTER_SUMMARY


def strip_import(text: str) -> str:
    stripped = re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, "an import survived the strip"
    return stripped


def job1_build_ch03() -> None:
    out = [CHAPTER_HEAD]
    seen = set()
    for i, part in enumerate(PARTS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % LESSONS[i], text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in seen, f"duplicate const {name} in {part}"
            seen.add(name)
        if i > 0:
            out.append(BANNERS[part])
        out.append(preamble.rstrip() + "\n\n")
        out.append(body + "\n")
    out.append(CHAPTER_TAIL)
    result = "".join(out)
    WRITE(CH03, result)
    print(f"JOB 1: wrote {CH03} ({len(result.splitlines())} lines)")


# --------------------------------------------------------------------- JOB 2

VER_HEAD = """import { chapter3, lessonPf301, lessonPf302, lessonPf303, lessonPf304, lessonPf305, lessonPf306 } from '../src/data/library/books/physics/foundation-physics/ch-03'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-pf-ch03.ts — the chapter verifier for FOUNDATION PHYSICS (book #1
 * of the physics shelf), chapter 3 "Motion in One Dimension" — CLOSED
 * COMPLETE 6 of 6 (pf301..306; opened and closed by PHYSICS RUN 5, the
 * whole-chapter swarm in a single fire).
 *
 *   (pf301..306)  the six wip harnesses re-run green as sections, each
 *                 RE-READING THE SHIPPED CHAPTER (the part imports
 *                 redirected to the ch-03.ts exports)
 *   (PT)          the shipped lesson objects equal the green parts'
 *                 objects (deep JSON compare — the assembler is
 *                 byte-honest)
 *   (Z)           the CLOSED chapter census — the honest 6-of-6 shape, the
 *                 book.ts integration, the whole-library no-collision laws
 *
 * Assembled by scripts/assemble_pf3.py (on the assemble_pf2.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the bottom-harness cut.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH03_SRC = new URL('../src/data/library/books/physics/foundation-physics/ch-03.ts', import.meta.url).pathname
const BOOK_SRC = new URL('../src/data/library/books/physics/foundation-physics/book.ts', import.meta.url).pathname
const WIP = new URL('../docs/research/pf-ch03-wip', import.meta.url).pathname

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
    ['PT1 lessonPf301 shipped == part-pf301', lessonPf301 as unknown as object, 'part-pf301'],
    ['PT2 lessonPf302 shipped == part-pf302', lessonPf302 as unknown as object, 'part-pf302'],
    ['PT3 lessonPf303 shipped == part-pf303', lessonPf303 as unknown as object, 'part-pf303'],
    ['PT4 lessonPf304 shipped == part-pf304', lessonPf304 as unknown as object, 'part-pf304'],
    ['PT5 lessonPf305 shipped == part-pf305', lessonPf305 as unknown as object, 'part-pf305'],
    ['PT6 lessonPf306 shipped == part-pf306', lessonPf306 as unknown as object, 'part-pf306'],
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
  const lessons = [lessonPf301, lessonPf302, lessonPf303, lessonPf304, lessonPf305, lessonPf306]
  console.log('== SECTION Z: the CLOSED chapter census (6 of 6 honest) ==')
  z('Z01 chapter shape: number/slug/title/status',
    chapter3.number === 3 && chapter3.slug === 'motion-in-one-dimension' &&
    chapter3.title === 'Motion in One Dimension' && chapter3.status === 'complete')
  z('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter3.lessons.length === 6 && !chapter3.plannedLessons)
  const ids = ['pf-position-distance-displacement', 'pf-speed-velocity-acceleration', 'pf-motion-graphs-read-honestly', 'pf-three-equations-uniform-acceleration', 'pf-classic-one-dimensional-problems', 'pf-vector-operations-plane']
  const numbers = ['3.1', '3.2', '3.3', '3.4', '3.5', '3.6']
  const titles = ['Position, Distance and Displacement', 'Speed, Velocity and Acceleration', 'Motion Graphs Read Honestly', 'The Three Equations', 'Classic One-Dimensional Problems', 'Vector Operations in the Plane']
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
    JSON.stringify(keys) === JSON.stringify([[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 0], [3, 1, 2, 0, 2], [1, 0, 3, 2, 3], [2, 3, 0, 1, 0]]),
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
  // Z08 prerequisites: the ch.3 seats are self-contained (no field)
  lessons.forEach((l, i) => {
    z(`Z08.${i + 1} lesson ${numbers[i]} carries no prerequisites field`, l.prerequisites === undefined, JSON.stringify(l.prerequisites))
  })
  // Z09 sources keys per the reference scan
  const sources = [
    ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
    ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
    ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
    ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
    ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
    ['cengage-p1-kinematics1', 'ncert-keph104-motion-plane'],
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
  z('Z10d book ch.2 complete with the run-4 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 6 &&
    book.chapters[1].lessons[0].id === 'pf-the-dimensional-census' &&
    book.chapters[1].lessons[5].id === 'pf-dimensions-of-constants')
  z('Z10e book ch.3 complete with our 6 lessons in order',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 6 &&
    book.chapters[2].lessons.map((l) => l.id).join() === ids.join())
  z('Z10f chapters 4-10 still planned', book.chapters.slice(3).every((c) => c.status === 'planned'))
  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  z('Z11 the six pf-ch3 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))
  // Z12 the vivid palette + no retired hexes, no blue/indigo strokes
  const chSrc = readFileSync(CH03_SRC, 'utf8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  z('Z12a no retired muted palette hexes in ch-03.ts', hits.length === 0, hits.join(','))
  z('Z12b no blue/indigo strokes in ch-03.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))
  // Z13 KaTeX escape law: no lone backslash-letter outside \\\\ and \\\\uXXXX
  const lone = (chSrc.match(/(?<!\\\\)\\\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\\\u')
  const badU = chSrc.match(/\\\\u(?![0-9a-fA-F]{4})/g) ?? []
  z('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-03.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
  // Z14 the pin register + the assembler script are repo'd
  z('Z14a pin_check_pf3.py exists (the scripts/ pin register)', existsSync(new URL('../scripts/pin_check_pf3.py', import.meta.url).pathname))
  z('Z14b assemble_pf3.py exists', existsSync(new URL('../scripts/assemble_pf3.py', import.meta.url).pathname))
  // Z15 the callout tones census (at least definition + exam + warn + insight)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  z('Z15 callout tones census (definition + exam + warn + insight present)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
  // Z16 the 13 planned spine lines fold out of book.ts (they live folded in
  // the six honest seats); 7 remaining planned chapters (4-10)
  const folded = ["'Scalars and Vectors Introduced'", "'Motion Graphs Read Honestly'", "'The Three Equations'", "'Classic One-Dimensional Problems'", "'Distance Formulae'", "'Defining Instantaneous Velocity and Instantaneous Acceleration'", "'Subtraction of Vectors'", "'Finding a Vector if x and y Components of the Vector are Given'", "'Average Acceleration'", "'Velocity of Approach'", "'Instantaneous Impulse'", "'Vector Operations'", "'Position and Displacement'"]
  const bookSrc = readFileSync(BOOK_SRC, 'utf8')
  for (const line of folded) {
    z(`Z16 planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \\[/g) ?? []).length
  z('Z16b 7 remaining planned chapters in book.ts (4-10)', plannedCount === 7, `${plannedCount}`)
  // Z17 each lesson id is DEFINED exactly once in the shipped file
  z('Z17 each lesson id defined exactly once in ch-03.ts',
    ids.every((id) => chSrc.split(`id: '${id}'`).length - 1 === 1), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPf301(),
    await sectionPf302(),
    await sectionPf303(),
    await sectionPf304(),
    await sectionPf305(),
    await sectionPf306(),
    await sectionPT(),
    sectionZ(),
  ]
  console.log('')
  console.log('================ verify-pf-ch03: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 3 CLOSED COMPLETE (6 of 6: 3.1-3.6 shipped).')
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
        + vfile_section("301", "sectionPf301")
        + vfile_section("302", "sectionPf302")
        + vfile_section("303", "sectionPf303")
        + vfile_section("304", "sectionPf304")
        + vfile_section("305", "sectionPf305")
        + vfile_section("306", "sectionPf306")
        + VER_TAIL
    )
    WRITE(VERIFY, out)
    print(f"JOB 2: wrote {VERIFY} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "  chapter3,\n" in b:
        print("JOB 3: book.ts chapter3 swap already in (idempotent re-run)")
    else:
        assert "import { chapter2 } from './ch-02'" in b, "book.ts lost the chapter2 import"
        b = b.replace(
            "import { chapter2 } from './ch-02'",
            "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'",
            1,
        )
        start = b.find("  {\n    number: 3,")
        end = b.find("  {\n    number: 4,")
        assert start > 0 and end > start, "book.ts: ch.3 object bounds not found"
        b = b[:start] + "  chapter3,\n\n" + b[end:]
        print("JOB 3: swapped chapter3 into book.ts (plannedLessons folded with the object)")
    # STATUS comment refresh (idempotent: the RUN 4 STATUS block replaced by
    # the RUN 5 block naming all three chapters)
    m = re.search(r" \* STATUS: IN-PROGRESS \(PHYSICS RUN 4.*?chapters complete\)\.\n", b, re.S)
    if not m:
        m = re.search(r" \* STATUS: IN-PROGRESS \(PHYSICS RUN 5.*?chapters complete\)\.\n", b, re.S)
    if m and "PHYSICS RUN 5, 2026-12-03 — ch.3" in b[: m.start() + 400]:
        print("JOB 3b: STATUS already the RUN 5 block (idempotent re-run)")
    else:
        assert m, "STATUS comment not found in book.ts"
        new = (
            " * STATUS: IN-PROGRESS (PHYSICS RUN 5, 2026-12-03 — ch.1 'What Physics\n"
            " * Measures' CLOSED COMPLETE 6 of 6 by RUN 3 (~35,300 chapter words);\n"
            " * ch.2 'Dimensions and Errors' CLOSED COMPLETE 6 of 6 by RUN 4\n"
            " * (37,291 chapter words); ch.3 'Motion in One Dimension' CLOSED\n"
            " * COMPLETE 6 of 6 by RUN 5: 3.1 Position, Distance and Displacement,\n"
            " * 3.2 Speed, Velocity and Acceleration, 3.3 Motion Graphs Read\n"
            " * Honestly, 3.4 The Three Equations, 3.5 Classic One-Dimensional\n"
            " * Problems, 3.6 Vector Operations in the Plane — the 13 Drive-TOC\n"
            " * planned titles folded into the honest 6-lesson spine; the book\n"
            " * stands 3 of 10 chapters complete).\n"
        )
        b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print(f"JOB 3b: STATUS refreshed in {BOOK}")


if __name__ == "__main__":
    job1_build_ch03()
    job2_build_verifier()
    job3_swap_book()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH03, VERIFY, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_pf3: done (files touched per amendment 7)")
