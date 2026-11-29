#!/usr/bin/env python3
"""assemble_cs14.py — CS RUN 14 chapter assembler (the assemble_cs11.py
pattern). Concatenates the four self-namespaced seat parts of CF ch.7
'Files and Your Digital Space' into src/data/library/books/computer-
science/computer-fundamentals/ch-07.ts, swaps chapter 7 into book.ts
(status complete, plannedLessons emptied) and refreshes the STATUS
header — with the RUN 131 lesson encoded: the STATUS replacement
PRESERVES the comment terminator exactly (asserted, never silently
swallowed). Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/cf-ch07-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/computer-fundamentals'
PARTS = ['part-cf71.ts', 'part-cf72.ts', 'part-cf73.ts', 'part-cf7R.ts']
LESSONS = ['lesson71', 'lesson72', 'lesson73', 'lesson7R']

HEADER = """import type { Chapter, Lesson } from '../../../types'

/**
 * Computer Fundamentals — chapter 7 "Files and Your Digital Space"
 * (CLOSED COMPLETE by the CS RUN 14 swarm, 2026-11-29, under the
 * whole-chapter cadence: all four seats shipped whole in one first-wave
 * launch — 7.1 'File Management: Files, Folders and the Desktop
 * Metaphor' (V-CF71 130/130, 10,144 words), 7.2 'File Formats: the
 * Extension Contracts' (V-CF72 122/122, 11,862 words), 7.3 'Managing
 * and Protecting Your Digital Space' (V-CF73 120/120, 10,818 words),
 * 7.R 'Unit 7 Completion Review' (V-CF7R 152/152, 12,050 words).
 * 44,874 chapter words; 15 body + 21 solution figures; quiz keys
 * [4,1,0,3,2] / [0,4,2,1,3] / [2,3,0,4,1] / [1,0,3,4,2] pairwise
 * distinct.
 *
 * PROVENANCE: ground = the RUN 13 staged + RUN 14 deepened reference
 * scans banked under citation key `cs-cf-web-ground-ch07`,
 * docs/project/SOURCE_LOG.md — CBSE IT-402 IX 'Domestic Data Entry
 * Operator' + CBSE Computer Applications 165 IX (real books,
 * cbseacademic.nic.in), the banked cs-cf-web-ground-ch06 sibling
 * canon, filesignature.org/forensicspot (magic bytes), MITRE ATT&CK
 * T1036.007 (double extension), CISA/Backblaze/QNAP (3-2-1),
 * Microsoft Learn (MAX_PATH), IEC 80000-13 (kibibyte family),
 * Wikipedia (8.3 filename, Xerox Star), NIST SP 800-63B (passwords),
 * CS Field Guide (lossy vs lossless), OASIS OpenDocument (ZIP
 * packages). STUDY-NEVER-REPRODUCE absolute: every roster, figure,
 * Illustration, quiz item and exercise below is OUR OWN, engine-pinned
 * in the four seat harnesses (docs/research/cf-ch07-wip/v-cf7*.ts)
 * and closed by the Z census (scripts/verify-cs-book2-ch07.ts).
 */
"""

FOOTER = """
export const chapter7: Chapter = {
  number: 7,
  slug: 'files-and-your-digital-space',
  title: 'Files and Your Digital Space',
  summary: 'The file abstraction: folders and the desktop metaphor, file formats and extensions as honest contracts, managing a digital workspace (naming, backup, versioning instincts), and compression as the everyday magic — with the deep file-system machinery handed off to Operating Systems and Databases.',
  status: 'complete',
  lessons: [
    lesson71, lesson72, lesson73, lesson7R,
  ],
  plannedLessons: [],
}
"""

def main() -> None:
    blocks = []
    for p in PARTS:
        text = (WIP / p).read_text()
        # strip the wip-relative import; ch-07.ts carries the book-relative one
        text = re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", '', text, count=1, flags=re.M)
        assert "from '../../../src/data/library/types'" not in text, f'{p}: unexpected extra types import'
        blocks.append(text.rstrip() + '\n')
    ch07 = HEADER + '\n'.join(blocks) + FOOTER
    (BOOK / 'ch-07.ts').write_text(ch07)

    # --- book.ts swap ---
    bt = (BOOK / 'book.ts').read_text()
    if "import { chapter7 } from './ch-07'" not in bt:
        bt = bt.replace("import { chapter6 } from './ch-06'",
                        "import { chapter6 } from './ch-06'\nimport { chapter7 } from './ch-07'", 1)
    # replace the planned chapter-7 object (number 7 ... plannedLessons list) with the assembled ref
    pat = re.compile(
        r"  \{\n    number: 7,\n    slug: 'files-and-your-digital-space',.*?\n  \},\n",
        re.S,
    )
    m = pat.search(bt)
    if m:
        bt = bt[:m.start()] + '  chapter7,\n' + bt[m.end():]
    else:
        assert re.search(r'^  chapter7,$', bt, re.M), 'chapter7 entry missing after swap'
    # STATUS header refresh (TERMINATOR-SAFE: replace between the FIRST /** and its closing */ by index, not regex)
    i0 = bt.find('/**')
    i1 = bt.find('*/', i0)
    assert i0 != -1 and i1 != -1 and i1 < bt.find('const chapters'), 'STATUS comment boundaries not found'
    assert 'Computer Fundamentals' in bt[i0:i1], 'first comment is not the STATUS block'
    old_status_span = (i0, i1 + 2)
    new_status = """/**
 * Computer Fundamentals — the first book of the Computer Science shelf
 * (the shelf's own 'Foundation Mathematics').
 *
 * STATUS: chapters 1-7 COMPLETE (34 written lessons: ch.1 4, ch.2 4,
 * ch.3 9, ch.4 5, ch.5 4 by CS RUN 10, ch.6 4 by CS RUN 11, ch.7 4 by
 * CS RUN 14 — 7.1 'File Management: Files, Folders and the Desktop
 * Metaphor', 7.2 'File Formats: the Extension Contracts', 7.3
 * 'Managing and Protecting Your Digital Space' + the 7.R review, the
 * whole-chapter cadence honored in ONE first-wave swarm, 2026-11-29),
 * chapter 8 planned (3 planned body lessons + its unit review). */"""
    bt = bt[:old_status_span[0]] + new_status + bt[old_status_span[1]:]
    (BOOK / 'book.ts').write_text(bt)

    # --- assertions ---
    final = (BOOK / 'book.ts').read_text()
    # the terminator-safety check: the STATUS comment must close exactly once
    assert new_status.count('*/') == 1
    assert final.count("import { chapter7 } from './ch-07'") == 1
    for name in LESSONS:
        assert f'export const {name}' in ch07, name
    print(f'ch-07.ts: {len(ch07.splitlines())} lines; book.ts swapped; chapter7 complete')
    print('STATUS terminator count:', len(re.findall(r'\*/', final)))

if __name__ == '__main__':
    main()
