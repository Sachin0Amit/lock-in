#!/usr/bin/env python3
"""assemble_cs49.py — CS RUN 49 chapter assembler for java-programming ch.4
'Inheritance, Interfaces, Generics' (four seats 4.1..4.R authored by the
swarm against the banked specs + pins — pins_jav4.py ALL GREEN 46/46 before
any prose; the orchestrator's post-swarm escape scan found ZERO corruptions).
Concatenates the 12 staged part files into
src/data/library/books/computer-science/java-programming/ch-04.ts
with lesson exports + the chapter4 export (status 'complete', lessons
4.1..4.R, plannedLessons []). book.ts: wires the chapter4 import + entry,
keeps 'in-progress' (4 of 9) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/jav-ch04-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/java-programming'

SEATS = ['41', '42', '43', '4R']
PARTS = {s: [f'part-jav{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 4 "Inheritance, Interfaces, Generics" (
 * whole-chapter 4-of-4: CS RUN 49, 2026-12-11). The pins engine ALL GREEN
 * 46/46 before any prose: the type machinery on the trek-club world. The
 * roster grows its first subtype — class Guide extends Member (Asha and
 * Esha, 2 of 5, tier G at fee 2,400), the constructor chain traced
 * super("Asha", 34, "Pune", 'G', 2400, 412) FIRST, the Guide body adding
 * leadCount 3; the 20-percent discount 2,400 x 0.8 = 1,920 on both guides;
 * THE DISPATCH VERDICT — Member m = new Guide(...); m.annualFee() runs the
 * Guide override on the actual object; the abstract Trip with DayTrip
 * Kalsubai 500 x 12 = 6,000 and Expedition Harishchandragad 450 x 10 +
 * 2,500 = 7,000. The contracts: Permitted (canLead) and Refundable (the
 * default refundPercent — days 8 giving 100, days 3 giving 50), the
 * diamond of defaults resolved, the functional census (exactly one
 * abstract method), sealed interface Permitted permits Guide, Trekker,
 * MAX_SEATS = 24. Generics with the type-erasure honesty: the ArrayList
 * of Trail (3 trails) and of Member (5 members), THE ERASURE VERDICT (both
 * java.util.ArrayList at runtime — the compiler checks, the JVM forgets),
 * the raw-type warning, PECS, the generic method, the heap pollution. The
 * palette is the DLD slate scheme - the library-wide standard since
 * 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1
 * ch.5 'Inheritance' + ch.6 'Interfaces, Lambda Expressions, and Inner
 * Classes' + ch.8 'Generic Programming' - the jav-src extracts) +
 * cs-jav-ej3e (Bloch, Effective Java 3e ch.4-5) + the Eckel polymorphism
 * WHY pole (tij4e ch.8-9). STUDY-NEVER-REPRODUCE absolute: every class,
 * roster, program, output, figure, quiz item and exercise below is OUR
 * OWN, engine-pinned in scripts/pins_jav4.py and closed per-lesson by
 * the Z census (verify-cs-jav-ch04.ts).
 */
'''

LESSON_META = {
    '41': ("lesson41", 'jav-constructor-chain-traced', '4.1',
           'The Constructor Chain Traced',
           ['the roster grows its first subtype: class Guide extends Member — the two tier-G members Asha and Esha become Guide objects (2 of 5); one bloodline, fields and methods inherited, the private fields inherited but not directly reachable (the ch.1 single-inheritance bet cashed)', 'THE CHAIN TRACED: new Guide("Asha", 34, "Pune", 2400, 412) → super("Asha", 34, "Pune", ’G’, 2400, 412) FIRST — the ch.3 ladder gains its parent rungs, the parent fields set before the child body adds leadCount 3; the compiler’s free super() call when you write none', 'OVERRIDING AND DISPATCH: the Guide discount — annualFee() overridden at 20 percent (2,400 × 0.8 = 1,920, both guides); overriding vs overloading (same signature = the contract re-priced, different = a new door); @Override the typo-catcher; THE DISPATCH VERDICT — Member m = new Guide(...); m.annualFee() runs the GUIDE override (dynamic dispatch on the actual object)', 'THE ABSTRACT WALK: abstract class Trip declares abstract int cost(); DayTrip computes fee × seats (Kalsubai 500 × 12 = 6,000); Expedition adds the 2,500 base (Harishchandragad 450 × 10 + 2,500 = 7,000); abstract = shape without body, instantiation refused', 'the craft close: instanceof and the checked downcast (the ClassCastException refusal priced); Guide.equals calls super.equals FIRST then adds the Guide fields; the protected level’s reason (the ch.3 four-level census cashed); the final class named',
            ],
           ['trace the Guide construction rung by rung through super and predict every field',
            'price the 20-percent discount on both guides and say which annualFee() runs through a Member variable',
            'distinguish overriding from overloading on a signature walk and use @Override to catch the typo',
            'read the abstract Trip shape and compute DayTrip and Expedition costs cold',
            'gate a downcast with instanceof and extend equals the honest way (super first)'],
           [],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
    '42': ("lesson42", 'jav-interfaces-default-methods', '4.2',
           'Interfaces and Default Methods',
           ['the club’s contracts: Permitted (boolean canLead()) and Refundable (the refund policy); the implements walk — class Guide extends Member implements Permitted, ONE bloodline, MANY contracts (the ch.1 diamond bet cashed in code)', 'the interface shape: methods implicitly public abstract; fields implicitly public static final (MAX_SEATS = 24 in the contract); the abstract-class-vs-interface census (state + one bloodline vs no state + many contracts + defaults since Java 8)', 'DEFAULT METHODS: the Java 8 evolution problem (adding a method to a published interface would break every implementor) solved by the default keyword; the walk refundPercent(8) = 100 (full), refundPercent(3) = 50 (half)', 'THE DIAMOND OF DEFAULTS: two interfaces both default refundPercent → the implementing class MUST override (the compiler refuses the ambiguity); the resolution walk (the class picks, or delegates as Refundable.super.refundPercent(days)); the ch.1 diamond-of-state contrast — interfaces carry no state, so only the method diamond exists and it is resolved explicitly', 'the functional + sealed census: exactly ONE abstract method (Runnable, Comparator, the club’s Permitted; @FunctionalInterface verifies); sealed interface Permitted permits Guide, Trekker (Java 17 — the subtypes enumerated, the surprise subclass refused at compile time); the roster implements census (Guide: 2 contracts; the ordinary Trekker: Refundable only)',
            ],
           ['read the implements walk and say what extends gives that implements cannot',
            'walk the default refundPercent on both windows (days 8 and days 3) and predict the refund',
            'resolve a default-method diamond two ways (the class picks; InterfaceName.super delegates)',
            'run the functional-interface census on four candidates and justify each verdict',
            'read the sealed permits gate and predict which subclass attempts compile'],
           ['jav-constructor-chain-traced'],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
    '43': ("lesson43", 'jav-generics-type-erasure', '4.3',
           'Generics: the Type-Erasure Honesty',
           ['the club wants a shelf of trails: an ArrayList of Trail holding 3 trails, an ArrayList of Member holding 5 — the pre-generics world (a shelf of Object, every read a cast, the runtime ClassCastException) priced honestly', 'the parameterized world: the compiler knows the difference — adding a Member to the List of Trail is a compile error naming the type at the line; the reads need no cast (Trail t = trails.get(0))', 'THE ERASURE VERDICT: at runtime both lists print the same class — java.util.ArrayList — the type argument erased; the two-sided honesty (the COMPILER adds the checks, the JVM forgets the parameter; the erased class carries Object, the compiler inserts the cast at the boundary); the raw type’s warning (the pre-generics 2004 form)', 'wildcards + the generic method: List of ? extends Trip accepts a List of DayTrip AND a List of Expedition (the producer side); List of ? super DayTrip writes (the consumer side) — the PECS mnemonic; <T> T firstOf(List of T) returns a Trail without a cast', 'the honesty close: the heap pollution (a lying cast on a raw list surfaces LATER at an unrelated read); erasure keeps the FIRST bound; the bridge method named; ch.6’s collections receive this ground',
            ],
           ['price the pre-generics shelf against the parameterized shelf with a program each',
            'state the erasure verdict and explain the two-sided honesty (compiler checks, JVM forgets)',
            'predict which adds compile and which warn on the raw type',
            'route DayTrip and Expedition lists through one wildcard method using PECS',
            'trace a heap-pollution crime to its far-from-the-cast surfacing'],
           ['jav-constructor-chain-traced', 'jav-interfaces-default-methods'],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
    '4R': ("lesson4R", 'jav-unit-4-completion-review', '4.R',
           'Unit 4 Completion Review',
           ['the unit census: the chain (super first, the Guide discount 1,920 both — sum 3,840; the dispatch verdict; the abstract Trip census DayTrip 6,000 / Expedition 7,000 — 13,000), the contracts (2 interfaces, refundPercent(8) = 100 and (3) = 50, the diamond of defaults must be overridden, the functional census, sealed permits, MAX_SEATS 24), the type parameters (the compiler checks + the JVM forgets, the raw-type warning, the PECS census, the generic method, the heap pollution)', 'the concept map walked edge by edge: class → extends (one bloodline, the parent rungs) → overriding (same signature) → dispatch (the actual object decides) → the abstract shape → the interfaces (many contracts, defaults) → the diamond resolved → the sealed gate → the type parameters (the compiler’s checks) → the erasure (the JVM’s forgetting)', 'the exam craft: the predict-the-output (the constructor order with super and a static counter; the dispatch through a parent variable; the default method’s verdict), the find-the-bug (the override typo without @Override; the missing diamond override; the raw type), the recognition trivia (override vs overload; PECS) — the OCA/OCP registers named', 'the week plan: one seat per day (3 days), the map redrawn, the doorstep on day 5', 'the doorstep: ch.5 Exceptions, IO and Annotations — the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, the annotation wiring layer',
            ],
           ['recite the unit census seat by seat with every pinned number (3,840; 6,000; 7,000; 13,000; 100/50; 24)',
            'walk the concept map and name each edge’s law',
            'solve the three exam question shapes cold (predict, find-the-bug, recognition)',
            'state the erasure verdict and its two-sided honesty in one breath',
            'say what chapter 5 adds to the platform (the robustness machinery)'],
           ['jav-constructor-chain-traced', 'jav-interfaces-default-methods', 'jav-generics-type-erasure'],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
}

CHAPTER_SUMMARY = ("The type machinery: the roster grows its first subtype "
                    "with the constructor chain traced through super (the "
                    "parent rungs first, the Guide discount 1,920 on both "
                    "guides, the dispatch verdict on the actual object, the "
                    "abstract Trip with DayTrip 6,000 and Expedition 7,000), "
                    "the contracts census (interfaces with implicit public "
                    "abstract methods and public static final fields, "
                    "default methods and the diamond resolved, the "
                    "functional census, the sealed permits gate), and "
                    "generics with the type-erasure honesty — the compiler "
                    "checks what the JVM forgets, the raw-type warning, "
                    "the PECS wildcards, the generic method and the heap "
                    "pollution priced honestly.")


def ts_list(items):
    if not items:
        return '[]'
    lines = ',\n'.join(f"    '{i}'" for i in items)
    return '[\n' + lines + ',\n  ]'


def build_chapter() -> str:
    out = [HEADER]
    for seat in SEATS:
        for part in PARTS[seat]:
            src = (WIP / part).read_text(encoding='utf-8')
            src = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
            if [l for l in src.splitlines() if l.startswith('import ')]:
                raise SystemExit(f'{part}: unstripped import remains')
            src = src.replace('\n\n\n', '\n\n')
            out.append('// ---------------------------------------------------------------------------\n// seat {0} part {1}\n// ---------------------------------------------------------------------------\n\n'.format(seat, part))
            out.append(src.rstrip() + '\n\n')

    for seat in SEATS:
        var, lid, number, title, concepts, objectives, prereqs, sources = LESSON_META[seat]
        out.append('''// ---------------------------------------------------------------------------
// Lesson {number} export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const {var}: Lesson = {{
  id: '{lid}',
  number: '{number}',
  title: '{title}',
  concepts: {concepts},
  objectives: {objectives},
  prerequisites: {prereqs},
  sources: {sources},
  blocks: [...blocks{seat}a, ...blocks{seat}b, ...blocks{seat}c],
}}

'''.format(number=number, var=var, lid=lid, title=title,
           concepts=ts_list(concepts), objectives=ts_list(objectives),
           prereqs=ts_list(prereqs), sources=ts_list(sources), seat=seat))

    lessons_ts = ',\n'.join('  ' + LESSON_META[s][0] for s in SEATS)
    out.append('''// ---------------------------------------------------------------------------
// Chapter 4 export
// ---------------------------------------------------------------------------

export const chapter4: Chapter = {{
  number: 4,
  slug: 'inheritance-interfaces-generics',
  title: 'Inheritance, Interfaces, Generics',
  summary: '{summary}',
  status: 'complete',
  lessons: [
{lessons}
  ],
  plannedLessons: [],
}}
'''.format(summary=CHAPTER_SUMMARY.replace("'", "\\'"), lessons=lessons_ts))
    return ''.join(out)


def wire_book() -> None:
    book = BOOK / 'book.ts'
    bt = book.read_text(encoding='utf-8')
    if "import { chapter4 } from './ch-04'" not in bt:
        bt = bt.replace("import { chapter3 } from './ch-03'",
                        "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'", 1)
        print('book.ts: chapter4 import added')
    planned_re = re.compile(r"  \{\n    number: 4,\n    slug: 'inheritance-interfaces-generics',.*?\n  \},\n", re.S)
    if planned_re.search(bt):
        bt = planned_re.sub("  chapter4,\n", bt, count=1)
        print('book.ts: planned ch.4 object replaced by chapter4 entry')
    elif re.search(r"^  chapter4,\n", bt, re.M):
        print('book.ts: chapter4 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.4 object nor a chapter4 entry — unexpected state')
    new_status = (" * STATUS: IN PROGRESS — ch.1-4 COMPLETE (CS RUNS 46-49, 2026-12-10/11:\n"
                  " *   the platform chapter, the vocabulary chapter, the objects\n"
                  " *   chapter, the type machinery chapter — 18 lessons). Chapters 5-9\n"
                  " *   planned (exceptions/IO/annotations, the collections and streams,\n"
                  " *   concurrency, the effective craft, the synthesis). The DBMS book is\n"
                  " *   PAUSED per the owner directive (2 of 10 chapters, ch.3 banked for\n"
                  " *   its next fire).\n")
    status_re = re.compile(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*")
    if status_re.search(bt):
        bt = status_re.sub(new_status.replace('\\', '\\\\'), bt, count=1)
        print('book.ts: STATUS header refreshed (ch.1-4 complete, book in-progress)')
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-04.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-04.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs49.py done')


if __name__ == '__main__':
    main()
