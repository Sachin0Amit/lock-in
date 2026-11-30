#!/usr/bin/env python3
"""
assemble_eng1.py — LANG RUN 1 assembler for english ch.1 'The Ladder and the Basics'
(the assemble_hss1.py pattern): inlines the nine chunk modules into
src/data/library/books/languages/english/ch-01.ts with helper dedup
(first definition wins; later byte-identical redefinitions dropped),
builds lessonEng101 (blocks in teaching order), exports chapter1
(status 'in-progress', the honest census: plannedLessons = the 3 remaining
titles, the 10 leak lines GONE), and patches book.ts (import + reference,
book status 'in-progress').
"""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/english-ch01-wip'
CH = ROOT / 'src/data/library/books/languages/english/ch-01.ts'
BOOK = ROOT / 'src/data/library/books/languages/english/book.ts'

ORDER = ['a', 'b', 'c', 'd', 'e', 'i', 'f', 'g', 'h']
ARR_NAMES = {
    'a': 'blocks10A1', 'b': 'blocks10A2', 'c': 'blocks10A3', 'd': 'blocks10A4',
    'e': 'blocks10A5', 'i': 'blocks10A5b', 'f': 'blocks10A6', 'g': 'blocks10A7',
    'h': 'blocks10A8',
}

HEADER = """/* ==================================================================
 * English — chapter 1 "The Ladder and the Basics" — IN PROGRESS (1 of 4).
 *
 * OPENED by LANG RUN 1 (2026-12-01, the language lane's first fire) with
 * lesson 1.1; seats 1.2-1.4 ride the next fire per the banked specs.
 *
 * The seat: 1.1 'The CEFR's Six Rungs' — the framework (2001, the 2020
 * Companion Volume), the six rungs and three broad bands, the global-scale
 * can-dos, the guided-learning-hours clock, the exam ladder (Cambridge,
 * IELTS with the rounding law, the TOEFL Jan-2026 1-6 scale), and this
 * book's own chapters parked on the rungs.
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9): the CEFR global scale + level descriptions (coe.int), the IELTS
 * scoring page + the IELTS-and-the-CEFR mapping (ielts.org), the TOEFL
 * Jan-2026 score-scale update (ets.org), the Cambridge guided-learning-hours
 * table (support.cambridgeenglish.org), WALS feature 81A, Krashen's
 * Principles and Practice (1982), Murre & Dros 2015, SM-2, Murphy's English
 * Grammar in Use 5e — every URL in docs/project/SOURCE_LOG.md under the
 * LANG RUN 1 block. Every ARITHMETIC fact is brute-force pinned in
 * docs/research/english-ch01-wip/pin_check_eng101.py (57/57 GREEN) and
 * re-checked by scripts/verify-english-ch01.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every descriptor paraphrase, figure,
 * quiz item and exercise below is OUR OWN.
 *
 * The chapter's planned census is the HONEST 4-lesson shape: the ten
 * TOC-leak lines (six Murphy-unit leaks, the phonetic alphabet, and the
 * Drive artifacts 'Points' / 'Describing Where Things Are') were trimmed
 * with dispositions recorded in ENG_CH01_MASTER_PLAN.md §1 — the census
 * below carries the three remaining titles only.
 *
 * Assembled by scripts/assemble_eng1.py from the nine chunk modules
 * docs/research/english-ch01-wip/chunks-eng101-{a,b,c,d,e,i,f,g,h}.ts
 * (helper dedup: first definition wins; the redefinitions were
 * byte-identical by construction).
 * ================================================================== */
import type { Block, Chapter, Lesson } from '../../../types'

"""


def balance(line: str) -> int:
    """Net bracket depth of one line, ignoring nothing (helpers carry no
    brackets inside string literals). Backticks tracked separately."""
    depth = 0
    for ch in line:
        if ch in '([{':
            depth += 1
        elif ch in ')]}':
            depth -= 1
    return depth


def ticks(line: str) -> int:
    n = 0
    for ch in line:
        if ch == '`':
            n += 1
    return n


def split_module(text: str, arr_name: str):
    """Return (helper_statements, array_block) for one chunk module.
    Single-line helper statements are dedup candidates; multi-line
    statements (the svg* template literals) pass through whole."""
    idx = text.find(f'export const {arr_name}')
    assert idx >= 0, f'{arr_name} not found'
    prelude, body = text[:idx], text[idx:].rstrip()
    body = 'const ' + body[len('export const '):]
    helpers: list[tuple[str, str]] = []
    lines = prelude.split('\n')
    i = 0
    while i < len(lines):
        ln = lines[i]
        s = ln.strip()
        if not s or s.startswith('import ') or s.startswith('//'):
            i += 1
            continue
        m = re.match(r'const (\w+)\s*=', s)
        assert m, f'unexpected prelude line in chunk: {s[:60]}'
        name = m.group(1)
        if s.endswith('=>'):
            b = 1  # arrow signature continues on the next line
        else:
            b = balance(ln) + (ticks(ln) % 2)
        if b == 0 and ticks(ln) % 2 == 0 and not s.endswith('=>'):
            helpers.append((name, ln))
            i += 1
            continue
        # multi-line statement: consume continuation lines (at least one)
        stmt = [ln]
        i += 1
        while i < len(lines):
            stmt.append(lines[i])
            i += 1
            joined = ''.join(stmt)
            if balance(joined) <= 0 and ticks(joined) % 2 == 0:
                break
        helpers.append((name, '\n'.join(stmt)))
    return helpers, body


def main():
    helpers_by_name: dict[str, str] = {}
    arrays: list[str] = []
    for key in ORDER:
        path = WIP / f'chunks-eng101-{key}.ts'
        text = path.read_text()
        helpers, body = split_module(text, ARR_NAMES[key])
        for name, stmt in helpers:
            if name in helpers_by_name:
                if helpers_by_name[name].strip() != stmt.strip():
                    raise SystemExit(f'HELPER CONFLICT: {name} differs in chunk {key}')
                continue  # byte-identical redefinition, drop
            helpers_by_name[name] = stmt
        arrays.append(body)
        print(f'chunk {key}: {ARR_NAMES[key]} in, {len(helpers)} helper lines ({len(body.splitlines())} body lines)')

    spread = ', '.join(f'...{ARR_NAMES[k]}' for k in ORDER)

    lesson = f"""
/* ================================================================== */
/* lesson 1.1 — assembled from the nine chunk modules above            */
/* ================================================================== */
export const lessonEng101: Lesson = {{
  id: 'eng-cefr-six-rungs',
  number: '1.1',
  title: 'The CEFR\\u2019s Six Rungs',
  concepts: [
    'CEFR',
    'can-do descriptors',
    'Basic User',
    'Independent User',
    'Proficient User',
    'Companion Volume 2020',
    'IELTS band scale',
    'guided learning hours',
  ],
  objectives: [
    'State what the CEFR is, when it was published (2001) and extended (Companion Volume 2020)',
    'Name the six levels A1-C2 and the three broad bands they group into',
    'Read a can-do descriptor as a claim about what a learner can DO, not what they have studied',
    'Place IELTS, TOEFL and the Cambridge exams on the ladder, and compute an IELTS overall band from four skill scores',
    'Use the guided-learning-hours table as a clock, honestly',
  ],
  sources: ['cefr-coe-table1', 'cefr-companion-2020', 'ielts-scoring', 'ielts-cefr', 'toefl-2026-scale', 'cambridge-glh', 'murphy-egu-5e'],
  blocks: [{spread}],
}}
"""

    census = """    plannedLessons: [
      'Where the Reader Starts',
      'The Sentence\\u2019s First Anatomy',
      'The Learning Method\\u2019s Register',
    ],"""

    book_text = BOOK.read_text()
    m = re.search(r"summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", book_text)
    assert m, 'chapter-1 summary not found in book.ts'
    summary_raw = m.group(1)

    chapter = f"""
export const chapter1: Chapter = {{
  number: 1,
  slug: 'the-ladder-and-the-basics',
  title: 'The Ladder and the Basics',
  summary:
    '{summary_raw}',
  status: 'in-progress',
  lessons: [lessonEng101],
{census}
}}
"""

    CH.write_text(HEADER + '\n'.join(helpers_by_name.values()) + '\n' + '\n\n'.join(arrays) + '\n' + lesson + chapter)
    print(f'wrote {CH} ({CH.stat().st_size} bytes)')

    # ---- patch book.ts ----
    new_book = book_text
    if "from './ch-01'" not in new_book:
        new_book = new_book.replace(
            "import type { Book, Chapter } from '../../../types'",
            "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'",
            1,
        )
    # replace the whole first chapter object with the import reference
    pat = re.compile(r"const chapters: Chapter\[\] = \[\s*\{\s*number: 1,.*?\},", re.S)
    m2 = pat.search(new_book)
    assert m2, 'chapter-1 inline object not found'
    new_book = new_book[: m2.start()] + 'const chapters: Chapter[] = [\n  chapter1,' + new_book[m2.end():]
    new_book = new_book.replace("status: 'planned',\n  accent: ['#1d4ed8', '#1e3a8a'],", "status: 'in-progress',\n  accent: ['#1d4ed8', '#1e3a8a'],", 1)
    BOOK.write_text(new_book)
    print(f'patched {BOOK}')
    print('ASSEMBLY DONE')


if __name__ == '__main__':
    main()
