#!/usr/bin/env python3
"""assemble_cs19.py — CS chapter assembler for DLD ch.2 'Boolean Algebra and
Logic Gates'. RUN 19 shipped the staged close (seats 2.1 + 2.2); RUN 20 extends
it to the FULL close (5 seats: 2.1, 2.2, 2.3, 2.4, 2.R), concatenating all
fifteen part files into src/data/library/books/computer-science/
digital-logic-design/ch-02.ts with the five Lesson exports + the chapter2
export (status complete, plannedLessons emptied). book.ts needs no edit (the
chapter2 import + chapters wiring already landed in RUN 19; the object itself
carries status/plannedLessons). Re-run-safe."""
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch02-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/digital-logic-design'

PARTS_21 = ['part-dld21-a.ts', 'part-dld21-b.ts', 'part-dld21-c.ts']
PARTS_22 = ['part-dld22-a.ts', 'part-dld22-b.ts', 'part-dld22-c.ts']
PARTS_23 = ['part-dld23-a.ts', 'part-dld23-b.ts', 'part-dld23-c.ts']
PARTS_24 = ['part-dld24-a.ts', 'part-dld24-b.ts', 'part-dld24-c.ts']
PARTS_2R = ['part-dld2R-a.ts', 'part-dld2R-b.ts', 'part-dld2R-c.ts']

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 2 "Boolean Algebra and Logic Gates"
 * (FULL close: RUN 19 staged 2.1 + 2.2; RUN 20, 2026-12-03, shipped the
 * remainder under the whole-chapter cadence - seats 2.3 'Canonical and
 * Standard Forms' (V-DLD23, key [2,4,0,1,3]), 2.4 'The Gate Census and the
 * IC Families' (V-DLD24, key [2,1,4,0,3]) and 2.R 'Unit 2 Completion
 * Review' (V-DLD2R, key [0,2,1,4,3]); the seat 2.3-c part was written
 * orchestrator-solo after four agent deaths, 2.4-b/c and 2.R-a/b/c by the
 * RUN 20 micro-chunk swarm, one agent per part).
 *
 * PROVENANCE: ground = the RUN 19 reference scans banked under citation
 * keys `cs-dld-mano-ch2` (Mano, Digital Logic and Computer Design, ch.2 -
 * Drive cs-14, real book) and `cs-dld-nptel-ds` (NPTEL Digital Systems
 * 106108099, Modules 2-3, internet) - both logged in
 * docs/project/SOURCE_LOG.md. STUDY-NEVER-REPRODUCE absolute: every
 * roster, figure, quiz item and exercise below is OUR OWN, engine-pinned
 * in scripts/pins_dld2.py + scripts/verify-wip-cs20.ts (brute-force +
 * exhaustive truth-table verification) and closed by the Z census
 * (scripts/verify-cs-book2-ch02.ts).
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

export const lesson23: Lesson = {
  id: 'dld-canonical-standard-forms',
  number: '2.3',
  title: 'Canonical and Standard Forms',
  concepts: ['minterm', 'maxterm', 'the m_i = M_i\\u2019 bridge', 'canonical SOP \\u03a3', 'canonical POS \\u03a0', 'conversion between canonical forms', 'standard (reduced) forms', 'the expansion law', 'two-level implementation preview', 'gate-input cost'],
  objectives: ['build the minterm/maxterm census for three variables', 'read canonical forms straight off a truth table', 'convert \\u03a3-\\u03a0 and expand standard forms to canonical', 'price a form in literals and gate inputs'],
  prerequisites: ['dld-boolean-theorems-duality'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks23a, ...blocks23b, ...blocks23c],
}

export const lesson24: Lesson = {
  id: 'dld-gate-census-ic-families',
  number: '2.4',
  title: 'The Gate Census and the IC Families',
  concepts: ['the 16 two-variable functions census', 'the gate family AND/OR/NOT/buffer/NAND/NOR/XOR/XNOR', 'NAND universality', 'NOR universality', 'the 4-NAND XOR', 'XOR identities and parity', 'positive vs negative logic', 'TTL/ECL/CMOS IC families', 'series designations'],
  objectives: ['census the 16 two-variable functions and name the 8 binary operators', 'verify NAND and NOR universality by construction', 'use the XOR identities and the parity extension', 'read the IC families\\u2019 typical values honestly'],
  prerequisites: ['dld-canonical-standard-forms'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks24a, ...blocks24b, ...blocks24c],
}

export const lesson2R: Lesson = {
  id: 'dld-unit-2-completion-review',
  number: '2.R',
  title: 'Unit 2 Completion Review',
  concepts: ['the unit arc', 'cross-seat connections', 'review drills on the pinned witnesses', 'whole-unit self-test', 'the bridge to minimization'],
  objectives: ['recompute the flagship identities, forms and gate constructions cold', 'name the connection each seat feeds the next', 'pass a whole-unit self-test'],
  prerequisites: ['dld-boolean-algebra-axioms', 'dld-boolean-theorems-duality', 'dld-canonical-standard-forms', 'dld-gate-census-ic-families'],
  sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'],
  blocks: [...blocks2Ra, ...blocks2Rb, ...blocks2Rc],
}

export const chapter2: Chapter = {
  number: 2,
  slug: 'boolean-algebra-and-logic-gates',
  title: 'Boolean Algebra and Logic Gates',
  summary:
    'Switching algebra from the axioms (Huntington\\u2019s postulates priced on example circuits), the basic theorems and the duality craft, Boolean functions and their truth tables, canonical and standard forms (minterms and maxterms — the exact vocabulary the Minimization chapter weaponizes), the gate census from AND/OR/NOT to XOR, and the IC families\\u2019 real-world behaviour.',
  status: 'complete',
  lessons: [
    lesson21, lesson22, lesson23, lesson24, lesson2R,
  ],
  plannedLessons: [],
}
'''

def strip_imports(src: str) -> str:
    # part files import the Block type; the assembled file imports it in the header
    src = src.replace("import type { Block } from '../../../src/data/library/types'\n", '')
    src = src.replace("import type { Block } from '../../../types'\n", '')
    return src.strip() + '\n'

def main() -> None:
    chunks = [HEADER]
    for label, parts in (('SEAT 2.1', PARTS_21), ('SEAT 2.2', PARTS_22),
                         ('SEAT 2.3', PARTS_23), ('SEAT 2.4', PARTS_24),
                         ('SEAT 2.R', PARTS_2R)):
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

    # book.ts: RUN 19 already wired chapter2 (import + chapters entry); the
    # chapter2 object itself (in ch-02.ts) now carries status complete +
    # plannedLessons [] - verify the wiring is intact, patch nothing.
    bt = (BOOK / 'book.ts').read_text()
    assert "import { chapter2 } from './ch-02'" in bt, 'chapter2 import missing in book.ts'
    assert 'chapter2,' in bt, 'chapter2 not in the chapters array'
    print('book.ts verified: chapter2 imported + wired (no patch needed - status rides the object)')

if __name__ == '__main__':
    main()
