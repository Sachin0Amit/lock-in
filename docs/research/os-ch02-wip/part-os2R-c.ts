import type { Block } from '../../../src/data/library/types'

function os2RWeekPlanSvg(): string {
  const fam = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const card = (x: number, y: number, tag: string, tagColor: string, day: string, name: string, lines: string[]): string => {
    const body = lines.map((l, i) => `<text x="${x + 18}" y="${y + 84 + i * 20}" font-size="11" fill="#0f766e">${l}</text>`).join('\n')
    return `<rect x="${x}" y="${y}" width="205" height="140" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<rect x="${x}" y="${y + 10}" width="6" height="120" rx="3" fill="${tagColor}" fill-opacity="0.75"/>
<text x="${x + 18}" y="${y + 27}" font-size="12.5" font-weight="700" fill="#166534">${day}</text>
<text x="${x + 193}" y="${y + 27}" text-anchor="end" font-size="10.5" font-weight="700" fill="${tagColor}">${tag}</text>
<line x1="${x + 14}" y1="${y + 38}" x2="${x + 191}" y2="${y + 38}" stroke="#fcd34d" stroke-width="1"/>
<text x="${x + 18}" y="${y + 62}" font-size="12" font-weight="700" fill="#166534">${name}</text>
${body}`
  }
  return `<svg viewBox="0 0 900 430" role="img" aria-label="The one-week drill calendar: day one the state census, day two fork arithmetic, day three the library census and IEEE 1003.1c, day four the own and share census, day five the models and the four-slot ring, day six the self-test re-run, day seven the doorstep to chapters 3 and 4, with a legend splitting keepers from forgettables.">
<g ${fam}>
<text x="450" y="30" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">THE ONE-WEEK DRILL CALENDAR — SEVEN DAYS AGAINST THE UNIT’S CENSUSES</text>
${card(22, 52, 'KEEPER', '#16a34a', 'DAY 1 · MON', 'the state census', ['draw the five states', 'name the six transitions', 'say the single-core law'])}
${card(239, 52, 'KEEPER', '#16a34a', 'DAY 2 · TUE', 'the fork arithmetic', ['3 forks → 2³ = 8 (7 children)', '4 forks → 16 (15 children)', 'a wait between: n + 1'])}
${card(456, 52, 'FORGETTABLE', '#ea580c', 'DAY 3 · WED', 'the library census', ['Pthreads · Windows · Java', 'IEEE 1003.1c — a spec,', 'Java rides the host library'])}
${card(673, 52, 'KEEPER', '#16a34a', 'DAY 4 · THU', 'the own/share census', ['owns: stack · regs · PC · SP', 'shares: code · data · heap,', 'files · signals · 4 benefits'])}
${card(22, 208, 'FORGETTABLE', '#ea580c', 'DAY 5 · FRI', 'models &amp; the ring', ['many-to-one · one-to-one', 'many-to-many', 'ring 0→1→2→3→0 · count 0…4'])}
${card(239, 208, 'RE-RUN', '#d97706', 'DAY 6 · SAT', 'the self-test, again', ['all ten, closed book', 'grade against the panel', 'log the misses by seat'])}
${card(456, 208, 'DOORSTEP', '#0d9488', 'DAY 7 · SUN', 'the doorstep', ['ch.3 takes the ready queue', 'ch.4 guards the buffer', 'the GATE register: fork counts'])}
<rect x="673" y="208" width="205" height="140" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="691" y="235" font-size="12.5" font-weight="700" fill="#166534">THE SPLIT</text>
<text x="866" y="235" text-anchor="end" font-size="10.5" font-weight="700" fill="#65a30d">§6</text>
<line x1="687" y1="246" x2="864" y2="246" stroke="#fcd34d" stroke-width="1"/>
<rect x="691" y="257" width="10" height="10" rx="2" fill="#16a34a" fill-opacity="0.8"/>
<text x="707" y="266" font-size="11" fill="#166534">keeper — load-bearing census</text>
<rect x="691" y="279" width="10" height="10" rx="2" fill="#ea580c" fill-opacity="0.8"/>
<text x="707" y="288" font-size="11" fill="#166534">forgettable — names, numbers</text>
<rect x="691" y="301" width="10" height="10" rx="2" fill="#d97706" fill-opacity="0.8"/>
<text x="707" y="310" font-size="11" fill="#166534">re-run — grade honestly</text>
<rect x="691" y="323" width="10" height="10" rx="2" fill="#0d9488" fill-opacity="0.8"/>
<text x="707" y="332" font-size="11" fill="#166534">doorstep — the handoff ahead</text>
<text x="450" y="386" text-anchor="middle" font-size="11.5" fill="#0d9488">pass mark: a day is done only when its census is complete — every name exact, every count right</text>
<text x="450" y="408" text-anchor="middle" font-size="11.5" fill="#65a30d">day 6 is the honest gate — 10 of 10 closes the unit</text>
</g>
</svg>`
}

export const blocks2Rc: Block[] = [
  { kind: 'heading', text: 'The Self-Test Ladder' },
  { kind: 'para', text: 'Here is the ladder in full. Ten questions, three rungs, closed book, honest grading. Questions 1–4 are recall — the floor; questions 5–7 are combine — two facts made to work together; questions 8–10 are synthesize — small designs, which is where the unit actually lives. Work them cold before you read a single key: the keys are printed beneath as a table precisely so that grading is fast and fooling yourself is boring. The grading panel of the previous section is the referee, and the procedure below it is the whole ceremony.' },
  { kind: 'list', marker: 'decimal', items: [
    'Name the five process states. All five, in one breath, or the rung does not score.',
    'State the fork() return-code census: the three possible values and which process receives each.',
    'Name the three main thread libraries, and say which one is a specification rather than an implementation.',
    'Write the own/share census in full: what a thread owns outright, and what its siblings share with it.',
    'A parent runs three fork() calls with a wait() between every two of them. What is the process census, and why does it hold?',
    'Four plain forks, no waits: how many processes in all, and how many children? And what does a wait() between every two forks change the census to?',
    'A running process issues an I/O request and waits; the I/O completes and the process is dispatched; it runs, then waits on a second event; that event completes and it is dispatched again. Name every transition it takes, in order, with the census names.',
    'Plan a browser’s threads: name four, say what each is for, and state exactly what each owns and what all four share.',
    'The three libraries each compute the sum 1..N: give the totals for N = 5, N = 8, N = 10 and N = 100, and name the threading strategy that suits the task, with a reason.',
    'A producer walks a 4-slot ring with in = (in + 1) mod 4 from slot 0: list its first five fills, and say how the counter version distinguishes empty from full.',
  ] },
  { kind: 'para', text: 'Grade with the procedure, not with hope. Every step of it is mechanical on purpose, because a self-test whose grading requires judgment will be graded generously, and generous grading is how units evaporate. Score, log, decide — nothing else.' },
  { kind: 'algorithm', title: 'Grading yourself honestly', lines: [
    { code: 'score = 0', note: 'the reader grades; the book keeps only the keys' },
    { code: 'for q in 1..10:' },
    { code: '    if census(q) is complete and every name is exact:', note: 'half-recalled states are wrong states' },
    { code: '        score = score + 1' },
    { code: '    else:' },
    { code: '        log the miss against its seat   # 2.1 · 2.2 · 2.3 · 2.4' },
    { code: 'if score <= 5: reopen every seat logged, then run the week drill' },
    { code: 'elif score <= 7: run the week drill, front-loading the forgettables' },
    { code: 'else: keep the week drill, then walk to the doorstep' },
  ], note: 'A census is complete or it is wrong; the middle is where forgetting hides. Ten minutes of grading is worth an hour of rereading.' },
  { kind: 'table', caption: 'The honest keys to the ten-question self-test — check against them only after answering cold.', head: ['Q', 'Rung', 'The honest key'], rows: [
    ['Q1', 'L1 recall', 'new, ready, running, waiting, terminated — all five or the rung does not score'],
    ['Q2', 'L1 recall', '0 in the child, the child’s pid — a positive integer — in the parent, −1 on error; the only difference between the two'],
    ['Q3', 'L1 recall', 'POSIX Pthreads (IEEE 1003.1c — the specification), the Windows API (kernel-level), the Java API (on the host’s library)'],
    ['Q4', 'L1 recall', 'owns: stack, registers, program counter, stack pointer · shares: code, data, heap, open files, signals'],
    ['Q5', 'L2 combine', '4 processes — n + 1: the parent waits between forks and the chain never doubles; plain forks would give 2³ = 8'],
    ['Q6', 'L2 combine', '2⁴ = 16 in all, 15 children (2⁴ − 1); with a wait() between every two forks, n + 1 = 5'],
    ['Q7', 'L2 combine', 'six edges, three names, two visits to waiting: I/O or event wait, I/O or event completion, scheduler dispatch — then the same three again'],
    ['Q8', 'L3 synthesize', 'four threads — say UI, rendering, network, disk — each owning stack, registers, PC, stack pointer; all sharing code, data, heap, open files, signals'],
    ['Q9', 'L3 synthesize', '15, 36, 55 and 5,050 for N = 5, 8, 10 and 100; synchronous threading — the parent needs every partial sum before resuming, and the sharing is significant'],
    ['Q10', 'L3 synthesize', '0, 1, 2, 3, 0 — because (3 + 1) mod 4 = 0; the counter runs 0…4, so 0 is empty and 4 is full, which a bare index cannot tell'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Where the misses live', text: 'The keys reveal the unit’s geography of forgetting. L1 misses cluster on names and numbers — the library trio, the IEEE 1003.1c tag, the exact five states; these are the forgettables, and the next section schedules them. L2 misses cluster on the wait — students double when they should wait and wait when they should double; the arithmetic is two formulas, 2ⁿ plain and n + 1 guarded, and one reading rule: find the waits first. L3 misses are almost never knowledge misses; they are completeness misses — a browser plan with three threads instead of four, a share census missing the signals. The cure for all three is the same: the drill.' },
  { kind: 'para', text: 'One run of the ladder is a diagnosis; a week of the drill is the cure. A diagnosis without a schedule is just a mood, so the unit closes with the schedule.' },
  { kind: 'heading', text: 'The Drill Plan and the Doorstep' },
  { kind: 'para', text: 'Spaced repetition is not a hack; it is an admission that memory keeps structure and loses names. The unit’s censuses split cleanly along that line. Keepers are the load-bearing structures — the state diagram, the own/share census, the fork arithmetic, the ring walk — they hold other knowledge up, so a few visits keep them, and every later chapter leans on them. Forgettables are the arbitrary attachments — the library names, the model census, the IEEE number, the N-totals — nothing downstream breaks if they wobble, but exams ask them anyway, so they need a schedule more than they need understanding. The week below gives the keepers the early days and the forgettables the scheduled middle, and it ends with the only honest test of a review: doing the ladder again, cold.' },
  { kind: 'callout', tone: 'definition', title: 'Keepers and forgettables', text: 'A keeper is a census whose loss breaks downstream reasoning — the five states and six transitions, the own/share split, the 2ⁿ and n + 1 arithmetic, the ring’s 0→1→2→3→0 walk. A forgettable is a census whose loss costs only itself — the three library names, the IEEE 1003.1c tag, the model trio’s mapping details, the summation totals. Keepers are drilled for structure; forgettables are drilled on a schedule. A week that treats them identically wastes half its time.' },
  { kind: 'list', marker: 'disc', items: [
    'the three library names — Pthreads, the Windows API, the Java API — and the IEEE 1003.1c tag',
    'the three models, and which one Linux and Windows chose (one-to-one)',
    'the summation totals: 15, 36, 55 and 5,050 for N = 5, 8, 10 and 100',
    'the threading-issues roster: fork()/exec() semantics, signal delivery, cancellation, thread-local storage, scheduler activations',
  ] },
  { kind: 'list', marker: 'disc', items: [
    'the state census — five states, six named transitions, the single-core law',
    'the own/share census and the four benefits',
    'the fork arithmetic — 2ⁿ plain, n + 1 guarded, the waits found first',
    'the ring walk — in = (in + 1) mod 4, the counter running 0…4',
  ] },
  { kind: 'table', caption: 'The one-week drill plan — seven days against the unit’s censuses, front-loaded on the keepers, honest on day 6.', head: ['Day', 'The drill', 'The census it checks', 'Done when'], rows: [
    ['Day 1 · Mon', 'draw the state diagram from a blank page', 'five states, six transitions, the single-core law', 'every edge named, no peeking'],
    ['Day 2 · Tue', 'fork arithmetic, both formulas aloud', '2ⁿ plain · n + 1 guarded · 3 forks → 8 · 4 → 16 (15 children)', 'both censuses written cold'],
    ['Day 3 · Wed', 'the library census, from memory', 'Pthreads · Windows · Java · IEEE 1003.1c · the host mapping', 'all three named with their kinds'],
    ['Day 4 · Thu', 'the own/share census, both columns', 'owns stack, registers, PC, SP · shares code, data, heap, files, signals', 'all four benefits named too'],
    ['Day 5 · Fri', 'the models and the ring', 'many-to-one · one-to-one · many-to-many · 0→1→2→3→0 · count 0…4', 'empty-vs-full explained aloud'],
    ['Day 6 · Sat', 'the self-test, again, closed book', 'all ten questions, graded against the panel', '10 of 10, or the misses re-queued'],
    ['Day 7 · Sun', 'the doorstep, spoken', 'what ch.3 owns, what ch.4 owns, the GATE register', 'the handoff said in your own words'],
  ] },
  { kind: 'para', text: 'The week is front-loaded on purpose. Days 1 and 2 re-lay the keepers while the unit is freshest; days 3, 4 and 5 hit the forgettables at spaced intervals, which is the entire mechanism the schedule exploits — a name revisited on day 3 and again on day 5 survives the month, while a name reread five times in one evening does not. Day 6 is the honest gate: the ladder again, cold, graded by the panel’s rules — 10 of 10 closes the unit, and anything less re-queues the missed day rather than the whole week, because a review plan that cannot localize a miss is just a reread with a calendar. Day 7 is not revision at all; it is the handoff.' },
  { kind: 'para', text: 'The doorstep has two doors, and the unit stands on its toes to knock on both. Door one is chapter 3, CPU scheduling: the ready queue this unit lined up is about to be disciplined. We named the queues in passing in seat 2.1 — the ready queue, the device queues, the job pool — and chapter 3 owns which ready process runs next, for how long, and why; nothing in this unit schedules anything, and the refusal was deliberate. What this unit gave chapter 3 is the currency it will discipline: processes, in states, holding PCBs whose CPU-scheduling fields — priority, queue pointers — are waiting to matter.' },
  { kind: 'para', text: 'Door two is chapter 4, synchronization, and it is the door this unit was built to open. Every sharing mechanism above — the own/share census, the one address space many threads share, the bounded buffer with its 4-slot ring and its 0…4 counter — ends at the same place: shared ground needs a guard, and the guard’s name is the rendezvous, named in this unit three times and solved in none of them. Chapter 4 will build the guard the buffer already owns the floor plan for, and when it does, you will find you know that floor plan by heart; that was the point of the whole unit.' },
  { kind: 'para', text: 'And the register: this unit is where the GATE CSE S8 and UGC NET U5 numericals live. Fork counting — plain 2ⁿ versus the wait-collapse n + 1, with the exec fold never changing a census — state-transition walks through traces with waits in them, and the own/share census asked as “what does a thread share?” are the repeat marks, and every one of them is a two-minute question when the census is cold and a five-minute loss when it is not. The self-test above, the quiz below and the exercises that close the lesson are the register’s rehearsal; drill until the two-minute pace feels slow.' },
  { kind: 'callout', tone: 'exam', title: 'The register, precisely', text: 'Three numerical shapes to own before exam morning. First, the fork fragment: count the waits first, then apply 2ⁿ or n + 1, and remember that exec() changes code, never census. Second, the state trace: every edge must be one of the six named transitions, and I/O or event wait is the only road from running into waiting. Third, the own/share table: four owns, five shares, and the four benefits one sentence each. Ten minutes of drilling per shape is the difference between a mark and a memory.' },
  { kind: 'para', text: 'So the unit closes. You can now say what a process is and recite its eight fields; you can predict what a fork-laden fragment creates and what a wait collapses; you can split a thread’s holdings from its process’s commons; you can name the libraries, the models and the two ways processes talk; and you can say, in one sentence, why chapter 4 exists. That is the unit in a paragraph, and it is yours. The quiz and the exercises below are the last gate — take them cold, grade yourself honestly, and then step through the door the next chapter is already holding open.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A parent process calls fork() three times, with no wait() anywhere. Once all three calls have run, how many processes exist in all, and how many of them are children?', options: [
      '4 processes in all, 3 of them children',
      '6 processes in all, 3 of them children',
      '9 processes in all, 8 of them children',
      '16 processes in all, 15 of them children',
      '8 processes in all, 7 of them children',
    ], answer: 4, explain: 'Each plain fork doubles the living census, so three forks give 2³ = 8 processes in all, and all but the original parent are children: 2³ − 1 = 7. Option A is the wait-collapse census, n + 1 = 4, which holds only when a wait() stands between every two forks — none does here. Option B counts the three fork calls as three children and never doubles. Option C squares instead of doubling (3² = 9, so 8 children). Option D is the four-fork census — 2⁴ = 16 with 15 children — one fork too many.' },
    { q: 'A process sits in the waiting state. Which named transition, and only that one, moves it to ready?', options: [
      'Scheduler dispatch',
      'Interrupt',
      'I/O or event completion',
      'Exit',
      'Admitted',
    ], answer: 2, explain: 'Waiting → ready is carried by I/O or event completion — whatever the process was waiting on has happened. Scheduler dispatch (A) is the ready → running edge, which comes later. Interrupt (B) is running → ready, a preemption from a state this process has already left. Exit (D) is running → terminated. Admitted (E) is new → ready, the very first edge a process ever takes. Only completion lifts a waiting process.' },
    { q: 'Which of these does a thread own outright rather than share with its sibling threads in the same process?', options: [
      'The heap',
      'Its stack, registers, program counter and stack pointer',
      'The code section',
      'The open files',
      'The data section of globals declared outside any function',
    ], answer: 1, explain: 'The own census: a thread owns its stack, its registers, its program counter and its stack pointer — the execution-shaped parts. The heap (A), the code section (C), the open files (D) and the globals of the data section (E) all sit on the share side of the census, shared by every thread of the process — which is exactly why the shared-data race is possible at all.' },
    { q: 'POSIX Pthreads is best described as:', options: [
      'A specification (IEEE 1003.1c) that implementations conform to, not an implementation itself',
      'A kernel-level API exposed by the Windows operating system',
      'A Java class library that the JVM implements directly on the hardware',
      'A compiler-directive scheme such as #pragma omp',
      'A many-to-many mapping of user threads onto kernel threads',
    ], answer: 0, explain: 'Pthreads is the IEEE 1003.1c specification — a standard that implementations conform to, not an implementation. B describes the Windows API, the kernel-level library. C muddles the Java API, which is implemented on the host’s library — the Windows API under the JVM on Windows, Pthreads on UNIX, Linux and macOS — never directly on the hardware. D describes OpenMP, one of the implicit-threading schemes. E describes the many-to-many model from the model census, which is a mapping, not a library.' },
    { q: 'A producer walks a 4-slot ring using in = (in + 1) mod 4, starting at slot 0, with a consumer draining so the producer never stalls. The first five slots it fills, in order, are:', options: [
      '0, 1, 2, 3, 4',
      '1, 2, 3, 0, 1',
      '0, 1, 2, 3, 0',
      '0, 2, 4, 1, 3',
      '0, 1, 2, 3 — the walk then halts, because a 4-slot ring admits only four fills',
    ], answer: 2, explain: 'From slot 3 the next index is (3 + 1) mod 4 = 0, so the fifth fill lands back on slot 0: the walk is 0, 1, 2, 3, 0, and around again. A imagines a fifth slot — indices run 0…3 only. B starts one slot late; the producer starts at slot 0. D scrambles the order. E is the trap: the ring refills — with a consumer draining, the producer wraps, and it is the counter version (a count running 0…4) that distinguishes empty from full, the rendezvous chapter 4 will guard.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Recite the state census and the transition census, then state the single-core law in one sentence.', solution: [
        'Take the states first: new, ready, running, waiting, terminated — five, with no sixth hiding anywhere.',
        'So the transitions: admitted (new → ready), scheduler dispatch (ready → running), interrupt (running → ready), exit (running → terminated), I/O or event wait (running → waiting), I/O or event completion (waiting → ready) — six named edges.',
        'Now the law: only one process can be running on any processor core at any instant, while many processes may be ready and waiting.',
        'Check: five states, six transitions — the census the state diagram of seat 2.1 banked.',
        'Hence any trace you are ever handed walks these six edges only; a seventh edge is a fabrication.',
      ], answer: '5 states · 6 transitions · one running process per core at any instant.' },
      { q: 'State the fork() return-code census, then say what execlp("/bin/ls", "ls", NULL) does to the child, and when exec() returns.', solution: [
        'Take the census: 0 in the child, the child’s pid — a positive integer — in the parent, −1 on error; the only difference between the two processes is this return code.',
        'So the child begins with a copy of the parent’s address space, and both continue execution at the instruction after fork().',
        'Now the fold: execlp("/bin/ls", "ls", NULL) overlays the child’s address space with the /bin/ls program — the copy is replaced.',
        'Check: exec() does not return control unless an error occurs; a successful exec never comes back.',
        'Hence the fork-then-exec pair is copy-then-replace — the pattern the trades ledger prices.',
      ], answer: '0 · child pid · −1; the child overlays its address space with /bin/ls; exec() returns only on error.' },
      { q: 'Write the own/share census in full, then the four benefits with one clause each.', solution: [
        'Take what a thread owns: its stack, its registers, its program counter, its stack pointer.',
        'So what sibling threads share: the code section, the data section (the globals declared outside any function), the heap, the open files and the signals.',
        'Now the four benefits: responsiveness — the UI thread keeps answering; resource sharing — one address space; economy — creation cheaper than a process; scalability — parallelism on multicore.',
        'Check: four owns, five shares, four benefits — the census of seat 2.3 complete.',
        'Hence a thread context switch does not change the address space — no page-table swap — cheaper than a process switch, which pays the address-space change too.',
      ], answer: 'owns: stack, registers, program counter, stack pointer; shares: code, data, heap, open files, signals; benefits: responsiveness, resource sharing, economy, scalability.' },
      { q: 'Name the three main thread libraries; for each, say what kind of thing it is; give the IEEE number for Pthreads and the host mapping for the Java API.', solution: [
        'Take the census: POSIX Pthreads, the Windows API, the Java API — three.',
        'So their kinds: Pthreads is a specification, not an implementation (IEEE 1003.1c); the Windows API is kernel-level; the Java API is implemented on the host’s library — the Windows API under the JVM on Windows, Pthreads on UNIX, Linux and macOS.',
        'Now check the number: IEEE 1003.1c — the forgettable that day 3 of the drill re-queues.',
        'Check: three libraries — one specification, one kernel-level API, one host-implemented API.',
        'Hence the summation flagship: all three herd threads onto the same task, and the totals are identical — summing 1..N gives 15 for N = 5, 36 for N = 8, 55 for N = 10, and 5,050 for N = 100.',
      ], answer: 'Pthreads (IEEE 1003.1c, a specification), the Windows API (kernel-level), the Java API (on the host’s library).' },
    ] },
    { level: 'L2', questions: [
      { q: 'A parent runs three fork() calls with a wait() between every two of them. What is the process census, and why does it hold? Contrast it with three plain forks.', solution: [
        'Take the guarded chain: fork(), wait(), fork(), wait(), fork() — a wait() between every two forks.',
        'So after the first fork the parent calls wait(NULL) and moves off the ready queue until the child terminates — it cannot reach the second fork while the first child lives.',
        'Now the census at the second fork: the first child is gone, so exactly one process — the parent — forks again; the living census at each fork is the parent plus at most one child.',
        'Check: 3 forks, each issued by the waiting parent, give 3 children plus the parent = 4 = n + 1.',
        'Hence the wait-collapse: with a wait() between every two forks, n forks give n + 1 processes; without the waits, 3 plain forks give 2³ = 8 processes in all.',
      ], answer: 'n + 1 = 4 processes (the parent plus 3 children); plain forks would give 2³ = 8.' },
      { q: 'Four plain forks, no waits: how many processes in all, and how many children? Then the same four forks with a wait() between every two: what census?', solution: [
        'Take n = 4 plain forks: every living process that reaches a fork becomes two, so the census doubles at each call.',
        'So after four doublings the total is 2⁴ = 16 processes in all.',
        'Now subtract the one parent: 16 − 1 = 15 children.',
        'Check against the pins: 4 forks → 16 processes, 15 of them children — exactly the banked pair.',
        'Hence with a wait() between every two forks the census collapses to n + 1 = 5 — the parent plus 4 children, the chain never doubling.',
      ], answer: '2⁴ = 16 in all, 15 children; with the waits, n + 1 = 5.' },
      { q: 'Walk the trace. A shell is running. It forks; the parent calls wait(NULL); the child execlps /bin/ls, which reads the directory (an I/O), lists it, and signals exit(). Name every transition each process takes, with its census name.', solution: [
        'Take the child first: created new → admitted (new → ready) → scheduler dispatch (ready → running) → it calls execlp, which overlays the address space but creates no new process — the exec is not a transition; the child simply keeps running new code.',
        'So the directory read: running → waiting (I/O or event wait) — the disk must answer.',
        'Now the answer arrives: waiting → ready (I/O or event completion), then scheduler dispatch (ready → running) — the listing finishes and the child signals exit(): running → terminated (exit).',
        'Check the parent: it was running, called wait(NULL), and moved off the ready queue — running → waiting (I/O or event wait) until the child terminates.',
        'Hence when the child’s exit() completes the parent’s wait: waiting → ready (I/O or event completion), then scheduler dispatch (ready → running), and the parent resumes from the wait call. Every edge in the walk is one of the six named transitions; the trace visits waiting twice — once per process — and never leaves the census.',
      ], answer: 'child: admitted, dispatch, I/O wait, completion, dispatch, exit · parent: event wait, completion, dispatch — the parent resumes from the wait call.' },
      { q: 'A producer starts at slot 0 of a 4-slot ring with in = (in + 1) mod 4. List the first five slots it fills. Then explain how the counter version distinguishes empty from full.', solution: [
        'Take the walk: slot 0 first; in becomes (0 + 1) mod 4 = 1.',
        'So the fills run 0, then 1, then 2, then 3 — four slots, one pass.',
        'Now the fifth fill: in = (3 + 1) mod 4 = 0 — the producer is back at slot 0 and the walk continues around.',
        'Check: 0 → 1 → 2 → 3 → 0, and around again — the ring the bounded buffer of seat 2.4 banked.',
        'Hence the counter version: a count that runs 0…4 — count 0 is empty, count 4 is full; the bare index cannot tell, because slot 0 is both the first fill and the first refill.',
      ], answer: '0, 1, 2, 3, 0; the counter runs 0…4, so 0 is empty and 4 is full.' },
      { q: 'Two threads of one process run on a single core; the same two run on a two-core machine. Name each case with the census, and say why a thread context switch costs less than a process switch.', solution: [
        'Take the single core: one core interleaves the two threads — the appearance of simultaneous execution is concurrency.',
        'So the two cores: actual simultaneous execution — parallelism; a multicore machine runs truly in parallel, a single core only interleaves.',
        'Now the switch: a thread context switch does not change the address space — no page-table swap is paid.',
        'Check: the two threads share one address space — code, data, heap, open files, signals — so switching between them switches only the owned parts: stack, registers, program counter, stack pointer.',
        'Hence a process switch pays the address-space change too, which is why the economy benefit names thread creation and switching as the cheaper side of the ledger.',
      ], answer: 'single core = concurrency (interleaving); two cores = parallelism (simultaneity); a thread switch skips the address-space change.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Plan a browser’s threads: name four threads, say what each is for, and state exactly what each owns and what all four share. Then say what changes on a single-core machine.', solution: [
        'Take four threads: the UI thread (keeps answering input), the rendering thread (paints pages), the network thread (fetches), and the disk thread (reads the cache from storage).',
        'So what each owns outright: its stack, its registers, its program counter, its stack pointer — the own census, four times over.',
        'Now what all four share: the code section, the data section (the globals declared outside any function), the heap — where the page state and the cache live — the open files, and the signals — the share census, once for the process.',
        'Check the benefits: responsiveness — the UI thread keeps answering while a fetch is in flight; resource sharing — one address space; economy — creation cheaper than a process; scalability — on multicore the four run truly in parallel.',
        'Hence on a single core the same four threads only interleave — concurrency, the appearance of simultaneity — and the page still paints, a little later.',
      ], answer: 'four threads (UI, rendering, network, disk), each owning stack, registers, program counter, stack pointer, all sharing code, data, heap, open files, signals; single core = interleaving.' },
      { q: 'A program runs fork(); fork(); fork(); and then exactly one of the children calls execlp("/bin/ls", "ls", NULL). (a) How many processes exist right after the third fork? (b) After the exec, how many run the parent’s code and how many run /bin/ls? (c) What changes if a wait() is inserted between every two forks?', solution: [
        'Take (a): three plain forks double the census at each call — 2³ = 8 processes in all, the parent plus 2³ − 1 = 7 children, each with its own copy of any data.',
        'So (b): the exec overlays one child’s address space with /bin/ls — it creates nothing and returns nothing, because exec() does not return control unless an error occurs.',
        'Now count after the fold: 7 processes still run the parent’s code, and 1 runs /bin/ls — the total stays 8; the exec changed code, never census.',
        'Check (c): with a wait() between every two forks the parent waits, the chain never doubles — the census collapses to n + 1 = 4.',
        'Hence the register’s favourite trick: read the waits first, count the doublings second — 2ⁿ plain, n + 1 guarded, and the exec never changes a census.',
      ], answer: '(a) 8; (b) 7 run the parent’s code, 1 runs /bin/ls; (c) n + 1 = 4.' },
      { q: 'Choose the IPC for two tasks: (i) a strict request/reply exchange between two processes that do not trust each other; (ii) a high-throughput video pipeline between two cooperating threads of one process. Pick shared memory or message passing for each, name the trade you accept, and state the pipe rule.', solution: [
        'Take (i): distrust wants walls — message passing, where the kernel brokers every send; its mailboxes may be direct or indirect, its calls blocking or non-blocking, its buffering zero, finite or infinite.',
        'So the accepted trade: safety walls versus the copies — every message crosses a boundary, and the kernel copies it across.',
        'Now (ii): throughput wants no copies on the data path — shared memory: the bounded buffer, one region both threads map, the 4-slot ring walked by in = (in + 1) mod 4.',
        'Check the trade: speed versus unsynchronised danger — two writers on one datum is the shared-data race, and the rendezvous that guards it belongs to ch.4, named here, not solved.',
        'Hence the pipe rule for the in-between case: pipes are unidirectional — half-duplex — so bidirectional flow costs two pipes.',
      ], answer: '(i) message passing — walls over copies; (ii) shared memory — speed over the unsynchronised danger; pipes are half-duplex, two for both ways.' },
      { q: 'A process is preempted mid-run and resumed later. Walk the eight PCB fields and say which ones make the restart exact, and which ones merely re-queue, record or identify it. What is the PCB’s one-sentence job?', solution: [
        'Take the preemption: the process leaves running via interrupt (running → ready) — nothing has died, so everything it is must be parked somewhere.',
        'So the restart-exact fields: the program counter and the CPU registers reload the exact execution point; the memory-management information (base and limit, page tables) restores the address space; the process state field itself says ready.',
        'Now the re-queue, record and identify fields: CPU-scheduling information (priority, queue pointers) puts it back in line; accounting information (CPU and real time used) accrues; I/O status (devices, list of open files) keeps its holdings; the process number (pid) says who it is.',
        'Check: eight fields — state, pid, program counter, CPU registers, CPU-scheduling information, memory-management information, accounting information, I/O status; in Linux this is the C structure task_struct.',
        'Hence the one-sentence job: the PCB is the repository for all the data needed to start, or restart, a process.',
      ], answer: 'program counter + CPU registers + memory-management information make the restart exact; the other five re-queue, record or identify; the PCB is the repository for all the data needed to start, or restart, a process.' },
      { q: 'A friend scores 6 of 10 on the self-test: every L1 recall question lands, but the library names, the IEEE number, the three models and the ring’s counter version all miss. Draft their one-week drill against the unit’s censuses, day by day, with a pass mark per day.', solution: [
        'Take the misses: all of them are forgettables — names and numbers with no load-bearing structure (the library census, the IEEE 1003.1c tag, the model census, the counter running 0…4).',
        'So the split: keepers — the state census, the fork arithmetic, the own/share census — need few visits because they carry the rest; forgettables need scheduled visits because they are arbitrary.',
        'Now the week: keepers on days 1 and 2 (the five states and six transitions; the 2ⁿ and n + 1 arithmetic), forgettables on days 3, 4 and 5 (the three libraries and IEEE 1003.1c; the own/share census holding its four benefits; the three models and the 4-slot ring with its counter 0…4), the self-test re-run on day 6, the doorstep on day 7 — the calendar in the figure below.',
        'Check each day against a census: a drill without a census to check is rereading, not drilling.',
        'Hence day 6’s re-run is the honest gate: 10 of 10 with every census complete closes the unit; anything less re-queues the missed day, never the whole week.',
      ], answer: 'keepers on days 1–2, forgettables on days 3–5, the re-run on day 6, the doorstep on day 7 — pass mark: every census complete, 10 of 10 by day 6.', figures: [
        { caption: 'The one-week drill calendar: day 1 the state census, day 2 fork arithmetic, day 3 the library census and IEEE 1003.1c, day 4 the own/share census, day 5 the models and the 4-slot ring, day 6 the self-test re-run, day 7 the doorstep — keepers early, forgettables scheduled, the honest gate on day 6.', svg: os2RWeekPlanSvg() },
      ] },
    ] },
  ] },
]
