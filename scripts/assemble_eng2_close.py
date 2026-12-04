#!/usr/bin/env python3
"""
assemble_eng2_close.py — LANG RUN 4 CLOSING assembler for english ch.2
'The Grammar Core I': rebuilds
src/data/library/books/languages/english/ch-02.ts from the four whole-seat
part files (part-eng201/202/203/204.ts — import-stripped, self-contained,
unique 2A/2B/2C/2D helpers), sets the CLOSED chapter shape — status
'complete', lessons [201, 202, 203, 204], plannedLessons: [] — and keeps
book.ts's chapter2 import (idempotent; the 23 leak lines stay dead,
asserted absent).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng2_close.py
"""

import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/english-ch02-wip'
CH = ROOT / 'src/data/library/books/languages/english/ch-02.ts'
BOOK = ROOT / 'src/data/library/books/languages/english/book.ts'

PARTS = ['part-eng201.ts', 'part-eng202.ts', 'part-eng203.ts', 'part-eng204.ts']
EXPECTED = {'part-eng201.ts': 'lessonEng201', 'part-eng202.ts': 'lessonEng202', 'part-eng203.ts': 'lessonEng203', 'part-eng204.ts': 'lessonEng204'}

HEADER = """/* ==================================================================
 * English — chapter 2 "The Grammar Core I" — CLOSED COMPLETE 4 of 4.
 *
 * Authored by LANG RUN 3 (seats 2.1-2.3, the 0/6/12/18 :35 IST lane's fire,
 * job 556586, orchestrator-written after the empty-response wall) and
 * LANG RUN 4 (seat 2.4, the 12:35 IST fire, job 556586 — orchestrator-
 * written after two empty subagent relaunches, per the MATHS RUN 138/139
 * and LANG RUN 3 precedents; the swarm spec, pins and the banked raster
 * carried the seat whole).
 *
 * The seats: 2.1 'The Parts of Speech Census' (nine classes, five noun
 * kinds, the 35-cell pronoun table, the comparative lanes, the preposition
 * map); 2.2 'The Twelve Tenses Built' (3 x 4 grid, the four aspect claims,
 * the auxiliary arithmetic, the irregular dozen, the two-time trick);
 * 2.3 'The Voice and the Agreement Traps' (the swap bench, the eight
 * be-strings, the five agreement traps, the Indian English census);
 * 2.4 'The First Drills' Craft' (the four drill forms, the 36-slot
 * mastery tracker, the SM-2 sail and the miss's reset, the five-field
 * error log, Murphy's diagnostic method, the 130-hour honest division).
 *
 * PROVENANCE: ground = the RUN 1 bank (Murphy EGU 5e 145 units, Swan PEU,
 * Lewis WPME, CEFR coe.int Table 1, WALS 81A, Krashen, SM-2, Cambridge GLH)
 * + the new cefr-coe-table3 key (the B2 grammatical-control row, live-read
 * 2026-12-02). NO Murphy unit ranges printed (live re-verification was
 * blocked; the honesty note is in SOURCE_LOG's LANG RUN 3 block). Every
 * ARITHMETIC fact is brute-force pinned in
 * docs/research/english-ch02-wip/pin_check_eng201.py (56/56 GREEN) and
 * re-checked by scripts/verify-english-ch02.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every example, figure, quiz item and
 * exercise below is OUR OWN.
 *
 * Assembled by scripts/assemble_eng2_close.py from
 * docs/research/english-ch02-wip/part-eng201.ts / part-eng202.ts /
 * part-eng203.ts / part-eng204.ts.
 * ================================================================== */
import type { Block, Chapter, Lesson } from '../../../types'

"""


def strip_part(name: str) -> str:
    text = (WIP / name).read_text()
    stripped = re.sub(
        r"^import type \{[^}]*\} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert 'import ' not in stripped, f'{name}: import survived the strip'
    assert f'export const {EXPECTED[name]}' in stripped, f'{name}: lesson export missing'
    return stripped.strip('\n')


def main() -> None:
    parts = [strip_part(n) for n in PARTS]

    book_text = BOOK.read_text()
    m = re.search(r"slug: 'grammar-core-i',.*?summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", book_text, re.S)
    if not m:
        # idempotent path: book.ts already carries the chapter2 import — reuse the summary from the shipped ch-02.ts
        ch_text = CH.read_text()
        m = re.search(r"slug: 'grammar-core-i',\s*\n\s*title: 'The Grammar Core I',\s*\n\s*summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", ch_text)
    assert m, 'chapter-2 summary not found in book.ts or ch-02.ts'
    summary_raw = m.group(1)

    chapter = f"""
export const chapter2: Chapter = {{
  number: 2,
  slug: 'grammar-core-i',
  title: 'The Grammar Core I',
  summary:
    '{summary_raw}',
  status: 'complete',
  lessons: [lessonEng201, lessonEng202, lessonEng203, lessonEng204],
  plannedLessons: [],
}}
"""

    out = (HEADER
           + '\n\n'.join(parts) + '\n'
           + chapter)
    CH.write_text(out)
    print(f'wrote {CH} ({len(out)} bytes, {len(out.splitlines())} lines)')

    book_new = book_text
    if "from './ch-02'" in book_new and '\n  chapter2,\n' in book_new:
        print('book.ts: chapter2 import + swap already in (idempotent skip)')
    else:
        if "from './ch-02'" not in book_new:
            book_new = book_new.replace(
                "import { chapter1 } from './ch-01'",
                "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'")
            assert "from './ch-02'" in book_new, 'import insert failed'
        # swap the inline ch.2 object for the import
        m2 = re.search(r"  \{\n    number: 2,\n.*?\n  \},\n", book_new, re.S)
        assert m2, 'inline ch.2 object not found'
        assert "number: 3," in book_new[m2.end():m2.end() + 200], 'regex spanned past ch.2'
        book_new = book_new[:m2.start()] + '  chapter2,\n' + book_new[m2.end():]
        BOOK.write_text(book_new)
        print('book.ts: chapter2 import + swap done')

    leaks = ['Present Perfect and Past Simple', 'Present Continuous and Future Forms',
             'Articles, Quantifiers and Determiners', 'Conditionals and Wish',
             'Gerunds, Infinitives and Phrasal Verbs', 'If I knew', 'If I had known',
             'afraid to do', 'Ing clauses', 'Noun + preposition', 'Pronouns of address',
             'Adverbs of manner, viewpoint', 'Adverbs of degree', 'Interrogative adverbs',
             'The pluperfect tense', 'common features of form and syntax',
             'Conjunctions and subordination', 'Causal conjunctions',
             'Conjunctions of purpose and result', 'Concessive conjunctions',
             'Conjunctions of manner and degree', 'Main types of adverb',
             'Describing Two Activities']
    hits = [l for l in leaks if l in book_new]
    assert not hits, f'leak lines present in book.ts: {hits}'
    print(f'book.ts: all {len(leaks)} leak lines absent (asserted)')
    print('ASSEMBLY DONE (CLOSED 4/4 — chapter complete)')


if __name__ == '__main__':
    main()
