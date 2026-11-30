#!/usr/bin/env python3
"""assemble_cs17.py — CS RUN 17 chapter assembler (the assemble_cs16.py
pattern, adapted for the FULL close of DLD ch.1 'Binary Systems' under
the whole-chapter cadence: all eight seats — 1.1-1.4 from RUN 16's staged
close + this run's 1.5, 1.6, 1.7, 1.R — concatenated into
src/data/library/books/computer-science/digital-logic-design/ch-01.ts;
plannedLessons empties ONLY on the full 8-seat close. Re-run-safe."""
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
    ('15', 'blocks15a', 'blocks15b', 'blocks15c', 'lesson15', 'dld-error-detection-and-correction', '1.5',
     'Error Detection and Correction: Parity, Hamming',
     ['parity even and odd', 'XOR as the parity computer', 'Hamming distance', 'the d >= t+1 and d >= 2t+1 laws', 'Hamming(7,4) construction', 'syndrome decoding', 'sphere-packing bound', 'reliability arithmetic'],
     ['compute even and odd parity for any byte', 'state and apply the two distance laws', 'build and decode Hamming(7,4) by the syndrome', 'price a code with the sphere-packing table'],
     ['dld-why-two-levels', 'dld-complements-and-signed-representation'],
     ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2']),
    ('16', 'blocks16a', 'blocks16b', 'blocks16c', 'lesson16', 'dld-binary-codes-and-storage-registers', '1.6',
     'Binary Codes and Storage Registers',
     ['weighted vs non-weighted codes', 'BCD 8421', 'the six invalid BCD words', 'BCD +6 correction', 'excess-3 self-complementing', 'Gray code single-step property', 'binary-Gray conversion', 'ASCII and UTF-8', 'register transfer'],
     ['encode and decode BCD, excess-3 and Gray by hand', 'apply the BCD +6 correction law', 'pack characters into a 32-bit register', 'explain what a register transfer copies'],
     ['dld-number-base-conversions', 'dld-complements-and-signed-representation'],
     ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2']),
    ('17', 'blocks17a', 'blocks17b', 'blocks17c', 'lesson17', 'dld-digital-electronics-analog-digital-circuits', '1.7',
     'Digital Electronics: Analog and Digital Circuits',
     ['transistors as switches', 'logic families TTL and CMOS', 'datasheet voltage levels', 'noise margins NM_L and NM_H', 'the six gate truth tables', 'clock period and propagation delay', 'fan-out and static power', 'family interfacing', 'the analog shadow'],
     ['read a logic-family datasheet and compute noise margins', 'reproduce the six canonical truth tables', 'price a gate-chain delay and a counter wrap', 'compare TTL and CMOS on fan-out and power'],
     ['dld-why-two-levels', 'dld-number-base-conversions'],
     ['cs-dld-mano-ch1', 'cs-dld-gate-s2', 'cs-dld-csapp-ch2']),
    ('1R', 'blocks1Ra', 'blocks1Rb', 'blocks1Rc', 'lesson1R', 'dld-unit-1-completion-review', '1.R',
     'Unit 1 Completion Review',
     ['the unit arc', 'cross-seat connections', 'review drills on the pinned witnesses', 'whole-unit self-test', 'the bridge to Boolean algebra'],
     ['recompute the flagship conversions, codes and circuits cold', 'name the connection each seat feeds the next', 'pass a whole-unit self-test'],
     ['dld-why-two-levels', 'dld-number-base-conversions', 'dld-complements-and-signed-representation', 'dld-floating-point-fraction-and-exponent', 'dld-error-detection-and-correction', 'dld-binary-codes-and-storage-registers', 'dld-digital-electronics-analog-digital-circuits'],
     ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2', 'cs-dld-ieee754']),
]

CHAPTER_SUMMARY = ("The digital idea: why two levels price better than ten. Binary numbers and base conversions (the honest craft, cross-referenced to "
                   "Arithmetic and Number Systems), octal and hexadecimal as compression of binary, complements and signed representation with fixed-point "
                   "pricing, floating-point representation (the fraction and the exponent - the IEEE 754 guard bits cross-referenced to Computer "
                   "Organization and Architecture's arithmetic chapter), error detection and correction (parity, Hamming distance, the (7,4) syndrome, "
                   "sphere-packing - COA grows it onto memory), binary codes (BCD and its +6 correction, excess-3, Gray, ASCII and UTF-8) and storage "
                   "registers, closing at the analog/digital boundary where the electronics floor meets Computer Organization's datapath.")

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Digital Logic Design - chapter 1 "Binary Systems" (FULL CLOSE by the
 * CS RUN 16+17 swarm, 2026-12-01, under the whole-chapter cadence: RUN 16
 * shipped the staged first half and RUN 17 completed the unit). All eight
 * seats shipped whole: 1.1 'The Digital Idea: Why Two Levels'
 * (V-DLD11, key [2,4,1,0,3]), 1.2 'Number Base Conversions: the Honest
 * Craft' (V-DLD12, [1,2,1,2,3]), 1.3 'Complements and Signed
 * Representation' (V-DLD13, [1,2,2,0,2]), 1.4 'Floating-Point: the
 * Fraction and the Exponent' (V-DLD14, [1,0,1,1,1]), 1.5 'Error Detection
 * and Correction: Parity, Hamming' (V-DLD15, [4,0,2,1,3]), 1.6 'Binary
 * Codes and Storage Registers' (V-DLD16, [0,3,4,2,1]), 1.7 'Digital
 * Electronics: Analog and Digital Circuits' (V-DLD17, [4,2,0,3,1]) and
 * 1.R 'Unit 1 Completion Review' (V-DLD1R, [3,4,1,0,2]) - quiz keys
 * pairwise distinct and disjoint from the CF book's 38-key census.
 *
 * PROVENANCE: ground = the RUN 16 reference scans banked under citation
 * keys `cs-dld-mano-ch1` (Mano, Digital Logic and Computer Design, ch.1 -
 * Drive cs-14, real book), `cs-dld-csapp-ch2` (Bryant & O'Hallaron,
 * Computer Systems: A Programmer's Perspective 3e, ch.2 - Drive cs-09,
 * real book), `cs-dld-gate-s2` (GATE CS syllabus, Digital Logic section),
 * `cs-dld-ieee754` (IEEE 754-2019 standard reference) - all logged in
 * docs/project/SOURCE_LOG.md; RUN 17's seats continue on the same banked
 * scans (the ledger economy). STUDY-NEVER-REPRODUCE absolute: every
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
  status: 'complete',
  lessons: [
    lesson11, lesson12, lesson13, lesson14, lesson15, lesson16, lesson17, lesson1R,
  ],
  plannedLessons: [],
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
            export_name = a if name == 'a' else (b if name == 'b' else c)
            assert f'export const {export_name}' in t2, f'part-dld{suffix}-{name}: missing export {export_name}'
            parts[(suffix, name)] = t2.rstrip() + '\n'

    # ---- build the chapter file ----
    lesson_objs = []
    for suffix, a, b, c, lesson, lid, num, title, concepts, objectives, prereqs, sources in SEATS:
        meta = []
        meta.append(f'  id: {lid!r},')
        meta.append(f"  number: '{num}',")
        meta.append(f"  title: '{title}',")
        meta.append(f'  concepts: {json_list(concepts)},')
        meta.append(f'  objectives: {json_list(objectives)},')
        if prereqs:
            meta.append(f'  prerequisites: {json_list(prereqs)},')
        meta.append(f'  sources: {json_list(sources)},')
        meta.append(f'  blocks: [...{a}, ...{b}, ...{c}],')
        lesson_objs.append(f'export const {lesson}: Lesson = {{\n' + '\n'.join(meta) + '\n}\n')

    order = ['11', '12', '13', '14', '15', '16', '17', '1R']
    body = '\n'.join(parts[(s, 'a')] for s in order) + '\n' + \
           '\n'.join(parts[(s, 'b')] for s in order) + '\n' + \
           '\n'.join(parts[(s, 'c')] for s in order) + '\n'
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
    # refresh the STATUS header to the RUN 17 full close (replace RUN 16's block if present)
    new_status = (" * STATUS: IN-PROGRESS (CS RUN 17, 2026-12-01) - ch.1 FULL close:\n"
                  " *   all 8 seats shipped (1.1-1.7 + 1.R, chapter status 'complete');\n"
                  " *   book stays in-progress with 9 planned chapters to go;\n"
                  " *   computer-fundamentals is COMPLETE (CS shelf book #1).\n")
    if 'CS RUN 17, 2026-12-01' not in bt:
        if 'STATUS: IN-PROGRESS (CS RUN 16' in bt:
            bt = re.sub(r' \* STATUS: IN-PROGRESS \(CS RUN 16[^\n]*\n(?: \*[^\n]*\n)*? \*   computer-fundamentals is COMPLETE[^\n]*\n',
                        new_status, bt, count=1)
        else:
            bt = re.sub(r' \* STATUS: PLANNED[^\n]*\n', new_status, bt, count=1)
    (BOOK / 'book.ts').write_text(bt)
    print('assembled ch-01.ts (8 seats, full close) + book.ts swap OK')


def json_list(items):
    inner = ', '.join("'" + i.replace("'", "\\'") + "'" for i in items)
    return '[' + inner + ']'


if __name__ == '__main__':
    main()
