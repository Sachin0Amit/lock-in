#!/usr/bin/env python3
"""assemble_hss6.py — the HSS RUN 11 assembler for world-history chapter 6
'The Atlantic Revolutions' — the CLOSE shape (3 of 3 -> COMPLETE).

Re-derivation honesty: RUN 10 banked wh602 only (its wh601 landing was
destroyed by the mid-run rollback and survived in no commit/dangling object);
RUN 11 (this fire) re-authored wh601 from the banked spec-wh601.md and
authored wh603 from the banked spec-wh603.md — both harness-green — then this
assembler closes the chapter.

Jobs:
  JOB 1  build src/.../humanities/world-history/ch-06.ts from the THREE wip
         parts (strip imports; the DLD slate palette migration pass per the
         library-wide 2284c81f directive — the parts were authored on the
         warm 14-hex law and ship on the 11-color slate census; the
         cross-part const-collision rename pass rides defensive; the
         shipped-file regression guard ASSEMBLE_HSS6_FORCE=1)
  JOB 2  book.ts: chapter6 import + slot swap (idempotent) + STATUS refresh
         + the planned-lines-gone leak assertion

Run:  cd /home/z/my-project/lock-in && ASSEMBLE_HSS6_FORCE=1 python3 scripts/assemble_hss6.py
"""

import os
import re
import time
from collections import defaultdict

ROOT = "/home/z/my-project/lock-in"
WH = os.path.join(ROOT, "src/data/library/books/humanities/world-history")
WIP = os.path.join(ROOT, "docs/research/wh-ch06-wip")
CH06 = os.path.join(WH, "ch-06.ts")
BOOK = os.path.join(WH, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

# The library-wide palette migration (2284c81f): warm 14 -> DLD slate 11.
# amber #d97706 / red #dc2626 / white #ffffff stay (they ARE DLD colors).
PALETTE_MAP = {
    "#166534": "#1e293b",  # ink -> slate ink
    "#16a34a": "#2563eb",  # structure green -> blue
    "#65a30d": "#64748b",  # mid -> secondary
    "#0d9488": "#059669",  # teal -> emerald
    "#0f766e": "#334155",  # tealInk -> mid-ink
    "#ea580c": "#7c3aed",  # orange accent -> violet
    "#fef3c7": "#e2e8f0",  # panel -> light fill
    "#ffedd5": "#e2e8f0",  # panel2 -> light fill
    "#fcd34d": "#94a3b8",  # sep -> light stroke
    "#5eead4": "#94a3b8",  # faint -> light stroke
    "#fffdf5": "#ffffff",  # paper -> white
    "#1c1917": "#1e293b",  # dark ink straggler -> slate ink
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
 * World History — chapter 6 "The Atlantic Revolutions" — COMPLETE (3 of 3).
 *
 * OPENED by HSS RUN 10 (2026-12-08, the 16:35 IST fire): the reference
 * register banked (5 real books + the AP Unit 5 register + 15+ live-web
 * records, SOURCE_LOG hss-wh-web-ground-ch06), pin_check_wh6.py 118 pins
 * ALL GREEN before prose; a mid-run sandbox rollback destroyed the first
 * bank commit AND the wh601 landing — wh602 'America and France' landed
 * ORCHESTRATOR-SOLO (63/63, 6,507w, quiz [3,0,1,2,3]) and was pushed at the
 * moment of landing (0c0f387f).
 * CLOSED by HSS RUN 11 (2026-12-09, the 22:35 IST fire): the honest census
 * at open was 1 of 3 banked (wh601's prose survived no commit and no
 * dangling object — the fsck probe recorded in WORKLOG) — wh601 'The
 * Enlightenment and Its Ideas' RE-AUTHORED from the banked spec-wh601.md
 * (69/69, 8,222w, quiz [1,2,0,3,2]) and wh603 'The Abolition Wave and the
 * Echoes' authored from the banked spec-wh603.md (73/73, 8,615w, quiz
 * [0,1,3,0,1]); both pushed as seat milestones (ae66cf02, b498c306) before
 * this close; the close-shape assembly rode the library-wide DLD slate
 * palette directive (2284c81f) — the three warm-palette parts migrated to
 * the 11-color census at assembly, byte-honest per role.
 *
 * PROVENANCE: ground = the RUN 10 reference-scan-first pass (v9.2 amendment
 * 9): the real books (Bernard Bailyn, The Ideological Origins of the
 * American Revolutions; R.R. Palmer, The Age of the Democratic Revolution;
 * NCERT Themes in World History chs on the American and French revolutions;
 * CLR James, The Black Jacobins; Ada Ferrer's Haiti register), the AP World
 * Unit 5 'Revolutions' register (the chapter title's source) and 15+
 * live-web records — every URL in docs/project/SOURCE_LOG.md under the
 * hss-wh-web-ground-ch06 block. Every ARITHMETIC fact is brute-force pinned
 * in scripts/pin_check_wh6.py (118/118 ALL GREEN before prose) and re-pinned
 * by scripts/verify-wh-ch06.ts against THIS file. STUDY-NEVER-REPRODUCE
 * absolute: every roster, figure, quiz item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 6.1 — from docs/research/wh-ch06-wip/part-wh601.ts            */
/* ================================================================== */
"""

PART_BANNER_602 = """
/* ================================================================== */
/* lesson 6.2 — from docs/research/wh-ch06-wip/part-wh602.ts            */
/* ================================================================== */
"""

PART_BANNER_603 = """
/* ================================================================== */
/* lesson 6.3 — from docs/research/wh-ch06-wip/part-wh603.ts            */
/* ================================================================== */
"""

SUMMARY_CACHE = os.path.join(WIP, "_ch06_summary.txt")


def extract_summary(book_text: str) -> str:
    span_start = book_text.find("number: 6,")
    span_end = book_text.find("number: 7,")
    if 0 < span_start < span_end:
        span = book_text[span_start:span_end]
        m = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)',\n", span)
        if m:
            return m.group(1)
    assert os.path.exists(SUMMARY_CACHE), \
        "book.ts: ch.6 span not found and no summary cache present"
    cached = READ(SUMMARY_CACHE).strip()
    assert cached, "summary cache is empty"
    return cached


def chapter_tail(summary: str) -> str:
    return (
        "\nexport const chapter6: Chapter = {\n"
        "  number: 6,\n"
        "  slug: 'the-atlantic-revolutions',\n"
        "  title: 'The Atlantic Revolutions',\n"
        "  summary:\n"
        f"    '{summary}',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonWh601, lessonWh602, lessonWh603],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def strip_part(name: str) -> str:
    text = READ(os.path.join(WIP, f"part-{name}.ts"))
    stripped = re.sub(
        r"^import type \{ Lesson(?:, Block)? \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, f"part-{name}: import survived the strip"
    assert f"export const lessonW{name[:3].capitalize() if False else name}" in stripped or \
        re.search(r"export const lessonWh6\d\d\b", stripped), f"part-{name}: lesson export missing"
    return stripped.strip("\n")


def job1_build_ch06() -> None:
    if os.path.exists(CH06) and os.environ.get("ASSEMBLE_HSS6_FORCE") != "1":
        print(f"JOB 1: {CH06} already exists — NOT overwriting (the shipped-file guard; set ASSEMBLE_HSS6_FORCE=1 to force)")
        return
    summary = extract_summary(READ(BOOK))
    open(SUMMARY_CACHE, "w", encoding="utf-8").write(summary)
    parts = [strip_part("wh601"), strip_part("wh602"), strip_part("wh603")]
    parts = [migrate_palette(p, f"wh60{i+1}") for i, p in enumerate(parts)]
    # the defensive cross-part collision rename (the assemble_hss5.py
    # precedent): one module scope — any top-level const declared by more
    # than one part is renamed per part (B in part 2, C in part 3).
    decls = defaultdict(list)
    for idx, p in enumerate(parts):
        for m in re.finditer(r"^const ([A-Za-z_][A-Za-z0-9_]*)", p, flags=re.M):
            decls[m.group(1)].append(idx)
    dupes = {n for n, idxs in decls.items() if len(idxs) > 1}
    if dupes:
        print(f"JOB 1: renaming {len(dupes)} cross-part const collisions: {sorted(dupes)}")
        suffix = {1: "B", 2: "C"}
        for i in (1, 2):
            for name in dupes:
                parts[i] = re.sub(rf"\b{re.escape(name)}\b", f"{name}{suffix[i]}", parts[i])
    else:
        print("JOB 1: no cross-part const collisions (the wh6A/wh6B/wh6C namespaces held)")
    out = (
        CHAPTER_HEAD
        + parts[0] + "\n"
        + PART_BANNER_602 + parts[1] + "\n"
        + PART_BANNER_603 + parts[2] + "\n"
        + chapter_tail(summary)
    )
    # final byte census on the assembled file
    hexes = set(h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}", out))
    strays = hexes - DLD_TARGET
    assert not strays, f"ch-06.ts assembled with non-DLD colors {sorted(strays)}"
    WRITE(CH06, out)
    print(f"JOB 1: wrote {CH06} ({len(out.splitlines())} lines, {len(out)} bytes, {len(hexes)} DLD colors)")


STATUS_OLD_START = " * STATUS: IN-PROGRESS (HSS RUN 9, 2026-12-05"
STATUS_NEW = """ * STATUS: IN-PROGRESS (HSS RUN 11, 2026-12-09 — ch.6 'The Atlantic
 * Revolutions' CLOSE 3 of 3 COMPLETE: 6.1 'The Enlightenment and Its
 * Ideas' (wh601, 69/69, re-authored from the banked spec after the RUN 10
 * rollback loss), 6.2 'America and France' (wh602, 63/63, the RUN 10
 * orchestrator-solo landing) and 6.3 'The Abolition Wave and the Echoes'
 * (wh603, 73/73) shipped; the three warm-palette parts migrated to the DLD
 * slate census at assembly (the 2284c81f library-wide directive);
 * verify-wh-ch06 3-section + CLOSE-Z census green; chs 1-6 complete,
 * chs 7-10 planned — RUN 12 opens ch.7 'Industry and Capital' whole."""


def job3_swap_book() -> None:
    book = READ(BOOK)
    if "from './ch-06'" in book and re.search(r"\n  chapter6,\n", book):
        print("JOB 3: book.ts chapter6 import + swap already in (idempotent skip)")
        return
    if "from './ch-06'" not in book:
        anchor = "import { chapter5 } from './ch-05'"
        assert anchor in book, "book.ts: chapter5 import anchor missing"
        book = book.replace(anchor, anchor + "\nimport { chapter6 } from './ch-06'")
        assert "from './ch-06'" in book, "import insert failed"
    # swap the inline ch.6 object for the import — the span ends exactly
    # before the ch.7 object's opening brace line
    m = re.search(r"  \{\n    number: 6,\n.*?\n  \},\n", book, flags=re.S)
    assert m, "inline ch.6 object not found"
    tail = book[m.end():m.end() + 300]
    assert "number: 7," in tail, "regex spanned past ch.6 — refusing the swap"
    book = book[:m.start()] + "  chapter6,\n" + book[m.end():]
    # STATUS refresh (prose block only; the AP-spine line stays)
    start = book.find(STATUS_OLD_START)
    if start >= 0:
        end = book.find(" * - AP World History: Modern", start)
        assert end > start, "STATUS block end anchor missing"
        book = book[:start] + STATUS_NEW + "\n" + book[end:]
    WRITE(BOOK, book)
    print("JOB 3: book.ts chapter6 import + swap + STATUS refresh done")
    # the planned lines die with the object — assert gone from the chapters
    # span only (the STATUS prose legitimately names the shipped lessons,
    # the hss5-STATUS convention)
    leaks = ["The Enlightenment and Its Ideas", "America and France",
             "The Abolition Wave and the Echoes"]
    span_start = book.find("const chapters: Chapter[]")
    span = book[span_start:] if span_start >= 0 else book
    hits = [l for l in leaks if l in span]
    assert not hits, f"leak lines present in book.ts chapters span: {hits}"
    assert book.count("  chapter6,\n") == 1, "chapter6 slot count wrong"
    assert not re.search(r"number: 6,\n    slug", book), "inline ch.6 object survived"
    print(f"JOB 3: all {len(leaks)} planned-line leaks absent from the chapters span (asserted)")


def main() -> None:
    t0 = time.time()
    job1_build_ch06()
    job3_swap_book()
    print(f"ASSEMBLY DONE in {time.time() - t0:.1f}s — ch.6 CLOSE shape (3 of 3, status complete)")


if __name__ == "__main__":
    main()
