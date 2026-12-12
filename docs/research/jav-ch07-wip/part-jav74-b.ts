import type { Block } from '../../../src/data/library/types'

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
