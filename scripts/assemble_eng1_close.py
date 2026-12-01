#!/usr/bin/env python3
"""
assemble_eng1_close.py — LANG RUN 2 CLOSE assembler for english ch.1
'The Ladder and the Basics' (the assemble_eng1.py pattern, extended):
rebuilds src/data/library/books/languages/english/ch-01.ts from the nine
1.1 chunk modules (helper dedup, byte-stable) PLUS the three whole-seat
part files authored this run (part-eng102/103/104.ts — self-contained,
unique eng1B*/eng1C*/eng1D* helpers, import-stripped inline), sets the
chapter tail to status 'complete' with plannedLessons [] (the CLOSED
4-of-4 shape), and skips the book.ts patch idempotently (the chapter1
import landed in RUN 1; the 10 leak lines are already gone).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng1_close.py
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
PARTS = ['part-eng102.ts', 'part-eng103.ts', 'part-eng104.ts']

HEADER = """/* ==================================================================
 * English — chapter 1 "The Ladder and the Basics" — COMPLETE (4 of 4).
 *
 * OPENED by LANG RUN 1 (2026-12-01, the language lane's first fire) with
 * lesson 1.1 (the micro-chunk doctrine: nine chunk modules landed whole
 * under the gateway's empty-response wall), and CLOSED by LANG RUN 2
 * (2026-12-02, the 0/6/12/18 :35 IST lane's fire): seats 1.2-1.4 authored
 * whole from the banked specs on the fast tier, first-try, one-at-a-time
 * per the pointer's two-seat law.
 *
 * The seats: 1.1 'The CEFR's Six Rungs' (the framework, the ladder, the
 * hours clock, the exam doors); 1.2 'Where the Reader Starts' (the can-do
 * self-test, the two placement traps, the borderline honesty, the GLH
 * clock); 1.3 'The Sentence's First Anatomy' (the SVO core, the WALS
 * word-order census, the five clause patterns, the boundary covenant);
 * 1.4 'The Learning Method's Register' (Krashen's input hypothesis, the
 * forgetting curve read honestly, SM-2, the hours arithmetic, the three
 * book-poles).
 *
 * PROVENANCE: ground = the RUN 1 reference-scan-first pass (v9.2 amendment
 * 9): the CEFR global scale + level descriptions (coe.int), the IELTS
 * scoring page + the IELTS-and-the-CEFR mapping (ielts.org), the TOEFL
 * Jan-2026 score-scale update (ets.org), the Cambridge guided-learning-hours
 * table (support.cambridgeenglish.org), WALS feature 81A, Krashen's
 * Principles and Practice (1982), Murre & Dros 2015, SM-2, Murphy's English
 * Grammar in Use 5e, Norman Lewis's Word Power Made Easy, Swan's Practical
 * English Usage — every URL in docs/project/SOURCE_LOG.md under the
 * LANG RUN 1 block. Every ARITHMETIC fact is brute-force pinned in
 * docs/research/english-ch01-wip/pin_check_eng101.py (57/57 GREEN) and
 * re-checked by scripts/verify-english-ch01.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every descriptor paraphrase, figure,
 * quiz item and exercise below is OUR OWN.
 *
 * The chapter's planned census is the HONEST 4-lesson shape: the ten
 * TOC-leak lines (six Murphy-unit leaks, the phonetic alphabet, and the
 * Drive artifacts 'Points' / 'Describing Where Things Are') were trimmed
 * with dispositions recorded in ENG_CH01_MASTER_PLAN.md §1 and are GONE
 * from book.ts.
 *
 * Assembled by scripts/assemble_eng1_close.py from the nine chunk modules
 * docs/research/english-ch01-wip/chunks-eng101-{a,b,c,d,e,i,f,g,h}.ts
 * (helper dedup: first definition wins) plus the three whole-seat part
 * files part-eng102.ts / part-eng103.ts / part-eng104.ts.
 * ================================================================== */
import type { Block, Chapter, Lesson } from '../../../types'

"""


def balance(line: str) -> int:
    depth = 0
    for ch in line:
        if ch in '([{':
            depth += 1
        elif ch in ')]}':
            depth -= 1
    return depth


def ticks(line: str) -> int:
    return line.count('`')


def split_module(text: str, arr_name: str):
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
            b = 1
        else:
            b = balance(ln) + (ticks(ln) % 2)
        if b == 0 and ticks(ln) % 2 == 0 and not s.endswith('=>'):
            helpers.append((name, ln))
            i += 1
            continue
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


LESSON_101 = """
/* ================================================================== */
/* lesson 1.1 — assembled from the nine chunk modules above            */
/* ================================================================== */
export const lessonEng101: Lesson = {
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
  blocks: [...blocks10A1, ...blocks10A2, ...blocks10A3, ...blocks10A4, ...blocks10A5, ...blocks10A5b, ...blocks10A6, ...blocks10A7, ...blocks10A8],
}
"""


def strip_part(name: str) -> str:
    text = (WIP / name).read_text()
    stripped = re.sub(
        r"^import type \{[^}]*\} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert 'import ' not in stripped, f'{name}: import survived the strip'
    expected = {'part-eng102.ts': 'lessonEng102', 'part-eng103.ts': 'lessonEng103', 'part-eng104.ts': 'lessonEng104'}
    assert f'export const {expected[name]}' in stripped, f'{name}: lesson export missing'
    return stripped.strip('\n')


def main() -> None:
    helpers_by_name: dict[str, str] = {}
    arrays: list[str] = []
    for key in ORDER:
        text = (WIP / f'chunks-eng101-{key}.ts').read_text()
        helpers, body = split_module(text, ARR_NAMES[key])
        for name, stmt in helpers:
            if name in helpers_by_name:
                if helpers_by_name[name].strip() != stmt.strip():
                    raise SystemExit(f'HELPER CONFLICT: {name} differs in chunk {key}')
                continue
            helpers_by_name[name] = stmt
        arrays.append(body)
        print(f'chunk {key}: {ARR_NAMES[key]} in')

    parts = [strip_part(p) for p in PARTS]
    for p in PARTS:
        print(f'{p} in ({len(parts[PARTS.index(p)].splitlines())} lines)')

    summary_m = re.search(r"summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", BOOK.read_text())
    assert summary_m, 'chapter-1 summary not found in book.ts'
    summary_raw = summary_m.group(1)

    chapter = f"""
export const chapter1: Chapter = {{
  number: 1,
  slug: 'the-ladder-and-the-basics',
  title: 'The Ladder and the Basics',
  summary:
    '{summary_raw}',
  status: 'complete',
  lessons: [lessonEng101, lessonEng102, lessonEng103, lessonEng104],
  plannedLessons: [],
}}
"""

    out = (HEADER
           + '\n'.join(helpers_by_name.values()) + '\n'
           + '\n\n'.join(arrays) + '\n'
           + LESSON_101 + '\n'
           + '\n\n'.join(parts) + '\n'
           + chapter)
    CH.write_text(out)
    print(f'wrote {CH} ({len(out)} bytes, {len(out.splitlines())} lines)')

    book_text = BOOK.read_text()
    if "from './ch-01'" in book_text:
        print('book.ts: chapter1 import already in (idempotent skip)')
    leaks = ['Ing and to', 'Be/get used to', 'Countable and uncountable', 'The phonetic alphabet',
             'Apposition', 'Fractions and decimals', "'Addresses'", "'Points'",
             'The order of other elements', 'Describing Where Things Are']
    hits = [l for l in leaks if l in book_text]
    assert not hits, f'leak lines present in book.ts: {hits}'
    print('book.ts: all 10 leak lines absent (asserted)')
    print('ASSEMBLY DONE')


if __name__ == '__main__':
    main()
