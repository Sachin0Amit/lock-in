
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
// ---------------------------------------------------------------------------
// seat 71 part part-jav71-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE TWO DESKS: two registration desks (threads)     */
/* stamping one shared sign-up counter, the interleaving arrows        */
/* crossing at the counter.                                            */
/* ------------------------------------------------------------------ */

function jav71DesksSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 470" role="img" aria-label="The two desks and one counter. Desk A and desk B, two threads each stamping 1,000 sign-ups, both reaching the same shared counter object, so their read, add and write steps interleave on one field. A top strip reads: the scheduler decides the order. A bottom strip reads: processes own their variables, threads share them.">`)
  parts.push(`<defs><marker id="jav71daArrowA" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<defs><marker id="jav71daArrowB" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">two desks · one shared counter — the 2026 registration morning</text>`)
  parts.push(`<rect x="150" y="40" width="500" height="38" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="400" y="64" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the scheduler decides the order — the two desks’ steps interleave</text>`)
  parts.push(`<rect x="60" y="100" width="250" height="112" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="185" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">Desk A — thread one</text>`)
  parts.push(`<text x="185" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">stamps 1,000 sign-ups</text>`)
  parts.push(`<text x="185" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">read · add · write on the counter</text>`)
  parts.push(`<text x="185" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a Thread started on a Runnable</text>`)
  parts.push(`<rect x="490" y="100" width="250" height="112" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="615" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">Desk B — thread two</text>`)
  parts.push(`<text x="615" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">stamps 1,000 sign-ups</text>`)
  parts.push(`<text x="615" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">read · add · write on the counter</text>`)
  parts.push(`<text x="615" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a Thread started on a Runnable</text>`)
  parts.push(`<line x1="185" y1="212" x2="447" y2="312" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav71daArrowA)"/>`)
  parts.push(`<line x1="615" y1="212" x2="353" y2="312" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav71daArrowB)"/>`)
  parts.push(`<text x="400" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">the steps interleave</text>`)
  parts.push(`<rect x="300" y="316" width="200" height="82" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">the shared counter</text>`)
  parts.push(`<text x="400" y="360" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">one object · one int field</text>`)
  parts.push(`<text x="400" y="382" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the honest total: 2,000</text>`)
  parts.push(`<rect x="40" y="412" width="720" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="432" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">processes own their variables — threads share them</text>`)
  parts.push(`<text x="400" y="450" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">both desks read, add and write the SAME count field — the sharing is the risk</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks71a: Block[] = [
  {
    kind: 'heading',
    text: 'Two desks, one counter — concurrency enters the club',
  },
  {
    kind: 'para',
    text: 'For ten seasons the Sahyadri Trek Club ran its registration morning exactly one way: a single desk, a single queue, a single ledger. The club, founded in Pune in 2016, had never needed more — every renewal form, every newcomer, every monsoon-climb enrolment passed one table, and the volunteer behind it stamped the sign-ups one at a time, in order, unhurried and unbothered. For the 2026 club year the committee finally changes the seating: two desks, staffed by Asha and Bala, working the same morning and stamping the same rosters — the Kalsubai monsoon list at 500 rupees a head, the Harishchandragad expedition list at 450. The change sounds like pure good news, and mostly it is — but it quietly retires the assumption every previous chapter of this book was built on.',
  },
  {
    kind: 'para',
    text: 'That assumption was serialism. From the first println of ch.1 to the stream pipelines of ch.6, every program in this book had one flow of control: the JVM executed its statements in program order, one call stack deep, and nothing else happened in between. A loop ran to completion because nothing could interrupt it; a field kept its value because only one hand ever wrote it. Two desks is a different world: two flows of control, two call stacks, one shared counter — and the moment both desks are open, the order of their steps belongs to the scheduler, not to the source code.',
  },
  {
    kind: 'para',
    text: 'Java names the mechanism precisely. A thread is an independent flow of control — one call stack executing one statement at a time — and the registration morning is built from two kinds of participant. The task is a Runnable, and lesson 4.2 already taught you that contract: one abstract method, called run, taking no arguments and returning nothing — the one-abstract-method shape that makes a lambda fit it exactly. The runner is a Thread object: an ordinary heap object with a name, constructed around a Runnable and brought to life by a single method call. Neither participant is exotic; the exotic part is what happens when two of them run at once.',
  },
  {
    kind: 'algorithm',
    title: 'The registration morning — two desks, one counter, 2,000 expected',
    lines: [
      { code: 'public class RegistrationMorning {', note: 'one main thread at first — the serial world so far' },
      { code: '  public static void main(String[] args) throws InterruptedException {', note: 'join waits for a desk to finish — its memory meaning is 7.2’s story' },
      { code: '    Counter signUps = new Counter();', note: 'ONE object on the heap — the shared counter' },
      { code: '    Runnable deskA = () -> {', note: 'the 4.2 contract — one abstract method, lambda-shaped' },
      { code: '      for (int i = 0; i < 1000; i++) { signUps.stamp(); }', note: 'desk A stamps 1,000 sign-ups' },
      { code: '    };', note: 'the task, defined — nothing has run yet' },
      { code: '    Runnable deskB = () -> {', note: 'a second task — identical shape' },
      { code: '      for (int i = 0; i < 1000; i++) { signUps.stamp(); }', note: 'desk B stamps 1,000 sign-ups — on the SAME counter' },
      { code: '    };', note: 'still serial — tasks are just objects so far' },
      { code: '    Thread one = new Thread(deskA, "desk A");', note: 'a Thread object — an ordinary object with a name' },
      { code: '    Thread two = new Thread(deskB, "desk B");', note: 'the second handle — still nothing concurrent' },
      { code: '    one.start();', note: 'THE line — a second call stack begins running run’s body' },
      { code: '    two.start();', note: 'a third flow of control — the desks now interleave' },
      { code: '    one.join();  two.join();', note: 'main waits for both batches before reading the tally' },
      { code: '    System.out.println(signUps.total());', note: 'the honest expectation: 2,000' },
      { code: '  }', note: 'main returns — the morning is over' },
      { code: '}', note: 'the whole program — legal, clean, and already dangerous' },
    ],
    note: 'Both lambdas capture the same signUps reference — the variable is effectively final, the capture rule you met with lambdas — so the two tasks name one object. The program compiles without a single warning, and it is already wrong in a way no compiler can flag: the sharing itself. What total() actually prints is the next section’s story.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'start() creates the concurrency — run() is just a call',
    text: 'The trap every beginner writes sooner or later: new Thread(desk).run(); — it compiles, it runs, it even prints a total. But run is an ordinary method: calling it directly executes the task’s code on the CURRENT thread, one statement after another, and no second thread ever exists. Only start asks the JVM to create the new call stack and run the task on it. A program that “works” because run() was called instead of start() is a program with no concurrency in it at all — it cannot race, and it cannot teach you anything about this chapter.',
  },
  {
    kind: 'para',
    text: 'The start method is where the world changes. Calling start asks the JVM to create a second call stack and schedule the new thread to execute its task’s run method on it; the calling thread does not wait — it continues immediately to its next statement. After both start calls, three flows exist: main, desk A and desk B, each executing its own statements one at a time, each unaware of the others’ existence. The join calls at the end are main’s way of waiting for each desk to finish its batch before reading the tally — what that waiting means for memory is a question 7.2 will answer precisely. From the first start onward, the two desks stamp concurrently, and every ordering the source code appeared to promise is gone.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Thread',
        def: 'The JVM’s handle on one independent flow of control — one call stack executing one statement at a time. Constructed from a Runnable and brought to life by start; the desk worker of this chapter’s world.',
      },
      {
        term: 'Runnable',
        def: 'The one-abstract-method task contract from lesson 4.2 — a single run method, no parameters, no return value. Any lambda-shaped body of work fits it, which is why the desk tasks above needed no new syntax.',
      },
      {
        term: 'start()',
        def: 'The Thread method that asks the JVM for a new call stack and runs the task’s run method on it — the only line in the program that creates concurrency.',
      },
      {
        term: 'run()',
        def: 'The task method itself — ordinary. Called directly instead of through start, it executes on the calling thread, serially, with no concurrency at all.',
      },
      {
        term: 'Scheduler',
        def: 'The machinery that decides which runnable thread executes at each moment, and when to pause one. The queue, the quantum and the dispatch are the Operating Systems book’s theory; this chapter prices what the pauses do.',
      },
      {
        term: 'Shared state',
        def: 'Any object two or more threads can both reach — here, the one Counter both desk tasks capture. The heap is shared by every thread in the process, and that sharing is the entire subject of this chapter.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The two desks and one shared counter. Desk A and desk B — two threads built from two Runnables — each stamp 1,000 sign-ups, and both reach the same Counter object, so their read, add and write steps interleave on one field. The bottom strip carries the section’s verdict: processes own their variables, threads share them.',
    svg: jav71DesksSvg(),
  },
  {
    kind: 'para',
    text: 'Now the verdict that organises the whole chapter: threads share. A process owns its variables outright — one program, one memory, nobody else reaches in. Threads are different: every thread in the process reaches the same heap, so any object two threads can both name is shared state, whether you meant it to be or not. The signUps counter is exactly that: one object, named by both desk tasks, its count field written by both. Sharing is what makes threads useful — it is also what makes them dangerous, and every bug and every fix in this chapter lives inside that one sentence.',
  },
  {
    kind: 'table',
    caption: 'The one-desk seasons against the 2026 two-desk morning — what actually changes when the second desk opens.',
    head: ['', 'the one-desk seasons', 'the 2026 two-desk morning'],
    rows: [
      ['the call stacks', 'one — every statement in program order', 'two, one per desk — interleaved by the scheduler'],
      ['the counter object', 'reached by one stamper at a time', 'reached by both desks at once — a shared field'],
      ['the honest total', '2,000 — trivially, one stamper', '2,000 — but the program prints fewer (next section)'],
      ['the discipline', 'none needed — nothing shares', 'this chapter: atomicity, visibility, the doors'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The scheduling theory lives on another shelf',
    text: 'Cross-reference: the Operating Systems volume on this shelf owns the SCHEDULING theory — the ready queue, the quantum, the dispatch loop, preemption. That book’s first chapter priced the dispatcher that decides which thread runs next; this chapter owns the JAVA side of the bargain: what the interleaving does to shared data, and which doors the language offers against it. When this lesson says “the scheduler may pause a thread between any two steps,” that pause is a quantum expiring — the OS book explains the machinery, and we price the consequences for the counter.',
  },
  {
    kind: 'heading',
    text: 'The broken counter — when 1,000 plus 1,000 is not 2,000',
  },
  {
    kind: 'para',
    text: 'Price the morning honestly first, because the arithmetic has never been in doubt. Desk A stamps 1,000 sign-ups; desk B stamps 1,000 sign-ups; the ledger should read 2,000, and on a serial morning it always would. Nothing about the loops is wrong — both loops always finish, all 2,000 stamp calls always happen, and the program always terminates normally. The only question this section owns is what the shared count field holds once both desks are done.',
  },
  {
    kind: 'equation',
    latex: '1{,}000 + 1{,}000 = 2{,}000',
    note: 'The honest arithmetic of the registration morning: two batches of 1,000 sign-ups. No run of the broken program ever disputed the batches — both loops always completed — only the total ever came out wrong.',
  },
  {
    kind: 'algorithm',
    title: 'The Counter class — one field, one innocent-looking statement',
    lines: [
      { code: 'class Counter {', note: 'the shared object — nothing special about it' },
      { code: '  private int count = 0;', note: 'the one shared field — the sign-up tally' },
      { code: '  void stamp() { count++; }', note: 'CAUTION — one statement, three operations (the census below)' },
      { code: '  int total() { return count; }', note: 'read once at the very end, after both desks finish' },
      { code: '}', note: 'private field, public behaviour — encapsulation changes nothing here' },
    ],
    note: 'This class is the whole lesson in miniature. It respects every rule ch.3 taught — private fields, small methods, one responsibility — and it is still broken when two desks call it at once. Craft cannot save a class from a hazard its language never taught it to see.',
  },
  {
    kind: 'para',
    text: 'Run it, and the program prints a number smaller than 2,000. Run it again and it prints a different smaller number; a third run, a third value. No fixed broken number exists — the tally comes out fewer than 2,000, and precisely which fewer value appears depends on how the scheduler happened to interleave the two desks that morning. This is the honesty pin of the whole lesson: a bug with a constant wrong answer is arithmetic; a bug whose wrong answer varies run to run is timing, and timing is what concurrency is made of.',
  },
  {
    kind: 'table',
    caption: 'Three runs of the same program, same code, same machine — the wrong number is never the same wrong number twice.',
    head: ['Run', 'Each desk stamped', 'The honest total', 'What the program printed'],
    rows: [
      ['the first run', '1,000 and 1,000', '2,000', 'fewer than 2,000'],
      ['the second run', '1,000 and 1,000', '2,000', 'fewer than 2,000 — a different value than the first run'],
      ['the third run', '1,000 and 1,000', '2,000', 'fewer than 2,000 — different again'],
    ],
  },
  {
    kind: 'para',
    text: 'Notice, too, what the failure never does: announce itself. The program compiles, runs and exits cleanly; no exception is thrown, no stack trace prints, no warning appears — the only symptom is a wrong number sitting quietly where a right one belongs. A colleague who reruns the program and sees a different total may decide the first run was “a glitch”; it was not a glitch, it was a schedule. The fingerprint rule is worth fixing in memory now: a wrong result that changes from run to run is not bad arithmetic, it is a race — and the next section names the mechanism exactly.',
  },
  {
    kind: 'para',
    text: 'The mechanism hides inside the innocent-looking statement in stamp. The source says count++ — one statement, one compact token pair — and the compact syntax is exactly the trap: it looks like a single step, so the single-desk seasons never betrayed it. The machine executes a census of three operations. Read the current value of count into a register; add one to the register; write the register back into count. Three operations — and between any two of them the scheduler may pause this desk, a pause that is legal, routine and constant.',
  },
  {
    kind: 'algorithm',
    title: 'The atomicity census — what counter++ really is',
    lines: [
      { code: 'void stamp() { count++; }  // ONE statement in the source —', note: 'the ++ is compact syntax, not a machine promise' },
      { code: '// operation 1 - READ:  fetch the current value of count into a register', note: 'the field is untouched so far — 41, say' },
      { code: '// operation 2 - ADD:   compute the register value plus one', note: 'still nothing in the field has changed' },
      { code: '// operation 3 - WRITE: store the result back into count', note: 'only now does the field become 42' },
    ],
    note: 'One statement, three operations — this census is the atom of the whole lesson. Every fix this chapter prices is, at bottom, an answer to one question: how do we make these three operations indivisible when another desk is running the same three?',
  },
  {
    kind: 'para',
    text: 'Count the gaps and you have counted the bug. Between the READ and the ADD there is a gap; between the ADD and the WRITE there is another; and into either gap the scheduler may place any number of the other desk’s steps — including that desk’s entire read-add-write census of its own. The pause is not an exotic event: a modern machine preempts threads constantly, at every instruction boundary, because that is how the queue, the quantum and the dispatch operate, and the Operating Systems volume owns that machinery. The race window is real, not hypothetical; the next section walks one such window to the bottom, sign-up by sign-up.',
  },
]

// ---------------------------------------------------------------------------
// seat 71 part part-jav71-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE LOST-UPDATE WALK: the tiny timeline. Both desks */
/* read 41, both write 42, the honest 43 struck through, one sign-up  */
/* silently lost.                                                      */
/* ------------------------------------------------------------------ */

function jav71LostSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 470" role="img" aria-label="The tiny lost-update walk. Desk A reads the counter and sees 41; desk B reads and sees 41; desk A adds one and writes 42; desk B adds one and writes the same 42. The counter holds 42 though two sign-ups happened past 41. The honest 43 is struck through — it never arrives. One registration is silently lost.">`)
  parts.push(`<defs><marker id="jav71loArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the tiny lost-update walk — two sign-ups past 41, one lost</text>`)
  parts.push(`<text x="175" y="52" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">Desk A — thread one</text>`)
  parts.push(`<text x="400" y="52" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">the shared counter</text>`)
  parts.push(`<text x="625" y="52" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">Desk B — thread two</text>`)
  parts.push(`<text x="24" y="101" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">t1</text>`)
  parts.push(`<rect x="50" y="74" width="250" height="50" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="175" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">reads count</text>`)
  parts.push(`<text x="175" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">sees 41 — its own register</text>`)
  parts.push(`<line x1="302" y1="99" x2="323" y2="99" stroke="#64748b" stroke-width="1.0" marker-end="url(#jav71loArrow)"/>`)
  parts.push(`<rect x="325" y="74" width="150" height="50" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="400" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">count = 41</text>`)
  parts.push(`<text x="400" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">untouched so far</text>`)
  parts.push(`<text x="24" y="165" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">t2</text>`)
  parts.push(`<rect x="500" y="138" width="250" height="50" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="625" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">reads count</text>`)
  parts.push(`<text x="625" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">sees 41 — the same 41</text>`)
  parts.push(`<line x1="498" y1="163" x2="477" y2="163" stroke="#64748b" stroke-width="1.0" marker-end="url(#jav71loArrow)"/>`)
  parts.push(`<rect x="325" y="138" width="150" height="50" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="400" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">count = 41</text>`)
  parts.push(`<text x="400" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">still untouched</text>`)
  parts.push(`<text x="24" y="229" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">t3</text>`)
  parts.push(`<rect x="50" y="202" width="250" height="50" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="175" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">adds 1 · writes 42</text>`)
  parts.push(`<text x="175" y="242" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the field becomes 42</text>`)
  parts.push(`<line x1="302" y1="227" x2="323" y2="227" stroke="#64748b" stroke-width="1.0" marker-end="url(#jav71loArrow)"/>`)
  parts.push(`<rect x="325" y="202" width="150" height="50" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">count = 42</text>`)
  parts.push(`<text x="400" y="242" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">A’s write lands</text>`)
  parts.push(`<text x="24" y="293" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">t4</text>`)
  parts.push(`<rect x="500" y="266" width="250" height="50" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="625" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">adds 1 · writes 42</text>`)
  parts.push(`<text x="625" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the SAME 42 — B never saw A’s</text>`)
  parts.push(`<line x1="498" y1="291" x2="477" y2="291" stroke="#64748b" stroke-width="1.0" marker-end="url(#jav71loArrow)"/>`)
  parts.push(`<rect x="325" y="266" width="150" height="50" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">count = 42</text>`)
  parts.push(`<text x="400" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">B’s write lands on 42</text>`)
  parts.push(`<rect x="50" y="334" width="450" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="275" y="357" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">2 sign-ups happened past 41 — the counter holds 42</text>`)
  parts.push(`<text x="275" y="378" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">ONE registration is silently lost</text>`)
  parts.push(`<rect x="520" y="334" width="230" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="635" y="361" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#dc2626">the honest 43</text>`)
  parts.push(`<line x1="578" y1="356" x2="692" y2="356" stroke="#dc2626" stroke-width="2.0"/>`)
  parts.push(`<text x="635" y="381" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">never arrives</text>`)
  parts.push(`<rect x="40" y="406" width="720" height="50" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="426" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the lost update is SILENT — no exception, no warning</text>`)
  parts.push(`<text x="400" y="446" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">just a wrong number, different from run to run</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks71b: Block[] = [
  {
    kind: 'heading',
    text: 'The lost update — 41, 42, and the 43 that never arrives',
  },
  {
    kind: 'para',
    text: 'Zoom the morning down to one instant. The shared counter currently holds 41 — forty-one members stamped onto the roster — and both desks happen to reach their stamp calls inside the same sliver of time. Nothing about either desk is wrong: each is executing an honest, well-tested, single-desk loop, and each loop is running exactly as ch.2 through ch.6 taught loops to run. The question is what two honest loops do to each other when their censuses overlap on one field.',
  },
  {
    kind: 'para',
    text: 'Follow the pinned walk moment by moment. At t1 desk A executes its READ and the register it receives holds 41; the field still says 41. At t2 desk B executes its READ and gets the same 41 — the field has not moved, so the value is not even stale yet; it is simply still true. At t3 desk A completes its census: the ADD makes 42 in the register, the WRITE stores 42, and the field honestly becomes 42. At t4 desk B completes its census from its own register — the ADD makes 42, the WRITE stores 42 — and the field becomes 42 again, which is to say it does not change at all.',
  },
  {
    kind: 'table',
    caption: 'The interleave, moment by moment — two private registers, one field, one vanishing sign-up.',
    head: ['Moment', 'Desk A', 'the shared counter', 'Desk B'],
    rows: [
      ['t1', 'reads the field — sees 41', 'count = 41', '…'],
      ['t2', '…', 'count = 41', 'reads the field — sees 41'],
      ['t3', 'adds one, writes 42', 'count = 42', '…'],
      ['t4', '…', 'count = 42 — the same 42', 'adds one, writes 42 (from its stale 41)'],
      ['the verdict', 'one sign-up stamped', '42 — one short', 'one sign-up stamped'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The tiny lost-update walk. Both desks read 41; desk A writes 42; desk B — still computing from its stale 41 — writes the same 42, and the counter holds 42 though two sign-ups happened past 41. The honest 43, struck through on the right, never arrives; the loss is silent.',
    svg: jav71LostSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the lost-update interleave step by step and name exactly what was lost',
    steps: [
      'Take the counter at 41 — forty-one members stamped — and both desks arriving inside the same sliver of time, each running its own counter++ on the one shared field.',
      'So, at moment t1 desk A reads the field into its register and sees 41; at t2 desk B does the same and also sees 41 — two private registers now both hold 41, and the field itself is still untouched.',
      'Now, at t3 desk A adds one to its register and writes 42 back, so the field honestly becomes 42; at t4 desk B, still computing from its own copy of 41, adds one and also writes 42 — B’s write lands on top of A’s identical result.',
      'Check the arithmetic against the paperwork: two sign-ups genuinely happened past 41, so the honest value is $41 + 1 + 1 = 43$ — but the field holds 42, because B’s write landed on the value A had already produced from the same 41.',
      'Hence exactly one registration is lost — the honest 43 never arrives — and nothing anywhere complains: no exception, no warning, just a tally one short of the truth, with two members believing they are on the roster.',
    ],
    answer: 'The counter ends at 42 though two sign-ups happened past 41; the honest 43 never arrives. One registration is silently lost — desk B computed from the 41 it read before desk A’s write, and its 42 simply overwrote A’s.',
  },
  {
    kind: 'equation',
    latex: '41 + 1 + 1 = 43',
    note: 'The honest arithmetic of the tiny walk: two sign-ups past 41. The broken interleave leaves the field at 42 — one whole registration short, and silent about it.',
  },
  {
    kind: 'para',
    text: 'Name what was lost, because the arithmetic makes it exact. Two sign-ups genuinely happened past 41 — two members walked away from the desks believing they were on the roster — so the honest value is 43. The field holds 42. One whole registration is gone: not delayed, not queued, not repairable by any later step — simply never recorded, and the ledger is permanently one short. No retry will ever come, because no one knows a retry is owed.',
  },
  {
    kind: 'para',
    text: 'Now the silence, which is the walk’s most important property. The exceptions of ch.5.1 were, whatever else, honest: an ArithmeticException stops the program, prints its trace, and points at the line that broke. The lost update does none of that — both loops complete, both desks close cleanly, the program exits normally with a total that is simply wrong. The announcing exception and the silent wrong number are the two great failure families of this book, and the second is by far the harder one: an announced failure demands attention, while a silent one demands suspicion.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Fifty clean runs prove nothing',
    text: 'The honesty pin of the broken counter: the failure needs unlucky timing, so a program can pass fifty runs and fail on the fifty-first. “It worked when I tried it” is not evidence of correctness — it is a schedule you happened to enjoy. The disciplined question is never “did it print 2,000 today?” but “is every pair of accesses to the shared field protected by one of the doors this chapter prices?” Only the second question has a stable answer.',
  },
  {
    kind: 'para',
    text: 'The verdict on the mechanism deserves its own paragraph: the scheduler may pause a thread between any two of its steps — any two, without warning, at every boundary the machine exposes. The two gaps in the census are therefore permanently open doors, and a door that is always open will eventually be walked through. This is why “it worked on my machine” means nothing here: a schedule that dodged both gaps for a thousand runs is still a schedule, and schedules change with load, with hardware, with the version of everything. The race is not improbable; it is merely patient.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Race condition',
        def: 'A failure whose arrival depends on the relative timing or interleaving of two threads — the correctness of the result relies on lucky timing. The broken counter is a race; its varying total is the fingerprint.',
      },
      {
        term: 'Atomicity',
        def: 'The all-or-nothing property: an operation executes as one indivisible unit, so other threads see it complete or absent, never half-done. counter++ has it in appearance only — the census proves otherwise.',
      },
      {
        term: 'Lost update',
        def: 'A write silently overwritten because its author computed from a value another thread had already replaced. In the tiny walk, desk B’s 42 lands on top of desk A’s — and the honest 43 never arrives.',
      },
      {
        term: 'Intrinsic lock',
        def: 'The built-in, one-per-object lock that the synchronized keyword acquires on method entry and releases on exit. A desk holding it excludes the other desk entirely.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Race condition and atomicity, formally named',
    text: 'A race condition is a failure whose correctness depends on the relative timing of two threads — the right answer arrives only through lucky interleaving. Atomicity is the cure’s name: an operation is atomic when, from any other thread’s perspective, it either happens completely or does not happen at all — never half. The three-operation census of counter++ is the atomicity failure in miniature; the vanished 43 is the race condition in miniature; every fix in this chapter is a way to restore the second word using the first.',
  },
  {
    kind: 'heading',
    text: 'The lock door — one desk at a time, guaranteed',
  },
  {
    kind: 'para',
    text: 'Once you see the census, the fix almost designs itself: make the three operations indivisible. Java has a word for that built into the language from its first days, and it is not a library import — it is the synchronized keyword. Declaring a method synchronized attaches it to the one lock every object already carries, so the shared counter becomes its own gate. The door it opens is this section’s subject; a second door with no waiting line — the hardware’s own promise — waits one section beyond it.',
  },
  {
    kind: 'algorithm',
    title: 'The synchronized counter — the intrinsic lock guards the census',
    lines: [
      { code: 'class LockedCounter {', note: 'the same two lines of state as before' },
      { code: '  private int count = 0;', note: 'the same shared field' },
      { code: '  synchronized void stamp() { count++; }', note: 'take the counter’s intrinsic lock on entry — release on exit' },
      { code: '  synchronized int total() { return count; }', note: 'the read goes through the same door — a memory point 7.2 prices' },
      { code: '}', note: 'one word added — the interleaving is gone' },
    ],
    note: 'The keyword changes nothing about the census — counter++ is still three operations. What changes is the door: only one desk may be inside stamp at a time, so no other desk’s steps can fit into either gap. Run the morning and the tally is 2,000 — exactly, identically, on every single run.',
  },
  {
    kind: 'para',
    text: 'What the keyword buys is exclusion, and the object to thank is the object itself. Every Java object carries exactly one intrinsic lock; a synchronized instance method takes that object’s lock on entry and releases it on exit — the code runs as written, but the guarantee is per-object. While desk A is inside stamp holding the lock, desk B’s call to stamp blocks at the door: it does not error, it does not skip, and it does not return — it waits. When A’s call returns, the lock releases, and B enters to run its own census on whatever value A left behind.',
  },
  {
    kind: 'para',
    text: 'Notice what the lock does not change: the census. counter++ is still READ, ADD, WRITE, and the machine still executes all three inside the method. What vanished is the interleaving: no other desk’s steps can occupy either gap, because no other desk can be inside the door at all. The serial order of whole increments is restored — A’s three operations then B’s three, or B’s then A’s, but never a mixture. So every one of the 2,000 sign-ups adds exactly one to the field and none is overwritten, and the total is 2,000 exact — on every run, with no variance left to explain away.',
  },
  {
    kind: 'table',
    caption: 'The broken counter against the synchronized counter — same field, same census, one door apart.',
    head: ['', 'the broken counter', 'the synchronized counter'],
    rows: [
      ['the increment', 'three operations, interleavable anywhere', 'three operations — one desk inside at a time'],
      ['the other desk', 'steps into any gap it finds', 'blocks at the door until the lock is released'],
      ['the printed total', 'fewer than 2,000 — varies run to run', '2,000 EXACT — every run'],
      ['the failure mode', 'the silent wrong number', 'none'],
    ],
  },
  {
    kind: 'para',
    text: 'The door has a price, and honesty requires pricing it. While one desk stamps, the other stands at the door — waiting, doing nothing useful — and for the club’s tiny counter that price is invisible. Scale the hall up and the price scales too: a door held too long turns a two-desk morning into a one-desk morning with extra steps, and doors taken in careless orders can deadlock entirely — a trap 7.4 will price properly when the executors arrive. There is a second door with no waiting line at all — the hardware’s own conditional write — and it is the next section’s subject.',
  },
  {
    kind: 'para',
    text: 'One more discipline before the door changes. The lock only excludes if both desks use the same one: the guarantee belongs to the object whose lock is taken, so two counter objects, or one desk forgetting the keyword, both land silently back in the broken world. And the lock is not only about exclusion — it also carries memory guarantees between the desks, a story the memory model of 7.2 will make precise. For now the club’s rule is enough: shared mutable state, one lock, and every entrance and every read through the same door.',
  },
]

// ---------------------------------------------------------------------------
// seat 71 part part-jav71-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE TWO DOORS: the synchronized lock (one at a     */
/* time) beside the CAS door (the compare-and-swap conditional write), */
/* both landing on 2,000 exact.                                         */
/* ------------------------------------------------------------------ */

function jav71DoorsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 460" role="img" aria-label="The two doors. Left, the synchronized door: one intrinsic lock per object, a desk holding it runs its three steps alone, the other desk waits at the door, total 2,000 exact every run. Right, the CAS door: compare-and-swap, the hardware conditional write — write the new value only if the field still holds the value seen, otherwise retry; on the tiny walk A swaps 41 to 42 and B retries to 43; total 2,000 exact with no lock held.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the two doors — both land on 2,000 exact, every run</text>`)
  parts.push(`<rect x="40" y="56" width="350" height="310" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="215" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE SYNCHRONIZED DOOR</text>`)
  parts.push(`<path d="M 197 104 v -10 a 18 18 0 0 1 36 0 v 10" fill="none" stroke="#2563eb" stroke-width="2.0"/>`)
  parts.push(`<rect x="180" y="104" width="70" height="46" rx="6" fill="#2563eb"/>`)
  parts.push(`<text x="215" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">LOCK</text>`)
  parts.push(`<text x="215" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the intrinsic lock — one per object</text>`)
  parts.push(`<text x="215" y="198" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">desk A holds it: its 3 steps run alone</text>`)
  parts.push(`<text x="215" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">desk B blocks at the door — then enters</text>`)
  parts.push(`<text x="215" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">serialised: A’s steps · then B’s steps</text>`)
  parts.push(`<rect x="65" y="252" width="300" height="54" rx="8" fill="#059669"/>`)
  parts.push(`<text x="215" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">total: 2,000 EXACT — every run</text>`)
  parts.push(`<text x="215" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">cost: the other desk waits</text>`)
  parts.push(`<text x="215" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the keyword: synchronized</text>`)
  parts.push(`<text x="215" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the wait is the price of one-at-a-time</text>`)
  parts.push(`<rect x="410" y="56" width="350" height="310" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="585" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">THE CAS DOOR</text>`)
  parts.push(`<defs><marker id="jav71drArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<rect x="462" y="100" width="96" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="510" y="121" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">expected 41</text>`)
  parts.push(`<line x1="560" y1="117" x2="610" y2="117" stroke="#059669" stroke-width="1.5" marker-end="url(#jav71drArrow)"/>`)
  parts.push(`<rect x="612" y="100" width="96" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="660" y="121" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">new 42</text>`)
  parts.push(`<text x="585" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">compare-and-swap — the conditional write</text>`)
  parts.push(`<text x="585" y="198" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">write 42 ONLY IF the field still reads 41</text>`)
  parts.push(`<text x="585" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">if it moved — the swap fails, the desk retries</text>`)
  parts.push(`<text x="585" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the tiny walk: A swaps 41 → 42 · B retries to 43</text>`)
  parts.push(`<text x="585" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">no lock held — nothing ever waits</text>`)
  parts.push(`<rect x="435" y="272" width="300" height="54" rx="8" fill="#059669"/>`)
  parts.push(`<text x="585" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">total: 2,000 EXACT — every run</text>`)
  parts.push(`<text x="585" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">cost: retries when desks collide</text>`)
  parts.push(`<text x="585" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the class: AtomicLong — lock-free</text>`)
  parts.push(`<rect x="40" y="384" width="720" height="50" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="404" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the lock door makes the other desk WAIT · the CAS door makes it RETRY</text>`)
  parts.push(`<text x="400" y="424" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">both doors make the three-step census indivisible — both land on 2,000 exact</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure A — THE ATOMICITY CENSUS: the read/add/write ladder  */
/* with the two interleave gaps the scheduler can pause inside.         */
/* ------------------------------------------------------------------ */

function jav71CensusSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 400" role="img" aria-label="The atomicity census. One counter++ statement executes as three operations — read, add, write — with two gaps between them. Red arrows show the other desk stepping in through either gap: between read and add, and between add and write. The scheduler may pause a thread inside any gap.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the atomicity census — one statement, three operations, two gaps</text>`)
  parts.push(`<text x="220" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">Desk A — counter++</text>`)
  parts.push(`<text x="580" y="54" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">Desk B — its own counter++</text>`)
  parts.push(`<rect x="90" y="66" width="260" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="220" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">1 · READ</text>`)
  parts.push(`<text x="220" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">fetch count into a register</text>`)
  parts.push(`<rect x="450" y="66" width="260" height="52" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="580" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">1 · READ</text>`)
  parts.push(`<text x="580" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">the same census, on the same field</text>`)
  parts.push(`<rect x="90" y="156" width="260" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="220" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">2 · ADD</text>`)
  parts.push(`<text x="220" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">compute the register plus one</text>`)
  parts.push(`<rect x="450" y="156" width="260" height="52" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="580" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">2 · ADD</text>`)
  parts.push(`<text x="580" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">desk B is paused here too</text>`)
  parts.push(`<rect x="90" y="246" width="260" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="220" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">3 · WRITE</text>`)
  parts.push(`<text x="220" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">store the result back into count</text>`)
  parts.push(`<rect x="450" y="246" width="260" height="52" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="580" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">3 · WRITE</text>`)
  parts.push(`<text x="580" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">the overwriting write</text>`)
  parts.push(`<defs><marker id="jav71ceArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<line x1="448" y1="137" x2="352" y2="137" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#jav71ceArrow)"/>`)
  parts.push(`<text x="400" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="4">gap 1 — between READ and ADD</text>`)
  parts.push(`<line x1="448" y1="227" x2="352" y2="227" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#jav71ceArrow)"/>`)
  parts.push(`<text x="400" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="4">gap 2 — between ADD and WRITE</text>`)
  parts.push(`<rect x="40" y="330" width="720" height="50" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the scheduler may pause a thread between ANY two operations</text>`)
  parts.push(`<text x="400" y="370" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">two gaps per increment — the race window is real, not hypothetical</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure B — THE STOP-FLAG WALK: the un-seen false, the loop  */
/* that never ends, and the volatile fix.                               */
/* ------------------------------------------------------------------ */

function jav71StopSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 410" role="img" aria-label="The stop-flag walk. Left, without volatile: the closing desk writes false to its own copy, but the looping desk keeps reading a stale thread-local copy that still says true, so the loop never ends. Right, with volatile: every read sees the latest write, the false arrives, and the loop ends promptly.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the stop-flag walk — the write the other desk never sees</text>`)
  parts.push(`<rect x="30" y="52" width="360" height="290" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="210" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">WITHOUT volatile — the loop never ends</text>`)
  parts.push(`<rect x="60" y="96" width="300" height="40" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="210" y="121" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the shared field isOpen — plain boolean</text>`)
  parts.push(`<rect x="60" y="156" width="150" height="100" rx="8" fill="#94a3b8" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="135" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">desk A — the loop</text>`)
  parts.push(`<text x="135" y="198" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">reads its copy:</text>`)
  parts.push(`<text x="135" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">true · true · true</text>`)
  parts.push(`<text x="135" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">while (isOpen)</text>`)
  parts.push(`<rect x="240" y="156" width="150" height="100" rx="8" fill="#94a3b8" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="315" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">desk B — the closer</text>`)
  parts.push(`<text x="315" y="198" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">writes false at 21:00</text>`)
  parts.push(`<text x="315" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">to its own copy</text>`)
  parts.push(`<text x="315" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">un-seen by desk A</text>`)
  parts.push(`<text x="210" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">nothing forces a refresh — the copies may disagree</text>`)
  parts.push(`<text x="210" y="302" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the loop spins on a stale true — it may never end</text>`)
  parts.push(`<rect x="410" y="52" width="360" height="290" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">WITH volatile — the loop ends promptly</text>`)
  parts.push(`<rect x="440" y="96" width="300" height="40" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="590" y="121" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the shared field isOpen — volatile</text>`)
  parts.push(`<rect x="440" y="156" width="150" height="100" rx="8" fill="#94a3b8" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="515" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">desk A — the loop</text>`)
  parts.push(`<text x="515" y="198" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">every read sees</text>`)
  parts.push(`<text x="515" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the LATEST write</text>`)
  parts.push(`<text x="515" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">false — it ends</text>`)
  parts.push(`<rect x="620" y="156" width="150" height="100" rx="8" fill="#94a3b8" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="695" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">desk B — the closer</text>`)
  parts.push(`<text x="695" y="198" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">writes false</text>`)
  parts.push(`<text x="695" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">visible at once</text>`)
  parts.push(`<text x="695" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">seen by every read</text>`)
  parts.push(`<text x="590" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">one word marks the field shared —</text>`)
  parts.push(`<text x="590" y="302" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">no stale copies — the false arrives</text>`)
  parts.push(`<rect x="30" y="358" width="740" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="383" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">visibility is not atomicity — volatile fixes the un-seen write, and never fixes counter++</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks71c: Block[] = [
  {
    kind: 'heading',
    text: 'The CAS door — the promise the hardware keeps',
  },
  {
    kind: 'para',
    text: 'The lock door makes the other desk wait; the second door makes nobody wait at all. The java.util.concurrent.atomic package — the atomic package for short — holds classes whose updates ride compare-and-swap, the hardware’s conditional write, and AtomicLong and AtomicInteger are the two the club needs. The idea is one sentence long. A desk that wants to update a shared value locks nothing: it reads, computes, and then asks the hardware — write my new value only if the field still holds the value I read; if it has moved, tell me, and I will look again.',
  },
  {
    kind: 'algorithm',
    title: 'The CAS counter — the atomic classes, lock-free',
    lines: [
      { code: 'import java.util.concurrent.atomic.AtomicLong;', note: 'the atomic package — hardware-backed, no locks' },
      { code: 'class CasCounter {', note: 'the same shape as the broken Counter' },
      { code: '  private final AtomicLong count = new AtomicLong(0);', note: 'an atomic holder, not a plain int' },
      { code: '  void stamp() { count.incrementAndGet(); }', note: 'atomic — the compare-and-swap conditional write' },
      { code: '  long total() { return count.get(); }', note: 'the plain read' },
      { code: '}', note: 'no synchronized anywhere — and the total never varies' },
    ],
    note: 'incrementAndGet reads, adds and stores as one machine-guaranteed unit — if another desk moved the value in between, the hardware refuses the swap and the method retries on the fresh value. The desks never lock the counter; they only ever ask the memory system to keep a promise.',
  },
  {
    kind: 'para',
    text: 'Price the tiny walk through this door and the lost update simply fails to get lost. Desk A reads 41 and computes 42, then asks the hardware to write 42 only if the field still reads 41 — it does, so the write lands. Desk B, holding its own computation from the same 41, asks to write 42 only if the field still reads 41 — but it reads 42 now, so the hardware refuses: B’s swap fails. B re-reads, gets 42, computes 43, and asks again — this time the expectation matches, the write lands, and the honest 43 arrives. Nothing waited, nothing was lost, and no lock was ever held; the collision was paid for in one retry.',
  },
  {
    kind: 'figure',
    caption: 'The two doors, side by side. The synchronized door acquires the object’s one intrinsic lock — the other desk waits outside; the CAS door asks the hardware to write only if the field still holds the value the writer saw — a collision means a retry, not a wait. Both doors make the three-operation census indivisible, and both land on 2,000 exact.',
    svg: jav71DoorsSvg(),
  },
  {
    kind: 'para',
    text: 'That is the whole trade between the two doors. The lock door is pessimistic: one desk inside, the other parked; the cost is waiting, the benefit is simplicity. The CAS door is optimistic: everyone tries, the hardware arbitrates in a single machine step, and the loser retries — the cost is the retry, the benefit is that nobody ever parks. Under the club’s gentle contention the retries are rare and both doors land on 2,000 exact; under heavy contention the retries stack up and the waiting door can win again. Choosing between them is engineering, not doctrine — but both are doors, and volatile, which meets us in the next section, is not one, whatever it looks like.',
  },
  {
    kind: 'heading',
    text: 'The unseen write — visibility, volatile, and the closing verdict',
  },
  {
    kind: 'para',
    text: 'Atomicity is not the only way a shared program goes wrong, and the second way is quieter still. A write performed by one desk may sit un-seen by the other — not because it failed, but because nothing obliges the other desk’s read to travel to where the write landed. A thread may be served its reads from a register or a cache — a thread-local copy — and a plain Java program carries no promise that the copies ever get refreshed. The wrong answer arrives without any race on the counter itself: the field can be perfectly atomic, perfectly written, and still invisible.',
  },
  {
    kind: 'para',
    text: 'The club meets this hazard at closing time. The hall’s shared flag isOpen is a plain boolean; at 21:00 the closing desk sets it to false, and the serving desk’s loop — while (isOpen) — is supposed to notice and wind down. Without a visibility guarantee the loop may read its stale copy forever: true, true, true, long after the field was written false, long after the lights should have gone out. The loop is not broken arithmetic — every condition check is a perfectly valid read of a perfectly legal copy. It is a healthy loop spinning on a stale truth, and it may never end.',
  },
  {
    kind: 'algorithm',
    title: 'The stop-flag walk — the write the loop may never see',
    lines: [
      { code: 'class RegistrationHall {', note: 'the shared hall — two desks, one flag' },
      { code: '  private boolean isOpen = true;', note: 'a plain boolean — no visibility promise attached' },
      { code: '  void serveAtTheDesk() throws InterruptedException {', note: 'one desk’s task' },
      { code: '    while (isOpen) { serveNextMember(); }', note: 'may loop forever — the false may never be seen' },
      { code: '  }', note: 'a healthy loop — on a stale truth' },
      { code: '  void closeForTheNight() { isOpen = false; }', note: 'the other desk’s write — where does it land?' },
      { code: '}', note: 'legal, compiles, and may simply never close' },
    ],
    note: 'Nothing in this program is illegal, which is the point: the plain field carries no visibility promise, and each thread may legitimately keep reading its own cached copy. The bug is not in any statement — it is in the missing promise.',
  },
  {
    kind: 'para',
    text: 'The fix for the flag is one word, and it is not a lock. Marking the field volatile tells the compiler and the machine that this field is shared: every read of it must see the latest write, and the accesses may not be reordered around it. With that word in place, the closing desk’s false arrives at the serving desk’s very next check, and the loop ends promptly. Visibility, not atomicity, was the missing promise — and one modifier supplies exactly that much and no more.',
  },
  {
    kind: 'algorithm',
    title: 'The volatile fix — one word, and the flag behaves',
    lines: [
      { code: 'class RegistrationHall {', note: 'same hall, one word different' },
      { code: '  private volatile boolean isOpen = true;', note: 'volatile — every read sees the latest write' },
      { code: '  void serveAtTheDesk() throws InterruptedException {', note: 'same loop' },
      { code: '    while (isOpen) { serveNextMember(); }', note: 'ends promptly now — the false arrives' },
      { code: '  }', note: 'the loop reads the LATEST write every time' },
      { code: '  void closeForTheNight() { isOpen = false; }', note: 'the write is visible to every reader' },
      { code: '}', note: 'the stop-flag walk, closed honestly' },
    ],
    note: 'The one-word difference is the whole fix for the flag — and it is worth staring at, because the same word applied to the counter fixes nothing at all. The next algorithm is the proof.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The volatile verdict, stated once and exactly',
    text: 'Declaring a field volatile guarantees VISIBILITY and ORDERING for that field: every read sees the latest write, and the compiler and CPU may not move accesses across it. It guarantees NOTHING for compound operations — the read, add and write of counter++ still interleave even when every one of those reads is fresh. Visibility is a promise about what a read sees; atomicity is a promise about what a sequence does. volatile buys the first, never the second.',
  },
  {
    kind: 'algorithm',
    title: 'The volatile counter — the verdict’s negative case',
    lines: [
      { code: 'class StillBrokenCounter {', note: 'do NOT do this — the standing trap' },
      { code: '  private volatile int count = 0;', note: 'visibility yes — but the ++ is still three operations' },
      { code: '  void stamp() { count++; }', note: 'still interleavable — the tiny walk still loses a sign-up' },
      { code: '  int total() { return count; }', note: 'still fewer than 2,000, still varying run to run' },
      { code: '}', note: 'the modifier changed nothing that mattered' },
    ],
    note: 'Run the registration morning on this class and the tally still comes out fewer than 2,000. Both desks can still read the same fresh 41 before either writes — fresh copies of the same moment are still the same moment. Volatile was never the fix for the broken counter; it is the fix for the un-seen write, and only that.',
  },
  {
    kind: 'para',
    text: 'Run the morning on that class and confirm the verdict with your own eyes: the tally still comes out fewer than 2,000, varying run to run. Volatile promises that every read sees the latest write — and the tiny walk still loses its sign-up, because both desks can still read the same fresh 41 before either writes; two current views of the same instant are still the same instant. The READ, ADD and WRITE still interleave. Visibility is a promise about what a read sees; atomicity is a promise about what a sequence does; and the counter needed the second, which volatile never sells.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the three fixes against the broken counter',
    steps: [
      'Take the broken program as the baseline: two desks, 1,000 sign-ups each, a plain counter++ — the printed total comes out fewer than 2,000, a different wrong number on every run.',
      'So, price the first fix: mark the increment synchronized. Every object carries one intrinsic lock, a desk holding it excludes the other entirely, and the printed total becomes 2,000 exact — every run — at the price of the other desk waiting at the door.',
      'Now, price the second fix: swap the field for an AtomicLong and call incrementAndGet. The compare-and-swap conditional write makes each census land or retry until it lands, and the total is again 2,000 exact — with no lock held and nobody waiting, only retries.',
      'Check the third candidate honestly: mark the plain field volatile. Every read now sees the latest write, but the three operations of counter++ still interleave, so the tiny walk still loses a sign-up and the total still comes out fewer than 2,000, varying run to run.',
      'Hence the pricing table: the lock buys atomicity and pays in waiting; the CAS buys atomicity and pays in retries; volatile buys only visibility, and was never a fix for the broken counter at all.',
    ],
    answer: 'Only the synchronized door and the CAS door reach 2,000 exact on every run. Volatile fixes visibility, not atomicity — a volatile counter++ still loses updates, so its total stays fewer than 2,000, varying run to run.',
  },
  {
    kind: 'table',
    caption: 'The doors priced — what each guarantees, what each costs, and what each prints.',
    head: ['the door', 'what it guarantees', 'the printed total', 'the price'],
    rows: [
      ['none — the broken counter', 'nothing — three interleavable steps', 'fewer than 2,000, varying run to run', 'a silent wrong number'],
      ['synchronized — the intrinsic lock', 'atomicity and visibility', '2,000 exact, every run', 'the other desk waits'],
      ['AtomicLong — the CAS door', 'atomicity, without a lock', '2,000 exact, every run', 'retries when desks collide'],
      ['volatile — the visibility mark', 'visibility and ordering only', 'still fewer than 2,000 — it was never the fix', 'misusing it for compound operations'],
    ],
  },
  {
    kind: 'para',
    text: 'With all three candidates priced, the lesson’s discipline can be stated in one line, and Effective Java item 78 states it: synchronize access to shared mutable data. Every shared mutable field the desks touch is either guarded by a lock, updated through the atomic classes, or marked volatile when a single read or write is genuinely all that happens — otherwise it is a bug, and a silent one. Not synchronizing is not an optimisation; it is a bug that has not been scheduled yet. There is a fourth treatment — removing the mutability altogether — and it is the best of them, but it belongs to 7.3’s immutability lesson.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Item 78, cashed into the club’s rulebook',
    text: 'Effective Java item 78 — synchronize access to shared mutable data — is the whole chapter in one sentence. The club’s version: any state two desks share and can change is either guarded (a lock, or the atomic classes), marked for visibility alone (volatile, when a single write is the whole story, as with a stop flag), or removed (immutable state — the 7.3 door). Confine it, guard it, or remove it: 7.3 prices the third treatment and finds it the safest of all, and 7.2 first turns the craft into a contract — the memory model’s happens-before rules that say exactly which reads may see which writes.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens on this lesson',
    text: 'Two items from this lesson are standing OCP material. First the census: counter++ is three operations — read, add, write — so any option that calls it “a single atomic step” is wrong regardless of field type or modifier. Second the volatile-versus-synchronized distinction: locking guarantees BOTH visibility and atomicity; volatile guarantees visibility and ordering only. A question that offers volatile as a fix for a lost update is testing exactly this — the answer is no, and the tiny walk is your proof.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'compare-and-swap (CAS)',
        def: 'The hardware conditional write: store the new value only if the field still holds the value the writer last saw — one indivisible machine step. A failed swap means someone moved first; the writer re-reads and retries.',
      },
      {
        term: 'AtomicLong',
        def: 'The lock-free counter class from the atomic package — its incrementAndGet rides compare-and-swap, so 2,000 sign-ups total 2,000 exact without any lock being held.',
      },
      {
        term: 'volatile',
        def: 'The field modifier that guarantees visibility and ordering for the marked field — every read sees the latest write — and never atomicity for compound operations such as counter++.',
      },
      {
        term: 'Visibility',
        def: 'The guarantee that one thread’s write becomes observable to another thread’s read. Without a door — a lock, volatile, or the atomic classes — a read may be served from a stale thread-local copy.',
      },
      {
        term: 'Thread-local copy',
        def: 'The register or cache copy a thread may legitimately read instead of main memory. The stop-flag walk fails precisely because nothing forces the looping desk’s copy to refresh.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s counter holds 41 and both desks run counter++ past it, with no synchronization of any kind. What does the machine actually execute for one counter++?',
        options: [
          'One indivisible machine instruction — the JVM treats the ++ as a single unit',
          'Two operations, a read and a write, because the addition happens inside the arithmetic unit between them',
          'Three operations — read the current value, add one, write the result back — and another thread may interleave between any two of them',
          'Three operations for a long field but one atomic operation for an int field such as count',
          'A variable number of operations — sometimes one, sometimes three, depending on how many threads are running',
        ],
        answer: 2,
        explain: 'The census is the lesson’s atom: counter++ is one statement in the source but three operations for the machine — READ the current value, ADD one, WRITE the result back — and the scheduler may pause the thread between any two of them, which is exactly where the other desk steps in. Option A is wrong because compact syntax is not a machine promise; the JVM never treats ++ as indivisible. Option B undercounts: the ADD is an operation of its own, and even a two-step version would still interleave. Option C is wrong because the census is the same three operations whatever the field’s type — int increments decompose just like long ones. Option D is wrong because the operation count is fixed at three; what varies run to run is the interleaving, never the census.',
      },
      {
        q: 'The committee’s first program accidentally called run() directly on the Thread object instead of start(). What actually happened?',
        options: [
          'A second thread was created, but it ran the task twice',
          'Nothing compiled — run() cannot be called on a Thread that has not been started',
          'The task’s code ran on the calling thread, one line after another — no second thread ever existed, so there was no concurrency at all',
          'The task ran on a second thread, but the main thread ended before the task could finish',
          'The run() call blocked until the task completed, then start() created the second thread',
        ],
        answer: 2,
        explain: 'run is an ordinary method: calling it directly executes the task’s body inline, on the current thread, statement by statement — no new call stack is created, and no concurrency exists at all. Only start asks the JVM to create the new call stack and schedule the task on it. Option A invents a second thread that run() never creates, and a task called once cannot run twice. Option B is wrong because the call compiles and runs — which is precisely what makes the trap dangerous. Option D describes a genuine hazard of start(), but no thread was ever created here, so nothing can outlive anything. Option E reverses the mechanics: run() called directly is just a plain call, and no later start() is waiting behind it.',
      },
      {
        q: 'In the tiny lost-update walk, both desks read 41; desk A writes 42; desk B writes 42. What is the truth about the sign-ups and the counter?',
        options: [
          'Two sign-ups happened past 41 — the honest value is 43 — but the counter holds 42: one registration is silently gone',
          'Nothing is lost — 42 is the correct total, because each desk added its own half of the value',
          'The counter self-corrects on the next read, restoring 43 without any further work',
          'The JVM throws an IllegalStateException because two threads wrote the same value',
          'Desk B’s write is rejected by the memory system, so desk B retries automatically and 43 arrives',
        ],
        answer: 0,
        explain: 'Two members were genuinely registered past 41, so the honest value is 43 — but desk B computed from the 41 it read before desk A’s write, and its 42 landed on top of A’s identical 42, so the field holds 42 and one registration is silently gone. Option B invents “halves”: both desks added one whole sign-up, and the arithmetic 41 + 1 + 1 = 43 was never in dispute. Option C is wrong because counters do not self-correct — the field sits at 42 until some thread writes it again. Option D fails because no exception is thrown anywhere; the silence is the lesson. Option E describes a guarantee a plain write does not have — only the CAS door asks the hardware to check, and this counter has no such door.',
      },
      {
        q: 'The committee marks the counter’s field volatile — and only that. What does the program now guarantee?',
        options: [
          'The total is now 2,000 exact, because volatile makes each increment atomic',
          'The total is 2,000 exact only on machines with a single processor core',
          'volatile guarantees visibility only for reads; the writes still need a synchronized block',
          'The compiler now refuses to compile counter++, because a volatile field cannot be incremented',
          'volatile guarantees visibility and ordering for the marked field — every read sees the latest write — but never atomicity for compound operations, so the increments still interleave and the total is still fewer than 2,000',
        ],
        answer: 4,
        explain: 'This is the volatile verdict in full: visibility yes (every read sees the latest write), ordering yes (accesses are not moved across the field), atomicity never — the READ, ADD and WRITE of counter++ still interleave, so the tiny walk still loses its sign-up and the total still comes out short. Option A buys the one thing volatile does not sell; only a lock or the CAS classes make the census indivisible. Option B is wrong because a single core merely changes the collision odds — preemption between two steps can still interleave the desks — so even there the contract is broken. Option C understates the guarantee: volatile covers reads AND writes of that field; what it cannot cover is the compound. Option D is wrong because the code compiles and runs — it merely still races, which is quieter and worse.',
      },
      {
        q: 'Each desk stamps 1,000 sign-ups on one shared counter. Which fix makes the printed total 2,000 exact on every single run — and why?',
        options: [
          'Marking the counter’s class final, so no subclass can break the field',
          'Making the increment synchronized — every object carries one intrinsic lock, and a desk holding it excludes the other entirely, so the three operations run one desk at a time',
          'Inserting a sleep between sign-ups, so the desks rarely collide',
          'Catching the lost-update exception at the end of each batch and adding the missing sign-ups back',
          'Printing the total twice and keeping the larger of the two numbers',
        ],
        answer: 1,
        explain: 'The intrinsic lock is the guarantee: a synchronized increment takes the counter object’s one lock on entry and releases it on exit, so while one desk runs its READ-ADD-WRITE the other blocks at the door — no interleave fits inside either gap, every one of the 2,000 sign-ups adds exactly one, and the total is 2,000 exact every run. Option A confuses inheritance with interleaving: final stops subclassing, not another thread. Option C is luck, not a contract — sleeping lowers the collision odds, but the race window stays open and a schedule change resurrects it. Option D hunts an exception that does not exist: the lost update is silent, so there is nothing to catch. Option E is superstition — a consistent wrong total read twice is still wrong, and reading a racing counter twice is itself a race.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'The club’s counter holds 41. Asha’s desk executes counter++ once. Write out the census — the operations the machine really performs — name the two gaps, and say what can happen inside each gap.',
            solution: [
              'Take the statement counter++ — one compact token pair in the source, but a census of three operations for the machine: READ the current value, ADD one, WRITE the result back.',
              'So, with the counter at 41, the desk’s thread first READS 41 into a register — the field itself is still untouched at this point.',
              'Now, the ADD computes 42 in the register; still nothing in the field has changed, and the two gaps sit between READ and ADD, and between ADD and WRITE.',
              'Check each gap honestly: in either one the scheduler may pause this desk, and Bala’s desk can interleave its own entire census on the same field.',
              'Hence counter++ is not atomic: the one-step look is the trap, and the gaps are the race windows that cost the club its total.',
            ],
            answer: 'Three operations — READ, ADD, WRITE — with a gap between READ and ADD and a second gap between ADD and WRITE; the other desk’s steps can slip through either gap.',
            figures: [
              {
                caption: 'The atomicity census of one counter++: the three operations — read, add, write — with the two gaps the scheduler can pause inside. Desk B’s steps can step through either gap, which is exactly how a sign-up gets lost.',
                svg: jav71CensusSvg(),
              },
            ],
          },
          {
            q: 'Bala, wiring the morning in a hurry, writes new Thread(desk).run(); instead of start(). Trace what the program actually does, and what the counter prints.',
            solution: [
              'Take the call run() for what it is: an ordinary method call, exactly like any other, executing on the thread that made it.',
              'So, the first desk’s task body — its 1,000 sign-ups — runs on the main thread, statement by statement; no second call stack ever exists.',
              'Now, the second desk’s run() call likewise executes on the main thread, so the two batches run one after the other, perfectly serially.',
              'Check the tally: 1,000 sign-ups, then another 1,000 — the counter prints 2,000, and it would print 2,000 on every run.',
              'Hence the trap’s sting: the program “works” precisely because the concurrency was never created — start(), not run(), is the line that opens the second desk.',
            ],
            answer: 'Both batches run serially on the main thread; the counter always prints the honest 2,000 — no concurrency exists to break it.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The counter holds 41. The desks interleave exactly as the pinned walk: A reads, B reads, A writes, B writes. Give the field’s final value, the honest value, how many registrations were lost — then say what happens when the very next sign-up completes cleanly.',
            solution: [
              'Take the pinned order: at t1 desk A reads 41, at t2 desk B reads 41, at t3 desk A adds one and writes 42, at t4 desk B adds one and writes 42.',
              'So, after t4 the field holds 42 — desk B’s write lands on the very value desk A already wrote, because B never saw A’s 42.',
              'Now, count the paperwork: two sign-ups genuinely happened past 41, so the honest value is 41 + 1 + 1 = 43 — one registration is missing.',
              'Check with the next arrival: the next desk census reads 42, adds one, and writes 43 — so the honest 43 does arrive at last, but one sign-up late, and the ledger remains permanently one short.',
              'Hence the walk’s name: the lost update — a whole sign-up computed from a stale moment and overwritten in silence, with no exception to announce it.',
            ],
            answer: 'The field holds 42 though two sign-ups happened past 41 — the honest 43 is one sign-up late; one registration is silently lost, and the ledger stays one short forever.',
          },
          {
            q: 'The committee marks stamp and total synchronized. Walk one increment of desk A while desk B tries to enter, and state the printed total after both 1,000-sign-up batches.',
            solution: [
              'Take desk A entering stamp: it must first acquire the counter object’s intrinsic lock — one lock per object, taken on entry.',
              'So, A’s three operations run as a guarded unit, and desk B, arriving mid-census, does not error and does not skip — it blocks at the door, waiting.',
              'Now, A finishes and the lock releases on exit; B enters and runs its own census on the fresh value A left behind.',
              'Check the arithmetic: each of the 2,000 sign-ups adds exactly one to the field, and no interleave can fit inside either gap, because no other desk can be inside the door.',
              'Hence the printed total: 2,000 EXACT — identically, on every single run, with no variance left to explain away.',
            ],
            answer: 'A holds the lock, B blocks at the door until release, and the total prints 2,000 exact on every run.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Rewrite the counter with an AtomicLong and walk the same tiny walk — desk A’s increment and desk B’s increment past 41 — showing what the hardware does at each write, and why nothing ever waits.',
            solution: [
              'Take the AtomicLong holding 41: desk A reads 41 and computes 42, exactly as in the broken walk.',
              'So, A asks the hardware to write 42 only if the field still reads 41 — the compare-and-swap — and it does still read 41, so A’s write lands.',
              'Now, desk B, holding its own 42 computed from the same 41, asks to write it only if the field still reads 41 — it reads 42 now, so B’s swap fails.',
              'Check B’s recovery: B re-reads 42, computes 43, and swaps again — the expectation matches, the write lands, and the honest 43 arrives after one retry.',
              'Hence 2,000 exact without a lock: every sign-up either lands or retries until it lands — nothing is lost, nothing waits, and the collision is paid for in retries.',
            ],
            answer: 'A’s swap 41 to 42 succeeds; B’s first swap fails because the field reads 42; B re-reads, computes 43, and succeeds — the honest 43 arrives, lock-free, at the cost of one retry.',
          },
          {
            q: 'The hall’s is-open flag is a plain boolean. The closing desk sets it false at 21:00; the serving desk’s loop never notices. Name the failure, explain why a lock on the counter would not fix it, and give the one-word fix that works — and say why the same word would NOT rescue the broken counter.',
            solution: [
              'Take the two threads and the flag: the closer WRITES false; the server READS is-open inside its loop condition, again and again.',
              'So, the failure is visibility, not atomicity — the server’s reads may be served from a thread-local copy that still says true, so the loop spins on a stale truth and may never end.',
              'Now, check why the counter’s door is irrelevant: the counter is never touched here — no lock or AtomicLong on the counter guards a different field, and the flag has its own missing promise.',
              'Check the one-word fix: mark the field volatile — every read now sees the latest write, the false arrives, and the loop ends promptly.',
              'Hence the verdict’s shape: volatile buys visibility for a single flag, and it would NOT rescue counter++ — the three operations still interleave, so the tiny walk would still lose its sign-up; two different hazards, two different doors.',
            ],
            answer: 'A visibility failure — the un-seen false; volatile is the fix, because every read then sees the latest write. No lock on the counter helps, and volatile on the counter would fix nothing: the increments would still interleave.',
            figures: [
              {
                caption: 'The stop-flag walk. On the left, the plain boolean: the closing desk writes false, but the looping desk may keep reading a stale thread-local copy — true, forever — so the loop never ends. On the right, the volatile field: every read sees the latest write, the false arrives, and the loop ends promptly.',
                svg: jav71StopSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 72 part part-jav72-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE CONTRACT: the Java Memory Model drawn as the    */
/* rulebook standing between the club's two registration desks and the */
/* machine room beneath them — the three games that stay legal unless */
/* an edge of happens-before forbids them.                            */
/* ------------------------------------------------------------------ */

function jav72ContractSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 410" role="img" aria-label="The contract. Desk A and desk B, the two registration desks, sit above a contract plate labelled the Java Memory Model, which says which reads may see which writes. Arrows run from each desk to the contract. Below the contract, three machine boxes: the compiler may reorder the instructions it issues, the CPU may execute out of order, the caches may delay the writes — each game invisible to one thread. A dashed amber line drops from the contract to the machine row, and the bottom strip states the law: one desk alone never notices, two desks see through it.">`)
  parts.push(`<defs><marker id="jav72aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the memory contract — who may see what, and when</text>`)
  // desk A — the left thread
  parts.push(`<rect x="48" y="44" width="214" height="100" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="155" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">desk A — thread A</text>`)
  parts.push(`<text x="155" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">stamps its 1,000 sign-ups</text>`)
  parts.push(`<text x="155" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">runs on its own core</text>`)
  // desk B — the right thread
  parts.push(`<rect x="538" y="44" width="214" height="100" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="645" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">desk B — thread B</text>`)
  parts.push(`<text x="645" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">reads the shared counter</text>`)
  parts.push(`<text x="645" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">runs on its own core</text>`)
  // the contract plate between them
  parts.push(`<rect x="293" y="40" width="214" height="108" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="66" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE CONTRACT</text>`)
  parts.push(`<text x="400" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the Java Memory Model</text>`)
  parts.push(`<text x="400" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">which reads may see</text>`)
  parts.push(`<text x="400" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">which writes</text>`)
  // the desks touch the contract
  parts.push(`<line x1="262" y1="94" x2="291" y2="94" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72aArrow)"/>`)
  parts.push(`<line x1="538" y1="94" x2="509" y2="94" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72aArrow)"/>`)
  // the drop to the machine row, and the amber honesty between
  parts.push(`<line x1="400" y1="148" x2="400" y2="194" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="400" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="4">the machine may play its three games — unless an edge forbids them</text>`)
  // the machine row — three legal games
  parts.push(`<rect x="48" y="196" width="214" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="155" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the compiler</text>`)
  parts.push(`<text x="155" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">may reorder instructions</text>`)
  parts.push(`<text x="155" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">registers, loop hoisting</text>`)
  parts.push(`<text x="155" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one thread never notices</text>`)
  parts.push(`<rect x="293" y="196" width="214" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the CPU</text>`)
  parts.push(`<text x="400" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">may execute out of order</text>`)
  parts.push(`<text x="400" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">parallel pipelines</text>`)
  parts.push(`<text x="400" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one thread never notices</text>`)
  parts.push(`<rect x="538" y="196" width="214" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="645" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the caches</text>`)
  parts.push(`<text x="645" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">may delay the writes</text>`)
  parts.push(`<text x="645" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">per-core cached copies</text>`)
  parts.push(`<text x="645" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one thread never notices</text>`)
  // the law strip
  parts.push(`<rect x="48" y="316" width="704" height="76" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">one desk alone never notices — the as-if-serial illusion holds</text>`)
  parts.push(`<text x="400" y="368" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">two desks see through it — the contract is the only promise between them</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks72a: Block[] = [
  {
    kind: 'heading',
    text: 'Why the machine was allowed to break the counter',
  },
  {
    kind: 'para',
    text: 'Lesson 7.1 ended owing us an answer. The Sahyadri Trek Club opened club year 2026 with two registration desks — two threads — sharing one sign-up counter, each desk stamping 1,000 sign-ups for an honest total of 2,000. The naive counter++ broke: the program observed fewer than 2,000, and — the detail that mattered most — a different wrong number on every run. We named the crime with the atomicity census (counter++ is three steps: read, add, write) and caught the tiny lost update red-handed: both desks read 41, both wrote 42, and the honest 43 never arrived. Two doors then fixed it: the intrinsic lock, which serialised the desks to a 2,000-exact total, and the compare-and-swap inside AtomicLong, which reached 2,000 exact without a lock at all. What we never asked is the question this lesson exists to answer: who permitted the machine to behave that way?',
  },
  {
    kind: 'para',
    text: 'The unsettling answer is that nobody malfunctioned. The broken counter was not a compiler bug, not a faulty chip, not a scheduler glitch: every wrong number it ever printed was behaviour the platform is allowed to exhibit. Java deliberately separates what your program says from what the machine does, and between the two stands a written contract that enumerates exactly which observations are guaranteed and which are left to the machine’s discretion. That contract is the Java Memory Model — the JMM — and it is the most misunderstood abbreviation in Java concurrency. Without it there is nothing to argue with: the compiler and the CPU may reorder freely and the program has no promises at all. With it, reasoning about the two desks becomes almost mechanical, because every guarantee arrives as a named, checkable edge between two actions. Ch. 1’s platform bet is cashed here: the threads exist because the JVM is a platform, and a platform must say what its memory promises.',
  },
  {
    kind: 'para',
    text: 'Start from the picture most programmers carry without noticing they carry it: memory as one whiteboard in the club room. A desk writes 42; the write lands instantly; any desk that reads afterwards sees 42; and every desk sees every write in the same order. The formal name for this picture is sequential consistency — one global order of all actions, every read fetching the newest write in that order. It is a lovely picture, and no modern machine promises it. Real compilers reorder the instructions they emit, real processors execute out of order across parallel pipelines, and real memory systems let each core keep its own cached copy of shared data. A language that demanded sequential consistency on this hardware would be forbidding most of what makes computers fast.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Java Memory Model (JMM)',
        def: 'The contract between the Java program and the machine: the rules that say which reads are guaranteed to see which writes. Outside its guarantees the compiler, the CPU and the caches may reorder and delay freely — a program that relies on more has no promises at all.',
      },
      {
        term: 'Action',
        def: 'One step the memory model reasons about — a read or write of a variable, a lock or unlock of a monitor, the start of a thread, the return of a join. Happens-before orders actions, not whole threads and not whole methods.',
      },
      {
        term: 'Sequential consistency',
        def: 'The idealised execution picture — one global order of all actions, every read seeing the newest write in that order. Real hardware does not provide it; a correctly synchronised Java program nevertheless behaves as if it did.',
      },
      {
        term: 'As-if-serial illusion',
        def: 'The guarantee that within one thread, every game the machine plays stays invisible: the thread observes its own actions in the order the source code wrote them. One desk never notices; two desks do.',
      },
      {
        term: 'Memory barrier',
        def: 'The machine-room instruction the JVM inserts wherever the contract requires an edge — the price the hardware pays to keep a promise. Java programmers never write barriers; they write synchronized and volatile, and the JVM places them.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The JMM verdict',
    text: 'The Java Memory Model is the contract that says which reads may see which writes. Without it, the compiler and the CPU may reorder freely and the program has no promises. Every guarantee in this chapter — every single one — is a happens-before edge: a written, named, checkable ordering between two actions. No edge, no promise; that is the whole contract in four words.',
  },
  {
    kind: 'para',
    text: 'It helps to picture the JMM as the club’s constitution standing between the two desks and the machine room. The constitution does not control what the machine can do — pipelined execution, register allocation and per-core caches are exactly why modern hardware is fast, and the contract’s authors had no intention of outlawing them. What the constitution controls is what the machine may do unnoticed. Every trick is permitted as long as no single thread can tell the difference; the moment two threads share data, the tricks become visible, and only the contract’s edges forbid them. Performance on one side, promises on the other: the JMM is the negotiated border, and it was drawn deliberately narrow.',
  },
  {
    kind: 'figure',
    caption: 'The contract. The two registration desks sit above the Java Memory Model — the contract that says which reads may see which writes — and beneath it the machine room where three games stay legal: the compiler may reorder the instructions it issues, the CPU may execute out of order, the caches may delay the writes. The bottom strip carries the law: one desk alone never notices, two desks see through it.',
    svg: jav72ContractSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure as a statement of responsibility. The two desks on top are your threads; the contract in the middle is the JMM; the three games at the bottom are the machine’s freedoms. Notice what the contract did not do in 7.1: it did not stop the two desks interleaving their read-add-write steps, because interleaving is the scheduler’s business — the Operating Systems volume on this shelf owns that theory, the queue and the quantum and the dispatch. What the contract owns is visibility and ordering: which write a read may observe. The broken counter varied run to run precisely because, outside the contract’s edges, the machine is free to improvise — and to improvise differently every time. Variance is not noise around the truth. Variance is the truth about an unordered program.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'A contract with a revision number',
    text: 'The happens-before form of the memory model was settled by JSR 133 and ships with Java 5.0 and later; earlier platforms carried an older, looser specification that could not support the guarantees this lesson teaches. Nothing here depends on a vendor or a chip: the JVM inserts the memory barriers — the machine-room instructions that enforce the edges — wherever the contract demands them, on every architecture. Every statement in this lesson assumes Java 5.0 or later, which by now is simply Java.',
  },
  {
    kind: 'heading',
    text: 'The reordering honesty: one desk never notices',
  },
  {
    kind: 'para',
    text: 'Meet the three games by name, because each is legal and each was invisible until the second desk opened. The compiler may reorder: it may issue your statements in a different order than you wrote them, keep a value in a register instead of writing it back, or hoist a read out of a loop — anything, provided one thread alone cannot tell. The CPU may reorder: modern processors run instructions out of order, in parallel pipelines, guessing ahead and discarding wrong guesses. The caches may delay: each core keeps its own copy of recently used memory, and a write may sit in one core’s cache for a while before every other core can observe it. None of these is a defect. All three together are a fair share of why your phone is fast.',
  },
  {
    kind: 'table',
    caption: 'The three games the machine may play — each one legal, each one invisible to a lone thread, each one obvious to the second desk.',
    head: ['The player', 'The game it may play', 'Why one desk never notices', 'Who sees through it'],
    rows: [
      ['the compiler', 'reorder the instructions it issues; keep values in registers; hoist reads out of loops', 'the single-threaded result is unchanged — the illusion holds', 'a second desk reading the hoisted or delayed value'],
      ['the CPU', 'execute instructions out of order across parallel pipelines', 'the answers a thread computes for itself are identical', 'a second desk watching the writes land in a foreign order'],
      ['the caches', 'delay when a write becomes visible beyond its own core', 'the writing core reads back its own writes instantly', 'a second desk looping on a value that never seems to change'],
    ],
  },
  {
    kind: 'para',
    text: 'Here is the smallest club program that catches the machine red-handed — two desks, two shared fields, no locks, no volatile. Desk A prices the Kalsubai DayTrip for the notice board: it writes the fee of 500 rupees first, then flips the board’s open flag to true. Desk B spins on the flag and, the instant it sees true, reads the fee. Under the whiteboard picture of memory, desk B can only ever print 500. Under the actual contract, two other observations are on the menu, and both are legal.',
  },
  {
    kind: 'algorithm',
    title: 'The TrailBoard witness — two plain fields, no edges',
    lines: [
      { code: 'public class TrailBoard {', note: 'two plain static fields — no lock, no volatile anywhere' },
      { code: '  static int fee = 0;', note: 'the Kalsubai DayTrip fee — desk A writes it' },
      { code: '  static boolean open = false;', note: 'the notice-board flag — desk A flips it last' },
      { code: '  public static void main(String[] args) {', note: 'the opening day of club year 2026' },
      { code: '    Thread deskA = new Thread(() -> {', note: 'a Runnable — 4.2’s one-method task contract, as a lambda' },
      { code: '      fee = 500;', note: 'the fee goes up first…' },
      { code: '      open = true;', note: '…and only then does the board open' },
      { code: '    });', note: 'desk A issues the two writes in exactly this order' },
      { code: '    Thread deskB = new Thread(() -> {', note: 'the reading desk' },
      { code: '      while (!open) { }', note: 'spin until the board opens' },
      { code: '      System.out.println("fee = " + fee);', note: 'what may this print? Three answers are legal' },
      { code: '    });', note: 'and no edge connects the two desks — none at all' },
      { code: '    deskA.start();', note: 'the concurrency begins' },
      { code: '    deskB.start();', note: 'two desks, one shared board' },
      { code: '  }', note: 'run it many times — a menu of outcomes, not one' },
      { code: '}', note: 'the witness the census must now explain' },
    ],
    note: 'The two writes are issued fee first, open second; the read of open guards the read of fee. In the whiteboard picture that discipline would be enough. In the contract it is worth nothing, because nothing in the program creates an edge between desk A’s writes and desk B’s reads.',
  },
  {
    kind: 'para',
    text: 'Run it enough times and both honest surprises appear. Desk B may print fee = 0: the write to open became visible while the write to fee was still in flight, so desk B saw the pair arrive in the opposite order desk A issued it — a reordering. And desk B may print nothing at all, ever: the read of open may be hoisted out of the spin loop, or served forever from desk B’s own cached copy of false, so the loop never ends — 7.1’s stop-flag walk, now explained at the machine level. Neither behaviour throws; neither warns. The wrong number — or the missing number — arrives silently, exactly as the lost update did.',
  },
  {
    kind: 'table',
    caption: 'Desk B’s three honest observations of the TrailBoard — a program with no edges is a program with a menu, and the machine picks from it run to run.',
    head: ['The observation', 'What the machine did', 'Guaranteed?'],
    rows: [
      ['prints fee = 500', 'the pair of writes arrived in the order desk A issued them', 'allowed — but it is timing, never a promise'],
      ['prints fee = 0', 'the open write overtook the fee write; one arrived, one was delayed or reordered', 'allowed — no edge orders the pair'],
      ['prints nothing — spins forever', 'the open read was hoisted out of the loop, or served from a stale cached copy', 'allowed — visibility is not promised either'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The reordering honesty',
    text: 'The compiler may reorder, the CPU may reorder, the caches may delay — and the single-threaded illusion is preserved: one thread alone never notices any of it. A multi-threaded program sees straight through the illusion. That is the whole situation: within a thread, the machine is a perfect actor reciting your program in order; between threads, the order is theatre — unless the contract supplies an edge.',
  },
  {
    kind: 'para',
    text: 'Why would the language permit such games at all? Because forbidding them is forbidding speed. The as-if-serial illusion — a thread’s own actions always appear to happen in the order the source code wrote them — is cheap to maintain: the machine must only preserve appearances for the one observer that matters, the thread itself. Sequential consistency across all threads would force the machine to flush caches and stall pipelines at every shared variable, whether or not another thread cared. The JMM’s bargain is sharper: pay the synchronisation cost only where the program declares sharing — at locks, at volatile fields, at thread start and join. The declaration creates the edge; everything undeclared stays free.',
  },
  {
    kind: 'para',
    text: 'So far we have catalogued the machine’s freedoms. The useful half of the contract is its promises: the specific, named situations in which a read is guaranteed to observe a write — and everything that write itself observed. Those promises are collected into one relation, happens-before, and its rulebook holds exactly five rules. Learn them the way you learned the arithmetic tables: by heart, in both directions — what each rule orders, and the far larger world it leaves unordered. The census is next.',
  },
]

// ---------------------------------------------------------------------------
// seat 72 part part-jav72-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE FIVE RULES: the happens-before census drawn as   */
/* five ordered edges — program order inside one thread, the monitor   */
/* unlock-lock edge, the volatile write-read edge, start and join —   */
/* with the piggy-back transitivity strip beneath.                    */
/* ------------------------------------------------------------------ */

function jav72RulesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 640" role="img" aria-label="The five rules of the happens-before census, each drawn as one ordered edge. Rule 1, program order: write x before read x, inside one thread. Rule 2, the monitor rule: desk A unlocks M before desk B locks the same monitor. Rule 3, the volatile rule: desk A writes the volatile field before desk B reads it. Rule 4, the start rule: the main desk calls start, ordering everything before it into the new desk’s run. Rule 5, the join rule: everything in the desk thread’s run happens-before the join that returns. The bottom strip carries the piggy-back rule: A before B and B before C gives A before C — the rules chain.">`)
  parts.push(`<defs><marker id="jav72rArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the happens-before census — five rules, five edges</text>`)
  // one row per rule
  const rules = [
    {
      n: '1', title: 'rule 1 — program order',
      t1: 'each action in a thread happens-before every',
      t2: 'later action in that thread — the private edge',
      a1: 'write x', a2: 'desk A', b1: 'read x later', b2: 'the same desk',
    },
    {
      n: '2', title: 'rule 2 — the monitor rule',
      t1: 'an unlock happens-before every subsequent lock',
      t2: 'of that same monitor — the lock’s memory half',
      a1: 'unlock M', a2: 'desk A', b1: 'lock M', b2: 'desk B',
    },
    {
      n: '3', title: 'rule 3 — the volatile rule',
      t1: 'a write to a volatile field happens-before every',
      t2: 'subsequent read of that field — never atomicity',
      a1: 'volatile write', a2: 'desk A', b1: 'volatile read', b2: 'desk B',
    },
    {
      n: '4', title: 'rule 4 — the start rule',
      t1: 'a call to Thread.start happens-before every',
      t2: 'action in the started thread — the hand-over',
      a1: 'start()', a2: 'the main desk', b1: 'all of run()', b2: 'the new desk',
    },
    {
      n: '5', title: 'rule 5 — the join rule',
      t1: 'everything in a thread happens-before the join',
      t2: 'that returns — the collection edge',
      a1: 'all of run()', a2: 'the desk thread', b1: 'join() returns', b2: 'the joining desk',
    },
  ]
  for (let i = 0; i < rules.length; i++) {
    const r = rules[i]
    const y = 48 + i * 104
    parts.push(`<rect x="24" y="${y}" width="768" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<circle cx="72" cy="${y + 48}" r="24" fill="#2563eb"/>`)
    parts.push(`<text x="72" y="${y + 53}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">${r.n}</text>`)
    parts.push(`<text x="112" y="${y + 32}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${r.title}</text>`)
    parts.push(`<text x="112" y="${y + 54}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${r.t1}</text>`)
    parts.push(`<text x="112" y="${y + 74}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${r.t2}</text>`)
    parts.push(`<rect x="430" y="${y + 28}" width="150" height="40" rx="6" fill="#1e293b" stroke="#334155" stroke-width="1.0"/>`)
    parts.push(`<text x="505" y="${y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${r.a1}</text>`)
    parts.push(`<text x="505" y="${y + 62}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#e2e8f0">${r.a2}</text>`)
    parts.push(`<line x1="580" y1="${y + 48}" x2="640" y2="${y + 48}" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72rArrow)"/>`)
    parts.push(`<rect x="640" y="${y + 28}" width="150" height="40" rx="6" fill="#1e293b" stroke="#334155" stroke-width="1.0"/>`)
    parts.push(`<text x="715" y="${y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${r.b1}</text>`)
    parts.push(`<text x="715" y="${y + 62}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#e2e8f0">${r.b2}</text>`)
  }
  // the transitivity strip
  parts.push(`<rect x="24" y="568" width="768" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="592" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the piggy-back rule — A before B and B before C gives A before C</text>`)
  parts.push(`<text x="400" y="612" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the rules compose: program order feeds an edge, the edge feeds program order again</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks72b: Block[] = [
  {
    kind: 'heading',
    text: 'The happens-before census: five rules and a chain',
  },
  {
    kind: 'para',
    text: 'Happens-before is a relation between two actions, and the whole contract flows through it. If action A happens-before action B, then B is guaranteed to observe A’s effects — and, through the chaining rule you will meet shortly, everything A itself observed before it happened. If there is no happens-before path from a write to a read, the read is licensed to observe any value the variable has ever held, including the default it was born with — not “probably the latest value,” not “almost always the fresh value”: licensed to any prior value. The relation is written with an arrow, A → B, and the exam desk cares about the direction of every arrow it shows you.',
  },
  {
    kind: 'para',
    text: 'Where do the arrows come from? Exactly five rules create them. One rule is free and private: program order, the ordering inside a single thread. The other four are doors you have already walked through without knowing their legal names: the monitor rule — the intrinsic lock of 7.1 — the volatile rule — the visibility verdict of 7.1 — and the two lifecycle rules, start and join. Every inter-thread guarantee in the entire Java platform is one of these five edges or a chain built from them. That is not rhetoric; it is the specification.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Program order: each action in a thread happens-before every action in that same thread that comes later in the program order.',
      'The monitor rule: an unlock on a monitor happens-before every subsequent lock of that same monitor.',
      'The volatile rule: a write to a volatile field happens-before every subsequent read of that same field.',
      'The start rule: a call to Thread.start happens-before every action in the started thread.',
      'The join rule: everything in a thread happens-before any other thread’s return from join on that thread.',
    ],
  },
  {
    kind: 'figure',
    caption: 'The five rules of the happens-before census, each drawn as one ordered edge: program order inside one thread; the unlock → lock edge between the two desks on the same monitor; the volatile write → read edge on one field; start() handing a fully visible world to the started thread; and the whole thread handing its work back through the join that returns. The bottom strip carries the sixth fact: the rules chain.',
    svg: jav72RulesSvg(),
  },
  {
    kind: 'table',
    caption: 'The census at club scale — each rule as the edge it creates and the walk in the Sahyadri Trek Club that shows it.',
    head: ['Rule', 'The edge', 'The club reading'],
    rows: [
      ['1 — program order', 'within one thread: earlier action → later action', 'desk A’s own writes stay ordered for desk A’s own later reads — the private edge'],
      ['2 — monitor', 'unlock of M → subsequent lock of M', 'desk A releases the ledger lock; desk B’s later acquire is ordered after the whole batch'],
      ['3 — volatile', 'write of the field → subsequent read of the field', 'the closing desk writes the volatile open = false and the front desk’s read sees it — the stop flag that works'],
      ['4 — start', 'start() → everything in the started thread', 'whatever the main desk writes before start() is visible inside the new desk’s run'],
      ['5 — join', 'everything in the thread → the join that returns', 'the main desk, back from join(), sees everything the desk thread did'],
    ],
  },
  {
    kind: 'para',
    text: 'Rule 1 is the quiet one. Program order is free, needs no keyword, and orders everything a thread does — but it orders it only for that thread’s own eyes. Alone, rule 1 cannot carry anything across the aisle between the desks; what makes it powerful is its role as connector. In every chain you will ever audit, program order is the track inside each thread, and the other four rules are the bridges between tracks. That division of labour — track and bridge — is the entire architecture of Java’s guarantees, and it is why the census has five members rather than one.',
  },
  {
    kind: 'para',
    text: 'Rules 2 and 3 are the inter-thread doors, and 7.1 already walked you through both without naming the edges. The intrinsic lock’s famous guarantee — one desk holding the lock excludes the other — is only half of what synchronized buys; the other half is rule 2, the memory half: the unlock happens-before the next lock of that monitor, so the second desk to acquire sees everything the first did before releasing. And the volatile verdict of 7.1 is rule 3 stated exactly: a volatile write happens-before every subsequent read of that same field — visibility and ordering, one write to one read. Neither rule makes counter++ atomic. The increment is a read, an add and a write — three actions — and rule 3 orders the volatile write against subsequent reads of the field, but the two desks’ read-add-write sequences may still interleave between the steps. Fresh values, interleaved steps: the same lost update with perfect eyesight.',
  },
  {
    kind: 'para',
    text: 'Rules 4 and 5 are the lifecycle edges, and they are the only free inter-thread guarantees Java gives. Rule 4 hands a fully visible world to a new thread: everything the parent did before calling start() is visible inside run(), no lock needed — which is why “prepare the shared data, then start the thread” is a correct pattern, and why writing the data after start() is not. Rule 5 collects the finished world back: everything the thread did is visible to whoever returns from join() on it. Between them, start and join bracket a thread’s life with edges; the danger zone is everything outside the bracket — reads before join returns, writes after start has.',
  },
  {
    kind: 'algorithm',
    title: 'The lifecycle hand-off — plain fields, guaranteed by start and join',
    lines: [
      { code: 'public class DeskLaunch {', note: 'a plain field — no lock, no volatile anywhere' },
      { code: '  static int stamped = 0;', note: 'the shared count, unprotected on paper' },
      { code: '  public static void main(String[] args)', note: 'the main desk launches one desk thread' },
      { code: '      throws InterruptedException {', note: 'join may throw — the checked honesty' },
      { code: '    stamped = 500;', note: 'written BEFORE start — rule 4 will carry it' },
      { code: '    Thread deskB = new Thread(() -> {', note: 'the 4.2 Runnable contract, as a lambda' },
      { code: '      System.out.println("sees " + stamped);', note: 'guaranteed to print sees 500 — rule 4' },
      { code: '      stamped = 1000;', note: 'the whole batch, one plain write' },
      { code: '    });', note: 'run() ends after the write' },
      { code: '    deskB.start();', note: 'rule 4: everything before start() is visible in run()' },
      { code: '    deskB.join();', note: 'rule 5: all of run() is visible after return' },
      { code: '    System.out.println("total " + stamped);', note: 'guaranteed to print total 1000 — rule 5' },
      { code: '  }', note: 'no monitor was ever taken' },
      { code: '}', note: 'both prints are guaranteed by the lifecycle edges alone' },
    ],
    note: 'Two edges do all the work. Outbound: the write of 500 happens-before start() by program order, and start() happens-before everything in run() by rule 4 — chained, the print inside run() is guaranteed 500. Inbound: the write of 1000 happens inside run(), and everything in run() happens-before the join that returns by rule 5 — chained, the print after join is guaranteed 1,000.',
  },
  {
    kind: 'para',
    text: 'Walk the program with the census in hand. The main desk writes stamped = 500 — plain field, no lock, no volatile — and then starts deskB. Rule 4 orders that write into deskB’s run(), so the read inside run() is guaranteed to print 500; nothing else ordered it. DeskB then writes stamped = 1000, still plain, and the main desk joins. Rule 5 orders that write before the return of join(), so the print after join is guaranteed 1,000. No lock was taken anywhere in the program, and yet both prints are guaranteed — the edges came from the lifecycle, not from a monitor. The honesty cuts the same way: had the main desk printed stamped before join(), or written it after start() returned, that access would sit on no edge at all.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Order five given edges and name the rule that carries each',
    steps: [
      'Take edge 1: desk A writes fee = 500 and later, in the same method, reads fee back to print a receipt. Both actions belong to one thread, so rule 1 — program order — carries the edge: the print is guaranteed to see 500, and no other rule is needed.',
      'So, take edge 2: Asha unlocks the roster monitor, and a moment later Divya acquires that same monitor. One monitor, an unlock followed by a subsequent lock — rule 2 carries the edge, and (the part this lesson adds) the edge carries everything Asha did before her release.',
      'Now, edge 3: the closing desk writes the volatile open = false, and the front desk reads open afterwards and stops serving. One volatile field, a write then a subsequent read — rule 3 carries it; note that it orders the pair, and never claims the flag flip is atomic.',
      'Check edge 4: the main desk fills a plain shared roster with the five members and then calls start() on Bala’s desk thread, which reads the roster inside run(). Rule 4 carries everything before start() into the new thread — Bala is guaranteed to see all five.',
      'Hence edge 5: Esha’s desk thread finishes writing her 412 logged kilometres into the shared sheet, and the main desk returns from join() and reads the sheet. Rule 5 carries everything in her run() out to whoever joined, so the 412 is guaranteed visible.',
    ],
    answer: 'Edge 1 — rule 1 (program order, one thread); edge 2 — rule 2 (monitor unlock → lock); edge 3 — rule 3 (volatile write → read); edge 4 — rule 4 (start); edge 5 — rule 5 (join). Every inter-thread guarantee in Java is one of these five rules or a chain of them.',
  },
  {
    kind: 'para',
    text: 'Five rules, five kinds of edge — and one property that turns five rules into every guarantee the platform ever gives you: happens-before is transitive. If A happens-before B and B happens-before C, then A happens-before C. Practitioners call the technique piggy-backing: an ordinary variable with no rule of its own can ride the edge of a variable that has one. A plain write before a volatile write; a plain read after a volatile read; the volatile pair in between — the plain cargo crosses on the volatile bridge. This is why the census is not five isolated promises but one compositional system, and the audit skill this lesson builds is exactly the skill of reading chains.',
  },
  {
    kind: 'derivation',
    title: 'The piggy-back chain, formally',
    statement: 'If action A happens-before B and B happens-before C, then A happens-before C — happens-before is transitive, so guarantees composed through intermediate actions still order the ends.',
    steps: [
      {
        label: 'Program order, desk A',
        formula: 'W \\rightarrow U',
        explanation: 'Desk A writes the final ledger row W and then releases the monitor U; rule 1 orders the write before the unlock inside desk A’s own thread.',
      },
      {
        label: 'The monitor rule',
        formula: 'U \\rightarrow L',
        explanation: 'Desk A unlocks U, and desk B later locks the same monitor at L; rule 2 orders every unlock before each subsequent lock of that monitor.',
      },
      {
        label: 'Program order, desk B',
        formula: 'L \\rightarrow R',
        explanation: 'Desk B, having acquired the lock at L, reads the ledger at R; rule 1 orders the acquire before the read inside desk B’s own thread.',
      },
      {
        label: 'Transitivity, twice',
        formula: 'W \\rightarrow U \\rightarrow L \\rightarrow R',
        explanation: 'Chaining the three edges by the piggy-back rule gives W before R: desk B’s read is guaranteed to observe desk A’s final row, though no rule mentions W and R together.',
      },
    ],
    result: 'The piggy-back rule: A before B and B before C chains — the safe path is transitive. A guarantee need not be direct; it may ride any chain of edges, and the ends of the chain are as ordered as its links.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The piggy-back rule',
    text: 'If A happens-before B and B happens-before C, then A happens-before C. The five rules are not five separate promises — they compose. Program order feeds the monitor edge; the monitor edge feeds program order again; and a whole batch of plain writes crosses from one desk to the other on the chain. When you audit a program you are auditing for chains, not single edges.',
  },
  {
    kind: 'heading',
    text: 'The data race, defined',
  },
  {
    kind: 'para',
    text: 'With the census in hand, the central definition of the chapter can be stated in one breath. Two accesses conflict when they target the same variable and at least one of them is a write. Two conflicting accesses that are not ordered by happens-before — no edge, no chain, nothing — constitute a data race. And a program with no data races has a name worth remembering: a correctly synchronised program. The definition is deliberately narrow. Two reads never conflict, no matter how many threads perform them. A variable touched by only one thread can never race. Sharing is not the crime; sharing without an edge is.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The data race defined',
    text: 'Two conflicting accesses — at least one a write — to the same variable, unordered by happens-before: that is a data race. A correctly synchronised program has none. The test is always the same two questions: do the accesses conflict (same variable, a write present), and does an edge or a chain of edges order them? No to the second question is the race.',
  },
  {
    kind: 'para',
    text: 'What does a race-free program earn? The most soothing theorem in the memory model: a correctly synchronised program is guaranteed to behave as if sequentially consistent — one global order of all actions, every read seeing the latest write in that order. The whiteboard picture of the club room returns, not because the hardware underneath became honest, but because the program’s edges force every observation that matters to agree with one order. This is the prize the two desks wanted all along: one shared truth. And notice what the theorem does not say. It does not say a program with races is broken in any particular way; it says an unordered program has no story you may rely on, which is worse.',
  },
  {
    kind: 'para',
    text: 'Run the honest census of pairs that only look racy. Locals and parameters never race — they are confined to one thread, each desk’s own notepad, and 7.3 leans on that confinement hard. A volatile write followed by a read of the same field is not a race — rule 3 orders exactly that pair, which is the whole point of the modifier. Accesses bridged by start or join are not races. The question is never “is this variable shared?” but “is this conflicting pair ordered?” — and with the five rules and the chain, you now own the complete rulebook for answering it. What remains is to see the worst thing a data race can buy, and the beautiful thing a lock edge carries when you use one.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Happens-before',
        def: 'The contract’s ordering relation between two actions. If A happens-before B, B is guaranteed to observe A’s effects; the relation is created by the five rules and chains transitively.',
      },
      {
        term: 'Program order',
        def: 'The textual order of actions within one thread. Rule 1 makes it a happens-before edge — but only for that thread’s own observations.',
      },
      {
        term: 'Conflicting accesses',
        def: 'Two accesses to the same variable of which at least one is a write. Two reads never conflict; a race needs a write in the pair.',
      },
      {
        term: 'Data race',
        def: 'Two conflicting accesses unordered by happens-before. Not a crash, not an exception — a licence for the machine to improvise.',
      },
      {
        term: 'Correctly synchronised program',
        def: 'A program with no data races — every conflicting pair ordered by an edge or a chain. Such a program is guaranteed to behave as if sequentially consistent.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 72 part part-jav72-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE HALF-BUILT LEDGER: the publication walk. Desk A */
/* constructs (rows = 1,000) and then publishes through a plain field;*/
/* the two writes travel toward desk B and may arrive in either order */
/* — the reference first, the field write still in flight.            */
/* ------------------------------------------------------------------ */

function jav72LedgerSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 540" role="img" aria-label="The half-built ledger — the publication walk. Desk A runs the constructor, which writes rows = 1,000 into the fresh Batch, and then publishes by storing the reference into a plain field. Two writes travel toward desk B and may arrive in either order: the reference may be seen first while the field write is still in flight. Desk B then holds a non-null latest whose rows still reads the default 0 — an improperly published, half-built object. The bottom strip names the situation and the cures.">`)
  parts.push(`<defs><marker id="jav72lBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<defs><marker id="jav72lPurple" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the publication walk — a plain field can leak a half-built ledger</text>`)
  // desk A's two writes, issued in order
  parts.push(`<rect x="48" y="48" width="340" height="64" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="218" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">desk A — the constructor runs</text>`)
  parts.push(`<text x="218" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">writes rows = 1,000 into the fresh Batch</text>`)
  parts.push(`<line x1="388" y1="80" x2="412" y2="80" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72lBlue)"/>`)
  parts.push(`<rect x="412" y="48" width="340" height="64" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="582" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">desk A — the publish lands</text>`)
  parts.push(`<text x="582" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">latest = the new Batch — a plain field</text>`)
  // the two writes race toward the reader — they may cross
  parts.push(`<line x1="218" y1="112" x2="520" y2="348" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72lBlue)"/>`)
  parts.push(`<line x1="582" y1="112" x2="280" y2="348" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav72lPurple)"/>`)
  parts.push(`<text x="270" y="180" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="4">the field write — rows = 1,000</text>`)
  parts.push(`<text x="612" y="180" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="4">the reference — latest</text>`)
  parts.push(`<text x="400" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="4">the two writes may arrive in either order</text>`)
  parts.push(`<text x="400" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="4">the reference may be seen first</text>`)
  // the reader
  parts.push(`<rect x="250" y="356" width="300" height="88" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="382" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">desk B — the read, after the publish</text>`)
  parts.push(`<text x="400" y="406" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">latest is not null — the reference arrived</text>`)
  parts.push(`<text x="400" y="428" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">but rows reads 0 — the field write in flight</text>`)
  // the naming strip
  parts.push(`<rect x="48" y="464" width="704" height="60" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="488" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a plain-field publication — the JMM names it: an improperly published object</text>`)
  parts.push(`<text x="400" y="510" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the cures: an edge on the publish (rule 2 or rule 3) — or final fields, frozen at construction</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure A — THE PIGGY-BACK AUDIT: two chains with every     */
/* link named (rule 1, rule 3, rule 1 across the volatile bridge;    */
/* rule 1, rule 2, rule 1 across the monitor bridge).                 */
/* ------------------------------------------------------------------ */

function jav72ChainSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 300" role="img" aria-label="The piggy-back audit as two chains. Chain one, the volatile piggy-back: write seats = 12 in desk A, then write the volatile ready = true in desk A, then read ready = true in desk B, then read seats in desk B — linked by rule 1, rule 3, rule 1, so the print of seats is guaranteed 12. Chain two, the monitor piggy-back: write total = 6,000 in desk A, then unlock the ledger in desk A, then lock the ledger in desk B, then read total in desk B — linked by rule 1, rule 2, rule 1, so the read is guaranteed 6,000. The bottom strip: A before B and B before C gives A before C; walk the chain, a gap is the race.">`)
  parts.push(`<defs><marker id="jav72chArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the piggy-back audit — two chains, every link named</text>`)
  parts.push(`<text x="15" y="64" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">chain 1 — the volatile piggy-back (rule 1 · rule 3 · rule 1)</text>`)
  const lane1 = [
    { x: 15, l1: 'write seats = 12', l2: 'desk A · plain' },
    { x: 215, l1: 'write ready = true', l2: 'desk A · volatile' },
    { x: 415, l1: 'read ready = true', l2: 'desk B · volatile' },
    { x: 615, l1: 'read seats — 12', l2: 'desk B · plain' },
  ]
  for (let i = 0; i < lane1.length; i++) {
    const n = lane1[i]
    const cx = n.x + 85
    parts.push(`<rect x="${n.x}" y="76" width="170" height="46" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${n.l1}</text>`)
    parts.push(`<text x="${cx}" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${n.l2}</text>`)
    if (i < lane1.length - 1) {
      parts.push(`<line x1="${n.x + 170}" y1="99" x2="${n.x + 200}" y2="99" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72chArrow)"/>`)
    }
  }
  parts.push(`<text x="15" y="168" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">chain 2 — the monitor piggy-back (rule 1 · rule 2 · rule 1)</text>`)
  const lane2 = [
    { x: 15, l1: 'write total = 6,000', l2: 'desk A · plain' },
    { x: 215, l1: 'unlock the ledger', l2: 'desk A · release' },
    { x: 415, l1: 'lock the ledger', l2: 'desk B · acquire' },
    { x: 615, l1: 'read total — 6,000', l2: 'desk B · plain' },
  ]
  for (let i = 0; i < lane2.length; i++) {
    const n = lane2[i]
    const cx = n.x + 85
    parts.push(`<rect x="${n.x}" y="180" width="170" height="46" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${n.l1}</text>`)
    parts.push(`<text x="${cx}" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${n.l2}</text>`)
    if (i < lane2.length - 1) {
      parts.push(`<line x1="${n.x + 170}" y1="203" x2="${n.x + 200}" y2="203" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72chArrow)"/>`)
    }
  }
  parts.push(`<rect x="15" y="244" width="770" height="42" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">A before B and B before C gives A before C — walk the chain; a gap is the race</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure B — THE UNLOCK-CARRIES-ALL TIMELINE: desk A's whole */
/* batch inside the lock, the rule-2 edge from the release to desk B's */
/* acquire, and the band carrying everything desk A did before it.    */
/* ------------------------------------------------------------------ */

function jav72CarrySvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 330" role="img" aria-label="The unlock that carries everything — a two-desk timeline. Desk A, inside the club ledger lock, writes trail = Kalsubai, then rows = rows + 1,000, and then releases. A band descends from the whole of desk A's locked batch to desk B's acquire of the same lock: the rule-2 edge, unlock happens-before lock, carries EVERYTHING desk A did before the release, plain fields included. Desk B, after the acquire, reads trail and sees Kalsubai complete, and reads rows and sees the whole 1,000. Desk C reads trail with no lock — no edge, no promise.">`)
  parts.push(`<defs><marker id="jav72cyArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the unlock that carries everything — the two-desk timeline</text>`)
  // desk A's panel — the batch inside the lock
  parts.push(`<rect x="48" y="44" width="704" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="64" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">desk A — the whole batch INSIDE the lock</text>`)
  parts.push(`<rect x="64" y="74" width="200" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="164" y="95" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">trail = Kalsubai</text>`)
  parts.push(`<rect x="284" y="74" width="200" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="384" y="95" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">rows = rows + 1,000</text>`)
  parts.push(`<rect x="504" y="74" width="200" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="604" y="95" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the release — unlock</text>`)
  // the band that carries everything, and the rule-2 edge through it
  parts.push(`<polygon points="64,132 704,132 224,192 64,192" fill="#e2e8f0" opacity="0.6"/>`)
  parts.push(`<line x1="604" y1="110" x2="148" y2="220" stroke="#059669" stroke-width="2.0" marker-end="url(#jav72cyArrow)"/>`)
  parts.push(`<text x="400" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="4">rule 2 — the unlock happens-before the subsequent lock</text>`)
  parts.push(`<text x="400" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="4">the band carries EVERYTHING desk A did before the release</text>`)
  // desk B's panel — after the acquire
  parts.push(`<rect x="48" y="196" width="704" height="84" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">desk B — after the acquire of the same lock</text>`)
  parts.push(`<rect x="64" y="224" width="160" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="144" y="245" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">lock the ledger</text>`)
  parts.push(`<rect x="244" y="224" width="250" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="369" y="245" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">read trail — sees Kalsubai, complete</text>`)
  parts.push(`<rect x="514" y="224" width="190" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="609" y="245" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">read rows — the whole 1,000</text>`)
  // desk C — outside the lock
  parts.push(`<text x="400" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="4">desk C reads trail with no lock — no edge, no promise</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks72c: Block[] = [
  {
    kind: 'para',
    text: 'The lost update of 7.1 was a data race that bought a wrong number. There is a worse purchase, and it is the one interviewers and the OCP both love: a data race on the publication of a fresh object. Watch the shape of it in the club’s terms. Desk A finishes a batch — it constructs a fresh Batch ledger whose constructor writes rows = 1,000 — and then stores the reference into a plain static field named latest. No lock guards latest, and it is not volatile. Desk B, on another thread, checks whether latest is null and, when it is not, reads latest.rows. Under the whiteboard picture, desk B observes two possibilities: null, or a complete batch. Under the contract, a third observation is on the menu.',
  },
  {
    kind: 'algorithm',
    title: 'The publication walk — a fresh object out through a plain field',
    lines: [
      { code: 'class Batch {', note: 'a tiny batch ledger' },
      { code: '  int rows;', note: 'NOT final — the risk lives here' },
      { code: '  Batch(int rows) { this.rows = rows; }', note: 'the constructor writes rows = 1,000' },
      { code: '}', note: 'a plain class, no guard, no final' },
      { code: 'public class FrontDesk {', note: 'the two desks and one publish field' },
      { code: '  static Batch latest;', note: 'plain — no lock, no volatile' },
      { code: '  public static void main(String[] args) {', note: 'the club year 2026 batch hand-off' },
      { code: '    Thread deskA = new Thread(() -> {', note: 'the writing desk' },
      { code: '      latest = new Batch(1000);', note: 'construct, then publish — two writes' },
      { code: '    });', note: 'nothing orders these writes against desk B' },
      { code: '    Thread deskB = new Thread(() -> {', note: 'the reading desk' },
      { code: '      if (latest != null) {', note: 'the null check is itself a racy read' },
      { code: '        System.out.println("rows = " + latest.rows);', note: 'may print rows = 0' },
      { code: '      }', note: 'a non-null reference over a half-built interior' },
      { code: '    });', note: 'no edge reaches desk B from desk A' },
      { code: '    deskA.start();', note: 'the two desks run concurrently' },
      { code: '    deskB.start();', note: 'and the race is on' },
      { code: '  }', note: 'run it — the whiteboard picture is not what happens' },
      { code: '}', note: 'the walk the contract must now price' },
    ],
    note: 'Constructing the Batch is one write (rows travelling from its default 0 to 1,000); publishing is another (latest travelling from null to the reference). Desk B performs two reads. Nothing in the program orders any of the four accesses against each other.',
  },
  {
    kind: 'para',
    text: 'See the walk as the machine sees it. Constructing the Batch is a write: the rows field travels from its default 0 to 1,000 inside the constructor. Publishing is another write: the latest field travels from null to a reference to the new object. Desk B performs two reads — the null check on latest, then the read of rows — and nothing in the program orders any of these four accesses against each other. So the machine is licensed to let the reference write arrive at desk B while the field write is still in flight. Desk B then passes the null check — latest is not null — and reads rows as 0. The object is half-built at the moment of observation: a default observed before the constructor ran. Worse, the delayed write may land a moment later, and desk B may see rows change from 0 to 1,000 with no code anywhere writing it after the read — an object that appears to mutate by itself.',
  },
  {
    kind: 'figure',
    caption: 'The half-built ledger. Desk A runs the constructor — rows = 1,000 — and then publishes through a plain field; the two writes travel toward desk B and may arrive in either order, the reference first and the field write still in flight, so desk B can hold a non-null latest whose rows still reads the default 0. That is an improperly published object; the naming strip beneath records the cures.',
    svg: jav72LedgerSvg(),
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The improperly published object',
    text: 'A freshly constructed object published through a non-volatile, non-synchronised field may be seen half-built by another thread — a field’s default observed before the constructor’s write. The reference is current; the interior is stale. The JMM names the situation an improperly published object, and the name is a verdict: nothing about this publication was promised — not the order, not the freshness, not even the stability of what was already read.',
  },
  {
    kind: 'para',
    text: 'Notice what the TrailBoard witness and this walk share: both are the same crime at different scales. fee = 0 was one int arriving late; rows = 0 is a whole object whose interior arrived late. The unit of the illusion changes — a number, then an object — but the mechanism never does: conflicting accesses, unordered, licensed to any prior value. This is why the definition of a data race names accesses and not objects. A race is between two touches of one variable, and every larger disaster is assembled from those small ones.',
  },
  {
    kind: 'algorithm',
    title: 'The two-desk shift — three shared fields, an audit pending',
    lines: [
      { code: 'public class DeskShift {', note: 'the audit target of Illustration 2' },
      { code: '  static int signups = 0;', note: 'plain — both desks touch it' },
      { code: '  static volatile boolean open = true;', note: 'volatile — the closing flag' },
      { code: '  static Batch latest;', note: 'plain — the publish field from the walk' },
      { code: '  public static void main(String[] args) {', note: 'the closing shift begins' },
      { code: '    Thread deskA = new Thread(() -> {', note: 'the closing desk' },
      { code: '      signups = signups + 1000;', note: 'a plain read-modify-write' },
      { code: '      latest = new Batch(1000);', note: 'a racy publication' },
      { code: '      open = false;', note: 'the volatile write — ordered by rule 3' },
      { code: '    });', note: 'three writes, three different guarantees' },
      { code: '    Thread deskB = new Thread(() -> {', note: 'the board desk' },
      { code: '      while (open) { }', note: 'spins on the volatile flag — exits promptly' },
      { code: '      System.out.println("signups = " + signups);', note: 'a racy read?' },
      { code: '      if (latest != null) {', note: 'another racy read?' },
      { code: '        System.out.println("rows = " + latest.rows);', note: 'a racy read of the interior?' },
      { code: '      }', note: 'the audit decides, pair by pair' },
      { code: '    });', note: 'which pairs conflict, and which are ordered?' },
      { code: '    deskA.start();', note: 'the shift runs' },
      { code: '    deskB.start();', note: 'the audit is now your job' },
      { code: '  }', note: 'the answers wait in Illustration 2' },
      { code: '}', note: 'three fields, three verdicts' },
    ],
    note: 'Desk A touches signups (read and write), latest (write) and open (volatile write). Desk B touches open (read), signups (read), latest (read) and latest.rows (read). The audit pairs them: same variable, a write present, an edge or none.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Find the data races in a two-desk shift and remove each by a rule',
    steps: [
      'Take the fields one by one. signups: desk A reads and writes it, desk B reads it — conflicting accesses, a write is present, and no edge orders A’s write against B’s read: race 1. Its cure is the club ledger lock — rule 2’s unlock → lock edge orders the whole batch before the board read.',
      'So, examine open: desk A writes it, desk B reads it — conflicting too, a write is present. But open is volatile, and rule 3 orders A’s write of false before B’s subsequent read: this pair is not a race — it is exactly the pair the modifier exists for, and the loop that exits promptly is the edge made visible.',
      'Now, take latest: desk A writes the reference, desk B reads it — conflicting, and latest is plain: race 2, and a worse one than the first, because what may arrive half-built is a whole object rather than one number.',
      'Check the cures for race 2: declare latest volatile (rule 3 orders the publish before the read, and program order inside desk A carries the constructor’s writes into the volatile publish — a piggy-back), or publish and read inside the lock (rule 2 carries it), or make rows final and ride the final-field guarantee this lesson prices below.',
      'Hence the audit’s verdict: two races, each removed by a named rule, and one pair that only looked racy but was already ordered. The test never changes — same variable, a write present, and does an edge or a chain order the pair?',
    ],
    answer: 'Races: signups (desk A’s read-modify-write against desk B’s read) and latest (desk A’s publish against desk B’s read). The volatile pair on open is ordered by rule 3 and never raced. Remove race 1 with the monitor rule; remove race 2 with the volatile rule, the monitor rule, or the final-field guarantee.',
  },
  {
    kind: 'heading',
    text: 'The unlock that carries everything',
  },
  {
    kind: 'para',
    text: 'Now the constructive half of the lesson: what a lock edge carries when you actually use one. Return to the club ledger and the same lock that fixed 7.1’s counter. Desk A takes the ledger lock and completes its sign-up batch inside: every one of its 1,000 rows written under the monitor, plain fields and guarded fields alike. Then it releases. Desk B acquires the same lock. The census says what the unlock → lock edge of rule 2 carries — not the guarded field, not the batch, but everything. Every write desk A performed before the release, however plain, however unguarded, becomes visible to desk B after the acquire. The ledger reads complete, not half.',
  },
  {
    kind: 'algorithm',
    title: 'The two-desk ledger — the edge takes the plain fields too',
    lines: [
      { code: 'public class SignupLedger {', note: 'the club ledger, lock-guarded' },
      { code: '  private long rows = 0;', note: 'guarded by this' },
      { code: '  private String trail = "none";', note: 'plain — yet carried by the same edge' },
      { code: '  public synchronized void addBatch(String t, long n) {', note: 'desk A: the whole batch inside' },
      { code: '    trail = t;', note: 'a plain write, made before the release' },
      { code: '    rows = rows + n;', note: 'the guarded write, before the release too' },
      { code: '  }', note: 'the unlock at the end of the method' },
      { code: '  public synchronized String readTrail() {', note: 'desk B: the read inside the same lock' },
      { code: '    return trail;', note: 'guaranteed the fresh value — the edge carried it' },
      { code: '  }', note: 'an acquire preceded this read' },
      { code: '}', note: 'had readTrail not been synchronized — no promise' },
    ],
    note: 'The chain is the whole story: desk A’s write of trail happens-before its unlock by rule 1; the unlock happens-before desk B’s lock by rule 2; the lock happens-before the read of trail by rule 1 again. Piggy-back the three links and readTrail is guaranteed to return the trail desk A wrote — even though trail is a plain, unguarded, non-volatile field.',
  },
  {
    kind: 'table',
    caption: 'What the unlock → lock edge carries — and what it does not. The edge is a bridge with two on-ramps, not a broadcast.',
    head: ['The access', 'Where it sits', 'The verdict'],
    rows: [
      ['desk A’s guarded write of rows', 'inside the lock, before the release', 'carried — visible to desk B after the acquire'],
      ['desk A’s plain write of trail', 'inside the lock, before the release', 'carried — the edge takes everything before the release, plain fields included'],
      ['a write desk A performs after releasing', 'outside the lock, after the release', 'no promise — the edge ends at the release'],
      ['desk C’s plain read of trail', 'no acquire — outside the lock entirely', 'no promise — the edge serves only its two ends'],
    ],
  },
  {
    kind: 'para',
    text: 'This is the half of the synchronized fix that 7.1 priced only implicitly. The lock bought exclusion — one desk at a time — and that exclusion produced the 2,000-exact total. But the lock also bought rule 2’s edge, and the edge is what made the total observable: a desk that printed the counter after acquiring the lock was guaranteed to see the completed work, while a desk that printed it without the lock — every add correct, every exclusion honoured — could still have printed a stale number. Correct results and visible results are different purchases, and the lock is one of the only keywords that buys both at once. Volatile buys the edge without exclusion; the atomic classes buy atomicity and ride the volatile rule for their memory semantics; each door is priced by which edges it creates.',
  },
  {
    kind: 'para',
    text: 'One more guarantee closes the census, and it is the strangest: there is a case where even a racy publication is forgiven. Make the Batch interior final — rows becomes a final field — and the contract steps in uninvited. The final-field guarantee: a properly constructed object with final fields is seen with its final fields set, even through a data race on the publication. The JVM is required to make the constructor’s writes to final fields — and to everything reachable only through them — visible to any thread that obtains the reference. The writes freeze when the constructor completes; the publication cannot be reordered ahead of them. Desk B may still see null — the race on latest remains a race — but it can never again see a non-null latest with rows = 0. The half-built interior is off the menu.',
  },
  {
    kind: 'algorithm',
    title: 'The final Batch — the guarantee rides the final field',
    lines: [
      { code: 'class FinalBatch {', note: 'the same tiny ledger, one word changed' },
      { code: '  final int rows;', note: 'final — the guarantee rides it' },
      { code: '  FinalBatch(int rows) {', note: 'proper construction' },
      { code: '    this.rows = rows;', note: 'the constructor’s write, frozen at completion' },
      { code: '  }', note: 'this never escapes — the boundary 7.3 prices' },
      { code: '}', note: 'published racy or safe, the finals are seen set' },
    ],
    note: 'Change one word in the publication walk — rows becomes final — and the half-built observation disappears from the menu while the race on latest remains: desk B may still see null, but through a non-null reference, rows is guaranteed to read 1,000. The freeze covers the final fields and everything reachable only through them.',
  },
  {
    kind: 'para',
    text: 'Price the guarantee’s limits honestly, because the exam desk and the real one both test them. The freeze covers the object as constructed: the final fields set by the constructor, and the objects reachable only through those fields. It does not bless later mutation — if the object is mutable and someone writes to it after construction, those writes need their own edges; the guarantee does not follow the object into its mutable life. And it presumes proper construction: this must never escape the constructor — the leak where a constructor publishes the half-built object to the outside world, which 7.3 prices as the this-escape. A record — lesson 3.3’s carrier — is the natural fit here: every component final by design, no setters to remove. That is precisely the ground the next lesson builds on.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The final-field guarantee',
    text: 'A properly constructed object with final fields is seen with its final fields set — even through a data race on the publication. The constructor’s writes to final fields, and to everything reachable only through those fields, are frozen at construction and cannot be reordered with the publication. The race on the reference may still show null — but never a half-built interior. This is the guarantee 7.3 builds the whole immutability recipe on.',
  },
  {
    kind: 'para',
    text: 'Close with the border between books, because drawing it precisely is itself a skill. The Operating Systems volume owns the scheduling theory — the ready queue, the quantum, the dispatch decision: when a thread runs. This volume owns the Java memory contract: what a running thread may see. Two different questions, two different shelves, one machine underneath. The OS book’s first chapter priced the dispatcher; this lesson priced the visibility. In 7.1 the scheduler’s pause between two bytecode steps created the window for the lost update; in this lesson the contract’s missing edge created the invisible write. The first problem is cured by exclusion, the second by edges — and confusing the two cures is the classic interview stumble.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two books, one machine',
    text: 'The Operating Systems volume owns the scheduling theory: the queue, the quantum, the dispatch — when a thread gets the core. This chapter owns the Java memory contract: which reads may see which writes — what a thread observes when it runs. The scheduler decides when; the contract decides what. Cross-reference the one, master the other, and never blur the two questions into one.',
  },
  {
    kind: 'para',
    text: 'The OCP registers cash this lesson directly, in three standing families. Rule recognition: given a pair of actions, name which of the five edges orders them — Illustration 1 is that family in miniature. Race identification: given a walk, find the conflicting pairs left unordered and name the cure — Illustration 2 is that family. And the volatile-versus-synchronized distinction: volatile gives rule 3’s edge — visibility and ordering — but never atomicity for counter++, while a monitor gives exclusion and rule 2’s carrying edge, buying atomicity for compound actions as well. If you can do both illustrations and recite that last sentence, you can do all three families.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens',
    text: 'Three standing question families: rule recognition — which edge orders this pair, and check the arrow’s direction before answering; race identification — same variable, a write present, no edge: name it and name the cure; and volatile versus synchronized — visibility and ordering but never atomicity, versus exclusion plus the edge that carries everything before the release. The five rules, the definition, the distinction: the census in three questions.',
  },
  {
    kind: 'para',
    text: 'The broken counter broke because nothing ordered it; every fix worked because it supplied edges; the half-built ledger was repaired the same way, or escaped entirely by the final-field freeze. That completes the contract, and it sets up the deepest move in the chapter: an object that cannot change after construction has nothing to race over — no edges needed for reads that can never be wrong, every desk reading the same truth forever. That is 7.3, the immutability lesson: the recipe (no setters, all fields final, the class final, defensive copies), the four safe-publication doors, and the record cashing 3.3’s promise — the final-field guarantee you just learned was its first brick.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Publication',
        def: 'Making an object visible to another thread — typically by storing its reference into a field the other thread reads. Publishing is a write like any other, and it needs an edge like any other.',
      },
      {
        term: 'Improperly published object',
        def: 'An object made visible through a non-volatile, non-synchronised field, so that the publishing write races with the reader — the reader may see the reference while the constructor’s field writes are still unobserved.',
      },
      {
        term: 'Final-field guarantee',
        def: 'The JMM’s freeze: a properly constructed object with final fields is seen with its final fields set, even through a data race on the publication. The interior is guaranteed; the reference may still be null.',
      },
      {
        term: 'The carrying edge',
        def: 'What rule 2 gives a lock: the unlock happens-before the subsequent lock, and the edge carries everything the releasing thread did before the release — plain fields included — into everything the acquiring thread does after the acquire.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'What exactly is the Java Memory Model?',
        options: [
          'A description of the CPU’s cache hierarchy that the JVM must mirror exactly',
          'The contract that says which reads may see which writes — without it, the compiler and the CPU may reorder freely and the program has no promises',
          'The scheduler’s policy for dividing the quantum among the threads',
          'A class in the standard library that programs import to obtain thread safety',
          'The garbage collector’s promise that objects are collected in program order',
        ],
        answer: 1,
        explain: 'Option 1 is the verdict itself: the JMM is a contract about read-write visibility, and outside its guarantees reordering is free. Option 0 confuses the contract with one particular machine — the JMM exists precisely to shield Java from every different hardware memory model. Option 2 belongs to the Operating Systems volume: scheduling decides when threads run, not what they may see. Option 3 invents an API — no import makes a program thread-safe, because the guarantees come from synchronized, volatile, start and join, not from a library class. Option 4 is doubly wrong: collection order has nothing to do with visibility, and the collector lives under the contract, not above it.',
      },
      {
        q: 'Four of the five are happens-before rules that Java guarantees. Which one is NOT a rule?',
        options: [
          'Program order: each action in a thread happens-before every later action in that thread',
          'A monitor unlock happens-before every subsequent lock of that same monitor',
          'A volatile write happens-before every subsequent read of that same field',
          'A volatile read happens-before every subsequent write of that same field',
          'A call to Thread.start happens-before every action in the started thread',
        ],
        answer: 3,
        explain: 'Option 3 is the impostor: the volatile rule runs write-then-read — a write happens-before every subsequent read — so the inverted direction is guaranteed nothing. Options 0, 1, 2 and 4 are rules 1, 2, 3 and 4 of the census, quoted straight; the join rule — everything in a thread happens-before the join that returns — completes the five. The exam desk loves this inversion: check the direction of every edge before answering.',
      },
      {
        q: 'Desk A publishes a freshly constructed object through a plain, non-volatile, non-synchronised static field. Desk B reads the field and then reads a field of the object. What may desk B honestly observe?',
        options: [
          'Only two outcomes: null, or the fully constructed object — half-built states cannot happen in Java',
          'A compile-time error, because the compiler refuses racy publications',
          'Only null forever, because a plain field’s write is never visible to another thread',
          'A non-null reference whose interior field still holds its default — the constructor’s write not yet observed — a half-built, improperly published object',
          'A null reference while the interior field reads 1,000 — the object without its reference',
        ],
        answer: 3,
        explain: 'Option 3 is the publication walk: the reference write may become visible before the constructor’s field write, so desk B sees a non-null reference over an interior still at its default — the JMM calls this an improperly published object, and its state may even appear to change later when the delayed write lands. Option 0 is the whiteboard illusion; reordering puts a third outcome on the menu. Option 1 invents a compiler guarantee — races compile happily and fail silently. Option 2 overstates staleness: a plain write is not forbidden to be seen, merely not promised, so non-null observations happen constantly. Option 5 reverses the physics — desk B reads the interior only through the reference, so it cannot read a field of an object it cannot see.',
      },
      {
        q: 'A program is called correctly synchronised when which condition holds?',
        options: [
          'It contains no data races — every pair of conflicting accesses to the same variable is ordered by happens-before',
          'It uses at least one synchronized block somewhere in the program',
          'All of its shared variables are declared static',
          'It ran 1,000 times during testing and never lost an update',
          'Every thread it starts is joined before the program exits',
        ],
        answer: 0,
        explain: 'Option 0 is the definition: conflicting means the same variable with at least one write present, and correctly synchronised means every such pair is ordered by an edge or a chain — such a program is guaranteed to behave as if sequentially consistent. Option 1 fails because one synchronized block does not order accesses that bypass it; a program can hold locks and still race elsewhere. Option 2 is backwards — static fields are the ones most easily shared and most easily raced. Option 3 is testing’s oldest trap: the machine improvises differently run to run, which is exactly why 7.1’s broken counter printed a different wrong number each time. Option 4 confuses lifecycle discipline with race freedom — join orders what it orders, and accesses outside the bracket stay unordered.',
      },
      {
        q: 'Desk A completes its whole 1,000-row sign-up batch inside the club ledger lock and releases it. Desk B then acquires the same lock and reads. What does the unlock → lock edge guarantee?',
        options: [
          'Only the guarded counter field is visible to desk B',
          'Nothing, unless the shared fields are also declared volatile',
          'Only the writes desk A performed after the release',
          'That the two desks must run on the same CPU core',
          'Everything desk A did before the release — the whole batch, plain fields included — is visible to desk B after the acquire',
        ],
        answer: 4,
        explain: 'Option 4 is the two-desk ledger walk: the unlock happens-before the subsequent lock, and by the piggy-back rule the edge carries everything desk A did before the release — plain writes included — into everything desk B does after the acquire; the ledger reads complete, not half. Option 0 sells the edge short: it is not a per-field escort, it is a hand-off of everything before it. Option 1 invents a double tariff — the monitor edge exists without volatile, and volatile exists without monitors. Option 2 reverses the edge: only pre-release work is carried; post-release writes are back in the free zone. Option 3 misunderstands the mechanism — the guarantee comes from the contract and its barriers, not from co-locating threads on one core.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Five edges arrive at the audit desk. Name the rule that carries each. (a) Desk A writes the int slots = 12 and, later in the same method, reads slots to print the roster. (b) Asha unlocks the roster monitor, and Divya acquires that same monitor a moment later. (c) The closing desk writes the volatile open = false, and the front desk reads open afterwards and stops serving. (d) The main desk fills the plain int roster = 5 before calling start() on Bala’s desk thread, which reads roster inside run(). (e) Esha’s desk thread writes the plain int km = 412, and the main desk returns from join() and reads km.',
            solution: [
              'Take edge (a): both actions belong to one thread — the write and the later read of slots sit in desk A’s own method — so rule 1, program order, carries it, and the print is guaranteed to see 12.',
              'So, take edge (b): one monitor, an unlock followed by a subsequent lock — rule 2 carries it, and everything Asha did before her release becomes visible to Divya after her acquire.',
              'Now, edge (c): one volatile field, a write then a subsequent read — rule 3 carries it, which is exactly why the front desk’s loop stops: the read is guaranteed to see false.',
              'Check edge (d): the write of roster happens before start() by program order in the main desk, and rule 4 orders start() before every action in the started thread — chained, Bala’s read is guaranteed to see the 5 members.',
              'Hence edge (e): rule 5 orders everything in Esha’s run() before the join that returns, so the main desk’s read of km is guaranteed to see 412 — a plain field, visible because the lifecycle edge carried it.',
            ],
            answer: 'Edge a — rule 1; edge b — rule 2; edge c — rule 3; edge d — rule 4; edge e — rule 5. Every inter-thread guarantee in Java is one of the five rules or a chain of them.',
          },
          {
            q: 'The atomicity census against the ordering census. Two desks share a volatile int signups, and each desk runs signups++ a total of 1,000 times — an honest 2,000 across the club year. Explain exactly what rule 3 guarantees for the volatile field, and exactly why the final total can still fall below 2,000.',
            solution: [
              'Take what rule 3 says: a volatile write happens-before every subsequent read of that same field — so every desk’s read is guaranteed to see the most recent write, and no desk ever works from a stale value.',
              'So, take the census of one increment: signups++ is three actions — read the value, add one, write it back — and rule 3 orders volatile accesses of the field; it does not and cannot merge three actions into one.',
              'Now, run the tiny lost-update walk with perfectly fresh values: both desks read 41 — both guaranteed to see 41, because visibility is perfect — then both add one, and both write 42. Two writes land; one increment is lost; the honest 43 never arrives.',
              'Check the arithmetic honestly: 2,000 increments, each reading a fresh value, can still total fewer than 2,000, because interleaving between the steps — not staleness — is what loses the update.',
              'Hence 7.1’s volatile verdict, now derived rather than asserted: visibility and ordering yes; atomicity for a compound operation, never. The cure is exclusion (the lock) or the compare-and-swap door, not a stronger adjective on the field.',
            ],
            answer: 'Rule 3 guarantees every read the latest write — nothing more. signups++ remains read-add-write, two desks may interleave between any two of the three steps, and the total can fall below the honest 2,000.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The TrailBoard witness. Desk A runs fee = 500 and then open = true on two plain static fields. Desk B spins on open and then prints fee. List desk B’s three honest outcomes, and for each, name the freedom that produces it.',
            solution: [
              'Take outcome one: desk B prints fee = 500. This is what the whiteboard picture expects, and it is allowed — but it is a coincidence of timing, not a promise, because nothing orders the two writes against desk B’s reads.',
              'So, outcome two: desk B prints fee = 0. The write to open became visible while the write to fee was still in flight — the caches delivered one and delayed the other, or the pair was reordered — so desk B sees the flag true and the fee still at its default 0.',
              'Now, outcome three: desk B prints nothing at all, ever. The read of open may be hoisted out of the spin loop by the compiler, or served forever from desk B’s own cached copy, and the loop never ends — 7.1’s stop-flag walk explained at the machine level.',
              'Check the pattern: each outcome is produced by one of the three games — reordering, delaying, hoisting — and each game is legal precisely because no happens-before edge orders desk A’s writes against desk B’s reads.',
              'Hence the moral of the witness: an unordered program is not a program with one wrong answer; it is a program with a menu of answers, and the machine picks from the menu differently every run. The variance is the lesson.',
            ],
            answer: 'The three outcomes: fee = 500 (lucky timing, never guaranteed); fee = 0 (the open write overtook the fee write); no print at all (the open read never sees true — hoisted or cached). All three are legal, because no edge orders the pair.',
          },
          {
            q: 'The lifecycle hand-off, both directions. The main desk writes the plain int batch = 1000, starts deskB, which reads batch and writes the plain int total = 1000, and then the main desk joins deskB and prints total. No lock, no volatile anywhere. Prove both reads are guaranteed, naming every edge — and state exactly where the guarantees end.',
            solution: [
              'Take the outbound chain: the write batch = 1000 happens-before the call to start() by rule 1 in the main desk, and rule 4 orders start() before every action in deskB’s run() — chained by the piggy-back rule, the write happens-before deskB’s read.',
              'So, deskB’s read of batch is guaranteed to see 1,000, with no lock and no volatile: the edge is a gift of the lifecycle.',
              'Now, the inbound chain: deskB’s write total = 1000 happens inside run(), and rule 5 orders everything in run() before the join that returns; the print sits after join() by rule 1 in the main desk — chained, the write happens-before the print.',
              'Check the boundary honestly: had the main desk printed total before calling join(), or written batch after start() returned, that access would sit on no edge at all — the free zone again.',
              'Hence the pattern’s name: start() hands a fully visible world to the new thread, and join() collects the finished world back. The lifecycle edges are the only free inter-thread guarantees Java gives — use them where they fit, and nowhere else.',
            ],
            answer: 'Both reads are guaranteed: batch = 1000 by rule 1 feeding rule 4, and total = 1000 by rule 5 feeding rule 1. The guarantees exist only at the exact edges — reads before join() returns and writes after start() has are unordered.',
          },
          {
            q: 'The unlock that carries everything. Inside the club ledger lock, desk A writes the plain field trail to the value Kalsubai and then rows = rows + 1000, and releases; rows is guarded, trail is not. Desk B acquires the same lock and calls readTrail(). A third desk, C, reads trail through a plain getter with no lock at all. State what desk B is guaranteed to see, what desk C may see, and why the two answers differ.',
            solution: [
              'Take desk A’s interior: both writes happen before the release — the plain write of trail and the guarded write of rows — and rule 1 orders each of them before the unlock inside desk A’s thread.',
              'So, take the crossing: rule 2 orders desk A’s unlock before desk B’s subsequent lock of the same monitor, and by the piggy-back rule the whole chain — trail written, then unlock, then lock, then read — is ordered end to end.',
              'Now, desk B’s verdict: readTrail() is guaranteed to return Kalsubai, and the ledger reads complete, not half — the unlock → lock edge carried everything desk A did before the release, the plain write included.',
              'Check desk C: a plain getter acquires no monitor, so no edge reaches C from desk A’s unlock — C may read the stale none, the fresh Kalsubai, or anything the machine is licensed to show, because the edge serves only its two ends.',
              'Hence the audit rule: an edge is a bridge with two on-ramps, not a broadcast. Everything before the release is visible after the acquire — to those who acquire.',
            ],
            answer: 'Desk B is guaranteed Kalsubai — the edge carries every pre-release write, plain fields included. Desk C gets no guarantee at all, because no edge reaches a lock-free reader.',
            figures: [
              {
                caption: 'The two-desk timeline: desk A’s whole batch inside the lock, the rule-2 edge from the release to desk B’s acquire, the band carrying everything desk A did before the release into desk B’s reads — and desk C outside the lock, on no edge.',
                svg: jav72CarrySvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The half-built ledger, door by door. The FrontDesk program publishes a fresh Batch(1000) through a plain static field, and the interior field rows is not final. Price the walk, then price three doors out of it: declaring the publish field volatile; publishing and reading under the ledger lock; and declaring rows final. For each door, name the rule or the guarantee that does the work.',
            solution: [
              'Take the race first: desk A’s write of latest and desk B’s reads of latest and rows are conflicting and unordered — so desk B may see a non-null latest over an interior still at the default 0: the improperly published, half-built object, whose state may even appear to change when the delayed write lands.',
              'So, door one — volatile: rule 3 orders the write of latest before desk B’s read, and rule 1 inside desk A ordered the constructor’s write of rows before the publish; chained by the piggy-back rule, desk B sees rows = 1,000, and the menu of observations collapses to null-or-whole.',
              'Now, door two — the lock: publishing inside synchronized and reading inside the same monitor puts rule 2’s unlock → lock edge across the hand-off, and that edge carries everything desk A did before the release — the constructor’s writes included.',
              'Check door three — final: the final-field guarantee is a different kind of door. The publication may still be a data race on latest, and null remains possible, but a properly constructed object with final fields is seen with its final fields set — desk B can never read rows = 0 through a non-null reference.',
              'Hence the ranking the next lesson cashes: the volatile and lock doors order the publication; the final door guarantees the interior; and the deepest door of all removes the mutability — the immutable Batch that 7.3 builds on this guarantee.',
            ],
            answer: 'Volatile — rule 3 plus the piggy-back chain; lock — rule 2’s edge carries all pre-release writes; final — the final-field guarantee forgives the racy publication. Each door removes the half-built read; only immutability, next lesson, removes the shared mutable state itself.',
          },
          {
            q: 'A full-chain audit. Desk A first writes the plain int seats = 12, then writes the volatile boolean ready = true. Desk B spins on ready; when it reads true, it reads seats and prints it, and only then acquires the club ledger monitor and reads the plain int total — which desk A had earlier set to 6,000 (the Kalsubai DayTrip fee of 500 across 12 seats) before releasing that same monitor. Prove both prints are guaranteed, naming every edge, and then state the audit method.',
            solution: [
              'Take chain one, seat by seat: seats = 12 happens-before ready = true by rule 1 inside desk A; the volatile write happens-before desk B’s read of ready by rule 3; and desk B’s read of ready happens-before desk B’s read of seats by rule 1 inside desk B.',
              'So, chaining the three edges by the piggy-back rule: seats = 12 happens-before the read of seats — the print is guaranteed to show 12, even though seats is a plain, unlocked, un-volatile field. The volatile field ordered the door, and program order carried the cargo through it.',
              'Now, chain two: desk A’s total = 6000 happens-before its unlock by rule 1; the unlock happens-before desk B’s lock by rule 2; and the lock happens-before the read of total by rule 1 inside desk B — chained, the read is guaranteed 6,000.',
              'Check both chains for gaps: every link is one of the five rules — program order feeding an edge, the edge feeding program order — and no link is missing, so no conflicting pair is left unordered on either path: no data race where it matters.',
              'Hence the audit method to carry to the exam desk and the real one: to certify a read, walk backwards from the read to the write it needs, naming each edge; the first gap you cannot fill is the data race, and the rule you would have needed there is the fix.',
            ],
            answer: 'The seats print is guaranteed 12 (rule 1 → rule 3 → rule 1); the total read is guaranteed 6,000 (rule 1 → rule 2 → rule 1). Certify reads by walking the chain backwards; a gap is the race.',
            figures: [
              {
                caption: 'The piggy-back audit as two chains: the volatile chain (rule 1, rule 3, rule 1) carrying seats = 12 to desk B’s print, and the monitor chain (rule 1, rule 2, rule 1) carrying total = 6,000 to desk B’s read — every link named.',
                svg: jav72ChainSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 73 part part-jav73-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE LOCK TAX VERSUS THE FINAL SEAL: on the left,    */
/* 7.1's lock door taxing every reader of a mutable ledger; on the     */
/* right, the immutable roster sealed at construction — no door, no    */
/* queue, no race, every desk reads the same truth forever.            */
/* ------------------------------------------------------------------ */

function jav73SealSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 440" role="img" aria-label="The lock tax versus the final seal. Left — the lock door of lesson 7.1: a mutable ledger behind one intrinsic lock, marked LOCKED; desk A holds the lock and reads while desk B and any other reader wait in the queue; every reader pays acquire, read, release. Right — the final seal: an immutable ledger carrying Kalsubai 1,646 m, Harishchandragad 1,422 m and Rajgad 1,318 m, with no setters and no mutation doors; desk A and desk B read at the same moment and no reader ever waits — no lock, no queue, no race. Bottom law: the lock taxes every reader of mutable state; the sealed ledger needs no door at all — a state that cannot change after construction is thread-safe by construction.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the lock tax versus the final seal</text>`)
  // left panel — the lock door
  parts.push(`<rect x="24" y="48" width="360" height="296" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="204" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE LOCK DOOR — 7.1’s tax</text>`)
  parts.push(`<text x="204" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a mutable ledger behind one lock</text>`)
  parts.push(`<rect x="150" y="106" width="108" height="104" rx="6" fill="#1e293b"/>`)
  parts.push(`<circle cx="204" cy="148" r="6" fill="#e2e8f0"/>`)
  parts.push(`<rect x="201" y="152" width="6" height="14" fill="#e2e8f0"/>`)
  parts.push(`<text x="204" y="198" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">LOCKED</text>`)
  const queue = [
    { y: 222, label: 'desk A — holds the lock, reading', border: '#059669' },
    { y: 252, label: 'desk B — waits in the queue', border: '#d97706' },
    { y: 282, label: 'any other reader — waits too', border: '#64748b' },
  ]
  for (const q of queue) {
    parts.push(`<rect x="54" y="${q.y}" width="300" height="26" rx="6" fill="#334155" stroke="${q.border}" stroke-width="1.5"/>`)
    parts.push(`<text x="204" y="${q.y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${q.label}</text>`)
  }
  parts.push(`<text x="204" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">acquire → read → release — the tax on every read</text>`)
  // right panel — the final seal
  parts.push(`<rect x="416" y="48" width="360" height="296" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="596" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">THE FINAL SEAL — no door at all</text>`)
  parts.push(`<text x="596" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">an immutable ledger — state fixed at construction</text>`)
  parts.push(`<rect x="442" y="106" width="308" height="104" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="596" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">THE SEALED LEDGER</text>`)
  parts.push(`<text x="596" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Kalsubai 1,646 m</text>`)
  parts.push(`<text x="596" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Harishchandragad 1,422 m · Rajgad 1,318 m</text>`)
  parts.push(`<text x="596" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">no setters · no mutation doors</text>`)
  const free = [
    { y: 222, label: 'desk A — reads now', border: '#059669' },
    { y: 252, label: 'desk B — reads at the same moment', border: '#059669' },
    { y: 282, label: 'any reader — never waits', border: '#059669' },
  ]
  for (const r of free) {
    parts.push(`<rect x="446" y="${r.y}" width="300" height="26" rx="6" fill="#334155" stroke="${r.border}" stroke-width="1.5"/>`)
    parts.push(`<text x="596" y="${r.y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${r.label}</text>`)
  }
  parts.push(`<text x="596" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">no lock · no queue · no race — the same truth forever</text>`)
  // the law strip
  parts.push(`<rect x="24" y="368" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="392" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the lock taxes every reader of mutable state — the sealed ledger needs no door at all</text>`)
  parts.push(`<text x="400" y="412" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a state that cannot change after construction is thread-safe by construction</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks73a: Block[] = [
  {
    kind: 'heading',
    text: 'The lock is a tax — and the sealed ledger pays none',
  },
  {
    kind: 'para',
    text: 'Lesson 7.1 left the two registration desks of the Sahyadri Trek Club sharing one sign-up counter, and it left two honest repairs for the chaos. The synchronized door gave the desks the intrinsic lock — one lock per object, one desk in at a time — and the serialised total came out 2,000 exact, on every run. The CAS door gave them AtomicLong riding compare-and-swap, and the same 2,000 arrived without a lock at all. Both repairs work, and both share a quiet cost that this lesson now prices: the lock door taxes every reader, not just every writer. A desk that only wants to LOOK at the ledger must still acquire the lock, wait its turn behind the other desk, and release the lock again — the queue itself is the tax.',
  },
  {
    kind: 'para',
    text: 'Every mechanism the chapter has deployed so far, then, shares one assumption: the state is mutable, and the craft must discipline the access to it. The synchronized door serialises the desks around a mutable counter. The CAS door makes the update atomic but still leaves it an update. The volatile keyword buys visibility for a mutable flag’s reads and writes. The question none of them asks is the designer’s question: does this state need to be mutable at all? A race needs two ingredients — state that can change after construction, and a route from more than one thread to it. Remove the first ingredient and no lock, no CAS and no volatile is ever needed again. This lesson owns that removal, which the craft calls immutability, and the club has been carrying the answer since chapter 3 without noticing.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE IMMUTABLE VERDICT',
    text: 'An object whose state cannot change after construction is thread-safe by construction — no locks needed, no races possible, every desk reads the same truth forever. The invariants are established once, by the constructor, and because no mutation door exists, they can never be broken afterwards. Thread-safety here is not something the object does; it is something the object is.',
  },
  {
    kind: 'para',
    text: 'Test the verdict against the machinery of the last two lessons and it holds bolt by bolt. Lesson 7.2 defined a data race as two conflicting accesses — at least one a write — to the same variable, unordered by happens-before. A properly built immutable object offers no write after construction, so the definition’s crucial half can never be assembled: reads cannot conflict with reads. Lesson 7.1’s tiny lost-update walk — both desks read 41, both write 42, and the honest 43 never arrives — needs a write step to lose, and the sealed ledger simply has none. Even the visibility problem loses its teeth: a desk that reads a stale copy of a value that can never change is still reading the truth, because there is no newer truth to miss. The failure modes of the whole chapter have nowhere left to live.',
  },
  {
    kind: 'para',
    text: 'Honesty demands the negative space too, because immutability is the most mis-sold word in the concurrency craft. Java has no immutable keyword; the compiler checks no box that says sealed, and immutability is not a type in the language but a discipline a class either follows or fails to follow. Declaring every field final is not, by itself, the discipline — a final field can hold a reference to a mutable object, and then the field never changes while the object behind it changes constantly, which is the whole trap in one sentence. Deleting every setter is not the discipline either, if some getter hands out the class’s own mutable interior, or a constructor stores the caller’s list directly and leaves the caller holding an alias. The craft therefore writes the recipe down as four auditable rules, and the club’s trip ledger will walk all four.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Immutable object',
        def: 'An object whose state cannot change after construction. Its invariants are set by the constructor and hold forever, which makes it thread-safe by construction — the design escape from the lock tax.',
      },
      {
        term: 'Mutation door',
        def: 'Any route by which state can change after construction: a setter, a mutator method, a leaking getter that hands out a mutable interior, or a caller’s alias into that interior. The recipe exists to close every door.',
      },
      {
        term: 'Thread-safe by construction',
        def: 'Safety that comes from what the object IS — a state that cannot change — rather than from what its methods DO. No lock is needed because no conflicting write exists.',
      },
      {
        term: 'Publication',
        def: 'Making an object reachable from outside the scope that built it — storing it in a shared field, returning it, passing it to another class. Publishing is either safe or unsafe, and 7.2 priced the unsafe half with the half-built object.',
      },
      {
        term: 'Defensive copy',
        def: 'A copy taken at the boundary — in the constructor on the way in, in the accessor on the way out — so no second reference can reach a mutable interior. Rule 4 of the recipe.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The lock tax versus the final seal. On the left, 7.1’s lock door: a mutable ledger behind one intrinsic lock, with desk A holding the lock while desk B and every other reader wait in the queue — acquire, read, release, the tax paid on every single read. On the right, the final seal: an immutable trip ledger whose three trails are fixed at construction, with both desks reading at the same moment and no queue at all — no lock, no race, every desk reads the same truth forever.',
    svg: jav73SealSvg(),
  },
  {
    kind: 'para',
    text: 'Read the two halves of the figure as one sentence about cost. On the left, the mutable ledger must be guarded, and the guard is paid by every desk that touches the object, reader or writer alike — the queue is not an accident of the drawing, it is what synchronized MEANS. On the right, the sealed ledger has no door drawn at all, because none is needed: there is nothing to guard, so there is nothing to wait for. Both halves are correct engineering. The craft is knowing that the right half is available, and reaching for it before reaching for the lock — and the rest of this lesson is about how to build the right half honestly.',
  },
  {
    kind: 'heading',
    text: 'The recipe: four rules that seal a class',
  },
  {
    kind: 'para',
    text: 'The recipe comes from the effective-craft ground — the item whose standing counsel is to minimize mutability, cashed here for the concurrency craft exactly as the platform’s own value classes cash it. The recipe has four rules, and each rule closes one category of mutation door. Read them as an audit checklist rather than as style advice: a class passes only when all four hold, because a single open door re-opens the whole race. The club will run the audit on its own first draft in a moment, and the draft will fail all four rules at once — which is the honest way to learn what each rule is for.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'No setters — provide no method that modifies the object’s state after construction. This closes the front door: the explicit mutator.',
      'All fields final — every field is declared final and bound once, by the constructor. This closes reassignment, and it carries the JMM’s final-field guarantee of 7.2 into the object’s own bones.',
      'The class final, OR the constructors private with public static factories — this closes the subclass door, so nobody can add a mutation door back by extending the class.',
      'Defensive copies for any mutable interior — copy mutable components on the way in at construction and on the way out at the accessor. This closes the aliasing door: the caller’s second reference must never reach the interior.',
    ],
  },
  {
    kind: 'para',
    text: 'Price the recipe on the club’s own first draft of the trip ledger, a small class that breaks all four rules in one breath. The draft looks harmless — private field, ordinary constructor, one mutator, one getter — and that harmlessness is exactly why it is worth reading closely. Every one of its lines is a door, and the audit finds each one.',
  },
  {
    kind: 'algorithm',
    title: 'The mutable draft — four open doors in one small class',
    lines: [
      { code: 'public class TripLedger {', note: 'not final — rule 3 broken: the subclass door stands open' },
      { code: '  private List<String> trails;', note: 'not final — rule 2 broken: the field itself can be reassigned' },
      { code: '  public TripLedger(List<String> initial) {', note: 'the constructor — construction should be the only writer' },
      { code: '    trails = initial;', note: 'no defensive copy — rule 4 broken: the caller keeps an alias' },
      { code: '  }' },
      { code: '  public void addTrail(String trail) {', note: 'a mutator — rule 1 broken: the front door, wide open' },
      { code: '    trails.add(trail);' },
      { code: '  }' },
      { code: '  public List<String> getTrails() { return trails; }', note: 'leaks the interior — rule 4 broken a second time' },
      { code: '}', note: 'a desk holding the returned List can edit the ledger’s rows from outside the class' },
    ],
    note: 'Every method on the ledger itself could be locked, and this class would still be broken: the mutation does not pass through the class at all. The alias stored at construction and the alias returned by the getter both reach straight into the mutable interior — the race enters by the back door while the lock guards the front.',
  },
  {
    kind: 'para',
    text: 'Now run the audit forward and watch the same class pass. Rule 1 deletes the mutator; rule 2 marks the field final; rule 3 seals the class itself; rule 4 copies the caller’s elements into a list with no mutation doors, so both of the draft’s aliases die at the boundary. Four rules, four doors closed, and the object that remains is the one the right half of the figure drew.',
  },
  {
    kind: 'algorithm',
    title: 'The sealed ledger — the recipe applied, rule by rule',
    lines: [
      { code: 'public final class TripLedger {', note: 'rule 3 — the class is final: no subclass can add a door back' },
      { code: '  private final List<String> trails;', note: 'rule 2 — the field is final: bound once, for the object’s life' },
      { code: '  public TripLedger(List<String> initial) {', note: 'the one room — construction is the only writer there is' },
      { code: '    trails = List.of(initial.toArray(new String[0]));', note: 'rule 4 — the defensive copy: the caller’s alias dies here' },
      { code: '  }' },
      { code: '  public List<String> trails() { return trails; }', note: 'rule 1 — a reader, not a setter; the interior is already sealed' },
      { code: '}', note: 'the audit passes: no setters, all fields final, a final class, a copy at the boundary' },
    ],
    note: 'List.of — Java 9 — returns a list with no mutation doors: add, set and remove all throw UnsupportedOperationException, and a null element is refused outright with NullPointerException. Returning it from the accessor is safe precisely because it is already sealed, so rule 4 needs no second copy of a copy.',
  },
  {
    kind: 'para',
    text: 'Rule 4 deserves its own paragraph, because it is the rule readers skip. The draft’s constructor stored the caller’s list directly, so the caller and the ledger held two references to ONE mutable object — the seal would have been a sign hung on an open gate. The sealed constructor therefore copies the elements across with List.of, and from that moment the caller’s original list is disconnected: mutating it changes nothing the ledger can see. The accessor needs no second copy only because the interior is already a List.of list, which refuses mutation itself. The general law stands: copy at every boundary where a mutable reference crosses, in or out, unless the thing crossing is already sealed.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE IMMUTABLE TRIP LEDGER',
    text: 'The club’s year roster, pinned: a final List of String wrapped at construction with List.of (Java 9), no setters, no mutation doors — Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m, the three trails sealed as an immutable roster. Any desk may read it at any moment, both desks may read it at the same moment, and neither can change a character of it. The roster is thread-safe by construction, and the truth it carries never needs a lock.',
  },
  {
    kind: 'algorithm',
    title: 'The immutable roster — the three trails, sealed at construction',
    lines: [
      { code: 'TripLedger clubYear = new TripLedger(List.of(', note: 'one construction — the batch is born sealed' },
      { code: '    "Kalsubai 1,646 m",', note: 'the club’s tallest trail' },
      { code: '    "Harishchandragad 1,422 m",', note: 'the expedition walk' },
      { code: '    "Rajgad 1,318 m"));', note: 'the fortress trek — three trails, zero mutation doors' },
    ],
    note: 'The heights are the club’s own census, and the roster holding them is the same object every desk reads for the whole of the 2026 club year. No desk acquires anything to read it, and no desk could change a character of it if it tried.',
  },
  {
    kind: 'equation',
    latex: '1646 + 1422 + 1318 = 4386',
    note: 'The sealed roster’s height census: 1,646 + 1,422 + 1,318 = 4,386 m of summit across the three trails. One arithmetic, one answer, and no desk can ever read a different one — because the ledger that carries the trails cannot change after construction.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Apply the four-rule recipe to the mutable ledger and say what each rule removes',
    steps: [
      'Take the draft door by door as the audit demands: the addTrail method is the front door, the plain trails field can be reassigned, the open class invites a subclass to add doors back, and the constructor that stores the caller’s list directly leaves an alias standing.',
      'So, rule 1 — no setters: delete addTrail. What it removes is the explicit mutation door — after construction, no method call on the ledger can change what it holds, and 7.1’s lost-update walk loses its very first step.',
      'Now, rule 2 — all fields final: mark the trails field final. What it removes is reassignment — the field is bound once, in the one room of the constructor — and the final keyword also carries 7.2’s guarantee into the object: a properly constructed object is seen with its final fields set, even through a data race on the publication.',
      'Check rule 3 — the class final (or private constructors plus public factories): what it removes is the subclass door, so no future extension can reintroduce a mutator the class itself refused to write; and rule 4 — defensive copies: what it removes is the aliasing door, the caller’s second reference into the interior.',
      'Hence the sealed ledger passes the audit: no setters, all fields final, a final class, a defensive copy at the boundary — four doors of mutation closed, and with them every race the draft admitted. The object is thread-safe by construction, and no lock was ever written.',
    ],
    answer: 'Rule 1 removes the front door (the mutator); rule 2 removes reassignment and carries the final-field guarantee; rule 3 removes the subclass door; rule 4 removes the aliasing door. With all four closed, the ledger is thread-safe by construction — no locks needed, no races possible.',
  },
  {
    kind: 'table',
    caption: 'The recipe census — each rule, the door it closes, and what the class gives up with the door gone.',
    head: ['Rule', 'The door it closes', 'What the class gives up'],
    rows: [
      ['1 · no setters', 'the front door — the explicit mutator method', 'in-place updates: every change now builds a NEW ledger instead of editing an old one'],
      ['2 · all fields final', 'reassignment — the field rebound to another object', 'flexibility the race needed: the binding is set once, in the constructor'],
      ['3 · class final, or private constructors + factories', 'the subclass door — override a method, add a mutator back', 'extension — a price the sealed class pays on purpose'],
      ['4 · defensive copies', 'the aliasing door — the caller’s second reference into the interior', 'a little time and memory at the boundary — the cheapest tax in the chapter'],
    ],
  },
  {
    kind: 'para',
    text: 'The recipe seals the class — but building a sealed object and sharing it across threads are two different acts, and 7.2 priced the sharing half with the improperly published, half-built object. Two questions remain before the craft closes. First, the club already owns a language feature that pays most of the recipe automatically — the record of lesson 3.3 — so the seal can be bought off the shelf, and it is worth knowing exactly how much of the bill the language pays. Second, publication itself has exactly four safe doors and one spectacularly unsafe habit that leaks a half-built object from inside the constructor. The record cash and the desk’s own notepad come first; the four doors and the this-escape follow immediately.',
  },
]

// ---------------------------------------------------------------------------
// seat 73 part part-jav73-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE FOUR DOORS: the safe-publication census drawn   */
/* as four doors — the static initializer, a volatile field, a final   */
/* field, a lock-guarded field — each carrying its own happens-before  */
/* authority down to the desks that read the fully built object.       */
/* ------------------------------------------------------------------ */

function jav73DoorsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 430" role="img" aria-label="Safe publication — the four doors. Door 1, the static initializer: set once at class load, read by every desk all year; authority, the JVM’s own class-initialisation synchronisation. Door 2, a volatile field: the reference replaced wholesale, every read sees the latest write; authority, the volatile write happens-before the read. Door 3, a final field: of a properly built object, finals seen set even through a data race; authority, the JMM guarantee of 7.2. Door 4, a lock-guarded field: every access inside the same lock, the unlock happens-before the next lock, carrying everything; authority, the monitor. All four doors hand the reference and the constructed state across together, so the other desks see the fully built object. A plain, non-volatile, non-final field is not a door — that is 7.2’s improperly published, half-built object.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">safe publication — the four doors</text>`)
  const doors = [
    {
      x: 24, color: '#2563eb', title: 'DOOR 1', sub: 'the static initializer',
      lines: ['set once at class load —', 'read by every desk,', 'all year long', 'authority: the JVM’s own', 'class-initialisation sync'],
    },
    {
      x: 208, color: '#7c3aed', title: 'DOOR 2', sub: 'a volatile field',
      lines: ['the reference replaced', 'wholesale — every read', 'sees the latest write', 'authority: the write', 'happens-before the read'],
    },
    {
      x: 392, color: '#059669', title: 'DOOR 3', sub: 'a final field',
      lines: ['of a properly built', 'object — finals seen set', 'even through a data race', 'authority: the JMM', 'guarantee of 7.2'],
    },
    {
      x: 576, color: '#d97706', title: 'DOOR 4', sub: 'a lock-guarded field',
      lines: ['every access inside', 'the same lock — unlock', 'happens-before the next', 'lock, carrying everything', 'authority: the monitor'],
    },
  ]
  for (const d of doors) {
    const cx = d.x + 88
    parts.push(`<rect x="${d.x}" y="48" width="176" height="180" rx="8" fill="#e2e8f0" stroke="${d.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${d.color}">${d.title}</text>`)
    parts.push(`<text x="${cx}" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${d.sub}</text>`)
    parts.push(`<line x1="${d.x + 14}" y1="102" x2="${d.x + 162}" y2="102" stroke="#94a3b8" stroke-width="1.0"/>`)
    let ty = 124
    for (const ln of d.lines) {
      parts.push(`<text x="${cx}" y="${ty}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${ln}</text>`)
      ty += 20
    }
  }
  parts.push(`<text x="400" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">each door hands the reference AND the constructed state across together</text>`)
  parts.push(`<defs><marker id="jav73bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  const centers = [112, 296, 480, 664]
  for (const cx of centers) {
    parts.push(`<line x1="${cx}" y1="232" x2="${cx}" y2="274" stroke="#64748b" stroke-width="2" marker-end="url(#jav73bArrow)"/>`)
  }
  parts.push(`<rect x="24" y="280" width="752" height="88" rx="10" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE OTHER DESKS — every reader sees the FULLY BUILT object</text>`)
  parts.push(`<text x="400" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the reference and the state behind it become visible together</text>`)
  parts.push(`<text x="400" y="352" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">each door carries its own happens-before edge — 7.2’s census, collected</text>`)
  parts.push(`<rect x="24" y="384" width="752" height="32" rx="8" fill="#dc2626"/>`)
  parts.push(`<text x="400" y="405" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#ffffff">a plain, non-volatile, non-final field is NOT a door — that is 7.2’s improperly published, half-built object</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks73b: Block[] = [
  {
    kind: 'heading',
    text: 'The record cash and the desk’s own notepad',
  },
  {
    kind: 'para',
    text: 'Chapter 3 spent a whole lesson building records, and concurrency is where that investment pays its best dividend. A record IS the immutable carrier: every component is final by design, there are no setters by design, and the record class cannot be extended by design — rules 2 and 3 of the recipe arrive with the record, written by the language rather than by the club. The trail roster the club has been pinning all chapter is a record in its natural habitat, and the club year 2026 now carries it as one.',
  },
  {
    kind: 'algorithm',
    title: 'The record cash — 3.3’s carrier, rules 2 and 3 already paid',
    lines: [
      { code: 'public record Trail(String name, int metres) { }', note: 'name and metres are final components — no setters exist to write' },
      { code: 'public record Roster(List<Trail> trails) {', note: 'a record — but the COMPONENT is a List: the seal is not automatic' },
      { code: '  public Roster {', note: 'the compact constructor — the record’s shorthand for the canonical one' },
      { code: '    trails = List.of(trails.toArray(new Trail[0]));', note: 'rule 4 rides the record: seal the interior before the components bind' },
      { code: '  }' },
      { code: '}', note: 'final components, no setters, a final class — and now a sealed interior too' },
    ],
    note: 'The record pays rules 2 and 3 by existing; rule 4 the club still pays by hand. A final reference to a mutable List is not an immutable object, so the compact constructor reassigns the parameter to a sealed copy before the components bind — the caller’s original list is disconnected at birth.',
  },
  {
    kind: 'para',
    text: 'The compact constructor is the record’s one-line place for exactly this work. The parameter arrives, the body reassigns the parameter to a sealed copy, and the record machinery then binds the components from the parameters as construction finishes. The lesson’s honesty stands: a record of primitives and strings is sealed the moment it is built, but a record carrying a mutable interior — a List, an array — needs rule 4 exactly like any hand-written class. The record is the recipe half-paid by the language; the defensive copy is the half that never goes away.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The record cash from 3.3',
    text: 'A record is the immutable carrier: all components final, no setters by design, the class final by design — the recipe half-paid by the language itself. Publish a properly constructed record of sealed components anywhere, and every desk reads the same components forever. The record is this chapter’s favourite way to carry a value across a thread boundary, precisely because once it arrives there is nothing left to protect.',
  },
  {
    kind: 'para',
    text: 'The second piece of good news is older than objects: it is about variables, and the club has been leaning on it all chapter without naming it. Local variables and parameters are NEVER shared. Each thread runs its methods on its own stack, and a local variable lives in that stack frame — no other thread can even name it, let alone race on it. There is no visibility problem, because no other thread holds a reference to the variable; there is no race, because there is no second accessor. The desk’s own notepad is safe by confinement, and it always was.',
  },
  {
    kind: 'algorithm',
    title: 'The desk’s own notepad — safe by confinement',
    lines: [
      { code: 'void runOneDesk() {', note: 'one desk — one thread, one stack frame of its own' },
      { code: '  List<String> draft = new ArrayList<>();', note: 'a LOCAL — no other desk can even name this variable' },
      { code: '  for (int i = 1; i <= 1000; i++) {', note: 'the club year’s batch — 1,000 rows' },
      { code: '    draft.add("sign-up " + i);', note: 'a thousand writes, no lock, no fear — confinement' },
      { code: '  }' },
      { code: '  // the draft never leaves this method — confinement holds', note: 'the discipline clause: the object is confined only while the reference stays inside' },
      { code: '}', note: 'a plain, thread-UNSAFE ArrayList — and the code is still correct' },
    ],
    note: 'The notepad can be the most ordinary mutable ArrayList in the platform, because it is reachable from exactly one thread: 7.1’s lost update has no second desk to lose it with, and 7.2’s stale read has no second reader to serve. Confinement is a treatment — it holds exactly as long as the reference never escapes the frame that built it.',
  },
  {
    kind: 'para',
    text: 'The verdict needs its edge stated with the same honesty. A local VARIABLE is confined by the language itself; a local variable can still HOLD a reference to a shared OBJECT, and then the confinement is only as good as your discipline. The draft above is safe while it never escapes the method; the moment it is stored into a shared field, handed to another desk, or registered with a listener, the object is published and every rule of the previous two lessons applies again. Primitive locals are confined absolutely — the language offers no way to obtain a reference to an int variable at all. Reference locals are confined structurally — safe exactly as long as you keep the referent inside.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE LOCAL-VARIABLE VERDICT',
    text: 'Variables local to a thread — locals and parameters — are never shared: no visibility problem, no race. The desk’s own notepad is safe by confinement. The variable is confined by the language; the object it names is confined by your discipline, and only while the reference never escapes.',
  },
  {
    kind: 'heading',
    text: 'Safe publication: four doors — and the this-escape',
  },
  {
    kind: 'para',
    text: 'Publication is the act of making an object reachable beyond the thread that built it, and 7.2 priced what goes wrong when it is done carelessly: a freshly constructed object pushed through a plain, non-volatile, non-final field may be seen HALF-BUILT by the reading desk — the reference arrives while the state behind it has not. The constructive question is the one this section answers: through what doors CAN an object be published so the reading desk is guaranteed the whole object? The census has exactly four doors, each carrying its own happens-before authority from 7.2’s rulebook, and together they cover every shape of sharing the club will ever need.',
  },
  {
    kind: 'figure',
    caption: 'The four doors of safe publication. Door 1 — the static initializer: set once at class load, its safety rides the JVM’s own class-initialization synchronisation. Door 2 — a volatile field: the write happens-before every subsequent read of that field. Door 3 — a final field of a properly constructed object: the JMM guarantee 7.2 established, holding even through a data race on the publication itself. Door 4 — a lock-guarded field: the unlock happens-before the next lock of the same monitor, carrying everything the writer did. Every door hands the reference and the constructed state across together, so the other desks see the fully built object.',
    svg: jav73DoorsSvg(),
  },
  {
    kind: 'table',
    caption: 'The four-door census — the door, what it guarantees, and where the authority lives.',
    head: ['Door', 'What it guarantees', 'Where the authority lives'],
    rows: [
      ['1 · the static initializer', 'objects initialised at class initialisation are seen fully built by every thread', 'the JVM’s class-initialization machinery — the language itself'],
      ['2 · a volatile field', 'the writing desk’s store happens-before every subsequent read of that field', '7.2’s happens-before census, the volatile write-read edge'],
      ['3 · a final field', 'a properly constructed object is seen with its final fields set — even through a data race on the publication', 'the JMM’s final-field guarantee — 7.2’s ground, cashed here'],
      ['4 · a lock-guarded field', 'everything the writer did before releasing the lock is visible after the next acquire', 'the unlock-lock edge — the two-desk ledger of 7.2, priced'],
    ],
  },
  {
    kind: 'algorithm',
    title: 'The four doors in code — one roster, four safe ways out',
    lines: [
      { code: 'class Club {', note: 'one class may legitimately use all four doors' },
      { code: '  static final Roster YEAR = new Roster(List.of(', note: 'DOOR 1 — the static initializer: safe by the JVM itself' },
      { code: '      new Trail("Kalsubai", 1646),', note: 'the tallest trail' },
      { code: '      new Trail("Harishchandragad", 1422),', note: 'the expedition walk' },
      { code: '      new Trail("Rajgad", 1318)));', note: 'the fortress trek — sealed at class load' },
      { code: '  private static volatile Roster current;', note: 'DOOR 2 — a volatile field: the write happens-before every read' },
      { code: '  private final Roster builtAtConstruction;', note: 'DOOR 3 — a final field: the JMM guarantee of 7.2' },
      { code: '  private Roster guarded;', note: 'DOOR 4 — a lock-guarded field: touched only inside synchronized' },
      { code: '}', note: 'the same record flows through all four doors — what changes is the guarantee that carries it' },
    ],
    note: 'The club picks the door by how the reference lives: born once at class load, replaced wholesale snapshot by snapshot, bound at construction, or genuinely mutable behind a lock. A fifth line — a plain public field with no volatile and no lock — would be the improper publication of 7.2, not a door at all.',
  },
  {
    kind: 'para',
    text: 'Choosing the door is easier than it looks, because each door fits one shape of sharing. The roster fixed once for the club year is born in the static initializer — door 1 — and never thinks about memory again. A reference that desks replace wholesale — the current sealed snapshot, swapped for a newer one — is door 2: the volatile write-read edge guarantees that whichever snapshot a desk reads, it reads whole, while the immutable object behind the reference needs no internal synchronisation of its own. An object handed over through a lock-guarded field is door 4, and the concurrent collections the next lesson censuses are door 4 bought off the shelf — their internal synchronisation is the lock, and putting an element in is publishing through it. Door 3 is the quiet one: bind the roster as a final field of a properly constructed carrier, and the JMM guarantee follows the field even if the carrier is published through a race.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The final-field guarantee, cashed',
    text: 'A properly constructed object with final fields is seen with those fields set — even when the reference to it is published through a data race. That is the JMM’s gift to the sealed class, and it is why the recipe’s rule 2 matters beyond style: a record or a final-field class may cross threads through a careless field and its final components still arrive. The guarantee covers the fields of the object itself, not any mutable objects those fields may name: a final field pointing at a mutable List protects the reference, never the list.',
  },
  {
    kind: 'para',
    text: 'One habit, however, leaks a half-built object from a place no door can repair: the constructor itself. Publishing this — or an inner instance that quietly carries this — from inside the constructor hands other threads a reference before construction has finished, and the object is by definition half-built: fields still hold their defaults, and the invariants the constructor is supposed to establish do not exist yet. The club’s picture is exact: the registration desk stamping a ledger before the ink dries. The classic bug is listener registration in the constructor, and it deserves to be seen once, whole, before it is cured.',
  },
  {
    kind: 'algorithm',
    title: 'The classic bug — the listener registered in the constructor',
    lines: [
      { code: 'public class SignUpDesk {', note: 'the draft — do not do this' },
      { code: '  private final String deskName;' },
      { code: '  public SignUpDesk(EventSource source) {' },
      { code: '    source.registerListener(e -> stamp(e));', note: 'the lambda captures this — published before construction ends' },
      { code: '    this.deskName = "desk A";', note: 'the ink dries AFTER the stamp — a callback can read the default' },
      { code: '  }' },
      { code: '  void stamp(Event e) { System.out.println(deskName + " stamps"); }' },
      { code: '}', note: 'the event source may fire the moment registration returns, on another thread entirely' },
    ],
    note: 'The callback can run between the two constructor statements and read deskName as null — the default, before the ink of the assignment dries. Making the registration the LAST line of the constructor does not fix it: this escapes the moment the listener is registered, not the moment the constructor returns. Like 7.1’s lost update, the failure is silent, and it may not strike on every run.',
  },
  {
    kind: 'para',
    text: 'Walk the failure once, slowly, because the walk is the diagnosis. The constructor registers the listener; the listener object captures a hidden reference to the enclosing desk; the source fires an event on another thread; the callback runs stamp while the constructor is still between its own statements, and reads the field’s default instead of its assigned value. Nothing throws at the moment of the bug — the desk simply stamps paperwork that is not finished, and the club discovers it later in a ledger that does not add up. The cure is the recipe’s rule 3, turned inside out: never publish from the constructor at all — construct completely first, then publish.',
  },
  {
    kind: 'algorithm',
    title: 'The fix — the private constructor plus the factory',
    lines: [
      { code: 'public final class SignUpDesk {', note: 'rule 3 — the class final, the constructor private' },
      { code: '  private final String deskName;' },
      { code: '  private SignUpDesk(String deskName) {' },
      { code: '    this.deskName = deskName;', note: 'the ink dries COMPLETELY before anything is published' },
      { code: '  }' },
      { code: '  public static SignUpDesk open(EventSource source) {' },
      { code: '    SignUpDesk desk = new SignUpDesk("desk A");', note: 'construction finishes inside the factory' },
      { code: '    source.registerListener(e -> desk.stamp(e));', note: 'published only AFTER — a fully built object' },
      { code: '    return desk;' },
      { code: '  }' },
      { code: '}', note: 'build first, register second — the desk exists completely before anyone can call it' },
    ],
    note: 'The factory door is the standard cure for every constructor-publication temptation: listeners, threads started from constructors, overridable instance methods called from constructors. Starting a thread from a constructor is the same bug wearing a different coat — the new thread may see the owning object half-built — and the same factory cures it.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'THE THIS-ESCAPE',
    text: 'Publishing this — or any inner instance that carries a hidden reference to this — from inside the constructor leaks a HALF-BUILT object: the registration desk stamps the ledger before the ink dries. Listener registration in the constructor is the classic bug; starting a thread from a constructor is the same disease. The cure is the private constructor plus the public factory: construct completely, then publish.',
  },
  {
    kind: 'para',
    text: 'The four doors and the this-escape complete the publication half of the craft. What remains is to step back and price the whole battlefield: when a piece of state must be shared, the craft has exactly three treatments, and the sealed ledger this lesson built is only one of them. The closing section runs that census, names the confining door the platform ships for it, prices that door’s misuse honestly, and walks the club’s year-end merge — 2,000 rows of paperwork crossing between the two desks without a single lock anywhere.',
  },
]

// ---------------------------------------------------------------------------
// seat 73 part part-jav73-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE THREE TREATMENTS: the mutable-state census as    */
/* three paths away from one problem node — confine, guard, remove —   */
/* and the third, immutability, is the best of them.                   */
/* ------------------------------------------------------------------ */

function jav73TreatmentsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 430" role="img" aria-label="Shared mutable state — the three treatments. The problem node: shared mutable state, two desks and one writable ledger, the race of 7.1 — both desks read 41 and both write 42, so the honest 43 never arrives. Treatment 1, confine: thread-local or one thread — the desk’s own notepad, and ThreadLocal gives every thread its own copy; the state stops being shared. Treatment 2, guard: locks — 7.1’s synchronized door, one desk at a time, the serialised total 2,000 exact, taxed on every access. Treatment 3, remove: immutability — the recipe seals the state at construction, so no write exists to race with; the best is the third. Bottom law: the best is the third — a state that cannot change has no race to run and no visibility to lose.">`)
  parts.push(`<defs><marker id="jav73cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">shared mutable state — the three treatments</text>`)
  // the problem node
  parts.push(`<rect x="24" y="150" width="224" height="140" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`)
  parts.push(`<text x="136" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">THE PROBLEM</text>`)
  parts.push(`<text x="136" y="198" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">shared MUTABLE state</text>`)
  parts.push(`<text x="136" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">two desks · one writable ledger</text>`)
  parts.push(`<text x="136" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the race of 7.1 — 41 → 42 / 42</text>`)
  parts.push(`<text x="136" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the honest 43 never arrives</text>`)
  // the three treatment cards
  const cards = [
    {
      y: 48, color: '#2563eb', title: 'TREATMENT 1 · CONFINE',
      l1: 'one thread — the desk’s own notepad; ThreadLocal:', l2: 'every thread its own copy — the sharing is removed',
    },
    {
      y: 164, color: '#d97706', title: 'TREATMENT 2 · GUARD',
      l1: 'locks — 7.1’s synchronized door, one desk at a time;', l2: 'the serialised total 2,000 exact — taxed on every access',
    },
    {
      y: 280, color: '#059669', title: 'TREATMENT 3 · REMOVE — the best',
      l1: 'immutability — the recipe seals the state at construction;', l2: 'no write exists to race with: no locks, one truth forever',
    },
  ]
  for (const c of cards) {
    parts.push(`<rect x="316" y="${c.y}" width="460" height="96" rx="8" fill="#e2e8f0" stroke="${c.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="336" y="${c.y + 28}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${c.color}">${c.title}</text>`)
    parts.push(`<text x="336" y="${c.y + 52}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${c.l1}</text>`)
    parts.push(`<text x="336" y="${c.y + 74}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${c.l2}</text>`)
  }
  // the arrows from the problem to each treatment
  parts.push(`<line x1="248" y1="176" x2="316" y2="96" stroke="#64748b" stroke-width="2" marker-end="url(#jav73cArrow)"/>`)
  parts.push(`<line x1="248" y1="212" x2="316" y2="212" stroke="#64748b" stroke-width="2" marker-end="url(#jav73cArrow)"/>`)
  parts.push(`<line x1="248" y1="248" x2="316" y2="328" stroke="#64748b" stroke-width="2" marker-end="url(#jav73cArrow)"/>`)
  parts.push(`<text x="280" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">not shared?</text>`)
  parts.push(`<text x="282" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">must share</text>`)
  parts.push(`<text x="272" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="4">can be sealed</text>`)
  // the law strip
  parts.push(`<rect x="24" y="388" width="752" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="409" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the best is the third — a state that cannot change has no race to run and no visibility to lose</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE THIS-ESCAPE TIMELINE: the constructor         */
/* publishing its listener, the event thread calling back before the   */
/* ink dries, and the read of the half-built default.                  */
/* ------------------------------------------------------------------ */

function jav73EscapeSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 360" role="img" aria-label="The this-escape timeline. The constructor thread, desk A opens: the constructor starts with deskName null at its default; registerListener is called and this escapes here; the constructor is still running; then deskName is assigned the value desk A — the ink dries, too late. The event thread, the source fires: the source holds the new listener; the event fires immediately, on the event thread; stamp runs and reads deskName as null — a half-built read, before the assignment lands. A dashed red arrow marks the leak: this is published half-built. The fix — a private constructor plus a factory: build completely, then register — the ink dries before the stamp.">`)
  parts.push(`<defs><marker id="jav73dRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the this-escape — the stamp before the ink dries</text>`)
  // lane 1 — the constructor thread
  parts.push(`<text x="400" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">THE CONSTRUCTOR THREAD — desk A opens</text>`)
  parts.push(`<rect x="24" y="66" width="752" height="104" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  const ctor = [
    { x: 36, t: 'constructor starts', b: 'deskName = null (default)' },
    { x: 214, t: 'registerListener(...)', b: 'this escapes HERE', red: true },
    { x: 392, t: 'the constructor', b: 'is still running…' },
    { x: 570, t: 'deskName = "desk A"', b: 'the ink dries — late' },
  ]
  for (const c of ctor) {
    const stroke = c.red ? '#dc2626' : 'none'
    const sw = c.red ? 1.5 : 0
    parts.push(`<rect x="${c.x}" y="84" width="172" height="64" rx="6" fill="#334155" stroke="${stroke}" stroke-width="${sw}"/>`)
    parts.push(`<text x="${c.x + 86}" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${c.t}</text>`)
    parts.push(`<text x="${c.x + 86}" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${c.b}</text>`)
  }
  // lane 2 — the event thread
  parts.push(`<text x="400" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">THE EVENT THREAD — the source fires</text>`)
  parts.push(`<rect x="24" y="200" width="752" height="104" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  const fire = [
    { x: 125, t: 'the source holds', b: 'the new listener' },
    { x: 303, t: 'the event fires now', b: 'on the event thread' },
    { x: 481, t: 'stamp(e) runs — reads', b: 'null — HALF-BUILT', red: true },
  ]
  for (const f of fire) {
    const stroke = f.red ? '#dc2626' : 'none'
    const sw = f.red ? 1.5 : 0
    parts.push(`<rect x="${f.x}" y="218" width="172" height="64" rx="6" fill="#334155" stroke="${stroke}" stroke-width="${sw}"/>`)
    parts.push(`<text x="${f.x + 86}" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${f.t}</text>`)
    parts.push(`<text x="${f.x + 86}" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${f.b}</text>`)
  }
  // the leak arrow
  parts.push(`<line x1="300" y1="150" x2="389" y2="214" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4" marker-end="url(#jav73dRed)"/>`)
  parts.push(`<text x="345" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="4">the leak — this published half-built</text>`)
  // the law strip
  parts.push(`<rect x="24" y="316" width="752" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="337" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#ffffff">the fix — private constructor + factory: build completely, THEN register — the ink dries before the stamp</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SNAPSHOT MERGE: two confined 1,000-row         */
/* notepads sealed with List.of, merged into one fresh immutable of    */
/* 2 entries and 2,000 rows — no lock anywhere.                         */
/* ------------------------------------------------------------------ */

function jav73MergeSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 330" role="img" aria-label="The snapshot merge. Desk A, its own thread: a local draft of 1,000 rows on the notepad, confined because locals are never shared, sealed with List.of into batch A — 1,000 rows, immutable. Desk B, its own thread: the same — batch B, 1,000 rows, sealed and immutable. The merge: List.of(batchA, batchB) — a fresh immutable, 2 entries, 2,000 rows total, locks used zero. Bottom law: 1,000 plus 1,000 equals 2,000 exact on every run — not enforced by a lock, guaranteed by having nothing to race with.">`)
  parts.push(`<defs><marker id="jav73eArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the snapshot merge — 2,000 rows, no lock anywhere</text>`)
  // desk A card
  parts.push(`<rect x="24" y="44" width="360" height="118" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="204" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">DESK A — its own thread</text>`)
  parts.push(`<text x="204" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">local draft: 1,000 rows on the notepad</text>`)
  parts.push(`<text x="204" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">confined — locals are never shared</text>`)
  parts.push(`<text x="204" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">sealed: List.of — batch A, 1,000 rows, immutable</text>`)
  // desk B card
  parts.push(`<rect x="416" y="44" width="360" height="118" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="596" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">DESK B — its own thread</text>`)
  parts.push(`<text x="596" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">local draft: 1,000 rows on the notepad</text>`)
  parts.push(`<text x="596" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">confined — no lock needed</text>`)
  parts.push(`<text x="596" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">sealed: List.of — batch B, 1,000 rows, immutable</text>`)
  // the merge arrows
  parts.push(`<line x1="204" y1="166" x2="348" y2="206" stroke="#64748b" stroke-width="2" marker-end="url(#jav73eArrow)"/>`)
  parts.push(`<line x1="596" y1="166" x2="452" y2="206" stroke="#64748b" stroke-width="2" marker-end="url(#jav73eArrow)"/>`)
  // the merge node
  parts.push(`<rect x="24" y="210" width="752" height="64" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE MERGE — List.of(batchA, batchB)</text>`)
  parts.push(`<text x="400" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">a fresh immutable · 2 entries · 2,000 rows total · locks used: 0</text>`)
  // the law strip
  parts.push(`<rect x="24" y="288" width="752" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="309" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#ffffff">1,000 + 1,000 = 2,000 exact on every run — not enforced by a lock, guaranteed by nothing to race with</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks73c: Block[] = [
  {
    kind: 'heading',
    text: 'The craft close: confine, guard, or remove',
  },
  {
    kind: 'para',
    text: 'Collect everything the chapter has built and one census falls out. A piece of shared mutable state — the thing 7.1 broke the counter with, the thing 7.2 explained the reordering of — has exactly three treatments available. Confine it: keep it inside one thread, so the sharing is removed at the source. Guard it: put it behind a lock, so the desks take turns. Remove it: redesign so the state cannot change after construction at all. The three are not equals, and the craft is not shy about ranking them. The best is the third, because a state that cannot change has no race to run and no visibility to lose — the lock tax of 7.1 never even gets a chance to be owed.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'CONFINE — thread-local or one thread: the desk’s own notepad. The state stops being shared, so it stops being a concurrency problem; the language confines locals for free, and ThreadLocal confines fields on demand.',
      'GUARD — locks: 7.1’s synchronized door. One desk at a time, the serialised total 2,000 exact — correct, and taxed on every access, read or write alike.',
      'REMOVE — immutability: the recipe of this lesson. State fixed at construction, no write door anywhere, thread-safe by construction — the best treatment, whenever the design allows it.',
    ],
  },
  {
    kind: 'figure',
    caption: 'The three treatments of shared mutable state. The problem node is the race of 7.1 — two desks, one writable ledger, the lost update where both read 41 and both write 42. Treatment 1 confines the state to one thread — the desk’s own notepad, or a ThreadLocal copy per thread. Treatment 2 guards it with locks — one desk at a time, the tax on every access, the serialised 2,000 exact. Treatment 3 removes the mutability — the recipe seals the state at construction, and no write is left to race with. The best is the third.',
    svg: jav73TreatmentsSvg(),
  },
  {
    kind: 'para',
    text: 'The confining treatment has a platform door worth naming, because the exam registers ask for it by name. ThreadLocal gives every thread its OWN copy of a variable: each desk that reads the thread-local gets the value its own thread last wrote there, never another desk’s. The club could give each desk its own scratch notepad this way — one shared declaration, one private copy per thread, no sharing at all, and therefore no locking at all. The door is honest about what it is: a confining door, not a synchronising one. It removes the sharing; it does not discipline the sharing.',
  },
  {
    kind: 'algorithm',
    title: 'ThreadLocal — every thread its own copy',
    lines: [
      { code: 'class Notepads {', note: 'one declaration — one copy per thread' },
      { code: '  private static final ThreadLocal<List<String>> rows =', note: 'a ThreadLocal of a List of String' },
      { code: '      ThreadLocal.withInitial(() -> new ArrayList<>());', note: 'each desk’s first read builds its own notepad' },
      { code: '  static void note(String row) { rows.get().add(row); }', note: 'my notepad, only mine — no lock, no race' },
      { code: '}', note: 'withInitial builds the per-thread value on first use' },
    ],
    note: 'No desk ever touches another desk’s rows, because no desk ever can: the get in one thread returns that thread’s copy and nothing else. What ThreadLocal does NOT do is make shared state safe — it makes it unshared, which is a different and stronger thing, and only when unshared is what the design actually wanted.',
  },
  {
    kind: 'para',
    text: 'The misuse is common enough to price, because the door tempts the weary. If two desks fight over a shared total, making the total thread-local stops the fighting — by stopping the total. Two per-desk copies are not one shared number; the club’s honest 2,000 arrives only if some other mechanism merges the notepads, and a genuinely shared thing is useless split into per-thread shadows. An application-wide cache turned thread-local is no longer a cache, because no other desk can read it; the club’s own roster would be pointless as two private copies. The craft’s verdict: ThreadLocal is for state that is legitimately per-thread — a scratch buffer, a formatting notepad — never a hiding place for state that is really shared but awkward to guard.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ThreadLocal honesty',
    text: 'ThreadLocal gives every thread its own copy — the confining door, named. Priced honestly: a shared total turned thread-local is no longer a total; an application-wide cache turned thread-local is no longer a cache. Carrying genuinely shared mutable state inside a ThreadLocal does not make the sharing safe — it hides the coupling, and the hidden bug resurfaces at the merge. Confine what is legitimately per-thread; never confine what is shared by design.',
  },
  {
    kind: 'para',
    text: 'Set the three treatments side by side and the pricing is quick. Confinement costs a promise — the reference must never escape, and locals earn that promise from the language while fields earn it only from discipline. Guarding costs the tax — every access pays, read or write, and the deadlock warning of the next lesson waits for the careless lock order. Removal costs a little copying at construction and a habit of building new values instead of editing old ones — and pays back total freedom: no locks, no queues, no races, publication through any safe door. When the state can be designed immutable, the third treatment wins, and the club’s year-end paperwork shows exactly how far that win stretches.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Choose the treatment — three club states, three justified choices',
    steps: [
      'Take the three states one at a time and ask the census question first: must this state be shared, and must it change? The answers choose the treatment; the treatment never chooses itself.',
      'So, the running sign-up total — the number both desks must see and both desks must grow as sign-ups land. It must be shared and it must change, so removal is impossible: a total that cannot change is not a total. The honest treatment is GUARD — the synchronized door or the CAS door of 7.1, both of which pinned the honest 2,000.',
      'Now, the three-trail roster for the club year — Kalsubai, Harishchandragad, Rajgad, fixed the day the year opened. It must be shared, but it need never change, so REMOVE it: the recipe seals it at construction, List.of carries it, and every desk reads the same truth forever with no lock anywhere.',
      'Check the per-desk draft rows — the 1,000 sign-up lines each desk collects before publishing. They need not be shared at all until the moment of publication, so CONFINE them: local variables on the desk’s own notepad, safe by the local-variable verdict, sealed only when the desk chooses to publish.',
      'Hence the census earns its keep: guard what must change and be shared, remove what can be frozen, confine what need never leave one thread — and the choice is made by the state’s needs, never by the programmer’s habits.',
    ],
    answer: 'The running total: guard — it must change and it must be shared. The year roster: remove — shared but never changing, so the recipe seals it. The draft rows: confine — not shared until publication, and locals are never shared at all.',
  },
  {
    kind: 'para',
    text: 'The year-end walk that closes the lesson uses all three treatments in one page of code, and it is the chapter’s quiet masterpiece. Each desk builds its own 1,000-row batch on its own notepad — confinement. Each desk then seals the batch with List.of — removal — and publishes it exactly once, through any safe door. The club then merges the two sealed batches with List.of again, and the merge is itself a fresh immutable. No desk ever locks anything, and more strikingly, no desk ever could need to.',
  },
  {
    kind: 'algorithm',
    title: 'The snapshot walk — 2,000 rows, no lock anywhere',
    lines: [
      { code: '// one desk thread — the notepad is local, confined by the language', note: 'confinement: locals are never shared' },
      { code: 'List<String> draftA = new ArrayList<>();' },
      { code: 'for (int i = 1; i <= 1000; i++) {' },
      { code: '  draftA.add("sign-up " + i + " — desk A");', note: '1,000 rows written with no lock at all' },
      { code: '}' },
      { code: 'List<String> batchA = List.of(draftA.toArray(new String[0]));', note: 'removal: sealed — no mutation doors from here on' },
      { code: '// the other desk thread does the same — batchB, 1,000 rows, sealed' },
      { code: 'List<List<String>> club = List.of(batchA, batchB);', note: 'the merge — a fresh immutable: 2 entries, 2,000 rows total' },
    ],
    note: 'The only shared things are the two published references and the merged list, and all three are immutable objects. Publication goes through any safe door — a volatile field, a concurrent collection, or the executor handoff the next lesson builds. The 2,000-row census arrives exact on every run, with zero locks, because no interleaving exists that could make it anything else.',
  },
  {
    kind: 'table',
    caption: 'The snapshot census — the year-end merge, priced against 7.1’s shared counter.',
    head: ['The walk', 'What it holds', 'The treatment', 'Locks used'],
    rows: [
      ['desk A’s batch', '1,000 rows, sealed with List.of', 'confine the local draft, then remove — sealed at publication', 'none — locals are never shared'],
      ['desk B’s batch', '1,000 rows, sealed with List.of', 'confine, then remove', 'none'],
      ['the merge', 'List.of(batchA, batchB) — 2 entries, 2,000 rows total', 'remove — a fresh immutable', 'none — nothing can change'],
      ['7.1’s shared counter', 'one mutable count, both desks writing', 'none in the draft — the bug', '2,000 exact only WITH the lock; fewer without, varying run to run'],
    ],
  },
  {
    kind: 'para',
    text: 'Ask why no lock is needed and the answer is the whole lesson in one breath. A race requires two conflicting accesses — at least one a write — unordered by happens-before; the snapshot walk arranges that after publication there is nothing but reads of objects with no write door. The merge builds a NEW immutable instead of editing an old mutable one — the functional shape the record world made natural in chapter 3, where every operation returned a fresh value rather than editing an old one. The total $1{,}000 + 1{,}000 = 2{,}000$ is exact not because a lock enforced it but because no interleaving exists that could make it anything else: the desks cannot fight over a state that neither can change.',
  },
  {
    kind: 'equation',
    latex: '1000 + 1000 = 2000',
    note: 'The snapshot merge’s census: two sealed 1,000-row batches, one fresh immutable merge, 2,000 rows total — exact on every run, with zero locks, because the only shared objects have no mutation doors at all.',
  },
  {
    kind: 'para',
    text: 'The next lesson turns this design freedom into an architecture. The executors own the craft of tasks, not threads: the club submits its registration work to a pool of 2, and the values come back as Futures — the Kalsubai DayTrip cost 6,000 and the Harishchandragad Expedition cost 7,000 arriving as two receipts that merge to 13,000. Every handoff in that machinery is a safe publication — the executor’s internal synchronisation is the lock-guarded door bought off the shelf — and every value worth carrying across it is a record or a sealed list, because this lesson’s recipe is what makes the handoff safe to stop thinking about. Beyond the chapter, the effective-craft book ahead returns to the recipe with the creation idioms and the immutability playbook; the foundations are all here.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens',
    text: 'The exam registers price this lesson as recognition questions. The immutable recipe: which rule is broken in a given class — no setters, all fields final, the class final or private constructors plus factories, defensive copies for any mutable interior. The four doors: which publication idiom is safe, and what exactly a plain non-volatile, non-final field fails to guarantee. The this-escape: find-the-bug in a constructor that registers a listener or starts a thread — the fix is always the private constructor plus the factory. The three treatments: confine, guard, remove — and the best is the third.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Safe publication',
        def: 'Publishing an object so the reading thread is guaranteed the state as constructed — through the static initializer, a volatile field, a final field of a properly constructed object, or a lock-guarded field.',
      },
      {
        term: 'This-escape',
        def: 'Publishing this — or an inner instance carrying a hidden reference to this — from inside the constructor, leaking a half-built object. The classic bug is listener registration in a constructor; the cure is the private constructor plus the factory.',
      },
      {
        term: 'Thread confinement',
        def: 'Keeping a piece of state reachable from exactly one thread, so no synchronisation is needed at all. Locals and parameters are confined by the language; objects are confined by discipline.',
      },
      {
        term: 'ThreadLocal',
        def: 'The platform’s confining door: every thread its own copy of the variable. For state that is legitimately per-thread — never a hiding place for state that is shared by design.',
      },
      {
        term: 'Snapshot publication',
        def: 'Publishing state as immutable batches: build locally, seal with List.of, publish once. The merge of two sealed batches is a fresh immutable — 2,000 rows across two 1,000-row batches, no lock anywhere.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Why is a properly constructed immutable object thread-safe without a single lock anywhere in the program?',
        options: [
          'Because its state cannot change after construction, there is no conflicting write for any reader to interleave with — the race has nothing to race with, and every desk reads the same truth forever.',
          'Because the compiler silently wraps every accessor of an immutable class in a synchronized block — the lock is still there, only hidden from the source.',
          'Because immutable objects are allocated in a special read-only heap region that the JVM keeps consistent across all threads.',
          'Because every field read on an immutable object is compiled as a volatile read, which supplies visibility without the cost of locking.',
          'Because the JVM forbids two threads from holding references to the same immutable object at once, so no two accesses ever overlap.',
        ],
        answer: 0,
        explain: 'Option 0 is the immutable verdict: no write after construction means no conflicting access, so the data-race definition of 7.2 — two conflicting accesses, at least one a write — can never be assembled, and the invariants set by the constructor hold forever. Option 1 invents hidden locks: the compiler adds nothing to an immutable class, and the whole point is that immutability removes the NEED for locks rather than hiding them. Option 2 invents a special heap region: immutable objects live on the ordinary heap beside every other object, and their safety comes from having no mutation doors, not from a privileged address. Option 3 misprices 7.2’s final-field guarantee: the JMM promise is that a properly constructed object is SEEN with its final fields set, even through a data race on the publication — a publication-time guarantee, not a volatile barrier attached to every later read. Option 4 invents an access rule that would defeat the purpose: immutable objects are exactly the ones any number of threads may reference and read concurrently, freely and forever.',
      },
      {
        q: 'The club seals its trip ledger. Which option lists the four rules of the immutability recipe exactly — the recipe the effective-craft ground states and this lesson cashes for the concurrency craft?',
        options: [
          'Make every field private, make every method synchronized, expose no constructors at all, and document the class as thread-safe.',
          'No setters; all fields final; the class final, or the constructors private with public factories; defensive copies for any mutable interior.',
          'All fields static; the class abstract so it can be instantiated only once; one builder object for all mutations; no constructors at all.',
          'Annotate the class as immutable, annotate every field as final, annotate the package as thread-safe, and run the static analyzer until it is quiet.',
          'Mark every field volatile; confine the object to one thread with ThreadLocal; publish only through a static initializer; never call wait or notify.',
        ],
        answer: 1,
        explain: 'Option 1 is the recipe census, rule by rule: rule 1 removes the mutator, rule 2 binds every field once and carries the final-field guarantee, rule 3 closes the subclass door either by the final class or by private constructors plus factories, and rule 4 copies mutable components at the boundary so no alias survives. Option 0 smuggles the lock tax of 7.1 into the recipe — synchronized is a treatment for mutable state, not a rule of the seal — and a class with no constructors at all cannot be constructed. Option 2 misprices static (one copy per CLASS has nothing to do with immutability) and abstract (an abstract class exists to be subclassed, the exact door rule 3 exists to close). Option 3 trusts annotations that do not enforce anything in the language — documentation is worth having, but the compiler enforces the four rules only because each is written in real declarations. Option 4 confuses the recipe — how to BUILD the immutable — with the publication doors and the confinement treatment: volatile fields and static initializers publish objects safely, and ThreadLocal confines state, but none of them seals a class.',
      },
      {
        q: 'Find the bug. The desk’s draft constructor calls source.registerListener, passing a listener whose callback reads the desk’s own fields; one field assignment sits on the line AFTER the registration. The source fires an event on another thread almost immediately. What is the classic bug, and what is the fix?',
        options: [
          'There is no bug — nothing can see the desk until the constructor returns, so the callback cannot possibly run before construction ends.',
          'A compile-time error — the language forbids creating a listener or calling any method from inside a constructor.',
          'A deadlock — the registration acquires the source’s lock while the constructor holds the desk’s lock, and each waits for the other forever.',
          'Only a memory leak — the source retains the listener forever, and nothing beyond that retention can go wrong.',
          'The listener carries a hidden reference to the enclosing half-built desk, so the event thread can call back before the constructor finishes — reading a default instead of the assigned value; the fix is a private constructor plus a factory that registers only after construction returns.',
        ],
        answer: 4,
        explain: 'Option 4 names the this-escape: publishing this — or an inner instance that hides an enclosing reference — from inside the constructor leaks a half-built object, the desk stamping the ledger before the ink dries; the cure is the recipe’s rule 3 turned inside out, the private constructor plus the factory that registers only after construction is complete. Option 0 gets visibility backwards: registering the listener PUBLISHES it, and with it the enclosing this, to whatever thread fires the events — publication happens at the registration, not at the constructor’s return, and even making the registration the last line would not fix it. Option 1 invents a rule — constructors may freely create objects and call methods; the bug is a design bug, not a compile error. Option 2 names the wrong disease entirely — nothing here waits in a cycle; the failure is the silent half-built read, 7.2’s improper publication revisited from inside the constructor, and like the lost update it may not strike on every run. Option 3 underprices a real but minor cost: retention is true, yet the classic bug is the callback racing the constructor’s remaining lines.',
      },
      {
        q: 'Which one of the following, on its own, does NOT safely publish a freshly constructed object to another thread?',
        options: [
          'Storing the reference in a static initializer — the JVM’s class-initialization machinery carries the safety.',
          'Storing the reference in a volatile field, whose write happens-before every subsequent read of that field.',
          'Storing the reference in a plain, non-volatile, non-final instance field that one thread writes and the other reads whenever it likes.',
          'Storing the reference in a final field of a properly constructed object — the JMM guarantee that 7.2 established.',
          'Storing the reference in a field that every access guards with the same lock — the unlock happens-before the next lock.',
        ],
        answer: 2,
        explain: 'Option 2 is the improper publication of 7.2: a plain field carries no ordering edge at all, so the reading desk may see the reference while the state behind it is still half-built — the default of a field observed before the constructor’s write ever lands. Options 0, 1, 3 and 4 are the four doors, each with its own authority: the static initializer rides the JVM’s class-initialization synchronisation; the volatile write happens-before every subsequent read of the field; the final-field guarantee holds even through a data race on the publication itself; and the lock-guarded field carries everything the writer did before the release, across the unlock-lock edge. Four doors, four guarantees — and the plain field is the gap between them.',
      },
      {
        q: 'The craft census names three treatments for shared mutable state. Which statement prices the treatments honestly?',
        options: [
          'The three treatments are locking, volatile and the atomic classes — and volatile is the best, because it never blocks.',
          'The three treatments are confine, guard and remove — and removal is best, but only for objects whose fields are all primitives.',
          'The three treatments are confine it (thread-local or one thread), guard it (locks), or remove it (immutability) — and the best is the third, because a state that cannot change has no race to run and no visibility to lose.',
          'ThreadLocal is the universal treatment — every shared mutable field should become a thread-local copy, which makes sharing safe automatically.',
          'Guarding is the only honest treatment; confinement merely hides the sharing inside one thread, and immutability merely postpones it to the next replacement object.',
        ],
        answer: 2,
        explain: 'Option 2 is the mutable-state census: confine, guard, or remove — and removal is the best, because an immutable object has no write door for a race to interleave with and no newer truth for a stale read to miss. Option 0 swaps in 7.1’s mechanisms — locks, volatile and the atomic CAS classes are the doors you reach for WHEN you guard, and the volatile verdict already priced their limit: visibility yes, atomicity never, so a volatile counter++ still breaks. Option 1 gets the census right and then invents a primitive-only restriction — the sealed trip ledger is a List of String carried by List.of, and records carry components of any reference type; what rule 4 demands is defensive copies for mutable interiors, whatever the fields’ types. Option 3 prices the ThreadLocal misuse: a thread-local copy is not shared state at all but a different value per thread, so a shared total or an application-wide cache turned thread-local stops being a total or a cache — the sharing is not made safe, it is made invisible. Option 4 dismisses the two treatments the craft ranks above guarding: confinement is real safety — locals and parameters are never shared, and the language itself confines them — and removal is not postponement but elimination, since the sealed object never needs a successor for the state it already froze.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'The club’s first draft of the trip ledger is a mutable class: a plain field holding a List of String, an addTrail method, a getter returning the field itself, and a class open to subclassing. Apply the four rules of the immutability recipe rule by rule, and say what each rule removes.',
            solution: [
              'Take the draft’s doors in order, as the audit checklist demands: the addTrail method is a mutator — a setter in all but name; the getter returns the interior List itself, so every caller holds a second reference; the plain field can be reassigned; and the open class invites a subclass to add doors back.',
              'So, rule 1 — no setters: delete addTrail. What it removes is the explicit mutation door, so after construction no method call on the ledger can change what it holds — and 7.1’s lost-update walk loses its first step.',
              'Now, rule 2 — all fields final: mark the List field final. What it removes is reassignment — the field is bound once, in the one room of the constructor — and the final declaration also carries 7.2’s guarantee: a properly constructed object is seen with its final fields set, even through a data race.',
              'Check rule 3 — the class final, or the constructors private with public factories: what it removes is the subclass door, so no future extension can reintroduce a mutator the class refused to write; and rule 4 — defensive copies: what it removes is the aliasing door, the caller’s second reference into the interior.',
              'Hence the sealed ledger passes the audit — no setters, all fields final, a final class, a defensive copy at the boundary — and with the four doors closed, the ledger is thread-safe by construction: no locks needed, no races possible.',
            ],
            answer: 'Rule 1 removes the mutator (the front door); rule 2 removes reassignment and carries the final-field guarantee; rule 3 removes the subclass door; rule 4 removes the aliasing door. All four closed — the ledger is thread-safe by construction.',
          },
          {
            q: 'The club seals the year roster as a TripLedger built from List.of("Kalsubai 1,646 m", "Harishchandragad 1,422 m", "Rajgad 1,318 m"). (a) What happens if a desk later calls the add method on the list the ledger’s accessor returns? (b) What do the three trail heights total? (c) Why does no desk need a lock to read the roster?',
            solution: [
              'Take the accessor first: it returns the interior list, and the interior was built with List.of — Java 9 — which returns a list with no mutation doors.',
              'So, (a) the add call throws UnsupportedOperationException at run time: the List.of list refuses the mutation rather than applying it — and a null element would have been refused outright at construction with NullPointerException.',
              'Now, (b) the height census: 1,646 + 1,422 + 1,318 = 4,386 m of summit across the three trails — one arithmetic, one answer.',
              'Check (c) against the verdict: the roster’s state cannot change after construction, so there is no conflicting write for any reader to interleave with — the data race of 7.2 cannot be assembled, and the lost update of 7.1 has no write step to lose.',
              'Hence both desks may read the roster at the same moment, all year, with no lock, no queue and no race — every desk reads the same 4,386 m of truth forever.',
            ],
            answer: '(a) UnsupportedOperationException — the List.of list refuses every mutation attempt. (b) 4,386 m. (c) The roster is immutable, so no conflicting write exists: thread-safe by construction, no lock needed.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The local-variable verdict, priced. For each item, say whether it is safe by confinement alone, and why: (a) a local int count inside a method run by one desk; (b) a local ArrayList of String built inside the desk’s run method and never stored anywhere shared; (c) the same local ArrayList stored into a shared static field while the desk is still filling it; (d) a parameter String name.',
            solution: [
              'Take the verdict first: locals and parameters are never shared — each thread runs its methods on its own stack, and no other thread can even name a local variable. The desk’s own notepad is safe by confinement.',
              'So, (a) the local int is safe absolutely: a primitive local lives on the one thread’s stack, and the language offers no way for another thread to reach it at all.',
              'Now, (b) the local ArrayList is safe while it stays local — the VARIABLE is confined by the language, and the OBJECT is confined by discipline; this draft never escapes the method, so no second reference exists and no race can start.',
              'Check (c): the moment the list is stored into a shared static field, confinement is broken — the object is reachable from both desks while still being filled, a shared mutable state with a race window between any two adds, exactly 7.1’s territory.',
              'Hence (d) the parameter: the variable is a confined copy of the reference, and the String it names is itself immutable — no mutation door — so both the variable and the object are safe. The verdict holds with its honesty clause: confining the variable is free, confining the object is discipline.',
            ],
            answer: '(a) Safe absolutely — a primitive local cannot be reached from another thread. (b) Safe — the variable is language-confined, the object discipline-confined while it never escapes. (c) Not safe — publication through the shared field breaks confinement and opens the race window. (d) Safe — a confined reference to an immutable object.',
          },
          {
            q: 'Choose the door. For each situation, name which of the four safe-publication doors the club should use, and what that door guarantees: (a) the three-trail roster, fixed once at class load and read by every desk all year; (b) the current sealed batch — a reference the desks replace wholesale with a newer immutable snapshot; (c) a genuinely mutable running total that must also be read; (d) handing the roster to another desk through a concurrent collection’s queue.',
            solution: [
              'Take the four doors down from the census: the static initializer, a volatile field, a final field of a properly constructed object, and a lock-guarded field — each carrying its own happens-before authority.',
              'So, (a) the year roster is door 1, the static initializer: it is set once at class initialisation, and the JVM’s class-initialization machinery guarantees every thread sees it fully built — the easiest door for anything statically constructible.',
              'Now, (b) the replaceable snapshot is door 2, the volatile field: the write of the new reference happens-before every subsequent read of that field, so whichever snapshot a desk reads, it reads whole — while the immutable object behind the reference needs no internal synchronisation of its own.',
              'Check (c) the mutable running total: door 4, the lock-guarded field — every access inside the same lock, so the unlock happens-before the next lock and carries every prior write; the concurrent collections 7.4 will census are this door bought off the shelf, their internal synchronisation doing the guarding.',
              'Hence (d) the queue handoff is door 4 as well: placing an element in a concurrent collection safely publishes it to every thread that retrieves it — the collection’s own lock is the authority, which is exactly why the executor machinery of the next lesson is safe to use without thinking.',
            ],
            answer: '(a) Door 1 — the static initializer; the JVM’s class-init machinery carries the safety. (b) Door 2 — a volatile field; the write happens-before every subsequent read. (c) Door 4 — the lock-guarded field; the unlock-lock edge carries every prior write. (d) Door 4 again — the collection’s internal synchronisation is the lock.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Find the bug and fix it. The desk’s draft ends its constructor with source.registerListener, passing a listener whose callback reads the desk’s own fields, and the desk’s fee field is assigned on the line AFTER the registration. The source fires an event from another thread almost immediately. (a) What can the callback read, and why? (b) Name the bug. (c) Rewrite the fix using the recipe’s rule 3.',
            solution: [
              'Take the order of events literally: the constructor registers the listener — publishing it — and only THEN assigns the fee field; the source is free to fire the moment the registration returns, on another thread entirely.',
              'So, the callback can run while the constructor is still between its own two lines, and it reads the fee field’s DEFAULT — the value before the assignment — the desk stamped the ledger before the ink dried.',
              'Now, name the bug: the this-escape — the listener captures a hidden reference to the enclosing instance, so registering it from inside the constructor leaks a half-built object; even making the registration the LAST line would not fix it, because this escapes at the registration, not at the constructor’s return.',
              'Check the fix by rule 3: make the constructor private, let a public static factory construct the desk completely, and register the listener only after construction has returned — the ink dries first, the stamp lands second.',
              'Hence the timeline runs clean: constructor completes → the factory publishes a fully built desk → the event thread’s callback reads assigned values — the half-built read is impossible, because no reference to the desk existed before it was finished.',
            ],
            answer: '(a) The default — the fee field’s pre-assignment value — because the callback can run between the constructor’s lines. (b) The this-escape: the listener’s hidden enclosing reference leaks a half-built object. (c) Private constructor plus factory: construct completely, then register.',
            figures: [
              {
                caption: 'The this-escape timeline: the constructor thread registers the listener — this escapes there — and the event thread fires immediately, running the callback while the constructor is still running; the stamp reads the default before the ink of the assignment dries. The fix runs along the bottom: build completely, then register.',
                svg: jav73EscapeSvg(),
              },
            ],
          },
          {
            q: 'The snapshot walk, priced against 7.1. Each of the two desks builds its own 1,000-row sign-up batch as a local list, seals it with List.of, and publishes it once; the club then merges with List.of(batchA, batchB). (a) Why does the merge need no lock anywhere? (b) What does the merged census read? (c) Contrast it with 7.1’s shared counter — why did that break while this cannot?',
            solution: [
              'Take the sharing census first: the only shared things in the walk are the two published references and the merged list, and every one of them is an immutable object — the drafts that were mutable never left the desks’ own notepads.',
              'So, (a) no lock is needed because there is no shared mutable state left: a race needs two conflicting accesses with at least one a write, and after publication every access is a read of an object with no write door.',
              'Now, (b) the merged census: batch A holds 1,000 rows, batch B holds 1,000 rows, and the merge — List.of(batchA, batchB) — is a fresh immutable of 2 entries covering 2,000 rows total, the same 2,000 for every desk that ever reads it.',
              'Check (c) against 7.1: the shared counter++ was three operations — read, add, write — on one mutable field both desks raced to update, so the honest 2,000 could shrink to fewer, varying run to run; the snapshot walk has no such field, because each desk’s 1,000 rows were born confined on its own notepad and sealed before publication.',
              'Hence the lock-free total: 1,000 + 1,000 = 2,000 exact on every run — not because a lock enforced it, but because no interleaving exists that could make it anything else: confine the drafting, remove the mutability, and the race has nowhere to live.',
            ],
            answer: '(a) No shared mutable state survives publication — only reads of immutables remain, so no conflict, no race. (b) 2 entries, 2,000 rows total, identical for every reader. (c) The counter was one mutable field raced by both desks — the walk publishes only sealed batches, so there is no write left to lose an update with.',
            figures: [
              {
                caption: 'The snapshot merge: each desk confines its 1,000-row local draft, seals it with List.of into an immutable batch, and the merge List.of(batchA, batchB) builds a fresh immutable of 2 entries and 2,000 rows — locks used: 0.',
                svg: jav73MergeSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 74 part part-jav74-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE POOL: one submission queue, the two workers of  */
/* newFixedThreadPool(2), and the order-of-completion honesty — the    */
/* 2,000 tasks (1,000 from each desk) drain two at a time.              */
/* ------------------------------------------------------------------ */

function jav74PoolSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 452" role="img" aria-label="The pool. One submission queue holds the 2,000 tasks — 1,000 submitted by each desk. Two workers, the pool built with newFixedThreadPool of 2, take a task from the queue, run it to completion, and return for the next. The completed column records finishes in order of completion, not submission: a fast task submitted late finishes first, a slow task submitted early finishes later, and the pool promises no arrival order. The strip: two desks, two workers; the Executor owns the thread lifecycle; the 2,000 tasks drain in order of completion, not submission.">`)
  parts.push(`<defs><marker id="jav74pArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the pool of 2 — one submission queue, two workers, one honest drain</text>`)
  // the submission queue panel
  parts.push(`<rect x="36" y="52" width="192" height="304" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="132" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">THE SUBMISSION QUEUE</text>`)
  parts.push(`<text x="132" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">first in, first out</text>`)
  const queued = ['task 1 · desk A', 'task 2 · desk B', 'task 3 · desk A']
  for (let i = 0; i < queued.length; i++) {
    const y = 106 + i * 32
    parts.push(`<rect x="52" y="${y}" width="160" height="24" rx="5" fill="#334155"/>`)
    parts.push(`<text x="132" y="${y + 17}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${queued[i]}</text>`)
  }
  parts.push(`<text x="132" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">… down to task 2,000 …</text>`)
  parts.push(`<line x1="56" y1="234" x2="208" y2="234" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="132" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">1,000 tasks per desk</text>`)
  parts.push(`<text x="132" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">2,000 tasks total</text>`)
  parts.push(`<text x="132" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">submitted while open</text>`)
  // the two workers
  const worker = (x: number, y: number, name: string) => {
    parts.push(`<rect x="${x}" y="${y}" width="196" height="104" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
    parts.push(`<text x="${x + 98}" y="${y + 22}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">${name}</text>`)
    parts.push(`<text x="${x + 98}" y="${y + 42}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a pool thread — one desk</text>`)
    parts.push(`<text x="${x + 98}" y="${y + 64}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">take the next task,</text>`)
    parts.push(`<text x="${x + 98}" y="${y + 82}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">run it to completion,</text>`)
    parts.push(`<text x="${x + 98}" y="${y + 98}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">return for the next</text>`)
  }
  worker(300, 76, 'WORKER 1')
  worker(300, 240, 'WORKER 2')
  parts.push(`<text x="398" y="208" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">newFixedThreadPool(2)</text>`)
  parts.push(`<text x="398" y="226" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">two desks, two workers</text>`)
  // the completed column
  parts.push(`<rect x="572" y="52" width="192" height="304" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="668" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">COMPLETED</text>`)
  parts.push(`<text x="668" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">in order of completion</text>`)
  parts.push(`<text x="668" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">a fast task, in late —</text>`)
  parts.push(`<text x="668" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">finishes FIRST</text>`)
  parts.push(`<text x="668" y="164" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">a slow task, in early —</text>`)
  parts.push(`<text x="668" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">finishes LATER</text>`)
  parts.push(`<text x="668" y="212" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">… the drain continues …</text>`)
  parts.push(`<line x1="588" y1="230" x2="748" y2="230" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="668" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the order is completion,</text>`)
  parts.push(`<text x="668" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">never submission — no</text>`)
  parts.push(`<text x="668" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">arrival order is promised</text>`)
  parts.push(`<text x="668" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">2,000 tasks, then terminated</text>`)
  // the flow arrows
  parts.push(`<line x1="232" y1="160" x2="296" y2="128" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74pArrow)"/>`)
  parts.push(`<line x1="232" y1="240" x2="296" y2="292" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74pArrow)"/>`)
  parts.push(`<line x1="496" y1="128" x2="568" y2="160" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74pArrow)"/>`)
  parts.push(`<line x1="496" y1="292" x2="568" y2="260" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74pArrow)"/>`)
  // the law strip
  parts.push(`<rect x="36" y="376" width="728" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="398" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">newFixedThreadPool(2) — two desks, two workers; the Executor owns the thread lifecycle</text>`)
  parts.push(`<text x="400" y="420" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the 2,000 tasks drain through the 2 workers in order of completion, not submission</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks74a: Block[] = [
  {
    kind: 'heading',
    text: 'The executor verdict — tasks, not threads',
  },
  {
    kind: 'para',
    text: 'Lessons 7.1 through 7.3 taught the Sahyadri Trek Club what concurrency costs. The broken sign-up counter showed two desks silently losing registrations to a race; the memory model showed that even an honest read needs the happens-before contract behind it; the immutable answer showed that the cleanest escape is state nobody can change. One craft question was quietly postponed each time: who actually runs the work? Until now the club’s answer has been the raw thread — new Thread, then start, one fresh worker hired for every batch — the very door 4.2 priced when Runnable first appeared as a task contract. That answer carries two desks and two batches comfortably. It strains badly the day the club faces two thousand small jobs, because a thread is expensive to hire and expensive to keep: each one costs memory, each one costs the operating system’s attention, and nothing in the pattern bounds how many exist at once.',
  },
  {
    kind: 'para',
    text: 'The executor verdict is the chapter’s fourth answer: tasks, not threads. A task is a unit of work — a logical thing the club wants done, like stamping one sign-up or costing one trip. A thread is a mechanism, one way of running a task, and from this lesson onward the mechanism is the pool’s business rather than the club’s. The Executor is the object that owns the whole lifecycle: the club describes work and submits it; the Executor decides which thread runs it, when it runs, and how many threads exist at all. Submission is decoupled from execution — the desks become producers of work, the pool’s workers become its consumers, and the shape underneath is the producer-consumer hand-off the Operating Systems volume priced from the scheduling side. Java’s own Executor interface is almost embarrassingly small — a single execute method accepting a Runnable — and yet the entire framework of this lesson stands on it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The executor verdict — own the work, rent the mechanism',
    text: 'The novice’s reflex is to hire a thread per job: new Thread, start, hope. The craft’s reflex is to describe the job and hand it to an ExecutorService. The pool reuses its workers across the whole season of tasks, bounds how many threads exist, and owns the lifecycle so the club never writes join, never names a worker, never retires one by hand. The thread is an implementation detail of the execution policy — the task is the thing the program actually means.',
  },
  {
    kind: 'para',
    text: 'The task census has exactly two contracts, and 4.2 already owns the first. Runnable is the one-abstract-method interface whose run takes nothing and returns nothing — the fire-and-forget contract, the right shape when the work is its own point: stamp the ledger, log the arrival, publish the snapshot. Callable is the value-returning contract, new to this lesson: its single method call returns a value of the chosen type and is allowed to throw checked exceptions, which run is not. That makes Callable the honest shape whenever the club wants an answer back — a cost, a count, a found trailhead — and the entire second half of this lesson is about what happens to that answer between submit and get. In prose we say a Callable of Integer or a Future of Integer; the angle brackets live in the code, where the compiler can check them.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Executor',
        def: 'The interface that owns task execution: it accepts work — a Runnable — and decides how, where and when it runs. One method, execute, and a whole framework standing on it.',
      },
      {
        term: 'ExecutorService',
        def: 'The Executor extended with the lifecycle and the receipts: submit and invokeAll for work, shutdown, awaitTermination and isTerminated for the close.',
      },
      {
        term: 'Runnable',
        def: 'The fire-and-forget task contract from 4.2 — one abstract method, run, that takes nothing and returns nothing. The work is the point.',
      },
      {
        term: 'Callable',
        def: 'The value-returning task contract — one abstract method, call, that returns a value of the chosen type and may throw checked exceptions.',
      },
      {
        term: 'Thread pool',
        def: 'A bounded crew of worker threads reused across many tasks. The club’s census is newFixedThreadPool(2) — two desks, two workers, one submission queue.',
      },
      {
        term: 'Worker',
        def: 'One pool thread. Its whole life is a loop: take the next task from the queue, run it to completion, return for the next — it never dies between tasks.',
      },
      {
        term: 'Execution policy',
        def: 'The answers to what runs where: how many threads, how many queued tasks, in what order. The policy belongs to the Executor, not to the code that submits.',
      },
    ],
  },
  {
    kind: 'algorithm',
    title: 'The task census — two contracts, written as lambdas',
    lines: [
      { code: '// Runnable — the fire-and-forget contract', note: '4.2’s one-abstract-method census cashed' },
      { code: 'Runnable stamp = () -> ledger.log("Kalsubai sign-up");', note: 'run takes nothing, returns nothing' },
      { code: '// Callable — the value-returning contract', note: 'call returns a value and may throw checked exceptions' },
      { code: 'Callable<Integer> dayTripCost = () -> 500 * 12;', note: 'the Kalsubai DayTrip — fee 500, 12 seats' },
    ],
    note: 'Both contracts fit a lambda because each is a single abstract method — the functional-interface door from 4.2. The Runnable is submitted and forgotten; the Callable is submitted and collected, and the receipt for its answer is the next section’s whole subject.',
  },
  {
    kind: 'table',
    caption: 'The task census — two contracts for two kinds of club work, and what each submit hands back.',
    head: ['Contract', 'One abstract method', 'Returns', 'The club job for it', 'What submit hands back'],
    rows: [
      ['Runnable', 'run', 'nothing — the work is the point', 'the fire-and-forget stamp — log the sign-up, publish the page', 'a Future with no value to collect'],
      ['Callable of Integer', 'call', 'a value — and checked exceptions allowed', 'the trip cost — 500 × 12 computed off the calling desk', 'a Future of Integer — the receipt'],
    ],
  },
  {
    kind: 'para',
    text: 'The pool census for the club is newFixedThreadPool(2). The factory builds an ExecutorService with exactly two worker threads — two desks, two workers, the same pair 7.1 opened the chapter with — and nothing more: no unbounded growth, no hiring spree. The two workers have a simple life, as figure 1 draws it: take the next task from the submission queue, run it to completion, return for the next. When a worker finishes a task it does not die; it goes back to the queue, because the whole economics of the pool is reuse — the cost of hiring a thread is paid once and amortised across the season. And the fixed pool bounds the damage: submit 2,000 tasks and it does not hire 2,000 threads; it queues the work and drains it two at a time, which is exactly the bounded, honest behaviour the raw thread-per-task pattern cannot promise.',
  },
  {
    kind: 'figure',
    caption: 'The pool of 2. One submission queue holds the 2,000 tasks — 1,000 submitted by each desk; the two workers take a task, run it to completion and return for the next; the completed column records finishes in order of completion, not submission. The strip carries the law: the Executor owns the thread lifecycle, and the pool drains in completion order.',
    svg: jav74PoolSvg(),
  },
  {
    kind: 'para',
    text: 'The submit census has two doors, plus a batch door. The plain door is execute, inherited from the Executor interface itself: it accepts a Runnable and hands back nothing, because the fire-and-forget contract has nothing to hand back. The receipted door is submit: it accepts a Runnable or a Callable and returns a Future immediately — before the work has run, often before it has even started. The batch door is invokeAll: hand it a whole collection of callables and it submits every one, waits for all of them, and returns the list of receipts in the same order the tasks were given. Three verbs, three intents — and the OCP register drills all three, so the census is worth reciting cold: execute the fire-and-forget, submit the receipted single, invokeAll the batch.',
  },
  {
    kind: 'algorithm',
    title: 'The pool census and the submit census',
    lines: [
      { code: 'ExecutorService pool = Executors.newFixedThreadPool(2);', note: 'two desks, two workers — the pool owns the threads' },
      { code: 'pool.execute(stamp);', note: 'the fire-and-forget door — no receipt' },
      { code: 'Future<Integer> receipt = pool.submit(dayTripCost);', note: 'the receipted door — submit returns at once' },
      { code: 'List<Future<Integer>> all = pool.invokeAll(tasks);', note: 'the batch door — every callable, every receipt' },
    ],
    note: 'tasks is a collection of callables. invokeAll submits them all, blocks until every one has completed, and hands back the receipts in the same order the tasks were given — the batch census this lesson prices on the two-trip walk ahead.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens — the executor census is standing exam material',
    text: 'Three recognition families recur on the OCP register. First the doors: execute takes a Runnable and returns void, while submit takes a Runnable or a Callable and returns a Future — the single most drilled distinction in the executor unit. Second the lifecycle: what shutdown refuses, what awaitTermination waits for, what isTerminated answers — the next section prices all three. Third the pool factories: newFixedThreadPool for the bounded crew, newCachedThreadPool for the elastic one that grows on demand, newSingleThreadExecutor for the one-worker line — the club’s answer is the fixed pool of 2, and the exam expects you to say why.',
  },
  {
    kind: 'para',
    text: 'Something new slipped into the submit census: submit hands back a Future, and the club has not yet met that type properly. It is the receipt for an in-flight result — proof that the pool owes the club a value, collectable the moment the value exists. The receipt is the subject of the next section, because the two-callable walk that anchors this lesson runs entirely on receipts: two costs computed in parallel, two Futures honoured at their own pace, and one merged census at the end.',
  },
]

// ---------------------------------------------------------------------------
// seat 74 part part-jav74-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE TWO FUTURES: the Kalsubai DayTrip and the       */
/* Harishchandragad Expedition computed in parallel on the pool of 2 — */
/* two receipts honoured at their own pace, merged to the 13,000       */
/* census.                                                              */
/* ------------------------------------------------------------------ */

function jav74FuturesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 572" role="img" aria-label="The two futures, drawn as two vertical pipelines. Left column, Kalsubai: a Callable computes the DayTrip, fee 500 times 12 seats; worker 1 runs the call; the submit hands back a Future — the receipt — before the cost exists; get collects 6,000. Right column, Harishchandragad: a Callable computes the Expedition, fee 450 times 10 seats plus the 2,500 base; worker 2 runs it in parallel; a second Future receipt is handed back at once; get collects 7,000. The two receipts merge into the merged census: 6,000 plus 7,000 is 13,000. The strip: submit returns the receipt at once — get blocks until the answer exists.">`)
  parts.push(`<defs><marker id="jav74fArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the two futures — two receipts, one merged census</text>`)
  // column A — Kalsubai
  parts.push(`<rect x="60" y="48" width="240" height="64" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="180" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">Callable — Kalsubai</text>`)
  parts.push(`<text x="180" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">DayTrip: fee 500 × 12 seats</text>`)
  parts.push(`<line x1="180" y1="112" x2="180" y2="140" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74fArrow)"/>`)
  parts.push(`<rect x="60" y="144" width="240" height="52" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="180" y="175" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">worker 1 — runs the call</text>`)
  parts.push(`<line x1="180" y1="196" x2="180" y2="224" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74fArrow)"/>`)
  parts.push(`<rect x="60" y="228" width="240" height="68" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="180" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">Future — the receipt</text>`)
  parts.push(`<text x="180" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">handed back at once,</text>`)
  parts.push(`<text x="180" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">before the cost exists</text>`)
  parts.push(`<line x1="180" y1="296" x2="180" y2="326" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74fArrow)"/>`)
  parts.push(`<rect x="60" y="330" width="240" height="52" rx="10" fill="#334155"/>`)
  parts.push(`<text x="180" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">get() hands back 6,000</text>`)
  // column B — Harishchandragad
  parts.push(`<rect x="500" y="48" width="240" height="64" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="620" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">Callable — Harishchandragad</text>`)
  parts.push(`<text x="620" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Expedition: fee 450 × 10</text>`)
  parts.push(`<text x="620" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">+ the 2,500 base</text>`)
  parts.push(`<line x1="620" y1="112" x2="620" y2="140" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74fArrow)"/>`)
  parts.push(`<rect x="500" y="144" width="240" height="52" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="620" y="175" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">worker 2 — runs it in parallel</text>`)
  parts.push(`<line x1="620" y1="196" x2="620" y2="224" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74fArrow)"/>`)
  parts.push(`<rect x="500" y="228" width="240" height="68" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="620" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">Future — the receipt</text>`)
  parts.push(`<text x="620" y="272" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">in flight until</text>`)
  parts.push(`<text x="620" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the answer exists</text>`)
  parts.push(`<line x1="620" y1="296" x2="620" y2="326" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74fArrow)"/>`)
  parts.push(`<rect x="500" y="330" width="240" height="52" rx="10" fill="#334155"/>`)
  parts.push(`<text x="620" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">get() hands back 7,000</text>`)
  // the middle honesty labels
  parts.push(`<text x="400" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the two costs run at once</text>`)
  parts.push(`<text x="400" y="290" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">two receipts, no waiting</text>`)
  // the merged census
  parts.push(`<line x1="220" y1="382" x2="336" y2="440" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74fArrow)"/>`)
  parts.push(`<line x1="580" y1="382" x2="464" y2="440" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav74fArrow)"/>`)
  parts.push(`<rect x="250" y="444" width="300" height="64" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="468" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">THE MERGED CENSUS</text>`)
  parts.push(`<text x="400" y="490" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">6,000 + 7,000 = 13,000</text>`)
  // the law strip
  parts.push(`<rect x="36" y="524" width="728" height="36" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="547" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">submit returns the receipt at once — get() blocks until the answer exists</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks74b: Block[] = [
  {
    kind: 'heading',
    text: 'The Future census — receipts for in-flight results',
  },
  {
    kind: 'para',
    text: 'The moment the club calls submit, the pool hands back a Future — and the first thing to understand about it is that it is not the answer. It is the receipt for an answer that does not exist yet: the task may still be waiting in the queue or running on a worker, and the receipt is the club’s proof that the pool owes it a value. The receipted door exists because the calling desk should not have to stand still while the work runs — submit returns at once, the desk gets on with its own paperwork, and the value is collected later. Collection is the job of get, the door this whole census turns on: it blocks until the answer exists, hands the value over the moment it does, and returns immediately if the task has already finished. The receipt can also be asked politely — isDone reports whether the answer exists yet — and a submitted task can be cancelled, but get is the door the pinned walk uses.',
  },
  {
    kind: 'para',
    text: 'The pinned walk prices the whole census. The club is costing next weekend: a Kalsubai DayTrip — fee 500 with 12 seats, the fee-times-seats arithmetic ch. 4 pinned — and a Harishchandragad Expedition — fee 450 with 10 seats plus the 2,500 expedition base. Each cost becomes a Callable of Integer, and both are submitted to the pool of 2: two workers, two tasks, genuine parallelism. The Kalsubai lambda computes 500 × 12; the Harishchandragad lambda computes 450 × 10 + 2,500; the two receipts come back in an instant, and neither desk has waited for anyone’s arithmetic but its own.',
  },
  {
    kind: 'algorithm',
    title: 'The two-callable walk — two costs through the pool of 2',
    lines: [
      { code: 'Callable<Integer> dayTrip = () -> 500 * 12;', note: 'Kalsubai — fee × seats' },
      { code: 'Callable<Integer> expedition = () -> 450 * 10 + 2500;', note: 'Harishchandragad — fee × seats + the base' },
      { code: 'Future<Integer> kalsubai = pool.submit(dayTrip);', note: 'the receipt, at once — the cost does not exist yet' },
      { code: 'Future<Integer> harishchandragad = pool.submit(expedition);', note: 'a second receipt — the two costs run in parallel' },
      { code: 'int merged = kalsubai.get() + harishchandragad.get();', note: 'get() blocks until each answer exists' },
      { code: 'System.out.printf("merged census %,d%n", merged);', note: 'the output lands in the table below' },
    ],
    note: 'The receipts come back before either cost exists, and get() collects each answer at its own pace: the Kalsubai receipt is honoured the moment its worker finishes, the Harishchandragad receipt the moment its own worker finishes, and the merged fold waits for both — never for either one twice.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Route two trip-cost callables through the pool and predict the merged census',
    steps: [
      'Take the two pinned trips: the Kalsubai DayTrip — fee 500, 12 seats — and the Harishchandragad Expedition — fee 450, 10 seats, plus the 2,500 expedition base from ch. 4’s Trip arithmetic.',
      'So, wrap each cost as a Callable of Integer — the Kalsubai lambda computes $500 \\times 12$, the Harishchandragad lambda computes $450 \\times 10 + 2{,}500$ — and submit both to the pool of 2: each submit hands back its Future receipt at once, before either cost exists.',
      'Now, the two workers run the two callables in parallel: neither desk waits for the other’s arithmetic, and each receipt is honoured the moment its own answer exists — the fast cost lands first, whatever order they were submitted in.',
      'Check the arithmetic cold: $500 \\times 12 = 6{,}000$ — the DayTrip census — and $450 \\times 10 + 2{,}500 = 7{,}000$ — the Expedition census; the merged get() fold collects the two answers and adds them.',
      'Hence the merged census prints 13,000 — two Futures, one merge, and every number was pinned before the program ran.',
    ],
    answer: 'The Kalsubai receipt carries 6,000, the Harishchandragad receipt carries 7,000, and the merged census is 13,000.',
  },
  {
    kind: 'figure',
    caption: 'The two Futures. The Kalsubai DayTrip — 500 × 12 — and the Harishchandragad Expedition — 450 × 10 plus the 2,500 base — are submitted as two callables, run by the two workers in parallel, and honoured as two receipts; get() collects 6,000 and 7,000, and the merge folds them to the 13,000 census. The strip: submit returns the receipt at once — get() blocks until the answer exists.',
    svg: jav74FuturesSvg(),
  },
  {
    kind: 'equation',
    latex: '6{,}000 + 7{,}000 = 13{,}000',
    note: 'The merged census of the two-callable walk: the Kalsubai DayTrip 500 × 12 = 6,000 and the Harishchandragad Expedition 450 × 10 + 2,500 = 7,000 arrive as two Futures, and the fold lands on 13,000 — ch. 4’s Trip arithmetic, priced in parallel.',
  },
  {
    kind: 'formula',
    name: 'The merged census of the two-callable walk',
    latex: '500 \\times 12 + (450 \\times 10 + 2500) = 6000 + 7000 = 13000',
    note: 'DayTrip = fee × seats; Expedition = fee × seats + the 2,500 base — the two receipts merge by plain addition, and the pool only decides WHEN each term exists, never what the terms are.',
  },
  {
    kind: 'table',
    caption: 'The output of the two-callable walk — two receipts honoured at their own pace, one merged fold.',
    head: ['Trail', 'Kind of Trip', 'The arithmetic', 'The receipt', 'get() hands back'],
    rows: [
      ['Kalsubai', 'DayTrip — fee × seats', '500 × 12', 'a Future of Integer, in flight', '6,000'],
      ['Harishchandragad', 'Expedition — fee × seats + 2,500 base', '450 × 10 + 2,500', 'a Future of Integer, in flight', '7,000'],
      ['the merged census', '—', '6,000 + 7,000', '—', '13,000'],
    ],
  },
  {
    kind: 'heading',
    text: 'The lifecycle discipline and the deadlock warning',
  },
  {
    kind: 'para',
    text: 'An ExecutorService has a life: it is born open, and it should die closed — never abandoned mid-season. While it is open, submit is welcome: the club submits registrations all morning, 1,000 tasks from each desk, 2,000 through the pool, and the queue simply grows behind the two workers. The close is a discipline of two calls in a fixed order. shutdown is the graceful door: after it, the pool refuses all new work — a late submission is turned away with a RejectedExecutionException — but every task already submitted, running or queued, still runs to completion. awaitTermination is the honest close: the calling thread waits out the drain, bounded by a timeout the club chooses; and isTerminated is the all-done verdict, true only when shutdown has been called and the very last task has finished. The pinned discipline is the pair in order — shutdown, then awaitTermination — the graceful refusal first, the honest wait second.',
  },
  {
    kind: 'algorithm',
    title: 'The honest close — the lifecycle discipline',
    lines: [
      { code: 'pool.shutdown();', note: 'refuses new work — the graceful door' },
      { code: 'pool.awaitTermination(10, TimeUnit.MINUTES);', note: 'the honest close — wait out the drain' },
      { code: 'if (!pool.isTerminated()) {', note: 'the all-done verdict — still draining?' },
      { code: '    pool.shutdownNow();', note: 'the abrupt backstop — cancels the un-started' },
      { code: '}', note: 'the graceful pair is the pinned discipline' },
    ],
    note: 'The ten-minute bound is the club’s choice, not a library fact — any honest bound works, and the await exists so the close is neither blind nor unbounded. shutdownNow is the abrupt door: it cancels tasks that have not begun and never starts the queued ones; the pair shutdown then awaitTermination is the pinned graceful close.',
  },
  {
    kind: 'table',
    caption: 'The lifecycle census of an ExecutorService — three states, and what each means for submitted work.',
    head: ['The pool’s state', 'What a new submit meets', 'What happens to the work already in'],
    rows: [
      ['running — open', 'accepted into the submission queue', 'the two workers take tasks and drain them two at a time'],
      ['shutdown called — closing', 'refused at the door — RejectedExecutionException', 'every already-submitted task, running or queued, still completes'],
      ['terminated — all done', 'refused', 'isTerminated answers true — the pool holds no live work'],
    ],
  },
  {
    kind: 'para',
    text: 'Price the drain with figure 1’s census: 2,000 tasks, 2 workers. At any instant at most two tasks run; the rest wait in the queue; and each worker finishes one task and immediately takes the next. The honesty is the ORDER: the pool drains in order of completion, not submission — a fast task submitted late can finish before a slow task submitted early, and nothing in the contract promises any arrival order at all. When the last task finishes, the pool crosses to terminated, the two workers are retired by the pool itself, and isTerminated answers true. The club never wrote join, never named a thread, never retired a worker by hand — the Executor owned the lifecycle from the first submit to the last breath.',
  },
  {
    kind: 'para',
    text: 'The executor owns the threads, but the club still owns the locks — and here is the warning that earns its own family of exam questions. Suppose desk one needs the roster and the ledger together, and takes the roster’s monitor first, then the ledger’s. Suppose desk two needs the same two and takes them the other way round: ledger first, then roster. With unlucky timing — desk one holding the roster and reaching for the ledger at the very moment desk two holds the ledger and reaches for the roster — each desk holds one lock and waits forever for the other. Neither moves, neither throws, no error is printed: the two workers simply stand still for as long as the program lives. The database world can detect a deadlocked cycle and abort one transaction to save the rest; the Java runtime does neither — no detection, no victim, no recovery — and the only rescue is to restart the program and hope the unlucky timing does not return.',
  },
  {
    kind: 'algorithm',
    title: 'The opposite-order trap, and the all-or-nothing fix',
    lines: [
      { code: '// desk one — the roster first, the ledger second', note: 'a perfectly reasonable method' },
      { code: 'synchronized (roster) {', note: 'desk one holds the roster monitor' },
      { code: '    synchronized (ledger) { stampTheBatch(); }', note: '…and reaches for the ledger' },
      { code: '}', note: 'desk one’s shape — roster, then ledger' },
      { code: '// desk two — the OPPOSITE order: the trap', note: 'also perfectly reasonable alone' },
      { code: 'synchronized (ledger) {', note: 'desk two holds the ledger monitor' },
      { code: '    synchronized (roster) { stampTheBatch(); }', note: '…and reaches for the roster' },
      { code: '}', note: 'the opposite order — the trap closes' },
      { code: '// the fix — one agreed order, everywhere', note: 'the all-or-nothing rule' },
      { code: 'synchronized (roster) {', note: 'BOTH desks take the roster first' },
      { code: '    synchronized (ledger) { stampTheBatch(); }', note: '…then the ledger — the cycle can never close' },
      { code: '}', note: 'one order, every desk, no exceptions' },
    ],
    note: 'Neither method looks wrong on its own; only the pair is the trap, and that is exactly why the check is global rather than local. The fix is the all-or-nothing lock ordering rule: every desk that needs both monitors takes them in one fixed order — roster first, ledger second — everywhere in the program, without exception.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The deadlock warning — two locks, opposite orders, neither moves',
    text: 'If two desks can each hold a lock the other needs, they must take those locks in ONE agreed order, everywhere — all-or-nothing. It is not enough that each method looks reasonable on its own, because both orders look reasonable and only one of them is safe; the left hand must know what the right hand is doing. The cycle, once closed, is permanent: no exception, no warning, no rescue from the JVM — only a restart and a quieter hope. The rule is a census question too: whenever you see two nested synchronized blocks, ask whether any other path takes the same two monitors in the opposite order.',
  },
  {
    kind: 'para',
    text: 'Locks, then, remain the club’s sharpest tool even under the pool’s management — which is exactly why the next section reaches for doors that need no locks of ours at all. The java.util.concurrent package ships collections that arrive thread-safe by construction: striped, copied, and queueing behind the scenes, so the fee ledger, the subscriber list and the registration hand-off can all live without a single synchronized block written by the club. The concurrent census has three doors, and each one fits a club job exactly.',
  },
]

// ---------------------------------------------------------------------------
// seat 74 part part-jav74-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE CONCURRENT CENSUS: three doors for three club    */
/* jobs — the striped map (ConcurrentHashMap), the copy-on-write list   */
/* (CopyOnWriteArrayList), the blocking queue (BlockingQueue).          */
/* ------------------------------------------------------------------ */

function jav74CensusSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 440" role="img" aria-label="The concurrent census — three doors. Door one, the striped map, ConcurrentHashMap, the fee ledger: stripes each with their own lock, get is lock-free, putIfAbsent is one atomic check-and-put, size is an estimate. Door two, the copy-on-write list, CopyOnWriteArrayList, the subscriber list: the live array, a fresh copy on mutation, readers keep the snapshot and never lock. Door three, the blocking queue, BlockingQueue, the registration queue: offer is true or false, poll is a value or nothing, take waits for work. The strip: three doors, thread-safe by construction, with no synchronized block written by the club.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the concurrent census — three doors for three club jobs</text>`)
  // door one — the striped map
  parts.push(`<rect x="36" y="52" width="216" height="296" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="144" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">THE STRIPED MAP</text>`)
  parts.push(`<text x="144" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">ConcurrentHashMap</text>`)
  const stripes = ['stripe 1 · its own lock', 'stripe 2 · its own lock', 'stripe 3 · its own lock']
  for (let i = 0; i < stripes.length; i++) {
    const y = 106 + i * 28
    parts.push(`<rect x="52" y="${y}" width="184" height="22" rx="5" fill="#334155"/>`)
    parts.push(`<text x="144" y="${y + 16}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${stripes[i]}</text>`)
  }
  const mapLines = ['get is lock-free — no lock', 'putIfAbsent — one atomic', 'check-and-put', 'size is an ESTIMATE,', 'honest under concurrency']
  for (let i = 0; i < mapLines.length; i++) {
    parts.push(`<text x="144" y="${204 + i * 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${mapLines[i]}</text>`)
  }
  parts.push(`<text x="144" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the fee ledger — read and</text>`)
  parts.push(`<text x="144" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">written by both desks</text>`)
  // door two — the copy-on-write list
  parts.push(`<rect x="292" y="52" width="216" height="296" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE COPY-ON-WRITE LIST</text>`)
  parts.push(`<text x="400" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">CopyOnWriteArrayList</text>`)
  parts.push(`<rect x="308" y="106" width="184" height="22" rx="5" fill="#334155"/>`)
  parts.push(`<text x="400" y="122" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the live array</text>`)
  parts.push(`<rect x="308" y="134" width="184" height="22" rx="5" fill="#334155"/>`)
  parts.push(`<text x="400" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">a fresh copy on mutation</text>`)
  const cowLines = ['mutations copy the array,', 'write into the fresh copy,', 'then swap the reference —', 'readers keep the snapshot', 'and never lock, never wait']
  for (let i = 0; i < cowLines.length; i++) {
    parts.push(`<text x="400" y="${184 + i * 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${cowLines[i]}</text>`)
  }
  parts.push(`<text x="400" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the subscriber list — five</text>`)
  parts.push(`<text x="400" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">members, rarely changed</text>`)
  // door three — the blocking queue
  parts.push(`<rect x="548" y="52" width="216" height="296" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="656" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">THE BLOCKING QUEUE</text>`)
  parts.push(`<text x="656" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">BlockingQueue</text>`)
  const queueDoors = ['offer — true or false', 'poll — a value or nothing', 'take — waits for work']
  for (let i = 0; i < queueDoors.length; i++) {
    const y = 106 + i * 28
    parts.push(`<rect x="564" y="${y}" width="184" height="22" rx="5" fill="#334155"/>`)
    parts.push(`<text x="656" y="${y + 16}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${queueDoors[i]}</text>`)
  }
  const queueLines = ['the desks offer registrations,', 'the trip desk takes the next,', 'work flows desk to desk', 'without a lock in sight']
  for (let i = 0; i < queueLines.length; i++) {
    parts.push(`<text x="656" y="${204 + i * 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${queueLines[i]}</text>`)
  }
  parts.push(`<text x="656" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the registration queue —</text>`)
  parts.push(`<text x="656" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">work handed on safely</text>`)
  // the law strip
  parts.push(`<rect x="36" y="368" width="728" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">three doors — the striped map, the copy-on-write list, the blocking queue</text>`)
  parts.push(`<text x="400" y="410" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">thread-safe by construction — no synchronized block written by the club</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE DEADLOCK DIAMOND: two desks, two locks,        */
/* opposite orders — each holds one, each waits, neither moves.         */
/* ------------------------------------------------------------------ */

function jav74DeadlockSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 416" role="img" aria-label="The deadlock diamond. Desk A takes the roster lock first, then the ledger; desk B takes the ledger lock first, then the roster. With unlucky timing, desk A holds the roster lock and waits for the ledger lock, while desk B holds the ledger lock and waits for the roster lock — each holds one, each waits, neither moves. The strip: the fix is one agreed order — every desk takes the roster lock first, then the ledger lock.">`)
  parts.push(`<defs><marker id="jav74dGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<defs><marker id="jav74dRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="380" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the deadlock diamond — opposite orders, neither moves</text>`)
  // the four stations
  parts.push(`<rect x="48" y="64" width="210" height="64" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="153" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">DESK A</text>`)
  parts.push(`<text x="153" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">takes roster, then ledger</text>`)
  parts.push(`<rect x="502" y="64" width="210" height="64" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="607" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">LOCK 1 — the roster</text>`)
  parts.push(`<text x="607" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">held by desk A</text>`)
  parts.push(`<rect x="502" y="280" width="210" height="64" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="607" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">DESK B</text>`)
  parts.push(`<text x="607" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">takes ledger, then roster</text>`)
  parts.push(`<rect x="48" y="280" width="210" height="64" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="153" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">LOCK 2 — the ledger</text>`)
  parts.push(`<text x="153" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">held by desk B</text>`)
  // the holds — green, solid
  parts.push(`<line x1="258" y1="96" x2="498" y2="96" stroke="#059669" stroke-width="1.5" marker-end="url(#jav74dGreen)"/>`)
  parts.push(`<text x="378" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">desk A holds the roster lock</text>`)
  parts.push(`<line x1="502" y1="312" x2="258" y2="312" stroke="#059669" stroke-width="1.5" marker-end="url(#jav74dGreen)"/>`)
  parts.push(`<text x="380" y="336" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">desk B holds the ledger lock</text>`)
  // the waits — red, dashed
  parts.push(`<line x1="128" y1="128" x2="128" y2="276" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#jav74dRed)"/>`)
  parts.push(`<text x="136" y="250" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">desk A waits for the ledger</text>`)
  parts.push(`<line x1="632" y1="276" x2="632" y2="128" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#jav74dRed)"/>`)
  parts.push(`<text x="624" y="250" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">desk B waits for the roster</text>`)
  // the center verdict
  parts.push(`<rect x="295" y="172" width="170" height="56" rx="8" fill="#dc2626"/>`)
  parts.push(`<text x="380" y="194" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">each holds one lock,</text>`)
  parts.push(`<text x="380" y="214" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">and waits for the other</text>`)
  // the law strip
  parts.push(`<rect x="36" y="364" width="688" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="380" y="389" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the fix — one agreed order: every desk takes the roster lock first, then the ledger lock</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE PUTIFABSENT WALK: the plain HashMap's two-step */
/* race against the ConcurrentHashMap's one atomic compound.            */
/* ------------------------------------------------------------------ */

function jav74PutIfAbsentSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 400" role="img" aria-label="The putIfAbsent walk. Left panel, the plain HashMap: check, then put — two steps. Desk A checks and sees absent; desk B checks and also sees absent; desk A puts Asha; desk B puts Bala — the later put silently overwrites, and the first claim is lost. Right panel, the ConcurrentHashMap: putIfAbsent is one atomic step — the compound check-and-put; desk A finds the key absent and Asha lands; desk B finds the key present and Asha stays; the loser reads the winner, because putIfAbsent hands back the value already there. The strip: the atomic compound — the promise a plain HashMap cannot make.">`)
  parts.push(`<text x="380" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the putIfAbsent walk — one atomic compound against a two-step race</text>`)
  // left panel — the plain HashMap
  parts.push(`<rect x="36" y="52" width="340" height="288" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="206" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">THE PLAIN HASHMAP</text>`)
  parts.push(`<text x="206" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">check, then put — two steps</text>`)
  const plainSteps = ['step 1 — desk A checks: absent', 'step 1 — desk B checks: absent', 'step 2 — desk A puts: Asha', 'step 2 — desk B puts: Bala']
  for (let i = 0; i < plainSteps.length; i++) {
    const y = 106 + i * 32
    parts.push(`<rect x="52" y="${y}" width="308" height="24" rx="5" fill="#334155"/>`)
    parts.push(`<text x="206" y="${y + 17}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${plainSteps[i]}</text>`)
  }
  parts.push(`<text x="206" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the later put silently overwrites —</text>`)
  parts.push(`<text x="206" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the first claim is lost</text>`)
  parts.push(`<text x="206" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">two steps, a window between them</text>`)
  // right panel — the ConcurrentHashMap
  parts.push(`<rect x="412" y="52" width="312" height="288" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="568" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">CONCURRENTHASHMAP</text>`)
  parts.push(`<text x="568" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">putIfAbsent — one atomic step</text>`)
  const compoundSteps = ['one call — check-and-put', 'desk A: absent — Asha lands', 'desk B: present — Asha stays']
  for (let i = 0; i < compoundSteps.length; i++) {
    const y = 106 + i * 32
    parts.push(`<rect x="428" y="${y}" width="280" height="24" rx="5" fill="#334155"/>`)
    parts.push(`<text x="568" y="${y + 17}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${compoundSteps[i]}</text>`)
  }
  parts.push(`<text x="568" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the loser reads the winner —</text>`)
  parts.push(`<text x="568" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">putIfAbsent hands back the</text>`)
  parts.push(`<text x="568" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">value already there</text>`)
  parts.push(`<text x="568" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">exactly one claim lands</text>`)
  // the law strip
  parts.push(`<rect x="36" y="352" width="688" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="380" y="377" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the atomic compound — the promise a plain HashMap cannot make</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks74c: Block[] = [
  {
    kind: 'heading',
    text: 'The concurrent collections census',
  },
  {
    kind: 'para',
    text: 'The chapter’s earlier census of shared mutable state ended with three treatments: confine it to one thread, guard it with a lock, or remove it by making it immutable — and 7.3 argued hard for the third. But some state refuses to be removed. The fee ledger must accept new registrations all season; the subscriber list must admit a new member now and then; the work queue must absorb whatever the desks produce. For state like that, the library offers a fourth answer the club could not have built by hand in one lesson: collections that arrive thread-safe by construction, guarded so thoroughly that the guard never shows in the club’s code. The census has three doors, and each one fits a club job exactly.',
  },
  {
    kind: 'para',
    text: 'The first door is ConcurrentHashMap — the striped map, the fee ledger read and written by both desks. Its craft is lock striping: the map’s interior is divided into stripes, and a write locks only the stripe it touches, never the whole table — two desks writing different stripes never wait for each other, and a reader never waits at all, because get is lock-free. putIfAbsent is the door’s atomic compound: check whether the key is present and install it if not, one indivisible step — the promise a plain HashMap cannot make, even though the same two calls exist on it, because between a separate check and a separate put another desk can always act. And the map is honest about its limits: under concurrent writes, size is an estimate, not a census — the number is computed while the map is changing, and the class does not pretend otherwise.',
  },
  {
    kind: 'para',
    text: 'The second door is CopyOnWriteArrayList — the subscriber list. The discipline is in the name: every mutation copies the underlying array, writes into the fresh copy, and swaps the reference over; a reader never locks, never blocks, and never sees a half-written list — it simply holds the snapshot that existed when it started reading. The club’s subscriber list is this door’s perfect customer: five members, read on every page the desks render, edited only when someone joins or leaves — a multitude of readers, a handful of writers. The door would be the wrong answer for a list mutated in a tight loop, because every write pays for a whole copy; the census is always about matching the door to the job.',
  },
  {
    kind: 'para',
    text: 'The third door is BlockingQueue — the registration queue. Its three verbs are a courtesy census. offer is the honest attempt: true if the item went in, false if it did not, never an exception for a full or empty queue. poll is the honest peek: the head of the queue, or nothing when the queue is empty. take is the patient door: it waits until work actually arrives. Behind it, the desks and the trip desk finally have the hand-off 7.1 lacked — a registration desk offers finished sign-ups into the queue, the trip desk takes the next one, and the queue itself is the synchronisation, with not one lock written by either side. The producers produce, the consumers consume, and the work crosses safely between them.',
  },
  {
    kind: 'figure',
    caption: 'The concurrent census — three doors. The striped map: ConcurrentHashMap as the fee ledger, stripes with their own locks, lock-free get, putIfAbsent the atomic compound, size an estimate. The copy-on-write list: CopyOnWriteArrayList as the subscriber list — mutations copy the array, readers hold the snapshot and never lock. The blocking queue: BlockingQueue as the registration queue — offer the honest attempt, poll the honest peek, take the waiting consumer. The strip: thread-safe by construction, with no synchronized block written by the club.',
    svg: jav74CensusSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The putIfAbsent walk — the two-step race against the compound',
    lines: [
      { code: 'ConcurrentHashMap<String, Integer> fees = new ConcurrentHashMap<>();', note: 'the fee ledger — the striped door' },
      { code: '// the two-step door — the race a plain HashMap leaves open', note: 'both calls exist; the PAIR is not atomic' },
      { code: 'if (!fees.containsKey("Kalsubai")) {', note: 'step 1 — the check' },
      { code: '    fees.put("Kalsubai", 500);', note: 'step 2 — another desk may act in between' },
      { code: '}', note: 'a window sits between the two steps' },
      { code: '// the atomic compound — ONE indivisible step', note: 'the promise the two-step door cannot make' },
      { code: 'fees.putIfAbsent("Kalsubai", 500);', note: 'check-and-put: installed at most once' },
    ],
    note: 'The two-step version compiles and even runs — until the unlucky interleaving, when both desks see the key absent and both put, one silently over the other. putIfAbsent closes the window by making the check and the put one operation; the losing call reads the winning value instead of clobbering it.',
  },
  {
    kind: 'algorithm',
    title: 'The registration queue — three doors of courtesy',
    lines: [
      { code: 'BlockingQueue<String> registrations = new LinkedBlockingQueue<>();', note: 'the registration queue — the hand-off door' },
      { code: 'registrations.offer("Asha to Kalsubai");', note: 'the honest attempt — true or false' },
      { code: 'String peeked = registrations.poll();', note: 'the honest peek — the head, or nothing' },
      { code: 'String next = registrations.take();', note: 'the patient door — waits for work' },
    ],
    note: 'The three doors are alternatives, not a sequence: offer when a failed hand-off should be reported, poll when absence is normal and waiting is not, take when the consumer’s whole job is to wait for the next item. The desks offer; the trip desk takes; the queue is the synchronisation.',
  },
  {
    kind: 'table',
    caption: 'The concurrent census — three doors, three club jobs, three honest promises.',
    head: ['The door', 'The class', 'The club job', 'The honest promise'],
    rows: [
      ['the striped map', 'ConcurrentHashMap', 'the fee ledger — read and written by both desks', 'no full-table lock; get is lock-free; putIfAbsent is one atomic compound; size is an estimate'],
      ['the copy-on-write list', 'CopyOnWriteArrayList', 'the subscriber list — five members, read constantly, rarely changed', 'mutations copy the array; readers hold the snapshot, never lock, never block'],
      ['the blocking queue', 'BlockingQueue', 'the registration queue — the desks hand work to the trip desk', 'offer is the honest attempt; poll the honest peek; take waits for work'],
    ],
  },
  {
    kind: 'para',
    text: 'Chapter 6.1 priced the fail-fast door: a plain collection’s iterator keeps a modification count, and if the collection changes under the iteration, the very next step throws ConcurrentModificationException — loudly, on purpose, because a walk over a shifting structure is a walk over a lie. The echo prices that door again on the concurrent stage. A plain HashMap iterated by one desk while the other writes throws — the fail-fast contract doing its work in the middle of registration week. The ConcurrentHashMap iterated under the same race does not throw: its iterators are weakly consistent — they may or may not reflect writes made after the walk began, but they never return the same entry twice and never throw. A quiet, approximate walk of a changing map is often the honest choice; an exception at the busiest moment of the season rarely is.',
  },
  {
    kind: 'para',
    text: 'The legacy door deserves its name in full: Collections.synchronizedMap. It exists, it works, and for years it was the standard answer — every call wrapped in one lock, so each get and put is individually safe. But the lock is global: every reader waits for every other reader, and iteration, being a sequence of calls rather than one call, still needs the manual synchronized block on the map or the fail-fast exception returns. The concurrent classes are the modern census — striped instead of global, lock-free where they can be, honest about what they cannot promise. When an exam shows a synchronizedMap and calls its iteration safe because every call is locked, that is the tell: safe calls do not add up to a safe compound.',
  },
  {
    kind: 'table',
    caption: 'The fail-fast echo — the same race, three maps, three verdicts.',
    head: ['The map, iterated while written', 'What happens'],
    rows: [
      ['plain HashMap', 'the iterator throws ConcurrentModificationException — 6.1’s fail-fast door, priced again'],
      ['ConcurrentHashMap', 'no throw — weakly consistent iteration: it may miss the newest write, but never repeats an entry and never fails'],
      ['Collections.synchronizedMap — the legacy door', 'each call is locked, but iteration still needs the manual synchronized block on the map'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Choose the right concurrent collection for three club jobs',
    steps: [
      'Take the three jobs as pinned: the fee ledger that both desks read and write all through registration week; the subscriber list of five members that every rendered page reads but only the committee edits; the registration queue through which the desks hand finished sign-ups to the trip desk.',
      'So, price the ledger first: it is written concurrently from two desks, and a registration sometimes needs a check-and-put — the striped map is the door, with no full-table lock, lock-free get, putIfAbsent the atomic compound, and an honest size estimate.',
      'Now, price the subscriber list: readers vastly outnumber writers — five members, edits rare — so copying the array on each mutation costs little and every reader holds a stable snapshot without ever locking: the copy-on-write list.',
      'Check the registration queue: the desks produce work, the trip desk consumes it, and the hand-off needs a door that waits — offer the honest attempt, poll the honest peek, take the waiting consumer: the blocking queue.',
      'Hence the census: the ledger to the striped map, the subscribers to the copy-on-write list, the hand-off to the blocking queue — three doors, three jobs, and not one synchronized block written by the club.',
    ],
    answer: 'The ledger goes to ConcurrentHashMap, the subscriber list to CopyOnWriteArrayList, and the work hand-off to BlockingQueue.',
  },
  {
    kind: 'heading',
    text: 'The modern doorsteps — and the chapter’s craft close',
  },
  {
    kind: 'para',
    text: 'The Future census has one honest limitation: get blocks. The calling thread spends its wait doing nothing, and if the answer feeds a second computation and that feeds a third, the receipts pile up into a ladder of blocking waits. The modern doorstep is CompletableFuture — the compositional future. It implements Future, so get still exists, but it adds the pipeline doors: thenApply is the map — hand it a function and it returns a new future holding that function’s answer, computed when the first answer exists; thenCombine is the merge — hand it a second future and a combining function, and it returns a future holding both answers joined. The shape is 6.2’s stream pipeline reborn on the asynchronous stage — source, stage, stage, terminal — described once, run when the answers exist, with no thread blocking anywhere in the describing code.',
  },
  {
    kind: 'algorithm',
    title: 'The compositional doorstep — the two costs as one pipeline',
    lines: [
      { code: 'CompletableFuture<Integer> dayCost =', note: 'the compositional future' },
      { code: '    CompletableFuture.supplyAsync(() -> 500 * 12, pool);', note: 'the source — runs on the pool' },
      { code: 'CompletableFuture<Integer> expeditionCost =', note: 'a second source, in parallel' },
      { code: '    CompletableFuture.supplyAsync(() -> 450 * 10, pool)', note: 'the raw Expedition seats arithmetic' },
      { code: '        .thenApply(base -> base + 2500);', note: 'the map — the 2,500 base added' },
      { code: 'CompletableFuture<Integer> mergedCensus =', note: 'the merge door' },
      { code: '    dayCost.thenCombine(expeditionCost, Integer::sum);', note: 'the fold — 6,000 + 7,000' },
    ],
    note: 'The pipeline composes: supplyAsync starts each cost on the pool, thenApply maps the second by adding the base, and thenCombine folds the two answers — a compositional census of 13,000, collected once at the end and never blocked on in the middle.',
  },
  {
    kind: 'para',
    text: 'The second doorstep is the platform’s own direction: the virtual threads, Java 21’s Thread.ofVirtual. A virtual thread is a thread the JVM manages itself instead of asking the operating system — light enough that a program can hold millions of them, each waiting patiently on its own answer. The LTS honesty cuts both ways: virtual threads arrived in Java 21, the long-term-support line, and they change the economics of thread-per-task without changing one syllable of this chapter’s discipline — a virtual thread that shares mutable state still races, still needs the happens-before contract, still wants the immutable answer first. The pool remains the honest default for the club’s bounded work; the doorstep is named because the platform is walking toward it, and an engineer who meets it in a later season should recognise where it came from.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens — the standing exams of this lesson',
    text: 'Three recognition families recur from this lesson. The executor lifecycle — what shutdown refuses, what awaitTermination waits for, what isTerminated answers. The putIfAbsent recognition — the atomic compound against the two-step race, with the size-is-an-estimate honesty beside it. The lock-ordering question — spotting the two paths that take the same locks in opposite orders. Add the Future census — what submit returns and when get returns — and the fail-fast echo — which map throws under concurrent iteration and which never does. These are drills, not trivia: each one is a production bug wearing an exam mask.',
  },
  {
    kind: 'para',
    text: 'That closes the chapter’s arc. The broken counter taught atomicity; the memory model taught visibility; the immutable answer taught the design escape; and the executor craft taught the club to run its work through a pool it never has to manage, behind collections that guard themselves. Chapter 8 — The Effective Craft — cashes all of it: the creation idioms that produce immutable carriers safely, the equals and hashCode discipline deepened, the immutability playbook of 7.3 turned into a daily habit, and a final census of the pitfalls that collect careless programs. The two desks close for the season; the craft opens.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club builds its pool with newFixedThreadPool(2) and submits a Callable that computes a trip cost. What does the call to submit hand back, and when?',
        options: [
          'The computed cost itself — submit runs the Callable on the calling desk and returns its value synchronously',
          'Nothing at all — submit is a void door; the pool logs the result internally for later',
          'A new Thread object, already started, which the club must join by hand',
          'A Future — the receipt for the in-flight result, handed back immediately, before the cost exists',
          'An Optional holding the cost, empty while the pool is busy',
        ],
        answer: 3,
        explain:
          'The Future census is pinned: submit returns at once, before the work has run, and what it returns is the Future — the receipt for an answer that does not exist yet, collected later through get(). Option 0 describes the synchronous world — if submit ran the work on the calling desk there would be no concurrency to buy, and the whole point of the receipt is that the desk does not wait. Option 1 confuses submit with execute, the plain fire-and-forget door that returns void. Option 2 is the pre-executor world: the pool owns its threads, and the club never receives one to join. Option 4 names the wrong container — the Optional of 6.3 is the absence box, while the Future is the in-flight receipt, two contracts for two different problems.',
      },
      {
        q: 'The two desks have submitted their 2,000 tasks and the committee calls shutdown() on the pool. What is the pinned effect?',
        options: [
          'New submissions are refused, but every already-submitted task — running or queued — still runs to completion',
          'Every queued task is cancelled at once and the running tasks are interrupted mid-flight',
          'The pool keeps accepting work; shutdown merely records a preference to close later',
          'The call blocks until all 2,000 tasks finish, then returns — making awaitTermination redundant',
          'The program refuses to compile: shutdown may only be called after awaitTermination',
        ],
        answer: 0,
        explain:
          'The lifecycle census is pinned: shutdown is the graceful door — it refuses all new work, turning a late submit away with a RejectedExecutionException, while every submitted task, running or queued, completes. Option 1 describes shutdownNow, the abrupt door that cancels the un-started — a different tool for a different day. Option 2 understates the state change: after shutdown the pool is closing, and the refusal at the door is real, not a recorded preference. Option 3 swaps the two calls — shutdown returns immediately, and the waiting is exactly what awaitTermination exists to do, which is why the pinned discipline is the pair in order. Option 4 invents a rule with the order backwards; the pinned order is shutdown first, then awaitTermination.',
      },
      {
        q: 'Two desks race to register the same trail fee. On a plain HashMap each runs containsKey, then put. What does putIfAbsent on a ConcurrentHashMap promise that the two-step door cannot?',
        options: [
          'It locks the entire map for the whole call, so no other desk can even read while it runs',
          'The check-and-put happens as ONE atomic compound — if the key is absent it is installed exactly once, the promise the two-step door cannot make',
          'It retries the whole map copy until no other desk has written, then installs the value',
          'It guarantees size() returns the exact entry count even while both desks are writing',
          'It throws ConcurrentModificationException when another desk writes between the check and the put',
        ],
        answer: 1,
        explain:
          'The putIfAbsent census is pinned: the compound is one indivisible step — check whether the key is present and install it if not — so exactly one claim lands, while the same two calls made separately leave a window between the check and the put in which another desk can act. Option 0 is the opposite of the striped design: the whole point is that there is no full-table lock, and get is lock-free. Option 2 invents a copy-and-retry protocol that exists nowhere in the door. Option 3 contradicts the honesty pin — size is an ESTIMATE under concurrency, not an exact census. Option 4 prices the wrong map: the concurrent map never throws the fail-fast exception, because its iteration is weakly consistent.',
      },
      {
        q: 'Desk one takes the roster lock and then the ledger lock; desk two takes the ledger lock and then the roster lock. With unlucky timing, what happens — and what is the fix?',
        options: [
          'Nothing bad — mutual exclusion keeps the two desks politely serialised, so one waits its turn and both finish',
          'Each desk holds one lock and waits forever for the other — the deadlock; the fix is the all-or-nothing rule: every desk takes the two locks in one agreed order',
          'The JVM detects the cycle, chooses a victim desk and aborts it, the way a database server aborts a deadlocked transaction',
          'The second synchronized block throws IllegalStateException, so the desks cannot stay deadlocked for long',
          'The desks deadlock only when the pool has more than two workers; two workers can never close a cycle',
        ],
        answer: 1,
        explain:
          'The deadlock warning is pinned: with the two opposite orders and unlucky timing, each desk holds one monitor and blocks forever waiting for the other — neither moves, neither throws — and the fix is one fixed lock order, taken by every desk without exception. Option 0 mistakes the mechanism for the cure: mutual exclusion is exactly what lets each desk KEEP its lock while it waits, which is how the cycle closes. Option 2 credits the JVM with a rescue it does not perform — no detection, no victim, no recovery, only a restart. Option 3 invents an exception; the deadlock is silent, which is precisely what makes it dangerous. Option 4 miscounts: two threads and two locks are all a cycle needs, and the pool size has nothing to do with the monitors.',
      },
      {
        q: 'The pool of 2 computes the two pinned costs in parallel: the Kalsubai DayTrip — fee 500, 12 seats — and the Harishchandragad Expedition — fee 450, 10 seats, plus the 2,500 expedition base. What merged census do the two receipts carry to the fold?',
        options: [
          '10,500 — the DayTrip arithmetic applied to both: 500 × 12 and 450 × 10, the base forgotten',
          '12,900 — the seats swapped between the trails: 500 × 10 and 450 × 12, plus the base',
          '15,500 — the base charged to both trips: 500 × 12 + 2,500 and 450 × 10 + 2,500',
          '10,000 — Rajgad’s fee 400 charged for the second trip: 500 × 12 and 400 × 10',
          '13,000 — 500 × 12 is 6,000, 450 × 10 + 2,500 is 7,000, and the merged census folds 6,000 + 7,000',
        ],
        answer: 4,
        explain:
          'The two-callable walk is pinned: the DayTrip is fee times seats, 500 × 12 = 6,000; the Expedition is fee times seats plus the base, 450 × 10 + 2,500 = 7,000; and the merged census is 6,000 + 7,000 = 13,000. Option 0 forgets the 2,500 base — 6,000 + 4,500 = 10,500, the DayTrip arithmetic forced onto an Expedition. Option 1 swaps the seats, 5,000 + 5,400 + 2,500 = 12,900 — plausible arithmetic over the wrong inputs. Option 2 double-charges the base, 8,500 + 7,000 = 15,500 — the Expedition surcharge paid twice. Option 3 substitutes Rajgad’s pinned fee 400 for Harishchandragad’s 450, landing 6,000 + 4,000 = 10,000 — the right shape over the wrong trail.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Route the pinned two-callable walk through the pool of 2 and predict every number the program prints: what each receipt carries, and the merged census.',
            solution: [
              'Take the two pinned trips: the Kalsubai DayTrip — fee 500, 12 seats, the fee-times-seats arithmetic — and the Harishchandragad Expedition — fee 450, 10 seats, plus the 2,500 expedition base from ch. 4.',
              'So, wrap each cost as a Callable of Integer and submit both to the pool built with newFixedThreadPool(2): two workers, two tasks, and each submit hands back its Future receipt at once, before either cost exists.',
              'Now, the workers compute in parallel: the Kalsubai call runs 500 × 12 and the Harishchandragad call runs 450 × 10 + 2,500 — neither desk waits for the other’s arithmetic, and each receipt is honoured the moment its own answer exists.',
              'Check the arithmetic cold: 500 × 12 is 6,000, and 450 × 10 + 2,500 is 4,500 + 2,500 = 7,000 — the DayTrip and Expedition censuses exactly as ch. 4 pinned them.',
              'Hence the merged fold: get() on the first receipt hands back 6,000, get() on the second hands back 7,000, and the printed merged census is 6,000 + 7,000 = 13,000.',
            ],
            answer:
              'The Kalsubai receipt carries 6,000, the Harishchandragad receipt carries 7,000, and the merged census prints 13,000.',
          },
          {
            q: 'The 2,000-task drain: each of the two desks submits 1,000 tasks to the open pool of 2, then the committee calls shutdown — and one late task arrives after the close. Predict what the workers do, what happens to the late task, and the order the finishes arrive in.',
            solution: [
              'Take the census: 1,000 tasks from each desk, 2,000 tasks total, and a pool built with newFixedThreadPool(2) — two workers and one submission queue.',
              'So, at any instant at most two tasks run; the other 1,998 wait in the queue, and each worker takes the next task the moment it finishes one — the pool owns the pacing, and the desks do not steer it.',
              'Now, shutdown closes the door: every one of the 2,000 already-submitted tasks still runs to completion — the graceful close — but the late arrival is refused at the door with a RejectedExecutionException, because shutdown accepts no new work.',
              'Check the order: the pool drains in order of completion, not submission — a fast task submitted late finishes before a slow task submitted early, and no arrival order is promised at all.',
              'Hence the close itself: awaitTermination waits out the drain, isTerminated turns true only when the last of the 2,000 has finished, and the pool retires its own two workers — the Executor owned the lifecycle throughout.',
            ],
            answer:
              'At most 2 run at a time; all 2,000 submitted tasks complete; the late task is rejected; the finishes arrive in completion order, never submission order.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The trip-lead claim: two desks race to claim the weekend’s Kalsubai lead slot. Desk one runs the two-step door on a plain HashMap — containsKey, then put; desk two runs the very same two steps a moment later. Walk the unlucky interleaving, then walk the same race through putIfAbsent on the concurrent ledger, and name the promise only the second door can make.',
            solution: [
              'Take the race: both desks aim at the same key — the Kalsubai lead slot — and the plain HashMap door is two steps: check whether the key is absent, then put.',
              'So, the unlucky interleaving: desk one checks and sees absent; before it puts, desk two checks and also sees absent; now both desks put — desk one’s claim lands, then desk two’s put silently overwrites it, and the first claim is lost with no exception and no warning.',
              'Now, the atomic compound: putIfAbsent on the ConcurrentHashMap checks and installs in ONE indivisible step — desk one’s call finds the key absent and installs its claim; desk two’s call, whenever it runs, finds the key present and leaves it untouched.',
              'Check the extra honesty: putIfAbsent hands back the value already present when the key exists — the losing desk reads the winner’s name instead of overwriting it, so the race resolves to exactly one claim.',
              'Hence the promise: the check-and-put compound is atomic — the guarantee a plain HashMap cannot make even though it offers both calls — and no lock of the club’s own appears anywhere in the winning code.',
            ],
            answer:
              'The plain HashMap loses the first claim to a silent overwrite; putIfAbsent installs exactly one claim and tells the loser — the atomic compound is the promise.',
            figures: [
              {
                caption:
                  'The putIfAbsent walk. Left: the plain HashMap two-step — both desks check and see absent, both put, and the later put silently overwrites the first claim. Right: the ConcurrentHashMap compound — one atomic check-and-put, the first claim lands, the second desk reads the winner; exactly one claim survives.',
                svg: jav74PutIfAbsentSvg(),
              },
            ],
          },
          {
            q: 'The deadlock walk: the roster lock and the ledger lock. Desk one takes the roster first and then the ledger; desk two takes the ledger first and then the roster. Name the unlucky timing, what each desk holds and waits for, why the JVM never rescues the pair, and the all-or-nothing fix.',
            solution: [
              'Take the two locks as pinned: the roster’s monitor and the ledger’s monitor, both needed by both desks for the season’s reconciliation.',
              'So, the unlucky timing: desk one acquires the roster lock and, in the same breath, desk two acquires the ledger lock; now desk one reaches for the ledger — held by desk two — and blocks, while desk two reaches for the roster — held by desk one — and blocks too.',
              'Now, the verdict: each desk holds one lock and waits forever for the other; neither moves, neither throws, no error is printed — the cycle is closed and both workers stand still for as long as the program lives.',
              'Check the platform’s honesty: the JVM does not detect the cycle and does not pick a victim — unlike a database server, which aborts one deadlocked transaction — so the only rescue is to restart the program.',
              'Hence the fix, all-or-nothing: every desk that needs both locks takes them in ONE agreed order — roster first, ledger second, everywhere in the program — and the cycle can never close.',
            ],
            answer:
              'Each desk holds one lock and waits forever for the other, silently; the JVM neither detects nor rescues; the fix is one fixed global lock order, taken by every desk without exception.',
            figures: [
              {
                caption:
                  'The deadlock diamond. Desk A holds the roster lock and waits for the ledger; desk B holds the ledger lock and waits for the roster — each holds one, each waits, neither moves. The strip names the fix: one agreed lock order, taken by every desk.',
                svg: jav74DeadlockSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The fail-fast echo: one desk iterates the trail-fee map — Kalsubai 500, Harishchandragad 450, Rajgad 400 — while the other desk writes a new fee into it. Predict the plain HashMap’s behaviour, the ConcurrentHashMap’s behaviour, and what Collections.synchronizedMap would still demand of the iterating desk.',
            solution: [
              'Take the map as pinned: three trails and their fees — Kalsubai 500, Harishchandragad 450, Rajgad 400 — being walked by one desk’s iterator while the other desk adds a fourth entry.',
              'So, the plain HashMap: the iterator is fail-fast by 6.1’s contract — the structural write bumps the modification count, and the iterator’s very next step throws ConcurrentModificationException, loudly, mid-walk.',
              'Now, the ConcurrentHashMap under the same race: no throw — its iterators are weakly consistent, so the walk may or may not see the new entry, but it never returns an entry twice and never raises the fail-fast exception.',
              'Check the legacy door: Collections.synchronizedMap locks every individual call, so each get and put is safe alone — but iteration is a compound, so the iterating desk must still wrap the whole loop in a synchronized block on the map, or the fail-fast exception returns.',
              'Hence the census: throw on the plain map, quiet consistency on the striped map, and a manual synchronized block on the legacy wrapper — the concurrent classes are the modern answer, priced by exactly this race.',
            ],
            answer:
              'The plain HashMap throws ConcurrentModificationException; the ConcurrentHashMap iterates weakly consistently without throwing; the synchronized wrapper still needs the manual synchronized block around the iteration.',
          },
          {
            q: 'The compositional doorstep: route the same two pinned costs through CompletableFuture — the day trip started with supplyAsync, the expedition started with supplyAsync and then mapped with thenApply to add the 2,500 base, and the two futures merged with thenCombine. Predict the merged census, and name the stream-pipeline stages the two composition doors echo.',
            solution: [
              'Take the two costs as pinned: the Kalsubai DayTrip 500 × 12 and the Harishchandragad Expedition 450 × 10 plus the 2,500 base — the same two callables the pool walked earlier in the lesson.',
              'So, supplyAsync starts each computation on the pool and hands back a CompletableFuture at once: the day-trip future will hold 500 × 12, and the expedition future starts as 450 × 10 — neither thread blocks, and neither value exists yet.',
              'Now, thenApply is the map door: it returns a new future holding the function of the first — here, the function that adds the 2,500 base — so the mapped future will hold 4,500 + 2,500 = 7,000, arranged without any thread waiting.',
              'Check thenCombine, the merge door: given both futures and a summing function, it returns a future holding 6,000 + 7,000 — the compositional census, collected once at the end.',
              'Hence the echo: thenApply maps like the stream pipeline’s map stage and thenCombine folds two answers like a terminal merge — 6.2’s source-stage-stage-terminal shape reborn on the asynchronous stage, with the merged census printing 13,000.',
            ],
            answer:
              'The merged census is 13,000 — thenApply echoes the pipeline’s map stage, thenCombine the terminal merge.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 7R part part-jav7R-a.ts
// ---------------------------------------------------------------------------

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part A (first third).
// Body Figure 1: THE UNIT CONCEPT MAP — the four content seats as
// stations (the broken counter → the memory contract → the immutable
// answer → the executor craft), with the unit’s two emblems beneath:
// the lost-update walk and the two Futures. Every number is the pinned
// census of pins-jav7.txt (PIN E + the PIN A/B/C/D rows).
// =====================================================================

function jav7RMapSvg(): string {
  const stations = [
    {
      chip: '7.1', title: 'The Broken Counter',
      law1: 'two desks · one shared counter',
      law2: 'counter++ — read · add · write',
      w1: 'the tiny walk 41 → 42 / 42',
      w2: 'lock 2,000 · CAS 2,000 · volatile',
    },
    {
      chip: '7.2', title: 'The Memory Contract',
      law1: 'the JMM — the reads/writes law',
      law2: 'five happens-before rules',
      w1: 'the half-built publication',
      w2: 'the final-field guarantee',
    },
    {
      chip: '7.3', title: 'The Immutable Answer',
      law1: 'state that cannot change',
      law2: 'cannot race — no locks needed',
      w1: 'the recipe · the four doors',
      w2: 'the 2,000-row lock-free merge',
    },
    {
      chip: '7.4', title: 'The Executor Craft',
      law1: 'tasks, not threads',
      law2: 'the pool of 2 · the Futures',
      w1: '6,000 + 7,000 = 13,000',
      w2: 'the concurrent census',
    },
  ]
  const xs = [36, 288, 540, 792]
  let s = '<svg viewBox="0 0 1092 392" role="img" aria-label="Unit 7 concept map: four stations on one trail. Station 7.1 The Broken Counter — two desks, one shared counter; counter++ is read, add, write; the tiny walk 41 → 42 / 42; the lock 2,000, the CAS 2,000, volatile visibility without atomicity. Station 7.2 The Memory Contract — the JMM, the law of reads and writes; five happens-before rules; the half-built publication; the final-field guarantee. Station 7.3 The Immutable Answer — state that cannot change cannot race, no locks needed; the recipe and the four doors; the 2,000-row lock-free merge. Station 7.4 The Executor Craft — tasks, not threads; the pool of 2 and the Futures; 6,000 + 7,000 = 13,000; the concurrent census. Below stand the unit’s two emblems: the lost-update walk — both desks read 41, desk A writes 42, desk B writes 42, the counter holds 42 with one sign-up lost and the honest 43 never arriving, the silent wrong number — and the two Futures — the pool of 2 with two callables, the Kalsubai DayTrip 500 × 12 carrying the Future 6,000, the Harishchandragad Expedition 450 × 10 + 2,500 carrying the Future 7,000, the merged census 13,000. The trail continues to chapter 8.">'
  s += '<defs><marker id="j7rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="44" font-size="12" fill="#64748b">the unit spine — the hazard, the contract, the escape, the machinery</text>'
  s += '<text x="1052" y="120" font-size="12" fill="#64748b" text-anchor="middle">to ch.8</text>'
  s += '<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="130" r="3" fill="#94a3b8"/>'
  s += '<line x1="1032" y1="130" x2="1072" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j7rMapArr)"/>'
  for (let i = 0; i < 3; i++) {
    s += `<line x1="${xs[i] + 240}" y1="130" x2="${xs[i] + 250}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j7rMapArr)"/>`
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    s += `<rect x="${x}" y="64" width="236" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="72" width="44" height="18" rx="5" fill="#2563eb"/>`
    s += `<text x="${x + 32}" y="85" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`
    s += `<text x="${x + 62}" y="86" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`
    s += `<text x="${x + 10}" y="112" font-size="12" fill="#334155">${st.law1}</text>`
    s += `<text x="${x + 10}" y="129" font-size="12" fill="#334155">${st.law2}</text>`
    s += `<line x1="${x + 10}" y1="140" x2="${x + 226}" y2="140" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`
    s += `<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`
  })
  // emblem 1 — the lost-update walk
  s += '<rect x="36" y="216" width="508" height="156" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="52" y="240" font-size="13" fill="#1e293b" font-weight="700">emblem 1 — the lost-update walk, asked cold</text>'
  s += '<text x="52" y="264" font-size="12" fill="#334155">both desks read 41 — the same value, twice</text>'
  s += '<text x="52" y="286" font-size="12" fill="#334155">desk A writes 42 · desk B writes 42</text>'
  s += '<text x="52" y="308" font-size="12" fill="#334155">the counter holds 42 — one sign-up lost</text>'
  s += '<text x="52" y="332" font-size="12" fill="#334155">the honest</text>'
  s += '<text x="114" y="332" font-size="12" fill="#dc2626" font-weight="700">43</text>'
  s += '<line x1="112" y1="328" x2="130" y2="328" stroke="#dc2626" stroke-width="1.5"/>'
  s += '<text x="134" y="332" font-size="12" fill="#334155">— never arrives</text>'
  s += '<text x="52" y="354" font-size="12" fill="#64748b">the silent wrong number — no exception, no warning</text>'
  // emblem 2 — the two futures
  s += '<rect x="572" y="216" width="484" height="156" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="588" y="240" font-size="13" fill="#1e293b" font-weight="700">emblem 2 — the two Futures, one merge</text>'
  s += '<text x="588" y="264" font-size="12" fill="#334155">the pool of 2 — two callables, submitted</text>'
  s += '<text x="588" y="286" font-size="12" fill="#334155">Kalsubai DayTrip — 500 × 12 → the Future 6,000</text>'
  s += '<text x="588" y="308" font-size="12" fill="#334155">Harishchandragad — 450 × 10 + 2,500 → 7,000</text>'
  s += '<rect x="588" y="322" width="452" height="36" rx="6" fill="#059669"/>'
  s += '<text x="814" y="345" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">the merged census — 6,000 + 7,000 = 13,000</text>'
  s += '</g></svg>'
  return s
}

export const blocks7Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Five Lessons, One Arc',
  },
  {
    kind: 'para',
    text: 'Chapter seven closes here. Four content lessons plus this review make five, and together they answer the one question a growing program cannot dodge: what may happen when two hands touch the same state at once? Lesson 7.1 priced the question on a broken counter and found two distinct failures — an update lost in flight, and a write never seen. Lesson 7.2 named the contract underneath: the Java Memory Model, whose happens-before rules say which reads may see which writes. Lesson 7.3 found the design escape: state that cannot change cannot race, and the unit learned to publish it safely. Lesson 7.4 built the machinery: the executor that owns the thread lifecycle, the Futures that carry results home, and the concurrent collections that make the census thread-safe.',
  },
  {
    kind: 'para',
    text: 'The unit’s numbers all belong to one world, recited once more before they are spent. The Sahyadri Trek Club — Pune, founded 2016, club year 2026 — carries five members: Asha, Bala, Chetan, Divya and Esha. The season walks three trails at three day fees: Kalsubai at 500 rupees, Harishchandragad at 450, and Rajgad at 400. And the club year opens with the unit’s founding image: two registration desks — two threads — sharing ONE sign-up counter, each desk stamping its own sign-ups while the other stamps beside it. Every census below — the broken counter, the happens-before rules, the immutable merge, the pooled trips — is these desks and these trails, priced again in the unit’s vocabulary.',
  },
  {
    kind: 'table',
    caption: 'The season’s three trails — the fee census the unit’s arithmetic rides, pinned at the door.',
    head: ['Trail', 'Day fee (rupees)', 'The unit’s pinned walk'],
    rows: [
      ['Kalsubai', '500', 'the DayTrip — 500 × 12 = 6,000, carried home by a Future'],
      ['Harishchandragad', '450', 'the Expedition — 450 × 10 + 2,500 = 7,000, the second Future'],
      ['Rajgad', '400', 'the short trail — the fee pinned for the ledger’s census'],
    ],
  },
  {
    kind: 'para',
    text: 'Lesson 7.1 owned the break itself. Each desk stamps 1,000 sign-ups, so the honest total is 2,000 — and the naive counter++ reports FEWER than 2,000, with no fixed broken number existing: the count varies from run to run, and that variance is the lesson, because it proves the failure rides the scheduler rather than the code. The atomicity census explains why: counter++ is THREE operations — read the value, add one, write it back — and between any two of them the other desk may interleave. The tiny lost-update walk pinned the mechanism: both desks read 41; desk A writes 42; desk B writes 42; the counter holds 42 though two sign-ups happened past 41 — one registration lost, the honest 43 never arriving. And the loss is SILENT: no exception, no warning, just a wrong number — the 5.1 exceptions at least announced themselves; this failure does not.',
  },
  {
    kind: 'para',
    text: 'The same lesson priced the repairs and the near-miss. The thread census came first: the Thread object, the Runnable contract — the one-abstract-method echo from 4.2 — and the start() versus run() verdict, where run is an ordinary call and start alone creates the concurrency. The lock door: synchronized, the intrinsic lock, one lock per object — a desk holding the lock excludes the other entirely, and the serialised total is 2,000 EXACT every run. The CAS door: AtomicLong riding compare-and-swap, the hardware conditional write, landing the same 2,000 exact without any lock. The visibility lesson then darkened the picture: a write by one desk may sit un-seen by the other — caching, thread-local copies — so the volatile verdict had to be learned precisely: volatile guarantees visibility and ordering for the marked field, every read seeing the latest write, but NEVER atomicity for compound operations; volatile counter++ still breaks. The stop-flag walk priced it: without volatile, the closing desk’s false may never be seen and the loop never ends. Effective Java item 78 named the whole discipline in one sentence: synchronize access to shared mutable data — not synchronizing is not an optimisation, it is a bug.',
  },
  {
    kind: 'table',
    caption: 'The counter bench — four doors on one shared field, each with its verdict.',
    head: ['The door', 'What it promises', 'The verdict on counter++'],
    rows: [
      ['plain counter++', 'nothing — three separate steps', 'fewer than 2,000; the number varies run to run'],
      ['synchronized', 'mutual exclusion — the intrinsic lock', '2,000 exact, every run'],
      ['AtomicLong — CAS', 'the hardware conditional write', '2,000 exact, with no lock held'],
      ['volatile', 'visibility and ordering only', 'the compound ++ still breaks — atomicity never'],
    ],
  },
  {
    kind: 'para',
    text: 'Lesson 7.2 owned the contract. The Java Memory Model is the rulebook that says which reads may see which writes; without it the compiler and the CPU may reorder freely and the program has no promises — the single-threaded illusion is preserved while the multi-threaded program sees through it. The happens-before census counted five rules, and the piggy-back rule chains them — A before B and B before C gives A before C — so the safe path is transitive. On those rules the data race was defined: two conflicting accesses, at least one a write, unordered by happens-before — a correctly synchronised program has none. The publication walk darkened it again: an object published through a non-volatile, non-synchronised field may be seen HALF-BUILT — the default of a field observed before the constructor ran — which the JMM terms an improperly published object. The final-field guarantee answered for the immutable future: a properly constructed object with final fields is seen with its final fields set, even through a data race on the publication — the ground 7.3 stood on. The unlock-carries-all ledger priced the craft: desk A completes the batch inside the lock and releases, desk B acquires the same lock, and the unlock-lock edge carries EVERYTHING desk A did before the release.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Program order — within one thread, each action happens-before every action that follows it in that thread’s code.',
      'Monitor unlock → lock — an unlock of a monitor happens-before every subsequent lock of the same monitor.',
      'Volatile write → read — a write of a volatile field happens-before every subsequent read of that field.',
      'Thread start — Thread.start happens-before every action in the started thread.',
      'Join — every action in a thread happens-before the join that returns.',
    ],
  },
  {
    kind: 'para',
    text: 'Lesson 7.3 owned the escape. The immutable verdict: an object whose state cannot change after construction is thread-safe by construction — no locks needed, no races possible, every desk reading the same truth forever. The recipe census gave the four rules: no setters; all fields final; the class final or the constructors private with factories; defensive copies for any mutable interior. The ledger walk used a final List wrapped at construction — List.of, since Java 9 — with the three trails pinned as an immutable roster; the record cash from 3.3 made the same point by design, all components final and no setters even expressible. The local-variable verdict freed the desk’s own notepad: locals and parameters are never shared, so no visibility problem and no race can touch them. The safe-publication census counted the four doors — the static initializer, the volatile field, the final field correctly constructed, and the lock-guarded field. The this-escape warned the other way: publishing this from inside the constructor leaks a half-built object — the desk stamping the ledger before the ink dries, the listener-registration-in-constructor the classic bug. The three treatments closed the seat: confine the state, guard it, or remove it — the best is the third — and the snapshot walk proved it: each desk builds its own 1,000-row immutable batch, publishes once, and the merge is a fresh immutable of 2,000 rows, no lock anywhere.',
  },
  {
    kind: 'para',
    text: 'Lesson 7.4 owned the machinery. The executor verdict: tasks, not threads — the Executor owns the lifecycle, the club submits registrations, and the task census splits Runnable the fire-and-forget from Callable the value-returning. The pool census pinned newFixedThreadPool(2) — two desks, two workers — with submit and invokeAll the doors, and the lifecycle discipline behind them: submit while open, shutdown refusing new work, awaitTermination the honest close, isTerminated the all-done verdict. The Future census: submit returns a Future, the receipt for an in-flight result, and get() blocks until the answer exists — the two-callable walk priced it, with the Kalsubai DayTrip at 500 × 12 = 6,000 and the Harishchandragad Expedition at 450 × 10 + 2,500 = 7,000 arriving as two Futures and the merged census 13,000. The deadlock warning priced the one catastrophe: two locks taken in opposite orders — each desk holds one, each waits for the other, neither moves; the rule is all-or-nothing lock ordering. The concurrent census counted three collections: ConcurrentHashMap, the lock-striped map whose get is lock-free, whose putIfAbsent is the atomic compound a plain HashMap cannot promise, and whose size is an ESTIMATE under concurrency; CopyOnWriteArrayList, the subscriber list where mutations copy and readers never lock; and BlockingQueue, the registration queue handing work from desk to desk through offer, poll and take. The fail-fast echo returned from 6.1 — the plain HashMap iterated while written throws ConcurrentModificationException, while the ConcurrentHashMap iterates without throwing — the legacy door Collections.synchronizedMap was named and set aside, CompletableFuture was named with its thenApply and thenCombine, and the virtual doorstep stood at the end: Java 21, the LTS release, Thread.ofVirtual and the millions-of-light-threads direction of the platform.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'Ask what may happen when two hands touch one counter — the whole unit is the answer. The atomicity census says an update can be lost in flight; the memory model says a write can go un-seen; the lock and the CAS door make the update whole; the five rules restore the order; immutability removes the question; the executor runs it all without the club hiring threads. Every exam question in this unit is one of those clauses wearing a costume.',
  },
  {
    kind: 'equation',
    latex: '500 \\times 12 + 450 \\times 10 + 2500 = 6000 + 7000 = 13000',
    note: 'The unit’s arithmetic emblem: two callables on the pool of 2, two receipts carried home — the Kalsubai DayTrip 6,000 and the Harishchandragad Expedition 7,000 — merged into the 13,000 census.',
  },
  {
    kind: 'algorithm',
    title: 'The unit in one program — the break, the doors, the merge',
    lines: [
      { code: 'class SeasonCounter {', note: '7.1 — one shared field, every door priced on it.' },
      { code: '  private long broken = 0;', note: 'The broken counter: two desks, 1,000 sign-ups each, the honest 2,000.' },
      { code: '  void signBroken() { broken++; }', note: 'THREE operations — read, add, write — and the other desk may interleave between any two: the total lands under 2,000, varying run to run.' },
      { code: '  private long guarded = 0;', note: 'The lock door’s field.' },
      { code: '  synchronized void signGuarded() { guarded++; }', note: 'The intrinsic lock, one per object — mutual exclusion, the serialised total 2,000 exact.' },
      { code: '  private final AtomicLong atomic = new AtomicLong(0);', note: 'The CAS door — AtomicLong riding compare-and-swap, the hardware conditional write.' },
      { code: '  void signAtomic() { atomic.incrementAndGet(); }', note: 'The same 2,000 exact, with no lock held — the lock-free door.' },
      { code: '  private volatile boolean open = true;', note: 'The visibility door — the stop-flag, where a single write must be seen.' },
      { code: '  void close() { open = false; }', note: 'With volatile, the closing desk’s false is seen and the loop ends promptly; without it, the loop may run forever on the stale true.' },
      { code: '}', note: '7.2 stands underneath: the unlock happens-before the next lock, the volatile write before the read — the five rules legitimise every promise above.' },
      { code: 'record Trail(String name, int fee) { }', note: '7.3 — the record from 3.3: all components final, no setters by design, the immutable carrier published safely anywhere.' },
      { code: 'Trail kalsubai = new Trail("Kalsubai", 500);', note: 'The trail roster as records — Kalsubai 500, Harishchandragad 450, Rajgad 400 — no mutation doors anywhere.' },
      { code: 'ExecutorService pool = Executors.newFixedThreadPool(2);', note: '7.4 — the pool of 2: tasks, not threads; the Executor owns the lifecycle.' },
      { code: 'Future<Integer> dayTrip = pool.submit(() -> 500 * 12);', note: 'The Kalsubai DayTrip — a Callable, and the Future is its receipt: get() blocks until 6,000 exists.' },
      { code: 'Future<Integer> expedition = pool.submit(() -> 450 * 10 + 2500);', note: 'The Harishchandragad Expedition — 450 × 10 + 2,500, and the second receipt carries 7,000.' },
      { code: 'System.out.println(dayTrip.get() + expedition.get());', note: 'The merged census — both Futures honoured, the one printed line of the unit’s arithmetic.' },
      { code: 'pool.shutdown();', note: 'The discipline: shutdown refuses new work, then the honest close follows.' },
      { code: 'pool.awaitTermination(1, TimeUnit.MINUTES);', note: 'awaitTermination waits it out; isTerminated is the all-done verdict — the pool drains in order of completion, not submission.' },
    ],
    note: 'Four seats in one walk: the field and its doors, the contract underneath them, the immutable record that needs none of it, and the pool of 2 that runs the season’s arithmetic to the 13,000 merge. Every number is pinned — the honest 2,000, the volatile verdict, the fees 500 and 450, the merge 13,000.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting the census is not owning it. The first temptation: believing volatile makes the counter thread-safe — volatile buys visibility and ordering, never atomicity, and volatile counter++ loses updates exactly as the plain one does. The second: believing the broken counter prints one fixed wrong number — the honesty pin says no fixed broken number exists; the count varies run to run, and the variance itself is the evidence that the scheduler, not the code, chooses the interleaving. The third: believing an immutable object is automatically safe in every handoff — the object is safe, but the publication may still be racy, which is exactly why the four doors exist; the final-field guarantee is the one comfort, and it covers only the final fields. Each temptation collapses an active law into a slogan, and the exam tests the law, not the slogan.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'unit census', def: 'The recital of a unit’s lessons as one counted list — here 4 content seats plus this review, on the arc the broken counter → the memory contract → the immutable answer → the executor craft.' },
      { term: 'atomicity census', def: 'The three-step verdict: counter++ is read, add, write — three operations, between any two of which another thread may interleave.' },
      { term: 'happens-before', def: 'The memory model’s ordering relation, counted in five rules — program order, unlock-lock, volatile write-read, start, join — and chained transitively by the piggy-back rule.' },
      { term: 'data race', def: 'Two conflicting accesses, at least one a write, to the same variable, unordered by happens-before; a correctly synchronised program has none.' },
      { term: 'safe publication', def: 'The guaranteed handoff of an object from one thread to another, through one of the four doors: the static initializer, a volatile field, a final field correctly constructed, a lock-guarded field.' },
      { term: 'executor service', def: 'The machinery that owns the thread lifecycle — tasks, not threads: the pool of 2 runs the submitted callables and hands back Futures.' },
      { term: 'concurrent census', def: 'The three collections built for many hands — ConcurrentHashMap the striped map, CopyOnWriteArrayList the copying list, BlockingQueue the handing queue.' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the concurrency journey station by station',
    steps: [
      'Take the journey as the desks open the season — out loud, without reopening the lessons — and hold every number to the pins.',
      'So, station one is the break (7.1): two desks sharing one counter, each stamping 1,000 of the honest 2,000 — and counter++ is three operations, so the tiny walk had both desks read 41 and both write 42, the honest 43 never arriving, the wrong number silent. The lock door and the CAS door each landed 2,000 exact, and the volatile verdict separated visibility from atomicity while the stop-flag warned what un-seen means.',
      'Now, station two is the contract (7.2): the JMM says which reads may see which writes; the five happens-before rules — program order, unlock-lock, volatile write-read, start, join — chain by the piggy-back; the data race is two conflicting accesses unordered by the relation; and the improperly published object may be seen half-built, though final fields keep their guarantee.',
      'Now, station three is the escape (7.3): the recipe — no setters, all fields final, the class final, defensive copies; the four publication doors; the this-escape named; and the 2,000-row snapshot merge proving that two 1,000-row immutables need no lock to become one truth.',
      'Check station four, the machinery (7.4): the pool of 2 ran two callables — 500 × 12 = 6,000 and 450 × 10 + 2,500 = 7,000 — the two Futures merging to 13,000; the shutdown discipline closed the pool; and the concurrent census made the ledger, the list and the queue safe under many hands, with the Java 21 doorstep standing at the end.',
      'Hence the retell holds: four stations, one census — and any number that would not come back from memory names the lesson to reopen.',
    ],
    answer: 'One arc: the break priced on 41 → 42 against the honest 43, the contract in five rules, the escape in a 2,000-row lock-free merge, the machinery in a 13,000 merge of two Futures — witnessed end to end by the pins.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 7 concept map: the four content seats as stations on one trail — the broken counter, the memory contract, the immutable answer, the executor craft — each with its one-line law and its pinned witnesses. Beneath, the unit’s two emblems: the lost-update walk (both desks reading 41, both writing 42, the honest 43 struck out — one sign-up lost, the wrong number silent) and the two Futures (the pool of 2 carrying 6,000 and 7,000 to the 13,000 merge). The trail continues to chapter 8.',
    svg: jav7RMapSvg(),
  },
]

// ---------------------------------------------------------------------------
// seat 7R part part-jav7R-b.ts
// ---------------------------------------------------------------------------

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part B (middle third).
// Body Figure 2: THE WEEK PLAN — the six-day board (one seat per day
// for four days, the map redrawn on day 5, the ch.8 doorstep on
// day 6). Every number is the pinned census of pins-jav7.txt.
// =====================================================================

function jav7RWeekSvg(): string {
  const days = [
    { chip: 'Day 1', color: '#2563eb', title: '7.1 Atomicity', d1: 'the broken counter', d2: 'the walk · the doors' },
    { chip: 'Day 2', color: '#2563eb', title: '7.2 Memory Model', d1: 'the JMM · five rules', d2: 'the race defined' },
    { chip: 'Day 3', color: '#2563eb', title: '7.3 Immutability', d1: 'the recipe · 4 doors', d2: 'the 2,000-row merge' },
    { chip: 'Day 4', color: '#2563eb', title: '7.4 Executors', d1: 'pool of 2 · Futures', d2: '6,000 + 7,000 = 13,000' },
    { chip: 'Day 5', color: '#7c3aed', title: 'Redraw the map', d1: 'eleven edges, cold', d2: 'the table checked' },
    { chip: 'Day 6', color: '#7c3aed', title: 'The doorstep', d1: 'ch.8 Effective Craft', d2: 'the census read cold' },
  ]
  const xs = [36, 208, 380, 552, 724, 896]
  let s = '<svg viewBox="0 0 1092 300" role="img" aria-label="The week plan board: Day 1 atomicity — the broken counter, the walk, the doors. Day 2 the memory model — the JMM, five rules, the race defined. Day 3 immutability — the recipe, four doors, the 2,000-row merge. Day 4 executors — the pool of 2, the Futures, 6,000 + 7,000 = 13,000. Day 5 redraw the map — eleven edges from memory, the table checked. Day 6 the doorstep — chapter 8 The Effective Craft, the census read cold. The doorstep banner: chapter 8 The Effective Craft — the creation idioms, static factories and builders; the equals and hashCode craft deepened; the immutability playbook with 7.3 cashed; the common pitfalls census; the ecosystem tour, the build tools and the test discipline named.">'
  s += '<defs><marker id="j7rWeekArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="40" font-size="12" fill="#64748b">the six-day board — four seats, one redraw, one doorstep</text>'
  xs.forEach((x, i) => {
    const d = days[i]
    s += `<rect x="${x}" y="56" width="156" height="112" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="66" width="52" height="18" rx="5" fill="${d.color}"/>`
    s += `<text x="${x + 36}" y="79" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${d.chip}</text>`
    s += `<text x="${x + 10}" y="106" font-size="13" fill="#1e293b" font-weight="700">${d.title}</text>`
    s += `<text x="${x + 10}" y="128" font-size="12" fill="#334155">${d.d1}</text>`
    s += `<text x="${x + 10}" y="146" font-size="12" fill="#334155">${d.d2}</text>`
  })
  for (let i = 0; i < 5; i++) {
    s += `<line x1="${xs[i] + 158}" y1="112" x2="${xs[i] + 169}" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#j7rWeekArr)"/>`
  }
  s += '<line x1="974" y1="172" x2="974" y2="192" stroke="#64748b" stroke-width="1.5" marker-end="url(#j7rWeekArr)"/>'
  s += '<rect x="36" y="196" width="1020" height="76" rx="8" fill="#059669"/>'
  s += '<text x="56" y="222" font-size="13" fill="#ffffff" font-weight="700">the doorstep — chapter 8 · The Effective Craft</text>'
  s += '<text x="56" y="244" font-size="12" fill="#ffffff">the creation idioms — static factories, builders · the equals and hashCode craft deepened</text>'
  s += '<text x="56" y="262" font-size="12" fill="#ffffff">the immutability playbook (7.3 cashed) · the common pitfalls census · the ecosystem tour</text>'
  s += '</g></svg>'
  return s
}

export const blocks7Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Concept Map, Edge by Edge',
  },
  {
    kind: 'para',
    text: 'The map’s first edge is the shared counter: a field born to be touched by two hands, which is the whole reason the unit exists. The second edge is the interleave — the scheduler’s freedom: a thread may be paused between ANY two steps, and that freedom is real, not hypothetical; the race window opens between the read and the write of even one increment. The borders of the map deserve naming here, because the unit does not own everything it walks through: Operating Systems owns the SCHEDULING theory — the queue, the quantum, the dispatch — and that book’s ch. 1 priced the dispatcher; this chapter owns the JAVA memory contract, so the census here never re-derives the scheduler, it only honours its freedom. Ch. 1’s platform bets are cashed at the same edge — the threads exist at all because the JVM is a platform, one runtime many programs share.',
  },
  {
    kind: 'para',
    text: 'The third edge is the atomicity break: counter++ is read, add, write — three operations — and the interleaving can land both desks on 42 past 41 with the honest 43 never arriving. The fourth edge is the visibility break, and it is a DIFFERENT failure: a write by one desk may sit un-seen by the other, through caching and thread-local copies, so the other desk loops on a stale value forever — the wrong answer arrives without a race on the counter itself. The two breaks confuse the novice because they share a symptom, a wrong number, but they need different medicine: the lock cures the interleave, and only a visibility discipline cures the un-seen write. The stop-flag walk is the visibility edge’s own emblem — the un-seen false that loops forever — and the volatile verdict is its precise cure: visible and ordered, never atomic.',
  },
  {
    kind: 'para',
    text: 'The fifth edge is the lock: synchronized, the intrinsic lock, one per object — mutual exclusion, the serialised 2,000 exact, and the unlock-lock edge that carries everything the first desk did before the release. The sixth edge is the memory model — the contract that legitimises the break: without the JMM, the compiler and the CPU may reorder freely and the caches may delay, all while the single-threaded illusion is preserved and only the multi-threaded program sees through it. The lock is the craft answer; the model is the theory that says why the craft answer is allowed to work at all. This is the honesty the exam probes: the machine is ALLOWED to do what it did to the counter, and only the contract’s rules draw the lines the craft can stand on.',
  },
  {
    kind: 'para',
    text: 'The seventh edge is the happens-before rules — the order restored: program order within a thread; unlock before the next lock of the same monitor; a volatile write before the read of that field; start before the started thread’s every action; everything in a thread before the join that returns. The eighth edge is the immutable escape, and it is the deepest one: remove the shared mutable state and there is nothing left to order — no contract needed, no locks, no races, every desk reading the same truth forever. The three treatments of shared mutable state name the whole design space — confine it, guard it, or remove it — and the best is the third, which the 2,000-row snapshot merge proved: two immutable 1,000-row batches becoming one fresh immutable truth with no lock anywhere.',
  },
  {
    kind: 'para',
    text: 'The ninth edge is safe publication, because even an immutable object must be handed over: the four doors are the static initializer, the volatile field, the final field correctly constructed, and the lock-guarded field. Beneath the third door stands the final-field guarantee from 7.2 — a properly constructed object is seen with its final fields set, even through a data race on the publication. And the this-escape guards the door’s other side: publishing this from inside the constructor leaks a half-built object — the desk stamping the ledger before the ink dries, the listener registration in the constructor the classic bug. The record cash from 3.3 rides this edge too: an immutable carrier with all components final is the object the doors were built to hand over.',
  },
  {
    kind: 'para',
    text: 'The tenth edge is the executor: tasks, not threads — the pool owns the lifecycle, the club submits registrations, and the Futures carry the results home. The eleventh edge is the concurrent collections — the census made thread-safe: the fee ledger in a ConcurrentHashMap with its lock-free get and its atomic putIfAbsent, the subscriber list in a CopyOnWriteArrayList where readers never lock, and the registration queue in a BlockingQueue handing work from desk to desk. Together the last two edges are the machinery the first nine edges earned: the hazard priced, the contract named, the escape designed — then handed to a pool of 2 that runs it without the club ever hiring a thread.',
  },
  {
    kind: 'table',
    caption: 'The map redrawn as a table — the law each seat taught, with its pinned witness.',
    head: ['Seat', 'The law it taught', 'The pinned witness'],
    rows: [
      ['7.1 The broken counter', 'An interleaved compound operation loses updates silently; visibility is its own failure', 'the tiny walk 41 → 42 / 42 · fewer than 2,000, varying run to run · the lock 2,000 · the CAS 2,000 · the volatile verdict · the stop-flag'],
      ['7.2 The memory contract', 'Which reads may see which writes — the five happens-before rules, transitively chained', 'program order · unlock-lock · volatile write-read · start · join · the data race defined · the half-built publication · the final-field guarantee'],
      ['7.3 The immutable answer', 'State that cannot change cannot race; publication is its own discipline', 'the 4-rule recipe · the four doors · the this-escape · the record cash · the 2,000-row lock-free merge'],
      ['7.4 The executor craft', 'Tasks, not threads — the pool owns the lifecycle; the collections own the shared structures', 'newFixedThreadPool(2) · 6,000 + 7,000 = 13,000 · shutdown then awaitTermination · the deadlock warning · the concurrent census · Java 21'],
      ['7.R This review', 'The census recited, the map walked, the craft drilled, the door opened', '4 + 1 lessons · the eleven edges · the six-day plan · the ch. 8 doorstep'],
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The spine, as one law',
    text: 'Shared mutable state must be ordered — by a lock, by a contract, or by removal. The lock answers one at a time; the memory model answers with the five rules that say what a read may see; immutability answers by leaving nothing to order. When an exam question looks unfamiliar, find the shared mutable state and ask which of the three answers is being priced — the question then becomes a census you already own.',
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes',
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The predict-the-output question prints a walk and demands its verdict — the interleaved counter walk and which interleavings lose the update, the happens-before rule recognition, the volatile counter verdict. The find-the-bug question plants one broken law — the this-escape, the opposite lock orders, the un-synchronised shared mutable data — and asks for the name and the repair. The recognition trivia question asks the census cold — the five rules, putIfAbsent, the three concurrent collections. The OCA and OCP registers ask exactly these shapes — the happens-before rule recognition, the data-race identification and the volatile-versus-synchronized distinction are standing OCP questions, and the executor lifecycle questions ride with them — and the three worked chains below drill one of each, cold.',
  },
  {
    kind: 'para',
    text: 'Walk the predict-the-output method first, because it is the unit’s signature. Read the shared state; read the compound operation; split it into its three steps; then enumerate the interleavings the scheduler allows and price each one — which keep the honest total and which lose the update. The bench is the tiny walk from 41: two desks, one increment each, six steps in flight. The algorithm below prints the walk’s three candidate interleavings, and the worked chain walks them cold.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — one increment each, three interleavings',
    lines: [
      { code: 'class TinyWalk {', note: 'The predict-the-output plant: two desks, one shared field, one increment each.' },
      { code: '  private int counter = 41;', note: 'Both desks will pass 41 — the tiny walk’s opening value.' },
      { code: '  void deskA() { counter++; }', note: 'THREE steps for desk A: read counter, add one, write it back.' },
      { code: '  void deskB() { counter++; }', note: 'The same three steps for desk B — and the scheduler may pause between ANY two of them.' },
      { code: '  private volatile int vCounter = 41;', note: 'The variant: the field marked volatile — visibility and ordering, never atomicity.' },
      { code: '  void signVolatile() { vCounter++; }', note: 'The volatile verdict: the ++ is still read, add, write — the crossed read loses the same update.' },
      { code: '}', note: 'The questions: what does counter hold after both desks sign, under each interleaving — and what changes, if anything, under volatile?' },
    ],
    note: 'The two questions the register asks of this snippet: first, which interleavings keep the honest 43 and which lose the update to 42; second, whether volatile changes the verdict — and the pinned answer is that it does not, because visibility is not atomicity.',
  },
  {
    kind: 'table',
    caption: 'The three interleavings of the tiny walk — two increments from 41, with the verdict each earns.',
    head: ['The interleaving', 'The six steps in order', 'The verdict'],
    rows: [
      ['I — fully serial', 'A reads 41 · A writes 42 · B reads 42 · B writes 43', 'the counter 43 — the honest walk, nothing lost'],
      ['II — the crossed read', 'A reads 41 · B reads 41 · A writes 42 · B writes 42', 'the counter 42 — one sign-up lost, desk A the victim'],
      ['III — crossed read, swapped writes', 'B reads 41 · A reads 41 · B writes 42 · A writes 42', 'the counter 42 — one sign-up lost, desk B the victim'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk an interleaved predict-the-output cold and say what is lost',
    steps: [
      'Take the snippet the exam way: read the shared state first — counter at 41, two desks signing once each — and read the compound operation second: each sign is three steps, read, add, write, and the scheduler may pause between any two of them.',
      'So, price interleaving I first: desk A runs all three steps, then desk B does — A reads 41, A writes 42, B reads 42, B writes 43 — and the counter holds the honest 43; nothing is lost, because the second read lands after the first write in the serial world.',
      'Now, price interleaving II: both desks read before either writes — A reads 41, B reads 41, A writes 42, B writes 42 — so both additions started from the same 41, both wrote 42, and the counter holds 42: one sign-up lost, the honest 43 never arriving.',
      'Check interleaving III: the same crossed read with the writes swapped — B reads 41, A reads 41, B writes 42, A writes 42 — the verdict is the same 42, only the victim changes; the loss is symmetric because the failure is the shared stale read, not which desk runs second.',
      'Hence the cold answer: the walk lands on 43 or 42 according to the interleaving — two of the three lose the update — and the variant changes nothing: volatile orders and makes visible, but the ++ is still three steps, so the crossed read loses the update under volatile exactly as without it.',
    ],
    answer: 'Interleaving I keeps the honest 43; interleavings II and III both land the counter on 42, one sign-up lost — and volatile would not save them, because visibility is not atomicity.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why the OCP loves the crossed read',
    text: 'The predict-the-output register’s favourite plant is the volatile counter — the question asks which fix makes counter++ safe, and the standing trap is the answer “volatile”. The verdict is pinned: volatile guarantees visibility and ordering for the marked field, every read seeing the latest write, but NEVER atomicity for compound operations — volatile counter++ still breaks, because the three-step census is untouched by visibility alone. The two safe doors are the lock (mutual exclusion, the serialised 2,000 exact) and the CAS class (the hardware conditional write, 2,000 exact without a lock). The volatile-versus-synchronized distinction is a standing OCP question precisely because the trap works so well.',
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit plants three bugs worth knowing cold: the this-escape — a constructor publishing this before the ink dries; the opposite lock orders — two desks each holding one lock and waiting for the other; and the un-synchronised shared mutable data — the plain field read and written by two desks with no discipline at all, the bug Effective Java item 78 names in one sentence: synchronize access to shared mutable data. The exam asks for both halves — the name of the law and the repair — and the audit below walks all three.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — three planted bugs',
    lines: [
      { code: '// bug 1 — the this-escape', note: 'The 7.3 classic: publishing this from inside the constructor.' },
      { code: 'class LedgerPanel {', note: 'A panel under construction — its fields not yet all set.' },
      { code: '  LedgerPanel(EventBus bus) {', note: 'The constructor runs while the object is still half-built.' },
      { code: '    bus.register(this);', note: 'THE BUG: this escapes before the constructor finishes — a reader on the bus may see the panel with its fields still at defaults, the improperly published object made by hand.' },
      { code: '  }', note: 'The repair: register from a factory method or a start method — never inside the constructor.' },
      { code: '}', note: 'The publication law, broken at the birth.' },
      { code: '// bug 2 — the opposite lock orders', note: 'The deadlock diamond.' },
      { code: 'void deskA() {', note: 'Desk A takes the fee ledger first.' },
      { code: '  synchronized (fees) {', note: 'The fee ledger’s monitor, held.' },
      { code: '    synchronized (signUps) { stamp(); }', note: 'The sign-up book taken second, inside it.' },
      { code: '  }', note: 'Desk A’s order: fees, then signUps.' },
      { code: '}', note: '' },
      { code: 'void deskB() {', note: 'Desk B takes them the other way round.' },
      { code: '  synchronized (signUps) {', note: 'The sign-up book first.' },
      { code: '    synchronized (fees) { stamp(); }', note: 'THE BUG: each desk can hold one lock and wait forever for the other — the deadlock diamond, neither moves. The repair: one agreed order, all-or-nothing.' },
      { code: '  }', note: 'Desk B’s order: signUps, then fees — the mirror.' },
      { code: '}', note: 'The lock-ordering law, broken by symmetry.' },
      { code: '// bug 3 — the un-synchronised shared mutable data', note: 'The EJ item 78 plant.' },
      { code: 'private int shared = 0;', note: 'A mutable field, no lock, no volatile, two desks.' },
      { code: 'void writer() { shared = 41; }', note: 'A write with no discipline — and a reader may loop on a stale value forever: not synchronizing is not an optimisation, it is a bug.' },
    ],
    note: 'Three plants, three broken laws: the publication law, the lock-ordering law, the synchronisation law. Three repairs, each one line: register outside the constructor, take the locks in one agreed order, and put the shared field behind a door — the lock, the CAS class, or volatile where a single write is all that crosses.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three audits, one chain',
    steps: [
      'Take the three plants one at a time, and name the law each breaks before touching the repair — the order is the method.',
      'So, audit one: the constructor’s bus.register(this) is the this-escape — the object is published before construction finishes, so a reader may see the half-built panel, its fields at defaults; the repair is to register outside the constructor, from a factory or a start method, so only a fully built object ever leaves the room.',
      'Now, audit two: the two nested synchronized blocks in opposite orders are the deadlock diamond — desk A holds fees and waits for signUps while desk B holds signUps and waits for fees, and neither ever moves; the repair is the all-or-nothing lock ordering rule, both desks taking the locks in one agreed order.',
      'Check audit three: the plain shared field written by one desk and read by the other with no discipline is the EJ item 78 bug — synchronize access to shared mutable data — and the repair is any one of the unit’s doors: the lock, the CAS class, or the volatile flag when a single write or read, rather than a compound, is all that crosses the desks.',
      'Hence the pattern across all three: each bug is a broken LAW named at a glance — the publication law, the lock-ordering law, the synchronisation law — and find-the-bug questions are won by naming the law first and writing the repair second.',
    ],
    answer: 'The this-escape → register outside the constructor; the opposite lock orders → one agreed order, all-or-nothing; the un-synchronised shared field → EJ 78’s sentence, with the lock, the CAS door, or volatile as the door fits.',
  },
  {
    kind: 'para',
    text: 'The recognition trivia shape asks the census cold, and the census is short enough to own completely. The five happens-before rules in order: program order within one thread; monitor unlock before the subsequent lock of the same monitor; volatile write before the subsequent read of that field; Thread.start before everything in the started thread; everything in a thread before the join that returns. The atomic compound: putIfAbsent is the check-and-put that a plain HashMap cannot promise — one indivisible step where the hand-rolled version has a race window between its read and its write. The three concurrent collections: ConcurrentHashMap the striped map with lock-free get and size an estimate, CopyOnWriteArrayList the copying list whose readers never lock, BlockingQueue the handing queue of offer, poll and take. The OCA and OCP registers ask these as one-point recognition questions, and the worked chain below drills all three benches cold.',
  },
  {
    kind: 'list',
    items: [
      'Take the five rules first, in their census order — program order, unlock-lock, volatile write-read, start, join — because every ordering question on the exam is one of these five wearing club clothes.',
      'So, the rule behind the ledger: desk A’s batch completes inside the lock and releases, desk B acquires the same lock — that is the unlock-lock edge, and it carries EVERYTHING desk A did before the release, the piggy-back chaining the rest.',
      'Now, putIfAbsent: the fee ledger needs the check-and-put as ONE step, because two desks both seeing the key absent would both put — the tiny walk again, at map scale.',
      'Now, the three collections matched to their jobs: the fee ledger to ConcurrentHashMap, the subscriber list to CopyOnWriteArrayList, the registration queue to BlockingQueue.',
      'Check the honesty clauses as they arrive: size is an ESTIMATE under concurrency, and iteration is weakly consistent — no ConcurrentModificationException where 6.1’s plain HashMap threw it.',
      'Hence the trivia owned: five rules, one atomic compound, three collections — the recognition shape answered before it is asked.',
    ],
  },
  {
    kind: 'list',
    items: [
      'The prediction: split the compound operation into its steps, enumerate the interleavings, price each — which lose the update.',
      'The volatile verdict: visibility and ordering, never atomicity — the ++ still breaks under the crossed read.',
      'The bug hunt: name the law — the publication law, the lock-ordering law, the synchronisation law — then write the repair.',
      'The trivia: the five rules, putIfAbsent, the three concurrent collections — asked cold, answered from the census.',
      'The registers: OCA and OCP both — the happens-before recognition, the data-race identification, the volatile-versus-synchronized distinction and the executor lifecycle are standing exams.',
    ],
  },
  {
    kind: 'heading',
    text: 'The Week Plan and the Doorstep',
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens if the closing is scheduled. Day 1 rewalks the break (7.1): the two desks, the three-step census, the tiny walk 41 → 42 against the honest 43, the lock and CAS doors each landing 2,000 exact, the volatile verdict and the stop-flag. Day 2 recites the contract (7.2): the JMM, the reordering honesty, the five rules with the piggy-back, the data race defined, the half-built publication, the final-field guarantee. Day 3 rebuilds the escape (7.3): the four-rule recipe, the four publication doors, the this-escape, the three treatments, and the 2,000-row snapshot merge. Day 4 runs the machinery (7.4): the pool of 2, the two Futures carrying 6,000 and 7,000 to the 13,000 merge, the shutdown discipline, the deadlock warning, the concurrent census, and the Java 21 doorstep. Day 5 is the review’s one real examination: redraw the concept map from memory, eleven edges with their witnesses, and check it against the redrawn table — the edge that will not come back names the lesson to reopen. Day 6 stands on the doorstep and reads chapter 8’s census before crossing.',
  },
  {
    kind: 'figure',
    caption: 'The week plan: one content seat per day for four days — the broken counter, the memory contract, the immutable answer, the executor craft — then day 5 redraws the concept map from memory (eleven edges, the table checked) and day 6 stands at the doorstep. The banner marks chapter 8 “The Effective Craft” with its census: the creation idioms — static factories and builders — the equals and hashCode craft deepened, the immutability playbook with 7.3 cashed, the common pitfalls census, and the ecosystem tour.',
    svg: jav7RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration; it is the review’s one real examination. A census recited from the page feels like knowledge and tests like a slogan; a map redrawn from memory shows exactly which edge is weak — and the weak edge, not the strong one, is what the exam will find. Retrieval practice — pulling the knowledge out rather than pushing it in again — is what turns a unit from visited to owned, and the redraw is its cheapest honest form. When all eleven edges come back with their witnesses — the tiny walk 41 → 42 / 42, the five rules, the four doors, the 13,000 merge — the unit is done, and the doorstep is the next trailhead.',
  },
]

// ---------------------------------------------------------------------------
// seat 7R part part-jav7R-c.ts
// ---------------------------------------------------------------------------

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part C (last third).
// Solution Figure 1: THE TREATMENT BENCH (confine / guard / remove
// matched to three club states) — attached to the 7.3 exercise.
// Solution Figure 2: THE INTERLEAVING TRACE (the three interleavings
// of the tiny walk, with their verdicts) — attached to the
// predict-the-output exercise. The part ends with the quiz (key
// [4, 2, 3, 0, 3]) and the exercises bar. Every number is the pinned
// census of pins-jav7.txt.
// =====================================================================

function jav7RCraftSvg(): string {
  const rows = [
    {
      state: 'the desk’s own notepad — locals, parameters',
      box: 'CONFINE', color: '#2563eb',
      just: 'never shared — safe by confinement · ThreadLocal the named door',
    },
    {
      state: 'the shared sign-up counter — must change, must be shared',
      box: 'GUARD', color: '#d97706',
      just: 'the lock or the CAS door — mutual exclusion, 2,000 exact',
    },
    {
      state: 'the trail roster — every desk reads, none changes',
      box: 'REMOVE', color: '#059669',
      just: 'the immutable record — no shared mutable state, no contract needed',
    },
  ]
  let s = '<svg viewBox="0 0 1092 288" role="img" aria-label="The treatment bench: three club states matched to their treatments. The desk’s own notepad — locals and parameters — is confined: never shared, safe by confinement, ThreadLocal the named door. The shared sign-up counter — mutable, shared, must change — is guarded: the lock or the CAS door, mutual exclusion, 2,000 exact. The trail roster — read by every desk, changed by none — is removed: the immutable record, no shared mutable state, no contract needed. The strip beneath: confine, guard, remove — the three treatments of shared mutable state, and the best is the third.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="36" font-size="12" fill="#64748b">the treatment bench — three states, three treatments, one ladder</text>'
  rows.forEach((r, i) => {
    const y = 56 + i * 56
    s += `<rect x="36" y="${y}" width="372" height="40" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>`
    s += `<text x="52" y="${y + 24}" font-size="12" fill="#1e293b">${r.state}</text>`
    s += `<line x1="414" y1="${y + 20}" x2="432" y2="${y + 20}" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<polygon points="440,${y + 20} 430,${y + 15.5} 430,${y + 24.5}" fill="#2563eb"/>`
    s += `<rect x="444" y="${y + 6}" width="170" height="28" rx="6" fill="${r.color}"/>`
    s += `<text x="529" y="${y + 25}" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">${r.box}</text>`
    s += `<text x="632" y="${y + 24}" font-size="12" fill="#334155">${r.just}</text>`
  })
  s += '<rect x="36" y="224" width="1020" height="44" rx="8" fill="#1e293b"/>'
  s += '<text x="56" y="246" font-size="13" fill="#ffffff" font-weight="700">confine · guard · remove — the three treatments of shared mutable state</text>'
  s += '<text x="56" y="264" font-size="12" fill="#ffffff">the best is the third: the state that cannot change cannot race — no locks, no contract needed</text>'
  s += '</g></svg>'
  return s
}

function jav7RTraceSvg(): string {
  const lanes = [
    {
      title: 'interleaving I — the serial walk', tcolor: '#059669',
      steps: ['A reads 41', 'A writes 42', 'B reads 42', 'B writes 43'],
      crossReads: false,
      verdict: 'the counter 43 — nothing lost', vcolor: '#059669',
    },
    {
      title: 'interleaving II — the crossed read', tcolor: '#dc2626',
      steps: ['A reads 41', 'B reads 41', 'A writes 42', 'B writes 42'],
      crossReads: true,
      verdict: 'the counter 42 — one sign-up lost', vcolor: '#dc2626',
    },
    {
      title: 'interleaving III — the writes swapped', tcolor: '#dc2626',
      steps: ['B reads 41', 'A reads 41', 'B writes 42', 'A writes 42'],
      crossReads: true,
      verdict: 'the counter 42 — one sign-up lost', vcolor: '#dc2626',
    },
  ]
  let s = '<svg viewBox="0 0 1092 384" role="img" aria-label="The interleaving trace: three walks of two increments from 41. Interleaving I, the serial walk — A reads 41, A writes 42, B reads 42, B writes 43 — keeps the honest 43, nothing lost. Interleaving II, the crossed read — A reads 41, B reads 41, A writes 42, B writes 42 — loses one sign-up, desk A the victim. Interleaving III, the writes swapped — B reads 41, A reads 41, B writes 42, A writes 42 — loses one sign-up, desk B the victim; the amber read boxes mark the shared stale read. The strip beneath: the scheduler may pause between any two steps, and the lost update is silent — no exception, no warning, just a wrong number.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="36" font-size="12" fill="#64748b">the interleaving trace — three walks, two verdicts, one lost sign-up</text>'
  lanes.forEach((lane, li) => {
    const y0 = 56 + li * 96
    s += `<text x="36" y="${y0 + 12}" font-size="12" fill="${lane.tcolor}" font-weight="700">${lane.title}</text>`
    const cy = y0 + 42
    lane.steps.forEach((step, i) => {
      const bx = 36 + i * 192
      const cross = lane.crossReads && i < 2
      s += `<rect x="${bx}" y="${y0 + 20}" width="168" height="44" rx="6" fill="#e2e8f0" stroke="${cross ? '#d97706' : '#94a3b8'}" stroke-width="${cross ? 1.5 : 1.2}"/>`
      s += `<text x="${bx + 84}" y="${y0 + 46}" font-size="12" fill="#1e293b" text-anchor="middle">${step}</text>`
      if (i < 3) {
        s += `<line x1="${bx + 172}" y1="${cy}" x2="${bx + 184}" y2="${cy}" stroke="#2563eb" stroke-width="1.5"/>`
        s += `<polygon points="${bx + 192},${cy} ${bx + 182},${cy - 4.5} ${bx + 182},${cy + 4.5}" fill="#2563eb"/>`
      }
    })
    s += `<line x1="788" y1="${cy}" x2="800" y2="${cy}" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<polygon points="808,${cy} 798,${cy - 4.5} 798,${cy + 4.5}" fill="#2563eb"/>`
    s += `<rect x="812" y="${y0 + 20}" width="240" height="44" rx="6" fill="${lane.vcolor}"/>`
    s += `<text x="932" y="${y0 + 46}" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${lane.verdict}</text>`
  })
  s += '<rect x="36" y="324" width="1020" height="44" rx="8" fill="#1e293b"/>'
  s += '<text x="56" y="346" font-size="13" fill="#ffffff" font-weight="700">the scheduler may pause between ANY two steps — the race window is real, not hypothetical</text>'
  s += '<text x="56" y="364" font-size="12" fill="#ffffff">the lost update is silent — no exception, no warning, just a wrong number</text>'
  s += '</g></svg>'
  return s
}

export const blocks7Rc: Block[] = [
  {
    kind: 'para',
    text: 'The doorstep of the last day opens onto chapter 8 — “The Effective Craft” — and the census at its door is five clauses deep. The creation idioms come first: static factories and builders, the doors that replace raw constructors with named, readable births. The equals and hashCode craft is deepened — the 3.2 contract returning with the full discipline of the hashing containers riding on it. The immutability playbook cashes 7.3 directly: the recipe, the four doors and the record all arrive as design habits rather than concurrency answers. The common pitfalls census gathers the traps the book has priced — and this chapter’s own lead it: the un-synchronised shared mutable data of EJ item 78, the this-escape, the opposite lock orders. And the ecosystem tour names the world the craft lives inside: the build tools Maven and Gradle, and the test discipline JUnit.',
  },
  {
    kind: 'para',
    text: 'The handover is not a new trail but a ridge walk. The immutable carrier 7.3 built — the record with all components final — is exactly the object a static factory should return, so the creation idioms are 7.3’s design arriving at the birth 3.1 priced. Safe publication is the recipe’s delivery: the four doors remain the rule even after the concurrency chapter closes, because a half-built handoff is a bug in any chapter. The executor’s discipline — shutdown then awaitTermination, tasks that end — is what makes the craft testable, which is where the ecosystem tour picks it up: a pool that never ends cannot be tested honestly. Chapter 8 receives, in short, a program whose state is ordered by contract and by design — and teaches it to be written well.',
  },
  {
    kind: 'algorithm',
    title: 'The doorstep snippet — the static factory and the immutable season',
    lines: [
      { code: 'public final class Season {', note: 'Recipe rule 3: the class final — no subclass can add a mutation door.' },
      { code: '  private final List<String> roster;', note: 'Recipe rule 2: all fields final — the state is set once, at birth.' },
      { code: '  private Season(List<String> names) {', note: 'The private constructor — ch. 8’s idiom of a single controlled door.' },
      { code: '    this.roster = List.copyOf(names);', note: 'Recipe rule 4: the defensive copy — no caller keeps a mutation door into the season.' },
      { code: '  }', note: 'The one room where the state is set.' },
      { code: '  public static Season of(String... names) {', note: 'The static factory — the creation idiom ch. 8 opens with: a named, readable door over the raw constructor.' },
      { code: '    return new Season(List.of(names));', note: 'List.of — the immutable wrap since Java 9, the 7.3 ledger walk arriving as an idiom.' },
      { code: '  }', note: '' },
      { code: '  public int size() { return roster.size(); }', note: 'Recipe rule 1: no setters — the only questions are questions, never commands to change.' },
      { code: '}', note: 'Published safely through a final field — door three of the four — the season can never be seen half-built.' },
    ],
    note: 'The doorstep census in one snippet: the creation idiom (the static factory), the immutability playbook (all four recipe rules cashed), and the safe publication (the final field) — 7.3’s whole seat arriving as ch. 8’s opening habit. The equals and hashCode craft deepened and the pitfalls census wait one door further in.',
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The census said what each seat taught; the map walked the eleven edges from the shared counter to the thread-safe census; the craft drilled the three exam shapes; the plan scheduled the week and marked the door. The quiz below checks the spine; the exercises walk every seat one more time, from the tiny walk to the doorstep audit; and the doorstep itself stands open. Take the quiz cold, grade yourself honestly, and let the misses name the station of the map to revisit before the trail continues.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges — here four stations and eleven edges, from the shared counter to the concurrent census, redrawn from memory on day 5.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a walk and demands its verdict — this unit’s signature is the interleaved counter: split the steps, enumerate the interleavings, price each.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law — the this-escape, the opposite lock orders, the un-synchronised shared mutable data — and asks for the name and the repair.' },
      { term: 'recognition trivia', def: 'The exam shape that asks the census cold — the five happens-before rules, putIfAbsent the atomic compound, the three concurrent collections.' },
      { term: 'the redraw', def: 'The review’s one real examination — the concept map rebuilt from memory, edge by edge with witnesses, the weak edge naming the lesson to reopen.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter — chapter 8 “The Effective Craft”: the creation idioms, the equals and hashCode craft deepened, the immutability playbook, the pitfalls census, the ecosystem tour.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club year opens two registration desks sharing one sign-up counter, and each desk stamps 1,000 sign-ups. What does the naive counter++ report at the close?',
        options: [
          'Exactly 2,000 — the counter is one field, and the JVM never lets two writes to one field land out of order.',
          'Some number above 2,000 — two desks stamping concurrently double-count a few of the sign-ups.',
          'Exactly 1,000 — whichever desk finishes last overwrites everything the first desk wrote.',
          'Fewer than 2,000 by a fixed, predictable margin — the same shortfall every run, so the total can be corrected with a simple constant.',
          'Fewer than 2,000 — and the exact number varies from run to run, because which interleavings lose the update depends on the scheduler.',
        ],
        answer: 4,
        explain: 'The atomicity census is the reason: counter++ is THREE operations — read, add, write — and between any two of them the other desk may interleave, so crossed reads lose updates and the naive counter lands somewhere under the honest 2,000, with the exact figure decided by the scheduler each run — that variance IS the lesson, and no fixed broken number exists: option 4. Option 0 invents a guarantee the platform never makes — the field is one, but the operation is three. Option 1 reverses the failure — lost updates under-count, never over-count, because both desks write back values computed from the same stale read. Option 2 describes total overwrite — both desks’ writes land, the total climbs well past 1,000, it is just short of the honest figure. Option 3 invents a fixed margin — the honesty pin refuses any fixed broken number; run to run, the count varies.',
      },
      {
        q: 'Desk A completes its sign-up batch inside the lock and releases it; desk B then acquires the same lock and reads the ledger. Which happens-before rule guarantees that desk B sees everything desk A wrote before the release?',
        options: [
          'Program order — each action in a thread happens-before every action that follows it in that thread’s code.',
          'The volatile rule — a write of a volatile field happens-before every subsequent read of that field.',
          'The monitor rule — an unlock happens-before every subsequent lock of the same monitor, and the edge carries everything done before the release.',
          'The start rule — Thread.start happens-before every action in the started thread.',
          'The join rule — every action in a thread happens-before the join that returns.',
        ],
        answer: 2,
        explain: 'The unlock-lock edge is rule two of the five: a monitor unlock happens-before every subsequent lock of the same monitor — and by the piggy-back transitivity, everything desk A did before the release is visible to desk B after the acquire, so the ledger reads complete, not half: option 2. Option 0 is rule one, but program order orders only the actions within ONE thread — it says nothing about what another thread may see. Option 1 is rule three, and no volatile field is in this walk — the monitor is doing the ordering. Option 3 is rule four, which orders a caller’s actions before a STARTED thread’s — no thread starts here. Option 4 is rule five, which orders a FINISHED thread’s actions before the join’s return — no join is awaited here.',
      },
      {
        q: 'A mutable ledger class has setters, non-final fields, an extendable class, and one field holding a plain ArrayList of rows. Which set of changes applies the immutability recipe in full?',
        options: [
          'Make every field private and mark every getter synchronized — the lock then protects the state from every reader.',
          'Mark every field volatile — visibility and ordering are then guaranteed for each field.',
          'Keep the setters but make them package-private, and make the class final so no subclass adds more.',
          'Remove the setters, make every field final, make the class final or the constructors private with factories, and wrap the mutable interior in a defensive copy.',
          'Publish the ledger through a static initializer so it is handed over safely exactly once.',
        ],
        answer: 3,
        explain: 'The recipe census is four rules, and option 3 is all four: no setters — the mutation doors removed; all fields final — the state fixed at construction; the class final or the constructors private with factories — no subclass can reopen a door; defensive copies for any mutable interior — the ArrayList can no longer be reached from outside. Option 0 is the guard treatment, not removal — locks tax every reader and the state stays mutable. Option 1 is the visibility fix — a volatile mutable object is still mutable, and volatile never buys atomicity for compound operations anyway. Option 2 keeps a setter, and a setter is a mutation door — the recipe’s first rule refuses it, whatever its access level. Option 4 is a safe-publication door, not an immutability rule — it makes the handoff safe but leaves the object as mutable as it was.',
      },
      {
        q: 'The pool of 2 runs two callables: the Kalsubai DayTrip at 500 × 12, and the Harishchandragad Expedition at 450 × 10 plus a guide cost of 2,500. What do the two Futures carry, and what does the merged census report?',
        options: [
          'The DayTrip Future carries 6,000, the Expedition Future carries 7,000, and the merged census reports 13,000.',
          'The DayTrip Future carries 6,000, the Expedition Future carries 4,500, and the merged census reports 10,500.',
          'Both Futures carry 13,000 — each get() returns the merged total rather than its own callable’s answer.',
          'The DayTrip Future carries 6,000, the Expedition Future carries 7,000, and the merged census reports 14,000 once the pool’s scheduling overhead is added.',
          'The merge reports 13,000 only when the callables run one after another — run in parallel, each Future loses part of its work to the other.',
        ],
        answer: 0,
        explain: 'The arithmetic is pinned: 500 × 12 = 6,000 for the DayTrip, and 450 × 10 + 2,500 = 4,500 + 2,500 = 7,000 for the Expedition; each Future is the receipt for its OWN in-flight result — get() blocks until that answer exists — and the merge is the club’s addition, 6,000 + 7,000 = 13,000: option 0. Option 1 forgets the guide cost — 4,500 is the trekkers’ fees alone. Option 2 confuses the receipt with the ledger — a Future carries one callable’s answer, never the merged total. Option 3 invents a scheduling overhead that appears nowhere in the pins. Option 4 mistakes concurrency for corruption — the two callables share no state, so running them in parallel loses nothing; the pool of 2 exists precisely to run them side by side.',
      },
      {
        q: 'The fee ledger is a ConcurrentHashMap both desks read and write. Why does the club use putIfAbsent rather than a hand-rolled check-then-put?',
        options: [
          'Because putIfAbsent is faster than put — the striped map skips the stripe lookup when the key is absent.',
          'Because a plain put would throw ConcurrentModificationException the moment another desk held the map.',
          'Because putIfAbsent locks the whole table for the duration of the call — the only way two desks can safely share a map.',
          'Because the check-then-put is a compound — read the key, decide, write — and putIfAbsent performs it as one atomic step, which the hand-rolled two-step cannot promise under concurrency.',
          'Because putIfAbsent guarantees that size returns an exact count even while both desks are writing.',
        ],
        answer: 3,
        explain: 'The hand-rolled version — look up the key, find it absent, put — is two operations with a race window between them: two desks can both see the key absent and both put, the tiny lost-update walk again at map scale. putIfAbsent is the atomic compound, the check-and-put as one indivisible step — exactly the promise a plain HashMap cannot make: option 3. Option 0 invents a speed claim — the pin is atomicity, not performance. Option 1 invokes the wrong exception — the ConcurrentModificationException of the 6.1 fail-fast echo belongs to a plain HashMap iterated while written, and put on a ConcurrentHashMap throws nothing. Option 2 inverts the census — the concurrent map never takes the whole-table lock; get is lock-free and the striping is fine-grained. Option 4 inverts the honesty — size is an ESTIMATE under concurrency, precisely because the map refuses to stop the world to count.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'The club year opens two registration desks sharing one sign-up counter, and each desk stamps 1,000 sign-ups. Recite the broken counter: why the naive counter++ cannot report the honest 2,000, what the tiny walk shows, and what the two safe doors each promise.',
            solution: [
              'Take the census first: counter++ is THREE operations — read the value, add one, write it back — and the scheduler may pause the desk between any two of them.',
              'So, the honest total is 2,000 — 1,000 sign-ups from each desk — but the naive counter reports FEWER, and the exact number varies from run to run: that variance is the lesson, and no fixed broken number exists.',
              'Now, the tiny walk pins the mechanism: both desks read 41; desk A writes 42; desk B writes 42; the counter holds 42 though two sign-ups happened past 41 — one registration lost, the honest 43 never arriving, and the loss silent: no exception, no warning, just a wrong number.',
              'Check the lock door: synchronized, the intrinsic lock, one lock per object — a desk holding the lock excludes the other entirely, and the serialised total is 2,000 EXACT every run.',
              'Hence the CAS door: AtomicLong riding compare-and-swap, the hardware conditional write — the same 2,000 exact, with no lock held at all.',
            ],
            answer: 'counter++ is read · add · write; the naive total lands under the honest 2,000, varying run to run; the tiny walk 41 → 42 / 42 with the honest 43 never arriving; the lock and the CAS door each land 2,000 exact.',
          },
          {
            q: 'Recite the five happens-before rules in census order, name the relation that chains them, and define the data race in terms of it.',
            solution: [
              'Take the census in order, one rule per clause.',
              'So, rules one and two: program order — each action in a thread happens-before every later action of that same thread; and the monitor rule — an unlock happens-before every subsequent lock of the same monitor.',
              'Now, rules three and four: a volatile write happens-before every subsequent read of that field; and Thread.start happens-before every action in the started thread.',
              'Check rule five: everything in a thread happens-before the join that returns — the finished thread’s whole work is visible once the wait ends.',
              'Now, the chaining: the piggy-back rule — A before B and B before C gives A before C — the relation is transitive, so the safe path composes.',
              'Hence the data race defined: two conflicting accesses, at least one a write, to the same variable, unordered by happens-before — a correctly synchronised program has none.',
            ],
            answer: 'Program order · unlock-lock · volatile write-read · start · join — chained transitively by the piggy-back; the data race is two conflicting accesses unordered by the relation.',
          },
          {
            q: 'Recite the four-rule immutability recipe and the four safe-publication doors, and say why the this-escape breaks the very doors the recipe opens.',
            solution: [
              'Take the recipe as four doors closed in order: no setters; all fields final; the class final or the constructors private with factories; and defensive copies for any mutable interior.',
              'So, the four publication doors: the static initializer, a volatile field, a final field correctly constructed, and a lock-guarded field — the guaranteed handoffs from one thread to another.',
              'Now, the this-escape: publishing this — or an inner instance — from inside the constructor leaks a half-built object, the desk stamping the ledger before the ink dries; the listener-registration-in-constructor is the classic bug.',
              'Check why it breaks the doors: the publication happens before the construction finishes, so a reader may see fields at their defaults — the improperly published object made by hand, and no final-field guarantee can cover a constructor still running.',
              'Hence the repair sits outside the constructor: register from a factory or a start method, so only a fully built object is ever published.',
            ],
            answer: 'No setters · all fields final · class final · defensive copies; published through the static initializer, a volatile field, a final field or a lock-guarded field — and this never leaves a running constructor.',
          },
          {
            q: 'The pool of 2 runs the two-callable walk. Price both callables, name the receipts and what get() does, and recite the shutdown discipline that closes the pool.',
            solution: [
              'Take the pool first: newFixedThreadPool(2) — two workers, tasks not threads, the Executor owning the lifecycle.',
              'So, the Kalsubai DayTrip callable prices 500 × 12 = 6,000, and submit hands back a Future — the receipt for the in-flight result.',
              'Now, the Harishchandragad Expedition prices 450 × 10 + 2,500 = 4,500 + 2,500 = 7,000, arriving as the second Future.',
              'Check the merge: each get() blocks until its own answer exists, and the merged census is 6,000 + 7,000 = 13,000.',
              'Hence the discipline: shutdown refuses new work, awaitTermination waits out what remains, and isTerminated reports the all-done verdict — the pool drains in order of completion, not submission.',
            ],
            answer: '6,000 and 7,000 as two Futures — get() blocking until each exists — merged to 13,000; then shutdown, awaitTermination, isTerminated.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club’s stop-flag: one desk sets the shared is-open boolean to false while the other loops on it. Explain the failure without volatile, the fix volatile buys, and the verdict when the same field is replaced by a shared counter++ — with the pin that separates the two halves.',
            solution: [
              'Take the failure first: without volatile, the closing desk’s write of false may sit un-seen — caching, thread-local copies — so the looping desk reads the stale true forever and never stops.',
              'So, the fix: marking the field volatile guarantees visibility and ordering — every read of the flag sees the latest write, and the loop ends promptly.',
              'Now, the counter variant: a volatile counter++ still breaks — the verdict is pinned — because the increment is a compound of three steps, and visibility cannot make a compound atomic.',
              'Check the pin that separates the two halves: volatile is the visibility-and-ordering door, and atomicity for compound operations is NEVER on its list — the stop-flag is a single write, which is why volatile suffices there and only there.',
              'Hence the two failures named: the un-seen write is the visibility break, fixed by volatile; the crossed read is the atomicity break, fixed by the lock or the CAS door.',
            ],
            answer: 'The un-seen false loops forever; volatile makes every read see the latest write and the loop ends; volatile counter++ still breaks — visibility is not atomicity, so the compound needs the lock or the CAS door.',
          },
          {
            q: 'A two-desk walk is printed: desk A builds a ledger and drops it into a plain shared field; desk B reads the field and calls a method on it. Name the race, what desk B may see, the guarantee that rescues the final fields, and the two rules that would remove the race outright.',
            solution: [
              'Take the publication first: a fresh object dropped into a non-volatile, non-synchronised field is an unsafe publication — the JMM’s improperly published object.',
              'So, what desk B may see: the half-built object — a field observed at its default before the constructor’s assignment has been seen, because the compiler, the CPU and the caches may reorder and delay.',
              'Now, the data race named: desk A’s write and desk B’s read of the field are two conflicting accesses unordered by happens-before — a textbook data race.',
              'Check the rescue: the final-field guarantee — a properly constructed object is seen with its final fields set, even through the race on the publication — but it covers the final fields, not the publication itself.',
              'Hence the two rules that remove the race outright: the volatile rule — the write happens-before the subsequent read of that field — or the monitor rule — the unlock before the next lock of the same monitor, carrying everything done before the release.',
            ],
            answer: 'An unsafe publication — desk B may see the half-built object; the final fields keep their guarantee; the race is removed by the volatile rule or the unlock-lock rule.',
          },
          {
            q: 'Choose the treatment for three club states — the desk’s own notepad, the shared sign-up counter, and the trail roster every desk reads and none changes — and justify each against the census of confine, guard and remove.',
            solution: [
              'Take the three treatments as the census states them: confine the state to one thread, guard it with a lock, or remove it by immutability — the best is the third.',
              'So, the notepad: locals and parameters are never shared — no visibility problem, no race — so confinement is not even a choice but a fact; the desk’s own notepad is safe by construction, and ThreadLocal extends the same idea where a per-thread copy is wanted.',
              'Now, the sign-up counter: mutable, shared, and it MUST change — it cannot be confined or removed, so it is guarded: synchronized for mutual exclusion, or the CAS door of AtomicLong for the lock-free version; either lands the serialised 2,000 exact.',
              'Check the trail roster: read by every desk and never changing — the removable case; the record with all components final, or the final List wrapped at construction, is thread-safe by construction, no lock anywhere.',
              'Hence the bench: confine the notepad, guard the counter, remove the roster — three states, three treatments, and the third the best, drawn below.',
            ],
            answer: 'Confinement for the notepad — never shared; the lock or CAS guard for the counter — 2,000 exact; removal for the roster — the immutable record, no lock anywhere.',
            figures: [
              {
                caption: 'The treatment bench: three club states matched to their treatments — the desk’s own notepad confined (never shared, safe by construction, ThreadLocal the named door), the shared sign-up counter guarded (the lock or the CAS door, mutual exclusion, 2,000 exact), and the trail roster removed (the immutable record — no shared mutable state, no contract needed). The strip beneath names the census: confine · guard · remove, and the best is the third.',
                svg: jav7RCraftSvg(),
              },
            ],
          },
          {
            q: 'Match the three concurrent collections to three club jobs — the fee ledger both desks write, the subscriber list read at every desk while one editor changes it, and the registration queue handing work from the desks to the trip desk — and price the honesty clauses: putIfAbsent, size, and the fail-fast echo.',
            solution: [
              'Take the ledger first: written by both desks, keyed by trail — the ConcurrentHashMap, the lock-striped map whose get is lock-free; the fee ledger holds Kalsubai 500, Harishchandragad 450 and Rajgad 400, and the atomic compound it needs is putIfAbsent — the check-and-put in one step that a plain HashMap cannot promise.',
              'So, the subscriber list: read constantly by every desk while one editor changes it — the CopyOnWriteArrayList, where mutations copy and readers never lock, and where iteration is weakly consistent.',
              'Now, the registration queue: work handed from desk to desk — the BlockingQueue, with offer, poll and take the doors; the desks submit, the trip desk takes.',
              'Check the honesty clauses: size on the concurrent map is an ESTIMATE under concurrency — the map refuses to stop the world to count — and the fail-fast echo stands: a plain HashMap iterated while written throws ConcurrentModificationException, while the ConcurrentHashMap iterates without throwing.',
              'Hence the census matched: the striped map for the ledger, the copying list for the subscribers, the blocking queue for the hand-offs — three jobs, three collections, each honest about what it does not promise.',
            ],
            answer: 'The fee ledger — ConcurrentHashMap with putIfAbsent; the subscriber list — CopyOnWriteArrayList; the registration queue — BlockingQueue — with size an estimate and iteration weakly consistent.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the predict-the-output cold: the shared counter holds 41, and two desks each run one counter++ — first serially, then with both reads crossed, then with the writes swapped. Give each interleaving’s steps and verdict, say which lose the update, and state what changes if the field is volatile.',
            solution: [
              'Take the method first: read the shared state, split each increment into its three steps — read, add, write — then enumerate the interleavings and price each.',
              'So, interleaving I, the serial walk: A reads 41, A writes 42, B reads 42, B writes 43 — the counter holds the honest 43, nothing lost.',
              'Now, interleaving II, the crossed read: A reads 41, B reads 41, A writes 42, B writes 42 — the counter holds 42, one sign-up lost, desk A the victim; the honest 43 never arrives.',
              'Check interleaving III, the crossed read with the writes swapped: B reads 41, A reads 41, B writes 42, A writes 42 — the same 42, the victim merely exchanged; the failure is the shared stale read, so the loss is symmetric.',
              'Now, the volatile variant: volatile buys visibility and ordering for the marked field, never atomicity for a compound — the crossed read loses the update under volatile exactly as without it.',
              'Hence the verdicts: 43, 42, 42 — two of the three interleavings lose the update, and no visibility promise saves them; only the lock or the CAS door does. The three walks are drawn below.',
            ],
            answer: 'I: A reads 41, A writes 42, B reads 42, B writes 43 — the honest 43; II and III: both read 41, both write 42 — the counter 42, one lost either way; volatile changes nothing.',
            figures: [
              {
                caption: 'The interleaving trace: three walks of two increments from 41. Interleaving I runs serially — A reads 41, A writes 42, B reads 42, B writes 43 — and keeps the honest 43. Interleavings II and III cross the reads — both desks read 41, the amber pair, then both write 42 — and each loses one sign-up, only the victim differing; both verdict boxes read the counter 42. The strip states the law: the scheduler may pause between any two steps, and the lost update is silent.',
                svg: jav7RTraceSvg(),
              },
            ],
          },
          {
            q: 'The find-the-bug triple audit: a constructor calls bus.register(this); two desks take the fees and signUps locks in opposite orders; a plain shared int is written by one desk and looped on by another with no discipline. Name each bug, its symptom, and its repair.',
            solution: [
              'Take the first plant: bus.register(this) inside the constructor is the this-escape — the object is published before construction finishes, the desk stamping the ledger before the ink dries.',
              'So, the symptom: a reader on the bus may see the half-built object — a field still at its default — the improperly published object made by hand; the repair is to register from a factory or a start method, never from the constructor.',
              'Now, the second plant: the opposite lock orders are the deadlock diamond — desk A holds fees and waits for signUps while desk B holds signUps and waits for fees, and neither ever moves.',
              'Check its repair: the all-or-nothing lock ordering rule — both desks take the locks in one agreed order, so the waiting cycle can never close.',
              'Now, the third plant: the un-synchronised shared mutable data is the EJ item 78 bug — synchronize access to shared mutable data — and its symptom is the visibility failure: the looping desk may read the stale value forever, no exception, no warning.',
              'Hence its repair: any of the unit’s doors — the lock for mutual exclusion, the CAS class for the compound, or volatile where a single write or read is all that crosses the desks.',
            ],
            answer: 'The this-escape → register outside the constructor; the opposite lock orders → one agreed order, all-or-nothing; the un-synchronised shared field → EJ 78’s sentence, with the lock, the CAS door, or volatile as the door fits.',
          },
          {
            q: 'Stand on the doorstep and audit the handover: recite chapter 8’s census, and match each item to the ch. 7 root it grows from.',
            solution: [
              'Take the census as pinned at the door: chapter 8 “The Effective Craft” — the creation idioms (static factories, builders), the equals and hashCode craft deepened, the immutability playbook with 7.3 cashed, the common pitfalls census, and the ecosystem tour naming the build tools and the test discipline.',
              'So, the creation idioms grow from the birth 3.1 priced and the record 3.3 cashed: a static factory returning an immutable carrier is 7.3’s design arriving at the constructor’s door.',
              'Now, the equals and hashCode craft grows from 3.2’s contract, deepened for the hashing containers of ch. 6 — and the immutability playbook IS 7.3’s recipe, no setters and all fields final, arriving as a design habit rather than a concurrency answer.',
              'Check the pitfalls census: it gathers the traps the book has priced, and this chapter’s own lead it — the un-synchronised shared mutable data of EJ item 78, the this-escape, the opposite lock orders.',
              'Hence the ecosystem tour closes the census: the build tools Maven and Gradle, and the test discipline JUnit — the world the craft lives inside, named at the door.',
            ],
            answer: 'The creation idioms · equals and hashCode deepened · the immutability playbook · the pitfalls census · the ecosystem tour (Maven, Gradle, JUnit) — grown from 3.1’s births, 3.2’s contract, 7.3’s recipe, and this chapter’s own traps.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 7.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson71: Lesson = {
  id: 'jav-atomicity-visibility',
  number: '7.1',
  title: 'The Atomicity/Visibility Lesson',
  concepts: [
    'the club year opens two registration desks: two desks (threads) sharing ONE sign-up counter; the Thread object, the Runnable contract (the 4.2 one-abstract-method echo), start() versus run() (run is an ordinary call; start creates the concurrency); processes own their variables, threads share them',
    'THE BROKEN COUNTER: each desk stamps 1,000 sign-ups, the honest total 2,000; the naive counter++ observes FEWER — the number varies run to run, and that variance IS the lesson (no fixed broken number exists); the atomicity census: counter++ is THREE operations (read, add, write), and between any two of them the other desk can interleave',
    'THE TINY LOST-UPDATE WALK: both desks read 41, desk A writes 42, desk B writes 42 — the counter holds 42 though 2 sign-ups happened past 41, ONE registration lost (the honest 43 never arrives); the lost update is SILENT — no exception, no warning, just a wrong number (the 5.1 contrast: those exceptions at least announced themselves)',
    'THE LOCK DOOR: synchronized — the intrinsic lock, one lock per object; a desk holding the lock excludes the other entirely; the serialised total 2,000 EXACT every run; THE CAS DOOR: AtomicLong / AtomicInteger riding compare-and-swap — the hardware conditional write, 2,000 exact without a lock',
    'the visibility lesson and the craft close: a write by one desk may sit un-seen by the other (caching, thread-local copies) — the stale loop; THE VOLATILE VERDICT: volatile guarantees visibility and ordering but NEVER atomicity for compound operations (volatile counter++ still breaks); the stop-flag walk (the un-seen false looping forever); the EJ item 78 verdict: synchronize access to shared mutable data',
  ],
  objectives: [
    'price the shared counter against the single-desk world and say what the scheduler is allowed to do',
    'walk the tiny lost-update interleave step by step and say what was lost',
    'price the lock door and the CAS door against the broken counter (both land 2,000 exact; the costs differ)',
    'state the volatile verdict and price the stop-flag walk',
    'explain why the lost update is silent and how that silence differs from an exception',
  ],
  prerequisites: [],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-jcip',
  ],
  blocks: [...blocks71a, ...blocks71b, ...blocks71c],
}

// ---------------------------------------------------------------------------
// Lesson 7.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson72: Lesson = {
  id: 'jav-happens-before',
  number: '7.2',
  title: 'The Memory Model’s Happens-Before',
  concepts: [
    'the JMM verdict: the Java Memory Model is the CONTRACT that says which reads may see which writes — without it the compiler and the CPU may reorder freely and the program has no promises; the broken counter was not bad luck, the machine was ALLOWED',
    'the reordering honesty: the compiler may reorder, the CPU may reorder, the caches may delay — the single-threaded illusion is preserved, the multi-threaded program sees through it; a single thread never notices, two desks do',
    'THE HAPPENS-BEFORE CENSUS, five rules: (1) program order within one thread; (2) a monitor UNLOCK happens-before every subsequent LOCK of the same monitor; (3) a volatile WRITE happens-before every subsequent read of that field; (4) Thread.start happens-before everything in the started thread; (5) everything in a thread happens-before the join that returns; the piggy-back rule: A before B before C chains — the rules are transitive',
    'THE DATA RACE DEFINED: two conflicting accesses (at least one a write) to the same variable, unordered by happens-before — a correctly synchronised program has NONE; THE PUBLICATION WALK: a freshly constructed object published through a non-volatile, non-synchronised field may be seen HALF-BUILT (a default observed before the constructor ran) — an improperly published object',
    'the two-desk ledger and the close: the unlock-lock edge carries EVERYTHING desk A did before the release; the final-field guarantee (a properly constructed object with final fields is seen with its final fields set — even through a data race on the publication); the OS cross-reference: Operating Systems owns the scheduling theory, this chapter owns the Java memory contract',
  ],
  objectives: [
    'recite the five happens-before rules and say what each legitimises',
    'identify the data races in a two-desk walk and remove each by a rule',
    'explain the reordering honesty with the single-threaded illusion',
    'walk the publication failure and name the improperly published object',
    'carry a batch through the unlock-lock edge and say what the acquiring desk sees',
  ],
  prerequisites: [
    'jav-atomicity-visibility',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-jcip',
  ],
  blocks: [...blocks72a, ...blocks72b, ...blocks72c],
}

// ---------------------------------------------------------------------------
// Lesson 7.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson73: Lesson = {
  id: 'jav-immutability-safe-publication',
  number: '7.3',
  title: 'Immutability and Safe Publication',
  concepts: [
    'the lock is a tax every reader pays; the design escape: THE IMMUTABLE VERDICT — an object whose state cannot change after construction is thread-safe by CONSTRUCTION (no locks needed, no races possible, every desk reads the same truth forever)',
    'THE RECIPE CENSUS (EJ item 17 cashed for the concurrency craft): (1) no setters; (2) all fields final; (3) the class final OR the constructors private + factories; (4) defensive copies for any mutable interior; THE IMMUTABLE TRIP LEDGER — a final List wrapped at construction (List.of, Java 9), no mutation doors; the record cash from 3.3 (a record IS the immutable carrier)',
    'THE SAFE-PUBLICATION VERDICT — the four doors: (1) the static initializer; (2) a volatile field; (3) a final field correctly constructed (the JMM guarantee of 7.2); (4) a lock-guarded field; THE THIS-ESCAPE: publishing this (or an inner instance) from inside the constructor leaks a HALF-BUILT object — the listener-registration-in-constructor the classic bug',
    'the local-variable verdict (locals and parameters are NEVER shared — the desk’s own notepad is safe by confinement); THE MUTABLE-STATE CENSUS: confine it (thread-local / one thread — the ThreadLocal door named with its misuse priced), guard it (locks), or remove it (immutability) — the best is the third',
    'THE SNAPSHOT WALK: each desk builds its own 1,000-row immutable batch list, publishes it once; the merge (List.of(a, b)) is a fresh immutable — 2,000 rows total, no lock anywhere',
  ],
  objectives: [
    'apply the four-rule recipe to a mutable ledger and say what each rule removes',
    'choose the treatment (confine, guard, remove) for a given shared state and justify it',
    'recite the four safe-publication doors and pick the right one for a given hand-off',
    'spot the this-escape in a constructor and name the half-built leak',
    'walk the snapshot merge and say where the locks went (nowhere)',
  ],
  prerequisites: [
    'jav-atomicity-visibility',
    'jav-happens-before',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-jcip',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks73a, ...blocks73b, ...blocks73c],
}

// ---------------------------------------------------------------------------
// Lesson 7.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson74: Lesson = {
  id: 'jav-executors-concurrent-census',
  number: '7.4',
  title: 'Executors and the Concurrent Census',
  concepts: [
    'THE EXECUTOR VERDICT: tasks, not threads — the Executor owns the lifecycle; the task census (Runnable the fire-and-forget, Callable the value-returning); the pool census: newFixedThreadPool(2) — two desks, two workers; the submit census (submit, invokeAll)',
    'THE FUTURE CENSUS: submit returns a Future — the receipt for an in-flight result; get() blocks until the answer exists; THE TWO-CALLABLE WALK: the trip costs computed in parallel — the Kalsubai DayTrip 500 × 12 = 6,000 and the Harishchandragad Expedition 450 × 10 + 2,500 = 7,000 arrive as two Futures, the merged census 13,000',
    'the lifecycle discipline: submit while open; shutdown refuses new work; isTerminated the all-done verdict; awaitTermination the honest close; 2,000 tasks through the pool of 2 drain in order of completion, not submission; THE DEADLOCK WARNING: two locks taken in opposite orders — each holds one, each waits, neither moves; the all-or-nothing lock ordering rule',
    'THE CONCURRENT COLLECTIONS CENSUS: ConcurrentHashMap (the lock-striped map — get lock-free; putIfAbsent the atomic compound a plain HashMap cannot promise; size an ESTIMATE under concurrency), CopyOnWriteArrayList (mutations copy, readers never lock — the subscriber list), BlockingQueue (offer/poll/take — the registration queue)',
    'the modern doorsteps: CompletableFuture (thenApply the map, thenCombine the merge — the 6.2 pipeline echo); the virtual threads named (Java 21: Thread.ofVirtual — the platform’s direction, the LTS honesty); the fail-fast echo: 6.1’s ConcurrentModificationException priced again — the plain HashMap iterated while written throws, the ConcurrentHashMap iterates WITHOUT throwing (weakly consistent); Collections.synchronizedMap the legacy door',
  ],
  objectives: [
    'route two trip-cost callables through the pool and predict the merged census 13,000',
    'recite the lifecycle discipline and close a pool honestly',
    'spot the deadlock diamond in opposite lock orders and name the fix (the agreed order)',
    'choose the right concurrent collection for a given club job and justify it',
    'state the fail-fast echo and the weakly consistent verdict',
  ],
  prerequisites: [
    'jav-atomicity-visibility',
    'jav-happens-before',
    'jav-immutability-safe-publication',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-jcip',
  ],
  blocks: [...blocks74a, ...blocks74b, ...blocks74c],
}

// ---------------------------------------------------------------------------
// Lesson 7.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson7R: Lesson = {
  id: 'jav-unit-7-completion-review',
  number: '7.R',
  title: 'Unit 7 Completion Review',
  concepts: [
    'the unit census — five lessons, one arc: the broken counter (the honest 2,000 against the broken fewer; the tiny walk 41 → 42/42 with one lost; the 3-step census; the lock door; the CAS door; the volatile verdict; the stop-flag), the memory contract (the JMM, the reordering honesty, the FIVE happens-before rules, the piggy-back transitivity, the data race defined, the half-built publication, the final-field guarantee), the immutable answer (the 4-rule recipe, the four publication doors, the this-escape, the record cash, the three treatments confine/guard/remove), the executor craft (the pool of 2, the Futures carrying 6,000 and 7,000 to the 13,000 merge, the shutdown discipline, the deadlock warning, the concurrent census)',
    'the concept map walked edge by edge: the shared counter → the interleave → the atomicity break → the visibility break → the lock → the memory model → the happens-before rules → the immutable escape → the safe publication → the executor → the concurrent collections; the map redrawn as a table: seat | the law it taught | the pinned witness',
    'the exam craft: the predict-the-output (the interleaved counter walk — which interleavings lose the update; the happens-before rule recognition; the volatile counter verdict), the find-the-bug (the this-escape; the opposite lock orders; the un-synchronised shared mutable data — EJ 78), the recognition trivia (the five rules; putIfAbsent; the three concurrent collections) — the OCA/OCP registers named',
    'the week plan: one seat per day (4 days), the map redrawn, the doorstep on day 5',
    'the doorstep: ch.8 The Effective Craft — the creation idioms (static factories, builders), the equals/hashCode craft deepened, the immutability playbook (7.3 cashed), the common pitfalls census, the ecosystem tour (the build tools and the test discipline named)',
  ],
  objectives: [
    'recite the unit census seat by seat with every pinned number (2,000; 41 → 42/42; 6,000 + 7,000 = 13,000)',
    'walk the concept map and name each edge’s law',
    'solve the three exam question shapes cold (predict-the-output, find-the-bug, recognition)',
    'state the volatile verdict and the final-field guarantee in one breath',
    'say what chapter 8 adds to the craft (the idioms and the pitfalls)',
  ],
  prerequisites: [
    'jav-atomicity-visibility',
    'jav-happens-before',
    'jav-immutability-safe-publication',
    'jav-executors-concurrent-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-jcip',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks7Ra, ...blocks7Rb, ...blocks7Rc],
}

// ---------------------------------------------------------------------------
// Chapter 5 export
// ---------------------------------------------------------------------------

export const chapter7: Chapter = {
  number: 7,
  slug: 'concurrency-the-jvm-craft',
  title: 'Concurrency: the JVM Craft',
  summary: 'The concurrency craft: the atomicity/visibility lesson priced on a broken counter (the lost-update walk, the silent wrong number, the lock and CAS doors, the volatile verdict), the memory model\'s happens-before contract (the five rules, the data race defined, the half-built publication, the final-field guarantee), immutability and safe publication (the recipe, the four doors, the this-escape, the three treatments), and the executors with the concurrent collections census (the pool of 2, the Futures merging 6,000 and 7,000 into 13,000, the deadlock warning, the thread-safe library).',
  status: 'complete',
  lessons: [
  lesson71,
  lesson72,
  lesson73,
  lesson74,
  lesson7R
  ],
  plannedLessons: [],
}
