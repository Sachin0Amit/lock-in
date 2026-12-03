#!/usr/bin/env python3
"""assemble_cs19.py — CS RUN 19 chapter assembler: the STAGED close of DLD
ch.2 'Boolean Algebra and Logic Gates' (seats 2.1 + 2.2 shipped whole;
2.3 (parts a/b banked), 2.4 (part a banked) and 2.R deferred to the next
fire under the time-budget law — the RUN 16 staged-close precedent).
Concatenates the part files into
src/data/library/books/computer-science/digital-logic-design/ch-02.ts,
appends the two Lesson exports + the chapter2 export, and patches book.ts
(import chapter2, chapters array, ch.2 plannedLessons -> the two remaining
titles, ch.2 status in-progress). Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch02-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/digital-logic-design'

PARTS_21 = ['part-dld21-a.ts', 'part-dld21-b.ts', 'part-dld21-c.ts']
PARTS_22 = ['part-dld22-a.ts', 'part-dld22-b.ts', 'part-dld22-c.ts']

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 2 "Boolean Algebra and Logic Gates"
 * (STAGED close by the CS RUN 19 swarm, 2026-12-03, under the
 * whole-chapter cadence: seats 2.1 'The Axioms of Boolean Algebra'
 * (V-DLD21, key [1,3,4,2,0]) and 2.2 'Theorems and the Duality Craft'
 * (V-DLD22, key [0,1,3,4,2]) shipped whole; seats 2.3 'Canonical and
 * Standard Forms' (parts a/b banked in docs/research/dld-ch02-wip),
 * 2.4 'The Gate Census and the IC Families' (part a banked) and 2.R
 * 'Unit 2 Completion Review' ride the next fire under the time-budget
 * law - the RUN 16 staged-close precedent; the gateway's empty-response
 * wall + a sandbox recycle consumed the budget).
 *
 * PROVENANCE: ground = the RUN 19 reference scans banked under citation
 * keys `cs-dld-mano-ch2` (Mano, Digital Logic and Computer Design, ch.2 -
 * Drive cs-14, real book) and `cs-dld-nptel-ds` (NPTEL Digital Systems
 * 106108099, Modules 2-3, internet) - both logged in
 * docs/project/SOURCE_LOG.md. STUDY-NEVER-REPRODUCE absolute: every
 * roster, figure, quiz item and exercise below is OUR OWN, engine-pinned
 * in scripts/pins_dld2.py (brute-force + exhaustive truth-table
 * verification) and closed by the Z census (scripts/verify-cs-book2-ch02.ts).
 */

'''

LESSONS = '''// ---------------------------------------------------------------------------
// Lesson exports (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson21: Lesson = {
  id: 'dld-boolean-algebra-axioms',
  number: '2.1',
  title: 'The Axioms of Boolean Algebra',
  concepts: ['algebraic structure', 'Huntington postulates', 'two-valued Boolean algebra', 'operator tables', 'duality preview', 'operator precedence', 'the 2^(2^n) function census'],
  objectives: ['state the six Huntington postulates as pairs and verify them on B={0,1}', 'evaluate Boolean expressions with the precedence discipline', 'explain why Boolean algebra is not ordinary algebra'],
  prerequisites: ['dld-digital-electronics-analog-digital-circuits'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks21a, ...blocks21b, ...blocks21c],
}

export const lesson22: Lesson = {
  id: 'dld-boolean-theorems-duality',
  number: '2.2',
  title: 'Theorems and the Duality Craft',
  concepts: ['the theorem ladder T1-T6', 'duality principle', 'perfect induction', 'algebraic simplification', 'consensus theorem', 'complement of a function', 'De Morgan generalized', 'literal minimization'],
  objectives: ['prove theorems by perfect induction and by algebra', 'take the dual of any expression', 'complement a function via De Morgan', 'simplify expressions by the absorption-consensus family'],
  prerequisites: ['dld-boolean-algebra-axioms'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks22a, ...blocks22b, ...blocks22c],
}

export const chapter2: Chapter = {
  number: 2,
  slug: 'boolean-algebra-and-logic-gates',
  title: 'Boolean Algebra and Logic Gates',
  summary:
    'Switching algebra from the axioms (Huntington\\u2019s postulates priced on example circuits), the basic theorems and the duality craft, Boolean functions and their truth tables, canonical and standard forms (minterms and maxterms — the exact vocabulary the Minimization chapter weaponizes), the gate census from AND/OR/NOT to XOR, and the IC families\\u2019 real-world behaviour.',
  status: 'in-progress',
  lessons: [
    lesson21, lesson22,
  ],
  plannedLessons: [
    'Canonical and Standard Forms',
    'The Gate Census and the IC Families',
  ],
}
'''

def strip_imports(src: str) -> str:
    # part files import the Block type; the assembled file imports it in the header
    src = src.replace("import type { Block } from '../../../src/data/library/types'\n", '')
    src = src.replace("import type { Block } from '../../../types'\n", '')
    return src.strip() + '\n'

def main() -> None:
    chunks = [HEADER]
    for label, parts in (('SEAT 2.1', PARTS_21), ('SEAT 2.2', PARTS_22)):
        chunks.append(f'// ==================== {label} ====================\n\n')
        for p in parts:
            src = (WIP / p).read_text()
            chunks.append(f'// ----- {p} -----\n')
            chunks.append(strip_imports(src))
            chunks.append('\n')
    chunks.append(LESSONS)
    out = BOOK / 'ch-02.ts'
    out.write_text(''.join(chunks))
    print(f'wrote {out} ({out.stat().st_size:,} bytes)')

    # patch book.ts
    bt = (BOOK / 'book.ts').read_text()
    if "import { chapter2 } from './ch-02'" not in bt:
        bt = bt.replace("import { chapter1 } from './ch-01'",
                        "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'")
    bt = bt.replace('const chapters: Chapter[] = [\n  chapter1,',
                    'const chapters: Chapter[] = [\n  chapter1,\n  chapter2,')
    # ch.2: plannedLessons trimmed to the two remaining, status in-progress
    ch2_old = """    number: 2,
    slug: 'boolean-algebra-and-logic-gates',
    title: 'Boolean Algebra and Logic Gates',"""
    assert ch2_old in bt, 'ch.2 block not found in book.ts'
    # replace the ch.2 plannedLessons + status block (the first occurrence after the ch.2 header)
    i = bt.find("slug: 'boolean-algebra-and-logic-gates'")
    j = bt.find("status: 'planned',\n    lessons: [],", i)
    assert j > 0, 'ch.2 status/lessons block not found'
    bt = bt[:j] + "status: 'in-progress',\n    lessons: chapter2.lessons,\n    plannedLessons: [\n      'Canonical and Standard Forms',\n      'The Gate Census and the IC Families',\n    ]," + bt[j + len("status: 'planned',\n    lessons: [],"):]
    (BOOK / 'book.ts').write_text(bt)
    print('book.ts patched: chapter2 imported + wired, ch.2 staged in-progress')

if __name__ == '__main__':
    main()
