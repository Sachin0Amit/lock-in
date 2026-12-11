import type { Block } from '../../../src/data/library/types'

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
