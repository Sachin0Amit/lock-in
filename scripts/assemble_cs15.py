#!/usr/bin/env python3
"""assemble_cs15.py — CS RUN 15 chapter assembler (the assemble_cs14.py
pattern, promoted to the book-completing run). Concatenates the four
self-namespaced seat parts of CF ch.8 'The Synthesis and the Doorstep'
into src/data/library/books/computer-science/computer-fundamentals/ch-08.ts,
swaps chapter 8 into book.ts (status complete, plannedLessons emptied),
flips the BOOK status to 'complete' and refreshes the STATUS header — with
the RUN 131 lesson encoded: the STATUS replacement PRESERVES the comment
terminator exactly (asserted, never silently swallowed). Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/cf-ch08-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/computer-fundamentals'
PARTS = ['part-cf81.ts', 'part-cf82.ts', 'part-cf83.ts', 'part-cf8R.ts']
LESSONS = ['lesson81', 'lesson82', 'lesson83', 'lesson8R']

HEADER = """import type { Chapter, Lesson } from '../../../types'

/**
 * Computer Fundamentals — chapter 8 "The Synthesis and the Doorstep"
 * * (CLOSED COMPLETE by the CS RUN 15 swarm, 2026-11-29, under the
 * whole-chapter cadence — and with it the BOOK completes: 8/8 chapters,
 * 38 written lessons, the CS shelf's first book done). All four seats
 * shipped whole: 8.1 'Security Basics for Every User' (V-CF81 139/139,
 * 12,588 words), 8.2 'The Computer in Society: an Honest Look'
 * (V-CF82 149/149, 11,678 words), 8.3 'The Whole-Machine Map and the
 * Shelf Doorstep' (V-CF83 134/134, 12,801 words), 8.R 'Unit 8
 * Completion Review' (V-CF8R 167/167, 13,342 words). 50,409 chapter
 * words; 14 body + 21 solution figures; quiz keys [3,2,0,1,4] /
 * [0,4,3,2,1] / [2,1,0,4,3] / [1,3,4,0,2] pairwise distinct.
 *
 * PROVENANCE: ground = the RUN 15 reference scans banked under citation
 * key `cs-cf-web-ground-ch08`, docs/project/SOURCE_LOG.md — the banked
 * CBSE IT-402 IX + CBSE Computer Applications 165 IX + NCERT Class XI
 * IP ch.6 'Societal Impacts' (real books, cbseacademic.nic.in /
 * ncert.nic.in), APWG Phishing Activity Trends Q1-Q4 2024 + Q2 2025,
 * ITU Facts and Figures 2024 + 2025, Global E-waste Monitor 2024
 * (UNITAR/ITU), WEF Future of Jobs Report 2025, 'Attention Is All You
 * Need' (NeurIPS 2017) + the ChatGPT launch record, and the library's
 * own shipped chs 1-7 (the census witnesses the synthesis re-derives).
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration,
 * quiz item and exercise below is OUR OWN, engine-pinned in the four
 * seat harnesses (docs/research/cf-ch08-wip/v-cf8*.ts) and closed by
 * the Z census (scripts/verify-cs-book2-ch08.ts).
 */
"""

FOOTER = """
export const chapter8: Chapter = {
  number: 8,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
  summary: 'The closing synthesis: security basics every user must own (threats, passwords, backups — the theory lives in Cybersecurity), the computer in society (work, privacy, AI named honestly as the doorstep of the AI family), the whole-machine map from cycle to cloud, and the shelf\\'s roadmap — which door opens next for this reader.',
  status: 'complete',
  lessons: [
    lesson81, lesson82, lesson83, lesson8R,
  ],
  plannedLessons: [],
}
"""

def main() -> None:
    blocks = []
    for p in PARTS:
        text = (WIP / p).read_text()
        # strip the wip-relative import; ch-08.ts carries the book-relative one
        text = re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", '', text, count=1, flags=re.M)
        assert "from '../../../src/data/library/types'" not in text, f'{p}: unexpected extra types import'
        blocks.append(text.rstrip() + '\n')
    ch08 = HEADER + '\n'.join(blocks) + FOOTER
    (BOOK / 'ch-08.ts').write_text(ch08)

    # --- book.ts swap ---
    bt = (BOOK / 'book.ts').read_text()
    if "import { chapter8 } from './ch-08'" not in bt:
        bt = bt.replace("import { chapter7 } from './ch-07'",
                        "import { chapter7 } from './ch-07'\nimport { chapter8 } from './ch-08'", 1)
    # replace the planned chapter-8 object (number 8 ... plannedLessons list) with the assembled ref
    pat = re.compile(
        r"  \{\n    number: 8,\n    slug: 'the-synthesis-and-the-doorstep',.*?\n  \},\n",
        re.S,
    )
    m = pat.search(bt)
    if m:
        bt = bt[:m.start()] + '  chapter8,\n' + bt[m.end():]
    else:
        assert re.search(r'^  chapter8,$', bt, re.M), 'chapter8 entry missing after swap'
    # the BOOK completes with this chapter close (re-run-safe: already flipped)
    if bt.count("status: 'in-progress',") == 1:
        bt = bt.replace("status: 'in-progress',", "status: 'complete',", 1)
    else:
        assert "status: 'complete'," in bt, 'book status missing after flip'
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
 * STATUS: BOOK COMPLETE (CS RUN 15, 2026-11-29) — all 8 chapters, 38
 * written lessons (ch.1 4, ch.2 4, ch.3 9, ch.4 5, ch.5 4, ch.6 4,
 * ch.7 4, ch.8 4: 8.1 'Security Basics for Every User', 8.2 'The
 * Computer in Society: an Honest Look', 8.3 'The Whole-Machine Map and
 * the Shelf Doorstep' + the 8.R review, closed whole in ONE swarm —
 * the CS shelf's first book done; the next registry book is
 * digital-logic-design). */"""
    bt = bt[:old_status_span[0]] + new_status + bt[old_status_span[1]:]
    (BOOK / 'book.ts').write_text(bt)

    # --- assertions ---
    final = (BOOK / 'book.ts').read_text()
    # the terminator-safety check: the STATUS comment must close exactly once
    assert new_status.count('*/') == 1
    assert final.count("import { chapter8 } from './ch-08'") == 1
    assert "status: 'in-progress'" not in final, 'book status must be complete'
    for name in LESSONS:
        assert f'export const {name}' in ch08, name
    print(f'ch-08.ts: {len(ch08.splitlines())} lines; book.ts swapped; chapter8 complete; BOOK COMPLETE')
    print('STATUS terminator count:', len(re.findall(r'\*/', final)))

if __name__ == '__main__':
    main()
