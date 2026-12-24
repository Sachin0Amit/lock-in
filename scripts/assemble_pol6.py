#!/usr/bin/env python3
"""assemble_pol6.py — the EXAM-GAP LANE RUN 48 CLOSE assembler for the LockIn
Library repo. CLOSES political-science (humanities shelf) chapter 6 "The
Indian Constitution" COMPLETE (ch.1-5 were closed by runs 6/15/20/24/36; this
file closes ch.6): 6.1 (pol-constitution-making-features, key [0,1,0,4,3]),
6.2 (pol-rights-duties-directives, key [0,2,3,0,4]), 6.3
(pol-basic-structure-earned, key [0,4,1,1,2]), 6.4 (pol-amendments-census,
key [1,0,4,0,3]). Builds ch-06.ts from the four wip parts (per-part prefixes
pol6A/B/C/D prevent collisions; the shared import lines are deduped), wires
chapter6 into book.ts (the inline planned ch.6 object — which carried the
registry-debris title 'Unit 7: Pedagogy, Andragogy and Assessment' — is
replaced by the import, debris removed with it), updates the STATUS header,
and asserts the shape at the end.

Run:  cd /home/z/my-project && python3 scripts/assemble_pol6.py
"""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/pol-ch06-wip'
CH = ROOT / 'src/data/library/books/humanities/political-science/ch-06.ts'
BOOK = ROOT / 'src/data/library/books/humanities/political-science/book.ts'

PARTS = [
    ('part-pol6A.ts', 'lessonPol601'),
    ('part-pol6B.ts', 'lessonPol602'),
    ('part-pol6C.ts', 'lessonPol603'),
    ('part-pol6D.ts', 'lessonPol604'),
]

SUMMARY = (
    'The Indian text as politics: the historical underpinnings and evolution '
    '(the 1858-1947 acts compressed \u2014 the analytical register owned by Law and Legal Studies), '
    "the making (the Assembly\u2019s craft), the salient features; the preamble\u2019s keywords argued; "
    "the fundamental rights and duties with the DPSP\u2019s balance; the basic-structure doctrine earned from Kesavananda; "
    "the amendments\u2019 census \u2014 107 acts, the 106th commenced 16 April 2026 and the 107th (December 2026) its delimitation path; "
    'and the working of the rights in the courts \u2014 the Laxmikanth-Basu arc with the NCERT Constitution-at-Work pedagogy.'
)

# ---------------------------------------------------------------- gather
bodies = []
for fname, export in PARTS:
    text = (WIP / fname).read_text(encoding='utf-8')
    text = re.sub(r"import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", '', text)
    assert f'export const {export}' in text, fname
    # seat C's `as any` guard is not needed once the whole lesson type-checks as one file
    text = text.replace('blocks: pol6CBlocks as any,', 'blocks: pol6CBlocks,')
    bodies.append(text.rstrip())

merged = []
merged.append('''import type { Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 6 — "The Indian Constitution" — CLOSED COMPLETE
 * 4 of 4 (pol-constitution-making-features, pol-rights-duties-directives,
 * pol-basic-structure-earned, pol-amendments-census; closed by the EXAM-GAP
 * LANE RUN 48, 2026-12-25 — the ALL-SUBJECTS rotation, slot 6 humanities'
 * sixth visit; ch.1 closed COMPLETE in run 6-resume, ch.2 in RUN 15, ch.3 in
 * RUN 20, ch.4 in RUN 24, ch.5 in RUN 36). The four seat parts are INLINED
 * here from docs/research/pol-ch06-wip/part-pol6A..D.ts (the pol6A/B/C/D
 * prefix law keeps every helper unique); the engines v-pol6A/B.ts, the
 * orchestrator-built chapter verifier scripts/verify-pol-ch06.ts and
 * pin_check_pol601.py (95/95 GREEN pre-prose) carry the gate. The quiz keys
 * [0,1,0,4,3]/[0,2,3,0,4]/[0,4,1,1,2]/[1,0,4,0,3] are library-fresh against
 * the live 773-key census and pairwise-distinct (min spread 4). The
 * amendment census is dated honestly: 107 acts as of 2026-12-25 (the 106th
 * commenced 16 April 2026; the 107th assented 12 December 2026).
 *
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */''')
merged.extend(bodies)
merged.append(f'''
export const chapter6: Chapter = {{
  number: 6,
  slug: 'the-indian-constitution',
  title: 'The Indian Constitution',
  summary: '{SUMMARY}',
  status: 'complete',
  lessons: [lessonPol601, lessonPol602, lessonPol603, lessonPol604],
}}
''')

ch_src = '\n'.join(merged)
CH.write_text(ch_src, encoding='utf-8')
print(f'wrote {CH} ({len(ch_src)} chars)')

# ---------------------------------------------------------------- book.ts swap
book = BOOK.read_text(encoding='utf-8')

# 1. add the chapter6 import
assert "import { chapter5 } from './ch-05'" in book
if "import { chapter6 } from './ch-06'" not in book:
    book = book.replace(
        "import { chapter5 } from './ch-05'",
        "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'",
        1,
    )
book = book.replace("import { chapter6 } from './ch-06'\nimport { chapter6 } from './ch-06'",
                    "import { chapter6 } from './ch-06'")

# 2. replace the inline planned ch.6 object (with its debris plannedLessons title) with the import
pat = re.compile(
    r"  \{\n    number: 6,\n    slug: 'the-indian-constitution',[\s\S]*?\n    plannedLessons: \[[\s\S]*?\n    \],\n  \},",
)
m = pat.search(book)
if m:
    book = book[:m.start()] + '  chapter6,' + book[m.end():]
else:
    assert '  chapter6,' in book, 'neither planned ch.6 nor chapter6 import found'

# 3. update the STATUS header comment
book = re.sub(
    r"\+ ch\.5\n \* 'Constitutions and Institutions' COMPLETE 3/3 \(RUN 36, the ALL-SUBJECTS\n \* rotation slot 6's fifth visit\)\. Chapters 6-10 planned\.",
    "+ ch.5 'Constitutions and Institutions' COMPLETE 3/3 (RUN 36) and ch.6\n * 'The Indian Constitution' COMPLETE 4/4 (RUN 48, 2026-12-25, the ALL-SUBJECTS\n * rotation slot 6's sixth visit). Chapters 7-10 planned.",
    book,
)
if 'RUN 48' not in book:
    # robust fallback: find the STATUS line mentioning ch.5 COMPLETE 3/3
    book = re.sub(
        r"\(RUN 36, the ALL-SUBJECTS\s*\n\s*\*\s*rotation slot 6's fifth visit\)\. Chapters 6-10 planned\.",
        "(RUN 36) and ch.6 'The Indian Constitution' COMPLETE 4/4 (RUN 48, 2026-12-25, the ALL-SUBJECTS rotation slot 6's sixth visit). Chapters 7-10 planned.",
        book,
    )
assert 'RUN 48' in book, 'the STATUS header update failed'

BOOK.write_text(book, encoding='utf-8')
print(f'wrote {BOOK}')

# ---------------------------------------------------------------- asserts
assert book.count('chapter6,') == 1, book.count('chapter6,')
assert "slug: 'the-indian-constitution'" not in book  # the planned inline is gone
assert book.count('plannedLessons: [') == 4  # chapters 7-10 planned (4 remain)
assert 'Pedagogy, Andragogy' not in book, 'the debris title must be gone'
assert 'chapter6' in book.split('const chapters')[1]
print('book.ts asserts PASS: chapter6 seated, debris title removed, 4 planned chapters remain (7-10)')
