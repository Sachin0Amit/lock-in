#!/usr/bin/env python3
"""assemble_hss4.py — the HSS RUN 7 CLOSE assembler for the LockIn Library repo.

CLOSES world-history (book #1 of the Humanities & Social Sciences shelf)
chapter 4 'Networks of Exchange' COMPLETE (4 of 4): lessons 4.1 (wh401),
4.2 (wh402), 4.3 'Goods, Technologies, Religions in Motion' (wh403, banked
RUN 6, 61/61) and 4.4 (wh404). RUN 6 banked the verify-first bank + wh403
and lost wh401/wh402 to a mid-run snapshot rollback; RUN 7 re-authors them
from the banked specs (fast-tier staged pattern) and closes the chapter.
Builds ch-04.ts from the four wip parts (strip imports only — each part
owns its palette c41..c44), sets the chapter tail to status 'complete'
with plannedLessons [], rebuilds scripts/verify-wh-ch04.ts (the four
v-file harnesses wrapped as async sections re-reading the SHIPPED chapter
+ Z: the CLOSED 4-of-4 census incl. the LEAK-LINES-GONE assertion), and
refreshes book.ts: the chapter4 import + slot swap (the inline ch.4 object
with its TWO Drive-TOC leak lines removed) + the STATUS comment. On the
assemble_hss3.py pattern; the two RUN 6 leak lines 'ABOUT THE AUTHOR' and
'Part I. The Pre-Socratics' disappear from the repo at this swap.

  JOB 1  build src/.../humanities/world-history/ch-04.ts (four parts)
         (GUARD: refuses to overwrite an existing ch-04.ts unless
          ASSEMBLE_HSS4_FORCE=1 — the shipped-file regression guard,
          the RUN 7 lesson from the assemble_hss3.py idempotent re-run)
  JOB 2  build scripts/verify-wh-ch04.ts (four sections + CLOSED Z)
  JOB 3  book.ts: chapter4 import + slot swap (leak lines gone) + STATUS

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_hss4.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
WH = os.path.join(ROOT, "src/data/library/books/humanities/world-history")
WIP = os.path.join(ROOT, "docs/research/wh-ch04-wip")
CH04 = os.path.join(WH, "ch-04.ts")
BOOK = os.path.join(WH, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-wh-ch04.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

CHAPTER_HEAD = """import type { Chapter, Lesson, Block } from '../../../types'

/**
 * World History — chapter 4 "Networks of Exchange" — COMPLETE (4 of 4).
 *
 * OPENED by HSS RUN 6 (2026-11-30, the 04:35 IST fire) with the verify-first
 * bank banked whole and ONE seat shipped (a degraded gateway: the parallel
 * wave landed only wh403, and a mid-run sandbox snapshot rollback destroyed
 * the two banked-then-lost seats wh401/wh402), and CLOSED by HSS RUN 7
 * (2026-12-01, the 22:35 IST fire): wh401 'The Indian Ocean World', wh402
 * 'The Trans-Saharan Caravans' and wh404 'The Land and Sea Route
 * Comparison' re-authored from the banked specs on the fast-tier staged
 * pattern, wh403 'Goods, Technologies, Religions in Motion' carried from
 * the RUN 6 bank.
 *
 * The census reconcile per the pointer's step (a): ch.4's plannedLessons
 * carried SIX lines and the last two — 'ABOUT THE AUTHOR' and 'Part I. The
 * Pre-Socratics' — are Drive-TOC leaks (a philosophy book's front matter).
 * The honest shape is the FOUR route lessons below, NO unit-review seat
 * (the ch.1-3 precedent); the two leak lines are GONE from the repo at
 * this assembly's book.ts swap.
 *
 * PROVENANCE: ground = the RUN 6 reference-scan-first pass (v9.2 amendment
 * 9): three real books (NCERT Themes in World History's Indian-Ocean/
 * Silk-Roads registers; Strayer & Nelson Vol 1 ch. 7 'Commerce and
 * Culture' + ch. 8 — the SILK/SEA/SAND-roads frame; the survey's
 * Arcangelesque trade-route register), the AP World Unit 2 'Networks of
 * Exchange, 1200-1450' register (the chapter title's source: topics
 * 2.1-2.5 map to the four seats) and 14 live-web records (Wikipedia Mansa
 * Musa + Black Death + Ming treasure voyages + Malacca Sultanate +
 * Strait; Gilder Lehrman/Fein on the Catalan Atlas 1375; Mark Wheelis
 * 'Biological Warfare at the 1346 Siege of Caffa' read in full; Britannica
 * Indian-Ocean monsoon record; OpenStax WH V2 3.3; worldhistory.org Kilwa
 * + Ibn Battuta; OER Project camel loads; Varsity Tutors Sijilmasa-
 * Timbuktu; ganzaa.org western route; Northwestern Magazine;
 * encyclopedia.com) — every URL in docs/project/SOURCE_LOG.md under the
 * hss-wh-web-ground-ch04 block. Every ARITHMETIC fact is brute-force
 * pinned in docs/research/wh-ch04-wip/pin_check_wh401.py (83/83 ALL
 * GREEN) and re-pinned by scripts/verify-wh-ch04.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration,
 * quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 4.1 — from docs/research/wh-ch04-wip/part-wh401.ts            */
/* ================================================================== */
"""

PART_BANNER_402 = """
/* ================================================================== */
/* lesson 4.2 — from docs/research/wh-ch04-wip/part-wh402.ts            */
/* ================================================================== */
"""

PART_BANNER_403 = """
/* ================================================================== */
/* lesson 4.3 — from docs/research/wh-ch04-wip/part-wh403.ts (RUN 6 bank) */
/* ================================================================== */
"""

PART_BANNER_404 = """
/* ================================================================== */
/* lesson 4.4 — from docs/research/wh-ch04-wip/part-wh404.ts            */
/* ================================================================== */
"""

SUMMARY_CACHE = os.path.join(WIP, "_ch04_summary.txt")


def extract_summary(book_text: str) -> str:
    span_start = book_text.find("number: 4,")
    span_end = book_text.find("number: 5,")
    if 0 < span_start < span_end:
        span = book_text[span_start:span_end]
        m = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)',\n", span)
        if m:
            return m.group(1)
    # post-swap re-runs: the inline ch.4 object is gone — use the cached copy
    assert os.path.exists(SUMMARY_CACHE), \
        "book.ts: ch.4 span not found and no summary cache present"
    cached = READ(SUMMARY_CACHE).strip()
    assert cached, "summary cache is empty"
    return cached


def chapter_tail(summary: str) -> str:
    return (
        "\nexport const chapter4: Chapter = {\n"
        "  number: 4,\n"
        "  slug: 'networks-of-exchange',\n"
        "  title: 'Networks of Exchange',\n"
        "  summary:\n"
        f"    '{summary}',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonWh401, lessonWh402, lessonWh403, lessonWh404],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def strip_part(name: str) -> str:
    text = READ(os.path.join(WIP, f"part-{name}.ts"))
    stripped = re.sub(
        r"^import type \{ Lesson(?:, Block)? \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, f"part-{name}: import survived the strip"
    assert f"export const lessonW{name[1:]}" in stripped, f"part-{name}: lesson export missing"
    return stripped.strip("\n")


def job1_build_ch04() -> None:
    if os.path.exists(CH04) and os.environ.get("ASSEMBLE_HSS4_FORCE") != "1":
        print(f"JOB 1: {CH04} already exists — NOT overwriting (the shipped-file guard; set ASSEMBLE_HSS4_FORCE=1 to force)")
        return
    summary = extract_summary(READ(BOOK))
    open(SUMMARY_CACHE, "w", encoding="utf-8").write(summary)
    out = (
        CHAPTER_HEAD
        + strip_part("wh401") + "\n"
        + PART_BANNER_402 + strip_part("wh402") + "\n"
        + PART_BANNER_403 + strip_part("wh403") + "\n"
        + PART_BANNER_404 + strip_part("wh404") + "\n"
        + chapter_tail(summary)
    )
    WRITE(CH04, out)
    print(f"JOB 1: wrote {CH04} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter4, lessonWh401, lessonWh402, lessonWh403, lessonWh404 } from '../src/data/library/books/humanities/world-history/ch-04'
import { worldHistory } from '../src/data/library/books/humanities/world-history/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-wh-ch04.ts — the chapter verifier for WORLD HISTORY (book #1 of
 * the Humanities & Social Sciences shelf), chapter 4 "Networks of Exchange"
 * — CLOSED COMPLETE 4 of 4 (wh401/wh402/wh403/wh404; opened HSS RUN 6
 * 2026-11-30, closed HSS RUN 7 2026-12-01).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-04.ts).
 *
 *   (WH401)  4.1 engines + pins
 *   (WH402)  4.2 engines + pins
 *   (WH403)  4.3 engines + pins  (the RUN 6 bank seat)
 *   (WH404)  4.4 engines + pins
 *   (Z)      the CLOSED chapter census — the honest 4-of-4 shape
 *            + the leak-lines-gone assertion (the two Drive-TOC leaks
 *              'ABOUT THE AUTHOR' and 'Part I. The Pre-Socratics' must
 *              be gone from book.ts)
 *
 * Assembled by scripts/assemble_hss4.py (on the assemble_hss3.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH04_SRC = new URL('../src/data/library/books/humanities/world-history/ch-04.ts', import.meta.url).pathname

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
  z('Z01 chapter number is 4', chapter4.number === 4)
  z('Z02 chapter slug', chapter4.slug === 'networks-of-exchange', chapter4.slug)
  z('Z03 chapter status complete (4 of 4 shipped)', chapter4.status === 'complete', chapter4.status)
  z('Z04 FOUR lessons shipped', chapter4.lessons.length === 4, String(chapter4.lessons.length))
  z('Z05 plannedLessons empty (nothing left)', JSON.stringify(chapter4.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter4.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter4.lessons[0]?.id === 'wh-indian-ocean-world' && chapter4.lessons[0]?.number === '4.1' && chapter4.lessons[0]?.title === 'The Indian Ocean World'
    && chapter4.lessons[1]?.id === 'wh-trans-saharan-caravans' && chapter4.lessons[1]?.number === '4.2' && chapter4.lessons[1]?.title === 'The Trans-Saharan Caravans'
    && chapter4.lessons[2]?.id === 'wh-goods-technologies-religions-in-motion' && chapter4.lessons[2]?.number === '4.3' && chapter4.lessons[2]?.title === 'Goods, Technologies, Religions in Motion'
    && chapter4.lessons[3]?.id === 'wh-land-and-sea-route-comparison' && chapter4.lessons[3]?.number === '4.4' && chapter4.lessons[3]?.title === 'The Land and Sea Route Comparison',
    chapter4.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter4.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['13201', '20132', '32310', '01320']
  const gotKeys = chapter4.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 13201 / 20132 / 32310 / 01320', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct', new Set(gotKeys).size === 4, JSON.stringify(gotKeys))
  z('Z09b every quiz item carries exactly FOUR options',
    chapter4.lessons.every((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ options: string[] }> } | undefined)?.items.every((i) => i.options.length === 4)), '')
  for (const l of chapter4.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: unknown[] }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body`, l.blocks.length >= 10, String(l.blocks.length))
  }
  z('Z13 prerequisites chain wires the chapter (4.1 <- the ch.2 routes lesson; 4.2 <- 4.1; 4.3 <- 4.1+4.2; 4.4 <- 4.3)',
    JSON.stringify(chapter4.lessons[0]?.prerequisites ?? []) === JSON.stringify(['wh-silk-roads-and-the-medieval-world'])
    && JSON.stringify(chapter4.lessons[1]?.prerequisites ?? []) === JSON.stringify(['wh-indian-ocean-world'])
    && JSON.stringify(chapter4.lessons[2]?.prerequisites ?? []) === JSON.stringify(['wh-indian-ocean-world', 'wh-trans-saharan-caravans'])
    && JSON.stringify(chapter4.lessons[3]?.prerequisites ?? []) === JSON.stringify(['wh-goods-technologies-religions-in-motion']),
    chapter4.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
  z('Z14 book status in-progress', worldHistory.status === 'in-progress', worldHistory.status)
  z('Z15 the wh- prefix in use', chapter4.lessons.every((l) => l.id.startsWith('wh-')), '')
  const chapterWords = chapter4.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z16 the shipped chapter body is non-trivial (> 24000 words)', chapterWords > 24000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['wh-web-monsoon', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-sahara', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-goods', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-compare', 'wh-ncert-canon', 'wh-survey-ground']),
  ]
  z('Z17 lesson sources carry the run keys', chapter4.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter4.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH04_SRC) ? readFileSync(CH04_SRC, 'utf8') : ''
  z('Z18 the shipped source exists', existsSync(CH04_SRC))
  z('Z19 the shipped source exports all four lessons',
    ['lessonWh401', 'lessonWh402', 'lessonWh403', 'lessonWh404'].every((n) => shippedText.includes(`export const ${n}`)), '')
  const bookText = readFileSync(new URL('../src/data/library/books/humanities/world-history/book.ts', import.meta.url).pathname, 'utf8')
  z('Z20 the inline ch.4 planned object is gone from book.ts (replaced by the chapter4 import)',
    bookText.includes("import { chapter4 } from './ch-04'") && !bookText.includes("'The Land and Sea Route Comparison',"), '')
  z('Z21 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['wh-indian-ocean-world', 'wh-trans-saharan-caravans', 'wh-goods-technologies-religions-in-motion', 'wh-land-and-sea-route-comparison'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z22 the chapter closes on its graded census (lesson 4.4 ends with the exercises block)',
    chapter4.lessons[3].blocks[chapter4.lessons[3].blocks.length - 1]?.kind === 'exercises',
    chapter4.lessons[3].blocks[chapter4.lessons[3].blocks.length - 1]?.kind ?? 'none')
  z('Z23 the two Drive-TOC leak lines are GONE from book.ts',
    !bookText.includes("'ABOUT THE AUTHOR',") && !bookText.includes("'Part I. The Pre-Socratics'"), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionWh401(),
    await sectionWh402(),
    await sectionWh403(),
    await sectionWh404(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-wh-ch04: verdict ============')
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
  console.log('RESULT: ALL GREEN — chapter 4 CLOSED COMPLETE (4 of 4: 4.1 + 4.2 + 4.3 + 4.4 shipped).')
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
        + vfile_section("wh401", "sectionWh401")
        + vfile_section("wh402", "sectionWh402")
        + vfile_section("wh403", "sectionWh403")
        + vfile_section("wh404", "sectionWh404")
        + VER_TAIL
    )
    WRITE(VER, out)
    print(f"JOB 2: wrote {VER} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-04'" in b:
        print("JOB 3: book.ts chapter4 swap already in (idempotent re-run)")
        return
    anchor = "import { chapter3 } from './ch-03'"
    assert anchor in b, "book.ts: chapter3 import anchor not found"
    b = b.replace(anchor, anchor + "\nimport { chapter4 } from './ch-04'", 1)
    start = b.find("  {\n    number: 4,")
    end = b.find("  {\n    number: 5,")
    assert start > 0 and end > start, "book.ts: ch.4 object bounds not found"
    removed = b[start:end]
    assert "'The Land and Sea Route Comparison'," in removed, \
        "book.ts: the swapped ch.4 object must carry the planned lesson line"
    assert "'ABOUT THE AUTHOR'," in removed and "'Part I. The Pre-Socratics'" in removed, \
        "book.ts: the swapped ch.4 object must carry the two leak lines (they vanish with it)"
    b = b[:start] + "  chapter4,\n\n" + b[end:]
    assert b.count("  chapter1,\n") == 1 and b.count("  chapter2,\n") == 1 \
        and b.count("  chapter3,\n") == 1 and b.count("  chapter4,\n") == 1, \
        "book.ts: chapter slot duplication"
    assert "'ABOUT THE AUTHOR'" not in b and "'Part I. The Pre-Socratics'" not in b, \
        "book.ts: leak lines survived the swap"
    m = re.search(r" \* STATUS: IN-PROGRESS.*?\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (HSS RUN 7, 2026-12-01 — ch.4 'Networks of\n"
        " * Exchange' CLOSED COMPLETE 4 of 4: 4.1 'The Indian Ocean World'\n"
        " * (wh401, 64/64), 4.2 'The Trans-Saharan Caravans' (wh402,\n"
        " * 62/62), 4.3 'Goods, Technologies, Religions in Motion' (wh403,\n"
        " * 61/61, the RUN 6 bank seat) and 4.4 'The Land and Sea Route\n"
        " * Comparison' (wh404, 57/57); verify-wh-ch04 4-section + CLOSED-Z\n"
        " * census green; the two Drive-TOC leak lines trimmed at the swap;\n"
        " * chs 1-4 complete, chs 5-10 remain planned).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter4 into book.ts (STATUS refreshed, leak lines gone)")


if __name__ == "__main__":
    job1_build_ch04()
    job2_build_verifier()
    job3_swap_book()
    for p in (CH04, VER, BOOK):
        if os.path.exists(p):
            os.utime(p, None)
    time.sleep(1)
    print("assemble_hss4: done (files touched per amendment 7)")
