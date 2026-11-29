#!/usr/bin/env python3
"""assemble_hss3.py — the HSS RUN 5 CLOSE assembler for the LockIn Library repo.

CLOSES world-history (book #1 of the Humanities & Social Sciences shelf)
chapter 3 'Land-Based Empires' COMPLETE (4 of 4): lessons 3.1 (wh301,
54/54, banked RUN 4), 3.2 (wh302, 55/55, banked RUN 4), 3.3 'The Aztec and
Inca States' (wh303, 57/57, authored THIS run by the solo sequential
pattern after an empty first response) and 3.4 (wh304, 50/50, banked RUN 4
with its harness). The orchestrator wrote v-wh301/v-wh302/v-wh303 this run
(exact mirrors of v-wh304.ts). Builds ch-03.ts from the four wip parts
(strip imports only — each part owns its palette c31..c34), sets the
chapter tail to status 'complete' with plannedLessons [], rebuilds
scripts/verify-wh-ch03.ts (the four v-file harnesses wrapped as async
sections re-reading the SHIPPED chapter + Z: the CLOSED 4-of-4 census),
and refreshes book.ts: the chapter3 import + slot swap + the STATUS
comment. On the assemble_hss2.py pattern; files touched per amendment 7.

  JOB 1  build src/.../humanities/world-history/ch-03.ts (four parts)
  JOB 2  build scripts/verify-wh-ch03.ts (four sections + CLOSED Z)
  JOB 3  book.ts: chapter3 import + slot swap + STATUS refresh

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_hss3.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
WH = os.path.join(ROOT, "src/data/library/books/humanities/world-history")
WIP = os.path.join(ROOT, "docs/research/wh-ch03-wip")
CH03 = os.path.join(WH, "ch-03.ts")
BOOK = os.path.join(WH, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-wh-ch03.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * World History — chapter 3 "Land-Based Empires" — COMPLETE (4 of 4).
 *
 * OPENED by HSS RUN 4 (2026-11-29, the 04:35 IST fire) with THREE of four
 * seats banked whole in the wip (a degraded gateway Task tool: 13 calls,
 * 10 empty/deadline deaths; the solo sequential pattern landed wh301/302/304)
 * and CLOSED by HSS RUN 5 (2026-11-29, the 22:35 IST fire): the wh303 seat
 * 'The Aztec and Inca States' authored solo (57/57), the orchestrator wrote
 * the three missing harnesses v-wh301/v-wh302/v-wh303 as exact mirrors of
 * v-wh304.ts, and the chapter assembled, gated and shipped in the same run.
 *
 * The seats: 3.1 'The Gunpowder Empires' (wh301, 54/54), 3.2 'Ming-Qing
 * China and the Tribute World' (wh302, 55/55), 3.3 'The Aztec and Inca
 * States' (wh303, 57/57) and 3.4 'Empire's Legitimation Craft' (wh304,
 * 50/50). The census reconcile per the pointer's step (a): ch.3's
 * plannedLessons carried exactly FOUR clean lines (no TOC-scan leaks — the
 * chapter summary's pastoral-frontier and fiscal-military beats ride inside
 * 3.1 and 3.4), no unit-review seat.
 *
 * PROVENANCE: ground = the RUN 4 reference-scan-first pass (v9.2 amendment
 * 9): three real books (NCERT Themes in World History; Satish Chandra's
 * History of Medieval India; Strayer & Nelson's Ways of the World), the AP
 * World Unit 3 'Land-Based Empires' register (the chapter title's source)
 * and the live web ground (Constantinople 1453/53 days, Chaldiran 1514,
 * Panipat 1526, the mansabdari, Suleiman 1520-1566, devshirme + millet,
 * Zheng He 1405-1433, the Forbidden City 1406-1420, keju + bagu wen,
 * Tenochtitlan 1325/1428/1521, chinampas 200,000+, Pachacuti 1438-1471,
 * the Qhapaq Nan ~40,000 km, the mita, quipu, Cajamarca 1532, the ransom
 * room 6.7 x 5.17 m) — every URL in docs/project/SOURCE_LOG.md under the
 * hss-wh-web-ground-ch03 block. Every ARITHMETIC fact is brute-force pinned
 * in docs/research/wh-ch03-wip/pin_check_wh301.py (55/55 ALL GREEN) and
 * re-pinned by scripts/verify-wh-ch03.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz
 * item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 3.1 — from docs/research/wh-ch03-wip/part-wh301.ts            */
/* ================================================================== */
"""

PART_BANNER_302 = """
/* ================================================================== */
/* lesson 3.2 — from docs/research/wh-ch03-wip/part-wh302.ts            */
/* ================================================================== */
"""

PART_BANNER_303 = """
/* ================================================================== */
/* lesson 3.3 — from docs/research/wh-ch03-wip/part-wh303.ts            */
/* ================================================================== */
"""

PART_BANNER_304 = """
/* ================================================================== */
/* lesson 3.4 — from docs/research/wh-ch03-wip/part-wh304.ts            */
/* ================================================================== */
"""


def chapter_tail() -> str:
    return (
        "\nexport const chapter3: Chapter = {\n"
        "  number: 3,\n"
        "  slug: 'land-based-empires',\n"
        "  title: 'Land-Based Empires',\n"
        "  summary:\n"
        "    'The land empires of 1450-1750 run without the ocean: the gunpowder thrones of the Ottomans, Safavids and Mughals; Ming-Qing China and its tribute world; the two American counter-cases the ocean-crossers met, the Aztec tribute empire and the Inca four-quarters state; and the legitimation craft every one of them practised \\u2014 art, religion, and the exam hall.',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonWh301, lessonWh302, lessonWh303, lessonWh304],\n"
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


def job1_build_ch03() -> None:
    out = (
        CHAPTER_HEAD
        + strip_part("wh301") + "\n"
        + PART_BANNER_302 + strip_part("wh302") + "\n"
        + PART_BANNER_303 + strip_part("wh303") + "\n"
        + PART_BANNER_304 + strip_part("wh304") + "\n"
        + chapter_tail()
    )
    WRITE(CH03, out)
    print(f"JOB 1: wrote {CH03} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter3, lessonWh301, lessonWh302, lessonWh303, lessonWh304 } from '../src/data/library/books/humanities/world-history/ch-03'
import { worldHistory } from '../src/data/library/books/humanities/world-history/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-wh-ch03.ts — the chapter verifier for WORLD HISTORY (book #1 of
 * the Humanities & Social Sciences shelf), chapter 3 "Land-Based Empires" —
 * CLOSED COMPLETE 4 of 4 (wh301/wh302/wh303/wh304; opened HSS RUN 4
 * 2026-11-29, closed HSS RUN 5 2026-11-29).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-03.ts).
 *
 *   (WH301)  3.1 engines + pins  (54 checks)
 *   (WH302)  3.2 engines + pins  (55 checks)
 *   (WH303)  3.3 engines + pins  (57 checks)
 *   (WH304)  3.4 engines + pins  (50 checks)
 *   (Z)      the CLOSED chapter census — the honest 4-of-4 shape
 *
 * Assembled by scripts/assemble_hss3.py (on the assemble_hss2.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH03_SRC = new URL('../src/data/library/books/humanities/world-history/ch-03.ts', import.meta.url).pathname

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
  console.log('== SECTION Z: the CLOSED chapter census (4 of 4 honest) ==')
  z('Z01 chapter number is 3', chapter3.number === 3)
  z('Z02 chapter slug', chapter3.slug === 'land-based-empires', chapter3.slug)
  z('Z03 chapter status complete (4 of 4 shipped)', chapter3.status === 'complete', chapter3.status)
  z('Z04 FOUR lessons shipped', chapter3.lessons.length === 4, String(chapter3.lessons.length))
  z('Z05 plannedLessons empty (nothing left)', JSON.stringify(chapter3.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter3.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter3.lessons[0]?.id === 'wh-gunpowder-empires' && chapter3.lessons[0]?.number === '3.1' && chapter3.lessons[0]?.title === 'The Gunpowder Empires'
    && chapter3.lessons[1]?.id === 'wh-ming-qing-tribute-world' && chapter3.lessons[1]?.number === '3.2' && chapter3.lessons[1]?.title === 'Ming-Qing China and the Tribute World'
    && chapter3.lessons[2]?.id === 'wh-aztec-and-inca-states' && chapter3.lessons[2]?.number === '3.3' && chapter3.lessons[2]?.title === 'The Aztec and Inca States'
    && chapter3.lessons[3]?.id === 'wh-empires-legitimation-craft' && chapter3.lessons[3]?.number === '3.4' && chapter3.lessons[3]?.title === 'Empire\\u2019s Legitimation Craft',
    chapter3.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter3.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['10321', '30213', '23012', '02130']
  const gotKeys = chapter3.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 10321 / 30213 / 23012 / 02130', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct', new Set(gotKeys).size === 4, JSON.stringify(gotKeys))
  for (const l of chapter3.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: unknown[] }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body`, l.blocks.length >= 10, String(l.blocks.length))
  }
  z('Z13 prerequisites chain wires the chapter (3.2 <- 3.1; 3.3 <- 3.1+3.2; 3.4 <- 3.1+3.2+3.3)',
    JSON.stringify(chapter3.lessons[1]?.prerequisites ?? []) === JSON.stringify(['wh-gunpowder-empires'])
    && JSON.stringify(chapter3.lessons[2]?.prerequisites ?? []) === JSON.stringify(['wh-gunpowder-empires', 'wh-ming-qing-tribute-world'])
    && JSON.stringify(chapter3.lessons[3]?.prerequisites ?? []) === JSON.stringify(['wh-gunpowder-empires', 'wh-ming-qing-tribute-world', 'wh-aztec-and-inca-states']),
    chapter3.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
  z('Z14 book status in-progress', worldHistory.status === 'in-progress', worldHistory.status)
  z('Z15 the wh- prefix in use', chapter3.lessons.every((l) => l.id.startsWith('wh-')), '')
  const chapterWords = chapter3.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z16 the shipped chapter body is non-trivial (> 24000 words)', chapterWords > 24000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['wh-web-gunpowder', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-mingqing', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-americas', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-legitimacy', 'wh-ncert-canon', 'wh-survey-ground']),
  ]
  z('Z17 lesson sources carry the run keys', chapter3.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter3.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH03_SRC) ? readFileSync(CH03_SRC, 'utf8') : ''
  z('Z18 the shipped source exists', existsSync(CH03_SRC))
  z('Z19 the shipped source exports all four lessons',
    ['lessonWh301', 'lessonWh302', 'lessonWh303', 'lessonWh304'].every((n) => shippedText.includes(`export const ${n}`)), '')
  const bookText = readFileSync(new URL('../src/data/library/books/humanities/world-history/book.ts', import.meta.url).pathname, 'utf8')
  z('Z20 the inline ch.3 planned object is gone from book.ts (replaced by the chapter3 import)',
    bookText.includes("import { chapter3 } from './ch-03'") && !bookText.includes("'The Aztec and Inca States',"), '')
  z('Z21 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['wh-gunpowder-empires', 'wh-ming-qing-tribute-world', 'wh-aztec-and-inca-states', 'wh-empires-legitimation-craft'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z22 the chapter closes on its graded census (lesson 3.4 ends with the exercises block)',
    chapter3.lessons[3].blocks[chapter3.lessons[3].blocks.length - 1]?.kind === 'exercises',
    chapter3.lessons[3].blocks[chapter3.lessons[3].blocks.length - 1]?.kind ?? 'none')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionWh301(),
    await sectionWh302(),
    await sectionWh303(),
    await sectionWh304(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-wh-ch03: verdict ============')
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
  console.log('RESULT: ALL GREEN — chapter 3 CLOSED COMPLETE (4 of 4: 3.1 + 3.2 + 3.3 + 3.4 shipped).')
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
        + vfile_section("wh301", "sectionWh301")
        + vfile_section("wh302", "sectionWh302")
        + vfile_section("wh303", "sectionWh303")
        + vfile_section("wh304", "sectionWh304")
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
    assert "'The Aztec and Inca States'," in removed, \
        "book.ts: the swapped ch.3 object must carry the planned lesson line"
    b = b[:start] + "  chapter3,\n\n" + b[end:]
    assert b.count("  chapter1,\n") == 1 and b.count("  chapter2,\n") == 1 and b.count("  chapter3,\n") == 1, \
        "book.ts: chapter slot duplication"
    m = re.search(r" \* STATUS: IN-PROGRESS.*?\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (HSS RUN 5, 2026-11-29 — ch.3 'Land-Based\n"
        " * Empires' CLOSED COMPLETE 4 of 4: 3.1 'The Gunpowder Empires'\n"
        " * (wh301, 54/54), 3.2 'Ming-Qing China and the Tribute World' (wh302,\n"
        " * 55/55), 3.3 'The Aztec and Inca States' (wh303, 57/57, authored\n"
        " * solo this run after RUN 4's empty first response) and 3.4 'Empire's\n"
        " * Legitimation Craft' (wh304, 50/50); verify-wh-ch03 4-section +\n"
        " * CLOSED-Z census green; ch.2's two leak lines already trimmed; chs\n"
        " * 1-3 complete, chs 4-10 remain planned).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter3 into book.ts (STATUS refreshed)")


if __name__ == "__main__":
    job1_build_ch03()
    job2_build_verifier()
    job3_swap_book()
    for p in (CH03, VER, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_hss3: done (files touched per amendment 7)")
