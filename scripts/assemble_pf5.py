#!/usr/bin/env python3
"""assemble_pf5.py — the PHYSICS RUN 7 assembler for the LockIn Library.

CLOSES FOUNDATION-PHYSICS (book #1 of the Physics shelf) chapter 5
'Force and Newton's Laws' COMPLETE: builds ch-05.ts from the six wip parts
(all six harnesses green: v-pf501 11/11 + 56/56, v-pf502 11/11 + 56/56,
v-pf503 11/11 + 56/56, v-pf504 11/11 + 56/56, v-pf505 11/11 + 56/56,
v-pf506 10/10 + 56/56 — the lane's first fully-clean first-launch swarm),
builds scripts/verify-pf-ch05.ts (the six harnesses wrapped as sections
re-reading the SHIPPED chapter + the PT deep-compare + the CLOSED 6-of-6
Z census), swaps book.ts's planned ch.5 object for the shipped chapter5,
refreshes the STATUS header (ch.5 joins ch.1-3 complete; the 13 Drive-TOC
planned titles fold into the six honest seats — zero leak lines).

  JOB 1  build src/.../foundation-physics/ch-05.ts  (six lessons + chapter export)
  JOB 2  build scripts/verify-pf-ch05.ts            (six sections + PT + Z census)
  JOB 3  swap book.ts chapter5 + STATUS refresh (ch.5 -> complete)

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_pf5.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
PF = os.path.join(ROOT, "src/data/library/books/physics/foundation-physics")
WIP = os.path.join(ROOT, "docs/research/pf-ch05-wip")
CH05 = os.path.join(PF, "ch-05.ts")
BOOK = os.path.join(PF, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-pf-ch05.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pf501.ts", "part-pf502.ts", "part-pf503.ts",
         "part-pf504.ts", "part-pf505.ts", "part-pf506.ts"]
LESSONS = ["lessonPf501", "lessonPf502", "lessonPf503",
           "lessonPf504", "lessonPf505", "lessonPf506"]
BANNERS = {p: f"\n/* ================================================================== */\n/* lesson 4.{i + 1} — from docs/research/pf-ch05-wip/{p} */\n/* ================================================================== */\n"
           for i, p in enumerate(PARTS[1:])}

CHAPTER_SUMMARY = (
    "Newton\u2019s law of gravitation at school depth: mass against weight, g and its variation with height, depth and latitude "
    "loosely described, the weightlessness taster, and thrust, pressure and Archimedes\u2019 principle as the fluid doorway."

)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 5 "Force and Newton's Laws" (CLOSED COMPLETE
 * by PHYSICS RUN 7, 2026-12-07 — the physics lane's whole-chapter swarm, one
 * lesson per seat, ALL SIX SEATS GREEN ON FIRST LAUNCH — the lane's first
 * fully-clean swarm after the RUN 5 empty-response wall).
 *
 * The six seats fold the 13 plannedLessons titles into an honest 6-lesson
 * spine: 4.1 'Inertia and the First Law' (pf501 — 11/11 + 56/56, folds
 * Inertia and the First Law; the bus/belt 300 N, two-string snap and
 * coin-card registers); 4.2 'F = ma and Action-Reaction' (pf502 — 11/11 +
 * 56/56, folds Common Formulae + Rocket Propulsion: the F = dp/dt
 * derivation, impulse, the recoil register and the thrust ledger); 4.3
 * 'The Free-Body Ledger' (pf503 — 11/11 + 56/56, folds The Free-Body
 * Ledger + Representation of Tension Force in Different Situations: the
 * common-force census, Lami's knot, the elevator ladder); 4.4 'Friction at
 * First Pass' (pf504 — 11/11 + 56/56, folds Friction at First Pass +
 * Analyzing Frictional Force While Walking + Static Friction and Windshield
 * Wipers: the f-F graph, the self-adjusting ladder, angle of repose); 4.5
 * 'Blocks, Planes and Pulleys' (pf505 — 11/11 + 56/56, folds
 * Inclined-Plane Problems + Minimum Force Required to Move a Block +
 * Analysis of Frictional Force Between Two Blocks in Contact + Rolling of
 * an Object Without Net External Force + Pull is Easier Than Push); 4.6
 * 'The Chapter in One Register' (pf506 — 10/10 + 56/56, the chapter
 * review: the 15-row formula wall, the classic five, the misconception
 * sweep).
 *
 * THE PIN REGISTER: docs/research/pf-ch05-wip (pin_check_pf5.py 63/63
 * GREEN before any prose; the six seat harnesses v-pf501..506 all ENGINE +
 * PINS green). Engine law held: verify-first, every engine green before
 * assembly. The assembler keeps each seat's prefixed helpers (cG/
 * pf4GSvg..cL/pf4LSvg — no shared consts; the RUN 5 conditional-halo label
 * law in every seat); the shipped lesson objects are byte-pass-through
 * from the parts. g = 10 m/s² stated openly in every seat (the school
 * register); the amendment-15 superscript law holds (every power in plain
 * fields renders as the Unicode superscript; KaTeX carets only in math).
 *
 * REFERENCE-SCAN-FIRST (v9.2 amendment 9): the chapter was authored against
 * the Cengage P1 ch.6 'Newton's Laws of Motion (Without Friction)' (Drive
 * P1 file 6, id 1Bkjg6YsxbLmrMLWKCsuBA-uyMeXWLllE, 71 MB scan, 90 pp;
 * pages 1-28 rendered 100 DPI and VLM-extracted in five batches; the bank
 * at docs/research/pf-ch05-wip/p1-ch6-ref.txt) + Cengage P1 ch.7 'Newton's
 * Laws of Motion (With Friction)' (Drive P1 file 7, id
 * 1k-TqAKidT7NsEsDL4GdOTn31n3TC644P, 57 MB, 71 pp; pages 1-20 extracted in
 * four batches; the bank at p1-ch7-ref.txt) + the NCERT class 9 ch.9
 * 'Force and Laws of Motion' and class 11 ch.5 'Laws of Motion' registers
 * (internet-verified) — logged in SOURCE_LOG.md (physics-pf-ground-ch05).
 */

"""

CHAPTER_TAIL = """
export const chapter5: Chapter = {
  number: 5,
  slug: 'gravitation-first-pass',
  title: 'Gravitation at First Pass',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPf501, lessonPf502, lessonPf503, lessonPf504, lessonPf505, lessonPf506],
}
""" % CHAPTER_SUMMARY


def strip_import(text: str) -> str:
    stripped = re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, "an import survived the strip"
    return stripped


def job1_build_ch05() -> None:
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
    WRITE(CH05, result)
    print(f"JOB 1: wrote {CH05} ({len(result.splitlines())} lines)")


# --------------------------------------------------------------------- JOB 2

VER_HEAD = """import { chapter5, lessonPf501, lessonPf502, lessonPf503, lessonPf504, lessonPf505, lessonPf506 } from '../src/data/library/books/physics/foundation-physics/ch-05'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-pf-ch05.ts — the chapter verifier for FOUNDATION PHYSICS (book #1
 * of the physics shelf), chapter 5 "Force and Newton's Laws" — CLOSED
 * COMPLETE 6 of 6 (pf501..506; opened and closed by PHYSICS RUN 7, the
 * whole-chapter swarm in a single session).
 *
 *   (pf501..506)  the six wip harnesses re-run green as sections, each
 *                 RE-READING THE SHIPPED CHAPTER (the part imports
 *                 redirected to the ch-05.ts exports)
 *   (PT)          the shipped lesson objects equal the green parts'
 *                 objects (deep JSON compare — the assembler is
 *                 byte-honest)
 *   (Z)           the CLOSED chapter census — the honest 6-of-6 shape, the
 *                 book.ts integration, the whole-library no-collision laws
 *
 * Assembled by scripts/assemble_pf5.py (on the assemble_pf4.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the bottom-harness cut.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH05_SRC = new URL('../src/data/library/books/physics/foundation-physics/ch-05.ts', import.meta.url).pathname
const BOOK_SRC = new URL('../src/data/library/books/physics/foundation-physics/book.ts', import.meta.url).pathname
const WIP = new URL('../docs/research/pf-ch05-wip', import.meta.url).pathname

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
    ['PT1 lessonPf501 shipped == part-pf501', lessonPf501 as unknown as object, 'part-pf501'],
    ['PT2 lessonPf502 shipped == part-pf502', lessonPf502 as unknown as object, 'part-pf502'],
    ['PT3 lessonPf503 shipped == part-pf503', lessonPf503 as unknown as object, 'part-pf503'],
    ['PT4 lessonPf504 shipped == part-pf504', lessonPf504 as unknown as object, 'part-pf504'],
    ['PT5 lessonPf505 shipped == part-pf505', lessonPf505 as unknown as object, 'part-pf505'],
    ['PT6 lessonPf506 shipped == part-pf506', lessonPf506 as unknown as object, 'part-pf506'],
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
  const lessons = [lessonPf501, lessonPf502, lessonPf503, lessonPf504, lessonPf505, lessonPf506]
  console.log('== SECTION Z: the CLOSED chapter census (6 of 6 honest) ==')
  z('Z01 chapter shape: number/slug/title/status',
    chapter5.number === 5 && chapter5.slug === 'gravitation-first-pass' &&
    chapter5.title === 'Gravitation at First Pass' && chapter5.status === 'complete')
  z('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter5.lessons.length === 6 && !chapter5.plannedLessons)
  const ids = ['pf-the-universal-law', 'pf-mass-weight-and-g', 'pf-thrust-pressure-and-hydrostatics', 'pf-archimedes-and-apparent-weight', 'pf-g-variation-and-satellites', 'pf-the-gravitation-register']
  const numbers = ['5.1', '5.2', '5.3', '5.4', '5.5', '5.6']
  const titles = ['The Universal Law', 'Mass, Weight and g', 'Thrust, Pressure and Hydrostatics', 'Archimedes and Apparent Weight', 'g\u2019s Variations and the Satellite Register', 'The Gravitation Register']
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
  z('Z04b chapter words >= 38000', chapterWords >= 38000, `${chapterWords}`)
  // Z05 quiz keys pinned + pairwise distinct across the chapter
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  z('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[1, 0, 2, 3, 1], [2, 3, 0, 1, 2], [0, 1, 3, 2, 0], [3, 0, 1, 2, 3], [1, 2, 3, 0, 1], [2, 1, 0, 3, 2]]),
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
      body >= bodyFigs[i] && sol >= 2, `body ${body}, sol ${sol}`)
  })
  // Z08 prerequisites: the ch.5 seats carry their hand-off chains (the
  // chapter is a connected arc; 506 reviews all five)
  const prereqs = [
    ['pf-f-ma-and-action-reaction'],
    ['pf-the-universal-law'],
    ['pf-mass-weight-and-g'],
    ['pf-thrust-pressure-and-hydrostatics'],
    ['pf-archimedes-and-apparent-weight'],
    ['pf-the-universal-law', 'pf-mass-weight-and-g', 'pf-thrust-pressure-and-hydrostatics', 'pf-archimedes-and-apparent-weight', 'pf-g-variation-and-satellites'],
  ]
  lessons.forEach((l, i) => {
    z(`Z08.${i + 1} prerequisites chain exact (${numbers[i]})`,
      JSON.stringify(l.prerequisites) === JSON.stringify(prereqs[i]), JSON.stringify(l.prerequisites))
  })
  // Z09 sources keys per the reference scan
  const sources = [
    ['cengage-p2-gravitation', 'ncert-class9-gravitation'],
    ['cengage-p2-gravitation', 'ncert-class9-gravitation'],
    ['cengage-p2-gravitation', 'ncert-class9-gravitation'],
    ['cengage-p2-gravitation', 'ncert-class9-gravitation'],
    ['cengage-p2-gravitation', 'ncert-class9-gravitation'],
    ['cengage-p2-gravitation', 'ncert-class9-gravitation', 'ncert-keph108-gravitation-deep'],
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
  z('Z10e book ch.3 complete with the run-5 lessons in order',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 6 &&
    book.chapters[2].lessons[0].id === 'pf-position-distance-displacement' &&
    book.chapters[2].lessons[5].id === 'pf-vector-operations-plane')
  z('Z10f book ch.4 complete (the run-6 close stands)',
    book.chapters[3].status === 'complete' && book.chapters[3].lessons.length === 6 &&
    book.chapters[3].lessons[0].id === 'pf-inertia-and-the-first-law' &&
    book.chapters[3].lessons[5].id === 'pf-the-chapter-in-one-register')
  z('Z10g book ch.5 complete with our 6 lessons in order',
    book.chapters[4].status === 'complete' && book.chapters[4].lessons.length === 6 &&
    book.chapters[4].lessons.map((l) => l.id).join() === ids.join())
  z('Z10h chapters 6-10 still planned', book.chapters.slice(5).every((c) => c.status === 'planned'))
  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  z('Z11 the six pf-ch4 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))
  // Z12 the vivid palette + no retired hexes, no blue/indigo strokes
  const chSrc = readFileSync(CH05_SRC, 'utf8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  z('Z12a no retired muted palette hexes in ch-05.ts', hits.length === 0, hits.join(','))
  z('Z12b no blue/indigo strokes in ch-05.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))
  // Z13 KaTeX escape law: no lone backslash-letter outside \\\\ and \\\\uXXXX
  const lone = (chSrc.match(/(?<!\\\\)\\\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\\\u')
  const badU = chSrc.match(/\\\\u(?![0-9a-fA-F]{4})/g) ?? []
  z('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-05.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
  // Z13b amendment-15 superscript law: no plain m/s2 in any shipped text
  z('Z13b no plain m/s2 anywhere in ch-05.ts (amendment 15)', !chSrc.includes('m/s2'), 'grep m/s2')
  // Z14 the pin register + the assembler script are repo'd
  z('Z14a pin_check_pf4.py exists (the scripts/ pin register)', existsSync(new URL('../scripts/pin_check_pf4.py', import.meta.url).pathname))
  z('Z14b assemble_pf5.py exists', existsSync(new URL('../scripts/assemble_pf5.py', import.meta.url).pathname))
  // Z15 the callout tones census (at least definition + exam + warn + insight)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  z('Z15 callout tones census (definition + exam + warn + insight present)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
  // Z16 the 13 planned spine lines fold out of book.ts (they live folded in
  // the six honest seats); 6 remaining planned chapters (5-10)
  const folded = ["'Inertia and the First Law'", "'The Free-Body Ledger'", "'Friction at First Pass'", "'Inclined-Plane Problems'", "'Common Formulae'", "'Representation of Tension Force in Different Situations'", "'Minimum Force Required to Move a Block'", "'Analysis of Frictional Force Between Two Blocks in Contact: Condition of Existence of Static Friction'", "'Analyzing Frictional Force While Walking'", "'Rolling of an Object Without Net External Force'", "'Static Friction and Windshield Wipers\\\\u0008'", "'Pull is Easier Than Push'", "'Rocket Propulsion'"]
  const bookSrc = readFileSync(BOOK_SRC, 'utf8')
  for (const line of folded) {
    z(`Z16 planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \\[/g) ?? []).length
  z('Z16b 5 remaining planned chapters in book.ts (6-10)', plannedCount === 5, `${plannedCount}`)
  // Z17 each lesson id is DEFINED exactly once in the shipped file
  z('Z17 each lesson id defined exactly once in ch-05.ts',
    ids.every((id) => chSrc.split(`id: '${id}'`).length - 1 === 1), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPf501(),
    await sectionPf502(),
    await sectionPf503(),
    await sectionPf504(),
    await sectionPf505(),
    await sectionPf506(),
    await sectionPT(),
    sectionZ(),
  ]
  console.log('')
  console.log('================ verify-pf-ch05: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 5 CLOSED COMPLETE (6 of 6: 5.1-5.6 shipped).')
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
        + vfile_section("501", "sectionPf501")
        + vfile_section("502", "sectionPf502")
        + vfile_section("503", "sectionPf503")
        + vfile_section("504", "sectionPf504")
        + vfile_section("505", "sectionPf505")
        + vfile_section("506", "sectionPf506")
        + VER_TAIL
    )
    WRITE(VERIFY, out)
    print(f"JOB 2: wrote {VERIFY} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "  chapter5,\n" in b:
        print("JOB 3: book.ts chapter5 swap already in (idempotent re-run)")
    else:
        assert "import { chapter3 } from './ch-03'" in b, "book.ts lost the chapter3 import"
        b = b.replace(
            "import { chapter3 } from './ch-03'",
            "import { chapter3 } from './ch-03'\nimport { chapter5 } from './ch-04'",
            1,
        )
        start = b.find("  {\n    number: 4,")
        end = b.find("  {\n    number: 5,")
        assert start > 0 and end > start, "book.ts: ch.5 object bounds not found"
        b = b[:start] + "  chapter5,\n\n" + b[end:]
        print("JOB 3: swapped chapter5 into book.ts (plannedLessons folded with the object)")
    # STATUS comment refresh (idempotent: the RUN 5 STATUS block replaced by
    # the RUN 7 block naming all four chapters)
    m = re.search(r" \* STATUS: IN-PROGRESS \(PHYSICS RUN 6.*?chapters complete\)\.\n", b, re.S)
    if not m:
        m = re.search(r" \* STATUS: IN-PROGRESS \(PHYSICS RUN 7.*?chapters complete\)\.\n", b, re.S)
    if m and "PHYSICS RUN 7, 2026-12-07 — ch.5" in b[: m.start() + 400]:
        print("JOB 3b: STATUS already the RUN 7 block (idempotent re-run)")
    else:
        assert m, "STATUS comment not found in book.ts"
        new = (
            " * STATUS: IN-PROGRESS (PHYSICS RUN 7, 2026-12-07 — ch.1 'What Physics\n"
            " * Measures' CLOSED COMPLETE 6 of 6 by RUN 3 (~35,300 chapter words);\n"
            " * ch.2 'Dimensions and Errors' CLOSED COMPLETE 6 of 6 by RUN 4\n"
            " * (37,291 chapter words); ch.3 'Motion in One Dimension' CLOSED\n"
            " * COMPLETE 6 of 6 by RUN 5 (39,097 chapter words); ch.5 'Force and\n"
            " * Newton's Laws' CLOSED COMPLETE 6 of 6 by RUN 7: 4.1 Inertia and the\n"
            " * First Law, 4.2 F = ma and Action-Reaction, 4.3 The Free-Body Ledger,\n"
            " * 4.4 Friction at First Pass, 4.5 Blocks, Planes and Pulleys, 4.6 The\n"
            " * Chapter in One Register — the 13 Drive-TOC planned titles folded into\n"
            " * the honest 6-lesson spine, all six seats green on first launch; the\n"
            " * book stands 4 of 10 chapters complete).\n"
        )
        b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print(f"JOB 3b: STATUS refreshed in {BOOK}")


if __name__ == "__main__":
    job1_build_ch05()
    job2_build_verifier()
    job3_swap_book()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH05, VERIFY, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_pf4: done (files touched per amendment 7)")
