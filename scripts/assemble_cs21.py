#!/usr/bin/env python3
"""assemble_cs21.py — CS chapter assembler for DLD ch.3 'Simplification of
Boolean Functions'. CS RUN 21 ships the staged open (seat 3.1 complete; seats
3.2, 3.3, 3.4, 3.R deferred to RUN 22 under the time-budget law after the
subagent gateway wall forced orchestrator-solo authoring). Concatenates the
three 3.1 part files into src/data/library/books/computer-science/
digital-logic-design/ch-03.ts with the lesson31 export + the chapter3 export
(status in-progress, plannedLessons carrying the four remaining titles).
book.ts: wire chapter3 import + chapters entry, keep the literal ch.3 object's
plannedLessons in sync (the literal is REPLACED by the import per the RUN 19
book-wiring law). Re-run-safe."""
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch03-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/digital-logic-design'

PARTS_31 = ['part-dld31-a.ts', 'part-dld31-b.ts', 'part-dld31-c.ts']

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 3 "Simplification of Boolean Functions"
 * (STAGED OPEN: CS RUN 21, 2026-12-03, shipped seat 3.1 'The Map Method:
 * Two and Three Variables' (V-DLD31, key [3,0,2,4,1]) complete - authored
 * orchestrator-solo after the subagent gateway wall (8 launch deaths);
 * seats 3.2, 3.3, 3.4 and 3.R ride RUN 22 per the time-budget law, with
 * their specs + the full pin engine + both reference extracts banked in
 * docs/research/dld-ch03-wip/).
 *
 * PROVENANCE: ground = the RUN 21 reference scans banked under citation
 * keys `cs-dld-mano-ch3` (Mano, Digital Logic and Computer Design, ch.3 -
 * Drive cs-14, real book; extract docs/research/dld-ch03-wip/mano-ch3-ref.txt,
 * PDF pages 78-115 = book pages 65-102) and `cs-dld-nptel-kmap-qm`
 * (NPTEL Digital Systems 106108099, Module 2 K-map + Quine-McCluskey
 * lectures, internet; extract docs/research/dld-ch03-wip/nptel-kmap-qm-ref.txt)
 * - both logged in docs/project/SOURCE_LOG.md. STUDY-NEVER-REPRODUCE
 * absolute: every roster, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_dld3.py (brute-force truth-table
 * verification, exhaustive pair/quad/octet censuses, full Quine-McCluskey
 * runs) and closed by the Z census (scripts/verify-cs-book2-ch03.ts).
 */

'''

LESSON31 = '''// ---------------------------------------------------------------------------
// Lesson export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson31: Lesson = {
  id: 'dld-map-method-two-three-vars',
  number: '3.1',
  title: 'The Map Method: Two and Three Variables',
  concepts: ['the map as a pictorial truth table', 'Veitch and Karnaugh history', 'Gray-coded adjacency', 'two-variable map', 'three-variable map and wraparound', 'pair/quad/octet readings', 'prime implicants on the map', 'essential prime implicants', 'the cyclic map'],
  objectives: ['translate any truth table or Sigma-list onto a two- or three-variable map', 'read legal groups and write the simplified product term', 'identify prime and essential prime implicants', 'recognize a cyclic map and break ties honestly'],
  prerequisites: ['dld-canonical-standard-forms', 'dld-boolean-theorems-duality'],
  sources: ['cs-dld-mano-ch3', 'cs-dld-nptel-kmap-qm'],
  blocks: [...blocks31a, ...blocks31b, ...blocks31c],
}

'''

CHAPTER = '''export const chapter3: Chapter = {
  number: 3,
  slug: 'simplification',
  title: 'Simplification of Boolean Functions',
  summary:
    'The map method (Karnaugh maps) from two variables to six, groupings and the prime-implicant reading, product-of-sums simplification, two-level NAND and NOR implementations, don\\u2019t-care conditions as honest engineering freedom, and the tabulation (Quine-McCluskey) method — the algorithm K-maps visualize.',
  status: 'in-progress',
  lessons: [
    lesson31,
  ],
  plannedLessons: [
    'Four-Variable Maps and Beyond',
    'NAND and NOR Implementation',
    'Don\\u2019t-Cares and the Tabulation Method',
    'Unit 3 Completion Review',
  ],
}
'''

def strip_import(text: str) -> str:
    lines = [l for l in text.splitlines() if not l.startswith('import type')]
    return '\n'.join(lines).strip() + '\n\n'

parts = ''
for name in PARTS_31:
    p = WIP / name
    parts += f'// ==================== seat 3.1 — {name} ====================\n\n'
    parts += strip_import(p.read_text())

out = HEADER + parts + LESSON31 + CHAPTER
target = BOOK / 'ch-03.ts'
target.write_text(out)
print(f'ch-03.ts written: {len(out):,} bytes')

# ---- book.ts wiring: import chapter3, replace the literal ch.3 object ----
book = BOOK / 'book.ts'
bt = book.read_text()
import re
m = re.search(r"(import \{ chapter2 \} from '[^']*')", bt)
if m and "chapter3" not in bt:
    bt = bt.replace(m.group(1), m.group(1) + "\nimport { chapter3 } from './ch-03'", 1)
elif not m and "chapter3" not in bt:
    raise SystemExit('chapter2 import line not found in book.ts')
# replace chapters entry
bt = bt.replace('  chapter2,\n  {\n    number: 3,', '  chapter2,\n  chapter3,\n  {\n    number: 4,')
book.write_text(bt)
print('book.ts wired: chapter3 imported + chapters entry replaced (planned literal removed)')
