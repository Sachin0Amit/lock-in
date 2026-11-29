#!/usr/bin/env python3
"""assemble_run137.py — the RUN 137 assembler for the LockIn Library repo.

CLOSES GEOMETRY (book #5 of the mathematics shelf) chapter 8
'Ruler-and-Compass Constructions' COMPLETE (the whole-chapter swarm: four
seats engine-green — geo801 73/73, geo802 80/80 banked whole, geo803 98/98,
geo804 78/78): builds ch-08.ts from the FOUR wip parts, rebuilds
scripts/verify-book5-ch08.ts (the four v-harnesses wrapped whole as async
sections re-reading the SHIPPED chapter + Z: the CLOSED census — 4 lessons,
ids/numbers/titles verbatim, floors >= 8000, keys 24013|41230|30124|12403
pairwise distinct, book census ch.1-8 complete, 9-12 planned), swaps book.ts's
planned ch.8 object for the shipped chapter8 + refreshes the STATUS comment,
and updates the five older verifiers' Z19 census lines (chapters 9-12 still
planned, the run-137 close).

  JOB 1  build src/.../geometry/ch-08.ts   (four lessons + chapter export)
  JOB 2  build scripts/verify-book5-ch08.ts
  JOB 3  swap book.ts chapter8 + refresh STATUS comment
  JOB 4  update the Z19 census lines in the five older geometry verifiers

Run:  cd /home/z/my-project && python3 scripts/assemble_run137.py
"""

import os
import re
import time

ROOT = "/home/z/my-project"
GEO = os.path.join(ROOT, "src/data/library/books/mathematics/geometry")
WIP = os.path.join(ROOT, "docs/research/geo-ch08-wip")
CH08 = os.path.join(GEO, "ch-08.ts")
BOOK = os.path.join(GEO, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-book5-ch08.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = [f"part-geo80{i}.ts" for i in range(1, 5)]
LESSONS = [f"lessonGeo80{i}" for i in range(1, 5)]
VFILES = [f"v-geo80{i}.ts" for i in range(1, 5)]
OLD_VERS = [os.path.join(ROOT, f"scripts/verify-book5-ch0{n}.ts") for n in (1, 2, 3, 5, 6)]

IDS = [
    "geo-the-compass-and-straightedge-discipline",
    "geo-bisectors-perpendiculars-and-standard-triangles",
    "geo-tangents-and-similar-figures-by-construction",
    "geo-inscribed-circumscribed-and-the-regular-polygons",
]
TITLES = [
    "The Compass-and-Straightedge Discipline",
    "Bisectors, Perpendiculars and Standard Triangles",
    "Tangents and Similar Figures by Construction",
    "Inscribed, Circumscribed and the Regular Polygons",
]
KEYS = ["24013", "41230", "30124", "12403"]
PREREQS = [
    ["geo-the-undefined-words-and-the-defined-ones",
     "geo-euclids-five-postulates-the-rules-of-the-game",
     "geo-axioms-theorems-and-the-shape-of-a-proof",
     "geo-the-congruence-criteria-sas-asa-aas-sss-rhs"],
    ["geo-the-compass-and-straightedge-discipline",
     "geo-the-congruence-criteria-sas-asa-aas-sss-rhs",
     "geo-isosceles-triangles-the-classic-consequences",
     "geo-pythagoras-proved-the-theorem-earned"],
    ["geo-bisectors-perpendiculars-and-standard-triangles",
     "geo-tangents-and-the-alternate-segment-theorem",
     "geo-similar-figures-same-shape-at-any-scale",
     "geo-the-similarity-criteria-aa-sas-sss"],
    ["geo-tangents-and-similar-figures-by-construction",
     "geo-angles-in-a-circle-centre-circumference-segment",
     "geo-chords-and-arcs-the-first-circle-theorems",
     "geo-polygons-vertex-side-angle-sums-convexity"],
]


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


def planned_summary() -> str:
    """Extract the planned ch.8 summary string VERBATIM from book.ts."""
    b = READ(BOOK)
    m = re.search(r"(    summary:\n      'The discipline the rationalized[^\n]*',\n)", b)
    if m:
        return m.group(1)
    # idempotent re-run: the planned object was already swapped out — take the
    # summary VERBATIM from the shipped ch-08.ts chapter export instead.
    c = READ(CH08)
    m2 = re.search(r"(    summary:\n      'The discipline the rationalized[^\n]*',\n)", c)
    assert m2, "ch.8 summary not found in book.ts or ch-08.ts"
    return m2.group(1)


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 8 "Ruler-and-Compass Constructions" (CLOSED COMPLETE by
 * RUN 137, 2026-11-30 — the maths lane, whole-chapter cadence, v9.5 protocol,
 * the four-lesson first-wave swarm + one completion retry and one banked-whole
 * seat).
 *
 * The four seats: 8.1 'The Compass-and-Straightedge Discipline' (geo801
 * 73/73 — 27 engine + 46 pins, 10,363 words); 8.2 'Bisectors, Perpendiculars
 * and Standard Triangles' (geo802 80/80 — 34 + 46, banked whole by a seat
 * that died at the gateway deadline AFTER its final staged writes); 8.3
 * 'Tangents and Similar Figures by Construction' (geo803 98/98 — 48 + 50,
 * 10,247 words, the completion retry landed the tail sections); 8.4
 * 'Inscribed, Circumscribed and the Regular Polygons' (geo804 78/78 — 32 +
 * 46, 10,683 words, the chapter-closing seat). The master pin set:
 * scripts/pin_check_geo137.py 73/73.
 *
 * PROVENANCE: ground = the reference-scan-first pass (v9.2 amendment 9,
 * banked in docs/research/GEO_CH08_MASTER_PLAN.md + SOURCE_LOG's run-137
 * block): NCERT class X Mathematics ch. 11 'Constructions' (the real book,
 * downloaded — division of a segment in ratio m:n justified by the Basic
 * Proportionality Theorem, similar triangles per scale factor, tangents from
 * an external point), the NCERT class IX ch. 11 exercise register (the 90/45
 * degree justifications), the Euclid Elements canon (Book I props 9-12, Book
 * III prop 17, the Book IV register IV.1-IV.16 incl. the incircle IV.4, the
 * circumcircle IV.5, the hexagon IV.15 with its side-equals-radius
 * corollary, the 15-gon IV.16), the Gauss/Wantzel/Lindemann impossibility
 * canon, and the sibling geometry chapters 1-7 (the congruence engine, the
 * similarity/BPT arc, the circle-theorem arc). STUDY-NEVER-REPRODUCE
 * absolute: every roster, witness, figure, exercise and quiz item below is
 * OUR OWN, engine-pinned in scripts/verify-book5-ch08.ts (which re-runs the
 * verify-first harnesses against THIS file and closes with the CLOSED
 * chapter census).
 */
"""


def chapter_tail() -> str:
    lessons = ", ".join(LESSONS)
    return (
        "\nexport const chapter8: Chapter = {\n"
        "  number: 8,\n"
        "  slug: 'ruler-and-compass-constructions',\n"
        "  title: 'Ruler-and-Compass Constructions',\n"
        + planned_summary()
        + "  status: 'complete',\n"
        f"  lessons: [{lessons}],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def job1_build_ch08() -> None:
    chunks = []
    for i, part in enumerate(PARTS):
        text = strip_import(READ(os.path.join(WIP, part)))
        assert f"export const {LESSONS[i]}" in text, f"{part}: export {LESSONS[i]} missing"
        assert "import type" not in text, f"{part}: import line survived the strip"
        banner = (
            f"/* ================================================================== */\n"
            f"/* lesson 8.{i + 1} — from docs/research/geo-ch08-wip/{part}              */\n"
            f"/* ================================================================== */\n"
        )
        chunks.append(banner + text.strip("\n") + "\n")
    out = CHAPTER_HEAD + "\n".join(chunks) + chapter_tail()
    WRITE(CH08, out)
    print(f"JOB 1: wrote {CH08} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter8, lessonGeo801, lessonGeo802, lessonGeo803, lessonGeo804 } from '../src/data/library/books/mathematics/geometry/ch-08'
import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-book5-ch08.ts — the chapter verifier for GEOMETRY (book #5),
 * chapter 8 "Ruler-and-Compass Constructions" (CLOSED COMPLETE by RUN 137,
 * 2026-11-30 — 4 lessons, the whole-chapter swarm). VERIFY-FIRST per the
 * standing protocol: each lesson's ENGINE section ran green BEFORE its prose
 * was declared done — by its authoring agent against its part file — and the
 * PIN sections here RE-READ THE SHIPPED CHAPTER (the part imports redirected
 * to ch-08.ts). The whole-book key disjointness (the four new keys vs the 31
 * keys shipped in ch.1-7) is proven by scripts/pin_check_geo137.py (73/73).
 *
 *   (geo801) 8.1 engines + pins      (geo802) 8.2 engines + pins
 *   (geo803) 8.3 engines + pins      (geo804) 8.4 engines + pins
 *   (Z)      the CLOSED chapter census — the honest 4-of-4 shape
 *
 * Assembled by scripts/assemble_run137.py (on the assemble_run133.py
 * pattern): each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swaps.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH08_SRC = new URL('../src/data/library/books/mathematics/geometry/ch-08.ts', import.meta.url).pathname

"""

VER_TAIL = """
/* ================================================================== */
/* SECTION Z — the CLOSED chapter census                               */
/* ================================================================== */
async function sectionZ(): Promise<SectionResult> {
  let pass = 0
  let fail = 0
  const z = (name: string, ok: boolean, detail = ''): void => {
    if (ok) pass++
    else {
      fail++
      console.log(`  Z FAIL ${name} — ${detail}`)
    }
  }
  console.log('== SECTION Z: the CLOSED chapter census ==')
  z('Z01 chapter number is 8', chapter8.number === 8)
  z('Z02 chapter slug', chapter8.slug === 'ruler-and-compass-constructions', chapter8.slug)
  z('Z03 chapter status complete', chapter8.status === 'complete', chapter8.status)
  z('Z04 four lessons shipped', chapter8.lessons.length === 4, String(chapter8.lessons.length))
  z('Z05 plannedLessons is empty (nothing outstanding)', (chapter8.plannedLessons ?? []).length === 0, JSON.stringify(chapter8.plannedLessons ?? []))
  const ids = chapter8.lessons.map((l) => l.id)
  z('Z06 lesson ids in teaching order', JSON.stringify(ids) === JSON.stringify(['geo-the-compass-and-straightedge-discipline', 'geo-bisectors-perpendiculars-and-standard-triangles', 'geo-tangents-and-similar-figures-by-construction', 'geo-inscribed-circumscribed-and-the-regular-polygons']), ids.join(','))
  z('Z07 lesson numbers 8.1..8.4', JSON.stringify(chapter8.lessons.map((l) => l.number)) === JSON.stringify(['8.1', '8.2', '8.3', '8.4']), chapter8.lessons.map((l) => l.number).join(','))
  z('Z08 lesson titles exact (the planned census honoured)', JSON.stringify(chapter8.lessons.map((l) => l.title)) === JSON.stringify(['The Compass-and-Straightedge Discipline', 'Bisectors, Perpendiculars and Standard Triangles', 'Tangents and Similar Figures by Construction', 'Inscribed, Circumscribed and the Regular Polygons']), chapter8.lessons.map((l) => l.title).join(' | '))
  const wcs = chapter8.lessons.map((l) => countLessonWords(l))
  console.log(`  Z word counts: ${wcs.join(', ')}`)
  z('Z09 word floors (>= 8000 each)', wcs.every((w) => w >= 8000), wcs.join(', '))
  for (const [i, l] of chapter8.lessons.entries()) {
    z(`Z10.${i + 1} quiz block present`, l.blocks.some((b) => b.kind === 'quiz'))
    z(`Z11.${i + 1} exercises block present`, l.blocks.some((b) => b.kind === 'exercises'))
    z(`Z12.${i + 1} terms + formula cards present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'))
  }
  const expectedPrereqs: string[][] = [
    ['geo-the-undefined-words-and-the-defined-ones', 'geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-the-congruence-criteria-sas-asa-aas-sss-rhs'],
    ['geo-the-compass-and-straightedge-discipline', 'geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-isosceles-triangles-the-classic-consequences', 'geo-pythagoras-proved-the-theorem-earned'],
    ['geo-bisectors-perpendiculars-and-standard-triangles', 'geo-tangents-and-the-alternate-segment-theorem', 'geo-similar-figures-same-shape-at-any-scale', 'geo-the-similarity-criteria-aa-sas-sss'],
    ['geo-tangents-and-similar-figures-by-construction', 'geo-angles-in-a-circle-centre-circumference-segment', 'geo-chords-and-arcs-the-first-circle-theorems', 'geo-polygons-vertex-side-angle-sums-convexity'],
  ]
  for (const [i, l] of chapter8.lessons.entries()) {
    z(`Z13.${i + 1} prerequisites exact (the teaching chain)`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(expectedPrereqs[i]), JSON.stringify(l.prerequisites ?? []))
  }
  z('Z14 the shipped source exists', existsSync(CH08_SRC))
  const shippedText = readFileSync(CH08_SRC, 'utf8')
  z('Z15 the shipped source exports all four lessons', ['lessonGeo801', 'lessonGeo802', 'lessonGeo803', 'lessonGeo804'].every((n) => shippedText.includes(`export const ${n}`)))

  // ---- the book census (the honest closed-chapter shape) ----
  z('Z16 book status in-progress (4 chapters remain)', geometry.status === 'in-progress', geometry.status)
  z('Z17 twelve chapters planned', geometry.chapters.length === 12, String(geometry.chapters.length))
  z('Z18 chapters 1-8 complete', geometry.chapters.slice(0, 8).every((c) => c.status === 'complete'), geometry.chapters.slice(0, 8).map((c) => c.status).join('/'))
  z('Z19 chapters 9-12 still planned', geometry.chapters.slice(8).every((c) => c.status === 'planned'))
  z('Z20 the geo- prefix in use', ids.every((id) => id.startsWith('geo-')))
  z('Z21 every lesson carries a real body', chapter8.lessons.every((l) => l.blocks.length >= 10))
  const chapterWords = chapter8.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z22 the shipped body is non-trivial (> 30,000 words)', chapterWords > 30000, String(chapterWords))
  const keys = chapter8.lessons.map((l) => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  })
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  z('Z23 quiz keys are the pinned four, pairwise distinct', JSON.stringify(keys) === JSON.stringify(['24013', '41230', '30124', '12403']) && new Set(keys).size === 4, keys.join(','))
  z('Z24 the four lesson ids are unique', new Set(ids).size === 4)
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionGeo801(),
    await sectionGeo802(),
    await sectionGeo803(),
    await sectionGeo804(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-book5-ch08: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 8 CLOSED COMPLETE (4/4 lessons).')
}

main()
"""


def wrap_section(body: str, fn_name: str, lesson: str) -> str:
    tail = (
        "  await runPins()\n"
        "  const ep = engine.filter((c) => c.ok).length\n"
        "  const pp = pins.filter((c) => c.ok).length\n"
        f"  return {{ id: '{fn_name.replace('section', '')} engines+pins', pass: ep + pp, fail: engine.length - ep + pins.length - pp }}\n"
    )
    return f"async function {fn_name}(): Promise<SectionResult> {{\n{body}\n{tail}}}\n\n"


def job2_build_verifier() -> None:
    sections = []
    for i, vfile in enumerate(VFILES):
        v = READ(os.path.join(WIP, vfile))
        v = re.sub(r"^import \{ countLessonWords \} from '\.\./\.\./\.\./src/data/library/types'\n", "", v, flags=re.M)
        v = re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", "", v, flags=re.M)
        v = v.replace(f"mod = await import('./part-geo80{i + 1}')",
                      f"mod = await Promise.resolve({{ {LESSONS[i]} }})")
        # the staged-seat guard checks the part file relative to import.meta.url;
        # in the wrapper that is scripts/ — redirect the guard onto the SHIPPED
        # chapter source (the run-130 seam fix), so the pins always run.
        v = v.replace(f"existsSync(new URL('./part-geo80{i + 1}.ts', import.meta.url))",
                      "existsSync(CH08_SRC)")
        # the seats carry additional import blocks mid-file (above the pins);
        # inside a wrapped function those are illegal — strip every remaining
        # import/export-{} line from the section body (the wrapper's header
        # already imports countLessonWords/Lesson/existsSync/node:fs at top).
        v = re.sub(r"^import (type )?\{[^}]*\} from '[^']*'\n", "", v, flags=re.M)
        v = re.sub(r"^export \{\}\n", "", v, flags=re.M)
        cut = v.find("/* ------------------------------------------------------------------ */\n/* bottom harness")
        if cut < 0:
            cut = v.rfind("/* bottom harness")
        assert cut > 0, f"{vfile}: harness cut not found"
        v = v[:cut]
        sections.append(wrap_section(v, f"sectionGeo80{i + 1}", LESSONS[i]))
    out = VER_HEAD + "".join(sections) + VER_TAIL
    WRITE(VER, out)
    print(f"JOB 2: wrote {VER} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-08'" in b:
        print("JOB 3: book.ts already carries chapter8 (idempotent re-run)")
        return
    # add the import after the chapter7 import
    assert "import { chapter7 } from './ch-07'" in b, "chapter7 import line not found"
    b = b.replace("import { chapter7 } from './ch-07'",
                  "import { chapter7 } from './ch-07'\nimport { chapter8 } from './ch-08'")
    # swap the planned ch.8 object for the shipped chapter8
    m = re.search(r"  \{\n    number: 8,\n.*?\n  \},\n(?=  \{\n    number: 9,)", b, flags=re.S)
    assert m, "planned chapter-8 object not found in book.ts"
    b = b[: m.start()] + "  chapter8,\n" + b[m.end():]
    # refresh the STATUS comment
    m2 = re.search(r" \* STATUS: IN-PROGRESS \(runs 135\+136, 2026-11-29.*?\n \*/\n", b, flags=re.S)
    assert m2, "run-135+136 STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (run 137, 2026-11-30 — chapters 1-8 CLOSED\n"
        " * COMPLETE: ch.8 'Ruler-and-Compass Constructions' shipped all four\n"
        " * lessons by the run-137 whole-chapter swarm — 8.1 'The\n"
        " * Compass-and-Straightedge Discipline' (geo801 73/73), 8.2\n"
        " * 'Bisectors, Perpendiculars and Standard Triangles' (geo802 80/80,\n"
        " * banked whole by a deadline-dying seat), 8.3 'Tangents and Similar\n"
        " * Figures by Construction' (geo803 98/98 via the completion retry),\n"
        " * 8.4 'Inscribed, Circumscribed and the Regular Polygons' (geo804\n"
        " * 78/78) — every seat engine-green on the run-137 master pin set\n"
        " * (scripts/pin_check_geo137.py 73/73); ch.9 'Areas: Heron's Formula\n"
        " * and the Plane Region' rides the next fire).\n"
        " */\n"
    )
    b = b[: m2.start()] + new + b[m2.end():]
    WRITE(BOOK, b)
    print(f"JOB 3: swapped {BOOK} to chapter8 + refreshed STATUS (chapter 8 CLOSED COMPLETE)")


def job4_update_old_verifiers() -> None:
    n = 0
    for p in OLD_VERS:
        t = READ(p)
        old = "z('Z19 chapters 8-12 still planned (the census as of the run-136 repair)', geometry.chapters.slice(7).every((c) => c.status === 'planned'))"
        new = "z('Z19 chapters 9-12 still planned (the census as of the run-137 close)', geometry.chapters.slice(8).every((c) => c.status === 'planned'))"
        if old in t:
            WRITE(p, t.replace(old, new))
            n += 1
        elif new in t:
            print(f"JOB 4: {os.path.basename(p)} already on the run-137 census (idempotent)")
        else:
            print(f"JOB 4: {os.path.basename(p)} Z19 line not found — CHECK MANUALLY")
    print(f"JOB 4: updated {n} older verifiers' Z19 census lines")


if __name__ == "__main__":
    job1_build_ch08()
    job2_build_verifier()
    job3_swap_book()
    job4_update_old_verifiers()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH08, VER, BOOK) + tuple(OLD_VERS):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_run137: done (files touched per amendment 7)")
