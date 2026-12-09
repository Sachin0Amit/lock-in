#!/usr/bin/env python3
"""assemble_pf9.py — the PHYSICS RUN 12 assembler for the LockIn Library.

CLOSES FOUNDATION-PHYSICS (book #1 of the Physics shelf) chapter 9
'Light at First Pass' COMPLETE: builds ch-09.ts from the six wip parts
(all six harnesses green: v-pf901 10/10 + 27/27, v-pf902 10/10 + 27/27,
v-pf903 10/10 + 27/27, v-pf904 10/10 + 27/27, v-pf905 10/10 + 27/27 —
the fold seat completed through two staged relaunches per the
write-early-often law, v-pf906 10/10 + 27/27; 222 checks ALL GREEN,
~60,393 chapter words), builds scripts/verify-pf-ch09.ts (the six
harnesses wrapped as sections re-reading the SHIPPED chapter + the PT
deep-compare + the CLOSED 6-of-6 Z census), swaps book.ts's planned
ch.9 object for the shipped chapter9, refreshes the STATUS header
(ch.9 joins ch.1-8 complete; the 7 pointer-named planned titles fold
into the five content seats + the review; the advanced Drive-TOC
lines fold out to their owning books).

  JOB 1  build src/.../foundation-physics/ch-09.ts  (six lessons + chapter export)
  JOB 2  build scripts/verify-pf-ch09.ts            (six sections + PT + Z census)
  JOB 3  swap book.ts chapter9 + STATUS refresh (ch.9 -> complete)

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_pf9.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
PF = os.path.join(ROOT, "src/data/library/books/physics/foundation-physics")
WIP = os.path.join(ROOT, "docs/research/pf-ch09-wip")
CH09 = os.path.join(PF, "ch-09.ts")
BOOK = os.path.join(PF, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-pf-ch09.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pf901.ts", "part-pf902.ts", "part-pf903.ts",
         "part-pf904.ts", "part-pf905.ts", "part-pf906.ts"]
LESSONS = ["lessonPf901", "lessonPf902", "lessonPf903",
           "lessonPf904", "lessonPf905", "lessonPf906"]
BANNERS = {p: f"\n/* ================================================================== */\n/* lesson 9.{i + 1} — from docs/research/pf-ch09-wip/{p} */\n/* ================================================================== */\n"
           for i, p in enumerate(PARTS[1:])}

CHAPTER_SUMMARY = (
    "Light\u2019s rectilinear travel and shadows; reflection in plane and spherical mirrors with the mirror formula used at school depth; refraction and the lens formula; the prism\u2019s dispersion; and the human eye\u2019s defects as the classic closing register."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 9 "Light at First Pass" (CLOSED COMPLETE
 * by PHYSICS RUN 12, 2026-12-09 — the physics lane's whole-chapter swarm,
 * one lesson per seat; the run opened the chapter bank-first (pin_check_pf9
 * 100/100, six harnesses, SPEC_CORE + six briefs, the four-chapter NCERT
 * reference spine banked and pushed before any prose — the first chapter
 * authored in the DLD SLATE palette from the start, the library-wide law
 * since the 2284c81f migration), the swarm rode two seat deaths by the
 * write-early-often law (901 shipped its body whole and the 901R repair
 * seat appended the quiz+exercises; 905's stages 1-3 survived its first
 * agent's death on disk and the 905R staged relaunch + 905F finish seat
 * completed the fold), and all six seats landed green — 222 harness
 * checks ALL GREEN, ~60,393 chapter words, the book's largest chapter).
 *
 * The six seats fold the 7 pointer-named planned titles into an honest
 * 6-lesson spine: 9.1 'Reflection and Plane Mirrors' (pf901 — 10,318
 * words: the laws of reflection, regular against diffused, the plane
 * mirror image and lateral inversion, n = 360/\u03b8 \u2212 1, the periscope
 * and the kaleidoscope); 9.2 'Images in Spherical Mirrors' (pf902 —
 * 9,434 words: the anatomy P/C/F with R = 2f, the six-case table, the
 * New Cartesian Sign Convention, 1/v + 1/u = 1/f with the Ex 9.1/9.2
 * worked pair, the uses census); 9.3 'Refraction and the Refractive
 * Index' (pf903 — 10,006 words: Snell's law, n = c/v with the speed
 * ladder, the 14-material index table, optical against mass density,
 * the glass slab); 9.4 'Lenses and the Lens Formula' (pf904 — 8,677
 * words: the two six-case tables, 1/v \u2212 1/u = 1/f with Ex 9.3/9.4,
 * the dioptre register with P = P1 + P2, the covered-half lens); 9.5
 * 'Prisms, Dispersion and the Human Eye' (pf905 — 11,249 words, THE
 * FOLD SEAT carrying three planned titles — Dispersion by Prisms, The
 * Color of Light and Spectra, The Human Eye and Its Defects: the prism
 * with i/r/e/A/D, VIBGYOR and Newton's recombination, the rainbow, the
 * eye with accommodation and the near point 25 cm, myopia/hypermetropia/
 * presbyopia with the \u22121.25 D and +3.0 D corrections, the blue-sky
 * scattering register); 9.R 'The Light Register' (pf906 — 10,709 words,
 * the Unit 9 completion review: the formula register, the sign-convention
 * ledger, the twin six-case ladders, the five worked cousins, the
 * misconceptions retired, the doorstep ledger to the deep books).
 *
 * THE PIN REGISTER: docs/research/pf-ch09-wip (pin_check_pf9.py 100/100
 * GREEN before any prose; the six seat harnesses v-pf901..906 all ENGINE
 * + PINS green). Engine law held: verify-first, every engine green before
 * assembly. The assembler keeps each seat's prefixed helpers (cS/
 * pf9SSvg..cX/pf9XSvg — no shared consts; the RUN 5 conditional-halo label
 * law in every seat); the shipped lesson objects are byte-pass-through
 * from the parts. The amendment-15 superscript law holds (every power in
 * plain fields renders as the Unicode superscript; KaTeX carets only in
 * math); the amendment-16 numbering-visibility law held (no smudge halos,
 * badges and pills sized to their labels); the DLD slate palette census
 * held (only the 11 library-wide hexes appear).
 *
 * REFERENCE-SCAN-FIRST (v9.2 amendment 9): the chapter was authored
 * against the NCERT class 10 Science ch.9 'Light \u2013 Reflection and
 * Refraction' official text layer (jesc109, 78,786 chars banked — the
 * PRIMARY school register) + the NCERT class 10 ch.10 'The Human Eye and
 * the Colourful World' (jesc110, 29,768 chars — the eye/defects/prism/
 * dispersion/scattering register) + the NCERT class 8 'Light' chapter
 * (hesc113, 43,958 chars — the reflection/multiple-images/rods-cones/
 * Braille register) + the NCERT class 12 'Ray Optics and Optical
 * Instruments' (leph201, 99,871 chars — the deeper register read for
 * doorsteps only) + the school-light web register (The Physics Classroom
 * plane-mirror characteristics + the BYJU'S spherical-mirror uses census,
 * two URLs logged) — all fetched by chunked Range requests through the
 * rebuilt /tmp/pf9-refs ISRG-Root-YE partial-chain trust; the Cengage
 * Drive PHYSICS P6 Optics folder honestly recorded as unreachable this
 * run (its Drive inventory was recycled with an earlier sandbox
 * snapshot) — logged in SOURCE_LOG.md (physics-pf-ground-ch09).
 */

"""

CHAPTER_TAIL = """
export const chapter9: Chapter = {
  number: 9,
  slug: 'light-first-pass',
  title: 'Light at First Pass',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPf901, lessonPf902, lessonPf903, lessonPf904, lessonPf905, lessonPf906],
}
""" % CHAPTER_SUMMARY


def strip_import(text: str) -> str:
    stripped = re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, "an import survived the strip"
    return stripped


def job1_build_ch09() -> None:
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
    WRITE(CH09, result)
    print(f"JOB 1: wrote {CH09} ({len(result.splitlines())} lines)")


# --------------------------------------------------------------------- JOB 2

VER_HEAD = """import { chapter9, lessonPf901, lessonPf902, lessonPf903, lessonPf904, lessonPf905, lessonPf906 } from '../src/data/library/books/physics/foundation-physics/ch-09'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-pf-ch09.ts — the chapter verifier for FOUNDATION PHYSICS (book #1
 * of the physics shelf), chapter 9 "Light at First Pass" — CLOSED
 * COMPLETE 6 of 6 (pf901..906; opened bank-first and closed by PHYSICS
 * RUN 12 — the swarm rode two seat deaths by the write-early-often law,
 * all six seats landed green, 222 harness checks).
 *
 *   (pf901..906)  the six wip harnesses re-run green as sections, each
 *                 RE-READING THE SHIPPED CHAPTER (the part imports
 *                 redirected to the ch-09.ts exports)
 *   (PT)          the shipped lesson objects equal the green parts'
 *                 objects (deep JSON compare — the assembler is
 *                 byte-honest)
 *   (Z)           the CLOSED chapter census — the honest 6-of-6 shape, the
 *                 book.ts integration, the whole-library no-collision laws
 *
 * Assembled by scripts/assemble_pf9.py (on the assemble_pf8.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the bottom-harness cut.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH09_SRC = new URL('../src/data/library/books/physics/foundation-physics/ch-09.ts', import.meta.url).pathname
const BOOK_SRC = new URL('../src/data/library/books/physics/foundation-physics/book.ts', import.meta.url).pathname
const WIP = new URL('../docs/research/pf-ch09-wip', import.meta.url).pathname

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
    ['PT1 lessonPf901 shipped == part-pf901', lessonPf901 as unknown as object, 'part-pf901'],
    ['PT2 lessonPf902 shipped == part-pf902', lessonPf902 as unknown as object, 'part-pf902'],
    ['PT3 lessonPf903 shipped == part-pf903', lessonPf903 as unknown as object, 'part-pf903'],
    ['PT4 lessonPf904 shipped == part-pf904', lessonPf904 as unknown as object, 'part-pf904'],
    ['PT5 lessonPf905 shipped == part-pf905', lessonPf905 as unknown as object, 'part-pf905'],
    ['PT6 lessonPf906 shipped == part-pf906', lessonPf906 as unknown as object, 'part-pf906'],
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
  const lessons = [lessonPf901, lessonPf902, lessonPf903, lessonPf904, lessonPf905, lessonPf906]
  console.log('== SECTION Z: the CLOSED chapter census (6 of 6 honest) ==')
  z('Z01 chapter shape: number/slug/title/status',
    chapter9.number === 9 && chapter9.slug === 'light-first-pass' &&
    chapter9.title === 'Light at First Pass' && chapter9.status === 'complete')
  z('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter9.lessons.length === 6 && !chapter9.plannedLessons)
  const ids = ['pf-reflection-and-plane-mirrors', 'pf-images-in-spherical-mirrors', 'pf-refraction-and-the-refractive-index', 'pf-lenses-and-the-lens-formula', 'pf-prisms-dispersion-and-the-human-eye', 'pf-the-light-register']
  const numbers = ['9.1', '9.2', '9.3', '9.4', '9.5', '9.R']
  const titles = ['Reflection and Plane Mirrors', 'Images in Spherical Mirrors', 'Refraction and the Refractive Index', 'Lenses and the Lens Formula', 'Prisms, Dispersion and the Human Eye', 'The Light Register']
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
    JSON.stringify(keys) === JSON.stringify([[2, 0, 3, 1, 2], [1, 3, 2, 0, 3], [0, 2, 1, 3, 0], [3, 1, 0, 2, 1], [2, 3, 1, 0, 3], [0, 1, 2, 3, 1]]),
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
  const bodyFigs = [3, 3, 3, 3, 4, 3]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    z(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, solution ${sol} >= 2`,
      body >= bodyFigs[i] && sol >= 2, `body ${body}, sol ${sol}`)
  })
  // Z08 prerequisites: the ch.9 seats carry their hand-off chains (the
  // chapter is a connected arc; 9.R reviews all five)
  const prereqs = [
    ['pf-the-wave-and-sound-register'],
    ['pf-reflection-and-plane-mirrors'],
    ['pf-images-in-spherical-mirrors'],
    ['pf-refraction-and-the-refractive-index'],
    ['pf-lenses-and-the-lens-formula'],
    ['pf-prisms-dispersion-and-the-human-eye'],
  ]
  lessons.forEach((l, i) => {
    z(`Z08.${i + 1} prerequisites chain exact (${numbers[i]})`,
      JSON.stringify(l.prerequisites) === JSON.stringify(prereqs[i]), JSON.stringify(l.prerequisites))
  })
  // Z09 sources keys per the reference scan
  const sources = [
    ['ncert-class10-light-reflection', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register'],
    ['ncert-class10-light-reflection', 'ncert-leph201-ray-optics', 'school-light-web-register'],
    ['ncert-class10-light-reflection', 'ncert-leph201-ray-optics', 'school-light-web-register'],
    ['ncert-class10-light-reflection', 'ncert-leph201-ray-optics', 'school-light-web-register'],
    ['ncert-class10-light-reflection', 'ncert-class10-human-eye-colourful', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register'],
    ['ncert-class10-light-reflection', 'ncert-class10-human-eye-colourful', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register'],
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
  z('Z10d book ch.2 complete (the run-4 close stands)',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 6)
  z('Z10e book ch.3 complete (the run-5 close stands)',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 6)
  z('Z10f book ch.4 complete (the run-6 close stands)',
    book.chapters[3].status === 'complete' && book.chapters[3].lessons.length === 6)
  z('Z10g book ch.5 complete (the run-7 close stands)',
    book.chapters[4].status === 'complete' && book.chapters[4].lessons.length === 6)
  z('Z10h book ch.6 complete (the run-8 close stands)',
    book.chapters[5].status === 'complete' && book.chapters[5].lessons.length === 6)
  z('Z10i book ch.7 complete (the RUN 10 close stands)',
    book.chapters[6].status === 'complete' && book.chapters[6].lessons.length === 6 &&
    book.chapters[6].lessons[0].id === 'pf-temperature-versus-heat')
  z('Z10i2 book ch.8 complete (the RUN 11 close stands)',
    book.chapters[7].status === 'complete' && book.chapters[7].lessons.length === 6 &&
    book.chapters[7].lessons[0].id === 'pf-the-wave-picture')
  z('Z10j book ch.9 complete with our 6 lessons in order',
    book.chapters[8].status === 'complete' && book.chapters[8].lessons.length === 6 &&
    book.chapters[8].lessons.map((l) => l.id).join() === ids.join())
  z('Z10k chapter 10 still planned', book.chapters[9].status === 'planned')
  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  z('Z11 the six pf-ch9 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))
  // Z12 the DLD slate palette census (the library-wide law since 2284c81f):
  // only the 11 slate hexes may appear; the retired warm palette is absent
  const chSrc = readFileSync(CH09_SRC, 'utf8')
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set(chSrc.match(/#[0-9a-f]{6}/g) ?? [])]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  z('Z12a only the 11 DLD slate palette hexes appear in ch-09.ts', offPalette.length === 0, offPalette.join(','))
  const warm = ['#166534', '#65a30d', '#0d9488', '#0f766e', '#ea580c', '#16a34a', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#fffdf5']
  const warmHits = warm.filter((h) => chSrc.includes(h))
  z('Z12b no retired warm-palette hexes in ch-09.ts', warmHits.length === 0, warmHits.join(','))
  // Z13 KaTeX escape law: no lone backslash-letter outside \\ and \\uXXXX
  const lone = (chSrc.match(/(?<!\\\\)\\\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\\\u')
  const badU = chSrc.match(/\\\\u(?![0-9a-fA-F]{4})/g) ?? []
  z('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-09.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
  // Z13b amendment-15 superscript law: no plain m/s2 in any shipped text
  z('Z13b no plain m/s2 anywhere in ch-09.ts (amendment 15)', !chSrc.includes('m/s2'), 'grep m/s2')
  // Z14 the pin register + the assembler script are repo'd
  z('Z14a pin_check_pf9.py exists (the scripts/ pin register)', existsSync(new URL('../scripts/pin_check_pf9.py', import.meta.url).pathname))
  z('Z14b assemble_pf9.py exists', existsSync(new URL('../scripts/assemble_pf9.py', import.meta.url).pathname))
  // Z15 the callout tones census (at least definition + exam + warn + insight)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  z('Z15 callout tones census (definition + exam + warn + insight present)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
  // Z16 the 7 pointer-named planned spine lines fold out of book.ts (they
  // live folded in the six honest seats); 1 remaining planned chapter (10)
  const folded = ["'Reflection and Mirrors'", "'Refraction and Lenses'", "'Dispersion by Prisms'", "'The Human Eye and Its Defects'", "'Images Formed by Concave and Convex Mirrors'", "'Images Formed by Converging and Diverging Lenses'", "'The Color of Light and Spectra'"]
  const bookSrc = readFileSync(BOOK_SRC, 'utf8')
  for (const line of folded) {
    z(`Z16 planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \\[/g) ?? []).length
  z('Z16b 1 remaining planned chapter in book.ts (10)', plannedCount === 1, `${plannedCount}`)
  // Z17 each lesson id is DEFINED exactly once in the shipped file
  z('Z17 each lesson id defined exactly once in ch-09.ts',
    ids.every((id) => chSrc.split(`id: '${id}'`).length - 1 === 1), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPf901(),
    await sectionPf902(),
    await sectionPf903(),
    await sectionPf904(),
    await sectionPf905(),
    await sectionPf906(),
    await sectionPT(),
    sectionZ(),
  ]
  console.log('')
  console.log('================ verify-pf-ch09: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 9 CLOSED COMPLETE (6 of 6: 9.1-9.R shipped).')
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
        + vfile_section("901", "sectionPf901")
        + vfile_section("902", "sectionPf902")
        + vfile_section("903", "sectionPf903")
        + vfile_section("904", "sectionPf904")
        + vfile_section("905", "sectionPf905")
        + vfile_section("906", "sectionPf906")
        + VER_TAIL
    )
    WRITE(VERIFY, out)
    print(f"JOB 2: wrote {VERIFY} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "  chapter9,\n" in b:
        print("JOB 3: book.ts chapter9 swap already in (idempotent re-run)")
    else:
        assert "import { chapter8 } from './ch-08'" in b, "book.ts lost the chapter8 import"
        b = b.replace(
            "import { chapter8 } from './ch-08'",
            "import { chapter8 } from './ch-08'\nimport { chapter9 } from './ch-09'",
            1,
        )
        start = b.find("  {\n    number: 9,")
        end = b.find("  {\n    number: 10,")
        assert start > 0 and end > start, "book.ts: ch.9 object bounds not found"
        b = b[:start] + "  chapter9,\n\n" + b[end:]
        print("JOB 3: swapped chapter9 into book.ts (plannedLessons folded with the object)")
    # STATUS comment refresh (idempotent: the RUN 11 STATUS block replaced by
    # the RUN 12 block naming all nine chapters)
    if "PHYSICS RUN 12, 2026-12-09 — ch.1" in b:
        print("JOB 3b: STATUS already the RUN 12 block (idempotent re-run)")
    else:
        m = re.search(r" \* STATUS: IN-PROGRESS \(PHYSICS RUN 11, 2026-12-08 — ch\.1.*?complete\)\.\n", b, re.S)
        assert m, "STATUS comment not found in book.ts"
        new = (
            " * STATUS: IN-PROGRESS (PHYSICS RUN 12, 2026-12-09 \u2014 ch.1 'What Physics\n"
            " * Measures' CLOSED COMPLETE 6 of 6 by RUN 3 (~35,300 chapter words);\n"
            " * ch.2 'Dimensions and Errors' CLOSED COMPLETE 6 of 6 by RUN 4\n"
            " * (37,291 chapter words); ch.3 'Motion in One Dimension' CLOSED\n"
            " * COMPLETE 6 of 6 by RUN 5 (39,097 chapter words); ch.4 'Force and\n"
            " * Newton's Laws' CLOSED COMPLETE 6 of 6 by RUN 6; ch.5 'Gravitation\n"
            " * at First Pass' CLOSED COMPLETE 6 of 6 by RUN 7 (44,308 chapter\n"
            " * words); ch.6 'Work, Energy and Power' CLOSED COMPLETE 6 of 6 by\n"
            " * RUN 8 (42,842 chapter words); ch.7 'Heat at First Pass' CLOSED\n"
            " * COMPLETE 6 of 6 by RUN 10 (50,853 chapter words); ch.8 'Waves and\n"
            " * Sound at First Pass' CLOSED COMPLETE 6 of 6 by RUN 11 (50,827\n"
            " * chapter words); ch.9 'Light at First Pass' CLOSED COMPLETE 6 of 6\n"
            " * by RUN 12 (60,393 chapter words, the book's largest \u2014 the first\n"
            " * chapter authored in the DLD slate palette from the start: 9.1\n"
            " * Reflection and Plane Mirrors, 9.2 Images in Spherical Mirrors,\n"
            " * 9.3 Refraction and the Refractive Index, 9.4 Lenses and the Lens\n"
            " * Formula, 9.5 Prisms, Dispersion and the Human Eye, 9.R The Light\n"
            " * Register \u2014 the 7 pointer-named planned titles folded into the\n"
            " * honest 6-lesson spine, the advanced Drive-TOC lines (cutting the\n"
            " * lens, silvered lens, polarization) folded out to the deep optics\n"
            " * book); the book stands 9 of 10 chapters complete \u2014 one chapter\n"
            " * remains, ch.10 'Electricity at First Pass').\n"
        )
        b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print(f"JOB 3b: STATUS refreshed in {BOOK}")


if __name__ == "__main__":
    job1_build_ch09()
    job2_build_verifier()
    job3_swap_book()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH09, VERIFY, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_pf9: done (files touched per amendment 7)")
