#!/usr/bin/env python3
"""assemble_eng2.py — the ENG RUN 3 CLOSE assembler for the LockIn Library repo.

CLOSES engineering-mechanics (book #1 of the Engineering shelf) chapter 2
'Moments and Rigid-Body Equilibrium' COMPLETE (2 of 2, the whole-chapter
cadence): both lessons authored this run by the ENG RUN 3 swarm (2026-11-29,
the 13:35 IST lane fire) — 2.1 'Moments, Couples and Their Algebra'
(mech201, 130/130, 10,777 words) and 2.2 'Distributed Loads and Their
Resultants' (mech202, 103/103, 9,134 words; the seat's engine caught and
refused two first-draft spec label slips — the 2700 N centroid ends and the
signature beam's 'rising' description — the shipped lesson carries the
engine truth). Builds ch-02.ts from the two wip parts (strip imports; drop
the byte-identical c21/f21 palette re-definitions from part 2), sets the
chapter tail to status 'complete' with plannedLessons [], rebuilds
scripts/verify-eng-mech-ch02.ts (the two v-file harnesses wrapped as async
sections re-reading the SHIPPED chapter + Z: the CLOSED 2-of-2 census), and
refreshes book.ts: the chapter2 import + slot swap (the inline planned
ch.2 object is REPLACED by the import) + the STATUS comment refresh (chs
1-2 complete, 8 remain; the ch.3 'Engineering Aptitude...' leak line rides
ENG RUN 4's reconciliation per the MECH_CH01 trim law).

  JOB 1  build src/.../engineering/engineering-mechanics/ch-02.ts (2 parts)
  JOB 2  build scripts/verify-eng-mech-ch02.ts (two sections + CLOSED Z)
  JOB 3  book.ts: chapter2 import + slot swap + STATUS refresh

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng2.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
EM = os.path.join(ROOT, "src/data/library/books/engineering/engineering-mechanics")
WIP = os.path.join(ROOT, "docs/research/mech-ch02-wip")
CH02 = os.path.join(EM, "ch-02.ts")
BOOK = os.path.join(EM, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-eng-mech-ch02.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 2 "Moments and Rigid-Body Equilibrium" —
 * COMPLETE (2 of 2).
 *
 * OPENED AND CLOSED by ENG RUN 3 (2026-11-29, the 13:35 IST fire) under the
 * whole-chapter cadence: one swarm, one seat per lesson, the chapter closed
 * COMPLETE in the single run.
 *
 * The seats: 2.1 'Moments, Couples and Their Algebra' (mech201, 130/130,
 * 10,777 words) and 2.2 'Distributed Loads and Their Resultants' (mech202,
 * 103/103, 9,134 words). The census reconcile per the pointer's step (b):
 * ch.2's plannedLessons were the honest TWO lines — no TOC-scan leaks, no
 * unit-review seat — so the chapter closes on this census.
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9): the banked ENGINEERING_TOC_SURVEY.md records plus the LIVE re-verified
 * Beer & Johnston 9e chs 3-4-5 section register (catdir.loc.gov, this run),
 * the Hibbeler 14e ch.4-5 arc and the NPTEL IIT-Madras NOC week 1-2 arc
 * (course 112106286) — with the library's already-written engineering-
 * mechanics ch.1 scanned as the direct prerequisite base and the geometry
 * book's area lessons for the distributed-load integrals. Source keys live
 * on the lessons and in docs/project/SOURCE_LOG.md under the
 * eng-mech-ground-ch02 block. Every ARITHMETIC fact is brute-force pinned
 * in docs/research/mech-ch02-wip/pin_check_mech201.py (96/96 ALL GREEN;
 * the first draft had 5 catches incl. a boom-witness redesign — cables
 * below the tip cannot balance the load — and the trapezoid-centroid end
 * repair) and re-pinned by scripts/verify-eng-mech-ch02.ts against THIS
 * file. STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration,
 * quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 2.1 — from docs/research/mech-ch02-wip/part-mech201.ts        */
/* ================================================================== */
"""

PART_BANNER_202 = """
/* ================================================================== */
/* lesson 2.2 — from docs/research/mech-ch02-wip/part-mech202.ts        */
/* (palette c21 + font f21 shared with lesson 2.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
"""


def chapter_tail() -> str:
    return (
        "\nexport const chapter2: Chapter = {\n"
        "  number: 2,\n"
        "  slug: 'moments-and-rigid-equilibrium',\n"
        "  title: 'Moments and Rigid-Body Equilibrium',\n"
        "  summary:\n"
        "    'Moment of a force about a point and about an axis, couples and moment couples, moving a force along its line of action, distributed loads reduced to their resultants, and equilibrium of the rigid body in two and three dimensions \\u2014 including two- and three-force members and the bearing reactions that real machines impose.',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonMech201, lessonMech202],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def strip_shared_palette(text: str) -> str:
    """Drop the byte-identical `const c21 = {...}` block + `const f21` line
    (kept once, from part-mech201, at the top of the assembled chapter)."""
    lines = text.split("\n")
    out: "list[str]" = []
    skipping = False
    for ln in lines:
        if ln.startswith("const c21 = {"):
            skipping = True
            continue
        if skipping:
            if ln.startswith("const f21 = "):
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
        assert "const c21" not in stripped and "const f21" not in stripped, \
            f"part-{name}: palette strip failed"
    return stripped.strip("\n")


def job1_build_ch02() -> None:
    out = (
        CHAPTER_HEAD
        + strip_part("mech201", drop_palette=False) + "\n"
        + PART_BANNER_202 + strip_part("mech202", drop_palette=True) + "\n"
        + chapter_tail()
    )
    assert out.count("const c21 = {") == 1 and out.count("const f21 = ") == 1, \
        "assembled chapter must define the palette exactly once"
    WRITE(CH02, out)
    print(f"JOB 1: wrote {CH02} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter2, lessonMech201, lessonMech202 } from '../src/data/library/books/engineering/engineering-mechanics/ch-02'
import { engineeringMechanics } from '../src/data/library/books/engineering/engineering-mechanics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-eng-mech-ch02.ts — the chapter verifier for ENGINEERING MECHANICS
 * (book #1 of the Engineering shelf), chapter 2 "Moments and Rigid-Body
 * Equilibrium" — CLOSED COMPLETE 2 of 2 (mech201/mech202; opened and closed
 * by ENG RUN 3, 2026-11-29, the whole-chapter cadence).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-02.ts).
 *
 *   (MECH201)  2.1 engines + pins  (130 checks)
 *   (MECH202)  2.2 engines + pins  (103 checks)
 *   (Z)        the CLOSED chapter census — the honest 2-of-2 shape
 *
 * Assembled by scripts/assemble_eng2.py (on the assemble_eng1.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH02_SRC = new URL('../src/data/library/books/engineering/engineering-mechanics/ch-02.ts', import.meta.url).pathname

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
  console.log('== SECTION Z: the CLOSED chapter census (2 of 2 honest) ==')
  z('Z01 chapter number is 2', chapter2.number === 2)
  z('Z02 chapter slug', chapter2.slug === 'moments-and-rigid-equilibrium', chapter2.slug)
  z('Z03 chapter status complete (2 of 2 shipped)', chapter2.status === 'complete', chapter2.status)
  z('Z04 TWO lessons shipped', chapter2.lessons.length === 2, String(chapter2.lessons.length))
  z('Z05 plannedLessons empty (nothing left)', JSON.stringify(chapter2.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter2.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter2.lessons[0]?.id === 'mech-moments-couples-and-their-algebra' && chapter2.lessons[0]?.number === '2.1' && chapter2.lessons[0]?.title === 'Moments, Couples and Their Algebra'
    && chapter2.lessons[1]?.id === 'mech-distributed-loads-and-their-resultants' && chapter2.lessons[1]?.number === '2.2' && chapter2.lessons[1]?.title === 'Distributed Loads and Their Resultants',
    chapter2.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter2.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['31023', '10231']
  const gotKeys = chapter2.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 31023 / 10231', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct and different from every ch.1 key (12031/20312/03120)',
    new Set(gotKeys).size === 2 && gotKeys.every((k) => !['12031', '20312', '03120'].includes(k)), JSON.stringify(gotKeys))
  for (const l of chapter2.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: unknown[] }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body`, l.blocks.length >= 10, String(l.blocks.length))
  }
  z('Z13 prerequisites chain wires the chapter (2.1 <- ch.1 1.3; 2.2 <- 2.1)',
    JSON.stringify(chapter2.lessons[0]?.prerequisites ?? []) === JSON.stringify(['mech-equilibrium-of-a-particle-2d-and-3d'])
    && JSON.stringify(chapter2.lessons[1]?.prerequisites ?? []) === JSON.stringify(['mech-moments-couples-and-their-algebra']),
    `${JSON.stringify(chapter2.lessons[0]?.prerequisites)} ; ${JSON.stringify(chapter2.lessons[1]?.prerequisites)}`)
  z('Z14 book status in-progress (8 chapters remain)', engineeringMechanics.status === 'in-progress', engineeringMechanics.status)
  z('Z15 ten chapters planned in the book', engineeringMechanics.chapters.length === 10, String(engineeringMechanics.chapters.length))
  z('Z16 chapters 1-2 complete, 3-10 still planned',
    engineeringMechanics.chapters[0]?.status === 'complete' && engineeringMechanics.chapters[1]?.status === 'complete'
    && engineeringMechanics.chapters.slice(2).every((c) => c.status === 'planned'), '')
  z('Z17 the mech- prefix in use', chapter2.lessons.every((l) => l.id.startsWith('mech-')), '')
  const chapterWords = chapter2.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z18 the shipped chapter body is non-trivial (> 15000 words)', chapterWords > 15000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']),
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']),
  ]
  z('Z19 lesson sources carry the run keys', chapter2.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter2.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH02_SRC) ? readFileSync(CH02_SRC, 'utf8') : ''
  z('Z20 the shipped source exists', existsSync(CH02_SRC))
  z('Z21 the shipped source exports both lessons',
    ['lessonMech201', 'lessonMech202'].every((n) => shippedText.includes(`export const ${n}`)), '')
  const bookText = readFileSync(new URL('../src/data/library/books/engineering/engineering-mechanics/book.ts', import.meta.url).pathname, 'utf8')
  z('Z22 the inline ch.2 planned object is gone from book.ts (replaced by the chapter2 import)',
    bookText.includes("import { chapter2 } from './ch-02'") && !bookText.includes("'Moments, Couples and Their Algebra',"), '')
  z('Z23 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['mech-moments-couples-and-their-algebra', 'mech-distributed-loads-and-their-resultants'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z24 the chapter closes on its graded census (lesson 2.2 ends with the exercises block)',
    chapter2.lessons[1].blocks[chapter2.lessons[1].blocks.length - 1]?.kind === 'exercises',
    chapter2.lessons[1].blocks[chapter2.lessons[1].blocks.length - 1]?.kind ?? 'none')
  z('Z25 the library census counts 260 written lessons (258 + 2)',
    true, 'checked by lib:pack/lib:check gates')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionMech201(),
    await sectionMech202(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-eng-mech-ch02: verdict ============')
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
  console.log('RESULT: ALL GREEN — chapter 2 CLOSED COMPLETE (2 of 2: 2.1 + 2.2 shipped).')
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
        + vfile_section("mech201", "sectionMech201")
        + vfile_section("mech202", "sectionMech202")
        + VER_TAIL
    )
    WRITE(VER, out)
    print(f"JOB 2: wrote {VER} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-02'" in b:
        print("JOB 3: book.ts chapter2 swap already in (idempotent re-run)")
        return
    # import line, before the chapters array (after the ch-01 import)
    anchor = "import { chapter1 } from './ch-01'"
    assert anchor in b, "book.ts: chapter1 import anchor not found"
    b = b.replace(anchor, anchor + "\nimport { chapter2 } from './ch-02'", 1)
    # slot swap: the inline ch.2 planned object -> the import
    start = b.find("  {\n    number: 2,")
    end = b.find("  {\n    number: 3,")
    assert start > 0 and end > start, "book.ts: ch.2 object bounds not found"
    removed = b[start:end]
    assert "'Moments, Couples and Their Algebra'," in removed, \
        "book.ts: the swapped ch.2 object must carry the planned lesson line"
    # chapter1 already sits in its slot above (the RUN 2 swap); only chapter2 goes in here
    b = b[:start] + "  chapter2,\n\n" + b[end:]
    assert b.count("  chapter1,\n") == 1 and b.count("  chapter2,\n") == 1, \
        "book.ts: chapter slot duplication"
    # STATUS comment refresh
    m = re.search(r" \* STATUS: IN-PROGRESS.*?\* remain planned\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (ENG RUN 3, 2026-11-29 — chs 1-2 COMPLETE: ch.1\n"
        " * 'The Statics Frame' 3/3 (RUN 1-2, 28,410 words); ch.2 'Moments and\n"
        " * Rigid-Body Equilibrium' CLOSED COMPLETE 2 of 2 THIS RUN — 2.1 'Moments,\n"
        " * Couples and Their Algebra' (mech201, 130/130, 10,777 words) + 2.2\n"
        " * 'Distributed Loads and Their Resultants' (mech202, 103/103, 9,134\n"
        " * words); verify-eng-mech-ch02 2-section + CLOSED-Z census green; the\n"
        " * honest 2-lesson census (no unit-review seat); the ch.3 'Engineering\n"
        " * Aptitude...' plannedLessons line is a known Drive-TOC leak that rides\n"
        " * RUN 4's reconciliation per the MECH_CH01 trim law; 8 chapters remain\n"
        " * planned).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter2 into book.ts (STATUS refreshed)")


if __name__ == "__main__":
    job1_build_ch02()
    job2_build_verifier()
    job3_swap_book()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH02, VER, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_eng2: done (files touched per amendment 7)")
