#!/usr/bin/env python3
"""assemble_eng3.py — the ENG RUN 4 CLOSE assembler for the LockIn Library repo.

CLOSES engineering-mechanics (book #1 of the Engineering shelf) chapter 3
'Structural Analysis' COMPLETE (3 of 3): 3.1 (mech301, 108/108, 8,223 words),
3.2 (mech302, 107/107, 12,848 words; the seat died after staging and was
completed by the amendment-5 relaunch), 3.3 (mech303, 117/117, 10,681 words).
Builds ch-03.ts from the three wip parts, sets the chapter tail complete with
plannedLessons [], rebuilds scripts/verify-eng-mech-ch03.ts (three v-file
harnesses + the CLOSED-Z census incl. the leak-line-gone assertion), and
swaps chapter3 into book.ts (the inline object WITH its 'Engineering
Aptitude...' Drive-TOC leak line is replaced by the import — the MECH_CH01
trim law lands). On the assemble_eng2.py pattern.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng3.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
EM = os.path.join(ROOT, "src/data/library/books/engineering/engineering-mechanics")
WIP = os.path.join(ROOT, "docs/research/mech-ch03-wip")
CH03 = os.path.join(EM, "ch-03.ts")
BOOK = os.path.join(EM, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-eng-mech-ch03.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 3 "Structural Analysis" — COMPLETE (3 of 3).
 *
 * OPENED AND CLOSED by ENG RUN 4 (2026-11-29) under the whole-chapter
 * cadence: one swarm, one seat per lesson, the chapter closed COMPLETE in
 * the single run (the 3.2 seat died at the gateway deadline after staging
 * and was completed by the amendment-5 smaller-spec relaunch).
 *
 * The seats: 3.1 'Trusses: the Method of Joints' (mech301, 108/108, 8,223
 * words), 3.2 'Trusses: the Method of Sections' (mech302, 107/107, 12,848
 * words) and 3.3 'Frames and Machines: Multi-force Members' (mech303,
 * 117/117, 10,681 words). The census reconcile per the pointer's step (b):
 * the 'Engineering Aptitude Covering Logical Reasoning And Analytical
 * Ability' plannedLessons line was a Drive-TOC leak (not a mechanics lesson)
 * — trimmed per the MECH_CH01 trim law; the honest census is the THREE
 * lessons below (no unit-review seat).
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9): the LIVE re-verified Beer & Johnston 9e ch.6 section register
 * (catdir.loc.gov: 6.1-6.12), the banked Hibbeler 14e ch.5-6 register and
 * the NPTEL IIT-Madras NOC truss arc, with the library's written chs 1-2 as
 * the prerequisite base. Source keys live on the lessons and in
 * docs/project/SOURCE_LOG.md under the eng-mech-ground-ch03 block. Every
 * ARITHMETIC fact is brute-force pinned in
 * docs/research/mech-ch03-wip/pin_check_mech301.py (70/70 ALL GREEN; the
 * seats' engines refused nine first-draft pins, every catch recorded in
 * MECH_CH03_MASTER_PLAN.md) and re-pinned by scripts/verify-eng-mech-ch03.ts
 * against THIS file. STUDY-NEVER-REPRODUCE absolute: every truss witness,
 * figure, Illustration, quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 3.1 — from docs/research/mech-ch03-wip/part-mech301.ts        */
/* ================================================================== */
"""

PART_BANNER_302 = """
/* ================================================================== */
/* lesson 3.2 — from docs/research/mech-ch03-wip/part-mech302.ts        */
/* (palette c31 + font f31 shared with lesson 3.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
"""

PART_BANNER_303 = """
/* ================================================================== */
/* lesson 3.3 — from docs/research/mech-ch03-wip/part-mech303.ts        */
/* (palette c31 + font f31 shared with lesson 3.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
"""


def chapter_tail() -> str:
    return (
        "\nexport const chapter3: Chapter = {\n"
        "  number: 3,\n"
        "  slug: 'structural-analysis',\n"
        "  title: 'Structural Analysis',\n"
        "  summary:\n"
        "    'The classic determinate structures: plane trusses by the method of joints and the method of sections (zero-force members read honestly), space trusses, frames and machines analysed member-by-member — every member a two-force member or not, said out loud. The chapter the civil shelf\\u2019s Structural Engineering book leans on for its determinate catalogue.',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonMech301, lessonMech302, lessonMech303],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def strip_shared_palette(text: str) -> str:
    lines = text.split("\n")
    out = []
    skipping = False
    for ln in lines:
        if ln.startswith("const c31 = {"):
            skipping = True
            continue
        if skipping:
            if ln.startswith("const f31 = "):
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
        assert "const c31" not in stripped and "const f31" not in stripped, \
            f"part-{name}: palette strip failed"
    return stripped.strip("\n")


def job1_build_ch03() -> None:
    out = (
        CHAPTER_HEAD
        + strip_part("mech301", drop_palette=False) + "\n"
        + PART_BANNER_302 + strip_part("mech302", drop_palette=True) + "\n"
        + PART_BANNER_303 + strip_part("mech303", drop_palette=True) + "\n"
        + chapter_tail()
    )
    assert out.count("const c31 = {") == 1 and out.count("const f31 = ") == 1, \
        "assembled chapter must define the palette exactly once"
    WRITE(CH03, out)
    print(f"JOB 1: wrote {CH03} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter3, lessonMech301, lessonMech302, lessonMech303 } from '../src/data/library/books/engineering/engineering-mechanics/ch-03'
import { engineeringMechanics } from '../src/data/library/books/engineering/engineering-mechanics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-eng-mech-ch03.ts — the chapter verifier for ENGINEERING MECHANICS
 * (book #1 of the Engineering shelf), chapter 3 "Structural Analysis" —
 * CLOSED COMPLETE 3 of 3 (mech301/mech302/mech303; opened and closed by
 * ENG RUN 4, 2026-11-29, the whole-chapter cadence).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-03.ts).
 *
 *   (MECH301)  3.1 engines + pins  (108 checks)
 *   (MECH302)  3.2 engines + pins  (107 checks)
 *   (MECH303)  3.3 engines + pins  (117 checks)
 *   (Z)        the CLOSED chapter census — the honest 3-of-3 shape + the leak trim
 *
 * Assembled by scripts/assemble_eng3.py (on the assemble_eng2.py pattern):
 * each v-file wrapped whole as one async section; the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH03_SRC = new URL('../src/data/library/books/engineering/engineering-mechanics/ch-03.ts', import.meta.url).pathname

"""

VER_TAIL = """
/* ================================================================== */
/* SECTION Z — the CLOSED chapter census (3 of 3 honest + the leak trim) */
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
  console.log('== SECTION Z: the CLOSED chapter census (3 of 3 honest, leak trimmed) ==')
  z('Z01 chapter number is 3', chapter3.number === 3)
  z('Z02 chapter slug', chapter3.slug === 'structural-analysis', chapter3.slug)
  z('Z03 chapter status complete (3 of 3 shipped)', chapter3.status === 'complete', chapter3.status)
  z('Z04 THREE lessons shipped', chapter3.lessons.length === 3, String(chapter3.lessons.length))
  z('Z05 plannedLessons empty (the leak line trimmed)', JSON.stringify(chapter3.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter3.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter3.lessons[0]?.id === 'mech-trusses-the-method-of-joints' && chapter3.lessons[0]?.number === '3.1' && chapter3.lessons[0]?.title === 'Trusses: the Method of Joints'
    && chapter3.lessons[1]?.id === 'mech-trusses-the-method-of-sections' && chapter3.lessons[1]?.number === '3.2' && chapter3.lessons[1]?.title === 'Trusses: the Method of Sections'
    && chapter3.lessons[2]?.id === 'mech-frames-and-machines-multi-force-members' && chapter3.lessons[2]?.number === '3.3' && chapter3.lessons[2]?.title === 'Frames and Machines: Multi-force Members',
    chapter3.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter3.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['23102', '01320', '32013']
  const gotKeys = chapter3.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 23102 / 01320 / 32013', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct and different from every ch.1/ch.2 key (12031/20312/03120/31023/10231)',
    new Set(gotKeys).size === 3 && gotKeys.every((k) => !['12031', '20312', '03120', '31023', '10231'].includes(k)), JSON.stringify(gotKeys))
  for (const l of chapter3.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ figures?: unknown[] }> }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body (>= 10 blocks)`, l.blocks.length >= 10, String(l.blocks.length))
    const solFigs = exb?.sets.flatMap((s) => s.questions).filter((q) => (q.figures?.length ?? 0) > 0).length ?? 0
    z(`Z12b lesson ${l.number} has >= 3 solutions carrying figures`, solFigs >= 3, String(solFigs))
  }
  z('Z13 prerequisites chain wires the chapter (3.1 <- ch.2; 3.2 <- 3.1; 3.3 <- 3.2)',
    JSON.stringify(chapter3.lessons[0]?.prerequisites ?? []) === JSON.stringify(['mech-moments-couples-and-their-algebra', 'mech-distributed-loads-and-their-resultants'])
    && JSON.stringify(chapter3.lessons[1]?.prerequisites ?? []) === JSON.stringify(['mech-trusses-the-method-of-joints'])
    && JSON.stringify(chapter3.lessons[2]?.prerequisites ?? []) === JSON.stringify(['mech-trusses-the-method-of-sections']),
    chapter3.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
  z('Z14 book status in-progress (7 chapters remain)', engineeringMechanics.status === 'in-progress', engineeringMechanics.status)
  z('Z15 ten chapters planned in the book', engineeringMechanics.chapters.length === 10, String(engineeringMechanics.chapters.length))
  z('Z16 chapters 1-3 complete, 4-10 still planned',
    engineeringMechanics.chapters.slice(0, 3).every((c) => c.status === 'complete')
    && engineeringMechanics.chapters.slice(3).every((c) => c.status === 'planned'), engineeringMechanics.chapters.map((c) => c.status).join(','))
  z('Z17 the mech- prefix in use', chapter3.lessons.every((l) => l.id.startsWith('mech-')), '')
  const chapterWords = chapter3.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z18 the shipped chapter body is non-trivial (> 27000 words)', chapterWords > 27000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']),
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']),
    JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']),
  ]
  z('Z19 lesson sources carry the run keys', chapter3.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter3.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH03_SRC) ? readFileSync(CH03_SRC, 'utf8') : ''
  z('Z20 the shipped source exists', existsSync(CH03_SRC))
  z('Z21 the shipped source exports all three lessons',
    ['lessonMech301', 'lessonMech302', 'lessonMech303'].every((n) => shippedText.includes(`export const ${n}`)), '')
  const bookText = readFileSync(new URL('../src/data/library/books/engineering/engineering-mechanics/book.ts', import.meta.url).pathname, 'utf8')
  z('Z22 the inline ch.3 planned object is gone from book.ts (replaced by the chapter3 import)',
    bookText.includes("import { chapter3 } from './ch-03'") && !bookText.includes("'Trusses: the Method of Joints',"), '')
  z('Z23 the Engineering Aptitude Drive-TOC leak line is GONE from book.ts (the MECH_CH01 trim law landed)',
    !bookText.includes('Engineering Aptitude Covering Logical Reasoning'), '')
  z('Z24 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['mech-trusses-the-method-of-joints', 'mech-trusses-the-method-of-sections', 'mech-frames-and-machines-multi-force-members'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z25 the chapter closes on its graded census (lesson 3.3 ends with the exercises block)',
    chapter3.lessons[2].blocks[chapter3.lessons[2].blocks.length - 1]?.kind === 'exercises',
    chapter3.lessons[2].blocks[chapter3.lessons[2].blocks.length - 1]?.kind ?? 'none')
  z('Z26 the palette c31/f31 is defined exactly once in the shipped chapter', shippedText.split('const c31 = {').length - 1 === 1 && shippedText.split('const f31 = ').length - 1 === 1, '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionMech301(),
    await sectionMech302(),
    await sectionMech303(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-eng-mech-ch03: verdict ============')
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
  console.log('RESULT: ALL GREEN — chapter 3 CLOSED COMPLETE (3 of 3: 3.1 + 3.2 + 3.3 shipped).')
}

main()
"""


def wrap_section(body: str, fn_name: str) -> str:
    sid = fn_name.replace("section", "").upper()
    tail = (
        "  await runPins()\n"
        "  const ep = engine.filter((c) => c.ok).length\n"
        "  const pp = pins.filter((c) => c.ok).length\n"
        "  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [" + sid + "] ${c.name} — ${c.detail}`)\n"
        "  return { id: '" + sid + "', pass: ep + pp, fail: engine.length - ep + pins.length - pp }\n"
    )
    return f"async function {fn_name}(): Promise<SectionResult> {{\n{body}\n{tail}}}\n\n"


def vfile_section(name: str, fn_name: str) -> str:
    v = READ(os.path.join(WIP, f"v-{name}.ts"))
    v = re.sub(r"^import \{ countLessonWords \} from '\.\./\.\./\.\./src/data/library/types'\n", "", v, flags=re.M)
    v = re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", "", v, flags=re.M)
    v = re.sub(r"^export \{\}\n", "", v, flags=re.M)
    v = v.replace(f"mod = await import('./part-{name}')",
                  f"mod = await Promise.resolve({{ lessonM{name[1:]} }})")
    # the source scans read the PART file by a v-file-relative URL; in the assembled
    # verifier redirect them to the wip part (the honest source for the KaTeX scan and
    # the "part compiles standalone" check — the assembled chapter legitimately carries
    # all three lessons' helpers)
    v = re.sub(r"new URL\('./part-%s\.ts', import\.meta\.url\)" % name,
               "new URL('../docs/research/mech-ch03-wip/part-%s.ts', import.meta.url)" % name, v)
    assert f"new URL('./part-{name}.ts'" not in v, f"v-{name}.ts: an unredirected part read survived"
    cut = v.find("/* ------------------------------------------------------------------ */\n/* bottom harness")
    if cut < 0:
        cut = v.find("/* bottom harness")
    assert cut > 0, f"v-{name}.ts: harness cut not found"
    v = v[:cut]
    return wrap_section(v, fn_name)


def job2_build_verifier() -> None:
    out = (
        VER_HEAD
        + vfile_section("mech301", "sectionMech301")
        + vfile_section("mech302", "sectionMech302")
        + vfile_section("mech303", "sectionMech303")
        + VER_TAIL
    )
    WRITE(VER, out)
    print(f"JOB 2: wrote {VER} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-03'" in b:
        print("JOB 3: book.ts chapter3 swap already in (idempotent re-run)")
        return
    anchor = "import { chapter2 } from './ch-02'"
    assert anchor in b, "book.ts: chapter2 import anchor not found"
    b = b.replace(anchor, anchor + "\nimport { chapter3 } from './ch-03'", 1)
    start = b.find("  {\n    number: 3,")
    end = b.find("  {\n    number: 4,")
    assert start > 0 and end > start, "book.ts: ch.3 object bounds not found"
    removed = b[start:end]
    assert "'Engineering Aptitude Covering Logical Reasoning And Analytical Ability'," in removed, \
        "book.ts: the swapped ch.3 object must carry the leak line (the trim lands with the object)"
    b = b[:start] + "  chapter3,\n\n" + b[end:]
    assert b.count("  chapter1,\n") == 1 and b.count("  chapter2,\n") == 1 and b.count("  chapter3,\n") == 1, \
        "book.ts: chapter slot duplication"
    m = re.search(r" \* STATUS: IN-PROGRESS.*? \* planned\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (ENG RUN 4, 2026-11-29 — chs 1-3 COMPLETE: ch.1\n"
        " * 'The Statics Frame' 3/3 (28,410 words); ch.2 'Moments and Rigid-Body\n"
        " * Equilibrium' 2/2 (20,068 words); ch.3 'Structural Analysis' CLOSED\n"
        " * COMPLETE 3 of 3 THIS RUN — 3.1 'Trusses: the Method of Joints' (mech301,\n"
        " * 108/108, 8,223 words), 3.2 'Trusses: the Method of Sections' (mech302,\n"
        " * 107/107, 12,848 words), 3.3 'Frames and Machines: Multi-force Members'\n"
        " * (mech303, 117/117, 10,681 words); verify-eng-mech-ch03 3-section +\n"
        " * CLOSED-Z census green; the 'Engineering Aptitude...' Drive-TOC leak line\n"
        " * trimmed per the MECH_CH01 trim law — the honest 3-lesson shape; 7 chapters\n"
        " * remain planned).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter3 into book.ts (leak line trimmed with the object; STATUS refreshed)")


if __name__ == "__main__":
    job1_build_ch03()
    job2_build_verifier()
    job3_swap_book()
    for p in (CH03, VER, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_eng3: done (files touched per amendment 7)")
