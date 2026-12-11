#!/usr/bin/env python3
"""assemble_cs52.py — CS RUN 52 chapter assembler for java-programming ch.6
'The Collections and Streams' (five seats 7.1..7.R authored by the swarm
against the banked specs + pins — pins_jav7.py ALL GREEN 61/61 before any
prose; the orchestrator's post-swarm escape scan found ZERO corruptions —
the escape law taught in the COMMON_SPEC held). Concatenates the 12 staged
part files into
src/data/library/books/computer-science/java-programming/ch-07.ts
with lesson exports + the chapter7 export (status 'complete', lessons
5.1..5.R, plannedLessons []). book.ts: wires the chapter7 import + entry,
keeps 'in-progress' (7 of 9) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/jav-ch07-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/java-programming'

SEATS = ['71', '72', '73', '74', '7R']
PARTS = {s: [f'part-jav{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 7 "Concurrency: the JVM Craft" (
 * whole-chapter 5-of-5: CS RUN 52, 2026-12-11). The pins engine ALL
 * GREEN 61/61 before any prose: the two-desk world on the trek club.
 * The atomicity/visibility lesson (the broken counter - two
 * registration desks sharing one sign-up counter, each stamping 1,000,
 * the honest 2,000 against the broken fewer-that-varies; counter++ as
 * THREE operations; the tiny lost-update walk 41 -> 42/42 with one
 * lost of the honest 43; the silent wrong number; the synchronized
 * lock door and the CAS door both landing 2,000 exact; the volatile
 * verdict - visibility yes, atomicity never; the stop-flag walk; EJ
 * item 78). The memory model's happens-before (the JMM contract; the
 * compiler/CPU/cache reordering honesty; the FIVE rules - program
 * order, unlock-lock, volatile write-read, start, join; the
 * piggy-back transitivity; the data race defined; the half-built
 * improperly published object; the final-field guarantee). The
 * immutable answer (the EJ item 17 recipe; the List.of walk; the
 * record cash; the four safe-publication doors; the this-escape; the
 * three treatments confine/guard/remove; ThreadLocal named; the
 * 2,000-row snapshot merge). The executor craft (tasks not threads;
 * the pool of 2; the Futures carrying the Kalsubai DayTrip 500 x 12 =
 * 6,000 and the Harishchandragad Expedition 450 x 10 + 2,500 = 7,000
 * to the 13,000 merge; the shutdown discipline; the deadlock warning;
 * the concurrent census ConcurrentHashMap / CopyOnWriteArrayList /
 * BlockingQueue with putIfAbsent and size-is-an-estimate; the
 * fail-fast echo; the CompletableFuture and virtual-thread
 * doorsteps). The palette is the DLD slate scheme - the library-wide
 * standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1
 * ch.12 'Concurrency' - the jav-src extract) + cs-jav-jcip (Goetz et
 * al., Java Concurrency in Practice - the jcip-full extract) + EJ
 * items 17 + 78. STUDY-NEVER-REPRODUCE absolute: every roster,
 * program, output, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_jav7.py and closed per-lesson by the
 * Z census (verify-cs-jav-ch07.ts).
 */
'''

LESSON_META = {
    '71': ("lesson71", 'jav-atomicity-visibility', '7.1',
           'The Atomicity/Visibility Lesson',
           ['the club year opens two registration desks: two desks (threads) sharing ONE sign-up counter; the Thread object, the Runnable contract (the 4.2 one-abstract-method echo), start() versus run() (run is an ordinary call; start creates the concurrency); processes own their variables, threads share them',
            'THE BROKEN COUNTER: each desk stamps 1,000 sign-ups, the honest total 2,000; the naive counter++ observes FEWER — the number varies run to run, and that variance IS the lesson (no fixed broken number exists); the atomicity census: counter++ is THREE operations (read, add, write), and between any two of them the other desk can interleave',
            'THE TINY LOST-UPDATE WALK: both desks read 41, desk A writes 42, desk B writes 42 — the counter holds 42 though 2 sign-ups happened past 41, ONE registration lost (the honest 43 never arrives); the lost update is SILENT — no exception, no warning, just a wrong number (the 5.1 contrast: those exceptions at least announced themselves)',
            'THE LOCK DOOR: synchronized — the intrinsic lock, one lock per object; a desk holding the lock excludes the other entirely; the serialised total 2,000 EXACT every run; THE CAS DOOR: AtomicLong / AtomicInteger riding compare-and-swap — the hardware conditional write, 2,000 exact without a lock',
            'the visibility lesson and the craft close: a write by one desk may sit un-seen by the other (caching, thread-local copies) — the stale loop; THE VOLATILE VERDICT: volatile guarantees visibility and ordering but NEVER atomicity for compound operations (volatile counter++ still breaks); the stop-flag walk (the un-seen false looping forever); the EJ item 78 verdict: synchronize access to shared mutable data'],
           ['price the shared counter against the single-desk world and say what the scheduler is allowed to do',
            'walk the tiny lost-update interleave step by step and say what was lost',
            'price the lock door and the CAS door against the broken counter (both land 2,000 exact; the costs differ)',
            'state the volatile verdict and price the stop-flag walk',
            'explain why the lost update is silent and how that silence differs from an exception'],
           [],
           ['cs-jav-cj12e', 'cs-jav-jcip']),
    '72': ("lesson72", 'jav-happens-before', '7.2',
           'The Memory Model’s Happens-Before',
           ['the JMM verdict: the Java Memory Model is the CONTRACT that says which reads may see which writes — without it the compiler and the CPU may reorder freely and the program has no promises; the broken counter was not bad luck, the machine was ALLOWED',
            'the reordering honesty: the compiler may reorder, the CPU may reorder, the caches may delay — the single-threaded illusion is preserved, the multi-threaded program sees through it; a single thread never notices, two desks do',
            'THE HAPPENS-BEFORE CENSUS, five rules: (1) program order within one thread; (2) a monitor UNLOCK happens-before every subsequent LOCK of the same monitor; (3) a volatile WRITE happens-before every subsequent read of that field; (4) Thread.start happens-before everything in the started thread; (5) everything in a thread happens-before the join that returns; the piggy-back rule: A before B before C chains — the rules are transitive',
            'THE DATA RACE DEFINED: two conflicting accesses (at least one a write) to the same variable, unordered by happens-before — a correctly synchronised program has NONE; THE PUBLICATION WALK: a freshly constructed object published through a non-volatile, non-synchronised field may be seen HALF-BUILT (a default observed before the constructor ran) — an improperly published object',
            'the two-desk ledger and the close: the unlock-lock edge carries EVERYTHING desk A did before the release; the final-field guarantee (a properly constructed object with final fields is seen with its final fields set — even through a data race on the publication); the OS cross-reference: Operating Systems owns the scheduling theory, this chapter owns the Java memory contract'],
           ['recite the five happens-before rules and say what each legitimises',
            'identify the data races in a two-desk walk and remove each by a rule',
            'explain the reordering honesty with the single-threaded illusion',
            'walk the publication failure and name the improperly published object',
            'carry a batch through the unlock-lock edge and say what the acquiring desk sees'],
           ['jav-atomicity-visibility'],
           ['cs-jav-cj12e', 'cs-jav-jcip']),
    '73': ("lesson73", 'jav-immutability-safe-publication', '7.3',
           'Immutability and Safe Publication',
           ['the lock is a tax every reader pays; the design escape: THE IMMUTABLE VERDICT — an object whose state cannot change after construction is thread-safe by CONSTRUCTION (no locks needed, no races possible, every desk reads the same truth forever)',
            'THE RECIPE CENSUS (EJ item 17 cashed for the concurrency craft): (1) no setters; (2) all fields final; (3) the class final OR the constructors private + factories; (4) defensive copies for any mutable interior; THE IMMUTABLE TRIP LEDGER — a final List wrapped at construction (List.of, Java 9), no mutation doors; the record cash from 3.3 (a record IS the immutable carrier)',
            'THE SAFE-PUBLICATION VERDICT — the four doors: (1) the static initializer; (2) a volatile field; (3) a final field correctly constructed (the JMM guarantee of 7.2); (4) a lock-guarded field; THE THIS-ESCAPE: publishing this (or an inner instance) from inside the constructor leaks a HALF-BUILT object — the listener-registration-in-constructor the classic bug',
            'the local-variable verdict (locals and parameters are NEVER shared — the desk’s own notepad is safe by confinement); THE MUTABLE-STATE CENSUS: confine it (thread-local / one thread — the ThreadLocal door named with its misuse priced), guard it (locks), or remove it (immutability) — the best is the third',
            'THE SNAPSHOT WALK: each desk builds its own 1,000-row immutable batch list, publishes it once; the merge (List.of(a, b)) is a fresh immutable — 2,000 rows total, no lock anywhere'],
           ['apply the four-rule recipe to a mutable ledger and say what each rule removes',
            'choose the treatment (confine, guard, remove) for a given shared state and justify it',
            'recite the four safe-publication doors and pick the right one for a given hand-off',
            'spot the this-escape in a constructor and name the half-built leak',
            'walk the snapshot merge and say where the locks went (nowhere)'],
           ['jav-atomicity-visibility', 'jav-happens-before'],
           ['cs-jav-cj12e', 'cs-jav-jcip', 'cs-jav-ej3e']),
    '74': ("lesson74", 'jav-executors-concurrent-census', '7.4',
           'Executors and the Concurrent Census',
           ['THE EXECUTOR VERDICT: tasks, not threads — the Executor owns the lifecycle; the task census (Runnable the fire-and-forget, Callable the value-returning); the pool census: newFixedThreadPool(2) — two desks, two workers; the submit census (submit, invokeAll)',
            'THE FUTURE CENSUS: submit returns a Future — the receipt for an in-flight result; get() blocks until the answer exists; THE TWO-CALLABLE WALK: the trip costs computed in parallel — the Kalsubai DayTrip 500 × 12 = 6,000 and the Harishchandragad Expedition 450 × 10 + 2,500 = 7,000 arrive as two Futures, the merged census 13,000',
            'the lifecycle discipline: submit while open; shutdown refuses new work; isTerminated the all-done verdict; awaitTermination the honest close; 2,000 tasks through the pool of 2 drain in order of completion, not submission; THE DEADLOCK WARNING: two locks taken in opposite orders — each holds one, each waits, neither moves; the all-or-nothing lock ordering rule',
            'THE CONCURRENT COLLECTIONS CENSUS: ConcurrentHashMap (the lock-striped map — get lock-free; putIfAbsent the atomic compound a plain HashMap cannot promise; size an ESTIMATE under concurrency), CopyOnWriteArrayList (mutations copy, readers never lock — the subscriber list), BlockingQueue (offer/poll/take — the registration queue)',
            'the modern doorsteps: CompletableFuture (thenApply the map, thenCombine the merge — the 6.2 pipeline echo); the virtual threads named (Java 21: Thread.ofVirtual — the platform’s direction, the LTS honesty); the fail-fast echo: 6.1’s ConcurrentModificationException priced again — the plain HashMap iterated while written throws, the ConcurrentHashMap iterates WITHOUT throwing (weakly consistent); Collections.synchronizedMap the legacy door'],
           ['route two trip-cost callables through the pool and predict the merged census 13,000',
            'recite the lifecycle discipline and close a pool honestly',
            'spot the deadlock diamond in opposite lock orders and name the fix (the agreed order)',
            'choose the right concurrent collection for a given club job and justify it',
            'state the fail-fast echo and the weakly consistent verdict'],
           ['jav-atomicity-visibility', 'jav-happens-before', 'jav-immutability-safe-publication'],
           ['cs-jav-cj12e', 'cs-jav-jcip']),
    '7R': ("lesson7R", 'jav-unit-7-completion-review', '7.R',
           'Unit 7 Completion Review',
           ['the unit census — five lessons, one arc: the broken counter (the honest 2,000 against the broken fewer; the tiny walk 41 → 42/42 with one lost; the 3-step census; the lock door; the CAS door; the volatile verdict; the stop-flag), the memory contract (the JMM, the reordering honesty, the FIVE happens-before rules, the piggy-back transitivity, the data race defined, the half-built publication, the final-field guarantee), the immutable answer (the 4-rule recipe, the four publication doors, the this-escape, the record cash, the three treatments confine/guard/remove), the executor craft (the pool of 2, the Futures carrying 6,000 and 7,000 to the 13,000 merge, the shutdown discipline, the deadlock warning, the concurrent census)',
            'the concept map walked edge by edge: the shared counter → the interleave → the atomicity break → the visibility break → the lock → the memory model → the happens-before rules → the immutable escape → the safe publication → the executor → the concurrent collections; the map redrawn as a table: seat | the law it taught | the pinned witness',
            'the exam craft: the predict-the-output (the interleaved counter walk — which interleavings lose the update; the happens-before rule recognition; the volatile counter verdict), the find-the-bug (the this-escape; the opposite lock orders; the un-synchronised shared mutable data — EJ 78), the recognition trivia (the five rules; putIfAbsent; the three concurrent collections) — the OCA/OCP registers named',
            'the week plan: one seat per day (4 days), the map redrawn, the doorstep on day 5',
            'the doorstep: ch.8 The Effective Craft — the creation idioms (static factories, builders), the equals/hashCode craft deepened, the immutability playbook (7.3 cashed), the common pitfalls census, the ecosystem tour (the build tools and the test discipline named)'],
           ['recite the unit census seat by seat with every pinned number (2,000; 41 → 42/42; 6,000 + 7,000 = 13,000)',
            'walk the concept map and name each edge’s law',
            'solve the three exam question shapes cold (predict-the-output, find-the-bug, recognition)',
            'state the volatile verdict and the final-field guarantee in one breath',
            'say what chapter 8 adds to the craft (the idioms and the pitfalls)'],
           ['jav-atomicity-visibility', 'jav-happens-before', 'jav-immutability-safe-publication', 'jav-executors-concurrent-census'],
           ['cs-jav-cj12e', 'cs-jav-jcip', 'cs-jav-ej3e']),
}


CHAPTER_SUMMARY = ("The concurrency craft: the atomicity/visibility lesson priced "
                   "on a broken counter (the lost-update walk, the silent wrong "
                   "number, the lock and CAS doors, the volatile verdict), the "
                   "memory model's happens-before contract (the five rules, the "
                   "data race defined, the half-built publication, the "
                   "final-field guarantee), immutability and safe publication "
                   "(the recipe, the four doors, the this-escape, the three "
                   "treatments), and the executors with the concurrent "
                   "collections census (the pool of 2, the Futures merging "
                   "6,000 and 7,000 into 13,000, the deadlock warning, the "
                   "thread-safe library).")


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
// Chapter 5 export
// ---------------------------------------------------------------------------

export const chapter7: Chapter = {{
  number: 7,
  slug: 'concurrency-the-jvm-craft',
  title: 'Concurrency: the JVM Craft',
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
    if "import { chapter7 } from './ch-07'" not in bt:
        bt = bt.replace("import { chapter6 } from './ch-06'",
                        "import { chapter6 } from './ch-06'\nimport { chapter7 } from './ch-07'", 1)
        print('book.ts: chapter7 import added')
    planned_re = re.compile(r"  \{\n    number: 7,\n    slug: 'concurrency-the-jvm-craft',.*?\n  \},\n", re.S)
    if planned_re.search(bt):
        bt = planned_re.sub("  chapter7,\n", bt, count=1)
        print('book.ts: planned ch.7 object replaced by chapter7 entry')
    elif re.search(r"^  chapter7,\n", bt, re.M):
        print('book.ts: chapter7 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.7 object nor a chapter7 entry — unexpected state')
    new_status = (" * STATUS: IN PROGRESS — ch.1-7 COMPLETE (CS RUNS 46-52, 2026-12-10/11:\n"
                  " *   the platform, vocabulary, objects, type machinery, robustness,\n"
                  " *   library-spine and concurrency chapters — 31 lessons).\n"
                  " *   Chapters 8-9 planned (the effective craft, the synthesis).\n"
                  " *   The DBMS book is PAUSED per the owner directive (2 of 10\n"
                  " *   chapters, ch.3 banked for its next fire).\n")
    status_re = re.compile(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*")
    if status_re.search(bt):
        bt = status_re.sub(new_status.replace('\\', '\\\\'), bt, count=1)
        print('book.ts: STATUS header refreshed (ch.1-6 complete, book in-progress)')
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-07.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-07.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs52.py done')


if __name__ == '__main__':
    main()
