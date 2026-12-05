#!/usr/bin/env python3
"""assemble_run143.py — the RUN 147 assembler for the LockIn Library repo.

CLOSES GEOMETRY (book #5 of the mathematics shelf) chapter 12
'The Synthesis and the Doorstep' COMPLETE — and with it the BOOK (12/12)
— from the THREE banked wip parts authored by the RUN 146 swarm
(part-geo121 17,075 words / quiz 31024; part-geo122 10,885 words / quiz
24130; part-geo123 18,580 words / quiz 04321; all three validated ALL
GREEN by the RUN 147 v-harnesses v-geo121 80/0, v-geo122 80/0, v-geo123
74/0): builds ch-12.ts from the three wip parts, rebuilds
scripts/verify-book5-ch12.ts (the three v-harnesses wrapped whole as
async sections re-reading the SHIPPED chapter + Z: the CLOSED BOOK
census — three lessons, ids/numbers/titles verbatim, floors >= 8600,
keys 31024|24130|04321 pairwise distinct AND disjoint from every quiz
key shipped in ch.1-11 (48 keys), book census 12/12 chapters COMPLETE,
51 lessons, > 550,000 words), swaps book.ts's planned ch.12 object for
the shipped chapter12 + flips the book STATUS to complete + refreshes
the STATUS comment, and updates the Z16/Z19 census lines in the NINE
older geometry verifiers (the book-complete census).

  JOB 1  build src/.../geometry/ch-12.ts   (three lessons + chapter export)
  JOB 2  build scripts/verify-book5-ch12.ts
  JOB 3  swap book.ts chapter12 + STATUS complete + refresh STATUS comment
  JOB 4  update the Z16/Z19 census lines in the nine older verifiers

Run:  cd /home/z/my-project && python3 scripts/assemble_run143.py
"""

import os
import re
import time

ROOT = "/home/z/my-project"
GEO = os.path.join(ROOT, "src/data/library/books/mathematics/geometry")
WIP = os.path.join(ROOT, "docs/research/geo-ch12-wip")
CH12 = os.path.join(GEO, "ch-12.ts")
BOOK = os.path.join(GEO, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-book5-ch12.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-geo121.ts", "part-geo122.ts", "part-geo123.ts"]
LESSONS = ["lessonGeo121", "lessonGeo122", "lessonGeo123"]
VFILES = ["v-geo121.ts", "v-geo122.ts", "v-geo123.ts"]
OLD_VERS = [os.path.join(ROOT, f"scripts/verify-book5-ch0{n}.ts") for n in (1, 2, 3, 5, 6, 8, 9)]
OLD_VERS.append(os.path.join(ROOT, "scripts/verify-book5-ch10.ts"))
OLD_VERS.append(os.path.join(ROOT, "scripts/verify-book5-ch11.ts"))

IDS = [
    "geo-competition-geometry-the-craft",
    "geo-the-book-in-one-page-the-theorem-map",
    "geo-the-doorstep-figures-acquire-addresses",
]
TITLES = [
    "Competition Geometry: the Craft",
    "The Book in One Page: the Theorem Map",
    "The Doorstep: Figures Acquire Addresses",
]
KEYS = ["31024", "24130", "04321"]
PREREQS = [
    ["geo-the-congruence-criteria-sas-asa-aas-sss-rhs",
     "geo-the-similarity-criteria-aa-sas-sss",
     "geo-pythagoras-proved-the-theorem-earned",
     "geo-power-of-a-point"],
    ["geo-euclids-five-postulates-the-rules-of-the-game",
     "geo-axioms-theorems-and-the-shape-of-a-proof",
     "geo-equivalent-forms-of-the-parallel-postulate"],
    ["geo-pythagoras-proved-the-theorem-earned",
     "geo-the-midpoint-theorem-and-the-trapezium",
     "geo-areas-of-rectangles-parallelograms-and-triangles"],
]


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


def planned_summary() -> str:
    """Extract the planned ch.12 summary string VERBATIM from book.ts."""
    b = READ(BOOK)
    m = re.search(r"(    summary:\n      'The closing synthesis in the house manner:[^\n]*',\n)", b)
    if m:
        return m.group(1)
    # idempotent re-run: the planned object was already swapped out — take the
    # summary VERBATIM from the shipped ch-12.ts chapter export instead.
    c = READ(CH12)
    m2 = re.search(r"(    summary:\n      'The closing synthesis in the house manner:[^\n]*',\n)", c)
    assert m2, "ch.12 summary not found in book.ts or ch-12.ts"
    return m2.group(1)


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 12 "The Synthesis and the Doorstep" (CLOSED COMPLETE
 * by RUN 147, 2026-12-06 — the maths lane, whole-chapter cadence; WITH IT
 * THE BOOK CLOSES 12/12). The three seats banked by the RUN 146 swarm:
 *
 * 12.1 'Competition Geometry: the Craft' (geo121 — 17,075 words, quiz
 * 31024, 10 body + 4 solution figures; validated v-geo121 80/0: the
 * auxiliary-line census — hypotenuse midpoint/Apollonius, radius-tangent,
 * power of a point, bisector, Ptolemy, the 5-12-13 altitude machine
 * 60/13, the angle-doubling flagship AC²=AB²+AB·BC, Ceva/Menelaus).
 * 12.2 'The Book in One Page: the Theorem Map' (geo122 — 10,885 words,
 * quiz 24130, 6 body + 3 solution figures; validated v-geo122 80/0: the
 * LIVE census recomputed from the shipped ch.1-11 exports — 48 lessons /
 * 504,127 words / 523 terms / 259 formulas / 240 quiz / 720 exercises /
 * 126 edges = 56+67+3, the 11x11 matrix with the ch4 column-sum 23, and
 * the Euclid Book I constants 23/5/5/48 with props 47-48 at the top).
 * 12.3 'The Doorstep: Figures Acquire Addresses' (geo123 — 18,580 words,
 * quiz 04321, 9 body + 4 solution figures; validated v-geo123 74/0: the
 * Descartes address machine — distances 5/5/sqrt(80)/17, midpoints, the
 * shoelace census 0/1/24, section (2,3), centroid 2:1 with AG=sqrt(13),
 * slope 4/3 perp -3/4, the circle (x-3)²+(y+2)²=25 witnesses, and the
 * 1637 historical spine — La Géométrie one of three Discours essays,
 * Fermat's ~1636/1679 priority).
 *
 * The reference ground (v9.2 amendment 9) is banked in
 * docs/research/GEO_CH12_MASTER_PLAN.md + SOURCE_LOG row
 * 'geo-ch12-master-plan' (Evan Chen EGMO; Euclid Elements Book I via
 * Joyce; Descartes 1637 via Britannica/Wikipedia/jerrycards + Fermat).
 * STUDY-NEVER-REPRODUCE absolute: every roster, witness, figure,
 * exercise and quiz item below is OUR OWN, engine-pinned in
 * scripts/verify-book5-ch12.ts (which re-runs the verify-first
 * harnesses against THIS file and closes with the CLOSED BOOK census).
 */
"""


def chapter_tail() -> str:
    lessons = ", ".join(LESSONS)
    return (
        "\nexport const chapter12: Chapter = {\n"
        "  number: 12,\n"
        "  slug: 'the-synthesis-and-the-doorstep',\n"
        "  title: 'The Synthesis and the Doorstep',\n"
        + planned_summary()
        + "  status: 'complete',\n"
        f"  lessons: [{lessons}],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def job1_build_ch12() -> None:
    chunks = []
    for i, part in enumerate(PARTS):
        text = strip_import(READ(os.path.join(WIP, part)))
        assert f"export const {LESSONS[i]}" in text, f"{part}: export {LESSONS[i]} missing"
        assert "import type" not in text, f"{part}: import line survived the strip"
        banner = (
            f"/* ================================================================== */\n"
            f"/* lesson 12.{i + 1} — from docs/research/geo-ch12-wip/{part}            */\n"
            f"/* ================================================================== */\n"
        )
        chunks.append(banner + text.strip("\n") + "\n")
    out = CHAPTER_HEAD + "\n".join(chunks) + chapter_tail()
    WRITE(CH12, out)
    print(f"JOB 1: wrote {CH12} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter12, lessonGeo121, lessonGeo122, lessonGeo123 } from '../src/data/library/books/mathematics/geometry/ch-12'
import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords } from '../src/data/library/types'
import type { Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-book5-ch12.ts — the chapter verifier for GEOMETRY (book #5),
 * chapter 12 "The Synthesis and the Doorstep" (CLOSED COMPLETE by
 * RUN 147, 2026-12-06 — three lessons — AND WITH IT THE BOOK 12/12).
 * VERIFY-FIRST per the standing protocol: each lesson's ENGINE section
 * ran green BEFORE its prose was declared done (pin_check_geo146.py
 * 82/0 pre-prose; the part-level harnesses v-geo121 80/0, v-geo122
 * 80/0, v-geo123 74/0 validated at RUN 147 against the wip parts),
 * and the PIN sections here RE-READ THE SHIPPED CHAPTER (the part
 * guards redirected onto this file, sliced to each lesson's own
 * region). The whole-book key disjointness (the three new keys vs
 * EVERY quiz key shipped in ch.1-11 — 48 keys) is asserted live in
 * section Z, together with the CLOSED BOOK census: 12/12 chapters
 * complete, 51 lessons, 550,667 words.
 *
 *   (geo121) 12.1 engines + pins     (geo122) 12.2 engines + pins
 *   (geo123) 12.3 engines + pins     (Z)      the CLOSED BOOK census
 *
 * Assembled by scripts/assemble_run143.py (on the assemble_run142.py
 * pattern): each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the edits are the documented
 * part-guard redirects, the dynamic-import redirects onto the shipped
 * chapter, and the verdict-block swaps.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH12_SRC = new URL('../src/data/library/books/mathematics/geometry/ch-12.ts', import.meta.url).pathname

"""

VER_TAIL = """

/* ================================================================== */
/* SECTION Z — the CLOSED BOOK census                                  */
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
  console.log('== SECTION Z: the CLOSED BOOK census ==')
  z('Z01 chapter number is 12', chapter12.number === 12)
  z('Z02 chapter slug', chapter12.slug === 'the-synthesis-and-the-doorstep', chapter12.slug)
  z('Z03 chapter status complete', chapter12.status === 'complete', chapter12.status)
  z('Z04 three lessons shipped', chapter12.lessons.length === 3, String(chapter12.lessons.length))
  z('Z05 plannedLessons is empty (nothing outstanding)', (chapter12.plannedLessons ?? []).length === 0, JSON.stringify(chapter12.plannedLessons ?? []))
  const ids = chapter12.lessons.map((l) => l.id)
  z('Z06 lesson ids in teaching order', JSON.stringify(ids) === JSON.stringify(['geo-competition-geometry-the-craft', 'geo-the-book-in-one-page-the-theorem-map', 'geo-the-doorstep-figures-acquire-addresses']), ids.join(','))
  z('Z07 lesson numbers 12.1..12.3', JSON.stringify(chapter12.lessons.map((l) => l.number)) === JSON.stringify(['12.1', '12.2', '12.3']), chapter12.lessons.map((l) => l.number).join(','))
  z('Z08 lesson titles exact (the planned census honoured)', JSON.stringify(chapter12.lessons.map((l) => l.title)) === JSON.stringify(['Competition Geometry: the Craft', 'The Book in One Page: the Theorem Map', 'The Doorstep: Figures Acquire Addresses']), chapter12.lessons.map((l) => l.title).join(' | '))
  const wcs = chapter12.lessons.map((l) => countLessonWords(l))
  console.log(`  Z word counts: ${wcs.join(', ')}`)
  z('Z09 word floors (>= 8600 each)', wcs.every((w) => w >= 8600), wcs.join(', '))
  for (const [i, l] of chapter12.lessons.entries()) {
    z(`Z10.${i + 1} quiz block present`, l.blocks.some((b) => b.kind === 'quiz'))
    z(`Z11.${i + 1} exercises block present`, l.blocks.some((b) => b.kind === 'exercises'))
    z(`Z12.${i + 1} terms + formula cards present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'))
  }
  const expectedPrereqs: string[][] = [
    ['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-the-similarity-criteria-aa-sas-sss', 'geo-pythagoras-proved-the-theorem-earned', 'geo-power-of-a-point'],
    ['geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-equivalent-forms-of-the-parallel-postulate'],
    ['geo-pythagoras-proved-the-theorem-earned', 'geo-the-midpoint-theorem-and-the-trapezium', 'geo-areas-of-rectangles-parallelograms-and-triangles'],
  ]
  for (const [i, l] of chapter12.lessons.entries()) {
    z(`Z13.${i + 1} prerequisites exact (the teaching chain)`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(expectedPrereqs[i]), JSON.stringify(l.prerequisites ?? []))
  }
  z('Z14 the shipped source exists', existsSync(CH12_SRC))
  const shippedText = readFileSync(CH12_SRC, 'utf8')
  z('Z15 the shipped source exports all three lessons', ['lessonGeo121', 'lessonGeo122', 'lessonGeo123'].every((n) => shippedText.includes(`export const ${n}`)))
  // ---- the book census (THE CLOSE: the book is 12/12 COMPLETE) ----
  z('Z16 book status complete (the run-147 close)', geometry.status === 'complete', geometry.status)
  z('Z17 twelve chapters planned', geometry.chapters.length === 12, String(geometry.chapters.length))
  z('Z18 ALL TWELVE chapters complete (the book closes 12/12)', geometry.chapters.every((c) => c.status === 'complete'), geometry.chapters.map((c) => c.status).join('/'))
  z('Z19 the book carries 51 lessons (48 shipped + 3 new)', geometry.chapters.reduce((m, c) => m + c.lessons.length, 0) === 51, String(geometry.chapters.reduce((m, c) => m + c.lessons.length, 0)))
  z('Z20 the geo- prefix in use', ids.every((id) => id.startsWith('geo-')))
  z('Z21 every lesson carries a real body', chapter12.lessons.every((l) => l.blocks.length >= 10))
  const chapterWords = chapter12.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z22 the shipped body is non-trivial (> 40,000 words)', chapterWords > 40000, String(chapterWords))
  const bookWords = geometry.chapters.reduce((m, c) => m + c.lessons.reduce((mm, l) => mm + countLessonWords(l), 0), 0)
  console.log(`  Z whole-book word count: ${bookWords}`)
  z('Z23 the whole book closes above 550,000 words', bookWords > 550000, String(bookWords))
  const keys = chapter12.lessons.map((l) => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  })
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  z('Z24 quiz keys are the pinned three, pairwise distinct', JSON.stringify(keys) === JSON.stringify(['31024', '24130', '04321']) && new Set(keys).size === 3, keys.join(','))
  // the whole-book key disjointness: the three new keys vs EVERY quiz key
  // shipped in chapters 1-11 (48 shipped lessons before this close)
  const shippedKeys: string[] = []
  for (const c of geometry.chapters.slice(0, 11)) {
    for (const l of c.lessons) {
      const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
      if (qb) shippedKeys.push(qb.items.map((i) => i.answer).join(''))
    }
  }
  console.log(`  Z shipped quiz keys in ch.1-11: ${shippedKeys.length}`)
  z('Z25 the three new keys are disjoint from ALL 48 shipped keys', shippedKeys.length === 48 && shippedKeys.every((k) => !keys.includes(k)), JSON.stringify(shippedKeys.filter((k) => keys.includes(k))))
  z('Z26 the three lesson ids are unique', new Set(ids).size === 3)
  z('Z27 the chapter handoff is named in the source (the coordinate-geometry doorstep)', shippedText.includes('Coordinate Geometry'))
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionGeo121(),
    await sectionGeo122(),
    await sectionGeo123(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-book5-ch12: verdict ================')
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
REGION_START = [f"part-geo12{i + 1}.ts" for i in range(3)]
REGION_END = ["part-geo122.ts", "part-geo123.ts", "export const chapter12"]


def job2_build_verifier() -> None:
    sections = []
    for i, vfile in enumerate(VFILES):
        v = READ(os.path.join(WIP, vfile))
        v = re.sub(r"^import \{[^}]*\} from '[^']*'\n", "", v, flags=re.M)
        v = re.sub(r"^import type \{[^}]*\} from '[^']*'\n", "", v, flags=re.M)
        v = re.sub(r"^export \{\}\n", "", v, flags=re.M)
        start_m, end_m = REGION_START[i], REGION_END[i]
        redirect = (
            "const SHIPPED = readFileSync(CH12_SRC, 'utf8')\n"
            f"  const PART = SHIPPED.slice(SHIPPED.indexOf('{start_m}'), SHIPPED.indexOf('{end_m}'))"
        )
        v = v.replace(f"const PART = new URL('./part-geo12{i + 1}.ts', import.meta.url).pathname", redirect)
        assert "const PART = SHIPPED.slice" in v, f"{vfile}: PART redirect failed"
        v = v.replace("const src = readFileSync(PART, 'utf8')", "const src = PART")
        assert "const src = PART" in v, f"{vfile}: src alias failed"
        v = v.replace("if (existsSync(PART)) {", "if (PART.length > 0) {")
        assert "if (PART.length > 0) {" in v, f"{vfile}: guard redirect failed"
        v = v.replace(f"(await import('./part-geo12{i + 1}.ts')) as {{ lessonGeo12{i + 1}: Lesson }}",
                      f"{{ lessonGeo12{i + 1} }} as {{ lessonGeo12{i + 1}: Lesson }}")
        v = v.replace(f"await import('./part-geo12{i + 1}.ts')", f"{{ lessonGeo12{i + 1} }}")
        assert f"./part-geo12{i + 1}.ts" not in v, f"{vfile}: dynamic import redirect failed"
        cut = v.find("\nconsole.log(`\\n=== v-geo12")
        if cut < 0:
            cut = v.find("console.log(`\\n=== v-geo12")
        assert cut > 0, f"{vfile}: verdict block not found"
        v = v[:cut]
        v = v.replace("const main = async (): Promise<void> => {\n", "")
        assert "const main" not in v, f"{vfile}: main wrapper not fully unwrapped"
        assert v.count("{") >= v.count("}") - 1, f"{vfile}: braces unbalanced after unwrap"
        sections.append(wrap_section(v, f"sectionGeo12{i + 1}", f"geo12{i + 1}"))
    out = VER_HEAD + "".join(sections) + VER_TAIL
    WRITE(VER, out)
    print(f"JOB 2: wrote {VER} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-12'" in b:
        print("JOB 3: book.ts already carries chapter12 (idempotent re-run)")
    else:
        assert "import { chapter11 } from './ch-11'" in b, "chapter11 import line not found"
        b = b.replace("import { chapter11 } from './ch-11'",
                      "import { chapter11 } from './ch-11'\nimport { chapter12 } from './ch-12'")
        m = re.search(r"  \{\n    number: 12,\n.*?\n  \},\n(?=\])", b, flags=re.S)
        assert m, "planned chapter-12 object not found in book.ts"
        b = b[: m.start()] + "  chapter12,\n" + b[m.end():]
        # flip the BOOK status to complete
        assert b.count("  status: 'in-progress',") == 1, "book status line not unique"
        b = b.replace("  status: 'in-progress',", "  status: 'complete',")
        # refresh the STATUS comment
        m2 = re.search(r" \* STATUS: IN-PROGRESS \(run 145, 2026-12-04.*?\n \*/\n", b, flags=re.S)
        assert m2, "run-145 STATUS comment not found in book.ts"
        new = (
            " * STATUS: COMPLETE (run 147, 2026-12-06 — the book closes 12/12:\n"
            " * ch.12 'The Synthesis and the Doorstep' shipped all three seats\n"
            " * banked by the RUN 146 swarm — 12.1 'Competition Geometry: the\n"
            " * Craft' (geo121, v-geo121 80/0, 17,075 words, quiz 31024), 12.2\n"
            " * 'The Book in One Page: the Theorem Map' (geo122, v-geo122 80/0,\n"
            " * 10,885 words, quiz 24130, the 48/504,127/523/259/240/720/126\n"
            " * census recomputed live), 12.3 'The Doorstep: Figures Acquire\n"
            " * Addresses' (geo123, v-geo123 74/0, 18,580 words, quiz 04321,\n"
            " * the Descartes address machine) — the reference ground banked in\n"
            " * docs/research/GEO_CH12_MASTER_PLAN.md + SOURCE_LOG (EGMO /\n"
            " * Euclid Book I / La Géométrie 1637 + Fermat); 51 lessons,\n"
            " * 550,667 words, the whole-book key census disjoint. The next\n"
            " * maths book rides the pointer: coordinate-geometry ch.1 'The\n"
            " * Coordinate System and the Locus Idea').\n"
            " */\n"
        )
        b = b[: m2.start()] + new + b[m2.end():]
        WRITE(BOOK, b)
        print(f"JOB 3: swapped {BOOK} to chapter12 + STATUS complete (THE BOOK CLOSES 12/12)")


def job4_update_old_verifiers() -> None:
    n = 0
    old_z16 = re.compile(r"z\('Z16 book status in-progress[^']*', geometry\.status === 'in-progress', geometry\.status\)")
    new_z16 = "z('Z16 book status complete (the run-147 close: the book 12/12)', geometry.status === 'complete', geometry.status)"
    old_z19 = "z('Z19 chapter 12 still planned (the census as of the run-145 close)', geometry.chapters.slice(11).every((c) => c.status === 'planned'))"
    new_z19 = "z('Z19 chapter 12 complete too (the census as of the run-147 close)', geometry.chapters.slice(11).every((c) => c.status === 'complete'))"
    for p in OLD_VERS:
        t = READ(p)
        changed = False
        if old_z16.search(t):
            t = old_z16.sub(new_z16, t)
            changed = True
        if old_z19 in t:
            t = t.replace(old_z19, new_z19)
            changed = True
        if changed:
            WRITE(p, t)
            n += 1
        elif new_z16 in t and new_z19 in t:
            print(f"JOB 4: {os.path.basename(p)} already on the run-147 census (idempotent)")
        else:
            print(f"JOB 4: {os.path.basename(p)} census lines not found — CHECK MANUALLY")
    print(f"JOB 4: updated {n} older verifiers' Z16/Z19 census lines")


if __name__ == "__main__":
    job1_build_ch12()
    job2_build_verifier()
    job3_swap_book()
    job4_update_old_verifiers()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH12, VER, BOOK) + tuple(OLD_VERS):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_run143: done (files touched per amendment 7)")
