#!/usr/bin/env python3
"""assemble_run142.py — the RUN 145 assembler for the LockIn Library repo.

CLOSES GEOMETRY (book #5 of the mathematics shelf) chapter 11
'Proof, the Postulates and the Non-Euclidean Door' COMPLETE (the
run-143 staged strays, validated ALL GREEN at RUN 144 under sustained
gateway agent-deaths and reference-verified at RUN 145 per the v9.2
law) — builds ch-11.ts from the THREE validated wip parts
(part-geo111 117/0, part-geo112 120/0, part-geo113 114/0), rebuilds
scripts/verify-book5-ch11.ts (the three v-harnesses wrapped whole as
async sections re-reading the SHIPPED chapter + Z: the CLOSED census —
three lessons, ids/numbers/titles verbatim, floors >= 8000, keys
40213|12043|34102 pairwise distinct AND disjoint from every quiz key
shipped in ch.1-10, book census ch.1-11 complete, 12 planned), swaps
book.ts's planned ch.11 object for the shipped chapter11 + refreshes
the STATUS comment, and updates the Z19 census lines in the EIGHT
older geometry verifiers (chapter 12 still planned, the run-145 close).

  JOB 1  build src/.../geometry/ch-11.ts   (three lessons + chapter export)
  JOB 2  build scripts/verify-book5-ch11.ts
  JOB 3  swap book.ts chapter11 + refresh STATUS comment
  JOB 4  update the Z19 census lines in the eight older verifiers

Run:  cd /home/z/my-project && python3 scripts/assemble_run142.py
"""

import os
import re
import time

ROOT = "/home/z/my-project"
GEO = os.path.join(ROOT, "src/data/library/books/mathematics/geometry")
WIP = os.path.join(ROOT, "docs/research/geo-ch11-wip")
CH11 = os.path.join(GEO, "ch-11.ts")
BOOK = os.path.join(GEO, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-book5-ch11.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-geo111.ts", "part-geo112.ts", "part-geo113.ts"]
LESSONS = ["lessonGeo111", "lessonGeo112", "lessonGeo113"]
VFILES = ["v-geo111.ts", "v-geo112.ts", "v-geo113.ts"]
OLD_VERS = [os.path.join(ROOT, f"scripts/verify-book5-ch0{n}.ts") for n in (1, 2, 3, 5, 6, 8, 9)]
OLD_VERS.append(os.path.join(ROOT, "scripts/verify-book5-ch10.ts"))

IDS = [
    "geo-equivalent-forms-of-the-parallel-postulate",
    "geo-hilberts-axioms-the-full-rulebook",
    "geo-the-non-euclidean-door-when-parallel-lines-misbehave",
]
TITLES = [
    "Equivalent Forms of the Parallel Postulate",
    "Hilbert\u2019s Axioms: the Full Rulebook",
    "The Non-Euclidean Door: when Parallel Lines Misbehave",
]
KEYS = ["40213", "12043", "34102"]
PREREQS = [
    ["geo-parallel-lines-and-the-fifth-postulate",
     "geo-angle-sum-of-a-triangle-and-its-consequences",
     "geo-axioms-theorems-and-the-shape-of-a-proof"],
    ["geo-euclids-five-postulates-the-rules-of-the-game",
     "geo-axioms-theorems-and-the-shape-of-a-proof",
     "geo-parallel-lines-and-the-fifth-postulate"],
    ["geo-parallel-lines-and-the-fifth-postulate",
     "geo-cross-sections-and-solids-of-revolution",
     "geo-half-angle-and-solid-angle-at-the-vertex"],
]


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


def planned_summary() -> str:
    """Extract the planned ch.11 summary string VERBATIM from book.ts."""
    b = READ(BOOK)
    m = re.search(r"(    summary:\n      'The chapter the shelf owes its most curious readers[^\n]*',\n)", b)
    if m:
        return m.group(1)
    # idempotent re-run: the planned object was already swapped out — take the
    # summary VERBATIM from the shipped ch-11.ts chapter export instead.
    c = READ(CH11)
    m2 = re.search(r"(    summary:\n      'The chapter the shelf owes its most curious readers[^\n]*',\n)", c)
    assert m2, "ch.11 summary not found in book.ts or ch-11.ts"
    return m2.group(1)


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 11 "Proof, the Postulates and the Non-Euclidean
 * Door" (CLOSED COMPLETE by RUN 145, 2026-12-04 — the maths lane,
 * whole-chapter cadence across the run-143/144/145 arc — three seats).
 *
 * The three seats: 11.1 'Equivalent Forms of the Parallel Postulate'
 * (geo111 — the RUN 143 staged stray, validated ALL GREEN at RUN 144:
 * v-geo111 117/0, 14,538 words, quiz 40213); 11.2 "Hilbert's Axioms:
 * the Full Rulebook" (geo112 — the RUN 143 stray completed at
 * RUN 144/145: v-geo112 120/0, quiz 12043, the Townsend-1902 census
 * 7+5+1+6+1 = 20 byte-pinned against the book's own CONTENTS); 11.3
 * 'The Non-Euclidean Door: when Parallel Lines Misbehave' (geo113 —
 * validated RUN 144: v-geo113 114/0, 13,782 words, quiz 34102, the
 * witness-triangle chain 0.4899573 rad = π/2 − 2·arctan(3/5) exact).
 * The reference-scan-first pass (v9.2 amendment 9, the RUN 143 debt
 * paid at RUN 145) is banked in docs/research/GEO_CH11_MASTER_PLAN.md
 * + SOURCE_LOG: the Townsend 1902 census verified verbatim (Group III
 * = Axiom of Parallels, IV = congruence — the English printing's own
 * order), the completeness axiom's French-translation provenance and
 * Hilbert's "no use will be made" sentence, Moore 1902's redundancy
 * proof + the Pasch II.5→II.4 renumbering, the Poincaré disk machine
 * cosh d = 1 + 2|z−w|²/((1−|z|²)(1−|w|²)), Girard's excess law, and
 * the Saccheri/Playfair/Legendre/Gauss/Bolyai/Lobachevsky/Beltrami/
 * Klein record. STUDY-NEVER-REPRODUCE absolute: every roster, witness,
 * figure, exercise and quiz item below is OUR OWN, engine-pinned in
 * scripts/verify-book5-ch11.ts (which re-runs the verify-first
 * harnesses against THIS file and closes with the CLOSED chapter
 * census).
 */
"""


def chapter_tail() -> str:
    lessons = ", ".join(LESSONS)
    return (
        "\nexport const chapter11: Chapter = {\n"
        "  number: 11,\n"
        "  slug: 'proof-and-the-postulates',\n"
        "  title: 'Proof, the Postulates and the Non-Euclidean Door',\n"
        + planned_summary()
        + "  status: 'complete',\n"
        f"  lessons: [{lessons}],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def job1_build_ch11() -> None:
    chunks = []
    for i, part in enumerate(PARTS):
        text = strip_import(READ(os.path.join(WIP, part)))
        assert f"export const {LESSONS[i]}" in text, f"{part}: export {LESSONS[i]} missing"
        assert "import type" not in text, f"{part}: import line survived the strip"
        banner = (
            f"/* ================================================================== */\n"
            f"/* lesson 11.{i + 1} — from docs/research/geo-ch11-wip/{part}            */\n"
            f"/* ================================================================== */\n"
        )
        chunks.append(banner + text.strip("\n") + "\n")
    out = CHAPTER_HEAD + "\n".join(chunks) + chapter_tail()
    WRITE(CH11, out)
    print(f"JOB 1: wrote {CH11} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter11, lessonGeo111, lessonGeo112, lessonGeo113 } from '../src/data/library/books/mathematics/geometry/ch-11'
import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords } from '../src/data/library/types'
import type { Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-book5-ch11.ts — the chapter verifier for GEOMETRY (book #5),
 * chapter 11 "Proof, the Postulates and the Non-Euclidean Door"
 * (CLOSED COMPLETE by RUN 145, 2026-12-04 — three lessons).
 * VERIFY-FIRST per the standing protocol: each lesson's ENGINE section
 * ran green BEFORE its prose was declared done (v-geo111 117/0,
 * v-geo112 120/0, v-geo113 114/0 — validated at RUN 144/145 against
 * the wip parts), and the PIN sections here RE-READ THE SHIPPED
 * CHAPTER (the part guards redirected onto this file, sliced to each
 * lesson's own region). The whole-book key disjointness (the three new
 * keys vs EVERY quiz key shipped in ch.1-10) is asserted live in
 * section Z.
 *
 *   (geo111) 11.1 engines + pins     (geo112) 11.2 engines + pins
 *   (geo113) 11.3 engines + pins     (Z)      the CLOSED chapter census
 *
 * Assembled by scripts/assemble_run142.py (on the assemble_run141.py
 * pattern): each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the edits are the documented
 * part-guard redirects, the dynamic-import redirects onto the shipped
 * chapter, and the verdict-block swaps.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH11_SRC = new URL('../src/data/library/books/mathematics/geometry/ch-11.ts', import.meta.url).pathname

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
  z('Z01 chapter number is 11', chapter11.number === 11)
  z('Z02 chapter slug', chapter11.slug === 'proof-and-the-postulates', chapter11.slug)
  z('Z03 chapter status complete', chapter11.status === 'complete', chapter11.status)
  z('Z04 three lessons shipped', chapter11.lessons.length === 3, String(chapter11.lessons.length))
  z('Z05 plannedLessons is empty (nothing outstanding)', (chapter11.plannedLessons ?? []).length === 0, JSON.stringify(chapter11.plannedLessons ?? []))
  const ids = chapter11.lessons.map((l) => l.id)
  z('Z06 lesson ids in teaching order', JSON.stringify(ids) === JSON.stringify(['geo-equivalent-forms-of-the-parallel-postulate', 'geo-hilberts-axioms-the-full-rulebook', 'geo-the-non-euclidean-door-when-parallel-lines-misbehave']), ids.join(','))
  z('Z07 lesson numbers 11.1..11.3', JSON.stringify(chapter11.lessons.map((l) => l.number)) === JSON.stringify(['11.1', '11.2', '11.3']), chapter11.lessons.map((l) => l.number).join(','))
  z('Z08 lesson titles exact (the planned census honoured)', JSON.stringify(chapter11.lessons.map((l) => l.title)) === JSON.stringify(['Equivalent Forms of the Parallel Postulate', 'Hilbert\u2019s Axioms: the Full Rulebook', 'The Non-Euclidean Door: when Parallel Lines Misbehave']), chapter11.lessons.map((l) => l.title).join(' | '))
  const wcs = chapter11.lessons.map((l) => countLessonWords(l))
  console.log(`  Z word counts: ${wcs.join(', ')}`)
  z('Z09 word floors (>= 8000 each)', wcs.every((w) => w >= 8000), wcs.join(', '))
  for (const [i, l] of chapter11.lessons.entries()) {
    z(`Z10.${i + 1} quiz block present`, l.blocks.some((b) => b.kind === 'quiz'))
    z(`Z11.${i + 1} exercises block present`, l.blocks.some((b) => b.kind === 'exercises'))
    z(`Z12.${i + 1} terms + formula cards present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'))
  }
  const expectedPrereqs: string[][] = [
    ['geo-parallel-lines-and-the-fifth-postulate', 'geo-angle-sum-of-a-triangle-and-its-consequences', 'geo-axioms-theorems-and-the-shape-of-a-proof'],
    ['geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-parallel-lines-and-the-fifth-postulate'],
    ['geo-parallel-lines-and-the-fifth-postulate', 'geo-cross-sections-and-solids-of-revolution', 'geo-half-angle-and-solid-angle-at-the-vertex'],
  ]
  for (const [i, l] of chapter11.lessons.entries()) {
    z(`Z13.${i + 1} prerequisites exact (the teaching chain)`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(expectedPrereqs[i]), JSON.stringify(l.prerequisites ?? []))
  }
  z('Z14 the shipped source exists', existsSync(CH11_SRC))
  const shippedText = readFileSync(CH11_SRC, 'utf8')
  z('Z15 the shipped source exports all three lessons', ['lessonGeo111', 'lessonGeo112', 'lessonGeo113'].every((n) => shippedText.includes(`export const ${n}`)))
  // ---- the book census (the honest closed-chapter shape) ----
  z('Z16 book status in-progress (1 chapter remains)', geometry.status === 'in-progress', geometry.status)
  z('Z17 twelve chapters planned', geometry.chapters.length === 12, String(geometry.chapters.length))
  z('Z18 chapters 1-11 complete', geometry.chapters.slice(0, 11).every((c) => c.status === 'complete'), geometry.chapters.slice(0, 11).map((c) => c.status).join('/'))
  z('Z19 chapter 12 still planned (the census as of the run-145 close)', geometry.chapters.slice(11).every((c) => c.status === 'planned'))
  z('Z20 the geo- prefix in use', ids.every((id) => id.startsWith('geo-')))
  z('Z21 every lesson carries a real body', chapter11.lessons.every((l) => l.blocks.length >= 10))
  const chapterWords = chapter11.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z22 the shipped body is non-trivial (> 36,000 words)', chapterWords > 36000, String(chapterWords))
  const keys = chapter11.lessons.map((l) => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  })
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  z('Z23 quiz keys are the pinned three, pairwise distinct', JSON.stringify(keys) === JSON.stringify(['40213', '12043', '34102']) && new Set(keys).size === 3, keys.join(','))
  // the whole-book key disjointness: the three new keys vs EVERY quiz key
  // shipped in chapters 1-10 (45 shipped lessons before this close)
  const shippedKeys: string[] = []
  for (const c of geometry.chapters.slice(0, 10)) {
    for (const l of c.lessons) {
      const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
      if (qb) shippedKeys.push(qb.items.map((i) => i.answer).join(''))
    }
  }
  console.log(`  Z shipped quiz keys in ch.1-10: ${shippedKeys.length}`)
  z('Z24 the three new keys are disjoint from ALL shipped keys', shippedKeys.length >= 45 && shippedKeys.every((k) => !keys.includes(k)), JSON.stringify(shippedKeys.filter((k) => keys.includes(k))))
  z('Z25 the three lesson ids are unique', new Set(ids).size === 3)
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionGeo111(),
    await sectionGeo112(),
    await sectionGeo113(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-book5-ch11: verdict ================')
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
REGION_START = [f"part-geo11{i + 1}.ts" for i in range(3)]
REGION_END = ["part-geo112.ts", "part-geo113.ts", "export const chapter11"]


def job2_build_verifier() -> None:
    sections = []
    for i, vfile in enumerate(VFILES):
        v = READ(os.path.join(WIP, vfile))
        v = re.sub(r"^import \{[^}]*\} from '[^']*'\n", "", v, flags=re.M)
        v = re.sub(r"^import type \{[^}]*\} from '[^']*'\n", "", v, flags=re.M)
        v = re.sub(r"^export \{\}\n", "", v, flags=re.M)
        start_m, end_m = REGION_START[i], REGION_END[i]
        redirect = (
            "const SHIPPED = readFileSync(CH11_SRC, 'utf8')\n"
            f"  const PART = SHIPPED.slice(SHIPPED.indexOf('{start_m}'), SHIPPED.indexOf('{end_m}'))"
        )
        v = v.replace(f"const PART = new URL('./part-geo11{i + 1}.ts', import.meta.url).pathname", redirect)
        assert "const PART = SHIPPED.slice" in v, f"{vfile}: PART redirect failed"
        v = v.replace("const src = readFileSync(PART, 'utf8')", "const src = PART")
        assert "const src = PART" in v, f"{vfile}: src alias failed"
        v = v.replace("if (existsSync(PART)) {", "if (PART.length > 0) {")
        assert "if (PART.length > 0) {" in v, f"{vfile}: guard redirect failed"
        v = v.replace(f"(await import('./part-geo11{i + 1}.ts')) as {{ lessonGeo11{i + 1}: Lesson }}",
                      f"{{ lessonGeo11{i + 1} }} as {{ lessonGeo11{i + 1}: Lesson }}")
        v = v.replace(f"await import('./part-geo11{i + 1}.ts')", f"{{ lessonGeo11{i + 1} }}")
        assert f"./part-geo11{i + 1}.ts" not in v, f"{vfile}: dynamic import redirect failed"
        cut = v.find("\nconsole.log(`\\n=== v-geo11")
        if cut < 0:
            cut = v.find("console.log(`\\n=== v-geo11")
        assert cut > 0, f"{vfile}: verdict block not found"
        v = v[:cut]
        v = v.replace("const main = async (): Promise<void> => {\n", "")
        assert "const main" not in v, f"{vfile}: main wrapper not fully unwrapped"
        assert v.count("{") >= v.count("}") - 1, f"{vfile}: braces unbalanced after unwrap"
        sections.append(wrap_section(v, f"sectionGeo11{i + 1}", f"geo11{i + 1}"))
    out = VER_HEAD + "".join(sections) + VER_TAIL
    WRITE(VER, out)
    print(f"JOB 2: wrote {VER} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-11'" in b:
        print("JOB 3: book.ts already carries chapter11 (idempotent re-run)")
    else:
        assert "import { chapter10 } from './ch-10'" in b, "chapter10 import line not found"
        b = b.replace("import { chapter10 } from './ch-10'",
                      "import { chapter10 } from './ch-10'\nimport { chapter11 } from './ch-11'")
        m = re.search(r"  \{\n    number: 11,\n.*?\n  \},\n(?=  \{\n    number: 12,)", b, flags=re.S)
        assert m, "planned chapter-11 object not found in book.ts"
        b = b[: m.start()] + "  chapter11,\n" + b[m.end():]
        # refresh the STATUS comment
        m2 = re.search(r" \* STATUS: IN-PROGRESS \(run 142, 2026-12-02.*?\n \*/\n", b, flags=re.S)
        assert m2, "run-142 STATUS comment not found in book.ts"
        new = (
            " * STATUS: IN-PROGRESS (run 145, 2026-12-04 — chapters 1-11 CLOSED\n"
            " * COMPLETE: ch.11 'Proof, the Postulates and the Non-Euclidean\n"
            " * Door' shipped all three seats across the run-143/144/145 arc —\n"
            " * 11.1 'Equivalent Forms of the Parallel Postulate' (geo111,\n"
            " * validated v-geo111 117/0, 14,538 words, quiz 40213), 11.2\n"
            " * \"Hilbert's Axioms: the Full Rulebook\" (geo112, v-geo112 120/0,\n"
            " * quiz 12043, the Townsend-1902 census byte-pinned against the\n"
            " * book's own CONTENTS), 11.3 'The Non-Euclidean Door: when\n"
            " * Parallel Lines Misbehave' (geo113, v-geo113 114/0, 13,782\n"
            " * words, quiz 34102) — the RUN 143 strays validated at RUN 144,\n"
            " * the reference ground re-verified per the v9.2 law at RUN 145\n"
            " * (docs/research/GEO_CH11_MASTER_PLAN.md + SOURCE_LOG);\n"
            " * ch.12 'The Synthesis and the Doorstep' rides the next fire).\n"
            " */\n"
        )
        b = b[: m2.start()] + new + b[m2.end():]
        WRITE(BOOK, b)
        print(f"JOB 3: swapped {BOOK} to chapter11 + refreshed STATUS (chapter 11 CLOSED COMPLETE)")


def job4_update_old_verifiers() -> None:
    n = 0
    for p in OLD_VERS:
        t = READ(p)
        old142 = "z('Z19 chapters 11-12 still planned (the census as of the run-142 close)', geometry.chapters.slice(10).every((c) => c.status === 'planned'))"
        old142b = "z('Z19 chapters 11-12 still planned', geometry.chapters.slice(10).every((c) => c.status === 'planned'))"
        new = "z('Z19 chapter 12 still planned (the census as of the run-145 close)', geometry.chapters.slice(11).every((c) => c.status === 'planned'))"
        if old142 in t:
            WRITE(p, t.replace(old142, new))
            n += 1
        elif old142b in t:
            WRITE(p, t.replace(old142b, new))
            n += 1
        elif new in t:
            print(f"JOB 4: {os.path.basename(p)} already on the run-145 census (idempotent)")
        else:
            print(f"JOB 4: {os.path.basename(p)} Z19 line not found — CHECK MANUALLY")
    print(f"JOB 4: updated {n} older verifiers' Z19 census lines")


if __name__ == "__main__":
    job1_build_ch11()
    job2_build_verifier()
    job3_swap_book()
    job4_update_old_verifiers()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH11, VER, BOOK) + tuple(OLD_VERS):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_run142: done (files touched per amendment 7)")
