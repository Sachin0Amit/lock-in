#!/usr/bin/env python3
"""assemble_pf6.py — the PHYSICS RUN 8 assembler for the LockIn Library.

CLOSES FOUNDATION-PHYSICS (book #1 of the Physics shelf) chapter 6
'Work, Energy and Power' COMPLETE: builds ch-06.ts from the six wip parts
(all six harnesses green: v-pf601 10/10 + 56/56, v-pf602 10/10 + 56/56,
v-pf603 10/10 + 56/56, v-pf604 10/10 + 56/56, v-pf605 10/10 + 56/56,
v-pf606 10/10 + 56/56 — ALL SIX GREEN ON FIRST LAUNCH, the lane's second
fully-clean first-launch swarm after RUN 7), builds scripts/verify-pf-ch06.ts
(the six harnesses wrapped as sections re-reading the SHIPPED chapter + the
PT deep-compare + the CLOSED 6-of-6 Z census), swaps book.ts's planned ch.6
object for the shipped chapter6, refreshes the STATUS header (ch.6 joins
ch.1-5 complete; the 10 planned titles fold into the six honest seats —
zero leak lines).

  JOB 1  build src/.../foundation-physics/ch-06.ts  (six lessons + chapter export)
  JOB 2  build scripts/verify-pf-ch06.ts            (six sections + PT + Z census)
  JOB 3  swap book.ts chapter6 + STATUS refresh (ch.6 -> complete)

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_pf6.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
PF = os.path.join(ROOT, "src/data/library/books/physics/foundation-physics")
WIP = os.path.join(ROOT, "docs/research/pf-ch06-wip")
CH06 = os.path.join(PF, "ch-06.ts")
BOOK = os.path.join(PF, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-pf-ch06.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pf601.ts", "part-pf602.ts", "part-pf603.ts",
         "part-pf604.ts", "part-pf605.ts", "part-pf606.ts"]
LESSONS = ["lessonPf601", "lessonPf602", "lessonPf603",
           "lessonPf604", "lessonPf605", "lessonPf606"]
BANNERS = {p: f"\n/* ================================================================== */\n/* lesson 6.{i + 1} — from docs/research/pf-ch06-wip/{p} */\n/* ================================================================== */\n"
           for i, p in enumerate(PARTS[1:])}

CHAPTER_SUMMARY = (
    "Work as force-times-displacement read by angle; kinetic and potential energy with the conservation law used on falling bodies and springs at school depth; and power with the commercial kilowatt-hour register tied honestly to the physics."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 6 "Work, Energy and Power" (CLOSED COMPLETE
 * by PHYSICS RUN 8, 2026-12-08 — the physics lane's whole-chapter swarm, one
 * lesson per seat, ALL SIX SEATS GREEN ON FIRST LAUNCH — the lane's second
 * fully-clean swarm after RUN 7).
 *
 * The six seats fold the 10 plannedLessons titles into an honest 6-lesson
 * spine: 6.1 'Work and Its Angle' (pf601 — 10/10 + 56/56, folds Work and
 * Its Angle + Work Depends on the Frame of Reference: the W = Fs cos theta
 * definition, the sign census, the two-observer trolley register); 6.2
 * 'Energy Forms and Conservation' (pf602 — 10/10 + 56/56, folds Energy
 * Forms and Conservation + Work Done by Gravity + Work Done by a Pair of
 * Interacting Forces: the work-energy theorem, the conservative map, the
 * 392 J free-fall ledger, the zero-work wall); 6.3 'Power and the
 * Kilowatt-Hour' (pf603 — 10/10 + 56/56, folds Power and the Kilowatt-Hour:
 * P = W/t and P = Fv, the stair-climb pair, the 3.6e6 J commercial unit);
 * 6.4 'Simple Machines and the Lever' (pf604 — 10/10 + 56/56, folds Simple
 * Machines + The Lever: the MA/VR/eta dials, the three classes, the crowbar
 * triad); 6.5 'The Wheel-and-Axle and Gears' (pf605 — 10/10 + 56/56, folds
 * The Wheel-and-Axle + Gears: the R/r windlass, the toothed-lever trade,
 * the bicycle register); 6.6 'The Work-Energy Register' (pf606 — 10/10 +
 * 56/56, the chapter review: the 15-row formula wall, the classic five,
 * the misconception sweep).
 *
 * THE PIN REGISTER: docs/research/pf-ch06-wip (pin_check_pf6.py 78/78
 * GREEN before any prose; the six seat harnesses v-pf601..606 all ENGINE +
 * PINS green). Engine law held: verify-first, every engine green before
 * assembly. The assembler keeps each seat's prefixed helpers (cS/
 * pf6SSvg..cX/pf6XSvg — no shared consts; the RUN 5 conditional-halo label
 * law in every seat); the shipped lesson objects are byte-pass-through
 * from the parts. g = 9.8 m/s² stated openly in every seat (the ch.5
 * convention continued); the amendment-15 superscript law holds (every
 * power in plain fields renders as the Unicode superscript; KaTeX carets
 * only in math).
 *
 * REFERENCE-SCAN-FIRST (v9.2 amendment 9): the chapter was authored against
 * the Cengage P1 ch.8 'Work, Energy and Power' (Drive P1 file 8, id
 * 1WWVG46_kShbuLiBc4EJZi1vvX8NQFWPp, 70 MB scan, 87 pp; pages 1-26 rendered
 * 100 DPI and VLM-extracted in six batches; the bank at
 * docs/research/pf-ch06-wip/p1-ch8-ref.txt, 82,295 chars) + the NCERT
 * class 9 ch.11 'Work and Energy' register (internet-verified; banked at
 * ncert-class9-work-energy-register.txt) — logged in SOURCE_LOG.md
 * (physics-pf-ground-ch06).
 */

"""

CHAPTER_TAIL = """
export const chapter6: Chapter = {
  number: 6,
  slug: 'work-energy-power',
  title: 'Work, Energy and Power',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPf601, lessonPf602, lessonPf603, lessonPf604, lessonPf605, lessonPf606],
}
""" % CHAPTER_SUMMARY


def strip_import(text: str) -> str:
    stripped = re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, "an import survived the strip"
    return stripped


def job1_build_ch06() -> None:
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
    WRITE(CH06, result)
    print(f"JOB 1: wrote {CH06} ({len(result.splitlines())} lines)")


# --------------------------------------------------------------------- JOB 2

VER_HEAD = """import { chapter6, lessonPf601, lessonPf602, lessonPf603, lessonPf604, lessonPf605, lessonPf606 } from '../src/data/library/books/physics/foundation-physics/ch-06'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-pf-ch06.ts — the chapter verifier for FOUNDATION PHYSICS (book #1
 * of the physics shelf), chapter 6 "Work, Energy and Power" — CLOSED
 * COMPLETE 6 of 6 (pf601..606; opened and closed by PHYSICS RUN 8, the
 * whole-chapter swarm in a single session).
 *
 *   (pf601..606)  the six wip harnesses re-run green as sections, each
 *                 RE-READING THE SHIPPED CHAPTER (the part imports
 *                 redirected to the ch-06.ts exports)
 *   (PT)          the shipped lesson objects equal the green parts'
 *                 objects (deep JSON compare — the assembler is
 *                 byte-honest)
 *   (Z)           the CLOSED chapter census — the honest 6-of-6 shape, the
 *                 book.ts integration, the whole-library no-collision laws
 *
 * Assembled by scripts/assemble_pf6.py (on the assemble_pf5.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the bottom-harness cut.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH06_SRC = new URL('../src/data/library/books/physics/foundation-physics/ch-06.ts', import.meta.url).pathname
const BOOK_SRC = new URL('../src/data/library/books/physics/foundation-physics/book.ts', import.meta.url).pathname
const WIP = new URL('../docs/research/pf-ch06-wip', import.meta.url).pathname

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
    ['PT1 lessonPf601 shipped == part-pf601', lessonPf601 as unknown as object, 'part-pf601'],
    ['PT2 lessonPf602 shipped == part-pf602', lessonPf602 as unknown as object, 'part-pf602'],
    ['PT3 lessonPf603 shipped == part-pf603', lessonPf603 as unknown as object, 'part-pf603'],
    ['PT4 lessonPf604 shipped == part-pf604', lessonPf604 as unknown as object, 'part-pf604'],
    ['PT5 lessonPf605 shipped == part-pf605', lessonPf605 as unknown as object, 'part-pf605'],
    ['PT6 lessonPf606 shipped == part-pf606', lessonPf606 as unknown as object, 'part-pf606'],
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
  const lessons = [lessonPf601, lessonPf602, lessonPf603, lessonPf604, lessonPf605, lessonPf606]
  console.log('== SECTION Z: the CLOSED chapter census (6 of 6 honest) ==')
  z('Z01 chapter shape: number/slug/title/status',
    chapter6.number === 6 && chapter6.slug === 'work-energy-power' &&
    chapter6.title === 'Work, Energy and Power' && chapter6.status === 'complete')
  z('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter6.lessons.length === 6 && !chapter6.plannedLessons)
  const ids = ['pf-work-and-its-angle', 'pf-energy-forms-and-conservation', 'pf-power-and-the-kilowatt-hour', 'pf-simple-machines-and-the-lever', 'pf-the-wheel-and-axle-and-gears', 'pf-the-work-energy-register']
  const numbers = ['6.1', '6.2', '6.3', '6.4', '6.5', '6.6']
  const titles = ['Work and Its Angle', 'Energy Forms and Conservation', 'Power and the Kilowatt-Hour', 'Simple Machines and the Lever', 'The Wheel-and-Axle and Gears', 'The Work-Energy Register']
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
    JSON.stringify(keys) === JSON.stringify([[1, 0, 3, 2, 0], [2, 3, 0, 1, 2], [0, 1, 2, 3, 1], [3, 0, 1, 2, 3], [1, 2, 0, 3, 1], [0, 3, 1, 2, 0]]),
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
  // Z08 prerequisites: the ch.6 seats carry their hand-off chains (the
  // chapter is a connected arc; 606 reviews all five)
  const prereqs = [
    ['pf-f-ma-and-action-reaction'],
    ['pf-work-and-its-angle'],
    ['pf-energy-forms-and-conservation'],
    ['pf-power-and-the-kilowatt-hour'],
    ['pf-simple-machines-and-the-lever'],
    ['pf-work-and-its-angle', 'pf-energy-forms-and-conservation', 'pf-power-and-the-kilowatt-hour', 'pf-simple-machines-and-the-lever', 'pf-the-wheel-and-axle-and-gears'],
  ]
  lessons.forEach((l, i) => {
    z(`Z08.${i + 1} prerequisites chain exact (${numbers[i]})`,
      JSON.stringify(l.prerequisites) === JSON.stringify(prereqs[i]), JSON.stringify(l.prerequisites))
  })
  // Z09 sources keys per the reference scan
  const sources = [
    ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
    ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
    ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
    ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
    ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
    ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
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
  z('Z10g book ch.5 complete (the run-7 close stands)',
    book.chapters[4].status === 'complete' && book.chapters[4].lessons.length === 6 &&
    book.chapters[4].lessons[0].id === 'pf-the-universal-law' &&
    book.chapters[4].lessons[5].id === 'pf-the-gravitation-register')
  z('Z10h book ch.6 complete with our 6 lessons in order',
    book.chapters[5].status === 'complete' && book.chapters[5].lessons.length === 6 &&
    book.chapters[5].lessons.map((l) => l.id).join() === ids.join())
  z('Z10i chapters 7-10 still planned', book.chapters.slice(6).every((c) => c.status === 'planned'))
  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  z('Z11 the six pf-ch6 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))
  // Z12 the vivid palette + no retired hexes, no blue/indigo strokes
  const chSrc = readFileSync(CH06_SRC, 'utf8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  z('Z12a no retired muted palette hexes in ch-06.ts', hits.length === 0, hits.join(','))
  z('Z12b no blue/indigo strokes in ch-06.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))
  // Z13 KaTeX escape law: no lone backslash-letter outside \\\\ and \\\\uXXXX
  const lone = (chSrc.match(/(?<!\\\\)\\\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\\\u')
  const badU = chSrc.match(/\\\\u(?![0-9a-fA-F]{4})/g) ?? []
  z('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-06.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
  // Z13b amendment-15 superscript law: no plain m/s2 in any shipped text
  z('Z13b no plain m/s2 anywhere in ch-06.ts (amendment 15)', !chSrc.includes('m/s2'), 'grep m/s2')
  // Z14 the pin register + the assembler script are repo'd
  z('Z14a pin_check_pf6.py exists (the scripts/ pin register)', existsSync(new URL('../scripts/pin_check_pf6.py', import.meta.url).pathname))
  z('Z14b assemble_pf6.py exists', existsSync(new URL('../scripts/assemble_pf6.py', import.meta.url).pathname))
  // Z15 the callout tones census (at least definition + exam + warn + insight)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  z('Z15 callout tones census (definition + exam + warn + insight present)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
  // Z16 the 10 planned spine lines fold out of book.ts (they live folded in
  // the six honest seats); 4 remaining planned chapters (7-10)
  const folded = ["'Work and Its Angle'", "'Energy Forms and Conservation'", "'Power and the Kilowatt-Hour'", "'Work Depends on the Frame of Reference'", "'Work Done by Gravity'", "'Work Done by a Pair of Interacting Forces'", "'Gears'", "'Simple Machines'", "'The Lever'", "'The Wheel-and-Axle'"]
  const bookSrc = readFileSync(BOOK_SRC, 'utf8')
  for (const line of folded) {
    z(`Z16 planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \\[/g) ?? []).length
  z('Z16b 4 remaining planned chapters in book.ts (7-10)', plannedCount === 4, `${plannedCount}`)
  // Z17 each lesson id is DEFINED exactly once in the shipped file
  z('Z17 each lesson id defined exactly once in ch-06.ts',
    ids.every((id) => chSrc.split(`id: '${id}'`).length - 1 === 1), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPf601(),
    await sectionPf602(),
    await sectionPf603(),
    await sectionPf604(),
    await sectionPf605(),
    await sectionPf606(),
    await sectionPT(),
    sectionZ(),
  ]
  console.log('')
  console.log('================ verify-pf-ch06: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 6 CLOSED COMPLETE (6 of 6: 6.1-6.6 shipped).')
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
        + vfile_section("601", "sectionPf601")
        + vfile_section("602", "sectionPf602")
        + vfile_section("603", "sectionPf603")
        + vfile_section("604", "sectionPf604")
        + vfile_section("605", "sectionPf605")
        + vfile_section("606", "sectionPf606")
        + VER_TAIL
    )
    WRITE(VERIFY, out)
    print(f"JOB 2: wrote {VERIFY} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "  chapter6,\n" in b:
        print("JOB 3: book.ts chapter6 swap already in (idempotent re-run)")
    else:
        assert "import { chapter5 } from './ch-05'" in b, "book.ts lost the chapter5 import"
        b = b.replace(
            "import { chapter5 } from './ch-05'",
            "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'",
            1,
        )
        start = b.find("  {\n    number: 6,")
        end = b.find("  {\n    number: 7,")
        assert start > 0 and end > start, "book.ts: ch.6 object bounds not found"
        b = b[:start] + "  chapter6,\n\n" + b[end:]
        print("JOB 3: swapped chapter6 into book.ts (plannedLessons folded with the object)")
    # STATUS comment refresh (idempotent: the RUN 7 STATUS block replaced by
    # the RUN 8 block naming all six chapters)
    m = re.search(r" \* STATUS: IN-PROGRESS \(PHYSICS RUN 7.*?chapters complete\)\.\n", b, re.S)
    if m and "PHYSICS RUN 8, 2026-12-08 — ch.6" in b[: m.start() + 400]:
        print("JOB 3b: STATUS already the RUN 8 block (idempotent re-run)")
    else:
        assert m, "STATUS comment not found in book.ts"
        new = (
            " * STATUS: IN-PROGRESS (PHYSICS RUN 8, 2026-12-08 — ch.1 'What Physics\n"
            " * Measures' CLOSED COMPLETE 6 of 6 by RUN 3 (~35,300 chapter words);\n"
            " * ch.2 'Dimensions and Errors' CLOSED COMPLETE 6 of 6 by RUN 4\n"
            " * (37,291 chapter words); ch.3 'Motion in One Dimension' CLOSED\n"
            " * COMPLETE 6 of 6 by RUN 5 (39,097 chapter words); ch.4 'Force and\n"
            " * Newton's Laws' CLOSED COMPLETE 6 of 6 by RUN 6; ch.5 'Gravitation\n"
            " * at First Pass' CLOSED COMPLETE 6 of 6 by RUN 7 (44,308 chapter\n"
            " * words); ch.6 'Work, Energy and Power' CLOSED COMPLETE 6 of 6 by\n"
            " * RUN 8: 6.1 Work and Its Angle, 6.2 Energy Forms and Conservation,\n"
            " * 6.3 Power and the Kilowatt-Hour, 6.4 Simple Machines and the\n"
            " * Lever, 6.5 The Wheel-and-Axle and Gears, 6.6 The Work-Energy\n"
            " * Register — the 10 Drive-TOC planned titles folded into the honest\n"
            " * 6-lesson spine, all six seats green on first launch; the book\n"
            " * stands 6 of 10 chapters complete).\n"
        )
        b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print(f"JOB 3b: STATUS refreshed in {BOOK}")


if __name__ == "__main__":
    job1_build_ch06()
    job2_build_verifier()
    job3_swap_book()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH06, VERIFY, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_pf6: done (files touched per amendment 7)")
