#!/usr/bin/env python3
"""assemble_run140.py — the RUN 140 assembler for the LockIn Library repo.

CLOSES GEOMETRY (book #5 of the mathematics shelf) chapter 9
'Areas: Heron's Formula and the Plane Region' COMPLETE (the whole-chapter
cadence across runs 138-140: three seats engine-green — geo901 banked 58/58,
geo902 banked 73/73, geo903 the RUN 139 timed-out stray VALIDATED + REPAIRED
by the orchestrator at RUN 140 — the Exercise 7 plate repriced to radius 12,
the flag outline decimal corrected in three places, the garden fiction prose
fixed, the 3π last-digit rounding, the slice-witness table added — and
banked at 124/124 by the orchestrator-written v-geo903): builds ch-09.ts from
the THREE wip parts, rebuilds scripts/verify-book5-ch09.ts (the three
v-harnesses wrapped whole as async sections re-reading the SHIPPED chapter +
Z: the CLOSED census — 3 lessons, ids/numbers/titles verbatim, floors >= 8000,
keys 32014|41023|14302 pairwise distinct AND disjoint from every quiz key
shipped in ch.1-8, book census ch.1-9 complete, 10-12 planned), swaps book.ts's
planned ch.9 object for the shipped chapter9 + refreshes the STATUS comment,
and updates the six older verifiers' Z19 census lines (chapters 10-12 still
planned, the run-140 close).

  JOB 1  build src/.../geometry/ch-09.ts   (three lessons + chapter export)
  JOB 2  build scripts/verify-book5-ch09.ts
  JOB 3  swap book.ts chapter9 + refresh STATUS comment
  JOB 4  update the Z19 census lines in the six older geometry verifiers

Run:  cd /home/z/my-project && python3 scripts/assemble_run140.py
"""

import os
import re
import time

ROOT = "/home/z/my-project"
GEO = os.path.join(ROOT, "src/data/library/books/mathematics/geometry")
WIP = os.path.join(ROOT, "docs/research/geo-ch09-wip")
CH09 = os.path.join(GEO, "ch-09.ts")
BOOK = os.path.join(GEO, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-book5-ch09.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-geo901.ts", "part-geo902.ts", "part-geo903.ts"]
LESSONS = ["lessonGeo901", "lessonGeo902", "lessonGeo903"]
VFILES = ["v-geo901.ts", "v-geo902.ts", "v-geo903.ts"]
OLD_VERS = [os.path.join(ROOT, f"scripts/verify-book5-ch0{n}.ts") for n in (1, 2, 3, 5, 6, 8)]

IDS = [
    "geo-areas-of-rectangles-parallelograms-and-triangles",
    "geo-herons-formula-derived",
    "geo-sectors-segments-and-combinations-of-figures",
]
TITLES = [
    "Areas of Rectangles, Parallelograms and Triangles",
    "Heron\u2019s Formula, Derived",
    "Sectors, Segments and Combinations of Figures",
]
KEYS = ["32014", "41023", "14302"]
PREREQS = [
    ["geo-the-undefined-words-and-the-defined-ones",
     "geo-euclids-five-postulates-the-rules-of-the-game",
     "geo-pythagoras-proved-the-theorem-earned",
     "geo-parallelograms-and-their-family-tree"],
    ["geo-pythagoras-proved-the-theorem-earned",
     "geo-parallelograms-and-their-family-tree",
     "geo-areas-of-rectangles-parallelograms-and-triangles"],
    ["geo-areas-of-rectangles-parallelograms-and-triangles",
     "geo-herons-formula-derived",
     "geo-angles-in-a-circle-centre-circumference-segment"],
]


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


def planned_summary() -> str:
    """Extract the planned ch.9 summary string VERBATIM from book.ts."""
    b = READ(BOOK)
    m = re.search(r"(    summary:\n      'Area as a proved quantity[^\n]*',\n)", b)
    if m:
        return m.group(1)
    # idempotent re-run: the planned object was already swapped out — take the
    # summary VERBATIM from the shipped ch-09.ts chapter export instead.
    c = READ(CH09)
    m2 = re.search(r"(    summary:\n      'Area as a proved quantity[^\n]*',\n)", c)
    assert m2, "ch.9 summary not found in book.ts or ch-09.ts"
    return m2.group(1)


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 9 "Areas: Heron's Formula and the Plane Region" (CLOSED
 * COMPLETE by RUN 140, 2026-11-30 — the maths lane, whole-chapter cadence,
 * v9.6 protocol — three seats banked across runs 138-140).
 *
 * The three seats: 9.1 'Areas of Rectangles, Parallelograms and Triangles'
 * (geo901, banked harness-green v-geo901 58/58); 9.2 'Heron's Formula,
 * Derived' (geo902, banked v-geo902 73/73 — 8,073 words, 8+3 figures, written
 * WHOLE by the orchestrator at RUN 139 after the four-authoring-agent wall);
 * 9.3 'Sectors, Segments and Combinations of Figures' (geo903 — the RUN 139
 * timed-out stray VALIDATED at RUN 140 against spec-geo903.md +
 * scripts/pin_check_geo138.py, then REPAIRED by the orchestrator: the
 * Exercise 7 solution plate repriced honestly to radius 12, the flag outline
 * decimal corrected in three places (12 + 16 + 2√61 ≈ 43.6204994), the
 * garden forgetting-trap prose fixed to its true arithmetic, the 3π quiz
 * option rounded to 9.4247780, and the slice-witness table added — banked
 * v-geo903 124/124, 10,207 words, 10 body + 3 solution figures, quiz
 * [1,4,3,0,2]). The master pin set: scripts/pin_check_geo138.py 98/98.
 *
 * PROVENANCE: ground = the reference-scan-first pass (v9.2 amendment 9,
 * banked in docs/research/GEO_CH09_MASTER_PLAN.md + SOURCE_LOG's run-138
 * block): NCERT class IX Mathematics ch. 12 'Heron's Formula' and ch. 11
 * 'Areas of Parallelograms and Triangles' (the real books — the equal-area
 * figures register, Heron's s-formula with its numeric routes), the NCERT
 * class VII perimeter-and-area register (the circle's regions), the
 * mensuration canon (sector = θ/360 · πr², the segment machine, the
 * inscribed-n-gon walk to π), Archimedes' Measurement of a Circle (the
 * 96-gon bounds 3 10/71 < π < 3 1/7 — stated historically, never
 * reproduced), and the sibling geometry chapters 1-8 (the ratio bank from
 * the bisected equilateral, the Pythagoras engine, the altitude craft).
 * STUDY-NEVER-REPRODUCE absolute: every roster, witness, figure, exercise
 * and quiz item below is OUR OWN, engine-pinned in
 * scripts/verify-book5-ch09.ts (which re-runs the verify-first harnesses
 * against THIS file and closes with the CLOSED chapter census).
 */
"""


def chapter_tail() -> str:
    lessons = ", ".join(LESSONS)
    return (
        "\nexport const chapter9: Chapter = {\n"
        "  number: 9,\n"
        "  slug: 'areas-in-geometry',\n"
        "  title: 'Areas: Heron\u2019s Formula and the Plane Region',\n"
        + planned_summary()
        + "  status: 'complete',\n"
        f"  lessons: [{lessons}],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def job1_build_ch09() -> None:
    chunks = []
    for i, part in enumerate(PARTS):
        text = strip_import(READ(os.path.join(WIP, part)))
        assert f"export const {LESSONS[i]}" in text, f"{part}: export {LESSONS[i]} missing"
        assert "import type" not in text, f"{part}: import line survived the strip"
        banner = (
            f"/* ================================================================== */\n"
            f"/* lesson 9.{i + 1} — from docs/research/geo-ch09-wip/{part}              */\n"
            f"/* ================================================================== */\n"
        )
        chunks.append(banner + text.strip("\n") + "\n")
    out = CHAPTER_HEAD + "\n".join(chunks) + chapter_tail()
    WRITE(CH09, out)
    print(f"JOB 1: wrote {CH09} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter9, lessonGeo901, lessonGeo902, lessonGeo903 } from '../src/data/library/books/mathematics/geometry/ch-09'
import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-book5-ch09.ts — the chapter verifier for GEOMETRY (book #5),
 * chapter 9 "Areas: Heron's Formula and the Plane Region" (CLOSED COMPLETE
 * by RUN 140, 2026-11-30 — 3 lessons banked across runs 138-140).
 * VERIFY-FIRST per the standing protocol: each lesson's ENGINE section ran
 * green BEFORE its prose was declared done — by its authoring agent (901,
 * 902) or by the orchestrator's validation pass (903, the repaired stray) —
 * and the PIN sections here RE-READ THE SHIPPED CHAPTER (the part guards
 * redirected to ch-09.ts). The whole-book key disjointness (the three new
 * keys vs EVERY quiz key shipped in ch.1-8) is asserted live in section Z.
 *
 *   (geo901) 9.1 engines + pins      (geo902) 9.2 engines + pins
 *   (geo903) 9.3 engines + pins      (Z)      the CLOSED chapter census
 *
 * Assembled by scripts/assemble_run140.py (on the assemble_run137.py
 * pattern): each v-file wrapped whole as one async section (its local
 * counters stay function-scoped); the only edits are the documented
 * part-guard redirects and the verdict-block swaps.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH09_SRC = new URL('../src/data/library/books/mathematics/geometry/ch-09.ts', import.meta.url).pathname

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
  z('Z01 chapter number is 9', chapter9.number === 9)
  z('Z02 chapter slug', chapter9.slug === 'areas-in-geometry', chapter9.slug)
  z('Z03 chapter status complete', chapter9.status === 'complete', chapter9.status)
  z('Z04 three lessons shipped', chapter9.lessons.length === 3, String(chapter9.lessons.length))
  z('Z05 plannedLessons is empty (nothing outstanding)', (chapter9.plannedLessons ?? []).length === 0, JSON.stringify(chapter9.plannedLessons ?? []))
  const ids = chapter9.lessons.map((l) => l.id)
  z('Z06 lesson ids in teaching order', JSON.stringify(ids) === JSON.stringify(['geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-herons-formula-derived', 'geo-sectors-segments-and-combinations-of-figures']), ids.join(','))
  z('Z07 lesson numbers 9.1..9.3', JSON.stringify(chapter9.lessons.map((l) => l.number)) === JSON.stringify(['9.1', '9.2', '9.3']), chapter9.lessons.map((l) => l.number).join(','))
  z('Z08 lesson titles exact (the planned census honoured)', JSON.stringify(chapter9.lessons.map((l) => l.title)) === JSON.stringify(['Areas of Rectangles, Parallelograms and Triangles', 'Heron\\u2019s Formula, Derived', 'Sectors, Segments and Combinations of Figures']), chapter9.lessons.map((l) => l.title).join(' | '))
  const wcs = chapter9.lessons.map((l) => countLessonWords(l))
  console.log(`  Z word counts: ${wcs.join(', ')}`)
  z('Z09 word floors (>= 8000 each)', wcs.every((w) => w >= 8000), wcs.join(', '))
  for (const [i, l] of chapter9.lessons.entries()) {
    z(`Z10.${i + 1} quiz block present`, l.blocks.some((b) => b.kind === 'quiz'))
    z(`Z11.${i + 1} exercises block present`, l.blocks.some((b) => b.kind === 'exercises'))
    z(`Z12.${i + 1} terms + formula cards present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'))
  }
  const expectedPrereqs: string[][] = [
    ['geo-the-undefined-words-and-the-defined-ones', 'geo-euclids-five-postulates-the-rules-of-the-game', 'geo-pythagoras-proved-the-theorem-earned', 'geo-parallelograms-and-their-family-tree'],
    ['geo-pythagoras-proved-the-theorem-earned', 'geo-parallelograms-and-their-family-tree', 'geo-areas-of-rectangles-parallelograms-and-triangles'],
    ['geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-herons-formula-derived', 'geo-angles-in-a-circle-centre-circumference-segment'],
  ]
  for (const [i, l] of chapter9.lessons.entries()) {
    z(`Z13.${i + 1} prerequisites exact (the teaching chain)`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(expectedPrereqs[i]), JSON.stringify(l.prerequisites ?? []))
  }
  z('Z14 the shipped source exists', existsSync(CH09_SRC))
  const shippedText = readFileSync(CH09_SRC, 'utf8')
  z('Z15 the shipped source exports all three lessons', ['lessonGeo901', 'lessonGeo902', 'lessonGeo903'].every((n) => shippedText.includes(`export const ${n}`)))
  // ---- the book census (the honest closed-chapter shape) ----
  z('Z16 book status in-progress (3 chapters remain)', geometry.status === 'in-progress', geometry.status)
  z('Z17 twelve chapters planned', geometry.chapters.length === 12, String(geometry.chapters.length))
  z('Z18 chapters 1-9 complete', geometry.chapters.slice(0, 9).every((c) => c.status === 'complete'), geometry.chapters.slice(0, 9).map((c) => c.status).join('/'))
  z('Z19 chapters 10-12 still planned (the census as of the run-140 close)', geometry.chapters.slice(9).every((c) => c.status === 'planned'))
  z('Z20 the geo- prefix in use', ids.every((id) => id.startsWith('geo-')))
  z('Z21 every lesson carries a real body', chapter9.lessons.every((l) => l.blocks.length >= 10))
  const chapterWords = chapter9.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z22 the shipped body is non-trivial (> 24,000 words)', chapterWords > 24000, String(chapterWords))
  const keys = chapter9.lessons.map((l) => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  })
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  z('Z23 quiz keys are the pinned three, pairwise distinct', JSON.stringify(keys) === JSON.stringify(['32014', '41023', '14302']) && new Set(keys).size === 3, keys.join(','))
  // the whole-book key disjointness: the three new keys vs EVERY quiz key
  // shipped in chapters 1-8 (31 shipped lessons before this close)
  const shippedKeys: string[] = []
  for (const c of geometry.chapters.slice(0, 8)) {
    for (const l of c.lessons) {
      const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
      if (qb) shippedKeys.push(qb.items.map((i) => i.answer).join(''))
    }
  }
  console.log(`  Z shipped quiz keys in ch.1-8: ${shippedKeys.length}`)
  z('Z24 the three new keys are disjoint from ALL shipped keys', shippedKeys.length >= 30 && shippedKeys.every((k) => !keys.includes(k)), JSON.stringify(shippedKeys.filter((k) => keys.includes(k))))
  z('Z25 the three lesson ids are unique', new Set(ids).size === 3)
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionGeo901(),
    await sectionGeo902(),
    await sectionGeo903(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-book5-ch09: verdict ================')
  let pass = 0
  let fail = 0
  for (const r of results) {
    console.log(`  ${r.id}: ${r.pass} pass, ${r.fail} fail`)
    pass += r.pass
    fail += r.fail
  }
  console.log(`================ TOTAL: ${pass} pass, ${fail} fail ================`)
  if (fail > 0) process.exit(1)
}

void main()
"""


def wrap_section(body: str, fn_name: str, seat: str) -> str:
    tail = f"  return {{ id: '{seat} engines+pins', pass, fail }}\n"
    return f"async function {fn_name}(): Promise<SectionResult> {{\n{body}\n{tail}}}\n\n"


# per-lesson region slices: the pin checks were written against ONE part file;
# against the shipped chapter they must audit only their own lesson's region
# (from the lesson's export line to the next export marker).
REGION = {
    0: ("export const lessonGeo901", "export const lessonGeo902"),
    1: ("export const lessonGeo902", "export const lessonGeo903"),
    # 9.3's pins audit helper code that sits ABOVE the lesson export — start
    # the region at the part banner so the helpers are inside the slice
    2: ("/* lesson 9.3", "export const chapter9"),
}


def job2_build_verifier() -> None:
    sections = []
    for i, vfile in enumerate(VFILES):
        v = READ(os.path.join(WIP, vfile))
        # strip the module-level imports/export{} (illegal inside a function)
        v = re.sub(r"^import \{[^}]*\} from '[^']*'\n", "", v, flags=re.M)
        v = re.sub(r"^import type \{[^}]*\} from '[^']*'\n", "", v, flags=re.M)
        v = re.sub(r"^export \{\}\n", "", v, flags=re.M)
        # redirect the part-guard onto the SHIPPED chapter source, SLICED to
        # this lesson's own region (the run-140 seam fix: the per-part count
        # pins stay exact against the three-lesson chapter)
        start_m, end_m = REGION[i]
        redirect = (
            "const SHIPPED = readFileSync(CH09_SRC, 'utf8')\n"
            f"  const PART = SHIPPED.slice(SHIPPED.indexOf('{start_m}'), SHIPPED.indexOf('{end_m}'))"
        )
        v = v.replace(f"const PART = new URL('./part-geo90{i + 1}.ts', import.meta.url).pathname", redirect)
        assert "const PART = SHIPPED.slice" in v, f"{vfile}: PART redirect failed"
        # the section body reads the audit target as a FILE — with PART now the
        # content slice itself, alias src onto PART directly
        v = v.replace("const src = readFileSync(PART, 'utf8')", "const src = PART")
        assert "const src = PART" in v, f"{vfile}: src alias failed"
        # the guard: PART is now a content SLICE, not a file path — existsSync
        # would be false forever. Guard on non-empty content instead (the
        # shipped chapter source is always present).
        v = v.replace("if (existsSync(PART)) {", "if (PART.length > 0) {")
        assert "if (PART.length > 0) {" in v, f"{vfile}: guard redirect failed"
        # cut the bottom verdict block (console.log === ... + process.exit)
        cut = v.find("\nconsole.log(`\\n=== v-geo90")
        if cut < 0:
            cut = v.find("console.log(`\\n=== v-geo90")
        assert cut > 0, f"{vfile}: verdict block not found"
        v = v[:cut]
        sections.append(wrap_section(v, f"sectionGeo90{i + 1}", f"geo90{i + 1}"))
    out = VER_HEAD + "".join(sections) + VER_TAIL
    WRITE(VER, out)
    print(f"JOB 2: wrote {VER} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-09'" in b:
        print("JOB 3: book.ts already carries chapter9 (idempotent re-run)")
        return
    assert "import { chapter8 } from './ch-08'" in b, "chapter8 import line not found"
    b = b.replace("import { chapter8 } from './ch-08'",
                  "import { chapter8 } from './ch-08'\nimport { chapter9 } from './ch-09'")
    # swap the planned ch.9 object for the shipped chapter9
    m = re.search(r"  \{\n    number: 9,\n.*?\n  \},\n(?=  \{\n    number: 10,)", b, flags=re.S)
    assert m, "planned chapter-9 object not found in book.ts"
    b = b[: m.start()] + "  chapter9,\n" + b[m.end():]
    # refresh the STATUS comment
    m2 = re.search(r" \* STATUS: IN-PROGRESS \(run 137, 2026-11-30.*?\n \*/\n", b, flags=re.S)
    assert m2, "run-137 STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (run 140, 2026-11-30 — chapters 1-9 CLOSED\n"
        " * COMPLETE: ch.9 'Areas: Heron's Formula and the Plane Region'\n"
        " * shipped all three lessons across the run-138/139/140 arc — 9.1\n"
        " * 'Areas of Rectangles, Parallelograms and Triangles' (geo901,\n"
        " * banked v-geo901 58/58), 9.2 'Heron's Formula, Derived' (geo902,\n"
        " * banked v-geo902 73/73, written whole by the orchestrator), 9.3\n"
        " * 'Sectors, Segments and Combinations of Figures' (geo903, the\n"
        " * run-139 stray validated + repaired by the orchestrator at RUN\n"
        " * 140 — banked v-geo903 124/124) — every seat engine-green on the\n"
        " * run-138 master pin set (scripts/pin_check_geo138.py 98/98);\n"
        " * ch.10 'Surface Areas and Volumes' rides the next fire).\n"
        " */\n"
    )
    b = b[: m2.start()] + new + b[m2.end():]
    WRITE(BOOK, b)
    print(f"JOB 3: swapped {BOOK} to chapter9 + refreshed STATUS (chapter 9 CLOSED COMPLETE)")


def job4_update_old_verifiers() -> None:
    n = 0
    for p in OLD_VERS:
        t = READ(p)
        old137 = "z('Z19 chapters 9-12 still planned (the census as of the run-137 close)', geometry.chapters.slice(8).every((c) => c.status === 'planned'))"
        old137b = "z('Z19 chapters 9-12 still planned', geometry.chapters.slice(8).every((c) => c.status === 'planned'))"
        new = "z('Z19 chapters 10-12 still planned (the census as of the run-140 close)', geometry.chapters.slice(9).every((c) => c.status === 'planned'))"
        if old137 in t:
            WRITE(p, t.replace(old137, new))
            n += 1
        elif old137b in t:
            WRITE(p, t.replace(old137b, new))
            n += 1
        elif new in t:
            print(f"JOB 4: {os.path.basename(p)} already on the run-140 census (idempotent)")
        else:
            print(f"JOB 4: {os.path.basename(p)} Z19 line not found — CHECK MANUALLY")
    print(f"JOB 4: updated {n} older verifiers' Z19 census lines")


if __name__ == "__main__":
    job1_build_ch09()
    job2_build_verifier()
    job3_swap_book()
    job4_update_old_verifiers()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH09, VER, BOOK) + tuple(OLD_VERS):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_run140: done (files touched per amendment 7)")
