#!/usr/bin/env python3
"""assemble_hin5.py — the EXAM-GAP RUN 47 CLOSE assembler for the LockIn
Library repo. CLOSES hindi (languages shelf) chapter 5 "The Vocabulary's
Registers" COMPLETE (5 of 5 planned chapters → the first four were closed by
runs 14/18/23/35; this file closes ch.5): 5.1 (hin-three-storey-house, key
23100), 5.2 (hin-modern-citizenship-line, key 21401), 5.3
(hin-idioms-proverbs-census, key 14022), 5.4 (hin-gender-memory-method, key
24043). Builds ch-05.ts from the four wip parts (per-part prefixes hin5A/B/C/D
prevent collisions; the shared `import type` lines are deduped), sets the
chapter tail complete with plannedLessons [], rebuilds book.ts (the inline
planned ch.5 object replaced by the chapter5 import, the STATUS header
updated), and asserts the shape at the end.

Run:  cd /home/z/my-project && python3 scripts/assemble_hin5.py
"""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/hindi-ch05-wip'
CH = ROOT / 'src/data/library/books/languages/hindi/ch-05.ts'
BOOK = ROOT / 'src/data/library/books/languages/hindi/book.ts'

PARTS = [
    ('part-hin501.ts', 'lessonHin501'),
    ('part-hin502.ts', 'lessonHin502'),
    ('part-hin503.ts', 'lessonHin503'),
    ('part-hin504.ts', 'lessonHin504'),
]

SUMMARY = (
    "The three-storey house: the tadbhava floor (the inherited words\u2019 natural speech \u2014 the deshaja and the tadbhava\u2019s everyday register); "
    "the tatsama floor (the Sanskrit\u2019s direct loans \u2014 the formal and the literary register, the government\u2019s rajbhasha register\u2019s core); "
    "the persianate-ara floor (the Urdu-line\u2019s Khari Boli partner \u2014 the adab, the shauq, the dushman register priced as the shared Hindustani inheritance); "
    "the modern floor (the English loans\u2019 Hindi citizenship \u2014 the naturalised vs the code-mix\u2019s line priced honestly); "
    "the synonyms\u2019 craft (the shabdarth\u2019s fine pairs \u2014 the ghar-ghata, the dekhaa-darshan registers); "
    "the idioms and proverbs\u2019 census (the muhaavare and the lokoktiyan\u2019s frequency-ranked set); "
    "and the word\u2019s gender memory method."
)

# ---------------------------------------------------------------- gather
bodies = []
for fname, export in PARTS:
    text = (WIP / fname).read_text(encoding='utf-8')
    # strip the Lesson type import (ch-05.ts imports it once at the top)
    text = re.sub(r"import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", '', text)
    assert f'export const {export}' in text, fname
    bodies.append(text)

header = f'''import type {{ Lesson }} from '../../../src/data/library/types'
import {{ lessonHin501 }} from './parts-hin5/part-hin501'
'''
# NOTE: the final ch-05.ts is SELF-CONTAINED (the parts are inlined) — the
# book imports only ch-05. Build the merged file:
merged = []
merged.append('''import type { Lesson } from '../../../src/data/library/types'

/**
 * Hindi — chapter 5 — "The Vocabulary's Registers" — CLOSED COMPLETE 4 of 4
 * (hin-three-storey-house, hin-modern-citizenship-line,
 * hin-idioms-proverbs-census, hin-gender-memory-method; closed by the
 * EXAM-GAP LANE RUN 47, 2026-12-24 — the ALL-SUBJECTS rotation, slot 5
 * languages' fifth visit, the book re-derived from english ch.4 per the
 * lang-lane collision check). The four seat parts are INLINED here from
 * docs/research/hindi-ch05-wip/part-hin501..504.ts (the hin5A/B/C/D prefix
 * law keeps every helper unique); the engines v-hin501..504.ts and
 * pin_check_hin501.py (42/42 GREEN pre-prose) live in the same wip dir.
 *
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */
''')
merged.extend(bodies)
merged.append(f'''
export const chapter5: Chapter = {{
  number: 5,
  slug: 'vocabulary-registers',
  title: 'The Vocabulary\\u2019s Registers',
  summary: '{SUMMARY}',
  status: 'complete',
  lessons: [lessonHin501, lessonHin502, lessonHin503, lessonHin504],
}}
''')

# ch-05.ts must import the Chapter type too (book.ts's chapters do)
ch_src = '\n'.join(merged)
ch_src = ch_src.replace(
    "import type { Lesson } from '../../../src/data/library/types'",
    "import type { Chapter, Lesson } from '../../../types'",
    1,
)
CH.write_text(ch_src, encoding='utf-8')
print(f'wrote {CH} ({len(ch_src)} chars)')

# ---------------------------------------------------------------- book.ts swap
book = BOOK.read_text(encoding='utf-8')

# 1. add the chapter5 import (keep the existing import block's shape)
assert "import { chapter4 } from './ch-04'" in book
if "import { chapter5 } from './ch-05'" not in book:
    book = book.replace(
        "import { chapter4 } from './ch-04'",
        "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'",
        1,
    )
# dedupe any accidental double import
book = book.replace("import { chapter5 } from './ch-05'\nimport { chapter5 } from './ch-05'",
                    "import { chapter5 } from './ch-05'")

# 2. replace the inline planned ch.5 object with the chapter5 import (idempotent)
pat = re.compile(
    r"  \{\n    number: 5,\n    slug: 'vocabulary-registers',[\s\S]*?\n    plannedLessons: \[[\s\S]*?\n    \],\n  \},",
)
m = pat.search(book)
if m:
    book = book[:m.start()] + '  chapter5,' + book[m.end():]
else:
    assert '  chapter5,' in book, 'neither planned ch.5 nor chapter5 import found'

# 3. update the STATUS header
book = book.replace(
    "ch.4 'The Sentence\\u2019s Craft' COMPLETE\n * (4 written lessons, run 35); chapters 5-9 planned.",
    "ch.4 'The Sentence\\u2019s Craft' COMPLETE\n * (4 written lessons, run 35) and ch.5 'The Vocabulary\\u2019s\n * Registers' COMPLETE (4 written lessons, exam-gap RUN 47); chapters 6-9 planned.",
)
if 'exam-gap RUN 47' not in book:
    # the header text may have escaped-u variants; do a robust fallback
    book = re.sub(
        r"\(4 written lessons, run 35\); chapters 5-9 planned\.",
        "(4 written lessons, run 35) and ch.5 'The Vocabulary\\u2019s Registers' COMPLETE (4 written lessons, exam-gap RUN 47); chapters 6-9 planned.",
        book,
    )

BOOK.write_text(book, encoding='utf-8')
print(f'wrote {BOOK}')

# ---------------------------------------------------------------- asserts
assert book.count('chapter5,') == 1
assert 'slug: \'vocabulary-registers\'' not in book  # the planned inline is gone
assert book.count('plannedLessons: [') == 4  # chapters 6-9 planned (4 remaining)
assert 'chapter5' in book.split('const chapters')[1]
print('book.ts asserts PASS: chapter5 seated, 4 planned chapters remain (6-9)')

# word-count sanity via a quick scan (the verifier does the honest count)
dev = len(re.findall(r'[\u0900-\u097F]', ch_src))
print(f'Devanagari codepoints in ch-05.ts: {dev}')
assert dev > 3000
print('ASSEMBLE COMPLETE')
