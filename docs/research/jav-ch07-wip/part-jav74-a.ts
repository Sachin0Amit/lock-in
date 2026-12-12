import type { Block } from '../../../src/data/library/types'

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
