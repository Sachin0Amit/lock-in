#!/usr/bin/env python3
"""assemble_pf8.py — the PHYSICS RUN 11 assembler for the LockIn Library.

CLOSES FOUNDATION-PHYSICS (book #1 of the Physics shelf) chapter 8
'Waves and Sound at First Pass' COMPLETE: builds ch-08.ts from the six wip
parts (all six harnesses green: v-pf801 10/10 + 26/26 — the post-recycle
survivor, v-pf802 10/10 + 26/26, v-pf803 10/10 + 26/26, v-pf804 9/9 + 26/26,
v-pf805 9/9 + 26/26, v-pf806 9/9 + 26/26; a mid-run sandbox recycle rolled
the box to its pre-fire snapshot AFTER the first swarm wave landed five
seats green — the bank-first push kept the verify-first infrastructure on
GitHub (fbd1d86f) and all five seats relaunched whole), builds
scripts/verify-pf-ch08.ts (the six harnesses wrapped as sections
re-reading the SHIPPED chapter + the PT deep-compare + the CLOSED 6-of-6
Z census), swaps book.ts's planned ch.8 object for the shipped chapter8,
refreshes the STATUS header (ch.8 joins ch.1-7 complete; the 7 planned
titles fold into the six honest seats — zero leak lines).

  JOB 1  build src/.../foundation-physics/ch-08.ts  (six lessons + chapter export)
  JOB 2  build scripts/verify-pf-ch08.ts            (six sections + PT + Z census)
  JOB 3  swap book.ts chapter8 + STATUS refresh (ch.8 -> complete)

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_pf8.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
PF = os.path.join(ROOT, "src/data/library/books/physics/foundation-physics")
WIP = os.path.join(ROOT, "docs/research/pf-ch08-wip")
CH08 = os.path.join(PF, "ch-08.ts")
BOOK = os.path.join(PF, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-pf-ch08.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pf801.ts", "part-pf802.ts", "part-pf803.ts",
         "part-pf804.ts", "part-pf805.ts", "part-pf806.ts"]
LESSONS = ["lessonPf801", "lessonPf802", "lessonPf803",
           "lessonPf804", "lessonPf805", "lessonPf806"]
BANNERS = {p: f"\n/* ================================================================== */\n/* lesson 8.{i + 1} — from docs/research/pf-ch08-wip/{p} */\n/* ================================================================== */\n"
           for i, p in enumerate(PARTS[1:])}

CHAPTER_SUMMARY = (
    "The wave idea built from a rope: transverse against longitudinal, amplitude, wavelength and frequency; the echo and reverberation register; ultrasound\u2019s medical uses named; and the characteristics of sound \u2014 loudness, pitch, timbre \u2014 read honestly."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 8 "Waves and Sound at First Pass" (CLOSED COMPLETE
 * by PHYSICS RUN 11, 2026-12-08 — the physics lane's whole-chapter swarm,
 * one lesson per seat; the run opened the chapter bank-first (pin_check_pf8
 * 65/65, six harnesses, SPEC_CORE + six briefs, the reference spine banked
 * and pushed before any prose), the first swarm wave landed five seats
 * green — then a mid-run sandbox recycle rolled the box to its pre-fire
 * snapshot and wiped them from the tree; the bank on GitHub kept every
 * piece of verify-first infrastructure, the five seats relaunched whole
 * and all six landed green).
 *
 * The six seats fold the 7 plannedLessons titles into an honest 6-lesson
 * spine: 8.1 'The Wave Picture' (pf801 — 10/10 + 26/26: the pulse and the
 * wave, transverse against longitudinal, amplitude/wavelength/period/
 * frequency, v = \u03bb\u03bd, the 17.2 m and 1.72 cm audible pair); 8.2 'How Sound
 * Travels' (pf802 — 10/10 + 26/26: the bell jar, the compression chain,
 * the 5000/1500/340 media census, the temperature-humidity-pressure-wind
 * factor register, Newton 280 against Laplace 331); 8.3 'Echo and
 * Reverberation' (pf803 — 10/10 + 26/26: the reflection laws, the 0.1 s
 * persistence and the 17 m minimum, the 85 m corridor, the hall register);
 * 8.4 'Ultrasound and SONAR' (pf804 — 9/9 + 26/26: the three frequency
 * registers, the applications census, echolocation, the 688.5 m naval
 * ledger); 8.5 'Loudness, Pitch and Timbre' (pf805 — 9/9 + 26/26: the
 * three dials, the dB ladder, the ear's seven stations); 8.6 'The Wave and
 * Sound Register' (pf806 — 9/9 + 26/26, the chapter review: the formula
 * wall, the classic five, the misconception sweep, the R1-R10 self-test).
 *
 * THE PIN REGISTER: docs/research/pf-ch08-wip (pin_check_pf8.py 65/65
 * GREEN before any prose; the six seat harnesses v-pf801..806 all ENGINE +
 * PINS green). Engine law held: verify-first, every engine green before
 * assembly. The assembler keeps each seat's prefixed helpers (cS/
 * pf8SSvg..cX/pf8XSvg — no shared consts; the RUN 5 conditional-halo label
 * law in every seat); the shipped lesson objects are byte-pass-through
 * from the parts. The amendment-15 superscript law holds (every power in
 * plain fields renders as the Unicode superscript; KaTeX carets only in
 * math); the amendment-16 numbering-visibility law held (no smudge halos,
 * badges and pills sized to their labels).
 *
 * REFERENCE-SCAN-FIRST (v9.2 amendment 9): the chapter was authored
 * against the NCERT class 9 Science ch.10 'Sound Waves: Characteristics
 * and Applications' official text layer (iesc110, the 2025 Exploration
 * book — fetched by chunked Range requests, 54,734 chars banked) + the
 * NCERT class 8 'Sound' chapter (hesc110, 23,660 chars — the
 * loudness/dB/noise register) + the NCERT class 11 'Waves' chapter
 * (keph207, 62,128 chars — the Newton/Laplace register) + the Cengage
 * 'Travelling Waves' and 'Sound Waves and Doppler Effect' Drive modules
 * (TOCs vision-extracted) + the school-sound web register (the 17.2 m
 * echo variant, the thunder count) — logged in SOURCE_LOG.md
 * (physics-pf-ground-ch08).
 */

"""

CHAPTER_TAIL = """
export const chapter8: Chapter = {
  number: 8,
  slug: 'waves-and-sound-first-pass',
  title: 'Waves and Sound at First Pass',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPf801, lessonPf802, lessonPf803, lessonPf804, lessonPf805, lessonPf806],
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
    WRITE(CH08, result)
    print(f"JOB 1: wrote {CH08} ({len(result.splitlines())} lines)")


# --------------------------------------------------------------------- JOB 2

VER_HEAD = """import { chapter8, lessonPf801, lessonPf802, lessonPf803, lessonPf804, lessonPf805, lessonPf806 } from '../src/data/library/books/physics/foundation-physics/ch-08'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-pf-ch08.ts — the chapter verifier for FOUNDATION PHYSICS (book #1
 * of the physics shelf), chapter 8 "Waves and Sound at First Pass" — CLOSED
 * COMPLETE 6 of 6 (pf801..806; opened bank-first and closed by PHYSICS RUN
 * 11 across a mid-run sandbox recycle — the bank-first push kept the
 * infrastructure, the seats relaunched whole).
 *
 *   (pf801..806)  the six wip harnesses re-run green as sections, each
 *                 RE-READING THE SHIPPED CHAPTER (the part imports
 *                 redirected to the ch-08.ts exports)
 *   (PT)          the shipped lesson objects equal the green parts'
 *                 objects (deep JSON compare — the assembler is
 *                 byte-honest)
 *   (Z)           the CLOSED chapter census — the honest 6-of-6 shape, the
 *                 book.ts integration, the whole-library no-collision laws
 *
 * Assembled by scripts/assemble_pf8.py (on the assemble_pf7.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the bottom-harness cut.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH08_SRC = new URL('../src/data/library/books/physics/foundation-physics/ch-08.ts', import.meta.url).pathname
const BOOK_SRC = new URL('../src/data/library/books/physics/foundation-physics/book.ts', import.meta.url).pathname
const WIP = new URL('../docs/research/pf-ch08-wip', import.meta.url).pathname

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
    ['PT1 lessonPf801 shipped == part-pf801', lessonPf801 as unknown as object, 'part-pf801'],
    ['PT2 lessonPf802 shipped == part-pf802', lessonPf802 as unknown as object, 'part-pf802'],
    ['PT3 lessonPf803 shipped == part-pf803', lessonPf803 as unknown as object, 'part-pf803'],
    ['PT4 lessonPf804 shipped == part-pf804', lessonPf804 as unknown as object, 'part-pf804'],
    ['PT5 lessonPf805 shipped == part-pf805', lessonPf805 as unknown as object, 'part-pf805'],
    ['PT6 lessonPf806 shipped == part-pf806', lessonPf806 as unknown as object, 'part-pf806'],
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
  const lessons = [lessonPf801, lessonPf802, lessonPf803, lessonPf804, lessonPf805, lessonPf806]
  console.log('== SECTION Z: the CLOSED chapter census (6 of 6 honest) ==')
  z('Z01 chapter shape: number/slug/title/status',
    chapter8.number === 8 && chapter8.slug === 'waves-and-sound-first-pass' &&
    chapter8.title === 'Waves and Sound at First Pass' && chapter8.status === 'complete')
  z('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter8.lessons.length === 6 && !chapter8.plannedLessons)
  const ids = ['pf-the-wave-picture', 'pf-how-sound-travels', 'pf-echo-and-reverberation', 'pf-ultrasound-and-sonar', 'pf-loudness-pitch-and-timbre', 'pf-the-wave-and-sound-register']
  const numbers = ['8.1', '8.2', '8.3', '8.4', '8.5', '8.6']
  const titles = ['The Wave Picture', 'How Sound Travels', 'Echo and Reverberation', 'Ultrasound and SONAR', 'Loudness, Pitch and Timbre', 'The Wave and Sound Register']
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
    JSON.stringify(keys) === JSON.stringify([[3, 2, 0, 1, 3], [0, 1, 3, 2, 0], [2, 1, 0, 3, 1], [1, 3, 2, 0, 2], [3, 0, 1, 2, 1], [0, 2, 3, 1, 0]]),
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
    ['pf-the-heat-register'],
    ['pf-the-wave-picture'],
    ['pf-how-sound-travels'],
    ['pf-echo-and-reverberation'],
    ['pf-ultrasound-and-sonar'],
    ['pf-loudness-pitch-and-timbre'],
  ]
  lessons.forEach((l, i) => {
    z(`Z08.${i + 1} prerequisites chain exact (${numbers[i]})`,
      JSON.stringify(l.prerequisites) === JSON.stringify(prereqs[i]), JSON.stringify(l.prerequisites))
  })
  // Z09 sources keys per the reference scan
  const sources = [
    ['ncert-class9-sound-waves', 'ncert-class8-sound', 'ncert-keph207-waves', 'cengage-tw-sw', 'school-sound-web-register'],
    ['ncert-class9-sound-waves', 'ncert-class8-sound', 'ncert-keph207-waves', 'cengage-tw-sw', 'school-sound-web-register'],
    ['ncert-class9-sound-waves', 'ncert-class8-sound', 'ncert-keph207-waves', 'cengage-tw-sw', 'school-sound-web-register'],
    ['ncert-class9-sound-waves', 'ncert-class8-sound', 'ncert-keph207-waves', 'cengage-tw-sw', 'school-sound-web-register'],
    ['ncert-class9-sound-waves', 'ncert-class8-sound', 'ncert-keph207-waves', 'cengage-tw-sw', 'school-sound-web-register'],
    ['ncert-class9-sound-waves', 'ncert-class8-sound', 'ncert-keph207-waves', 'cengage-tw-sw', 'school-sound-web-register'],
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
  z('Z10i book ch.7 complete (the RUN 10 close stands)',
    book.chapters[6].status === 'complete' && book.chapters[6].lessons.length === 6 &&
    book.chapters[6].lessons[0].id === 'pf-temperature-versus-heat' &&
    book.chapters[6].lessons[5].id === 'pf-the-heat-register')
  z('Z10i2 book ch.8 complete with our 6 lessons in order',
    book.chapters[7].status === 'complete' && book.chapters[7].lessons.length === 6 &&
    book.chapters[7].lessons.map((l) => l.id).join() === ids.join())
  z('Z10j chapters 9-10 still planned', book.chapters.slice(8).every((c) => c.status === 'planned'))
  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  z('Z11 the six pf-ch8 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))
  // Z12 the vivid palette + no retired hexes, no blue/indigo strokes
  const chSrc = readFileSync(CH08_SRC, 'utf8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  z('Z12a no retired muted palette hexes in ch-08.ts', hits.length === 0, hits.join(','))
  z('Z12b no blue/indigo strokes in ch-08.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))
  // Z13 KaTeX escape law: no lone backslash-letter outside \\\\ and \\\\uXXXX
  const lone = (chSrc.match(/(?<!\\\\)\\\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\\\u')
  const badU = chSrc.match(/\\\\u(?![0-9a-fA-F]{4})/g) ?? []
  z('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-08.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
  // Z13b amendment-15 superscript law: no plain m/s2 in any shipped text
  z('Z13b no plain m/s2 anywhere in ch-08.ts (amendment 15)', !chSrc.includes('m/s2'), 'grep m/s2')
  // Z14 the pin register + the assembler script are repo'd
  z('Z14a pin_check_pf8.py exists (the scripts/ pin register)', existsSync(new URL('../scripts/pin_check_pf8.py', import.meta.url).pathname))
  z('Z14b assemble_pf8.py exists', existsSync(new URL('../scripts/assemble_pf8.py', import.meta.url).pathname))
  // Z15 the callout tones census (at least definition + exam + warn + insight)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  z('Z15 callout tones census (definition + exam + warn + insight present)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
  // Z16 the 7 planned spine lines fold out of book.ts (they live folded in
  // the six honest seats); 2 remaining planned chapters (9-10)
  const folded = ["'The Wave Picture'", "'Echo and Reverberation'", "'Ultrasound and SONAR'", "'Loudness, Pitch and Timbre'", "'Uses of Polaroids'", "'The Frequency Dependence of Permittivity'", "'Factors Affecting Speed of Sound in Gas'"]
  const bookSrc = readFileSync(BOOK_SRC, 'utf8')
  for (const line of folded) {
    z(`Z16 planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \\[/g) ?? []).length
  z('Z16b 2 remaining planned chapters in book.ts (9-10)', plannedCount === 2, `${plannedCount}`)
  // Z17 each lesson id is DEFINED exactly once in the shipped file
  z('Z17 each lesson id defined exactly once in ch-08.ts',
    ids.every((id) => chSrc.split(`id: '${id}'`).length - 1 === 1), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPf801(),
    await sectionPf802(),
    await sectionPf803(),
    await sectionPf804(),
    await sectionPf805(),
    await sectionPf806(),
    await sectionPT(),
    sectionZ(),
  ]
  console.log('')
  console.log('================ verify-pf-ch08: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 8 CLOSED COMPLETE (6 of 6: 8.1-8.6 shipped).')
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
        + vfile_section("801", "sectionPf801")
        + vfile_section("802", "sectionPf802")
        + vfile_section("803", "sectionPf803")
        + vfile_section("804", "sectionPf804")
        + vfile_section("805", "sectionPf805")
        + vfile_section("806", "sectionPf806")
        + VER_TAIL
    )
    WRITE(VERIFY, out)
    print(f"JOB 2: wrote {VERIFY} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "  chapter8,\n" in b:
        print("JOB 3: book.ts chapter8 swap already in (idempotent re-run)")
    else:
        assert "import { chapter7 } from './ch-07'" in b, "book.ts lost the chapter7 import"
        b = b.replace(
            "import { chapter7 } from './ch-07'",
            "import { chapter7 } from './ch-07'\nimport { chapter8 } from './ch-08'",
            1,
        )
        start = b.find("  {\n    number: 8,")
        end = b.find("  {\n    number: 9,")
        assert start > 0 and end > start, "book.ts: ch.8 object bounds not found"
        b = b[:start] + "  chapter8,\n\n" + b[end:]
        print("JOB 3: swapped chapter8 into book.ts (plannedLessons folded with the object)")
    # STATUS comment refresh (idempotent: the RUN 8 STATUS block replaced by
    # the RUN 10 block naming all seven chapters)
    if "PHYSICS RUN 11, 2026-12-08 — ch.1" in b:
        print("JOB 3b: STATUS already the RUN 11 block (idempotent re-run)")
    else:
        m = re.search(r" \* STATUS: IN-PROGRESS \(PHYSICS RUN 10, 2026-12-08 — ch\.1.*?complete\)\.\n", b, re.S)
        assert m, "STATUS comment not found in book.ts"
        new = (
            " * STATUS: IN-PROGRESS (PHYSICS RUN 11, 2026-12-08 \u2014 ch.1 'What Physics\n"
            " * Measures' CLOSED COMPLETE 6 of 6 by RUN 3 (~35,300 chapter words);\n"
            " * ch.2 'Dimensions and Errors' CLOSED COMPLETE 6 of 6 by RUN 4\n"
            " * (37,291 chapter words); ch.3 'Motion in One Dimension' CLOSED\n"
            " * COMPLETE 6 of 6 by RUN 5 (39,097 chapter words); ch.4 'Force and\n"
            " * Newton's Laws' CLOSED COMPLETE 6 of 6 by RUN 6; ch.5 'Gravitation\n"
            " * at First Pass' CLOSED COMPLETE 6 of 6 by RUN 7 (44,308 chapter\n"
            " * words); ch.6 'Work, Energy and Power' CLOSED COMPLETE 6 of 6 by\n"
            " * RUN 8 (42,842 chapter words); ch.7 'Heat at First Pass' CLOSED\n"
            " * COMPLETE 6 of 6 by RUN 10 (50,853 chapter words); ch.8 'Waves and\n"
            " * Sound at First Pass' CLOSED COMPLETE 6 of 6 by RUN 11 (the\n"
            " * whole-chapter swarm opened bank-first, lost five seats' green\n"
            " * parts to a mid-run sandbox recycle \u2014 the bank-first push kept the\n"
            " * verify-first infrastructure on GitHub, the seats relaunched whole:\n"
            " * 8.1 The Wave Picture, 8.2 How Sound Travels, 8.3 Echo and\n"
            " * Reverberation, 8.4 Ultrasound and SONAR, 8.5 Loudness, Pitch and\n"
            " * Timbre, 8.6 The Wave and Sound Register \u2014 the 7 Drive-TOC planned\n"
            " * titles folded into the honest 6-lesson spine (the two mis-slotted\n"
            " * optics/EM titles, Uses of Polaroids and The Frequency Dependence\n"
            " * of Permittivity, folded out to their own books); the book stands\n"
            " * 8 of 10 chapters complete).\n"
        )
        b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print(f"JOB 3b: STATUS refreshed in {BOOK}")


if __name__ == "__main__":
    job1_build_ch07()
    job2_build_verifier()
    job3_swap_book()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH08, VERIFY, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_pf8: done (files touched per amendment 7)")
