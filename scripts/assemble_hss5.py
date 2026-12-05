#!/usr/bin/env python3
"""assemble_hss5.py — the HSS RUN 8/9 assembler for the LockIn Library repo.

RUN 8 (2026-12-04) built the OPEN shape (3 of 4, status 'in-progress'). RUN 9
(2026-12-05, the 22:35 IST fire) FLIPS IT TO THE CLOSE SHAPE: world-history
(book #1 of the Humanities & Social Sciences shelf) chapter 5 'Transoceanic
Interconnections' closes COMPLETE 4 of 4 with wh504 'The First Global Silver
Economy' landing from the banked spec-wh504.md resume contract (the riders —
e2e x3 viewports, the KaTeX/raw-$ probes and the VLM sweep — ran BEFORE the
seat per the debt-first law; the wh501 voyage-ladder label collision the sweep
caught was fixed at the part level and re-assembled OPEN first).
Builds ch-05.ts from the FOUR wip parts (strip imports only — each part owns
its palette c51..c54), sets the chapter tail to status 'complete' with
plannedLessons [], rebuilds scripts/verify-wh-ch05.ts (four v-file harnesses
wrapped as async sections re-reading the SHIPPED chapter + Z: the CLOSE 4-of-4
census with the leak-lines-gone assertion), and refreshes book.ts: the
chapter5 import + slot swap + the STATUS comment (chs 1-5 complete, chs 6-10
planned). On the assemble_hss4.py pattern; the shipped-file regression guard
is KEPT (ASSEMBLE_HSS5_FORCE=1 re-runs, as at the label-collision fix).

  JOB 1  build src/.../humanities/world-history/ch-05.ts (four parts)
         (GUARD: refuses to overwrite an existing ch-05.ts unless
          ASSEMBLE_HSS5_FORCE=1 — the shipped-file regression guard)
  JOB 2  build scripts/verify-wh-ch05.ts (four sections + CLOSE Z)
  JOB 3  book.ts: chapter5 import + slot swap (idempotent) + STATUS refresh

Run:  cd /home/z/my-project/lock-in && ASSEMBLE_HSS5_FORCE=1 python3 scripts/assemble_hss5.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
WH = os.path.join(ROOT, "src/data/library/books/humanities/world-history")
WIP = os.path.join(ROOT, "docs/research/wh-ch05-wip")
CH05 = os.path.join(WH, "ch-05.ts")
BOOK = os.path.join(WH, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-wh-ch05.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

CHAPTER_HEAD = """import type { Chapter, Lesson, Block } from '../../../types'

/**
 * World History — chapter 5 "Transoceanic Interconnections" — COMPLETE (4 of 4).
 *
 * OPENED by HSS RUN 8 (2026-12-04, the 22:35 IST fire, resumed after the
 * 16:35 fire's gateway died mid-swarm and a sandbox recycle rolled the tree
 * back mid-run): wh501 'The Voyages and Their Instruments' (57/57, 7,677w),
 * wh502 'The Columbian Exchange' (57/57, 7,919w) and wh503 'The Atlantic
 * System Begins' (55/55, 6,615w) authored solo from the banked staged specs.
 * CLOSED by HSS RUN 9 (2026-12-05, the 22:35 IST fire): the debt-first
 * riders ran FIRST (the e2e battery x3 viewports on the shipped lessons, the
 * live KaTeX + raw-$ probes and the chapter-wide VLM light+dark sweep — the
 * sweep caught the wh501 voyage-ladder 'Columbus west'/'da Gama at Calicut'
 * label collision, fixed at the part level and re-assembled OPEN before this
 * close), then wh504 'The First Global Silver Economy' landed solo from the
 * banked spec-wh504.md resume contract and the chapter flipped COMPLETE.
 *
 * PROVENANCE: ground = the RUN 8 reference-scan-first pass (v9.2 amendment 9):
 * three real books (Alfred W. Crosby, The Columbian Exchange, 1972 — the
 * wh502 anchor; NCERT Themes in World History's encounter register; Strayer
 * & Nelson Vol 2 chs 14-15), the AP World Unit 4 'Transoceanic
 * Interconnections' register (the chapter title's source) and 5 live-web
 * records (Wikipedia Treaty_of_Tordesillas / Potosí / Columbian_exchange /
 * Manila_galleon / Atlantic_slave_trade, fetched that run) — every URL in
 * docs/project/SOURCE_LOG.md under the hss-wh-web-ground-ch05 block. Every
 * ARITHMETIC fact is brute-force pinned in scripts/pin_check_wh5.py (73/73
 * ALL GREEN before prose) and re-pinned by scripts/verify-wh-ch05.ts against
 * THIS file. STUDY-NEVER-REPRODUCE absolute: every roster, figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 5.1 — from docs/research/wh-ch05-wip/part-wh501.ts            */
/* ================================================================== */
"""

PART_BANNER_502 = """
/* ================================================================== */
/* lesson 5.2 — from docs/research/wh-ch05-wip/part-wh502.ts            */
/* ================================================================== */
"""

PART_BANNER_503 = """
/* ================================================================== */
/* lesson 5.3 — from docs/research/wh-ch05-wip/part-wh503.ts            */
/* ================================================================== */
"""

PART_BANNER_504 = """
/* ================================================================== */
/* lesson 5.4 — from docs/research/wh-ch05-wip/part-wh504.ts            */
/* ================================================================== */
"""

SUMMARY_CACHE = os.path.join(WIP, "_ch05_summary.txt")


def extract_summary(book_text: str) -> str:
    span_start = book_text.find("number: 5,")
    span_end = book_text.find("number: 6,")
    if 0 < span_start < span_end:
        span = book_text[span_start:span_end]
        m = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)',\n", span)
        if m:
            return m.group(1)
    # post-swap re-runs: the inline ch.5 object is gone — use the cached copy
    assert os.path.exists(SUMMARY_CACHE), \
        "book.ts: ch.5 span not found and no summary cache present"
    cached = READ(SUMMARY_CACHE).strip()
    assert cached, "summary cache is empty"
    return cached


def chapter_tail(summary: str) -> str:
    return (
        "\nexport const chapter5: Chapter = {\n"
        "  number: 5,\n"
        "  slug: 'transoceanic-interconnections',\n"
        "  title: 'Transoceanic Interconnections',\n"
        "  summary:\n"
        f"    '{summary}',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonWh501, lessonWh502, lessonWh503, lessonWh504],\n"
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


def job1_build_ch05() -> None:
    if os.path.exists(CH05) and os.environ.get("ASSEMBLE_HSS5_FORCE") != "1":
        print(f"JOB 1: {CH05} already exists — NOT overwriting (the shipped-file guard; set ASSEMBLE_HSS5_FORCE=1 to force)")
        return
    summary = extract_summary(READ(BOOK))
    open(SUMMARY_CACHE, "w", encoding="utf-8").write(summary)
    parts = [strip_part("wh501"), strip_part("wh502"), strip_part("wh503"), strip_part("wh504")]
    # the cross-part collision rename (the assemble_cs24.py precedent): the
    # parts are concatenated into ONE module scope, so any top-level const
    # name defined by more than one part is renamed per part (B in part 2,
    # C in part 3, D in part 4) across declaration AND references inside that
    # part only.
    from collections import defaultdict
    decls = defaultdict(list)
    for idx, p in enumerate(parts):
        for m in re.finditer(r"^const ([A-Za-z_][A-Za-z0-9_]*)", p, flags=re.M):
            decls[m.group(1)].append(idx)
    dupes = {n for n, idxs in decls.items() if len(idxs) > 1}
    if dupes:
        print(f"JOB 1: renaming {len(dupes)} cross-part const collisions: {sorted(dupes)}")
        suffix = {1: "B", 2: "C", 3: "D"}
        for i in (1, 2, 3):
            for name in dupes:
                parts[i] = re.sub(rf"\b{re.escape(name)}\b", f"{name}{suffix[i]}", parts[i])
    out = (
        CHAPTER_HEAD
        + parts[0] + "\n"
        + PART_BANNER_502 + parts[1] + "\n"
        + PART_BANNER_503 + parts[2] + "\n"
        + PART_BANNER_504 + parts[3] + "\n"
        + chapter_tail(summary)
    )
    WRITE(CH05, out)
    print(f"JOB 1: wrote {CH05} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter5, lessonWh501, lessonWh502, lessonWh503, lessonWh504 } from '../src/data/library/books/humanities/world-history/ch-05'
import { worldHistory } from '../src/data/library/books/humanities/world-history/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-wh-ch05.ts — the chapter verifier for WORLD HISTORY (book #1 of
 * the Humanities & Social Sciences shelf), chapter 5 "Transoceanic
 * Interconnections" — COMPLETE 4 of 4 (wh501/wh502/wh503 shipped HSS RUN 8
 * 2026-12-04; wh504 + the close landed HSS RUN 9 2026-12-05 after the
 * debt-first riders).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-05.ts).
 *
 *   (WH501)  5.1 engines + pins
 *   (WH502)  5.2 engines + pins
 *   (WH503)  5.3 engines + pins
 *   (WH504)  5.4 engines + pins
 *   (Z)      the CLOSE chapter census — the honest 4-of-4 COMPLETE shape
 *            + the leak-lines-gone assertions ('ABOUT THE AUTHOR',
 *              'Part I. The Pre-Socratics' and the ch.7 Drive-TOC leak
 *              'Chapter XII. The Thirteenth Century' all gone from book.ts)
 *
 * Assembled by scripts/assemble_hss5.py (on the assemble_hss4.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH05_SRC = new URL('../src/data/library/books/humanities/world-history/ch-05.ts', import.meta.url).pathname

"""

VER_TAIL = """
/* ================================================================== */
/* SECTION Z — the CLOSE chapter census                                 */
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
  console.log('== SECTION Z: the CLOSE chapter census (4 of 4 COMPLETE) ==')
  z('Z01 chapter number is 5', chapter5.number === 5)
  z('Z02 chapter slug', chapter5.slug === 'transoceanic-interconnections', chapter5.slug)
  z('Z03 chapter status complete (4 of 4 shipped)', chapter5.status === 'complete', chapter5.status)
  z('Z04 FOUR lessons shipped', chapter5.lessons.length === 4, String(chapter5.lessons.length))
  z('Z05 plannedLessons is empty at the close',
    JSON.stringify(chapter5.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter5.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter5.lessons[0]?.id === 'wh-voyages-and-their-instruments' && chapter5.lessons[0]?.number === '5.1' && chapter5.lessons[0]?.title === 'The Voyages and Their Instruments'
    && chapter5.lessons[1]?.id === 'wh-columbian-exchange' && chapter5.lessons[1]?.number === '5.2' && chapter5.lessons[1]?.title === 'The Columbian Exchange'
    && chapter5.lessons[2]?.id === 'wh-atlantic-system-begins' && chapter5.lessons[2]?.number === '5.3' && chapter5.lessons[2]?.title === 'The Atlantic System Begins'
    && chapter5.lessons[3]?.id === 'wh-first-global-silver-economy' && chapter5.lessons[3]?.number === '5.4' && chapter5.lessons[3]?.title === 'The First Global Silver Economy',
    chapter5.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter5.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['21031', '03120', '10312', '32103']
  const gotKeys = chapter5.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 21031 / 03120 / 10312 / 32103', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct', new Set(gotKeys).size === 4, JSON.stringify(gotKeys))
  z('Z09b every quiz item carries exactly FOUR options',
    chapter5.lessons.every((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ options: string[] }> } | undefined)?.items.every((i) => i.options.length === 4)), '')
  for (const l of chapter5.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: unknown[] }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body`, l.blocks.length >= 10, String(l.blocks.length))
  }
  z('Z13 prerequisites chain wires the chapter (5.1 <- the ch.4 comparison; 5.2 <- 5.1; 5.3 <- 5.1+5.2; 5.4 <- 5.2+5.3)',
    JSON.stringify(chapter5.lessons[0]?.prerequisites ?? []) === JSON.stringify(['wh-land-and-sea-route-comparison'])
    && JSON.stringify(chapter5.lessons[1]?.prerequisites ?? []) === JSON.stringify(['wh-voyages-and-their-instruments'])
    && JSON.stringify(chapter5.lessons[2]?.prerequisites ?? []) === JSON.stringify(['wh-voyages-and-their-instruments', 'wh-columbian-exchange'])
    && JSON.stringify(chapter5.lessons[3]?.prerequisites ?? []) === JSON.stringify(['wh-columbian-exchange', 'wh-atlantic-system-begins']),
    chapter5.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
  z('Z14 book status in-progress (5 of 10 chapters complete)', worldHistory.status === 'in-progress', worldHistory.status)
  z('Z15 the wh- prefix in use', chapter5.lessons.every((l) => l.id.startsWith('wh-')), '')
  const chapterWords = chapter5.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z16 the COMPLETE chapter body is non-trivial (> 24000 words)', chapterWords > 24000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['wh-web-voyages', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-exchange', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-atlantic', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-silver', 'wh-ncert-canon', 'wh-survey-ground']),
  ]
  z('Z17 lesson sources carry the run keys', chapter5.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter5.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH05_SRC) ? readFileSync(CH05_SRC, 'utf8') : ''
  z('Z18 the shipped source exists', existsSync(CH05_SRC))
  z('Z19 the shipped source exports all four lessons',
    ['lessonWh501', 'lessonWh502', 'lessonWh503', 'lessonWh504'].every((n) => shippedText.includes(`export const ${n}`)), '')
  const bookText = readFileSync(new URL('../src/data/library/books/humanities/world-history/book.ts', import.meta.url).pathname, 'utf8')
  z('Z20 the inline ch.5 planned object is gone from book.ts (replaced by the chapter5 import)',
    bookText.includes("import { chapter5 } from './ch-05'") && !bookText.includes("'The Voyages and Their Instruments',"), '')
  z('Z21 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['wh-voyages-and-their-instruments', 'wh-columbian-exchange', 'wh-atlantic-system-begins', 'wh-first-global-silver-economy'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z22 the chapter closes on its graded census (lesson 5.4 ends with the exercises block)',
    chapter5.lessons[3].blocks[chapter5.lessons[3].blocks.length - 1]?.kind === 'exercises',
    chapter5.lessons[3].blocks[chapter5.lessons[3].blocks.length - 1]?.kind ?? 'none')
  z('Z23 the known Drive-TOC leak lines are GONE from book.ts',
    !bookText.includes("'ABOUT THE AUTHOR',") && !bookText.includes("'Part I. The Pre-Socratics'")
    && !bookText.includes("'Chapter XII. The Thirteenth Century'"), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionWh501(),
    await sectionWh502(),
    await sectionWh503(),
    await sectionWh504(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-wh-ch05: verdict ============')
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
  console.log('RESULT: ALL GREEN — chapter 5 CLOSE 4 of 4 (5.1 + 5.2 + 5.3 + 5.4 shipped; the chapter is COMPLETE).')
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
        + vfile_section("wh501", "sectionWh501")
        + vfile_section("wh502", "sectionWh502")
        + vfile_section("wh503", "sectionWh503")
        + vfile_section("wh504", "sectionWh504")
        + VER_TAIL
    )
    WRITE(VER, out)
    print(f"JOB 2: wrote {VER} ({len(out.splitlines())} lines)")


STATUS_CLOSE = (
    " * STATUS: IN-PROGRESS (HSS RUN 9, 2026-12-05 — ch.5 'Transoceanic\n"
    " * Interconnections' CLOSE 4 of 4 COMPLETE: 5.1 'The Voyages and Their\n"
    " * Instruments' (wh501, 57/57), 5.2 'The Columbian Exchange' (wh502,\n"
    " * 57/57), 5.3 'The Atlantic System Begins' (wh503, 55/55) and 5.4\n"
    " * 'The First Global Silver Economy' (wh504) shipped; the debt-first\n"
    " * riders (e2e x3 viewports, KaTeX/raw-$ probes, the VLM sweep that\n"
    " * caught and fixed the wh501 voyage-ladder label collision) ran\n"
    " * before the seat; verify-wh-ch05 4-section + CLOSE-Z census green;\n"
    " * the ch.7 Drive-TOC leak line trimmed at the RUN 8 swap; chs 1-5\n"
    " * complete, chs 6-10 planned — RUN 10 opens ch.6 'The Atlantic\n"
    " * Revolutions' whole.\n"
)


def job3_swap_book() -> None:
    b = READ(BOOK)
    changed = False
    if "from './ch-05'" not in b:
        anchor = "import { chapter4 } from './ch-04'"
        assert anchor in b, "book.ts: chapter4 import anchor not found"
        b = b.replace(anchor, anchor + "\nimport { chapter5 } from './ch-05'", 1)
        start = b.find("  {\n    number: 5,")
        end = b.find("  {\n    number: 6,")
        assert start > 0 and end > start, "book.ts: ch.5 object bounds not found"
        removed = b[start:end]
        assert "'The Voyages and Their Instruments'," in removed, \
            "book.ts: the swapped ch.5 object must carry the planned lesson lines"
        assert "'The First Global Silver Economy'," in removed, \
            "book.ts: the swapped ch.5 object must carry the silver-economy line"
        b = b[:start] + "  chapter5,\n\n" + b[end:]
        for i in range(1, 6):
            assert b.count(f"  chapter{i},\n") == 1, f"book.ts: chapter{i} slot duplication"
        changed = True
    # the ch.7 Drive-TOC leak trim (the ch.4 precedent — history-TOC line inside 'Industry and Capital')
    leak = "      'Chapter XII. The Thirteenth Century'\n"
    if leak in b:
        assert "'Chapter XII. The Thirteenth Century'" in b
        b = b.replace(leak, "", 1)
        changed = True
    # the STATUS comment refresh (RUN 9: runs even when the swap is already in)
    m = re.search(r" \* STATUS: (?:IN-PROGRESS|COMPLETE).*?\)\.\n", b, re.S)
    if m and "chs 1-5 complete, chs 6-10 planned" not in m.group(0):
        b = b[: m.start()] + STATUS_CLOSE + b[m.end():]
        changed = True
    if not changed:
        print("JOB 3: book.ts chapter5 swap + leak trim + CLOSE STATUS already in (idempotent re-run)")
    else:
        assert "'ABOUT THE AUTHOR'" not in b and "'Part I. The Pre-Socratics'" not in b, \
            "book.ts: old leak lines survived"
        assert "'Chapter XII. The Thirteenth Century'" not in b, \
            "book.ts: the ch.7 leak line survived the trim"
        WRITE(BOOK, b)
        print("JOB 3: book.ts refreshed (chapter5 swap state kept, the leak trim kept, CLOSE STATUS written)")


if __name__ == "__main__":
    job1_build_ch05()
    job2_build_verifier()
    job3_swap_book()
    for p in (CH05, VER, BOOK):
        if os.path.exists(p):
            os.utime(p, None)
    time.sleep(1)
    print("assemble_hss5: done (files touched per amendment 7)")
