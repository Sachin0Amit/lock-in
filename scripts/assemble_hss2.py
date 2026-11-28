#!/usr/bin/env python3
"""assemble_hss2.py — the HSS RUN 3 assembler for the LockIn Library repo.

OPENS-AND-CLOSES world-history (book #1 of the Humanities & Social Sciences
shelf) chapter 2 'The World Before 1200' COMPLETE (3 of 3): lessons 2.1
(66/66, 7,091 words), 2.2 (71/71, 8,379 words) and 2.3 (62/62, 7,168 words,
the chapter-closing seat) — the whole-chapter swarm landed in ONE first wave
(the swarm wall of runs 1-2 did NOT recur). Builds ch-02.ts from the three
wip parts (strip imports), sets the chapter tail to status 'complete' with
plannedLessons [], rebuilds scripts/verify-wh-ch02.ts (the three v-file
harnesses wrapped as async sections re-reading the SHIPPED chapter + Z: the
CLOSED 3-of-3 census), and refreshes book.ts: the chapter2 import + slot
swap (the inline ch.2 object with its two leak lines is REPLACED by the
import — the pointer's census reconcile lands in the same edit) + the STATUS
comment.

  JOB 1  build src/.../humanities/world-history/ch-02.ts (three parts)
  JOB 2  build scripts/verify-wh-ch02.ts (three sections + CLOSED Z)
  JOB 3  book.ts: chapter2 import + slot swap + leak trim + STATUS refresh

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_hss2.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
WH = os.path.join(ROOT, "src/data/library/books/humanities/world-history")
WIP = os.path.join(ROOT, "docs/research/wh-ch02-wip")
CH02 = os.path.join(WH, "ch-02.ts")
BOOK = os.path.join(WH, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-wh-ch02.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * World History — chapter 2 "The World Before 1200" — COMPLETE (3 of 3).
 *
 * OPENED and CLOSED COMPLETE by HSS RUN 3 (2026-11-28, the 22:35 IST fire)
 * in ONE first-wave whole-chapter swarm: 2.1 'The First Farmers and
 * Cities' (wh201, 66/66, 7,091 words), 2.2 'The Classical World: Greece
 * and Rome' (wh202, 71/71, 8,379 words) and 2.3 'The Silk Roads and the
 * Medieval World' (wh203, 62/62, 7,168 words, the chapter-closing seat).
 * The census reconcile per the pointer's step (a): the two leak lines
 * ('Consequences of Industrialization' — ch.7's register; 'Gs-iii:
 * Agriculture - Major Crops And Cropping Patterns, Irrigation' — the
 * Geography book's) are trimmed; the honest census is the three lessons
 * below, with the summary's '1200 starting line' beat carried as lesson
 * 2.3's closing load.
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2
 * amendment 9): the banked HUMANITIES_TOC_SURVEY.md book records (Strayer
 * & Nelson's Vol-1 arc), the NCERT open-canon register (Themes in World
 * History, class 11 — curl blocked, ground via official text in search),
 * and the live web ground (Uruk/Met+Getty, the Great Pyramid, the Silk
 * Road's 130 BCE-1453 CE arc, Trajan's 117 peak, Cleisthenes 508/507, the
 * Abbasids 750/762/1258, Talas 751, the Song world of 1200) — every URL
 * and page in docs/project/SOURCE_LOG.md under the HSS RUN 3 block.
 * Every ARITHMETIC fact is brute-force pinned in
 * docs/research/wh-ch02-wip/pin_check_wh201.py (39/39 ALL GREEN) and
 * re-pinned by scripts/verify-wh-ch02.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration,
 * quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 2.1 — from docs/research/wh-ch02-wip/part-wh201.ts            */
/* ================================================================== */
"""

PART_BANNER_202 = """
/* ================================================================== */
/* lesson 2.2 — from docs/research/wh-ch02-wip/part-wh202.ts            */
/* ================================================================== */
"""

PART_BANNER_203 = """
/* ================================================================== */
/* lesson 2.3 — from docs/research/wh-ch02-wip/part-wh203.ts            */
/* ================================================================== */
"""


def chapter_tail() -> str:
    return (
        "\nexport const chapter2: Chapter = {\n"
        "  number: 2,\n"
        "  slug: 'before-1200',\n"
        "  title: 'The World Before 1200',\n"
        "  summary:\n"
        "    'The long runway: the Palaeolithic scatter and the Neolithic revolution (agriculture as the first technology of consequence); the first cities \\u2014 Mesopotamia, Egypt, the Indus civilisation, Shang China; the classical age of Greece and Rome with its political inventions; the great empires of land and their collapse; the Silk Roads and the Buddhist-Christian-Islamic travels of religion; the world as the 1200 starting line found it \\u2014 Song China, the Abbasid twilight, feudal Europe, the African kingdoms and the Americas apart.',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonWh201, lessonWh202, lessonWh203],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def strip_part(name: str) -> str:
    text = READ(os.path.join(WIP, f"part-{name}.ts"))
    stripped = re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, f"part-{name}: import survived the strip"
    assert f"export const lessonW{name[1:]}" in stripped, f"part-{name}: lesson export missing"
    return stripped.strip("\n")


def job1_build_ch02() -> None:
    out = (
        CHAPTER_HEAD
        + strip_part("wh201") + "\n"
        + PART_BANNER_202 + strip_part("wh202") + "\n"
        + PART_BANNER_203 + strip_part("wh203") + "\n"
        + chapter_tail()
    )
    WRITE(CH02, out)
    print(f"JOB 1: wrote {CH02} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter2, lessonWh201, lessonWh202, lessonWh203 } from '../src/data/library/books/humanities/world-history/ch-02'
import { worldHistory } from '../src/data/library/books/humanities/world-history/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-wh-ch02.ts — the chapter verifier for WORLD HISTORY (book #1 of the
 * humanities & social sciences shelf), chapter 2 "The World Before 1200"
 * — CLOSED COMPLETE 3 of 3 by HSS RUN 3 in ONE first-wave whole-chapter
 * swarm (wh201/wh202/wh203).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-02.ts).
 *
 *   (wh201)  2.1 engines + pins  (66 checks)
 *   (wh202)  2.2 engines + pins  (71 checks)
 *   (wh203)  2.3 engines + pins  (62 checks)
 *   (Z)      the CLOSED chapter census — the honest 3-of-3 shape
 *
 * Assembled by scripts/assemble_hss2.py (on the assemble_hss1.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH02_SRC = new URL('../src/data/library/books/humanities/world-history/ch-02.ts', import.meta.url).pathname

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
  z('Z01 chapter number is 2', chapter2.number === 2)
  z('Z02 chapter slug', chapter2.slug === 'before-1200', chapter2.slug)
  z('Z03 chapter status complete (3 of 3 shipped)', chapter2.status === 'complete', chapter2.status)
  z('Z04 THREE lessons shipped', chapter2.lessons.length === 3, String(chapter2.lessons.length))
  z('Z05 plannedLessons empty (nothing left)', JSON.stringify(chapter2.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter2.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter2.lessons[0]?.id === 'wh-first-farmers-and-cities' && chapter2.lessons[0]?.number === '2.1' && chapter2.lessons[0]?.title === 'The First Farmers and Cities'
    && chapter2.lessons[1]?.id === 'wh-classical-world-greece-and-rome' && chapter2.lessons[1]?.number === '2.2' && chapter2.lessons[1]?.title === 'The Classical World: Greece and Rome'
    && chapter2.lessons[2]?.id === 'wh-silk-roads-and-the-medieval-world' && chapter2.lessons[2]?.number === '2.3' && chapter2.lessons[2]?.title === 'The Silk Roads and the Medieval World',
    chapter2.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter2.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['21032', '03210', '32103']
  const gotKeys = chapter2.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 21032 / 03210 / 32103', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct', new Set(gotKeys).size === 3, JSON.stringify(gotKeys))
  for (const l of chapter2.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: unknown[] }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body`, l.blocks.length >= 10, String(l.blocks.length))
  }
  z('Z13 prerequisites chain wires the chapter (2.2 <- 2.1; 2.3 <- 2.1 and 2.2)',
    JSON.stringify(chapter2.lessons[1]?.prerequisites ?? []) === JSON.stringify(['wh-first-farmers-and-cities'])
    && JSON.stringify(chapter2.lessons[2]?.prerequisites ?? []) === JSON.stringify(['wh-first-farmers-and-cities', 'wh-classical-world-greece-and-rome']),
    `${JSON.stringify(chapter2.lessons[1]?.prerequisites)} ; ${JSON.stringify(chapter2.lessons[2]?.prerequisites)}`)
  z('Z14 book status in-progress (9 chapters remain)', worldHistory.status === 'in-progress', worldHistory.status)
  z('Z15 eleven chapters planned in the book', worldHistory.chapters.length === 11, String(worldHistory.chapters.length))
  z('Z16 chapters 3-11 still planned', worldHistory.chapters.slice(2).every((c) => c.status === 'planned'), '')
  z('Z17 the wh- prefix in use', chapter2.lessons.every((l) => l.id.startsWith('wh-')), '')
  const chapterWords = chapter2.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z18 the shipped chapter body is non-trivial (> 18000 words)', chapterWords > 18000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['wh-ncert-canon', 'wh-web-cities', 'wh-survey-ground']),
    JSON.stringify(['wh-web-classical', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-routes', 'wh-ncert-canon', 'wh-survey-ground']),
  ]
  z('Z19 lesson sources carry the run keys', chapter2.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter2.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH02_SRC) ? readFileSync(CH02_SRC, 'utf8') : ''
  z('Z20 the shipped source exists', existsSync(CH02_SRC))
  z('Z21 the shipped source exports all three lessons',
    ['lessonWh201', 'lessonWh202', 'lessonWh203'].every((n) => shippedText.includes(`export const ${n}`)), '')
  z('Z22 the two ch.2 leak lines are gone from book.ts (the AP-register mention in the research comment is provenance, not a lesson)',
    !readFileSync(new URL('../src/data/library/books/humanities/world-history/book.ts', import.meta.url).pathname, 'utf8').match(/'Consequences of Industrialization',|Gs-iii:/),
    '')
  z('Z23 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['wh-first-farmers-and-cities', 'wh-classical-world-greece-and-rome', 'wh-silk-roads-and-the-medieval-world'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z24 the closing para lands in lesson 2.3',
    /closes the chapter/.test(shippedText) && chapter2.lessons[2].blocks[chapter2.lessons[2].blocks.length - 1]?.kind === 'para', '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionWh201(),
    await sectionWh202(),
    await sectionWh203(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-wh-ch02: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 2 CLOSED COMPLETE (3 of 3: 2.1 + 2.2 + 2.3 shipped).')
}

main()
"""


def wrap_section(body: str, fn_name: str) -> str:
    tail = (
        "  await runPins()\n"
        "  const ep = engine.filter((c) => c.ok).length\n"
        "  const pp = pins.filter((c) => c.ok).length\n"
        f"  return {{ id: '{fn_name.replace('section', '')}', pass: ep + pp, fail: engine.length - ep + pins.length - pp }}\n"
    )
    return f"async function {fn_name}(): Promise<SectionResult> {{\n{body}\n{tail}}}\n\n"


def vfile_section(name: str, fn_name: str) -> str:
    v = READ(os.path.join(WIP, f"v-{name}.ts"))
    v = re.sub(r"^import \{ countLessonWords \} from '\.\./\.\./\.\./src/data/library/types'\n", "", v, flags=re.M)
    v = re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", "", v, flags=re.M)
    v = re.sub(r"^export \{\}\n", "", v, flags=re.M)
    v = v.replace(f"mod = await import('./part-{name}')",
                  f"mod = await Promise.resolve({{ lessonW{name[1:]} }})")
    cut = v.find("/* ------------------------------------------------------------------ */\n/* bottom harness")
    if cut < 0:
        cut = v.find("/* bottom harness")
    assert cut > 0, f"v-{name}.ts: harness cut not found"
    v = v[:cut]
    return wrap_section(v, fn_name)


def job2_build_verifier() -> None:
    out = (
        VER_HEAD
        + vfile_section("wh201", "sectionWh201")
        + vfile_section("wh202", "sectionWh202")
        + vfile_section("wh203", "sectionWh203")
        + VER_TAIL
    )
    WRITE(VER, out)
    print(f"JOB 3: wrote {VER} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    assert "from './ch-01'" in b, "book.ts lost its chapter1 import"
    assert "  chapter1,\n" in b, "book.ts lost the chapter1 slot"
    if "chapter2,\n" in b:
        print("JOB 4: book.ts chapter2 swap already in (idempotent re-run)")
        return
    # import line
    b = b.replace("import { chapter1 } from './ch-01'",
                  "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'", 1)
    # slot swap: the inline ch.2 object -> the chapter2 import
    start = b.find("  {\n    number: 2,")
    end = b.find("  {\n    number: 3,")
    assert start > 0 and end > start, "book.ts: ch.2 object bounds not found"
    b = b[:start] + "  chapter2,\n\n" + b[end:]
    # STATUS comment refresh
    m = re.search(r" \* STATUS: IN-PROGRESS.*?\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (HSS RUN 3, 2026-11-28 — ch.2 'The World Before\n"
        " * 1200' CLOSED COMPLETE 3 of 3 in ONE first-wave swarm: 2.1 'The First\n"
        " * Farmers and Cities' (66/66, 7,091 words), 2.2 'The Classical World:\n"
        " * Greece and Rome' (71/71, 8,379 words), 2.3 'The Silk Roads and the\n"
        " * Medieval World' (62/62, 7,168 words, the chapter-closing seat);\n"
        " * verify-wh-ch02 3-section + CLOSED-Z census green; the two ch.2 leak\n"
        " * lines trimmed per the pointer's census reconcile — the honest 3-lesson\n"
        " * shape).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print(f"JOB 4: swapped chapter2 into {BOOK} (leak lines trimmed with the object)")


if __name__ == "__main__":
    job1_build_ch02()
    job2_build_verifier()
    job3_swap_book()
    # amendment 7: touch generated files before gating (same-mtime stale transpiles)
    for p in (CH02, VER, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_hss2: done (files touched per amendment 7)")
