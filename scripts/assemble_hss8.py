#!/usr/bin/env python3
"""assemble_hss8.py — the HSS RUN 13 assembler for world-history chapter 8
'Nationalism and Imperialism' — the whole-chapter OPEN-AND-CLOSE shape (4 of 4).

Jobs:
  JOB 1  build src/.../humanities/world-history/ch-08.ts from the FOUR wip
         parts (strip imports; the DLD slate palette migration pass per the
         library-wide 2284c81f directive runs DEFENSIVE — the wh7 parts were
         authored DIRECTLY on the 11-color slate census so 0 remaps is the
         expected honest result; the cross-part const-collision rename pass
         rides defensive; the shipped-file regression guard ASSEMBLE_HSS8_FORCE=1)
  JOB 2  book.ts: chapter8 import + slot swap (idempotent) + STATUS refresh
         + the planned-lines-gone leak assertion

Run:  cd /home/z/my-project/lock-in && ASSEMBLE_HSS8_FORCE=1 python3 scripts/assemble_hss7.py
"""

import os
import re
import time
from collections import defaultdict

ROOT = "/home/z/my-project/lock-in"
WH = os.path.join(ROOT, "src/data/library/books/humanities/world-history")
WIP = os.path.join(ROOT, "docs/research/wh-ch08-wip")
CH08 = os.path.join(WH, "ch-08.ts")
BOOK = os.path.join(WH, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

# The library-wide palette migration (2284c81f): warm 14 -> DLD slate 11.
# Defensive for ch.7: the parts authored DIRECTLY on slate (the harnesses'
# P12 pins), so 0 remaps is the expected result.
PALETTE_MAP = {
    "#166534": "#1e293b",
    "#16a34a": "#2563eb",
    "#65a30d": "#64748b",
    "#0d9488": "#059669",
    "#0f766e": "#334155",
    "#ea580c": "#7c3aed",
    "#fef3c7": "#e2e8f0",
    "#ffedd5": "#e2e8f0",
    "#fcd34d": "#94a3b8",
    "#5eead4": "#94a3b8",
    "#fffdf5": "#ffffff",
    "#1c1917": "#1e293b",
}
DLD_TARGET = {"#ffffff", "#1e293b", "#334155", "#64748b", "#94a3b8",
              "#e2e8f0", "#2563eb", "#059669", "#7c3aed", "#d97706", "#dc2626"}


def migrate_palette(text: str, tag: str) -> str:
    out = text
    hits = []
    for src, dst in PALETTE_MAP.items():
        n = len(re.findall(re.escape(src), out, flags=re.I))
        if n:
            hits.append(f"{src}->{dst} x{n}")
            out = re.sub(re.escape(src), dst, out, flags=re.I)
    hexes = set(h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}", out))
    strays = hexes - DLD_TARGET
    assert not strays, f"{tag}: palette migration left strays {sorted(strays)}"
    print(f"  palette migration ({tag}): {len(hits)} roles remapped; census = {len(hexes)} DLD colors")
    return out


CHAPTER_HEAD = """import type { Chapter, Lesson, Block } from '../../../types'

/**
 * World History — chapter 8 "Nationalism and Imperialism" — COMPLETE (4 of 4).
 *
 * OPENED AND CLOSED by HSS RUN 13 (2026-12-11/12, the 22:35 IST fire /
 * 01:05 +08 of 2026-12-12), whole chapter in one run: the verify-first
 * ground banked first (SOURCE_LOG hss-wh-web-ground-ch08 — three real NCERT
 * books live-downloaded: class X ch.1 jess301, ch.2 jess302, class XI Theme 7
 * kehs107; the Britannica Berlin Conference + Scramble census; the AP Unit 6
 * topics 6.1-6.5 register; the Raj/Boxer/Brahmo/Meiji/Ujiji/Suez census),
 * pin_check_wh8.py 73/73 ALL GREEN before any prose; the four seats — wh801
 * 'The Nation-State and Its Engines' (quiz [3,0,1,3,0]), wh802 'Unifications:
 * Italy and Germany' (quiz [1,2,0,1,2]), wh803 'The Scramble and the Age of
 * Imperialism' (quiz [0,3,3,1,0]) and wh804 'The Colonised World Responds'
 * (quiz [2,1,0,0,1]) — the wave, the solo relaunches and the fast-tier
 * retries died empty for seats 1/2/3 (the degraded-gateway law), wh804 landed
 * agent-written first-try and wh801/wh802/wh803 were ORCHESTRATOR-WRITTEN
 * (the sanctioned last resort, the RUN 12 precedent); the seat harness
 * v-wh80.ts rode 223/223 ALL GREEN on the four parts; all four authored
 * DIRECTLY on the DLD slate census (the 2284c81f directive) — the assembly's
 * migration pass rides defensive.
 *
 * PROVENANCE: ground = the RUN 13 reference-scan-first pass (v9.2 amendment
 * 9): the real books (NCERT India and the Contemporary World II chs 1-2;
 * NCERT Themes in World History Theme 7), the Britannica Berlin Conference /
 * Scramble / Adwa records, the EBSCO Congo Free State register and the
 * live-web census — every URL in docs/project/SOURCE_LOG.md under the
 * hss-wh-web-ground-ch08 block. Every ARITHMETIC fact is brute-force pinned
 * in scripts/pin_check_wh8.py (73/73 ALL GREEN before prose) and re-checked
 * by the v-wh80 harness on the parts. STUDY-NEVER-REPRODUCE absolute: every
 * roster, figure, quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 8.1 — from docs/research/wh-ch08-wip/part-wh801.ts            */
/* ================================================================== """
PART_BANNER = lambda n: f"""
/* ================================================================== */
/* lesson 8.{n} — from docs/research/wh-ch08-wip/part-wh80{n}.ts            */
/* ================================================================== """
SUMMARY_CACHE = os.path.join(WIP, "_ch08_summary.txt")


def extract_summary(book_text: str) -> str:
    span_start = book_text.find("number: 8,")
    span_end = book_text.find("number: 9,")
    if 0 < span_start < span_end:
        span = book_text[span_start:span_end]
        m = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)',\n", span)
        if m:
            return m.group(1)
    assert os.path.exists(SUMMARY_CACHE), \
        "book.ts: ch.7 span not found and no summary cache present"
    cached = READ(SUMMARY_CACHE).strip()
    assert cached, "summary cache is empty"
    return cached


def chapter_tail(summary: str) -> str:
    return (
        "\nexport const chapter8: Chapter = {\n"
        "  number: 7,\n"
        "  slug: 'nationalism-and-imperialism',\n"
        "  title: 'Nationalism and Imperialism',\n"
        "  summary:\n"
        f"    '{summary}',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonWh801, lessonWh802, lessonWh803, lessonWh804],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def strip_part(name: str) -> str:
    text = READ(os.path.join(WIP, f"part-{name}.ts"))
    stripped = re.sub(
        r"^import type \{ Lesson(?:, Block)? \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, f"part-{name}: import survived the strip"
    assert re.search(r"export const lessonWh8\d\d\b", stripped), f"part-{name}: lesson export missing"
    return stripped.strip("\n")


def job1_build_ch07() -> None:
    if os.path.exists(CH08) and os.environ.get("ASSEMBLE_HSS8_FORCE") != "1":
        print(f"JOB 1: {CH08} already exists — NOT overwriting (the shipped-file guard; set ASSEMBLE_HSS8_FORCE=1 to force)")
        return
    summary = extract_summary(READ(BOOK))
    open(SUMMARY_CACHE, "w", encoding="utf-8").write(summary)
    parts = [strip_part("wh801"), strip_part("wh802"), strip_part("wh803"), strip_part("wh804")]
    parts = [migrate_palette(p, f"wh70{i+1}") for i, p in enumerate(parts)]
    # the defensive cross-part collision rename (the assemble_hss6.py
    # precedent): one module scope — any top-level const declared by more
    # than one part is renamed per part (B in part 2, C in part 3, D in part 4).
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
    else:
        print("JOB 1: no cross-part const collisions (the wh8A/wh8B/wh8C/wh8D namespaces held)")
    out = (
        CHAPTER_HEAD
        + parts[0] + "\n"
        + PART_BANNER(2) + parts[1] + "\n"
        + PART_BANNER(3) + parts[2] + "\n"
        + PART_BANNER(4) + parts[3] + "\n"
        + chapter_tail(summary)
    )
    # final byte census on the assembled file
    hexes = set(h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}", out))
    strays = hexes - DLD_TARGET
    assert not strays, f"ch-08.ts assembled with non-DLD colors {sorted(strays)}"
    WRITE(CH08, out)
    print(f"JOB 1: wrote {CH08} ({len(out.splitlines())} lines, {len(out)} bytes, {len(hexes)} DLD colors)")


STATUS_OLD_START = " * STATUS: IN-PROGRESS (HSS RUN 12, 2026-12-10/11"
STATUS_NEW = """ * STATUS: IN-PROGRESS (HSS RUN 13, 2026-12-11/12 — ch.8 'Nationalism and
 * Imperialism' OPENED AND CLOSED COMPLETE 4 of 4 in one run: 8.1 'The
 * Nation-State and Its Engines' (wh801, quiz [3,0,1,3,0]), 8.2 'Unifications:
 * Italy and Germany' (wh802, quiz [1,2,0,1,2]), 8.3 'The Scramble and the Age
 * of Imperialism' (wh803, quiz [0,3,3,1,0]) and 8.4 'The Colonised World
 * Responds' (wh804, quiz [2,1,0,0,1]); pin_check_wh8.py 73/73 before prose,
 * v-wh80 223/223 on the parts, verify-wh-ch08 green on the shipped file;
 * all four parts authored DIRECTLY on the DLD slate census (the 2284c81f
 * directive); chs 1-8 complete, chs 9-11 planned — RUN 14 opens ch.9 'The
 * World Wars' whole (4 planned lines)."""



def job2_swap_book() -> None:
    book = READ(BOOK)
    if "from './ch-08'" in book and re.search(r"\n  chapter8,\n", book):
        print("JOB 2: book.ts chapter8 import + swap already in (idempotent skip)")
        return
    if "from './ch-08'" not in book:
        anchor = "import { chapter7 } from './ch-07'"
        assert anchor in book, "book.ts: chapter7 import anchor missing"
        book = book.replace(anchor, anchor + "\nimport { chapter8 } from './ch-08'")
        assert "from './ch-08'" in book, "import insert failed"
    # swap the inline ch.7 object for the import — the span ends exactly
    # before the ch.8 object's opening brace line
    m = re.search(r"  \{\n    number: 8,\n.*?\n  \},\n", book, flags=re.S)
    assert m, "inline ch.8 object not found"
    tail = book[m.end():m.end() + 300]
    assert "number: 9," in tail, "regex spanned past ch.8 — refusing the swap"
    book = book[:m.start()] + "  chapter8,\n" + book[m.end():]
    # STATUS refresh (prose block only; the AP-spine line stays)
    start = book.find(STATUS_OLD_START)
    if start >= 0:
        end = book.find(" * - AP World History: Modern", start)
        assert end > start, "STATUS block end anchor missing"
        book = book[:start] + STATUS_NEW + "\n" + book[end:]
    WRITE(BOOK, book)
    print("JOB 2: book.ts chapter8 import + swap + STATUS refresh done")
    # the planned lines die with the object — assert gone from the chapters
    # span only (the STATUS prose legitimately names the shipped lessons,
    # the hss5/hss6-STATUS convention)
    leaks = ["The Nation-State and Its Engines", "Unifications: Italy and Germany",
             "The Scramble and the Age of Imperialism", "The Colonised World Responds"]
    span_start = book.find("const chapters: Chapter[]")
    span = book[span_start:] if span_start >= 0 else book
    hits = [l for l in leaks if l in span]
    assert not hits, f"leak lines present in book.ts chapters span: {hits}"
    assert book.count("  chapter8,\n") == 1, "chapter8 slot count wrong"
    assert not re.search(r"number: 8,\n    slug", book), "inline ch.8 object survived"
    print(f"JOB 2: all {len(leaks)} planned-line leaks absent from the chapters span (asserted)")


def main() -> None:
    t0 = time.time()
    job1_build_ch07()
    job2_swap_book()
    print(f"ASSEMBLY DONE in {time.time() - t0:.1f}s — ch.7 whole-chapter shape (4 of 4, status complete)")


if __name__ == "__main__":
    main()
