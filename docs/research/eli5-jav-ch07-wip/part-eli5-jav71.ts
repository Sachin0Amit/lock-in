import type { Block, Lesson } from '../../src/data/library/types'
export const blocks71a: Block[] = [
  {
    kind: 'heading',
    text: 'Two desks, one counter — concurrency comes to the club',
  },
  {
    kind: 'para',
    text: 'Picture the club on a registration morning. For ten seasons the Sahyadri Trek Club did it one way only. One desk. One queue. One ledger. The club was founded in Pune in 2016, and it never needed more than that one table. Every renewal form came to it. Every newcomer came to it. Every monsoon-climb enrolment came to it. The volunteer behind the table stamped the sign-ups one at a time, in order, unhurried and unbothered. Then, for the 2026 club year, the committee changes the seating. Now there are two desks. Asha sits at one. Bala sits at the other. They work the same morning and stamp the same rosters. The Kalsubai monsoon list at 500 rupees a head. The Harishchandragad expedition list at 450. Sounds like pure good news, right? Mostly it is. But it quietly retires one old assumption. Every previous chapter of this book was built on it. This chapter is about what replaces it.',
  },
  {
    kind: 'para',
    text: 'That assumption was serialism. Say it slowly: one thing happens, then the next, then the next. From the first println of ch.1 to the stream pipelines of ch.6, every program in this book had one flow of control. The JVM executed its statements in program order. It was one call stack deep. Nothing else happened in between. A loop ran to completion because nothing could interrupt it. A field kept its value because only one hand ever wrote it. Two desks is a different world. Now there are two flows of control. Two call stacks. One shared counter. And once both desks are open, who picks the order of their steps? The **scheduler** does — the referee that decides which desk works at each instant. Not the source code. Can you see the trouble coming? The code no longer picks the order.',
  },
  {
    kind: 'para',
    text: 'Java names the parts precisely. A **thread** is one independent flow of control — one call stack, running one statement at a time. Think of it as one worker with one to-do list. The registration morning is built from two kinds of participant. The task is a **Runnable** — a piece of work wrapped as an object. Lesson 4.2 already taught you that contract. It has one abstract method, called run. It takes no arguments. It returns nothing. That one-abstract-method shape is exactly why a lambda fits it so well. The runner is a **Thread** object: an ordinary heap object with a name. It is built around a Runnable and brought to life by a single method call. Neither participant is exotic. The exotic part is what happens when two of them run at once.',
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
    title: 'start() creates the concurrency — run() is just a plain call',
    text: 'The trap every beginner writes sooner or later: new Thread(desk).run(); — it compiles, it runs, it even prints a total. But **run** is an ordinary method. Calling it directly runs the task’s code on the CURRENT thread, one statement after another. No second thread ever exists. Only **start** creates real concurrency. That one line asks the JVM to create the new call stack and run the task on it. A program that “works” because run() was called instead of start() has no concurrency in it at all. It cannot race. And it cannot teach you anything about this chapter. Spot the difference now, and you will never fall for it again.',
  },
  {
    kind: 'para',
    text: 'The start method is where the world changes. Calling start asks the JVM to create a second call stack. The new thread runs its task’s run method on it. And the calling thread does not wait. It continues immediately to its next statement. After both start calls, three flows exist: main, desk A and desk B. Each one executes its own statements, one at a time. Each one is unaware of the others’ existence. The join calls at the end are main’s way of waiting. Main lets each desk finish its batch before reading the tally. What that waiting means for memory is a question 7.2 will answer precisely. From the first start onward, the two desks stamp concurrently — and every ordering the source code appeared to promise is gone.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Thread',
        def: 'The JVM’s handle on one independent flow of control — one call stack, running one statement at a time. You build it around a Runnable and bring it to life with start. In this chapter’s world, a thread is one desk worker.',
      },
      {
        term: 'Runnable',
        def: 'The one-abstract-method task contract from lesson 4.2 — a single run method, no parameters, no return value. Any piece of work shaped like a lambda fits it. That is why the desk tasks above needed no new syntax.',
      },
      {
        term: 'start()',
        def: 'The Thread method that asks the JVM for a new call stack and runs the task’s run method on it. It is the only line in the program that creates concurrency.',
      },
      {
        term: 'run()',
        def: 'The task method itself — perfectly ordinary. Called directly instead of through start, it runs on the calling thread, serially, with no concurrency at all.',
      },
      {
        term: 'Scheduler',
        def: 'The machinery that decides which runnable thread works at each moment, and when to pause one. The queue, the quantum and the dispatch are the Operating Systems book’s theory. This chapter prices what the pauses do.',
      },
      {
        term: 'Shared state',
        def: 'Any object two or more threads can both reach. Here, it is the one Counter both desk tasks capture. The heap is shared by every thread in the process. That sharing is the entire subject of this chapter.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The two desks and the one shared counter. Desk A and desk B are two threads, each built from a Runnable. Each stamps 1,000 sign-ups. Both reach the same Counter object. So their read, add and write steps interleave on one field. The bottom strip carries the section’s verdict: processes own their variables, threads share them.',
    svg: jav71DesksSvg(),
  },
  {
    kind: 'para',
    text: 'Now the verdict that organises the whole chapter: threads share. A process owns its variables outright. One program. One memory. Nobody else reaches in. Threads are different. Every thread in the process reaches the same heap. So any object two threads can both name is **shared state** — an object both desks can touch. Whether you meant it to be shared or not. The signUps counter is exactly that. It is one object. Both desk tasks name it. Both write its count field. Sharing is what makes threads useful. It is also what makes them dangerous. Every bug and every fix in this chapter lives inside that one sentence.',
  },
  {
    kind: 'table',
    caption: 'The one-desk seasons against the 2026 two-desk morning — what truly changes when the second desk opens.',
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
    text: 'Cross-reference: the Operating Systems volume on this shelf owns the SCHEDULING theory — the ready queue, the quantum, the dispatch loop, preemption. That book’s first chapter priced the dispatcher that decides which thread runs next. This chapter owns the JAVA side of the bargain. What does the interleaving do to shared data? Which doors does the language offer against it? Those are our questions here. When this lesson says “the scheduler may pause a thread between any two steps,” that pause is a quantum expiring. The OS book explains the machinery. We price the consequences for the counter.',
  },
  {
    kind: 'heading',
    text: 'The broken counter — when 1,000 plus 1,000 does not make 2,000',
  },
  {
    kind: 'para',
    text: 'Price the morning honestly first, because the arithmetic has never been in doubt. Desk A stamps 1,000 sign-ups. Desk B stamps 1,000 sign-ups. The ledger should read 2,000. On a serial morning it always would. Nothing about the loops is wrong. Both loops always finish. All 2,000 stamp calls always happen. The program always ends normally. So what is left to ask? Just one question, and this section owns it: what does the shared count field hold once both desks are done?',
  },
  {
    kind: 'equation',
    latex: '1{,}000 + 1{,}000 = 2{,}000',
    note: 'The honest arithmetic of the registration morning: two batches of 1,000 sign-ups. No run of the broken program ever disputed the batches. Both loops always completed. Only the total ever came out wrong.',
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
    text: 'Run it, and the program prints a number smaller than 2,000. Run it again. It prints a different smaller number. A third run gives a third value. No fixed broken number exists. The tally comes out fewer than 2,000 every time. But precisely which fewer value appears? That depends on how the scheduler happened to interleave the two desks that morning. This is the honesty pin of the whole lesson. A bug with a constant wrong answer is arithmetic. A bug whose wrong answer varies run to run is timing — and timing is what concurrency is made of.',
  },
  {
    kind: 'table',
    caption: 'Three runs of the same program, same code, same machine. The wrong number is never the same wrong number twice.',
    head: ['Run', 'Each desk stamped', 'The honest total', 'What the program printed'],
    rows: [
      ['the first run', '1,000 and 1,000', '2,000', 'fewer than 2,000'],
      ['the second run', '1,000 and 1,000', '2,000', 'fewer than 2,000 — a different wrong value than the first run'],
      ['the third run', '1,000 and 1,000', '2,000', 'fewer than 2,000 — different again'],
    ],
  },
  {
    kind: 'para',
    text: 'Notice, too, what the failure never does: announce itself. The program compiles. It runs. It exits cleanly. No exception is thrown. No stack trace prints. No warning appears. The only symptom is a wrong number sitting quietly where a right one belongs. A colleague reruns the program and sees a different total. That colleague may decide the first run was “a glitch.” It was not a glitch. It was a schedule. Fix the fingerprint rule in your memory now. A wrong result that changes from run to run is not bad arithmetic. It is a **race condition** — the answer depends on lucky or unlucky timing between two threads. The next section names the mechanism exactly.',
  },
  {
    kind: 'para',
    text: 'The mechanism hides inside the innocent-looking statement in stamp. The source says count++. One statement. One compact token pair. And that compact syntax is exactly the trap. It looks like a single step. That is why the single-desk seasons never betrayed it. But the machine executes a census of three operations. Read the current value of count into a register. Add one to the register. Write the register back into count. Three operations. And between any two of them the scheduler may pause this desk. That pause is legal. It is routine. It is constant.',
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
    text: 'Count the gaps and you have counted the bug. Between the READ and the ADD there is a gap. Between the ADD and the WRITE there is another. Into either gap the scheduler may place any number of the other desk’s steps. That includes the other desk’s entire read-add-write census of its own. And the pause is not an exotic event. A modern machine preempts threads constantly, at every instruction boundary. That is how the queue, the quantum and the dispatch operate. And the Operating Systems volume owns that machinery. So the race window is real, not hypothetical. The next section walks one such window to the bottom, sign-up by sign-up.',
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
    text: 'The lost update — 41, 42, and the 43 that never comes',
  },
  {
    kind: 'para',
    text: 'Zoom the morning down to one instant. The shared counter currently holds 41. Forty-one members are stamped onto the roster. And both desks happen to reach their stamp calls inside the same sliver of time. Nothing about either desk is wrong. Each one is running an honest, well-tested, single-desk loop. Each loop runs exactly as ch.2 through ch.6 taught loops to run. So what is the real question? It is this: what do two honest loops do to each other when their censuses overlap on one field?',
  },
  {
    kind: 'para',
    text: 'Follow the pinned walk moment by moment. At t1 desk A executes its READ. The register it receives holds 41. The field still says 41. At t2 desk B executes its READ and gets the same 41. The field has not moved. So the value is not even stale yet. It is simply still true. At t3 desk A completes its census. The ADD makes 42 in the register. The WRITE stores 42. The field honestly becomes 42. At t4 desk B completes its census from its own register. The ADD makes 42. The WRITE stores 42. And the field becomes 42 again — which is to say, it does not change at all.',
  },
  {
    kind: 'table',
    caption: 'The interleave, moment by moment — two private registers, one shared field, one vanishing sign-up.',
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
    caption: 'The tiny lost-update walk. Both desks read 41. Desk A writes 42. Desk B — still computing from its stale 41 — writes the same 42. The counter holds 42 though two sign-ups happened past 41. The honest 43, struck through on the right, never arrives. And the loss is silent.',
    svg: jav71LostSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the lost-update interleave and name exactly what was lost',
    steps: [
      'Take the counter at 41 — forty-one members stamped — and both desks arriving inside the same sliver of time. Each desk runs its own counter++ on the one shared field.',
      'So, at moment t1 desk A reads the field into its register and sees 41. At t2 desk B does the same and also sees 41. Two private registers now both hold 41. And the field itself is still untouched.',
      'Now, at t3 desk A adds one to its register and writes 42 back. The field honestly becomes 42. At t4 desk B — still computing from its own copy of 41 — adds one and also writes 42. B’s write lands on top of A’s identical result.',
      'Check the arithmetic against the paperwork. Two sign-ups genuinely happened past 41. So the honest value is $41 + 1 + 1 = 43$. But the field holds 42. Why? Because B’s write landed on the value A had already produced from the same 41.',
      'Hence exactly one registration is lost. The honest 43 never arrives. And nothing anywhere complains. No exception. No warning. Just a tally one short of the truth — with two members believing they are on the roster.',
    ],
    answer: 'The counter ends at 42 though two sign-ups happened past 41; the honest 43 never arrives. One registration is silently lost — desk B computed from the 41 it read before desk A’s write, and its 42 simply overwrote A’s.',
  },
  {
    kind: 'equation',
    latex: '41 + 1 + 1 = 43',
    note: 'The honest arithmetic of the tiny walk: two sign-ups past 41. The broken interleave leaves the field at 42. One whole registration short — and silent about it.',
  },
  {
    kind: 'para',
    text: 'Name what was lost, because the arithmetic makes it exact. Two sign-ups genuinely happened past 41. Two members walked away from the desks believing they were on the roster. So the honest value is 43. The field holds 42. One whole registration is gone. Not delayed. Not queued. Not repairable by any later step. It was simply never recorded, and the ledger is permanently one short. No retry will ever come — because no one knows a retry is owed. This vanishing act has a name: a **lost update** — a write quietly overwritten, its work gone for good.',
  },
  {
    kind: 'para',
    text: 'Now the silence — the walk’s most important property. The exceptions of ch.5.1 were, whatever else, honest. An ArithmeticException stops the program. It prints its trace. It points at the line that broke. The lost update does none of that. Both loops complete. Both desks close cleanly. The program exits normally with a total that is simply wrong. The announcing exception and the silent wrong number are the two great failure families of this book. And the second is by far the harder one. An announced failure demands attention. A silent one demands suspicion.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Fifty clean runs prove nothing',
    text: 'The honesty pin of the broken counter: the failure needs unlucky timing. So a program can pass fifty runs and fail on the fifty-first. “It worked when I tried it” is not evidence of correctness. It is a schedule you happened to enjoy. The disciplined question is never “did it print 2,000 today?” It is “is every pair of accesses to the shared field protected by one of the doors this chapter prices?” Only the second question has a stable answer.',
  },
  {
    kind: 'para',
    text: 'The verdict on the mechanism deserves its own paragraph. The scheduler may pause a thread between any two of its steps. Any two. Without warning. At every boundary the machine exposes. The two gaps in the census are therefore permanently open doors. And a door that is always open will eventually be walked through. This is why “it worked on my machine” means nothing here. A schedule that dodged both gaps for a thousand runs is still a schedule. Schedules change with load. With hardware. With the version of everything. The race is not improbable. It is merely patient.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Race condition',
        def: 'A failure whose arrival depends on the relative timing or interleaving of two threads — the right answer survives only by lucky timing. The broken counter is a race; its varying total is the fingerprint.',
      },
      {
        term: 'Atomicity',
        def: 'The all-or-nothing property: an operation runs as one indivisible unit, so other threads see it complete or absent, never half-done. counter++ has it in looks only — the census proves otherwise.',
      },
      {
        term: 'Lost update',
        def: 'A write silently overwritten because its author computed from a value another thread had already replaced. In the tiny walk, desk B’s 42 lands on top of desk A’s. The honest 43 never arrives.',
      },
      {
        term: 'Intrinsic lock',
        def: 'The built-in, one-per-object lock that the synchronized keyword takes on method entry and gives back on exit. A desk holding it excludes the other desk entirely.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Race condition and atomicity, formally named',
    text: 'A race condition is a failure whose correctness depends on the relative timing of two threads — the right answer arrives only through lucky interleaving. Atomicity is the cure’s name: an operation is atomic when, from any other thread’s perspective, it either happens completely or does not happen at all — never half. In five-year-old words: a race is two friends writing on one page at the same time. Sometimes a word gets lost. Atomic means the whole job happens as one unbreakable move. It is like a single stamp pressed in one motion — nobody can slip in halfway through. The three-operation census of counter++ is the atomicity failure in miniature. The vanished 43 is the race condition in miniature. Every fix in this chapter is a way to restore the second word using the first.',
  },
  {
    kind: 'heading',
    text: 'The lock door — one desk inside at a time, guaranteed',
  },
  {
    kind: 'para',
    text: 'Once you see the census, the fix almost designs itself: make the three operations indivisible. Java has a word for that, built into the language from its first days. It is not a library import. It is the **synchronized** keyword — one word that ties a method to the object’s own lock. Declaring a method synchronized attaches it to the one lock every object already carries. So the shared counter becomes its own gate. The door it opens is this section’s subject. And a second door with no waiting line — the hardware’s own promise — waits one section beyond it.',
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
    text: 'What the keyword buys is exclusion — one desk in, the rest out. And the object to thank is the object itself. Every Java object carries exactly one **intrinsic lock** — the built-in lock that every object owns, one per object. A synchronized instance method takes that object’s lock on entry. It releases the lock on exit. The code runs as written, but the guarantee is per-object. While desk A is inside stamp holding the lock, desk B’s call to stamp blocks at the door. It does not error. It does not skip. It does not return. It waits. When A’s call returns, the lock releases, and B enters to run its own census on whatever value A left behind.',
  },
  {
    kind: 'para',
    text: 'Notice what the lock does not change: the census. counter++ is still READ, ADD, WRITE. The machine still executes all three inside the method. What vanished is the interleaving. No other desk’s steps can occupy either gap, because no other desk can be inside the door at all. The serial order of whole increments is restored. A’s three operations, then B’s three — or B’s then A’s — but never a mixture. So every one of the 2,000 sign-ups adds exactly one to the field. None is overwritten. The total is 2,000 exact, on every run. No variance left to explain away.',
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
    text: 'The door has a price, and honesty requires pricing it. While one desk stamps, the other stands at the door. Waiting. Doing nothing useful. For the club’s tiny counter that price is invisible. But scale the hall up, and the price scales too. A door held too long turns a two-desk morning into a one-desk morning with extra steps. And doors taken in careless orders can deadlock entirely — a trap 7.4 will price properly when the executors arrive. There is a second door with no waiting line at all. It is the hardware’s own conditional write, and it is the next section’s subject.',
  },
  {
    kind: 'para',
    text: 'One more discipline before the door changes. The lock only excludes if both desks use the same one. The guarantee belongs to the object whose lock is taken. So two counter objects, or one desk forgetting the keyword, both land silently back in the broken world. And the lock is not only about exclusion. It also carries memory guarantees between the desks — a story the memory model of 7.2 will make precise. For now the club’s rule is enough: shared mutable state, one lock, and every entrance and every read through the same door.',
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
    text: 'The CAS door — the promise the hardware itself keeps',
  },
  {
    kind: 'para',
    text: 'The lock door makes the other desk wait. The second door makes nobody wait at all. The java.util.concurrent.atomic package — the atomic package for short — holds classes whose updates ride **compare-and-swap**. That is the hardware’s conditional write: write the new value only if the field still holds the value you saw. **AtomicLong** and **AtomicInteger** are the two the club needs. The idea is one sentence long. A desk that wants to update a shared value locks nothing. It reads. It computes. Then it asks the hardware: write my new value only if the field still holds the value I read. If it has moved, tell me, and I will look again.',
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
    text: 'Price the tiny walk through this door, and the lost update simply fails to get lost. Desk A reads 41 and computes 42. Then it asks the hardware to write 42 only if the field still reads 41. It does. So the write lands. Desk B, holding its own computation from the same 41, asks to write 42 only if the field still reads 41. But it reads 42 now. So the hardware refuses. B’s swap fails. B re-reads. It gets 42. It computes 43. It asks again. This time the expectation matches, the write lands, and the honest 43 arrives. Nothing waited. Nothing was lost. No lock was ever held. The collision was paid for in one retry.',
  },
  {
    kind: 'figure',
    caption: 'The two doors, side by side. The synchronized door takes the object’s one intrinsic lock. The other desk waits outside. The CAS door asks the hardware to write only if the field still holds the value the writer saw. A collision means a retry, not a wait. Both doors make the three-operation census indivisible. Both land on 2,000 exact.',
    svg: jav71DoorsSvg(),
  },
  {
    kind: 'para',
    text: 'That is the whole trade between the two doors. The lock door is pessimistic. One desk inside, the other parked. The cost is waiting. The benefit is simplicity. The CAS door is optimistic. Everyone tries. The hardware arbitrates in a single machine step. The loser retries. The cost is the retry. The benefit is that nobody ever parks. Under the club’s gentle contention the retries are rare, and both doors land on 2,000 exact. Under heavy contention the retries stack up, and the waiting door can win again. Choosing between them is engineering, not doctrine. But remember this: both are doors — and **volatile**, a one-word freshness mark on a field, is not one, whatever it looks like. It meets us in the next section.',
  },
  {
    kind: 'heading',
    text: 'The write nobody sees — visibility, volatile, and the final verdict',
  },
  {
    kind: 'para',
    text: 'Atomicity is not the only way a shared program goes wrong. The second way is quieter still, and it has a name: **visibility** — whether one desk’s write can be SEEN by the other desk’s read. A write performed by one desk may sit un-seen by the other. Not because it failed. Because nothing obliges the other desk’s read to travel to where the write landed. A thread may be served its reads from a register or a cache — a **thread-local copy**, the thread’s own private copy of the field. And a plain Java program carries no promise that the copies ever get refreshed. The wrong answer arrives without any race on the counter itself. The field can be perfectly atomic, perfectly written — and still invisible.',
  },
  {
    kind: 'para',
    text: 'The club meets this hazard at closing time. The hall’s shared flag isOpen is a plain boolean. At 21:00 the closing desk sets it to false. The serving desk’s loop — while (isOpen) — is supposed to notice and wind down. But without a visibility guarantee, the loop may read its stale copy forever. True, true, true. Long after the field was written false. Long after the lights should have gone out. The loop is not broken arithmetic. Every condition check is a perfectly valid read of a perfectly legal copy. It is a healthy loop spinning on a stale truth — and it may never end.',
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
    text: 'The fix for the flag is one word. And it is not a lock. Marking the field volatile tells the compiler and the machine that this field is shared. Every read of it must see the latest write. The accesses may not be reordered around it. With that word in place, the closing desk’s false arrives at the serving desk’s very next check. The loop ends promptly. Visibility, not atomicity, was the missing promise — and one modifier supplies exactly that much and no more.',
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
    text: 'Declaring a field volatile guarantees VISIBILITY and ORDERING for that field: every read sees the latest write, and the compiler and CPU may not move accesses across it. It guarantees NOTHING for compound operations — the read, add and write of counter++ still interleave even when every one of those reads is fresh. In five-year-old words: volatile is a promise that every look sees the newest note on the board. But a job needing three looks in a row can still be interrupted between them. volatile makes each LOOK honest, never the whole three-step job. Visibility is a promise about what a read sees; atomicity is a promise about what a sequence does. volatile buys the first, never the second.',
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
    text: 'Run the morning on that class and confirm the verdict with your own eyes. The tally still comes out fewer than 2,000, varying run to run. Volatile promises that every read sees the latest write. And still the tiny walk loses its sign-up. Why? Because both desks can still read the same fresh 41 before either writes. Two current views of the same instant are still the same instant. The READ, ADD and WRITE still interleave. Visibility is a promise about what a read sees. Atomicity is a promise about what a sequence does. The counter needed the second — and volatile never sells it.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the three fixes against the broken counter',
    steps: [
      'Take the broken program as the baseline. Two desks. 1,000 sign-ups each. A plain counter++. The printed total comes out fewer than 2,000 — a different wrong number on every run.',
      'So, price the first fix: mark the increment synchronized. Every object carries one intrinsic lock. A desk holding it excludes the other entirely. The printed total becomes 2,000 exact, every run. The price: the other desk waits at the door.',
      'Now, price the second fix: swap the field for an AtomicLong and call incrementAndGet. The compare-and-swap conditional write makes each census land, or retry until it lands. The total is again 2,000 exact. No lock held. Nobody waiting. Only retries.',
      'Check the third candidate honestly: mark the plain field volatile. Every read now sees the latest write. But the three operations of counter++ still interleave. So the tiny walk still loses a sign-up, and the total still comes out fewer than 2,000, varying run to run.',
      'Hence the pricing table: the lock buys atomicity and pays in waiting. The CAS buys atomicity and pays in retries. Volatile buys only visibility — and was never a fix for the broken counter at all.',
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
    text: 'With all three candidates priced, the lesson’s discipline can be stated in one line. Effective Java item 78 states it: synchronize access to shared mutable data. Every shared mutable field the desks touch needs one of three guards. Guard it with a lock. Or update it through the atomic classes. Or mark it volatile when a single read or write is genuinely all that happens. Otherwise it is a bug — and a silent one. Not synchronizing is not an optimisation. It is a bug that has not been scheduled yet. There is a fourth treatment: removing the mutability altogether. It is the best of them. But it belongs to 7.3’s immutability lesson.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Item 78, cashed into the club’s rulebook',
    text: 'Effective Java item 78 — synchronize access to shared mutable data — is the whole chapter in one sentence. The club’s version: any state two desks share and can change gets one of three fates. It is guarded (a lock, or the atomic classes). It is marked for visibility alone (volatile, when a single write is the whole story, as with a stop flag). Or it is removed (immutable state — the 7.3 door). Confine it, guard it, or remove it. 7.3 prices the third treatment and finds it the safest of all. And 7.2 first turns the craft into a contract — the memory model’s happens-before rules, which say exactly which reads may see which writes.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens on this lesson',
    text: 'Two items from this lesson are standing OCP material. First, the census: counter++ is three operations — read, add, write. So any option that calls it “a single atomic step” is wrong, whatever the field type or modifier. Second, the volatile-versus-synchronized distinction: locking guarantees BOTH visibility and atomicity; volatile guarantees visibility and ordering only. A question that offers volatile as a fix for a lost update is testing exactly this. The answer is no — and the tiny walk is your proof.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'compare-and-swap (CAS)',
        def: 'The hardware conditional write: store the new value only if the field still holds the value the writer last saw — one indivisible machine step. A failed swap means someone moved first. The writer re-reads and retries.',
      },
      {
        term: 'AtomicLong',
        def: 'The lock-free counter class from the atomic package. Its incrementAndGet rides compare-and-swap, so 2,000 sign-ups total 2,000 exact without any lock being held.',
      },
      {
        term: 'volatile',
        def: 'The field modifier that guarantees visibility and ordering for the marked field — every read sees the latest write. It never gives atomicity for compound operations such as counter++.',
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
        q: 'The club’s counter holds 41. Both desks run counter++ past it. There is no synchronization of any kind. What does the machine actually execute for one counter++?',
        options: [
          'One indivisible machine instruction — the JVM treats the ++ as a single unit',
          'Two operations, a read and a write, because the addition happens inside the arithmetic unit between them',
          'Three operations — read the current value, add one, write the result back — and another thread may interleave between any two of them',
          'Three operations for a long field but one atomic operation for an int field such as count',
          'A variable number of operations — sometimes one, sometimes three, depending on how many threads are running',
        ],
        answer: 2,
        explain: 'The census is the lesson’s atom. counter++ is one statement in the source but three operations for the machine. READ the current value. ADD one. WRITE the result back. And the scheduler may pause the thread between any two of them — which is exactly where the other desk steps in. Option A is wrong because compact syntax is not a machine promise. The JVM never treats ++ as indivisible. Option B undercounts. The ADD is an operation of its own, and even a two-step version would still interleave. Option C is wrong because the census is the same three operations whatever the field’s type — int increments decompose just like long ones. Option D is wrong because the operation count is fixed at three. What varies run to run is the interleaving, never the census.',
      },
      {
        q: 'The committee’s first program accidentally called run() directly on the Thread object — instead of start(). What actually happened?',
        options: [
          'A second thread was created, but it ran the task twice',
          'Nothing compiled — run() cannot be called on a Thread that has not been started',
          'The task’s code ran on the calling thread, one line after another — no second thread ever existed, so there was no concurrency at all',
          'The task ran on a second thread, but the main thread ended before the task could finish',
          'The run() call blocked until the task completed, then start() created the second thread',
        ],
        answer: 2,
        explain: 'run is an ordinary method. Calling it directly executes the task’s body inline, on the current thread, statement by statement. No new call stack is created. No concurrency exists at all. Only start asks the JVM to create the new call stack and schedule the task on it. Option A invents a second thread that run() never creates — and a task called once cannot run twice. Option B is wrong because the call compiles and runs. That is precisely what makes the trap dangerous. Option D describes a genuine hazard of start(), but no thread was ever created here, so nothing can outlive anything. Option E reverses the mechanics: run() called directly is just a plain call, and no later start() is waiting behind it.',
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
        explain: 'Two members were genuinely registered past 41, so the honest value is 43. But desk B computed from the 41 it read before desk A’s write. Its 42 landed on top of A’s identical 42. So the field holds 42, and one registration is silently gone. Option B invents “halves.” Both desks added one whole sign-up, and the arithmetic 41 + 1 + 1 = 43 was never in dispute. Option C is wrong because counters do not self-correct. The field sits at 42 until some thread writes it again. Option D fails because no exception is thrown anywhere. The silence is the lesson. Option E describes a guarantee a plain write does not have. Only the CAS door asks the hardware to check — and this counter has no such door.',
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
        explain: 'This is the volatile verdict in full. Visibility yes — every read sees the latest write. Ordering yes — accesses are not moved across the field. Atomicity never. The READ, ADD and WRITE of counter++ still interleave, so the tiny walk still loses its sign-up and the total still comes out short. Option A buys the one thing volatile does not sell. Only a lock or the CAS classes make the census indivisible. Option B is wrong because a single core merely changes the collision odds. Preemption between two steps can still interleave the desks. So even there the contract is broken. Option C understates the guarantee. Volatile covers reads AND writes of that field; what it cannot cover is the compound. Option D is wrong because the code compiles and runs. It merely still races — which is quieter, and worse.',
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
        explain: 'The intrinsic lock is the guarantee. A synchronized increment takes the counter object’s one lock on entry and releases it on exit. So while one desk runs its READ-ADD-WRITE, the other blocks at the door. No interleave fits inside either gap. Every one of the 2,000 sign-ups adds exactly one, and the total is 2,000 exact every run. Option A confuses inheritance with interleaving. final stops subclassing, not another thread. Option C is luck, not a contract. Sleeping lowers the collision odds, but the race window stays open, and a schedule change resurrects it. Option D hunts an exception that does not exist. The lost update is silent, so there is nothing to catch. Option E is superstition. A consistent wrong total read twice is still wrong — and reading a racing counter twice is itself a race.',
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
            q: 'The club’s counter holds 41. Asha’s desk executes counter++ once. Write out the census — the operations the machine really performs. Name the two gaps. Say what can happen inside each gap.',
            solution: [
              'Take the statement counter++ — one compact token pair in the source, but a census of three operations for the machine. READ the current value. ADD one. WRITE the result back.',
              'So, with the counter at 41, the desk’s thread first READS 41 into a register. The field itself is still untouched at this point.',
              'Now, the ADD computes 42 in the register. Still nothing in the field has changed. The two gaps sit between READ and ADD, and between ADD and WRITE.',
              'Check each gap honestly. In either one the scheduler may pause this desk. And Bala’s desk can interleave its own entire census on the same field.',
              'Hence counter++ is not atomic. The one-step look is the trap. The gaps are the race windows that cost the club its total.',
            ],
            answer: 'Three operations — READ, ADD, WRITE — with a gap between READ and ADD and a second gap between ADD and WRITE; the other desk’s steps can slip through either gap.',
            figures: [
              {
                caption: 'The atomicity census of one counter++: the three operations — read, add, write — with the two gaps the scheduler can pause inside. Desk B’s steps can step through either gap. That is exactly how a sign-up gets lost.',
                svg: jav71CensusSvg(),
              },
            ],
          },
          {
            q: 'Bala, wiring the morning in a hurry, writes new Thread(desk).run(); instead of start(). Trace what the program actually does. What does the counter print?',
            solution: [
              'Take the call run() for what it is. It is an ordinary method call, exactly like any other, executing on the thread that made it.',
              'So, the first desk’s task body — its 1,000 sign-ups — runs on the main thread, statement by statement. No second call stack ever exists.',
              'Now, the second desk’s run() call likewise executes on the main thread. The two batches run one after the other, perfectly serially.',
              'Check the tally. 1,000 sign-ups, then another 1,000. The counter prints 2,000 — and it would print 2,000 on every run.',
              'Hence the trap’s sting. The program “works” precisely because the concurrency was never created. start(), not run(), is the line that opens the second desk.',
            ],
            answer: 'Both batches run serially on the main thread; the counter always prints the honest 2,000 — no concurrency exists to break it.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The counter holds 41. The desks interleave exactly as the pinned walk: A reads, B reads, A writes, B writes. Give the field’s final value. Give the honest value. Say how many registrations were lost. Then say what happens when the very next sign-up completes cleanly.',
            solution: [
              'Take the pinned order. At t1 desk A reads 41. At t2 desk B reads 41. At t3 desk A adds one and writes 42. At t4 desk B adds one and writes 42.',
              'So, after t4 the field holds 42. Desk B’s write lands on the very value desk A already wrote, because B never saw A’s 42.',
              'Now, count the paperwork. Two sign-ups genuinely happened past 41. So the honest value is 41 + 1 + 1 = 43 — and one registration is missing.',
              'Check with the next arrival. The next desk census reads 42, adds one, and writes 43. So the honest 43 does arrive at last — but one sign-up late, and the ledger remains permanently one short.',
              'Hence the walk’s name: the lost update. A whole sign-up, computed from a stale moment and overwritten in silence — with no exception to announce it.',
            ],
            answer: 'The field holds 42 though two sign-ups happened past 41 — the honest 43 is one sign-up late; one registration is silently lost, and the ledger stays one short forever.',
          },
          {
            q: 'The committee marks stamp and total synchronized. Walk one increment of desk A while desk B tries to enter. State the printed total after both 1,000-sign-up batches.',
            solution: [
              'Take desk A entering stamp. It must first acquire the counter object’s intrinsic lock — one lock per object, taken on entry.',
              'So, A’s three operations run as a guarded unit. And desk B, arriving mid-census, does not error and does not skip. It blocks at the door, waiting.',
              'Now, A finishes, and the lock releases on exit. B enters and runs its own census on the fresh value A left behind.',
              'Check the arithmetic. Each of the 2,000 sign-ups adds exactly one to the field. No interleave can fit inside either gap, because no other desk can be inside the door.',
              'Hence the printed total: 2,000 EXACT. Identically, on every single run — no variance left to explain away.',
            ],
            answer: 'A holds the lock, B blocks at the door until release, and the total prints 2,000 exact on every run.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Rewrite the counter with an AtomicLong. Walk the same tiny walk — desk A’s increment and desk B’s increment past 41. Show what the hardware does at each write. Say why nothing ever waits.',
            solution: [
              'Take the AtomicLong holding 41. Desk A reads 41 and computes 42 — exactly as in the broken walk.',
              'So, A asks the hardware to write 42 only if the field still reads 41 — the compare-and-swap. It does still read 41, so A’s write lands.',
              'Now, desk B — holding its own 42 computed from the same 41 — asks to write it only if the field still reads 41. It reads 42 now, so B’s swap fails.',
              'Check B’s recovery. B re-reads 42, computes 43, and swaps again. The expectation matches, the write lands, and the honest 43 arrives after one retry.',
              'Hence 2,000 exact without a lock. Every sign-up either lands or retries until it lands. Nothing is lost. Nothing waits. The collision is paid for in retries.',
            ],
            answer: 'A’s swap 41 to 42 succeeds; B’s first swap fails because the field reads 42; B re-reads, computes 43, and succeeds — the honest 43 arrives, lock-free, at the cost of one retry.',
          },
          {
            q: 'The hall’s is-open flag is a plain boolean. The closing desk sets it false at 21:00. The serving desk’s loop never notices. Name the failure. Explain why a lock on the counter would not fix it. Give the one-word fix that works — and say why the same word would NOT rescue the broken counter.',
            solution: [
              'Take the two threads and the flag. The closer WRITES false. The server READS is-open inside its loop condition, again and again.',
              'So, the failure is visibility, not atomicity. The server’s reads may be served from a thread-local copy that still says true. So the loop spins on a stale truth — and may never end.',
              'Now, check why the counter’s door is irrelevant. The counter is never touched here. No lock or AtomicLong on the counter guards a different field — and the flag has its own missing promise.',
              'Check the one-word fix: mark the field volatile. Every read now sees the latest write. The false arrives. The loop ends promptly.',
              'Hence the verdict’s shape. Volatile buys visibility for a single flag. It would NOT rescue counter++ — the three operations still interleave, so the tiny walk would still lose its sign-up. Two different hazards, two different doors.',
            ],
            answer: 'A visibility failure — the un-seen false; volatile is the fix, because every read then sees the latest write. No lock on the counter helps, and volatile on the counter would fix nothing: the increments would still interleave.',
            figures: [
              {
                caption: 'The stop-flag walk. On the left, the plain boolean: the closing desk writes false. But the looping desk may keep reading a stale thread-local copy — true, forever. So the loop never ends. On the right, the volatile field: every read sees the latest write. The false arrives. The loop ends promptly.',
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

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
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
    'price the shared counter against the single-desk world, and say what the scheduler is allowed to do',
    'walk the tiny lost-update interleave one step at a time, and say what was lost',
    'price the lock door and the CAS door against the broken counter (both land 2,000 exact; the costs differ)',
    'state the volatile verdict and price the stop-flag walk',
    'explain why the lost update is silent, and how that silence differs from an exception',
  ],
  prerequisites: [],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-jcip',
  ],
  blocks: [...blocks71a, ...blocks71b, ...blocks71c],
}

