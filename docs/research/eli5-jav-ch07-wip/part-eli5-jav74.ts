import type { Block, Lesson } from '../../src/data/library/types'
export const blocks74a: Block[] = [
  {
    kind: 'heading',
    text: 'The executor verdict — tasks, not threads',
  },
  {
    kind: 'para',
    text: 'Lessons 7.1 through 7.3 taught the Sahyadri Trek Club what concurrency costs. The broken sign-up counter showed two desks silently losing registrations to a race. The memory model showed that even an honest read needs the happens-before contract behind it. The immutable answer showed that the cleanest escape is state nobody can change. But one craft question was quietly postponed each time. Who actually runs the work? Until now the club’s answer has been the raw **thread** — one fresh worker hired for every batch. You write new Thread, then start, and off the helper goes. That is the very door 4.2 priced when Runnable first appeared as a task contract. Two desks and two batches? The pattern carries that comfortably. Now picture the harder day: the club faces two thousand small jobs, and the pattern strains badly. Why? A thread is expensive to hire and expensive to keep. Each one costs memory. Each one costs the operating system’s attention. And nothing in the pattern bounds how many threads exist at once. The club needs a steadier door.',
  },
  {
    kind: 'para',
    text: 'The executor verdict is the chapter’s fourth answer: tasks, not threads. Say it slowly. A **task** is a unit of work — one logical thing the club wants done, like stamping one sign-up or costing one trip. A thread is a mechanism, one way of running a task. From this lesson onward the mechanism is the pool’s business rather than the club’s. The **Executor** is the object that owns the whole lifecycle. The club describes work and submits it. The Executor decides which thread runs it, when it runs, and how many threads exist at all. Submission is decoupled from execution. The desks become producers of work. The pool’s workers become its consumers. The shape underneath is the producer-consumer hand-off the Operating Systems volume priced from the scheduling side. And Java’s own Executor interface is almost embarrassingly small — a single execute method accepting a Runnable. Yet the entire framework of this lesson stands on it. A very small door can hold up a very big house.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The executor verdict — own the work, rent the mechanism',
    text: 'The novice’s reflex is to hire a thread per job: new Thread, start, hope. The craft’s reflex is different. Describe the job. Hand it to an **ExecutorService** — the Executor’s grown-up door, the one that carries the receipts and the close. The pool reuses its workers across the whole season of tasks. It bounds how many threads exist. It owns the lifecycle, so the club never writes join, never names a worker, never retires one by hand. The thread is an implementation detail of the execution policy. The task is the thing the program actually means. In five-year-old words: do not hire a brand-new helper for every little chore. Keep two steady helpers instead. Write each chore on a small note and hand it over. The helpers swap notes all season, and nobody hires anybody new.',
  },
  {
    kind: 'para',
    text: 'The task census has exactly two contracts, and 4.2 already owns the first. **Runnable** is the one-abstract-method interface whose run takes nothing and returns nothing. That is the fire-and-forget contract — the right shape when the work is its own point. Stamp the ledger. Log the arrival. Publish the snapshot. Nobody needs an answer back. **Callable** is the value-returning contract, and it is new to this lesson. Its single method call returns a value of the chosen type. It is also allowed to throw checked exceptions, which run is not. That makes Callable the honest shape whenever the club wants an answer back. A cost. A count. A found trailhead. The entire second half of this lesson is about what happens to that answer between submit and get. In prose we say a Callable of Integer or a Future of Integer. The angle brackets live in the code, where the compiler can check them.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Executor',
        def: 'The interface that owns task execution. It accepts work — a Runnable — and decides how, where and when it runs. One tiny method, execute. A whole framework stands on that one door.',
      },
      {
        term: 'ExecutorService',
        def: 'The Executor grown up. It carries the receipts — submit and invokeAll for the work — and the lifecycle doors: shutdown, awaitTermination and isTerminated for the honest close.',
      },
      {
        term: 'Runnable',
        def: 'The fire-and-forget task contract from 4.2. One abstract method, run. It takes nothing and returns nothing — the work itself is the point.',
      },
      {
        term: 'Callable',
        def: 'The value-returning task contract. One abstract method, call. It returns a value of the chosen type and may throw checked exceptions. Ask this one for an answer.',
      },
      {
        term: 'Thread pool',
        def: 'A bounded crew of worker threads, reused across many tasks instead of hired fresh each time. The club’s census is newFixedThreadPool(2) — two desks, two workers, one submission queue.',
      },
      {
        term: 'Worker',
        def: 'One pool thread. Its whole life is one loop: take the next task from the queue, run it to completion, go back for the next. It never dies between tasks.',
      },
      {
        term: 'Execution policy',
        def: 'The answers to what runs where: how many threads, how many queued tasks, in what order. The policy belongs to the Executor — never to the code that submits.',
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
    text: 'The pool census for the club is newFixedThreadPool(2). The factory builds an ExecutorService with exactly two **worker** threads — the steady helpers who take tasks and never die between them. Two desks, two workers, the same pair 7.1 opened the chapter with. And nothing more. No unbounded growth. No hiring spree. The two workers have a simple life, as figure 1 draws it: take the next task from the submission queue, run it to completion, return for the next. When a worker finishes a task it does not die. It goes back to the queue. Why? The whole economics of the pool is reuse. The cost of hiring a thread is paid once and amortised across the season. And the fixed pool bounds the damage. Submit 2,000 tasks and it does not hire 2,000 threads. It queues the work and drains it two at a time. That is exactly the bounded, honest behaviour the raw thread-per-task pattern cannot promise.',
  },
  {
    kind: 'figure',
    caption: 'The pool of 2. One submission queue holds the 2,000 tasks — 1,000 submitted by each desk; the two workers take a task, run it to completion and return for the next; the completed column records finishes in order of completion, not submission. The strip carries the law: the Executor owns the thread lifecycle, and the pool drains in completion order.',
    svg: jav74PoolSvg(),
  },
  {
    kind: 'para',
    text: 'The submit census has two doors, plus a batch door. The plain door is **execute**, inherited from the Executor interface itself. It accepts a Runnable and hands back nothing. The fire-and-forget contract has nothing to hand back. The receipted door is **submit**. It accepts a Runnable or a Callable, and it returns a **Future** immediately — the receipt for an answer still in flight. It comes back before the work has run. Often it comes back before the work has even started. The batch door is **invokeAll**. Hand it a whole collection of callables. It submits every one, waits for all of them, and returns the list of receipts in the same order the tasks were given. Three verbs, three intents. The OCP register drills all three, so the census is worth reciting cold: execute the fire-and-forget, submit the receipted single, invokeAll the batch. Can you say the three doors without peeking?',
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
    text: 'Three recognition families recur on the OCP register. First, the doors: execute takes a Runnable and returns void, while submit takes a Runnable or a Callable and returns a Future. That is the single most drilled distinction in the executor unit. Second, the lifecycle: what shutdown refuses, what awaitTermination waits for, what isTerminated answers. The next section prices all three. Third, the pool factories: newFixedThreadPool for the bounded crew, newCachedThreadPool for the elastic one that grows on demand, newSingleThreadExecutor for the one-worker line. The club’s answer is the fixed pool of 2, and the exam expects you to say why. In five-year-old words: the exam likes to ask about doors. One door gives no receipt. One door gives a receipt at once. One door takes a whole basket of jobs in one go. And the club’s pool is the small steady one — two helpers, no surprises, all season long.',
  },
  {
    kind: 'para',
    text: 'Something new slipped into the submit census. submit hands back a Future, and the club has not yet met that type properly. It is the receipt for an in-flight result — proof that the pool owes the club a value, collectable the moment the value exists. Think of the token from the tea stall. You order and pay now. The snack is still cooking. The token is your proof that something is coming. The receipt is the subject of the next section, because the two-callable walk that anchors this lesson runs entirely on receipts: two costs computed in parallel, two Futures honoured at their own pace, and one merged census at the end.',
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
    text: 'The moment the club calls submit, the pool hands back a Future. And the first thing to understand about it is this: it is not the answer. It is the receipt for an answer that does not exist yet. The task may still be waiting in the queue. It may be running on a worker right now. Either way, the receipt is the club’s proof that the pool owes it a value. Why does the receipted door exist at all? Because the calling desk should not have to stand still while the work runs. submit returns at once. The desk gets on with its own paperwork. The value is collected later. Collection is the job of **get** — the door this whole census turns on. It blocks until the answer exists. It hands the value over the moment it does. And it returns immediately if the task has already finished. The receipt can also be asked politely: isDone reports whether the answer exists yet. A submitted task can even be cancelled. But get is the door the pinned walk uses.',
  },
  {
    kind: 'para',
    text: 'The pinned walk prices the whole census. The club is costing next weekend. One job is a Kalsubai DayTrip — fee 500 with 12 seats, the fee-times-seats arithmetic ch. 4 pinned. The other is a Harishchandragad Expedition — fee 450 with 10 seats, plus the 2,500 expedition base. Each cost becomes a Callable of Integer. Both are submitted to the pool of 2: two workers, two tasks, genuine parallelism. The Kalsubai lambda computes 500 × 12. The Harishchandragad lambda computes 450 × 10 + 2,500. The two receipts come back in an instant. Neither desk has waited for anyone’s arithmetic but its own. That is the whole prize, and it is worth saying twice.',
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
    title: 'Illustration 1. Send the two trip-cost callables through the pool and predict the merged census',
    steps: [
      'Take the two pinned trips. The Kalsubai DayTrip: fee 500, 12 seats. The Harishchandragad Expedition: fee 450, 10 seats, plus the 2,500 expedition base from ch. 4’s Trip arithmetic.',
      'So, wrap each cost as a Callable of Integer. The Kalsubai lambda computes $500 \\times 12$. The Harishchandragad lambda computes $450 \\times 10 + 2{,}500$. Submit both to the pool of 2, and each submit hands back its Future receipt at once — before either cost exists.',
      'Now, the two workers run the two callables in parallel. Neither desk waits for the other’s arithmetic. Each receipt is honoured the moment its own answer exists, and the fast cost lands first, whatever order they were submitted in.',
      'Check the arithmetic cold. $500 \\times 12 = 6{,}000$ — the DayTrip census. And $450 \\times 10 + 2{,}500 = 7{,}000$ — the Expedition census. The merged get() fold collects the two answers and adds them.',
      'Hence the merged census prints 13,000. Two Futures. One merge. And every number was pinned before the program ran.',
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
    note: 'DayTrip = fee × seats. Expedition = fee × seats + the 2,500 base. The two receipts merge by plain addition. The pool only decides WHEN each term exists — never what the terms are. The arithmetic stays the club’s.',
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
    text: 'An ExecutorService has a life. It is born open, and it should die closed — never abandoned mid-season. While it is open, submit is welcome. The club submits registrations all morning: 1,000 tasks from each desk, 2,000 through the pool, and the queue simply grows behind the two workers. The close is a discipline of two calls in a fixed order. **shutdown** is the graceful door. After it, the pool refuses all new work — a late submission is turned away with a RejectedExecutionException. But every task already submitted, running or queued, still runs to completion. **awaitTermination** is the honest close: the calling thread waits out the drain, bounded by a timeout the club chooses. And **isTerminated** is the all-done verdict — true only when shutdown has been called and the very last task has finished. The pinned discipline is the pair in order: shutdown, then awaitTermination. The graceful refusal first. The honest wait second.',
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
    text: 'Price the drain with figure 1’s census: 2,000 tasks, 2 workers. At any instant at most two tasks run. The rest wait in the queue. Each worker finishes one task and immediately takes the next. And the honesty is the ORDER. The pool drains in order of completion, not submission. A fast task submitted late can finish before a slow task submitted early. Nothing in the contract promises any arrival order at all. When the last task finishes, the pool crosses to terminated. The two workers are retired by the pool itself. isTerminated answers true. Now notice what the club never did. It never wrote join. It never named a thread. It never retired a worker by hand. The Executor owned the lifecycle from the first submit to the last breath.',
  },
  {
    kind: 'para',
    text: 'The executor owns the threads, but the club still owns the locks — and here is the warning that earns its own family of exam questions. Suppose desk one needs the roster and the ledger together. It takes the roster’s monitor first, then the ledger’s. Now suppose desk two needs the same two, and takes them the other way round: ledger first, then roster. Watch the unlucky timing. Desk one holds the roster and reaches for the ledger. At that very moment, desk two holds the ledger and reaches for the roster. Each desk holds one lock and waits forever for the other. Neither moves. Neither throws. No error is printed. The two workers simply stand still for as long as the program lives. This is **deadlock** — the closed circle where each holds one, each waits, and neither moves. The database world can detect a deadlocked cycle and abort one transaction to save the rest. The Java runtime does neither — no detection, no victim, no recovery. The only rescue is to restart the program and hope the unlucky timing does not return.',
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
    text: 'If two desks can each hold a lock the other needs, they must take those locks in ONE agreed order, everywhere — all-or-nothing. It is not enough that each method looks reasonable on its own. Both orders look reasonable. Only one of them is safe. The left hand must know what the right hand is doing. And the cycle, once closed, is permanent: no exception, no warning, no rescue from the JVM — only a restart and a quieter hope. The rule is a census question too. Whenever you see two nested synchronized blocks, ask: does any other path take the same two monitors in the opposite order? In five-year-old words: two friends each grabbed one toy, and each wants the other’s toy too. Neither lets go. Neither asks for help — and no grown-up is coming. The fix is simple. Everyone agrees to pick up the toys in the same order, every single time. Then nobody ever waits forever.',
  },
  {
    kind: 'para',
    text: 'Locks, then, remain the club’s sharpest tool even under the pool’s management. And that is exactly why the next section reaches for doors that need no locks of ours at all. The java.util.concurrent package ships collections that arrive thread-safe by construction. They are striped, copied, and queueing behind the scenes. So the fee ledger, the subscriber list and the registration hand-off can all live without a single synchronized block written by the club. The concurrent census has three doors, and each one fits a club job exactly. Ready to walk through all three?',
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
    text: 'The chapter’s earlier census of shared mutable state ended with three treatments. Confine it to one thread. Guard it with a lock. Or remove it by making it immutable — and 7.3 argued hard for the third. But some state refuses to be removed. The fee ledger must accept new registrations all season. The subscriber list must admit a new member now and then. The work queue must absorb whatever the desks produce. For state like that, the library offers a fourth answer — one the club could not have built by hand in a single lesson. Collections that arrive thread-safe by construction, guarded so thoroughly that the guard never shows in the club’s code. The census has three doors, and each one fits a club job exactly. Let us meet them one at a time.',
  },
  {
    kind: 'para',
    text: 'The first door is **ConcurrentHashMap** — the striped map, the fee ledger read and written by both desks. Its craft is **lock striping**. The map’s interior is divided into stripes, like lanes in a pool. A write locks only the stripe it touches, never the whole table. So two desks writing different stripes never wait for each other. And a reader never waits at all, because get is lock-free. **putIfAbsent** is the door’s atomic compound: check whether the key is present and install it if not — one indivisible step, like a single stamp of one inked stamp. That is the promise a plain HashMap cannot make, even though the same two calls exist on it. Why not? Because between a separate check and a separate put, another desk can always act. And the map is honest about its limits. Under concurrent writes, size is an estimate, not a census. The number is computed while the map is changing, and the class does not pretend otherwise.',
  },
  {
    kind: 'para',
    text: 'The second door is **CopyOnWriteArrayList** — the subscriber list. The discipline is in the name. Every mutation copies the underlying array, writes into the fresh copy, and swaps the reference over. It is like redrawing the sign-up sheet on a fresh page, then pinning the new page over the old one. So a reader never locks, never blocks, and never sees a half-written list. It simply holds the snapshot that existed when it started reading. The club’s subscriber list is this door’s perfect customer: five members, read on every page the desks render, edited only when someone joins or leaves. A multitude of readers. A handful of writers. The door would be the wrong answer for a list mutated in a tight loop, because every write pays for a whole copy. The census is always about matching the door to the job.',
  },
  {
    kind: 'para',
    text: 'The third door is **BlockingQueue** — the registration queue. Its three verbs are a courtesy census. **offer** is the honest attempt: true if the item went in, false if it did not — never an exception for a full or empty queue. **poll** is the honest peek: the head of the queue, or nothing when the queue is empty. **take** is the patient door: it waits until work actually arrives. Behind it, the desks and the trip desk finally have the hand-off 7.1 lacked. A registration desk offers finished sign-ups into the queue. The trip desk takes the next one. And the queue itself is the synchronisation, with not one lock written by either side. The producers produce. The consumers consume. The work crosses safely between them, desk to desk.',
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
    text: 'Chapter 6.1 priced the fail-fast door. A plain collection’s iterator keeps a modification count. If the collection changes under the iteration, the very next step throws ConcurrentModificationException — loudly, on purpose, because a walk over a shifting structure is a walk over a lie. The echo prices that door again on the concurrent stage. A plain HashMap iterated by one desk while the other writes? It throws — the fail-fast contract doing its work in the middle of registration week. The ConcurrentHashMap iterated under the same race does not throw. Its iterators are **weakly consistent**: they may or may not reflect writes made after the walk began, but they never return the same entry twice and never throw. A quiet, approximate walk of a changing map is often the honest choice. An exception at the busiest moment of the season rarely is.',
  },
  {
    kind: 'para',
    text: 'The legacy door deserves its name in full: **Collections.synchronizedMap**. It exists. It works. For years it was the standard answer — every call wrapped in one lock, so each get and put is individually safe. But the lock is global. Every reader waits for every other reader. And iteration, being a sequence of calls rather than one call, still needs the manual synchronized block on the map, or the fail-fast exception returns. The concurrent classes are the modern census — striped instead of global, lock-free where they can be, honest about what they cannot promise. And when an exam shows a synchronizedMap and calls its iteration safe because every call is locked, that is the tell. Safe calls do not add up to a safe compound.',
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
      'Take the three jobs as pinned. The fee ledger: both desks read and write it all through registration week. The subscriber list: five members that every rendered page reads but only the committee edits. The registration queue: the desks hand finished sign-ups to the trip desk through it.',
      'So, price the ledger first. It is written concurrently from two desks, and a registration sometimes needs a check-and-put — the striped map is the door: no full-table lock, lock-free get, putIfAbsent the atomic compound, and an honest size estimate.',
      'Now, price the subscriber list. Readers vastly outnumber writers — five members, edits rare. Copying the array on each mutation costs little, and every reader holds a stable snapshot without ever locking: the copy-on-write list.',
      'Check the registration queue. The desks produce work, the trip desk consumes it, and the hand-off needs a door that waits — offer the honest attempt, poll the honest peek, take the waiting consumer: the blocking queue.',
      'Hence the census: the ledger to the striped map, the subscribers to the copy-on-write list, the hand-off to the blocking queue. Three doors, three jobs — and not one synchronized block written by the club.',
    ],
    answer: 'The ledger goes to ConcurrentHashMap, the subscriber list to CopyOnWriteArrayList, and the work hand-off to BlockingQueue.',
  },
  {
    kind: 'heading',
    text: 'The modern doorsteps — and the chapter’s craft close',
  },
  {
    kind: 'para',
    text: 'The Future census has one honest limitation: get blocks. The calling thread spends its wait doing nothing. And if the answer feeds a second computation, and that feeds a third, the receipts pile up into a ladder of blocking waits. The modern doorstep is **CompletableFuture** — the compositional future. It implements Future, so get still exists. But it adds the pipeline doors. **thenApply** is the map: hand it a function, and it returns a new future holding that function’s answer, computed when the first answer exists. **thenCombine** is the merge: hand it a second future and a combining function, and it returns a future holding both answers joined. The shape is 6.2’s stream pipeline reborn on the asynchronous stage — source, stage, stage, terminal. You describe the pipeline once. It runs when the answers exist. No thread blocks anywhere in the describing code.',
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
    text: 'The second doorstep is the platform’s own direction: the virtual threads, Java 21’s Thread.ofVirtual. A **virtual thread** is a thread the JVM manages itself, instead of asking the operating system. It is light enough that a program can hold millions of them, each waiting patiently on its own answer. The LTS honesty cuts both ways. Virtual threads arrived in Java 21, the long-term-support line. They change the economics of thread-per-task without changing one syllable of this chapter’s discipline. A virtual thread that shares mutable state still races. It still needs the happens-before contract. It still wants the immutable answer first. The pool remains the honest default for the club’s bounded work. The doorstep is named because the platform is walking toward it — and an engineer who meets it in a later season should recognise where it came from.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens — the standing exams of this lesson',
    text: 'Three recognition families recur from this lesson. The executor lifecycle — what shutdown refuses, what awaitTermination waits for, what isTerminated answers. The putIfAbsent recognition — the atomic compound against the two-step race, with the size-is-an-estimate honesty beside it. The lock-ordering question — spotting the two paths that take the same locks in opposite orders. Add the Future census — what submit returns and when get returns — and the fail-fast echo: which map throws under concurrent iteration and which never does. These are drills, not trivia. Each one is a production bug wearing an exam mask. In five-year-old words: the exam asks three little questions. How does the pool close its shop? Which map keeps its promises under a race? And which two friends must always pick up their toys in the same order?',
  },
  {
    kind: 'para',
    text: 'That closes the chapter’s arc. The broken counter taught atomicity. The memory model taught visibility. The immutable answer taught the design escape. And the executor craft taught the club to run its work through a pool it never has to manage, behind collections that guard themselves. Chapter 8 — The Effective Craft — cashes all of it: the creation idioms that produce immutable carriers safely, the equals and hashCode discipline deepened, the immutability playbook of 7.3 turned into a daily habit, and a final census of the pitfalls that collect careless programs. The two desks close for the season. The craft opens. Take a breath — you have earned it.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club builds its pool with newFixedThreadPool(2), then submits a Callable that computes a trip cost. What does the call to submit hand back — and when does it come?',
        options: [
          'The computed cost itself — submit runs the Callable on the calling desk and returns its value synchronously',
          'Nothing at all — submit is a void door; the pool logs the result internally for later',
          'A new Thread object, already started, which the club must join by hand',
          'A Future — the receipt for the in-flight result, handed back immediately, before the cost exists',
          'An Optional holding the cost, empty while the pool is busy',
        ],
        answer: 3,
        explain:
          'The Future census is pinned: submit returns at once, before the work has run. What it returns is the Future — the receipt for an answer that does not exist yet, collected later through get(). Option 0 describes the synchronous world. If submit ran the work on the calling desk, there would be no concurrency to buy, and the whole point of the receipt is that the desk does not wait. Option 1 confuses submit with execute — the plain fire-and-forget door that returns void. Option 2 is the pre-executor world: the pool owns its threads, and the club never receives one to join. Option 4 names the wrong container. The Optional of 6.3 is the absence box; the Future is the in-flight receipt. Two contracts, two different problems.',
      },
      {
        q: 'The two desks have submitted their 2,000 tasks. Now the committee calls shutdown() on the pool. What is the pinned effect?',
        options: [
          'New submissions are refused, but every already-submitted task — running or queued — still runs to completion',
          'Every queued task is cancelled at once and the running tasks are interrupted mid-flight',
          'The pool keeps accepting work; shutdown merely records a preference to close later',
          'The call blocks until all 2,000 tasks finish, then returns — making awaitTermination redundant',
          'The program refuses to compile: shutdown may only be called after awaitTermination',
        ],
        answer: 0,
        explain:
          'The lifecycle census is pinned. shutdown is the graceful door: it refuses all new work, turning a late submit away with a RejectedExecutionException, while every submitted task, running or queued, completes. Option 1 describes shutdownNow — the abrupt door that cancels the un-started, a different tool for a different day. Option 2 understates the state change. After shutdown the pool is closing, and the refusal at the door is real, not a recorded preference. Option 3 swaps the two calls. shutdown returns immediately, and the waiting is exactly what awaitTermination exists to do — which is why the pinned discipline is the pair in order. Option 4 invents a rule with the order backwards. The pinned order is shutdown first, then awaitTermination.',
      },
      {
        q: 'Two desks race to register the same trail fee. On a plain HashMap, each desk runs containsKey, then put. What does putIfAbsent on a ConcurrentHashMap promise that the two-step door cannot?',
        options: [
          'It locks the entire map for the whole call, so no other desk can even read while it runs',
          'The check-and-put happens as ONE atomic compound — if the key is absent it is installed exactly once, the promise the two-step door cannot make',
          'It retries the whole map copy until no other desk has written, then installs the value',
          'It guarantees size() returns the exact entry count even while both desks are writing',
          'It throws ConcurrentModificationException when another desk writes between the check and the put',
        ],
        answer: 1,
        explain:
          'The putIfAbsent census is pinned. The compound is one indivisible step — check whether the key is present and install it if not — so exactly one claim lands. The same two calls made separately leave a window between the check and the put, and in that window another desk can act. Option 0 is the opposite of the striped design: the whole point is that there is no full-table lock, and get is lock-free. Option 2 invents a copy-and-retry protocol that exists nowhere in the door. Option 3 contradicts the honesty pin — size is an ESTIMATE under concurrency, not an exact census. Option 4 prices the wrong map. The concurrent map never throws the fail-fast exception, because its iteration is weakly consistent.',
      },
      {
        q: 'Desk one takes the roster lock, then the ledger lock. Desk two takes the ledger lock, then the roster lock. With unlucky timing, what happens — and what is the fix?',
        options: [
          'Nothing bad — mutual exclusion keeps the two desks politely serialised, so one waits its turn and both finish',
          'Each desk holds one lock and waits forever for the other — the deadlock; the fix is the all-or-nothing rule: every desk takes the two locks in one agreed order',
          'The JVM detects the cycle, chooses a victim desk and aborts it, the way a database server aborts a deadlocked transaction',
          'The second synchronized block throws IllegalStateException, so the desks cannot stay deadlocked for long',
          'The desks deadlock only when the pool has more than two workers; two workers can never close a cycle',
        ],
        answer: 1,
        explain:
          'The deadlock warning is pinned. With the two opposite orders and unlucky timing, each desk holds one monitor and blocks forever waiting for the other. Neither moves. Neither throws. And the fix is one fixed lock order, taken by every desk without exception. Option 0 mistakes the mechanism for the cure: mutual exclusion is exactly what lets each desk KEEP its lock while it waits, which is how the cycle closes. Option 2 credits the JVM with a rescue it does not perform — no detection, no victim, no recovery, only a restart. Option 3 invents an exception. The deadlock is silent, and that silence is precisely what makes it dangerous. Option 4 miscounts. Two threads and two locks are all a cycle needs, and the pool size has nothing to do with the monitors.',
      },
      {
        q: 'The pool of 2 computes the two pinned costs in parallel. The Kalsubai DayTrip: fee 500, 12 seats. The Harishchandragad Expedition: fee 450, 10 seats, plus the 2,500 expedition base. What merged census do the two receipts carry to the fold?',
        options: [
          '10,500 — the DayTrip arithmetic applied to both: 500 × 12 and 450 × 10, the base forgotten',
          '12,900 — the seats swapped between the trails: 500 × 10 and 450 × 12, plus the base',
          '15,500 — the base charged to both trips: 500 × 12 + 2,500 and 450 × 10 + 2,500',
          '10,000 — Rajgad’s fee 400 charged for the second trip: 500 × 12 and 400 × 10',
          '13,000 — 500 × 12 is 6,000, 450 × 10 + 2,500 is 7,000, and the merged census folds 6,000 + 7,000',
        ],
        answer: 4,
        explain:
          'The two-callable walk is pinned. The DayTrip is fee times seats: 500 × 12 = 6,000. The Expedition is fee times seats plus the base: 450 × 10 + 2,500 = 7,000. And the merged census is 6,000 + 7,000 = 13,000. Option 0 forgets the 2,500 base — 6,000 + 4,500 = 10,500, the DayTrip arithmetic forced onto an Expedition. Option 1 swaps the seats: 5,000 + 5,400 + 2,500 = 12,900 — plausible arithmetic over the wrong inputs. Option 2 double-charges the base: 8,500 + 7,000 = 15,500 — the Expedition surcharge paid twice. Option 3 substitutes Rajgad’s pinned fee 400 for Harishchandragad’s 450, landing 6,000 + 4,000 = 10,000 — the right shape over the wrong trail.',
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
            q: 'Route the pinned two-callable walk through the pool of 2. Predict every number the program prints: what each receipt carries, and the merged census.',
            solution: [
              'Take the two pinned trips. The Kalsubai DayTrip: fee 500, 12 seats — the fee-times-seats arithmetic. The Harishchandragad Expedition: fee 450, 10 seats, plus the 2,500 expedition base from ch. 4.',
              'So, wrap each cost as a Callable of Integer and submit both to the pool built with newFixedThreadPool(2). Two workers, two tasks. Each submit hands back its Future receipt at once, before either cost exists.',
              'Now, the workers compute in parallel. The Kalsubai call runs 500 × 12. The Harishchandragad call runs 450 × 10 + 2,500. Neither desk waits for the other’s arithmetic, and each receipt is honoured the moment its own answer exists.',
              'Check the arithmetic cold. 500 × 12 is 6,000. And 450 × 10 + 2,500 is 4,500 + 2,500 = 7,000 — the DayTrip and Expedition censuses exactly as ch. 4 pinned them.',
              'Hence the merged fold. get() on the first receipt hands back 6,000. get() on the second hands back 7,000. And the printed merged census is 6,000 + 7,000 = 13,000.',
            ],
            answer:
              'The Kalsubai receipt carries 6,000, the Harishchandragad receipt carries 7,000, and the merged census prints 13,000.',
          },
          {
            q: 'The 2,000-task drain. Each of the two desks submits 1,000 tasks to the open pool of 2. Then the committee calls shutdown — and one late task arrives after the close. Predict what the workers do, what happens to the late task, and the order the finishes arrive in.',
            solution: [
              'Take the census: 1,000 tasks from each desk, 2,000 tasks total, and a pool built with newFixedThreadPool(2) — two workers and one submission queue.',
              'So, at any instant at most two tasks run. The other 1,998 wait in the queue. Each worker takes the next task the moment it finishes one. The pool owns the pacing, and the desks do not steer it.',
              'Now, shutdown closes the door. Every one of the 2,000 already-submitted tasks still runs to completion — the graceful close. But the late arrival is refused at the door with a RejectedExecutionException, because shutdown accepts no new work.',
              'Check the order. The pool drains in order of completion, not submission. A fast task submitted late finishes before a slow task submitted early, and no arrival order is promised at all.',
              'Hence the close itself. awaitTermination waits out the drain. isTerminated turns true only when the last of the 2,000 has finished. And the pool retires its own two workers — the Executor owned the lifecycle throughout.',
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
            q: 'The trip-lead claim. Two desks race to claim the weekend’s Kalsubai lead slot. Desk one runs the two-step door on a plain HashMap — containsKey, then put. Desk two runs the very same two steps a moment later. Walk the unlucky interleaving. Then walk the same race through putIfAbsent on the concurrent ledger, and name the promise only the second door can make.',
            solution: [
              'Take the race. Both desks aim at the same key — the Kalsubai lead slot. And the plain HashMap door is two steps: check whether the key is absent, then put.',
              'So, the unlucky interleaving. Desk one checks and sees absent. Before it puts, desk two checks and also sees absent. Now both desks put. Desk one’s claim lands. Then desk two’s put silently overwrites it, and the first claim is lost — no exception, no warning.',
              'Now, the atomic compound. putIfAbsent on the ConcurrentHashMap checks and installs in ONE indivisible step. Desk one’s call finds the key absent and installs its claim. Desk two’s call, whenever it runs, finds the key present and leaves it untouched.',
              'Check the extra honesty. putIfAbsent hands back the value already present when the key exists. The losing desk reads the winner’s name instead of overwriting it, so the race resolves to exactly one claim.',
              'Hence the promise. The check-and-put compound is atomic — the guarantee a plain HashMap cannot make even though it offers both calls. And no lock of the club’s own appears anywhere in the winning code.',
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
            q: 'The deadlock walk: the roster lock and the ledger lock. Desk one takes the roster first, then the ledger. Desk two takes the ledger first, then the roster. Name the unlucky timing, what each desk holds and waits for, why the JVM never rescues the pair, and the all-or-nothing fix.',
            solution: [
              'Take the two locks as pinned: the roster’s monitor and the ledger’s monitor. Both are needed by both desks for the season’s reconciliation.',
              'So, the unlucky timing. Desk one acquires the roster lock. In the same breath, desk two acquires the ledger lock. Now desk one reaches for the ledger — held by desk two — and blocks. And desk two reaches for the roster — held by desk one — and blocks too.',
              'Now, the verdict. Each desk holds one lock and waits forever for the other. Neither moves. Neither throws. No error is printed. The cycle is closed, and both workers stand still for as long as the program lives.',
              'Check the platform’s honesty. The JVM does not detect the cycle and does not pick a victim — unlike a database server, which aborts one deadlocked transaction. So the only rescue is to restart the program.',
              'Hence the fix, all-or-nothing. Every desk that needs both locks takes them in ONE agreed order — roster first, ledger second, everywhere in the program. Then the cycle can never close.',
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
            q: 'The fail-fast echo. One desk iterates the trail-fee map — Kalsubai 500, Harishchandragad 450, Rajgad 400 — while the other desk writes a new fee into it. Predict the plain HashMap’s behaviour, the ConcurrentHashMap’s behaviour, and what Collections.synchronizedMap would still demand of the iterating desk.',
            solution: [
              'Take the map as pinned: three trails and their fees — Kalsubai 500, Harishchandragad 450, Rajgad 400. One desk’s iterator is walking it while the other desk adds a fourth entry.',
              'So, the plain HashMap. The iterator is fail-fast by 6.1’s contract. The structural write bumps the modification count, and the iterator’s very next step throws ConcurrentModificationException — loudly, mid-walk.',
              'Now, the ConcurrentHashMap under the same race: no throw. Its iterators are weakly consistent, so the walk may or may not see the new entry. But it never returns an entry twice, and never raises the fail-fast exception.',
              'Check the legacy door. Collections.synchronizedMap locks every individual call, so each get and put is safe alone. But iteration is a compound, so the iterating desk must still wrap the whole loop in a synchronized block on the map, or the fail-fast exception returns.',
              'Hence the census: throw on the plain map, quiet consistency on the striped map, and a manual synchronized block on the legacy wrapper. The concurrent classes are the modern answer, priced by exactly this race.',
            ],
            answer:
              'The plain HashMap throws ConcurrentModificationException; the ConcurrentHashMap iterates weakly consistently without throwing; the synchronized wrapper still needs the manual synchronized block around the iteration.',
          },
          {
            q: 'The compositional doorstep. Route the same two pinned costs through CompletableFuture: the day trip started with supplyAsync; the expedition started with supplyAsync and then mapped with thenApply to add the 2,500 base; the two futures merged with thenCombine. Predict the merged census, and name the stream-pipeline stages the two composition doors echo.',
            solution: [
              'Take the two costs as pinned: the Kalsubai DayTrip 500 × 12, and the Harishchandragad Expedition 450 × 10 plus the 2,500 base — the same two callables the pool walked earlier in the lesson.',
              'So, supplyAsync starts each computation on the pool and hands back a CompletableFuture at once. The day-trip future will hold 500 × 12. The expedition future starts as 450 × 10. Neither thread blocks. Neither value exists yet.',
              'Now, thenApply is the map door. It returns a new future holding the function of the first — here, the function that adds the 2,500 base. So the mapped future will hold 4,500 + 2,500 = 7,000, arranged without any thread waiting.',
              'Check thenCombine, the merge door. Given both futures and a summing function, it returns a future holding 6,000 + 7,000 — the compositional census, collected once at the end.',
              'Hence the echo. thenApply maps like the stream pipeline’s map stage, and thenCombine folds two answers like a terminal merge — 6.2’s source-stage-stage-terminal shape reborn on the asynchronous stage, with the merged census printing 13,000.',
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

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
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
    'route two trip-cost callables through the pool of 2 and predict the merged census 13,000',
    'recite the lifecycle discipline — the graceful refusal, then the honest wait — and close a pool honestly',
    'spot the deadlock diamond in opposite lock orders and name the fix (the one agreed order every desk takes)',
    'choose the right concurrent collection for a given club job — ledger, subscribers, queue — and justify it',
    'state the fail-fast echo and the weakly consistent verdict, map by map',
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

