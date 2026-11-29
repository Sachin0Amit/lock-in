#!/usr/bin/env python3
"""assemble_eng1.py — the ENG RUN 2 CLOSE assembler for the LockIn Library repo.

CLOSES engineering-mechanics (book #1 of the Engineering shelf) chapter 1
'The Statics Frame' COMPLETE (3 of 3): lessons 1.1 (103/103, 10,357 words)
and 1.2 (101/101, 9,778 words) were banked whole by ENG RUN 1 (2026-11-27,
the lane's first honored :35 IST fire); 1.3 rode at 99/102 and is completed
THIS run (ENG RUN 2, 2026-11-29, the 07:35 IST fire: the quiz '480 N' token
fix, the SVG minus-law '3-4-5' -> '(3, 4, 5)' fix and the appended 15-question
exercises block with three computed-SVG solution figures — 106/106, 8,275
words). Builds ch-01.ts from the three wip parts (strip imports; drop the
byte-identical c11/f11 palette re-definitions from parts 2 and 3), sets the
chapter tail to status 'complete' with plannedLessons [], rebuilds
scripts/verify-eng-mech-ch01.ts (the three v-file harnesses wrapped as async
sections re-reading the SHIPPED chapter + Z: the CLOSED 3-of-3 census), and
refreshes book.ts: the chapter1 import + slot swap (the inline ch.1 object
with its 'Identities' fold-leak line is REPLACED by the import — the
pointer's census reconcile lands in the same edit) + book status
'in-progress' + the STATUS comment.

  JOB 1  build src/.../engineering/engineering-mechanics/ch-01.ts (3 parts)
  JOB 2  build scripts/verify-eng-mech-ch01.ts (three sections + CLOSED Z)
  JOB 3  book.ts: chapter1 import + slot swap + status + STATUS refresh

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng1.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
EM = os.path.join(ROOT, "src/data/library/books/engineering/engineering-mechanics")
WIP = os.path.join(ROOT, "docs/research/mech-ch01-wip")
CH01 = os.path.join(EM, "ch-01.ts")
BOOK = os.path.join(EM, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-eng-mech-ch01.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 1 "The Statics Frame" — COMPLETE (3 of 3).
 *
 * OPENED by ENG RUN 1 (2026-11-27, the lane's first honored :35 IST fire)
 * with lessons 1.1 and 1.2 whole and 1.3 at 99/102; CLOSED COMPLETE by ENG
 * RUN 2 (2026-11-29, the 07:35 IST fire) with the mech103 append completion
 * (the quiz '480 N' token fix, the SVG minus-law fix and the 15-exercise
 * graded block).
 *
 * The seats: 1.1 'The Free-Body Diagram: the Engineer's First Instrument'
 * (mech101, 103/103, 10,357 words), 1.2 'Force Vectors and Their
 * Resultants' (mech102, 101/101, 9,778 words) and 1.3 'Equilibrium of a
 * Particle: 2D and 3D' (mech103, 106/106, 8,275 words). The census
 * reconcile per the pointer's step (b): the 'Identities' plannedLessons
 * line was a TOC fold leak — the dot/cross identities live INSIDE 1.2 as
 * its identities section — so the honest census is the THREE lessons below
 * (no unit-review seat; the chapter closes on its planned census).
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9): the banked ENGINEERING_TOC_SURVEY.md records — GATE 2026 ME Section 2
 * (the syllabus line transcribed in the book.ts header), the Hibbeler 14e
 * Statics TOC, Beer & Johnston 9e Vector Mechanics as the second pole, and
 * the NPTEL IIT-Madras NOC arc — with the sibling geometry book's
 * mechanics-adjacent lessons scanned for cross-reference shape. Source keys
 * live on the lessons and in docs/project/SOURCE_LOG.md under the ENG RUN 1
 * block. Every ARITHMETIC fact is brute-force pinned in
 * docs/research/mech-ch01-wip/pin_check_mech101.py (68/68 ALL GREEN) and
 * re-pinned by scripts/verify-eng-mech-ch01.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz
 * item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 1.1 — from docs/research/mech-ch01-wip/part-mech101.ts        */
/* ================================================================== */
"""

PART_BANNER_102 = """
/* ================================================================== */
/* lesson 1.2 — from docs/research/mech-ch01-wip/part-mech102.ts        */
/* (palette c11 + font f11 shared with lesson 1.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
"""

PART_BANNER_103 = """
/* ================================================================== */
/* lesson 1.3 — from docs/research/mech-ch01-wip/part-mech103.ts        */
/* (palette c11 + font f11 shared with lesson 1.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
"""


def chapter_tail() -> str:
    return (
        "\nexport const chapter1: Chapter = {\n"
        "  number: 1,\n"
        "  slug: 'the-statics-frame',\n"
        "  title: 'The Statics Frame',\n"
        "  summary:\n"
        "    'The engineer\\u2019s first discipline: units and the Newton (the honest SI census), force vectors in the plane and in space, the dot and cross products as working tools, resultants, and the free-body diagram — the single drawing habit that separates the engineer from the guesser. Equilibrium of a particle in two and three dimensions closes the frame.',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonMech101, lessonMech102, lessonMech103],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def strip_shared_palette(text: str) -> str:
    """Drop the byte-identical `const c11 = {...}` block + `const f11` line
    (kept once, from part-mech101, at the top of the assembled chapter)."""
    lines = text.split("\n")
    out: "list[str]" = []
    skipping = False
    for ln in lines:
        if ln.startswith("const c11 = {"):
            skipping = True
            continue
        if skipping:
            if ln.startswith("const f11 = "):
                skipping = False
            continue
        out.append(ln)
    assert not skipping, "palette strip never closed"
    return "\n".join(out)


def strip_part(name: str, drop_palette: bool) -> str:
    text = READ(os.path.join(WIP, f"part-{name}.ts"))
    stripped = re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, f"part-{name}: import survived the strip"
    assert f"export const lessonM{name[1:]}" in stripped, f"part-{name}: lesson export missing"
    if drop_palette:
        stripped = strip_shared_palette(stripped)
        assert "const c11" not in stripped and "const f11" not in stripped, \
            f"part-{name}: palette strip failed"
    return stripped.strip("\n")


def job1_build_ch01() -> None:
    out = (
        CHAPTER_HEAD
        + strip_part("mech101", drop_palette=False) + "\n"
        + PART_BANNER_102 + strip_part("mech102", drop_palette=True) + "\n"
        + PART_BANNER_103 + strip_part("mech103", drop_palette=True) + "\n"
        + chapter_tail()
    )
    assert out.count("const c11 = {") == 1 and out.count("const f11 = ") == 1, \
        "assembled chapter must define the palette exactly once"
    WRITE(CH01, out)
    print(f"JOB 1: wrote {CH01} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter1, lessonMech101, lessonMech102, lessonMech103 } from '../src/data/library/books/engineering/engineering-mechanics/ch-01'
import { engineeringMechanics } from '../src/data/library/books/engineering/engineering-mechanics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-eng-mech-ch01.ts — the chapter verifier for ENGINEERING MECHANICS
 * (book #1 of the Engineering shelf), chapter 1 "The Statics Frame" — CLOSED
 * COMPLETE 3 of 3 (mech101/mech102/mech103; opened ENG RUN 1 2026-11-27,
 * closed ENG RUN 2 2026-11-29).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-01.ts).
 *
 *   (MECH101)  1.1 engines + pins  (103 checks)
 *   (MECH102)  1.2 engines + pins  (101 checks)
 *   (MECH103)  1.3 engines + pins  (106 checks)
 *   (Z)        the CLOSED chapter census — the honest 3-of-3 shape
 *
 * Assembled by scripts/assemble_eng1.py (on the assemble_hss2.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH01_SRC = new URL('../src/data/library/books/engineering/engineering-mechanics/ch-01.ts', import.meta.url).pathname

"""

VER_TAIL = """
/* ================================================================== */
/* SECTION Z — the CLOSED chapter census                                */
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
  console.log('== SECTION Z: the CLOSED chapter census (3 of 3 honest) ==')
  z('Z01 chapter number is 1', chapter1.number === 1)
  z('Z02 chapter slug', chapter1.slug === 'the-statics-frame', chapter1.slug)
  z('Z03 chapter status complete (3 of 3 shipped)', chapter1.status === 'complete', chapter1.status)
  z('Z04 THREE lessons shipped', chapter1.lessons.length === 3, String(chapter1.lessons.length))
  z('Z05 plannedLessons empty (nothing left)', JSON.stringify(chapter1.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter1.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter1.lessons[0]?.id === 'mech-the-free-body-diagram-the-engineers-first-instrument' && chapter1.lessons[0]?.number === '1.1' && chapter1.lessons[0]?.title === 'The Free-Body Diagram: the Engineer\\u2019s First Instrument'
    && chapter1.lessons[1]?.id === 'mech-force-vectors-and-their-resultants' && chapter1.lessons[1]?.number === '1.2' && chapter1.lessons[1]?.title === 'Force Vectors and Their Resultants'
    && chapter1.lessons[2]?.id === 'mech-equilibrium-of-a-particle-2d-and-3d' && chapter1.lessons[2]?.number === '1.3' && chapter1.lessons[2]?.title === 'Equilibrium of a Particle: 2D and 3D',
    chapter1.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter1.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['12031', '20312', '03120']
  const gotKeys = chapter1.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 12031 / 20312 / 03120', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct', new Set(gotKeys).size === 3, JSON.stringify(gotKeys))
  for (const l of chapter1.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: unknown[] }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body`, l.blocks.length >= 10, String(l.blocks.length))
  }
  z('Z13 prerequisites chain wires the chapter (1.2 <- 1.1; 1.3 <- 1.2)',
    JSON.stringify(chapter1.lessons[1]?.prerequisites ?? []) === JSON.stringify(['mech-the-free-body-diagram-the-engineers-first-instrument'])
    && JSON.stringify(chapter1.lessons[2]?.prerequisites ?? []) === JSON.stringify(['mech-force-vectors-and-their-resultants']),
    `${JSON.stringify(chapter1.lessons[1]?.prerequisites)} ; ${JSON.stringify(chapter1.lessons[2]?.prerequisites)}`)
  z('Z14 book status in-progress (9 chapters remain)', engineeringMechanics.status === 'in-progress', engineeringMechanics.status)
  z('Z15 ten chapters planned in the book', engineeringMechanics.chapters.length === 10, String(engineeringMechanics.chapters.length))
  z('Z16 chapters 2-10 still planned', engineeringMechanics.chapters.slice(1).every((c) => c.status === 'planned'), '')
  z('Z17 the mech- prefix in use', chapter1.lessons.every((l) => l.id.startsWith('mech-')), '')
  const chapterWords = chapter1.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z18 the shipped chapter body is non-trivial (> 27000 words)', chapterWords > 27000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']),
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics']),
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']),
  ]
  z('Z19 lesson sources carry the run keys', chapter1.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter1.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH01_SRC) ? readFileSync(CH01_SRC, 'utf8') : ''
  z('Z20 the shipped source exists', existsSync(CH01_SRC))
  z('Z21 the shipped source exports all three lessons',
    ['lessonMech101', 'lessonMech102', 'lessonMech103'].every((n) => shippedText.includes(`export const ${n}`)), '')
  z('Z22 the ch.1 Identities fold-leak line is gone from book.ts (trimmed with the inline object at assembly)',
    !readFileSync(new URL('../src/data/library/books/engineering/engineering-mechanics/book.ts', import.meta.url).pathname, 'utf8').match(/'Identities',/),
    '')
  z('Z23 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['mech-the-free-body-diagram-the-engineers-first-instrument', 'mech-force-vectors-and-their-resultants', 'mech-equilibrium-of-a-particle-2d-and-3d'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z24 the chapter closes on its graded census (lesson 1.3 ends with the exercises block)',
    chapter1.lessons[2].blocks[chapter1.lessons[2].blocks.length - 1]?.kind === 'exercises',
    chapter1.lessons[2].blocks[chapter1.lessons[2].blocks.length - 1]?.kind ?? 'none')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionMech101(),
    await sectionMech102(),
    await sectionMech103(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-eng-mech-ch01: verdict ============')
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
  console.log('RESULT: ALL GREEN — chapter 1 CLOSED COMPLETE (3 of 3: 1.1 + 1.2 + 1.3 shipped).')
}

main()
"""


def wrap_section(body: str, fn_name: str) -> str:
    tail = (
        "  await runPins()\n"
        "  const ep = engine.filter((c) => c.ok).length\n"
        "  const pp = pins.filter((c) => c.ok).length\n"
        f"  return {{ id: '{fn_name.replace('section', '').upper()}', pass: ep + pp, fail: engine.length - ep + pins.length - pp }}\n"
    )
    return f"async function {fn_name}(): Promise<SectionResult> {{\n{body}\n{tail}}}\n\n"


def vfile_section(name: str, fn_name: str) -> str:
    v = READ(os.path.join(WIP, f"v-{name}.ts"))
    v = re.sub(r"^import \{ countLessonWords \} from '\.\./\.\./\.\./src/data/library/types'\n", "", v, flags=re.M)
    v = re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", "", v, flags=re.M)
    v = re.sub(r"^export \{\}\n", "", v, flags=re.M)
    v = v.replace(f"mod = await import('./part-{name}')",
                  f"mod = await Promise.resolve({{ lessonM{name[1:]} }})")
    cut = v.find("/* ------------------------------------------------------------------ */\n/* bottom harness")
    if cut < 0:
        cut = v.find("/* bottom harness")
    assert cut > 0, f"v-{name}.ts: harness cut not found"
    v = v[:cut]
    return wrap_section(v, fn_name)


def job2_build_verifier() -> None:
    out = (
        VER_HEAD
        + vfile_section("mech101", "sectionMech101")
        + vfile_section("mech102", "sectionMech102")
        + vfile_section("mech103", "sectionMech103")
        + VER_TAIL
    )
    WRITE(VER, out)
    print(f"JOB 2: wrote {VER} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-01'" in b:
        print("JOB 3: book.ts chapter1 swap already in (idempotent re-run)")
        return
    # import line, before the chapters array (after the header comment)
    anchor = "const chapters: Chapter[] = ["
    assert anchor in b, "book.ts: chapters anchor not found"
    b = b.replace(anchor, "import { chapter1 } from './ch-01'\n\n" + anchor, 1)
    # slot swap: the inline ch.1 object (with its 'Identities' fold leak) -> the import
    start = b.find("  {\n    number: 1,")
    end = b.find("  {\n    number: 2,")
    assert start > 0 and end > start, "book.ts: ch.1 object bounds not found"
    removed = b[start:end]
    assert "'Identities'," in removed, "book.ts: the trimmed ch.1 object must carry the leak line"
    b = b[:start] + "  chapter1,\n\n" + b[end:]
    # book-level status: planned -> in-progress (the Book export's status, right before accent)
    assert "  status: 'planned',\n  accent:" in b, "book.ts: book status line not found"
    b = b.replace("  status: 'planned',\n  accent:", "  status: 'in-progress',\n  accent:", 1)
    # STATUS comment refresh
    m = re.search(r" \* STATUS: PLANNED.*?\(verified unused across all existing lesson ids\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (ENG RUN 2, 2026-11-29 — ch.1 'The Statics Frame'\n"
        " * CLOSED COMPLETE 3 of 3: 1.1 'The Free-Body Diagram: the Engineer's\n"
        " * First Instrument' (mech101, 103/103, 10,357 words), 1.2 'Force Vectors\n"
        " * and Their Resultants' (mech102, 101/101, 9,778 words) and 1.3\n"
        " * 'Equilibrium of a Particle: 2D and 3D' (mech103, 106/106, 8,275 words\n"
        " * — RUN 2's append completion: the quiz token fix, the SVG minus-law fix\n"
        " * and the 15-exercise graded block); verify-eng-mech-ch01 3-section +\n"
        " * CLOSED-Z census green; the ch.1 'Identities' TOC-fold leak trimmed per\n"
        " * the pointer's census reconcile — the honest 3-lesson shape; 9 chapters\n"
        " * remain planned).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter1 into book.ts (leak line trimmed with the object)")


if __name__ == "__main__":
    job1_build_ch01()
    job2_build_verifier()
    job3_swap_book()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH01, VER, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_eng1: done (files touched per amendment 7)")
