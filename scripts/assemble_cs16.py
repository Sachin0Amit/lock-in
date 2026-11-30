#!/usr/bin/env python3
"""assemble_cs16.py — CS RUN 16 chapter assembler (the assemble_cs15.py
pattern, adapted for the staged first close of DLD ch.1 'Binary Systems').
Concatenates the self-namespaced seat part files (three chunks per seat:
a/b/c written by swarm agents + orchestrator-solo under the gateway-wall
doctrine) into src/data/library/books/computer-science/digital-logic-design/
ch-01.ts, swaps chapter 1 into book.ts (status 'in-progress', four lessons
shipped, three plannedLessons honestly retained for the staged seats
1.5-1.7), and flips the BOOK status to 'in-progress' with a refreshed
STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dld-ch01-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/digital-logic-design'

SEATS = [
    ('11', 'blocks11a', 'blocks11b', 'blocks11c', 'lesson11', 'dld-why-two-levels', '1.1',
     'The Digital Idea: Why Two Levels',
     ['two-level signals', 'noise margin', 'the 2^n ladder', 'bits per decimal digit', 'ADC resolution', 'binary vs decimal wires', 'the digital idea'],
     ['explain why hardware prices two distinguishable levels over ten', 'compute state counts, margins and ADC resolution', 'state the founding trade: wires spent for certainty'],
     None,
     ['cs-dld-mano-ch1', 'cs-dld-gate-s2']),
    ('12', 'blocks12a', 'blocks12b', 'blocks12c', 'lesson12', 'dld-number-base-conversions', '1.2',
     'Number Base Conversions: the Honest Craft',
     ['positional notation', 'the division ladder', 'the multiplication ladder', 'octal and hex grouping', 'base-r conversion', 'check-back verification'],
     ['convert integers and fractions between bases 2, 8, 10, 16 and general r', 'use octal/hex as lossless binary compression', 'verify every conversion by the check-back'],
     ['dld-why-two-levels'],
     ['cs-dld-mano-ch1', 'cs-dld-gate-s2']),
    ('13', 'blocks13a', 'blocks13b', 'blocks13c', 'lesson13', 'dld-complements-and-signed-representation', '1.3',
     'Complements and Signed Representation',
     ["r's and (r-1)'s complements", "two's-complement subtraction", 'TMin/TMax/UMax ranges', 'three signed encodings', 'sign extension', 'overflow detection'],
     ['compute complements in any base and subtract by adding', 'read signed and unsigned bytes honestly', 'detect overflow by its signature'],
     ['dld-number-base-conversions'],
     ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2']),
    ('14', 'blocks14a', 'blocks14b', 'blocks14c', 'lesson14', 'dld-floating-point-fraction-and-exponent', '1.4',
     'Floating-Point: the Fraction and the Exponent',
     ['IEEE 754 fields', 'bias 127/1023', 'normalization', 'machine epsilon', 'the 0.1+0.2 witness', 'exactness ceilings 2^24/2^53', 'subnormals'],
     ['encode and decode IEEE 754 singles by hand', 'state epsilon and the integer exactness ceilings', 'read the 0.1+0.2 residue honestly'],
     ['dld-complements-and-signed-representation'],
     ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-ieee754']),
]

CHAPTER_SUMMARY = ("The digital idea: why two levels price better than ten. Binary numbers and base conversions (the honest craft, cross-referenced to "
                   "Arithmetic and Number Systems), octal and hexadecimal as compression of binary, complements and signed representation with fixed-point "
                   "pricing, floating-point representation (the fraction and the exponent - the IEEE 754 guard bits cross-referenced to Computer "
                   "Organization and Architecture's arithmetic chapter), binary codes (BCD, Gray, excess-3), error detection and correction codes (parity "
                   "and the Hamming distance priced - COA grows it onto memory), and storage registers - the medium the whole shelf is written in.")

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 1 "Binary Systems" (STAGED CLOSE by the
 * CS RUN 16 swarm, 2026-12-01, under the whole-chapter cadence with the
 * staged-seats amendment: the run's first four seats shipped whole and the
 * remaining three planned lessons + the unit review ride the next fires of
 * the same night). Seats shipped whole: 1.1 'The Digital Idea: Why Two
 * Levels' (V-DLD11, key [2,4,1,0,3]), 1.2 'Number Base Conversions: the
 * Honest Craft' (V-DLD12, [2,4,0,1,3]), 1.3 'Complements and Signed
 * Representation' (V-DLD13, [0,2,4,3,1]), 1.4 'Floating-Point: the
 * Fraction and the Exponent' (V-DLD14, [3,0,1,4,2]) - quiz keys pairwise
 * distinct and disjoint from the CF book's 38-key census. Seats 1.5-1.7
 * + 1.R deferred honestly under the time budget + the gateway
 * empty-response wall (7 of 12 swarm launches died empty; the orchestrator
 * finished the stranded chunks solo per the LANG RUN 1 micro-chunk
 * doctrine) - never thinned, never half-gated.
 *
 * PROVENANCE: ground = the RUN 16 reference scans banked under citation
 * keys `cs-dld-mano-ch1` (Mano, Digital Logic and Computer Design, ch.1 -
 * Drive cs-14, real book), `cs-dld-csapp-ch2` (Bryant & O'Hallaron,
 * Computer Systems: A Programmer's Perspective 3e, ch.2 - Drive cs-09,
 * real book), `cs-dld-gate-s2` (GATE CS syllabus, Digital Logic section),
 * `cs-dld-ieee754` (IEEE 754-2019 standard reference) - all logged in
 * docs/project/SOURCE_LOG.md. STUDY-NEVER-REPRODUCE absolute: every
 * roster, figure, quiz item and exercise below is OUR OWN, engine-pinned
 * in scripts/pins_dld1.py (the brute-force pin table) and closed by the
 * Z census (scripts/verify-cs-book2-ch01.ts).
 */
"""

FOOTER = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'binary-systems',
  title: 'Binary Systems',
  summary: 'SUMMARY_PLACEHOLDER',
  status: 'in-progress',
  lessons: [
    lesson11, lesson12, lesson13, lesson14,
  ],
  plannedLessons: [
    'Error Detection and Correction: Parity, Hamming',
    'Binary Codes and Storage Registers',
    'Digital Electronics: Analog and Digital Circuits',
    'Unit 1 Completion Review',
  ],
}
"""


def main() -> None:
    # ---- read + validate seat parts ----
    parts = {}
    for suffix, a, b, c, lesson, *_r in SEATS:
        texts = [(WIP / f'part-dld{suffix}-{x}.ts').read_text() for x in 'abc']
        for t, name in zip(texts, 'abc'):
            t2 = re.sub(r"^import type \{ Block \} from '\.\./\.\./\.\./src/data/library/types'\n", '', t, count=1, flags=re.M)
            assert "from '../../../src/data/library/types'" not in t2, f'part-dld{suffix}-{name}: unexpected extra types import'
            assert f'export const {a if name == "a" else (b if name == "b" else c)}' in t2, f'part-dld{suffix}-{name}: missing export'
            parts[(suffix, name)] = t2.rstrip() + '\n'

    # ---- build the chapter file ----
    lesson_objs = []
    for suffix, a, b, c, lesson, lid, num, title, concepts, objectives, prereqs, sources in SEATS:
        meta = []
        meta.append(f'  id: {lid!r},'.replace("'", "'"))
        meta.append(f"  number: '{num}',")
        meta.append(f"  title: '{title}',")
        meta.append(f'  concepts: {json_list(concepts)},')
        meta.append(f'  objectives: {json_list(objectives)},')
        if prereqs:
            meta.append(f'  prerequisites: {json_list(prereqs)},')
        meta.append(f'  sources: {json_list(sources)},')
        meta.append(f'  blocks: [...{a}, ...{b}, ...{c}],')
        lesson_objs.append(f'export const {lesson}: Lesson = {{\n' + '\n'.join(meta) + '\n}\n')

    body = '\n'.join(parts[(s, 'a')] for s in ['11', '12', '13', '14']) + '\n' + \
           '\n'.join(parts[(s, 'b')] for s in ['11', '12', '13', '14']) + '\n' + \
           '\n'.join(parts[(s, 'c')] for s in ['11', '12', '13', '14']) + '\n'
    lessons_block = '\n'.join(lesson_objs)
    footer = FOOTER.replace('SUMMARY_PLACEHOLDER', CHAPTER_SUMMARY.replace("'", "\\'"))
    ch01 = HEADER + '\n' + body + '\n' + lessons_block + footer
    (BOOK / 'ch-01.ts').write_text(ch01)

    # ---- book.ts swap ----
    bt = (BOOK / 'book.ts').read_text()
    if "import { chapter1 } from './ch-01'" not in bt:
        assert "import type { Book, Chapter } from '../../../types'" in bt
        bt = bt.replace("import type { Book, Chapter } from '../../../types'",
                        "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'", 1)
    # replace the planned chapter-1 object with a reference (re-run-safe)
    if re.search(r'^  chapter1,$', bt, re.M):
        pass  # already swapped
    else:
        m = re.search(r'  \{\n    number: 1,\n    slug: \'binary-systems\'.*?\n  \},\n', bt, re.S)
        assert m, 'planned chapter-1 object not found'
        bt = bt[:m.start()] + '  chapter1,\n' + bt[m.end():]
    # book status (re-run-safe: anchor to the book literal's accent line)
    bt = bt.replace("  status: 'planned',\n  accent: ['#b91c1c', '#7f1d1d'],",
                    "  status: 'in-progress',\n  accent: ['#b91c1c', '#7f1d1d'],")
    if 'IN-PROGRESS (CS RUN 16' not in bt:
        bt = re.sub(r' \* STATUS: PLANNED[^\n]*\n', " * STATUS: IN-PROGRESS (CS RUN 16, 2026-12-01) - ch.1 staged close\n"
                   " *   4/8 seats shipped (1.1-1.4); seats 1.5-1.7 + 1.R ride the next\n"
                   " *   fires; computer-fundamentals is COMPLETE (CS shelf book #1).\n", bt, count=1)
    (BOOK / 'book.ts').write_text(bt)
    print('assembled ch-01.ts + book.ts swap OK')


def json_list(items):
    inner = ', '.join("'" + i.replace("'", "\\'") + "'" for i in items)
    return '[' + inner + ']'


if __name__ == '__main__':
    main()
