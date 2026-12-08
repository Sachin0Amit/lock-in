#!/usr/bin/env python3
"""assemble_pf7.py — the PHYSICS RUN 10 assembler for the LockIn Library.

CLOSES FOUNDATION-PHYSICS (book #1 of the Physics shelf) chapter 7
'Heat at First Pass' COMPLETE: builds ch-07.ts from the six wip parts
(all six harnesses green: v-pf701 6/6 + 26/26, v-pf702 10/10 + 26/26,
v-pf703 10/10 + 26/26, v-pf704 10/10 + 26/26 — RUN 9's banked green part
that survived the mid-run sandbox recycle — v-pf705 10/10 + 26/26,
v-pf706 9/9 + 26/26; seats 1/2/3/5/6 relaunched bank-first by RUN 10
after the recycle wiped RUN 9's in-flight WIP), builds
scripts/verify-pf-ch07.ts (the six harnesses wrapped as sections
re-reading the SHIPPED chapter + the PT deep-compare + the CLOSED 6-of-6
Z census), swaps book.ts's planned ch.7 object for the shipped chapter7,
refreshes the STATUS header (ch.7 joins ch.1-6 complete; the 4 planned
titles fold into the six honest seats — zero leak lines).

  JOB 1  build src/.../foundation-physics/ch-07.ts  (six lessons + chapter export)
  JOB 2  build scripts/verify-pf-ch07.ts            (six sections + PT + Z census)
  JOB 3  swap book.ts chapter7 + STATUS refresh (ch.7 -> complete)

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_pf7.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
PF = os.path.join(ROOT, "src/data/library/books/physics/foundation-physics")
WIP = os.path.join(ROOT, "docs/research/pf-ch07-wip")
CH07 = os.path.join(PF, "ch-07.ts")
BOOK = os.path.join(PF, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-pf-ch07.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pf701.ts", "part-pf702.ts", "part-pf703.ts",
         "part-pf704.ts", "part-pf705.ts", "part-pf706.ts"]
LESSONS = ["lessonPf701", "lessonPf702", "lessonPf703",
           "lessonPf704", "lessonPf705", "lessonPf706"]
BANNERS = {p: f"\n/* ================================================================== */\n/* lesson 7.{i + 1} — from docs/research/pf-ch07-wip/{p} */\n/* ================================================================== */\n"
           for i, p in enumerate(PARTS[1:])}

CHAPTER_SUMMARY = (
    "Temperature against heat; the thermometer\u2019s mercury and clinical registers; expansion of solids, liquids and gases at first pass; specific and latent heat with calorimetry\u2019s simplest ledger; and the transfer modes named before the deep book takes over."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 7 "Heat at First Pass" (CLOSED COMPLETE
 * by PHYSICS RUN 10, 2026-12-08 — the physics lane's whole-chapter swarm,
 * one lesson per seat; RUN 9 opened the chapter bank-first and lost its
 * in-flight WIP to a mid-run sandbox recycle that rolled the box to its
 * pre-fire snapshot — the verify-first infrastructure (pin_check_pf7 80/80,
 * six harnesses, SPEC_CORE + six briefs) and seat 4's green part survived
 * in the bank; RUN 10 relaunched seats 1/2/3/5/6 bank-first and closed
 * the chapter).
 *
 * The six seats fold the 4 plannedLessons titles into an honest 6-lesson
 * spine: 7.1 'Temperature versus Heat' (pf701 — 6/6 + 26/26: the
 * touch-sense limits, the zeroth-law licence, heat as energy in transit,
 * the tea-vs-bathtub census); 7.2 'Thermometers' (pf702 — 10/10 + 26/26:
 * the mercury anatomy, the Celsius/Fahrenheit/Kelvin registers with both
 * conversion formulas, the clinical kink); 7.3 'Expansion at First Pass'
 * (pf703 — 10/10 + 26/26: the alpha/beta/gamma law, the coefficient
 * table, the rail's 6 cm, the bimetallic strip, the anomalous water at
 * 4 \u00b0C); 7.4 'Calorimetry's Simple Ledger' (pf704 — 10/10 + 26/26, RUN 9's
 * banked green seat: Q = mc\u0394T, the latent-heat pair, the ice-to-steam
 * ladder, the mixture balance at 26.8 \u00b0C); 7.5 'How Heat Moves' (pf705 —
 * 10/10 + 26/26: conduction, convection, radiation, the sea/land-breeze
 * pair, the thermos triad); 7.6 'The Heat Register' (pf706 — 9/9 + 26/26,
 * the chapter review: the eight-row formula wall, the classic five,
 * the misconception sweep, the R1-R10 self-test).
 *
 * THE PIN REGISTER: docs/research/pf-ch07-wip (pin_check_pf7.py 80/80
 * GREEN before any prose; the six seat harnesses v-pf701..706 all ENGINE +
 * PINS green). Engine law held: verify-first, every engine green before
 * assembly. The assembler keeps each seat's prefixed helpers (cS/
 * pf7SSvg..cX/pf7XSvg — no shared consts; the RUN 5 conditional-halo label
 * law in every seat); the shipped lesson objects are byte-pass-through
 * from the parts. The amendment-15 superscript law holds (every power in
 * plain fields renders as the Unicode superscript; KaTeX carets only in
 * math); the amendment-16 numbering-visibility law held (no smudge halos,
 * badges and pills sized to their labels).
 *
 * REFERENCE-SCAN-FIRST (v9.2 amendment 9): the chapter was authored
 * against the NCERT class 11 'Thermal Properties of Matter' official text
 * layer (keph203, sections 10.1-10.9 with Tables 10.1/10.3/10.5, Figs
 * 10.1/10.4/10.7/10.12, Examples 10.1-10.5; banked at
 * docs/research/pf-ch07-wip/keph203-thermal-properties.txt, 71,276 chars)
 * + the school-heat web register (internet-verified this run: the clinical
 * range 35-42 \u00b0C = 94-108 \u00b0F with the kink, mercury's liquid range
 * \u221239 to 357 \u00b0C, ethanol's \u2212114 \u00b0C freeze, the thermos triad, the
 * sea/land-breeze circulation anchored in the official NCERT class 9
 * 'Heat' chapter gesc103) — logged in SOURCE_LOG.md
 * (physics-pf-ground-ch07).
 */

"""

CHAPTER_TAIL = """
export const chapter7: Chapter = {
  number: 7,
  slug: 'heat-first-pass',
  title: 'Heat at First Pass',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPf701, lessonPf702, lessonPf703, lessonPf704, lessonPf705, lessonPf706],
}
""" % CHAPTER_SUMMARY


def strip_import(text: str) -> str:
    stripped = re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, "an import survived the strip"
    return stripped


def job1_build_ch07() -> None:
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
    WRITE(CH07, result)
    print(f"JOB 1: wrote {CH07} ({len(result.splitlines())} lines)")


# --------------------------------------------------------------------- JOB 2

VER_HEAD = """import { chapter7, lessonPf701, lessonPf702, lessonPf703, lessonPf704, lessonPf705, lessonPf706 } from '../src/data/library/books/physics/foundation-physics/ch-07'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-pf-ch07.ts — the chapter verifier for FOUNDATION PHYSICS (book #1
 * of the physics shelf), chapter 7 "Heat at First Pass" — CLOSED
 * COMPLETE 6 of 6 (pf701..706; opened bank-first by PHYSICS RUN 9,
 * closed by PHYSICS RUN 10 — the whole-chapter swarm across the recycle).
 *
 *   (pf701..706)  the six wip harnesses re-run green as sections, each
 *                 RE-READING THE SHIPPED CHAPTER (the part imports
 *                 redirected to the ch-07.ts exports)
 *   (PT)          the shipped lesson objects equal the green parts'
 *                 objects (deep JSON compare — the assembler is
 *                 byte-honest)
 *   (Z)           the CLOSED chapter census — the honest 6-of-6 shape, the
 *                 book.ts integration, the whole-library no-collision laws
 *
 * Assembled by scripts/assemble_pf7.py (on the assemble_pf6.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the bottom-harness cut.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH07_SRC = new URL('../src/data/library/books/physics/foundation-physics/ch-07.ts', import.meta.url).pathname
const BOOK_SRC = new URL('../src/data/library/books/physics/foundation-physics/book.ts', import.meta.url).pathname
const WIP = new URL('../docs/research/pf-ch07-wip', import.meta.url).pathname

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
    ['PT1 lessonPf701 shipped == part-pf701', lessonPf701 as unknown as object, 'part-pf701'],
    ['PT2 lessonPf702 shipped == part-pf702', lessonPf702 as unknown as object, 'part-pf702'],
    ['PT3 lessonPf703 shipped == part-pf703', lessonPf703 as unknown as object, 'part-pf703'],
    ['PT4 lessonPf704 shipped == part-pf704', lessonPf704 as unknown as object, 'part-pf704'],
    ['PT5 lessonPf705 shipped == part-pf705', lessonPf705 as unknown as object, 'part-pf705'],
    ['PT6 lessonPf706 shipped == part-pf706', lessonPf706 as unknown as object, 'part-pf706'],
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
  const lessons = [lessonPf701, lessonPf702, lessonPf703, lessonPf704, lessonPf705, lessonPf706]
  console.log('== SECTION Z: the CLOSED chapter census (6 of 6 honest) ==')
  z('Z01 chapter shape: number/slug/title/status',
    chapter7.number === 7 && chapter7.slug === 'heat-first-pass' &&
    chapter7.title === 'Heat at First Pass' && chapter7.status === 'complete')
  z('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter7.lessons.length === 6 && !chapter7.plannedLessons)
  const ids = ['pf-temperature-versus-heat', 'pf-thermometers', 'pf-expansion-at-first-pass', 'pf-calorimetrys-simple-ledger', 'pf-how-heat-moves', 'pf-the-heat-register']
  const numbers = ['7.1', '7.2', '7.3', '7.4', '7.5', '7.6']
  const titles = ['Temperature versus Heat', 'Thermometers', 'Expansion at First Pass', 'Calorimetry\\u2019s Simple Ledger', 'How Heat Moves', 'The Heat Register']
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
  z('Z04b chapter words >= 48000', chapterWords >= 48000, `${chapterWords}`)
  // Z05 quiz keys pinned + pairwise distinct across the chapter
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  z('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[2, 0, 3, 1, 2], [1, 3, 0, 2, 1], [3, 1, 2, 0, 3], [0, 2, 1, 3, 0], [2, 3, 1, 0, 2], [1, 0, 2, 3, 1]]),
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
  // Z07 figures census (body SVG >= 2 x6, solution figures >= 2 each)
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
  // Z08 prerequisites: the ch.7 seats carry their hand-off chains (the
  // chapter is a connected arc; 706 reviews all five)
  const prereqs = [
    ['pf-the-work-energy-register'],
    ['pf-temperature-versus-heat'],
    ['pf-thermometers'],
    ['pf-expansion-at-first-pass'],
    ['pf-calorimetrys-simple-ledger'],
    ['pf-temperature-versus-heat', 'pf-thermometers', 'pf-expansion-at-first-pass', 'pf-calorimetrys-simple-ledger', 'pf-how-heat-moves'],
  ]
  lessons.forEach((l, i) => {
    z(`Z08.${i + 1} prerequisites chain exact (${numbers[i]})`,
      JSON.stringify(l.prerequisites) === JSON.stringify(prereqs[i]), JSON.stringify(l.prerequisites))
  })
  // Z09 sources keys per the reference scan
  const sources = [
    ['ncert-keph203-thermal-properties', 'school-heat-web-register'],
    ['ncert-keph203-thermal-properties', 'school-heat-web-register'],
    ['ncert-keph203-thermal-properties', 'school-heat-web-register'],
    ['ncert-keph203-thermal-properties', 'school-heat-web-register'],
    ['ncert-keph203-thermal-properties', 'school-heat-web-register'],
    ['ncert-keph203-thermal-properties', 'school-heat-web-register'],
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
  z('Z10h book ch.6 complete (the run-8 close stands)',
    book.chapters[5].status === 'complete' && book.chapters[5].lessons.length === 6 &&
    book.chapters[5].lessons[0].id === 'pf-work-and-its-angle' &&
    book.chapters[5].lessons[5].id === 'pf-the-work-energy-register')
  z('Z10i book ch.7 complete with our 6 lessons in order',
    book.chapters[6].status === 'complete' && book.chapters[6].lessons.length === 6 &&
    book.chapters[6].lessons.map((l) => l.id).join() === ids.join())
  z('Z10j chapters 8-10 still planned', book.chapters.slice(7).every((c) => c.status === 'planned'))
  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  z('Z11 the six pf-ch7 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))
  // Z12 the vivid palette + no retired hexes, no blue/indigo strokes
  const chSrc = readFileSync(CH07_SRC, 'utf8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  z('Z12a no retired muted palette hexes in ch-07.ts', hits.length === 0, hits.join(','))
  z('Z12b no blue/indigo strokes in ch-07.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))
  // Z13 KaTeX escape law: no lone backslash-letter outside \\\\ and \\\\uXXXX
  const lone = (chSrc.match(/(?<!\\\\)\\\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\\\u')
  const badU = chSrc.match(/\\\\u(?![0-9a-fA-F]{4})/g) ?? []
  z('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-07.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
  // Z13b amendment-15 superscript law: no plain m/s2 in any shipped text
  z('Z13b no plain m/s2 anywhere in ch-07.ts (amendment 15)', !chSrc.includes('m/s2'), 'grep m/s2')
  // Z14 the pin register + the assembler script are repo'd
  z('Z14a pin_check_pf7.py exists (the scripts/ pin register)', existsSync(new URL('../scripts/pin_check_pf7.py', import.meta.url).pathname))
  z('Z14b assemble_pf7.py exists', existsSync(new URL('../scripts/assemble_pf7.py', import.meta.url).pathname))
  // Z15 the callout tones census (at least definition + exam + warn + insight)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  z('Z15 callout tones census (definition + exam + warn + insight present)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
  // Z16 the 4 planned spine lines fold out of book.ts (they live folded in
  // the six honest seats); 3 remaining planned chapters (8-10)
  const folded = ["'Temperature versus Heat'", "'Thermometers'", "'Expansion at First Pass'", "'Calorimetry\\u2019s Simple Ledger'"]
  const bookSrc = readFileSync(BOOK_SRC, 'utf8')
  for (const line of folded) {
    z(`Z16 planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \\[/g) ?? []).length
  z('Z16b 3 remaining planned chapters in book.ts (8-10)', plannedCount === 3, `${plannedCount}`)
  // Z17 each lesson id is DEFINED exactly once in the shipped file
  z('Z17 each lesson id defined exactly once in ch-07.ts',
    ids.every((id) => chSrc.split(`id: '${id}'`).length - 1 === 1), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPf701(),
    await sectionPf702(),
    await sectionPf703(),
    await sectionPf704(),
    await sectionPf705(),
    await sectionPf706(),
    await sectionPT(),
    sectionZ(),
  ]
  console.log('')
  console.log('================ verify-pf-ch07: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 7 CLOSED COMPLETE (6 of 6: 7.1-7.6 shipped).')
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
    cut = v.find("let pass = 0; let fail = 0")
    assert cut > 0, f"v-pf{sid}.ts: harness cut not found"
    v = v[:cut]
    return wrap_section(v, fn_name)


def job2_build_verifier() -> None:
    out = (
        VER_HEAD
        + vfile_section("701", "sectionPf701")
        + vfile_section("702", "sectionPf702")
        + vfile_section("703", "sectionPf703")
        + vfile_section("704", "sectionPf704")
        + vfile_section("705", "sectionPf705")
        + vfile_section("706", "sectionPf706")
        + VER_TAIL
    )
    WRITE(VERIFY, out)
    print(f"JOB 2: wrote {VERIFY} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "  chapter7,\n" in b:
        print("JOB 3: book.ts chapter7 swap already in (idempotent re-run)")
    else:
        assert "import { chapter6 } from './ch-06'" in b, "book.ts lost the chapter6 import"
        b = b.replace(
            "import { chapter6 } from './ch-06'",
            "import { chapter6 } from './ch-06'\nimport { chapter7 } from './ch-07'",
            1,
        )
        start = b.find("  {\n    number: 7,")
        end = b.find("  {\n    number: 8,")
        assert start > 0 and end > start, "book.ts: ch.7 object bounds not found"
        b = b[:start] + "  chapter7,\n\n" + b[end:]
        print("JOB 3: swapped chapter7 into book.ts (plannedLessons folded with the object)")
    # STATUS comment refresh (idempotent: the RUN 8 STATUS block replaced by
    # the RUN 10 block naming all seven chapters)
    if "PHYSICS RUN 10, 2026-12-08 — ch.1" in b:
        print("JOB 3b: STATUS already the RUN 10 block (idempotent re-run)")
    else:
        m = re.search(r" \* STATUS: IN-PROGRESS \(PHYSICS RUN 8.*?chapters complete\)\.\n", b, re.S)
        assert m, "STATUS comment not found in book.ts"
        new = (
            " * STATUS: IN-PROGRESS (PHYSICS RUN 10, 2026-12-08 — ch.1 'What Physics\n"
            " * Measures' CLOSED COMPLETE 6 of 6 by RUN 3 (~35,300 chapter words);\n"
            " * ch.2 'Dimensions and Errors' CLOSED COMPLETE 6 of 6 by RUN 4\n"
            " * (37,291 chapter words); ch.3 'Motion in One Dimension' CLOSED\n"
            " * COMPLETE 6 of 6 by RUN 5 (39,097 chapter words); ch.4 'Force and\n"
            " * Newton's Laws' CLOSED COMPLETE 6 of 6 by RUN 6; ch.5 'Gravitation\n"
            " * at First Pass' CLOSED COMPLETE 6 of 6 by RUN 7 (44,308 chapter\n"
            " * words); ch.6 'Work, Energy and Power' CLOSED COMPLETE 6 of 6 by\n"
            " * RUN 8 (42,842 chapter words); ch.7 'Heat at First Pass' CLOSED\n"
            " * COMPLETE 6 of 6 by RUN 10 (opened bank-first by RUN 9, whose\n"
            " * in-flight WIP a mid-run sandbox recycle wiped — the bank kept the\n"
            " * verify-first infrastructure + seat 4 green; RUN 10 relaunched\n"
            " * seats 1/2/3/5/6 and closed the chapter, 50,853 chapter words):\n"
            " * 7.1 Temperature versus Heat, 7.2 Thermometers, 7.3 Expansion at\n"
            " * First Pass, 7.4 Calorimetry's Simple Ledger, 7.5 How Heat Moves,\n"
            " * 7.6 The Heat Register — the 4 Drive-TOC planned titles folded\n"
            " * into the honest 6-lesson spine; the book stands 7 of 10 chapters\n"
            " * complete).\n"
        )
        b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print(f"JOB 3b: STATUS refreshed in {BOOK}")


if __name__ == "__main__":
    job1_build_ch07()
    job2_build_verifier()
    job3_swap_book()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH07, VERIFY, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_pf7: done (files touched per amendment 7)")
