#!/usr/bin/env python3
"""assemble_run141.py — the RUN 142 assembler for the LockIn Library repo.

CLOSES GEOMETRY (book #5 of the mathematics shelf) chapter 10
'Surface Areas and Volumes' COMPLETE (the whole-chapter cadence across runs
141-142: five seats — geo101 banked 99/99 and geo104 banked 104/104 in RUN
141; geo103 completed by the RUN 142 C-tail agent (107/13 -> 122/0); geo105
body banked in RUN 141 + tail and PINS gates completed by the RUN 142 E-tail
agent (72/0 engine-only -> 108/0); geo102 authored by the RUN 142 B-body
agent (6,731-word body) + B-tail agent (quiz/exercises/terms/formula +
94/0 harness) — builds ch-10.ts from the FIVE wip parts, rebuilds
scripts/verify-book5-ch10.ts (the five v-harnesses wrapped whole as async
sections re-reading the SHIPPED chapter + Z: the CLOSED census — five
lessons, ids/numbers/titles verbatim, floors >= 8000, keys
31402|42031|01423|23410|30142 pairwise distinct AND disjoint from every quiz
key shipped in ch.1-9, book census ch.1-10 complete, 11-12 planned), swaps
book.ts's planned ch.10 object for the shipped chapter10 + refreshes the
STATUS comment, and updates the seven older verifiers' Z19 census lines
(chapters 11-12 still planned, the run-142 close).

  JOB 1  build src/.../geometry/ch-10.ts   (five lessons + chapter export)
  JOB 2  build scripts/verify-book5-ch10.ts
  JOB 3  swap book.ts chapter10 + refresh STATUS comment
  JOB 4  update the Z19 census lines in the seven older geometry verifiers

Run:  cd /home/z/my-project && python3 scripts/assemble_run141.py
"""

import os
import re
import time

ROOT = "/home/z/my-project"
GEO = os.path.join(ROOT, "src/data/library/books/mathematics/geometry")
WIP = os.path.join(ROOT, "docs/research/geo-ch10-wip")
CH10 = os.path.join(GEO, "ch-10.ts")
BOOK = os.path.join(GEO, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-book5-ch10.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-geo101.ts", "part-geo102.ts", "part-geo103.ts", "part-geo104.ts", "part-geo105.ts"]
LESSONS = ["lessonGeo101", "lessonGeo102", "lessonGeo103", "lessonGeo104", "lessonGeo105"]
VFILES = ["v-geo101.ts", "v-geo102.ts", "v-geo103.ts", "v-geo104.ts", "v-geo105.ts"]
OLD_VERS = [os.path.join(ROOT, f"scripts/verify-book5-ch0{n}.ts") for n in (1, 2, 3, 5, 6, 8, 9)]

IDS = [
    "geo-cross-sections-and-solids-of-revolution",
    "geo-prisms-and-cylinders",
    "geo-pyramids-cones-and-frustums",
    "geo-spheres-hemispheres-and-combinations-of-solids",
    "geo-half-angle-and-solid-angle-at-the-vertex",
]
TITLES = [
    "Cross-Sections and Solids of Revolution",
    "Prisms and Cylinders",
    "Pyramids, Cones and Frustums",
    "Spheres, Hemispheres and Combinations of Solids",
    "Relation in Half Angle of Cone and Solid Angle at Vertex",
]
KEYS = ["31402", "42031", "01423", "23410", "30142"]
PREREQS = [
    ["geo-sectors-segments-and-combinations-of-figures",
     "geo-areas-of-rectangles-parallelograms-and-triangles",
     "geo-tangents-and-similar-figures-by-construction",
     "geo-pythagoras-proved-the-theorem-earned"],
    ["geo-cross-sections-and-solids-of-revolution",
     "geo-areas-of-rectangles-parallelograms-and-triangles",
     "geo-pythagoras-proved-the-theorem-earned"],
    ["geo-cross-sections-and-solids-of-revolution",
     "geo-prisms-and-cylinders",
     "geo-pythagoras-proved-the-theorem-earned",
     "geo-sectors-segments-and-combinations-of-figures"],
    ["geo-prisms-and-cylinders",
     "geo-pyramids-cones-and-frustums",
     "geo-cross-sections-and-solids-of-revolution"],
    ["geo-pyramids-cones-and-frustums",
     "geo-spheres-hemispheres-and-combinations-of-solids",
     "geo-cross-sections-and-solids-of-revolution"],
]


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


def planned_summary() -> str:
    """Extract the planned ch.10 summary string VERBATIM from book.ts."""
    b = READ(BOOK)
    m = re.search(r"(    summary:\n      'The third dimension: prisms and cylinders[^\n]*',\n)", b)
    if m:
        return m.group(1)
    # idempotent re-run: the planned object was already swapped out — take the
    # summary VERBATIM from the shipped ch-10.ts chapter export instead.
    c = READ(CH10)
    m2 = re.search(r"(    summary:\n      'The third dimension: prisms and cylinders[^\n]*',\n)", c)
    assert m2, "ch.10 summary not found in book.ts or ch-10.ts"
    return m2.group(1)


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 10 "Surface Areas and Volumes" (CLOSED COMPLETE by
 * RUN 142, 2026-12-02 — the maths lane, whole-chapter cadence, v9.7
 * protocol — five seats banked across runs 141-142).
 *
 * The five seats: 10.1 'Cross-Sections and Solids of Revolution' (geo101,
 * banked harness-green v-geo101 99/99); 10.2 'Prisms and Cylinders'
 * (geo102 — the RUN 141 dead seat authored whole at RUN 142 by the staged
 * B-body + B-tail agents: 6,731-word body + the tail, banked v-geo102
 * 94/94, 10,224 words); 10.3 'Pyramids, Cones and Frustums' (geo103 — the
 * RUN 141 staged partial 107/13 completed by the RUN 142 C-tail agent:
 * ratio laws, quiz [0,1,4,2,3], 15 exercises with 4 solution figures,
 * 12,386 words, banked v-geo103 122/122); 10.4 'Spheres, Hemispheres and
 * Combinations of Solids' (geo104, banked v-geo104 104/104); 10.5
 * 'Relation in Half Angle of Cone and Solid Angle at Vertex' (geo105 —
 * the RUN 141 body 60KB banked, tail + PINS gates completed by the RUN
 * 142 E-tail agent: 10,153 words, banked v-geo105 108/108). The master
 * pin set: scripts/pin_check_geo140.py 83/83.
 *
 * PROVENANCE: ground = the reference-scan-first pass (v9.2 amendment 9,
 * banked in SOURCE_LOG's run-141 block): R.S. Khattar & Niteesh Khattar,
 * 'Mathematics for JEE Main & Advanced' vol. mensuration ch. 34 (the real
 * book — the solids census arc and worked-example structures), BYJU'S
 * board-exam mensuration register (the tent/reservoir/bucket aptitude
 * archetypes), CMU's solid-angle notes (the steradian machine), NCERT
 * class IX-X mensuration canon, and the sibling geometry chapters 1-9
 * (the slice machine of 9.1's sectors, the Pythagoras engine, the Cavalieri
 * honesty). STUDY-NEVER-REPRODUCE absolute: every roster, witness, figure,
 * exercise and quiz item below is OUR OWN, engine-pinned in
 * scripts/verify-book5-ch10.ts (which re-runs the verify-first harnesses
 * against THIS file and closes with the CLOSED chapter census).
 */
"""


def chapter_tail() -> str:
    lessons = ", ".join(LESSONS)
    return (
        "\nexport const chapter10: Chapter = {\n"
        "  number: 10,\n"
        "  slug: 'solids-and-volumes',\n"
        "  title: 'Surface Areas and Volumes',\n"
        + planned_summary()
        + "  status: 'complete',\n"
        f"  lessons: [{lessons}],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def job1_build_ch10() -> None:
    chunks = []
    for i, part in enumerate(PARTS):
        text = strip_import(READ(os.path.join(WIP, part)))
        assert f"export const {LESSONS[i]}" in text, f"{part}: export {LESSONS[i]} missing"
        assert "import type" not in text, f"{part}: import line survived the strip"
        banner = (
            f"/* ================================================================== */\n"
            f"/* lesson 10.{i + 1} — from docs/research/geo-ch10-wip/{part}            */\n"
            f"/* ================================================================== */\n"
        )
        chunks.append(banner + text.strip("\n") + "\n")
    out = CHAPTER_HEAD + "\n".join(chunks) + chapter_tail()
    WRITE(CH10, out)
    print(f"JOB 1: wrote {CH10} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter10, lessonGeo101, lessonGeo102, lessonGeo103, lessonGeo104, lessonGeo105 } from '../src/data/library/books/mathematics/geometry/ch-10'
import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords } from '../src/data/library/types'
import type { Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-book5-ch10.ts — the chapter verifier for GEOMETRY (book #5),
 * chapter 10 "Surface Areas and Volumes" (CLOSED COMPLETE by RUN 142,
 * 2026-12-02 — five lessons banked across runs 141-142).
 * VERIFY-FIRST per the standing protocol: each lesson's ENGINE section ran
 * green BEFORE its prose was declared done — by its authoring agents (102)
 * or the staged completion agents (103's tail, 105's tail) or the RUN 141
 * bank (101, 104) — and the PIN sections here RE-READ THE SHIPPED CHAPTER
 * (the part guards redirected to ch-10.ts). The whole-book key
 * disjointness (the five new keys vs EVERY quiz key shipped in ch.1-9) is
 * asserted live in section Z.
 *
 *   (geo101) 10.1 engines + pins     (geo102) 10.2 engines + pins
 *   (geo103) 10.3 engines + pins     (geo104) 10.4 engines + pins
 *   (geo105) 10.5 engines + pins     (Z)      the CLOSED chapter census
 *
 * Assembled by scripts/assemble_run141.py (on the assemble_run140.py
 * pattern): each v-file wrapped whole as one async section (its local
 * counters stay function-scoped); the edits are the documented part-guard
 * redirects, the dynamic-import redirects onto the shipped chapter, and
 * the verdict-block swaps.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH10_SRC = new URL('../src/data/library/books/mathematics/geometry/ch-10.ts', import.meta.url).pathname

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
  z('Z01 chapter number is 10', chapter10.number === 10)
  z('Z02 chapter slug', chapter10.slug === 'solids-and-volumes', chapter10.slug)
  z('Z03 chapter status complete', chapter10.status === 'complete', chapter10.status)
  z('Z04 five lessons shipped', chapter10.lessons.length === 5, String(chapter10.lessons.length))
  z('Z05 plannedLessons is empty (nothing outstanding)', (chapter10.plannedLessons ?? []).length === 0, JSON.stringify(chapter10.plannedLessons ?? []))
  const ids = chapter10.lessons.map((l) => l.id)
  z('Z06 lesson ids in teaching order', JSON.stringify(ids) === JSON.stringify(['geo-cross-sections-and-solids-of-revolution', 'geo-prisms-and-cylinders', 'geo-pyramids-cones-and-frustums', 'geo-spheres-hemispheres-and-combinations-of-solids', 'geo-half-angle-and-solid-angle-at-the-vertex']), ids.join(','))
  z('Z07 lesson numbers 10.1..10.5', JSON.stringify(chapter10.lessons.map((l) => l.number)) === JSON.stringify(['10.1', '10.2', '10.3', '10.4', '10.5']), chapter10.lessons.map((l) => l.number).join(','))
  z('Z08 lesson titles exact (the planned census honoured)', JSON.stringify(chapter10.lessons.map((l) => l.title)) === JSON.stringify(['Cross-Sections and Solids of Revolution', 'Prisms and Cylinders', 'Pyramids, Cones and Frustums', 'Spheres, Hemispheres and Combinations of Solids', 'Relation in Half Angle of Cone and Solid Angle at Vertex']), chapter10.lessons.map((l) => l.title).join(' | '))
  const wcs = chapter10.lessons.map((l) => countLessonWords(l))
  console.log(`  Z word counts: ${wcs.join(', ')}`)
  z('Z09 word floors (>= 8000 each)', wcs.every((w) => w >= 8000), wcs.join(', '))
  for (const [i, l] of chapter10.lessons.entries()) {
    z(`Z10.${i + 1} quiz block present`, l.blocks.some((b) => b.kind === 'quiz'))
    z(`Z11.${i + 1} exercises block present`, l.blocks.some((b) => b.kind === 'exercises'))
    z(`Z12.${i + 1} terms + formula cards present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'))
  }
  const expectedPrereqs: string[][] = [
    ['geo-sectors-segments-and-combinations-of-figures', 'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-tangents-and-similar-figures-by-construction', 'geo-pythagoras-proved-the-theorem-earned'],
    ['geo-cross-sections-and-solids-of-revolution', 'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-pythagoras-proved-the-theorem-earned'],
    ['geo-cross-sections-and-solids-of-revolution', 'geo-prisms-and-cylinders', 'geo-pythagoras-proved-the-theorem-earned', 'geo-sectors-segments-and-combinations-of-figures'],
    ['geo-prisms-and-cylinders', 'geo-pyramids-cones-and-frustums', 'geo-cross-sections-and-solids-of-revolution'],
    ['geo-pyramids-cones-and-frustums', 'geo-spheres-hemispheres-and-combinations-of-solids', 'geo-cross-sections-and-solids-of-revolution'],
  ]
  for (const [i, l] of chapter10.lessons.entries()) {
    z(`Z13.${i + 1} prerequisites exact (the teaching chain)`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(expectedPrereqs[i]), JSON.stringify(l.prerequisites ?? []))
  }
  z('Z14 the shipped source exists', existsSync(CH10_SRC))
  const shippedText = readFileSync(CH10_SRC, 'utf8')
  z('Z15 the shipped source exports all five lessons', ['lessonGeo101', 'lessonGeo102', 'lessonGeo103', 'lessonGeo104', 'lessonGeo105'].every((n) => shippedText.includes(`export const ${n}`)))
  // ---- the book census (the honest closed-chapter shape) ----
  z('Z16 book status in-progress (2 chapters remain)', geometry.status === 'in-progress', geometry.status)
  z('Z17 twelve chapters planned', geometry.chapters.length === 12, String(geometry.chapters.length))
  z('Z18 chapters 1-10 complete', geometry.chapters.slice(0, 10).every((c) => c.status === 'complete'), geometry.chapters.slice(0, 10).map((c) => c.status).join('/'))
  z('Z19 chapters 11-12 still planned (the census as of the run-142 close)', geometry.chapters.slice(10).every((c) => c.status === 'planned'))
  z('Z20 the geo- prefix in use', ids.every((id) => id.startsWith('geo-')))
  z('Z21 every lesson carries a real body', chapter10.lessons.every((l) => l.blocks.length >= 10))
  const chapterWords = chapter10.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z22 the shipped body is non-trivial (> 40,000 words)', chapterWords > 40000, String(chapterWords))
  const keys = chapter10.lessons.map((l) => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  })
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  z('Z23 quiz keys are the pinned five, pairwise distinct', JSON.stringify(keys) === JSON.stringify(['31402', '42031', '01423', '23410', '30142']) && new Set(keys).size === 5, keys.join(','))
  // the whole-book key disjointness: the five new keys vs EVERY quiz key
  // shipped in chapters 1-9 (40 shipped lessons before this close)
  const shippedKeys: string[] = []
  for (const c of geometry.chapters.slice(0, 9)) {
    for (const l of c.lessons) {
      const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
      if (qb) shippedKeys.push(qb.items.map((i) => i.answer).join(''))
    }
  }
  console.log(`  Z shipped quiz keys in ch.1-9: ${shippedKeys.length}`)
  z('Z24 the five new keys are disjoint from ALL shipped keys', shippedKeys.length >= 38 && shippedKeys.every((k) => !keys.includes(k)), JSON.stringify(shippedKeys.filter((k) => keys.includes(k))))
  z('Z25 the five lesson ids are unique', new Set(ids).size === 5)
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionGeo101(),
    await sectionGeo102(),
    await sectionGeo103(),
    await sectionGeo104(),
    await sectionGeo105(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-book5-ch10: verdict ================')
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
# (from the lesson's part banner to the next part's banner — the banner text
# carries the wip filename, which appears nowhere else in the shipped file).
REGION_START = [f"part-geo10{i + 1}.ts" for i in range(5)]
REGION_END = ["part-geo102.ts", "part-geo103.ts", "part-geo104.ts", "part-geo105.ts", "export const chapter10"]


def job2_build_verifier() -> None:
    sections = []
    for i, vfile in enumerate(VFILES):
        v = READ(os.path.join(WIP, vfile))
        # strip the module-level imports/export{} (illegal inside a function)
        v = re.sub(r"^import \{[^}]*\} from '[^']*'\n", "", v, flags=re.M)
        v = re.sub(r"^import type \{[^}]*\} from '[^']*'\n", "", v, flags=re.M)
        v = re.sub(r"^export \{\}\n", "", v, flags=re.M)
        # redirect the part-guard onto the SHIPPED chapter source, SLICED to
        # this lesson's own region (the run-140 seam: the per-part count pins
        # stay exact against the five-lesson chapter)
        start_m, end_m = REGION_START[i], REGION_END[i]
        redirect = (
            "const SHIPPED = readFileSync(CH10_SRC, 'utf8')\n"
            f"  const PART = SHIPPED.slice(SHIPPED.indexOf('{start_m}'), SHIPPED.indexOf('{end_m}'))"
        )
        v = v.replace(f"const PART = new URL('./part-geo10{i + 1}.ts', import.meta.url).pathname", redirect)
        assert "const PART = SHIPPED.slice" in v, f"{vfile}: PART redirect failed"
        # the section body reads the audit target as a FILE — with PART now the
        # content slice itself, alias src onto PART directly
        v = v.replace("const src = readFileSync(PART, 'utf8')", "const src = PART")
        assert "const src = PART" in v, f"{vfile}: src alias failed"
        # the guard: PART is now a content SLICE, not a file path — existsSync
        # would be false forever. Guard on non-empty content instead.
        v = v.replace("if (existsSync(PART)) {", "if (PART.length > 0) {")
        assert "if (PART.length > 0) {" in v, f"{vfile}: guard redirect failed"
        # redirect the dynamic import of the part file onto the STATIC top-level
        # import of the shipped lesson export (the ch09 house pattern: no
        # dynamic .ts imports in the wrapped verifier — TS5097-free)
        v = v.replace(f"(await import('./part-geo10{i + 1}.ts')) as {{ lessonGeo10{i + 1}: Lesson }}",
                      f"{{ lessonGeo10{i + 1} }} as {{ lessonGeo10{i + 1}: Lesson }}")
        v = v.replace(f"await import('./part-geo10{i + 1}.ts')", f"{{ lessonGeo10{i + 1} }}")
        assert f"./part-geo10{i + 1}.ts" not in v, f"{vfile}: dynamic import redirect failed"
        # cut the bottom verdict block (console.log === ... + process.exit)
        cut = v.find("\nconsole.log(`\\n=== v-geo10")
        if cut < 0:
            cut = v.find("console.log(`\\n=== v-geo10")
        assert cut > 0, f"{vfile}: verdict block not found"
        v = v[:cut]
        # unwrap the main() harness wrapper (101/102/105 define
        # `const main = async (): Promise<void> => {` around the whole body;
        # the verdict-cut already removed main's closing brace + .catch call,
        # so dropping the definition line leaves the body directly inside the
        # wrapped section — no stray `main` symbol, balanced braces)
        v = v.replace("const main = async (): Promise<void> => {\n", "")
        assert "const main" not in v, f"{vfile}: main wrapper not fully unwrapped"
        assert v.count("{") >= v.count("}") - 1, f"{vfile}: braces unbalanced after unwrap"
        sections.append(wrap_section(v, f"sectionGeo10{i + 1}", f"geo10{i + 1}"))
    out = VER_HEAD + "".join(sections) + VER_TAIL
    WRITE(VER, out)
    print(f"JOB 2: wrote {VER} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-10'" in b:
        print("JOB 3: book.ts already carries chapter10 (idempotent re-run)")
        return
    assert "import { chapter9 } from './ch-09'" in b, "chapter9 import line not found"
    b = b.replace("import { chapter9 } from './ch-09'",
                  "import { chapter9 } from './ch-09'\nimport { chapter10 } from './ch-10'")
    # swap the planned ch.10 object for the shipped chapter10
    m = re.search(r"  \{\n    number: 10,\n.*?\n  \},\n(?=  \{\n    number: 11,)", b, flags=re.S)
    assert m, "planned chapter-10 object not found in book.ts"
    b = b[: m.start()] + "  chapter10,\n" + b[m.end():]
    # refresh the STATUS comment
    m2 = re.search(r" \* STATUS: IN-PROGRESS \(run 140, 2026-11-30.*?\n \*/\n", b, flags=re.S)
    assert m2, "run-140 STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (run 142, 2026-12-02 — chapters 1-10 CLOSED\n"
        " * COMPLETE: ch.10 'Surface Areas and Volumes' shipped all five\n"
        " * lessons across the run-141/142 arc — 10.1 'Cross-Sections and\n"
        " * Solids of Revolution' (geo101, banked v-geo101 99/99), 10.2\n"
        " * 'Prisms and Cylinders' (geo102, authored whole at RUN 142 by the\n"
        " * staged B-body + B-tail agents, v-geo102 94/94, 10,224 words),\n"
        " * 10.3 'Pyramids, Cones and Frustums' (geo103, the staged partial\n"
        " * completed by the C-tail agent, v-geo103 122/122, 12,386 words),\n"
        " * 10.4 'Spheres, Hemispheres and Combinations of Solids' (geo104,\n"
        " * banked v-geo104 104/104), 10.5 'Relation in Half Angle of Cone\n"
        " * and Solid Angle at Vertex' (geo105, the RUN 141 body completed\n"
        " * by the E-tail agent, v-geo105 108/108, 10,153 words) — every\n"
        " * seat engine-green on the run-141 master pin set\n"
        " * (scripts/pin_check_geo140.py 83/83);\n"
        " * ch.11 'Proof, the Postulates and the Non-Euclidean Door' rides\n"
        " * the next fire).\n"
        " */\n"
    )
    b = b[: m2.start()] + new + b[m2.end():]
    WRITE(BOOK, b)
    print(f"JOB 3: swapped {BOOK} to chapter10 + refreshed STATUS (chapter 10 CLOSED COMPLETE)")


def job4_update_old_verifiers() -> None:
    n = 0
    for p in OLD_VERS:
        t = READ(p)
        old140 = "z('Z19 chapters 10-12 still planned (the census as of the run-140 close)', geometry.chapters.slice(9).every((c) => c.status === 'planned'))"
        old140b = "z('Z19 chapters 10-12 still planned', geometry.chapters.slice(9).every((c) => c.status === 'planned'))"
        new = "z('Z19 chapters 11-12 still planned (the census as of the run-142 close)', geometry.chapters.slice(10).every((c) => c.status === 'planned'))"
        if old140 in t:
            WRITE(p, t.replace(old140, new))
            n += 1
        elif old140b in t:
            WRITE(p, t.replace(old140b, new))
            n += 1
        elif new in t:
            print(f"JOB 4: {os.path.basename(p)} already on the run-142 census (idempotent)")
        else:
            print(f"JOB 4: {os.path.basename(p)} Z19 line not found — CHECK MANUALLY")
    print(f"JOB 4: updated {n} older verifiers' Z19 census lines")


if __name__ == "__main__":
    job1_build_ch10()
    job2_build_verifier()
    job3_swap_book()
    job4_update_old_verifiers()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH10, VER, BOOK) + tuple(OLD_VERS):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_run141: done (files touched per amendment 7)")
