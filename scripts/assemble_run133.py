#!/usr/bin/env python3
"""assemble_run133.py — the RUN 133 assembler for the LockIn Library repo.

CLOSES GEOMETRY (book #5 of the mathematics shelf) chapter 6 'Quadrilaterals
and Polygons' COMPLETE (the run-133 RE-AUTHOR per RESUME_POINTER — the
run-132 artifacts were destroyed uncommitted; the three PROVEN re-banked
specs were re-executed by the run-133 swarm and landed engine-green:
geo601 82/82, geo602 71/71, geo603 71/71): builds ch-06.ts from the THREE
wip parts, rebuilds scripts/verify-book5-ch06.ts (the three v-geo0X
harnesses wrapped whole as async sections re-reading the SHIPPED chapter +
Z: the CLOSED census — 3 lessons, ids/numbers/titles verbatim, floors
>= 8000, keys 24031|03142|40312 pairwise distinct, book census ch.1-6
complete, 7-12 planned), and swaps book.ts's planned ch.6 object for the
shipped chapter6 + refreshes the STATUS comment.

  JOB 1  build src/.../geometry/ch-06.ts   (three lessons + chapter export)
  JOB 2  build scripts/verify-book5-ch06.ts
  JOB 3  swap book.ts chapter6 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_run133.py
"""

import os
import re
import time

ROOT = "/home/z/my-project"
GEO = os.path.join(ROOT, "src/data/library/books/mathematics/geometry")
WIP = os.path.join(ROOT, "docs/research/geo-ch06-wip")
CH06 = os.path.join(GEO, "ch-06.ts")
BOOK = os.path.join(GEO, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-book5-ch06.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = [f"part-geo60{n}.ts" for n in range(1, 4)]
LESSONS = [f"lessonGeo0{n}" for n in range(1, 4)]
VFILES = [f"v-geo0{n}.ts" for n in range(1, 4)]


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


def planned_summary() -> str:
    """Extract the planned ch.6 summary string VERBATIM from book.ts."""
    b = READ(BOOK)
    m = re.search(r"(    summary:\n      'The parallelogram family[^\n]*',\n)", b)
    assert m, "planned ch.6 summary not found in book.ts"
    return m.group(1)


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 6 "Quadrilaterals and Polygons" (CLOSED COMPLETE by
 * RUN 133, 2026-11-29 — the maths lane, whole-chapter cadence, v9.2
 * protocol; the RE-AUTHOR the pointer ordered after run 132's uncommitted
 * artifacts were destroyed — the three PROVEN re-banked specs were
 * re-executed exactly, identical pins and quiz keys).
 *
 * The three seats: 6.1 'Parallelograms and Their Family Tree' (geo601
 * 82/82 — 36 engine + 46 pins); 6.2 'The Midpoint Theorem and the
 * Trapezium' (geo602 71/71 — 26 + 45); 6.3 'Polygons: Vertex, Side,
 * Angle Sums, Convexity' (geo603 71/71 — 24 + 47, the chapter-closing
 * seat). The master pin set: scripts/pin_check_geo132.py 58/58.
 *
 * PROVENANCE: ground = the reference-scan-first pass (v9.2 amendment 9,
 * banked in docs/research/GEO_CH06_MASTER_PLAN.md + SOURCE_LOG's run-132
 * block): the Common Core HSG-CO.C.11 / G-CO.C.10 / G-CO.A.3 standards
 * (thecorestandards.org, fetched verbatim), NCERT class-8 Mathematics
 * ch. 3 'Understanding Quadrilaterals' and class-9 'Quadrilaterals' /
 * Ganita Prakash (real books, web-grounded: the Th 8.1-8.10 arc, the
 * midpoint theorem + converse, the exemplar's Varignon), the trapezium
 * midsegment web canon (M = 1/2 (b1 + b2)), the polygon canon (diagonals
 * n(n-3)/2, exterior sum 360, regular interior/exterior), Illustrative
 * Mathematics Geometry 2.2.13, and S.L. Loney's Plane Trigonometry ch. XVI
 * (the Drive library's real book) as the ground-check — plus the sibling
 * geometry chapters 3-5 (the congruence engine, similarity/BPT, the
 * symmetry re-reads). STUDY-NEVER-REPRODUCE absolute: every roster,
 * witness, figure, exercise and quiz item below is OUR OWN, engine-pinned
 * in scripts/verify-book5-ch06.ts (which re-runs the verify-first
 * harnesses against THIS file and closes with the CLOSED chapter census).
 */
"""


def chapter_tail() -> str:
    lessons = ", ".join(LESSONS)
    return (
        "\nexport const chapter6: Chapter = {\n"
        "  number: 6,\n"
        "  slug: 'quadrilaterals-and-polygons',\n"
        "  title: 'Quadrilaterals and Polygons',\n"
        + planned_summary()
        + "  status: 'complete',\n"
        f"  lessons: [{lessons}],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def job1_build_ch06() -> None:
    chunks = []
    for i, part in enumerate(PARTS):
        text = strip_import(READ(os.path.join(WIP, part)))
        assert f"export const {LESSONS[i]}" in text, f"{part}: export {LESSONS[i]} missing"
        assert "import type" not in text, f"{part}: import line survived the strip"
        banner = (
            f"/* ================================================================== */\n"
            f"/* lesson 6.{i + 1} — from docs/research/geo-ch06-wip/{part}              */\n"
            f"/* ================================================================== */\n"
        )
        chunks.append(banner + text.strip("\n") + "\n")
    out = CHAPTER_HEAD + "\n".join(chunks) + chapter_tail()
    WRITE(CH06, out)
    print(f"JOB 1: wrote {CH06} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter6, lessonGeo01, lessonGeo02, lessonGeo03 } from '../src/data/library/books/mathematics/geometry/ch-06'
import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-book5-ch06.ts — the chapter verifier for GEOMETRY (book #5),
 * chapter 6 "Quadrilaterals and Polygons" (CLOSED COMPLETE by RUN 133,
 * 2026-11-29 — 3 lessons, the RE-AUTHOR the pointer ordered). VERIFY-FIRST
 * per the standing protocol: each lesson's ENGINE section ran green BEFORE
 * its prose was declared done — by its authoring agent against its part
 * file — and the PIN sections here RE-READ THE SHIPPED CHAPTER (the part
 * imports redirected to ch-06.ts).
 *
 *   (geo601) 6.1 engines + pins      (geo602) 6.2 engines + pins
 *   (geo603) 6.3 engines + pins
 *   (Z)      the CLOSED chapter census — the honest 3-of-3 shape
 *
 * Assembled by scripts/assemble_run133.py (on the assemble_run131.py
 * pattern): each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swaps.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH06_SRC = new URL('../src/data/library/books/mathematics/geometry/ch-06.ts', import.meta.url).pathname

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
  z('Z01 chapter number is 6', chapter6.number === 6)
  z('Z02 chapter slug', chapter6.slug === 'quadrilaterals-and-polygons', chapter6.slug)
  z('Z03 chapter status complete', chapter6.status === 'complete', chapter6.status)
  z('Z04 three lessons shipped', chapter6.lessons.length === 3, String(chapter6.lessons.length))
  z('Z05 plannedLessons is empty (nothing outstanding)', (chapter6.plannedLessons ?? []).length === 0, JSON.stringify(chapter6.plannedLessons ?? []))
  const ids = chapter6.lessons.map((l) => l.id)
  z('Z06 lesson ids in teaching order', JSON.stringify(ids) === JSON.stringify(['geo-parallelograms-and-their-family-tree', 'geo-the-midpoint-theorem-and-the-trapezium', 'geo-polygons-vertex-side-angle-sums-convexity']), ids.join(','))
  z('Z07 lesson numbers 6.1..6.3', JSON.stringify(chapter6.lessons.map((l) => l.number)) === JSON.stringify(['6.1', '6.2', '6.3']), chapter6.lessons.map((l) => l.number).join(','))
  z('Z08 lesson titles exact (the planned census honoured)', JSON.stringify(chapter6.lessons.map((l) => l.title)) === JSON.stringify(['Parallelograms and Their Family Tree', 'The Midpoint Theorem and the Trapezium', 'Polygons: Vertex, Side, Angle Sums, Convexity']), chapter6.lessons.map((l) => l.title).join(' | '))
  const wcs = chapter6.lessons.map((l) => countLessonWords(l))
  console.log(`  Z word counts: ${wcs.join(', ')}`)
  z('Z09 word floors (>= 8000 each)', wcs.every((w) => w >= 8000), wcs.join(', '))
  for (const [i, l] of chapter6.lessons.entries()) {
    z(`Z10.${i + 1} quiz block present`, l.blocks.some((b) => b.kind === 'quiz'))
    z(`Z11.${i + 1} exercises block present`, l.blocks.some((b) => b.kind === 'exercises'))
    z(`Z12.${i + 1} terms + formula cards present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'))
  }
  const expectedPrereqs: string[][] = [
    ['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-rigid-motions-slides-flips-and-turns'],
    ['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-the-basic-proportionality-theorem-thales', 'geo-line-and-rotational-symmetry'],
    ['fm-triangles-and-the-angle-sum', 'geo-line-and-rotational-symmetry', 'geo-parallelograms-and-their-family-tree'],
  ]
  for (const [i, l] of chapter6.lessons.entries()) {
    z(`Z13.${i + 1} prerequisites exact (the teaching chain)`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(expectedPrereqs[i]), JSON.stringify(l.prerequisites ?? []))
  }
  z('Z14 the shipped source exists', existsSync(CH06_SRC))
  const shippedText = readFileSync(CH06_SRC, 'utf8')
  z('Z15 the shipped source exports all three lessons', ['lessonGeo01', 'lessonGeo02', 'lessonGeo03'].every((n) => shippedText.includes(`export const ${n}`)))

  // ---- the book census (the honest closed-chapter shape) ----
  z('Z16 book status in-progress (6 chapters remain)', geometry.status === 'in-progress', geometry.status)
  z('Z17 twelve chapters planned', geometry.chapters.length === 12, String(geometry.chapters.length))
  z('Z18 chapters 1-6 complete', geometry.chapters.slice(0, 6).every((c) => c.status === 'complete'), geometry.chapters.slice(0, 6).map((c) => c.status).join('/'))
  z('Z19 chapters 7-12 still planned', geometry.chapters.slice(6).every((c) => c.status === 'planned'))
  z('Z20 the geo- prefix in use', ids.every((id) => id.startsWith('geo-')))
  z('Z21 every lesson carries a real body', chapter6.lessons.every((l) => l.blocks.length >= 10))
  const chapterWords = chapter6.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z22 the shipped body is non-trivial (> 27,000 words)', chapterWords > 27000, String(chapterWords))
  const keys = chapter6.lessons.map((l) => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  })
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  z('Z23 quiz keys are the pinned three, pairwise distinct', JSON.stringify(keys) === JSON.stringify(['24031', '03142', '40312']) && new Set(keys).size === 3, keys.join(','))
  z('Z24 the three lesson ids are unique', new Set(ids).size === 3)
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionGeo601(),
    await sectionGeo602(),
    await sectionGeo603(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-book5-ch06: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 6 CLOSED COMPLETE (3/3 lessons).')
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
        v = v.replace(f"mod = await import('./part-geo60{i + 1}')",
                      f"mod = await Promise.resolve({{ {LESSONS[i]} }})")
        # the staged-seat guard checks the part file relative to import.meta.url;
        # in the wrapper that is scripts/ — redirect the guard onto the SHIPPED
        # chapter source (the run-130 seam fix), so the pins always run.
        v = v.replace(f"existsSync(new URL('./part-geo60{i + 1}.ts', import.meta.url))",
                      "existsSync(CH06_SRC)")
        # the seats carry additional import blocks mid-file (above the pins);
        # inside a wrapped function those are illegal — strip every remaining
        # import/export-{} line from the section body (the wrapper's header
        # already imports countLessonWords/Lesson/existsSync/node:fs at top).
        v = re.sub(r"^import (type )?\{[^}]*\} from '[^']*'\n", "", v, flags=re.M)
        v = re.sub(r"^export \{\}\n", "", v, flags=re.M)
        cut = v.find("/* ------------------------------------------------------------------ */\n/* bottom harness")
        if cut < 0:
            cut = v.find("/* bottom harness")
        assert cut > 0, f"{vfile}: harness cut not found"
        v = v[:cut]
        sections.append(wrap_section(v, f"sectionGeo60{i + 1}", LESSONS[i]))
    out = VER_HEAD + "".join(sections) + VER_TAIL
    WRITE(VER, out)
    print(f"JOB 2: wrote {VER} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-06'" in b:
        print("JOB 3: book.ts already carries chapter6 (idempotent re-run)")
        return
    # add the import after the chapter5 import
    assert "import { chapter5 } from './ch-05'" in b, "chapter5 import line not found"
    b = b.replace("import { chapter5 } from './ch-05'",
                  "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'")
    # swap the planned ch.6 object for the shipped chapter6
    m = re.search(r"  \{\n    number: 6,\n.*?\n  \},\n(?=  \{\n    number: 7,)", b, flags=re.S)
    assert m, "planned chapter-6 object not found in book.ts"
    b = b[: m.start()] + "  chapter6,\n" + b[m.end():]
    # refresh the STATUS comment
    m2 = re.search(r" \* STATUS: IN-PROGRESS \(run 131, 2026-11-28.*?\n(?: \*.*\n)*", b)
    assert m2, "run-131 STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (run 133, 2026-11-29 — chapters 1-6 CLOSED\n"
        " * COMPLETE: ch.6 'Quadrilaterals and Polygons' shipped all three\n"
        " * lessons by the run-133 first-wave swarm — the RE-AUTHOR the\n"
        " * pointer ordered after run 132's artifacts were destroyed, the\n"
        " * PROVEN re-banked specs re-executed exactly: 6.1 'Parallelograms\n"
        " * and Their Family Tree', 6.2 'The Midpoint Theorem and the\n"
        " * Trapezium', 6.3 'Polygons: Vertex, Side, Angle Sums, Convexity'\n"
        " * — every seat landed engine-green on the run-132 master pin set\n"
        " * (scripts/pin_check_geo132.py 58/58); ch.7 'The Circle' rides the\n"
        " * next fire).\n"
        " */\n"
    )
    b = b[: m2.start()] + new + b[m2.end():]
    WRITE(BOOK, b)
    print(f"JOB 3: swapped {BOOK} to chapter6 + refreshed STATUS (chapter 6 CLOSED COMPLETE)")


if __name__ == "__main__":
    job1_build_ch06()
    job2_build_verifier()
    job3_swap_book()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH06, VER, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_run133: done (files touched per amendment 7)")
