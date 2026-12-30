import type { Block, Lesson } from '../../src/data/library/types'
export const blocks42a: Block[] = [
  { kind: 'heading', text: 'From a Promise to a Machine' },
  { kind: 'para', text: 'Seat 4.1 made a promise. The promise has three parts: mutual exclusion (only one player inside at a time), progress (the game never stalls), and bounded waiting (nobody waits forever). Now this seat delivers the machines that keep the promise, in the order the field actually found them. First the pure-software answer — because its failure teaches the deepest lesson. Then the hardware primitives every modern processor provides. Then the operating system\u2019s own high-level tools — mutex locks and semaphores. And finally the two liveness diseases the tools can catch, deadlock and priority inversion, with the most instructive production failure ever logged as the witness. Every tool is walked on OUR OWN numbers from the pins; nothing is trusted from memory. Ready? Let us open the toy box.' },
  { kind: 'heading', text: 'The Software Answer — and Its Honest Catch' },
  { kind: 'para', text: 'The two-process software solution — Dijkstra\u2019s problem, solved by Peterson in 1981 — is a small miracle of pure thought. Picture two kids and one toy, with a notepad. The notepad is an int **turn** (it says whose turn it is); each kid also has a raised-hand signal, the boolean **flag[2]** array. A process that wants in raises its flag, politely sets turn to the OTHER process, and busy-waits only while (the other\u2019s flag is raised AND turn points at the other). That is the whole trick. Really. The protocol satisfies all three requirements — the reference census walks the argument. Every critical-section tool since can be judged against it: it needs no special hardware instruction, works for any number of... well, any number TWO of processes, and costs nothing but busy-waiting.' },
  { kind: 'callout', tone: 'warn', title: 'Why we will not build on Peterson', text: 'The solution\u2019s correctness argument assumes that the loads and stores it interleaves are OBSERVED in program order. Picture two kids passing notes: each expects the notes to arrive in the order they were written. Modern architectures do not promise that: a processor may reorder a store after a later load (and a compiler may reorder too), so the flag-and-turn dance can be observed out of order by the peer and two processes can BOTH conclude they may enter. The reference census says it plainly: software-based solutions are not guaranteed to work on modern computer architectures. In five-year-old words: a paper promise is only as good as the paper it is written on — and this machine\u2019s paper lets lines jump. Peterson\u2019s algorithm survives in textbooks as the proof that the problem needs no hardware — but production answers start with the hardware\u2019s own atomicity.' },
  { kind: 'para', text: 'That failure is worth slowing down for, because it generalizes far beyond this one algorithm. The machine\u2019s promise about WHEN memory effects become visible is called its **memory model** (the rule book for who sees whose writes, and when). A **strongly ordered** architecture makes a memory modification on one processor immediately visible to all other processors — like a whiteboard the whole class watches. A **weakly ordered** one may not: loads and stores can complete out of program order as the caches and write buffers see fit. You wrote no reordering; the machine did. The cure is an instruction that says STOP: a **memory barrier** (or memory fence) forces all of the issuing processor\u2019s loads and stores to complete — to be visible — before any subsequent load or store is performed. Fence the flag protocol\u2019s edges and it becomes correct again. Skip them and it is a coin flip with two sides labeled "fine" and "two threads inside".' },
  { kind: 'para', text: 'Hold this lesson for the whole chapter. Atomicity is not one question ("is the swap indivisible?") but two — indivisibility AND visibility. Ask both, every time. The hardware primitives below guarantee the first; the memory model determines whether the second needs an explicit fence. The primitives the section now walks — test-and-set and compare-and-swap — are the atoms from which every higher tool is built. Tiny atoms; big buildings.' },
  { kind: 'example', title: 'Illustration 2. The reordering trap, walked slowly', steps: ['Take the flag protocol\u2019s happy path. T0 writes the data x = 42, THEN raises flag = true; T1 spins until flag, THEN reads x.', 'So, under program-order visibility, T1\u2019s read of x cannot happen before T0\u2019s write of x lands — the flag can only be true AFTER the data is ready, like a mailbox flag that goes up only after the letter is in.', 'Now, let the architecture reorder: T0\u2019s flag = true store drains from the write buffer BEFORE the x = 42 store (weak ordering permits it); T1 sees flag true, reads x — and gets the OLD value, because the data store has not landed. The mailbox flag went up with no letter inside.', 'Check the failure: both threads obeyed their program order; the MEMORY observed a different order. No instruction was skipped — visibility alone broke the protocol.', 'Hence the fence: memory_barrier() between the data store and the flag store forces the data to land first — the protocol\u2019s intent, restored by one instruction.'], answer: 'A reordered store lets the peer read stale data; one barrier restores the intent.' },
  { kind: 'callout', tone: 'insight', title: 'The two atomicity questions, restated', text: 'When you audit any synchronization claim, run the two-question checklist. Indivisibility: can the operation\u2019s read-modify-write be split by an interrupt or a peer? (TAS and CAS: no — that is what "atomic instruction" means.) Visibility: does the peer observe my effects in the order my program issued them? (Only with fences, or on a strongly ordered machine — never assume.) In five-year-old words: indivisible means nobody can cut the move in half; visible means the other kids saw the move, in the order you made it. The tools ahead inherit both answers from the hardware beneath them; the OS\u2019s blocking semaphores additionally inherit the scheduler\u2019s discipline. Layers all the way down — but every layer\u2019s guarantee is only as good as the layer beneath it.' },
  { kind: 'heading', text: 'The Atoms: test_and_set and compare_and_swap' },
  { kind: 'para', text: 'The first primitive is almost embarrassingly small. **test_and_set(lock)** atomically stores true into lock and returns the OLD value. In five-year-old words: one move — peek in the box and drop true in — and nobody can squeeze between your peek and your drop. Atomically means the read-decide-write cannot be split by any interrupt or interleave; no other execution slips between the read of the old value and the write of true. Used as a lock, the protocol is simple. Spin while test_and_set(lock) returns true (someone holds the lock). Proceed the moment it returns false (you are the one who set it true). The witness walk makes the exclusivity visible: exactly one thread per lock-acquisition episode can receive false, because after the first atomic swap every subsequent swap sees true. One box, one false, one winner.' },
  { kind: 'figure', caption: 'The test_and_set witness. T0\u2019s atomic swap returns false and takes the lock; T1\u2019s swap returns true and spins; T0\u2019s exit stores false and T1\u2019s next swap wins. The lock value\u2019s transition false → true is indivisible, so the two "return false" outcomes can never both happen.', svg: os42TasWitnessSvg() },
  { kind: 'para', text: 'Notice what the primitive bought and what it did not. Mutual exclusion: bought — one false per episode, everyone else spins. Progress: bought — the lock is a single cell, and no doorman can be consulted while the room is free. Bounded waiting: NOT bought. A spinning T1 has no guarantee a third thread will not win the next swap; the naive TAS lock is fair only by luck — picture a line-cutter at the water tap who wins every time. The bounded-waiting construction (later in this seat) repairs exactly that clause, and its repair is the chapter\u2019s neatest piece of machinery.' },
  { kind: 'para', text: 'The second primitive generalizes the first from "set it true" to "set it to anything, but only if it still reads what you expected". **compare_and_swap(value, expected, new_value)** atomically reads value, and if it reads expected, writes new_value and reports success; either way it returns the ORIGINAL value. In five-year-old words: look first; swap only if the game board still looks like you left it; and the board tells you what it saw, win or lose. The original value in hand, the caller can tell whether the swap happened (original == expected) or someone raced it (original != expected). Where test_and_set answers "did I get the lock?", compare_and_swap answers "did the world still look the way I last saw it?" — which is the question every optimistic, lock-free structure asks.' },
  { kind: 'example', title: 'Illustration 1. The CAS witness, walked move by move', steps: ['Take the pinned state: value = 5, two threads with two intentions — two kids, one cookie jar, one count.', 'So, T0 executes CAS(value, 5, 7): the cell still reads 5, the expectation matches, the swap fires — value becomes 7, and the call returns the ORIGINAL 5 (T0 sees its own success).', 'Now, T1 executes CAS(value, 5, 9): the cell reads 7 — the expectation fails, no swap, value stays 7, and the call returns the CURRENT 7 (T1 sees it lost the race).', 'Check the reporting rule: the returned original value IS the verdict. Equal to the expectation means you won; anything else means the world moved first.', 'Hence CAS builds lock-free algorithms: retry the read-and-compute loop on a lost race, and no lock ever blocks anyone.'], answer: 'T0 wins (returns 5, value = 7); T1 loses (returns 7, value stays 7).' },
  { kind: 'para', text: 'The reference census also names the wrapper the hardware vendors standardized on top of these primitives: the **atomic variable** — a type whose reads, writes and read-modify-write operations are guaranteed atomic (often CAS-backed), so the programmer stops hand-rolling the loops. An atomic counter\u2019s increment IS indivisible by construction — the census\u2019s three-step decomposition, collapsed to one guaranteed step by the type system. The chapter\u2019s opening disease has, in other words, a one-line cure for the simplest cases: make the counter atomic. So why does the chapter not STOP there? Because most races are not single increments but MULTI-step protocols (check the inventory, update two structures, release in order), and no atomic variable wraps a protocol. For those, the tools of the coming sections — and the structural discipline of the monitor after them.' },
  { kind: 'para', text: 'The reference census adds the modern frame: CAS-based algorithms are the foundation of **lock-free** data structures — queues, stacks, counters that make progress without any thread ever being blocked by a lock. This book\u2019s main line stays with the blocking tools (they are the operating system\u2019s own vocabulary and the exam\u2019s). But the atom is the same one. When a seat of another book shows you an atomic variable or a wait-free queue, you are looking at compare_and_swap wearing different clothes.' },
]

// ==================== seat 42 — part-os42-b.ts ====================

// ==================== seat 4.2, part b ====================

function os42CasWitnessSvg(): string {
  // CAS(value, 5, 7) wins; CAS(value, 5, 9) loses. The returned original = verdict.
  const W = 760, H = 280
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The compare-and-swap witness: T0's CAS(value, 5, 7) matches and swaps to 7 returning 5; T1's CAS(value, 5, 9) finds 7, fails, returns 7 and leaves the value unchanged">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#e2e8f0" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the compare_and_swap witness: the returned original is the verdict</text>`
  // the cell
  s += `<rect x="40" y="86" width="150" height="110" rx="9" fill="#e2e8f0" opacity="0.5"/>`
  s += `<rect x="40" y="86" width="150" height="110" rx="9" fill="none" stroke="#d97706" stroke-width="1.6"/>`
  s += `<text x="115" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">value</text>`
  s += `<text x="115" y="146" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="16" font-weight="800" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">5 → 7 → 7</text>`
  s += `<text x="115" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">only T0\u2019s swap fires</text>`
  const calls = [
    { y: 60, color: '#2563eb', call: 'T0: CAS(value, 5, 7)', res: 'returns 5 — original == expected → WIN; value becomes 7' },
    { y: 156, color: '#dc2626', call: 'T1: CAS(value, 5, 9)', res: 'returns 7 — original != expected → LOSE; value stays 7' },
  ]
  calls.forEach((c) => {
    s += `<rect x="280" y="${c.y}" width="200" height="56" rx="8" fill="${c.color}" opacity="0.10"/>`
    s += `<rect x="280" y="${c.y}" width="200" height="56" rx="8" fill="none" stroke="${c.color}" stroke-width="1.5"/>`
    s += `<text x="380" y="${c.y + 25}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="${c.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${c.call}</text>`
    s += `<text x="380" y="${c.y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="${c.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">atomic read-compare-write</text>`
    s += `<text x="500" y="${c.y + 34}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="600" fill="${c.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${c.res}</text>`
  })
  s += `<text x="${W / 2}" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">equal return = you moved the world; different = the world moved first — retry</text>`
  s += `</svg>`
  return s
}

function os42SemaphoreDialSvg(): string {
  // S = 2, four waiters; the value walks 2→1→0→−1→−2, then two signals wake FIFO.
  const W = 760, H = 350
  const steps = [
    { label: 'open', who: '', val: 2, act: 'S = 2 — two permits' },
    { label: 'W1 wait', who: 'W1', val: 1, act: '1 ≥ 0: W1 enters' },
    { label: 'W2 wait', who: 'W2', val: 0, act: '0 ≥ 0: W2 enters' },
    { label: 'W3 wait', who: 'W3', val: -1, act: '−1 < 0: W3 BLOCKS' },
    { label: 'W4 wait', who: 'W4', val: -2, act: '−2 < 0: W4 BLOCKS' },
    { label: 'W1 signal', who: 'W1', val: -1, act: 'wakes W3 (FIFO)' },
    { label: 'W2 signal', who: 'W2', val: 0, act: 'wakes W4 (FIFO)' },
  ]
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The counting-semaphore census: S starts at 2, four waiters drive the value to negative 2, and two signals wake the queue head FIFO — W3 then W4">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#e2e8f0" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the S = 2 census: four waiters, FIFO wakeup</text>`
  steps.forEach((st, i) => {
    const x = 20 + i * 106
    const neg = st.val < 0
    const wake = st.act.startsWith('wakes')
    const col = wake ? '#334155' : neg ? '#dc2626' : '#2563eb'
    s += `<rect x="${x}" y="56" width="96" height="64" rx="7" fill="${col}" opacity="0.10"/>`
    s += `<rect x="${x}" y="56" width="96" height="64" rx="7" fill="none" stroke="${col}" stroke-width="1.4"/>`
    s += `<text x="${x + 48}" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.label}</text>`
    s += `<text x="${x + 48}" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="800" fill="${col}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.val}</text>`
    s += `<text x="${x + 48}" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.act}</text>`
    if (i < steps.length - 1) {
      s += `<line x1="${x + 98}" y1="88" x2="${x + 104}" y2="88" stroke="#64748b" stroke-width="1.2" marker-end="url(#arr42a)"/>`
    }
  })
  // the waiter queue
  s += `<rect x="60" y="212" width="420" height="70" rx="9" fill="#dc2626" opacity="0.07"/>`
  s += `<rect x="60" y="212" width="420" height="70" rx="9" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="5 4"/>`
  s += `<text x="78" y="238" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">the wait queue (FIFO)</text>`
  ;[['W3', 240], ['W4', 330]].forEach(([w, wx]) => {
    s += `<rect x="${wx}" y="228" width="60" height="38" rx="6" fill="#dc2626" opacity="0.14"/>`
    s += `<rect x="${wx}" y="228" width="60" height="38" rx="6" fill="none" stroke="#dc2626" stroke-width="1.3"/>`
    s += `<text x="${Number(wx) + 30}" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">${w}</text>`
  })
  s += `<text x="510" y="250" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">−2 counts the TWO waiters;</text>`
  s += `<text x="510" y="268" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">nonnegative counts free permits</text>`
  s += `<text x="${W / 2}" y="322" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">signals wake the HEAD of the queue — FIFO gives bounded waiting for free</text>`
  s += `<defs><marker id="arr42a" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#64748b"/></marker></defs>`
  s += `</svg>`
  return s
}

// ==================== blocks42b ====================

export const blocks42b: Block[] = [
  { kind: 'heading', text: 'The Bounded-Waiting Repair' },
  { kind: 'para', text: 'The naive TAS lock fails the third requirement in a specific, repairable way. Nothing in the spin loop remembers who has been waiting, so a newcomer can win swap after swap while an early spinner starves — like a kid who cuts the lunch line every day. The reference census\u2019s repair adds ONE array and ONE walk. Each thread i gets a boolean **waiting[i]** (a raised hand that says "me, I am waiting"). On entry it sets waiting[i] = true and spins on two conditions together (waiting[i] AND some other thread\u2019s key). On exit, the releaser does not simply store false — it WALKS the waiting array: starting at its own successor (j = (i + 1) mod n), it looks for the first waiter, clears that thread\u2019s waiting flag and hands it the key implicitly; if nobody waits, only then does the lock cell go false.' },
  { kind: 'algorithm', title: 'The exit walk (n = 3, T0 releasing)', lines: [
    { code: 'lock = false;  j = (0 + 1) % 3        // start at the successor', note: 'the walk begins at T1' },
    { code: 'while (j != 0 && !waiting[j])  j = (j + 1) % 3', note: 'skip the sleepers; stop at the first waiter' },
    { code: 'if (j == 0)  lock = false             // nobody waits: open the door', note: 'the plain release' },
    { code: 'else waiting[j] = false               // T1 inherits the key', note: 'the waiter wakes with lock STILL true for it' },
  ], note: 'On our pinned walk T0 exits, waiting[1] is true, so T1 is woken and the third requirement is satisfied: every waiter is reached within one full turn of the j-cycle.' },
  { kind: 'para', text: 'Why does the walk satisfy bounded waiting? Because the releaser\u2019s j-cycle visits every slot in ring order before returning to itself: a waiter at distance k is woken after at most k skipped slots. Compare with the naive lock, where the "queue" is whatever the hardware arbitrates — the walk makes the queue EXPLICIT and deterministic, like calling names around a circle of chairs, in order, every time. The cost is one array slot and a ring walk per release; the benefit is the third requirement, signed. This construction is worth memorizing as a pattern, not just an answer: many fairness mechanisms in later chapters (the aging rule of chapter 3\u2019s priority scheduler, the FIFO semaphore queue below) are the same idea — make the waiting explicit and serve it in order.' },
  { kind: 'heading', text: 'The Mutex: the OS Wraps the Primitive for You' },
  { kind: 'para', text: 'Application programmers should not hand-roll TAS loops any more than they should hand-roll schedulers. So the operating system packages the primitive behind the simplest tool in its kit: the **mutex lock** (the name is short for mutual exclusion, and it is exactly the contract of seat 4.1 in object form). The tool carries a boolean **available** (a plain yes/no sign: free or taken). The **acquire()** call busy-waits while the lock is taken and then claims it; the **release()** call marks it free. Protect a critical section by calling acquire before it and release after — the four-section structure of seat 4.1, with the entry and exit sections now written for you, once, correctly, by the kernel team.' },
  { kind: 'para', text: 'The spin inside acquire() earns the tool its street name: a mutex that busy-waits is a **spinlock** (a lock you hold by spinning in place, like a kid bouncing at a door). The spinlock\u2019s honesty is a two-column table. On a single-core system, spinning is pure waste — the spinner burns its whole time slice waiting for a lock whose holder can only run when the spinner yields; every spin cycle is a cycle stolen from the very thread that would free the lock. On a multicore machine, the arithmetic flips: the holder runs on ANOTHER core, so the spinner\u2019s wait is short, and the context switch it avoids (with its cache flush and state save) costs more than the spin. The census\u2019s rule of thumb: spinlocks belong on multiprocessors, held BRIEFLY — and the low-contention framing matters more than any cleverness, because an uncontended acquire is one atomic instruction and contended ones are rare in a healthy design.' },
  { kind: 'callout', tone: 'insight', title: 'The contention census', text: 'The reference census\u2019s evaluation section prices tools by what happens UNDER CONTENTION, and the punchline is that the design goal is to never be there: low-contention locking is fast everywhere. In five-year-old words: a lock nobody fights over is almost free; a lock everyone fights over eats the whole day — so build the day so the fights are rare and short. Spin when the hold time is shorter than two context switches; block (the next tool) when it is longer; and structure the data so the two never meet. Every performance mystery that ends with "the lock was hot" is this census forgotten.' },
  { kind: 'heading', text: 'The Semaphore: Counting, Not Just Guarding' },
  { kind: 'para', text: 'A mutex answers one question — "may I enter?". The second OS tool answers a richer one: "how many may enter — and may I WAIT for room?". The **semaphore** (a little counter with a waiting line), Dijkstra\u2019s 1965 invention (the same paper that named the mutual-exclusion problem), is an integer **S** with two atomic operations: **wait(S)** — decrement S, and if the result is negative, BLOCK the caller on the semaphore\u2019s queue; **signal(S)** — increment S, and if a process is waiting, wake one. Dijkstra named them P (proberen, "to test") and V (verhogen, "to increment") — the initials survive in the older literature and in exam papers; this book says wait and signal.' },
  { kind: 'para', text: 'The arithmetic deserves its walk, and the pins carry it. OUR census starts at **S = 2** (two permits — say, two equivalent I/O channels) and four waiters arrive in order. W1\u2019s wait takes S from 2 to 1 and enters. W2\u2019s wait takes S from 1 to 0 and enters. W3\u2019s wait takes S from 0 to −1 and — negative — BLOCKS on the queue. W4\u2019s wait takes S from −1 to −2 and blocks behind W3. Now the signals: W1 finishes and signals — S rises from −2 to −1, and because a waiter is queued, W3 (the queue HEAD) wakes. W2 signals — S rises to 0 and W4 wakes. Read the negative magnitude as a live instrument: it COUNTS THE WAITERS (two, mid-census), while the nonnegative value counts free permits.' },
  { kind: 'figure', caption: 'The counting-semaphore census. S walks 2 → 1 → 0 → −1 → −2 as four waiters arrive, then two signals wake the queue head FIFO — W3, then W4. The negative magnitude is the waiter count; the FIFO queue is what makes the wakeup fair.', svg: os42SemaphoreDialSvg() },
  { kind: 'para', text: 'Two refinements finish the tool. First, the family: a **counting semaphore** ranges over the whole domain and counts a finite resource (our S = 2 channels; a pool\u2019s connections; the free slots of 4.4\u2019s buffer); a **binary semaphore** is restricted to 0 and 1 — and a binary semaphore has exactly the power of a mutex: one permit, one holder. Second, the implementation honesty: the definition with block() and wakeup() has NO busy wait — the blocked caller is suspended off the ready queue (chapter 3\u2019s machinery doing its job), and the queue\u2019s discipline is a design choice. A **FIFO** queue (first in, first out — like a lunch line) wakes the longest-waited process first and gives bounded waiting for free; the reference census notes that a LIFO choice would risk starvation. The OS built the fairness in; you inherit it by using the tool.' },
  { kind: 'example', title: 'Illustration 3. Reading a semaphore trace cold', steps: ['Take the trace: S starts at 1; A waits; B waits; C signals; D waits; E signals. Five moves, one little counter.', 'So, read by the invariant: A takes S to 0 (enters, holding the only permit); B takes S to \u22121 (blocks, queue [B]); C signals to 0 (wakes B \u2014 FIFO head); D waits to \u22121 (blocks, queue [D]); E signals to 0 (wakes D).', 'Now, the final state: S = 0, holders A and D (D re-entered on its wakeup), queue empty.', 'Check the reading rule: the sign was the state at every step \u2014 nonnegative while permits lasted, negative exactly while the queue held someone.', 'Hence the day-3 reflex, demonstrated: any semaphore trace is readable line by line without simulating queues \u2014 the invariant carries it.'], answer: 'S ends at 0; A and D hold; B and D each woke FIFO on the signals.' },
  { kind: 'heading', text: 'The Three Jobs a Semaphore Can Do' },
  { kind: 'para', text: 'Price the tool\u2019s RANGE — the semaphore is one object serving three distinct disciplines, and knowing which you are running prevents most semaphore bugs. Pattern one, MUTUAL EXCLUSION: a binary semaphore initialized to 1, wait() at the entry section, signal() at the exit — the mutex\u2019s job done with semaphore parts. The pattern\u2019s signature: every wait() is matched by a signal() from the SAME thread, in the same function. Pattern two, SIGNALING (event notification): a binary semaphore initialized to 0; thread A does work and calls signal(); thread B calls wait() and proceeds only when A\u2019s signal arrives. Here the wait and the signal come from DIFFERENT threads — that asymmetry is the pattern\u2019s signature. And initializing to 0 is what makes B wait for the FIRST event rather than consuming a stale permit.' },
  { kind: 'para', text: 'Pattern three, RESOURCE COUNTING: a counting semaphore initialized to the number of identical resources (our S = 2 channels); each user waits to take one and signals to return it — the semaphore\u2019s value IS the inventory. The counting discipline subsumes the other two (binary is the S = 1 corner). But reading a semaphore correctly means asking which pattern it serves: a wait() that blocks is either a door (mutual exclusion), a rendezvous (signaling) or an empty inventory (counting) — the diagnosis determines the fix. A leaked signal() in pattern one corrupts exclusion; in pattern two it fabricates an event that never happened; in pattern three it mints a resource out of nothing. One tool, three contracts. The exam loves asking which pattern a code fragment runs, and the answer is always readable from WHO signals and WHO waits.' },
  { kind: 'callout', tone: 'warn', title: 'The pairing census', text: 'Every semaphore bug the chapter will ever show you is a pairing bug: a wait() without its signal (permit leak — eventually everyone blocks), a signal() without its wait (permit minted — the guard thins), a signal on the wrong semaphore (the right queue never wakes). In five-year-old words: every take must have its give-back, from the same hand, on the same shelf — miss one and the shelf slowly empties. The monitor discipline of seat 4.3 is the response: move the pairing into the type. Until then, audit semaphore code by walking every wait() to its signal() like matching parentheses — the analogy is exact, and the GATE exercises bank on it.' },

]

// ==================== seat 42 — part-os42-c.ts ====================

// ==================== seat 4.2, part c ====================

function os42JWalkRingSvg(): string {
  // The bounded-waiting exit walk: a 3-slot ring, T0 releasing, T1 inheriting.
  const W = 760, H = 300
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The bounded-waiting exit walk on a ring of three threads: T0 releases and walks the waiting array from its successor, finds T1 waiting, clears its flag and hands it the key">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#e2e8f0" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the exit walk: T0 releases, the ring is searched, T1 inherits</text>`
  const cx = 380, cy = 158, r = 92
  const nodes = [
    { label: 'T0', angle: -90, color: '#2563eb', tag: 'releasing' },
    { label: 'T1', angle: 30, color: '#7c3aed', tag: 'waiting[1] = true' },
    { label: 'T2', angle: 150, color: '#059669', tag: 'waiting[2] = true' },
  ]
  // ring
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="6 5"/>`
  nodes.forEach((n) => {
    const nx = cx + r * Math.cos((n.angle * Math.PI) / 180)
    const ny = cy + r * Math.sin((n.angle * Math.PI) / 180)
    s += `<circle cx="${nx}" cy="${ny}" r="30" fill="${n.color}" opacity="0.14"/>`
    s += `<circle cx="${nx}" cy="${ny}" r="30" fill="none" stroke="${n.color}" stroke-width="1.8"/>`
    s += `<text x="${nx}" y="${ny + 5}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="800" fill="${n.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${n.label}</text>`
    const tx = cx + (r + 52) * Math.cos((n.angle * Math.PI) / 180)
    const ty = cy + (r + 52) * Math.sin((n.angle * Math.PI) / 180)
    s += `<text x="${tx}" y="${ty}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="600" fill="${n.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${n.tag}</text>`
  })
  // the walk arrows
  const j1 = { x: cx + r * Math.cos((30 * Math.PI) / 180), y: cy + r * Math.sin((30 * Math.PI) / 180) }
  const t0 = { x: cx + r * Math.cos((-90 * Math.PI) / 180), y: cy + r * Math.sin((-90 * Math.PI) / 180) }
  s += `<path d="M ${t0.x + 14} ${t0.y + 18} A ${r + 14} ${r + 14} 0 0 1 ${j1.x - 30} ${j1.y - 20}" fill="none" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#arr42c1)"/>`
  s += `<text x="${cx + 118}" y="88" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">j = (0+1) % 3 = 1 →</text>`
  s += `<text x="${cx + 118}" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">first waiter found</text>`
  s += `<text x="${cx + 4}" y="${cy - r - 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="3">exit: lock = false</text>`
  s += `<text x="${cx + 4}" y="${cy - r - 28}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">then the walk starts</text>`
  s += `<text x="${cx + 4}" y="${cy + 8}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">waiting[1] = false — T1 wakes with the key</text>`
  s += `<text x="${W / 2}" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">every waiter is reached within one full turn of the j-cycle — bounded waiting, signed</text>`
  s += `<defs><marker id="arr42c1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#7c3aed"/></marker></defs>`
  s += `</svg>`
  return s
}

function os42DeadlockCycleSvg(): string {
  // P0 holds A wants B; P1 holds B wants A — the wait-for cycle.
  const W = 760, H = 300
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The deadlock preview: P0 holds resource A and waits for B; P1 holds B and waits for A; the wait-for edges form a cycle nobody can break">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#e2e8f0" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the deadlock preview: two locks, taken in opposite orders</text>`
  const px = [200, 560], py = [80, 80]
  ;[['P0', '#2563eb'], ['P1', '#059669']].forEach((p, i) => {
    s += `<rect x="${px[i] - 70}" y="${py[i]}" width="140" height="60" rx="8" fill="${p[1]}" opacity="0.12"/>`
    s += `<rect x="${px[i] - 70}" y="${py[i]}" width="140" height="60" rx="8" fill="none" stroke="${p[1]}" stroke-width="1.6"/>`
    s += `<text x="${px[i]}" y="${py[i] + 26}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="800" fill="${p[1]}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${p[0]}</text>`
    s += `<text x="${px[i]}" y="${py[i] + 46}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="${p[1]}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${i === 0 ? 'wait(A); wait(B)' : 'wait(B); wait(A)'}</text>`
  })
  // resources
  const rx = [380], ry = [230]
  ;(([['resource A', '#2563eb', 300], ['resource B', '#059669', 460]] as [string, string, number][])).forEach((r, i) => {
    s += `<rect x="${r[2] - 62}" y="212" width="124" height="46" rx="8" fill="${r[1]}" opacity="0.12"/>`
    s += `<rect x="${r[2] - 62}" y="212" width="124" height="46" rx="8" fill="none" stroke="${r[1]}" stroke-width="1.6"/>`
    s += `<text x="${r[2]}" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="${r[1]}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[0]}</text>`
  })
  // hold edges (solid) and wait edges (dashed)
  s += `<line x1="180" y1="140" x2="268" y2="212" stroke="#2563eb" stroke-width="1.7" marker-end="url(#arr42c2)"/>`
  s += `<text x="180" y="176" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="3">holds A</text>`
  s += `<line x1="220" y1="140" x2="418" y2="208" stroke="#dc2626" stroke-width="1.7" stroke-dasharray="6 4" marker-end="url(#arr42c3)"/>`
  s += `<text x="268" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">waits for B</text>`
  s += `<line x1="580" y1="140" x2="492" y2="212" stroke="#059669" stroke-width="1.7" marker-end="url(#arr42c4)"/>`
  s += `<text x="520" y="176" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">holds B</text>`
  s += `<line x1="540" y1="140" x2="342" y2="208" stroke="#dc2626" stroke-width="1.7" stroke-dasharray="6 4" marker-end="url(#arr42c3)"/>`
  s += `<text x="452" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">waits for A</text>`
  s += `<text x="${W / 2}" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">the dashed edges close a cycle — each waits for a signal only the other can give</text>`
  s += `<defs>`
  s += `<marker id="arr42c2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#2563eb"/></marker>`
  s += `<marker id="arr42c3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#dc2626"/></marker>`
  s += `<marker id="arr42c4" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#059669"/></marker>`
  s += `</defs>`
  s += `</svg>`
  return s
}

function os42PathfinderLadderSvg(): string {
  // Priority inversion on Pathfinder: high (bc dist) blocked on mutex held by
  // low (ASI/MET), medium tasks preempt the holder; inheritance fixes it.
  const W = 760, H = 330
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The Pathfinder priority inversion: the high-priority bus task waits on a mutex held by the low-priority meteorological task, which medium-priority tasks keep preempting; with priority inheritance the holder is boosted above the medium tasks and releases the lock">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#e2e8f0" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the Pathfinder inversion, as a ladder</text>`
  // three priority tiers
  const tiers = [
    { name: 'HIGH — "bc dist" (the bus manager)', y: 52, color: '#dc2626', note: 'waits forever on the mutex' },
    { name: 'MEDIUM — the communications tasks', y: 122, color: '#d97706', note: 'keep the holder off the CPU' },
    { name: 'LOW — "ASI/MET" (the meteorological thread)', y: 192, color: '#2563eb', note: 'holds the mutex it cannot run to release' },
  ]
  tiers.forEach((tr) => {
    s += `<rect x="30" y="${tr.y}" width="400" height="46" rx="7" fill="${tr.color}" opacity="0.12"/>`
    s += `<rect x="30" y="${tr.y}" width="400" height="46" rx="7" fill="none" stroke="${tr.color}" stroke-width="1.5"/>`
    s += `<text x="44" y="${tr.y + 20}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="${tr.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${tr.name}</text>`
    s += `<text x="44" y="${tr.y + 36}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="${tr.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${tr.note}</text>`
  })
  // the mutex edge from low to high
  s += `<line x1="330" y1="192" x2="330" y2="104" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr42b1)"/>`
  s += `<text x="338" y="140" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">waits on the mutex</text>`
  s += `<line x1="310" y1="104" x2="310" y2="188" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="5 4" marker-end="url(#arr42b2)"/>`
  s += `<text x="196" y="158" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="3">held by</text>`
  // medium preemption arrows onto the low tier
  s += `<line x1="230" y1="168" x2="230" y2="188" stroke="#d97706" stroke-width="1.6" marker-end="url(#arr42b3)"/>`
  s += `<text x="130" y="286" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">preempted by — the inversion: HIGH effectively waits on MEDIUM</text>`
  // the fix box
  s += `<rect x="480" y="52" width="260" height="186" rx="9" fill="#2563eb" opacity="0.08"/>`
  s += `<rect x="480" y="52" width="260" height="186" rx="9" fill="none" stroke="#2563eb" stroke-width="1.6"/>`
  s += `<text x="610" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="800" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="3">the cure: PRIORITY INHERITANCE</text>`
  s += `<text x="610" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">while it holds the lock, the LOW</text>`
  s += `<text x="610" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">task inherits the waiter\u2019s HIGH</text>`
  s += `<text x="610" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">priority — now above MEDIUM,</text>`
  s += `<text x="610" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">it runs and releases; the resets</text>`
  s += `<text x="610" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">stopped the day the flag flipped</text>`
  s += `<text x="610" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">VxWorks mutexes take the flag at creation;</text>`
  s += `<text x="610" y="220" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">Pathfinder\u2019s was FALSE — the uploaded patch set TRUE</text>`
  s += `<text x="${W / 2}" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">1997: the theory (Sha-Rajkumar-Lehoczky 1990) was already on the shelf — the flag was just off</text>`
  s += `<defs>`
  s += `<marker id="arr42b1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#dc2626"/></marker>`
  s += `<marker id="arr42b2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#2563eb"/></marker>`
  s += `<marker id="arr42b3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#d97706"/></marker>`
  s += `</defs>`
  s += `</svg>`
  return s
}

function os42SemaphoreDialSolSvg(): string {
  // S = 2, four waiters; the value walks 2→1→0→−1→−2, then two signals wake FIFO.
  const W = 760, H = 350
  const steps = [
    { label: 'open', who: '', val: 2, act: 'S = 2 — two permits' },
    { label: 'W1 wait', who: 'W1', val: 1, act: '1 ≥ 0: W1 enters' },
    { label: 'W2 wait', who: 'W2', val: 0, act: '0 ≥ 0: W2 enters' },
    { label: 'W3 wait', who: 'W3', val: -1, act: '−1 < 0: W3 BLOCKS' },
    { label: 'W4 wait', who: 'W4', val: -2, act: '−2 < 0: W4 BLOCKS' },
    { label: 'W1 signal', who: 'W1', val: -1, act: 'wakes W3 (FIFO)' },
    { label: 'W2 signal', who: 'W2', val: 0, act: 'wakes W4 (FIFO)' },
  ]
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The counting-semaphore census: S starts at 2, four waiters drive the value to negative 2, and two signals wake the queue head FIFO — W3 then W4">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#e2e8f0" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the S = 2 census: four waiters, FIFO wakeup</text>`
  steps.forEach((st, i) => {
    const x = 20 + i * 106
    const neg = st.val < 0
    const wake = st.act.startsWith('wakes')
    const col = wake ? '#334155' : neg ? '#dc2626' : '#2563eb'
    s += `<rect x="${x}" y="56" width="96" height="64" rx="7" fill="${col}" opacity="0.10"/>`
    s += `<rect x="${x}" y="56" width="96" height="64" rx="7" fill="none" stroke="${col}" stroke-width="1.4"/>`
    s += `<text x="${x + 48}" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.label}</text>`
    s += `<text x="${x + 48}" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="800" fill="${col}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.val}</text>`
    s += `<text x="${x + 48}" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.act}</text>`
    if (i < steps.length - 1) {
      s += `<line x1="${x + 98}" y1="88" x2="${x + 104}" y2="88" stroke="#64748b" stroke-width="1.2" marker-end="url(#arr42as)"/>`
    }
  })
  // the waiter queue
  s += `<rect x="60" y="212" width="420" height="70" rx="9" fill="#dc2626" opacity="0.07"/>`
  s += `<rect x="60" y="212" width="420" height="70" rx="9" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="5 4"/>`
  s += `<text x="78" y="238" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">the wait queue (FIFO)</text>`
  ;[['W3', 240], ['W4', 330]].forEach(([w, wx]) => {
    s += `<rect x="${wx}" y="228" width="60" height="38" rx="6" fill="#dc2626" opacity="0.14"/>`
    s += `<rect x="${wx}" y="228" width="60" height="38" rx="6" fill="none" stroke="#dc2626" stroke-width="1.3"/>`
    s += `<text x="${Number(wx) + 30}" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">${w}</text>`
  })
  s += `<text x="510" y="250" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">−2 counts the TWO waiters;</text>`
  s += `<text x="510" y="268" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">nonnegative counts free permits</text>`
  s += `<text x="${W / 2}" y="322" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">signals wake the HEAD of the queue — FIFO gives bounded waiting for free</text>`
  s += `<defs><marker id="arr42as" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#64748b"/></marker></defs>`
  s += `</svg>`
  return s
}

// ==================== blocks42c ====================

export const blocks42c: Block[] = [
  { kind: 'heading', text: 'The Pathfinder Witness' },
  { kind: 'para', text: 'Every abstraction in this seat earns its keep by preventing a failure, but one production failure teaches more than the rest — because it happened with the CORRECT cure already implemented, merely switched off. In 1997, NASA\u2019s Mars Pathfinder landed on Mars carrying the Sojourner rover. Shortly after the rover began operating, its onboard computer started resetting itself — frequent, total computer resets, each re-initializing hardware and software including communications. If the pattern had held, the mission\u2019s science would have been lost. The diagnosis became one of the most-read incident reports in systems engineering, and its mechanism is the seat\u2019s own vocabulary at work. What can a lock do to a spacecraft? Plenty — watch.' },
  { kind: 'para', text: 'The mechanism, pinned: the rover\u2019s high-priority **bc dist** task (the bus manager, distributing data on the spacecraft\u2019s information bus) needed a shared resource guarded by a mutex — a mutex currently held by the lower-priority **ASI/MET** task (the meteorological data thread). Between them sat the MEDIUM-priority communications tasks, which kept preempting the low-priority mutex holder. So the holder could not run to RELEASE the lock, and the high-priority waiter could not run without the lock; the waits stacked until the watchdog task **bc sched** concluded the system was wedged and reset the box. This is **priority inversion** in its textbook form — a HIGH-priority task waits on a lock held by a LOW-priority task that a MEDIUM-priority task keeps preempting; the high task effectively waits on the medium one, inverting the entire priority scheme the scheduler so carefully maintains.' },
  { kind: 'figure', caption: 'The Pathfinder inversion as a ladder: HIGH (bc dist) waits on the mutex held by LOW (ASI/MET), which MEDIUM (the communications tasks) keeps preempting. The cure — priority inheritance — boosts the holder above MEDIUM while it holds the lock, so it runs and releases; the resets stopped when the flag was flipped.', svg: os42PathfinderLadderSvg() },
  { kind: 'para', text: 'The cure was already in the box. The rover ran the VxWorks real-time operating system, whose mutexes accept a **priority inheritance** flag at creation: ON, the low-priority holder temporarily inherits the priority of the highest-priority task blocked on it — the holder jumps above the medium tasks, runs to the release, and the inversion dissolves. Pathfinder\u2019s mutex had been created with the flag FALSE; the engineers had judged the bus task too time-critical to spend on inheritance — the account calls that judgment exactly wrong. The fix shipped as a short C program uploaded to the spacecraft that flipped the flag to TRUE; the resets stopped. And the theory behind the cure was twenty years old by then — Sha, Rajkumar and Lehoczky\u2019s priority-inheritance protocols, IEEE Transactions on Computers, vol. 39, pp. 1175-1185, September 1990.' },
  { kind: 'callout', tone: 'historical', title: 'What the story actually teaches', text: 'Not "priorities are dangerous" — the real lesson is that synchronization tools carry POLICY inside them, and the policy must match the system\u2019s scheduling regime. A blocking tool on a priority scheduler invites inversion; the inheritance (or priority-ceiling) option exists precisely to restore the scheduler\u2019s intent across the lock boundary. The exam-grade lesson: when asked what priority inversion is, name all THREE tiers and the edge between them; when asked for the cure, say priority inheritance and one sentence of mechanism. And when a real system misbehaves only under load, remember that the JPL team found it by reproducing the failure on the lab replica with tracing enabled — diagnosis needs the trace, not the hunch.' },
  { kind: 'para', text: 'The story\u2019s afterlife is part of the pin. The JPL team reproduced the failure on the exact spacecraft replica in the lab only by running with VxWorks\u2019s event tracing enabled — hours of tracing, and the reset finally appeared early one morning with all but one engineer gone home; the trace showed the inversion sequence plainly. The account\u2019s engineering lessons have aged well. Black-box diagnosis was impossible (the failure needed the trace). Leaving the debugging interpreter aboard saved the mission (the fix shipped as an uploaded C program flipping the flag). And the initial instinct — \u201cthe bus task is too time-critical to pay for inheritance\u201d — was exactly backwards, because it is precisely the time-critical paths where correctness must outrun cost. Note what the fix did NOT do: nobody rewrote the tasks, rescheduled priorities by hand, or widened the watchdog. The policy flag was flipped, and the scheduler\u2019s intent held across the lock boundary.' },
  { kind: 'para', text: 'One more liveness vocabulary item, because the exam pairs it with inversion: the distinction between STRUCTURAL and POLICY failures. Deadlock is structural — the wait-for graph has closed, and no scheduler policy can rescue a cycle. Inversion (and starvation) is arithmetic — the tiers and the timing never sum up to progress, and a policy change alone cures it. A system can be free of cycles and still wedge: Pathfinder wedged with no cycle anywhere, only tiers and timing. When an exam question describes a hung system, ask the first diagnostic question first: is there a cycle (deadlock) or a tier problem (inversion, starvation)? The cures live on different shelves, and chapter 5 stocks both.' },
  { kind: 'para', text: 'The story\u2019s afterlife is part of the pin. The JPL team reproduced the failure on the exact spacecraft replica in the lab only by running with VxWorks\u2019s event tracing enabled — hours of tracing, and the reset finally appeared early one morning with all but one engineer gone home; the trace showed the inversion sequence plainly. The account\u2019s engineering lessons have aged well. Black-box diagnosis was impossible (the failure needed the trace). Leaving the debugging interpreter aboard saved the mission (the fix shipped as an uploaded C program flipping the flag). And the initial instinct — \u201cthe bus task is too time-critical to pay for inheritance\u201d — was exactly backwards, because it is precisely the time-critical paths where correctness must outrun cost. Note what the fix did NOT do: nobody rewrote the tasks, rescheduled priorities by hand, or widened the watchdog. The policy flag was flipped, and the scheduler\u2019s intent held across the lock boundary.' },
  { kind: 'para', text: 'One more liveness vocabulary item, because the exam pairs it with inversion: the distinction between STRUCTURAL and POLICY failures. Deadlock is structural — the wait-for graph has closed, and no scheduler policy can rescue a cycle. Inversion (and starvation) is arithmetic — the tiers and the timing never sum up to progress, and a policy change alone cures it. A system can be free of cycles and still wedge: Pathfinder wedged with no cycle anywhere, only tiers and timing. When an exam question describes a hung system, ask the first diagnostic question first: is there a cycle (deadlock) or a tier problem (inversion, starvation)? The cures live on different shelves, and chapter 5 stocks both.' },
  { kind: 'heading', text: 'Liveness: When Correct Tools Go Wrong' },
  { kind: 'para', text: 'The three requirements of seat 4.1 are guarantees about ENTRY. **liveness** (the promise that everything keeps moving) is the umbrella term for the guarantees that a system\u2019s processes MAKE PROGRESS at all. The tools of this seat can fail liveness in two distinct ways, and the distinction matters because the cures differ. The first failure: a process waits INDEFINITELY for an event that never comes — a liveness failure by starvation or deadlock, violating the progress and bounded-waiting clauses. The second failure: the tool works correctly but the caller misuses it — and the misuse wedges the system. Both are named here because both recur in chapter 5; the preview is worth the vocabulary.' },
  { kind: 'para', text: 'The **deadlock** preview (the gridlock game) is two semaphores taken in opposite orders. P0 runs wait(A) then wait(B); P1 runs wait(B) then wait(A). Suppose P0 completes wait(A) (holding A, S_A now 0) and the scheduler interleaves P1\u2019s wait(B) (holding B). Now P0\u2019s wait(B) blocks — B is held — and P1\u2019s wait(A) blocks — A is held. Each waits for a signal() only the other can issue, and neither can issue it because each is blocked. The wait-for graph — processes as nodes, "waits for" as edges — has closed a cycle. Nobody moves; the event both need is held hostage by both. The five-philosopher census of seat 4.4 builds the same cycle with five chairs, and chapter 5 derives the four conditions that make such cycles possible and the algorithms that detect or prevent them.' },
  { kind: 'figure', caption: 'The deadlock preview. P0 holds A and waits for B; P1 holds B and waits for A — the dashed wait-for edges close a cycle. The solid edges are holds. Chapter 5 takes this picture seriously: the four conditions, the Banker\u2019s algorithm, detection and recovery.', svg: os42DeadlockCycleSvg() },
  { kind: 'para', text: 'The second liveness trap is subtler and more common in production: the tool is fine, the USAGE inverts it. A wait() without its matching signal() on the same semaphore leaks a permit — after enough iterations, every permit is gone and every caller blocks forever, a deadlock grown by attrition. A signal() without wait() mints permits the resource never had — the guard turns to fog. The monitor discipline of seat 4.3 exists precisely because these pairing bugs are so easy to write and so hard to find: it moves the acquire/release pair into the type, where the compiler enforces it. Keep both failures in mind as the ladder climbs. The next rung is not a better semaphore; it is a better WAY OF WRITING the same discipline.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE radar for this seat', text: 'The exam lines run straight through this seat: the memory-model census (strongly vs weakly ordered; what a barrier guarantees); the TAS/CAS semantics (what the call RETURNS — the old value — and what that return means); the bounded-waiting exit walk; the semaphore arithmetic (a negative S counts waiters; wait blocks on negative; signal wakes FIFO); binary versus counting; priority inversion\u2019s three tiers and its cure; and the two-lock reversal as the minimal deadlock. The Pathfinder story is the exam-grade witness for the inversion question — three task names, one flag, one fix. Learn these, and the GATE section holds no surprises.' },
  { kind: 'para', text: 'The seat\u2019s last note is the bridge sentence the unit’s map carries: the tools of this seat solve the census’s disease at three altitudes (the atom, the OS tool, and — next seat — the type), and every one of them prices its cure in SCHEDULES REMOVED. The TAS lock removes every schedule where two threads both see false. The semaphore removes every schedule where more than S threads proceed or fewer than the holders release. The monitor will remove every schedule the pairing census fears. None of them removes the need to DESIGN — which regions, which counts, which conditions — and that design work is the classic problems\u2019 apprenticeship, next seat. The mechanisms are bought; the architecture is earned.' },
  { kind: 'terms', items: [
    { term: 'memory model', def: 'the machine\u2019s promise about when memory changes become visible to other processors — strongly ordered (visible at once) or weakly ordered (maybe not).' },
    { term: 'memory barrier (fence)', def: 'an instruction that makes all earlier loads and stores finish before any later load or store — the visibility cure for reordering.' },
    { term: 'test_and_set', def: 'an atomic primitive that stores true into a lock cell and returns the OLD value — one trade, one winner: one thread per episode sees false.' },
    { term: 'compare_and_swap (CAS)', def: 'an atomic primitive that swaps a new value in only if the cell still reads the expected value, returning the original — the returned old value is the verdict of every retry loop.' },
    { term: 'spinlock', def: 'a mutex whose acquire spins in place instead of sleeping — wasteful on one core, honest on multicore for brief holds.' },
    { term: 'semaphore', def: 'an integer S with atomic wait(S) (subtract one; block if the result is negative) and signal(S) (add one; wake one waiter) — Dijkstra\u2019s P and V, 1965.' },
    { term: 'counting / binary semaphore', def: 'a semaphore over the whole domain (it counts a finite resource) versus one stuck at 0 and 1 — the binary form equals a mutex in power.' },
    { term: 'priority inversion', def: 'a HIGH-priority task stuck waiting on a lock held by a LOW-priority task that a MEDIUM-priority task keeps preempting — so the high task effectively waits on the medium one.' },
    { term: 'priority inheritance', def: 'the cure: while it holds the lock, the holder temporarily inherits the highest waiter\u2019s priority, runs above the medium tier, and releases — the Pathfinder fix.' },
    { term: 'liveness', def: 'the family of promises that processes keep making progress; the named failures here are deadlock and the indefinite wait — both violate progress and bounded waiting.' },
  ] },
  { kind: 'formula', name: 'The semaphore invariant', latex: 'S < 0 \\Rightarrow |S| = \\text{number of blocked waiters}', note: 'the negative magnitude counts the waiting line; the nonnegative value counts free permits — read any trace instantly, at a glance.' },
  { kind: 'formula', name: 'The CAS verdict', latex: '\\text{returned} = \\text{expected} \\Rightarrow \\text{swap fired}', note: 'compare_and_swap returns the ORIGINAL value; when the returned value equals the expectation, the swap fired — the win condition of every lock-free loop.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'T0 and T1 both call test_and_set on a lock that currently reads false. What happens?', options: ['Both receive false and both enter — TAS is unreliable under contention', 'The hardware serializes them so both see false in turn', 'The second call blocks in the kernel until the lock frees', 'One atomic swap returns false (that thread enters); the other\u2019s swap returns true and it spins', 'The lock cell becomes undefined until released'], answer: 3, explain: 'The swap is atomic — the read of the old value and the write of true cannot be split — so exactly ONE of the two calls observes false and takes the lock; the other observes true and spins. Why do the other options fail? "Both see false" contradicts atomicity. "Serialized so both see false" is impossible, because the FIRST swap already stored true. TAS is a pure user-space instruction, not a kernel blocking primitive. And the cell holds true (well-defined) until the holder exits.' },
    { q: 'On the pinned census, S = 2 with four waiters W1..W4 arriving in order. After W3 and W4 both call wait(S), the value of S is −2. What does the −2 count?', options: ['two free permits remaining', 'the two processes still INSIDE the guarded region', 'the two processes BLOCKED on the semaphore\u2019s queue', 'an error state — semaphores never go negative', 'the number of signal() calls needed to saturate'], answer: 2, explain: 'The invariant: when S is negative, its absolute value counts the blocked waiters. W3 and W4 are the queue\u2019s two occupants; W1 and W2 are the two permit-holders (they consumed the nonnegative 2 and 1 states). Why do the other options fail? "Free permits" is what a nonnegative S counts. "Inside the region" mixes up permit-holders with waiters. Semaphores are DEFINED over negative values precisely to count the queue. And while two signals would drain the queue, −2 itself is the waiter census, not a saturation forecast.' },
    { q: 'Pathfinder\u2019s resets stopped after JPL uploaded a patch. What exactly did the patch change?', options: ['the scheduler\u2019s time slice', 'the mutex\u2019s priority-inheritance flag from FALSE to TRUE', 'the meteorological task\u2019s priority to HIGH', 'the watchdog\u2019s reset threshold', 'the bus manager\u2019s data rate'], answer: 1, explain: 'The cure was already implemented in VxWorks — mutexes take a priority-inheritance boolean at creation — and the offending mutex had been created with it FALSE. The uploaded C program flipped that flag to TRUE, enabling inheritance: the low-priority holder then ran at the high waiter\u2019s priority, above the medium tasks, and released promptly. Why do the other options fail? Changing task priorities by hand treats the symptom. The watchdog threshold only hides the failure. And the time slice or data rate are unrelated to the inversion\u2019s mechanism.' },
    { q: 'Which sequence produces the deadlock preview\u2019s cycle?', options: ['P0: wait(A) then wait(B); P1: wait(B) then wait(A), interleaved so each holds one', 'P0: wait(A), signal(A); P1: wait(A), signal(A)', 'P0: wait(S) twice with S = 2', 'P1 signals A before waiting on B', 'P0 and P1 both call wait(A) — a double wait on one semaphore'], answer: 0, explain: 'The cycle needs a HOLD and a WAIT in opposite directions: P0 holds A and waits for B while P1 holds B and waits for A. That only happens when the two locks are taken in opposite orders and the interleaving lets each complete its first wait. Why do the other options fail? The shared single lock (option B) serializes harmlessly. wait(S) twice with S = 2 just consumes both permits. Signaling before waiting never blocks. And a double wait by one process is a different (self-)deadlock, not the two-process cycle the preview walks.' },
    { q: 'A weakly ordered architecture can break Peterson\u2019s software protocol because…', options: ['the flags overflow after many iterations', 'the turn variable requires 64 bits on modern CPUs', 'Peterson\u2019s algorithm assumes three or more processes', 'the protocol uses more memory than the cache holds', 'loads and stores may be observed out of program order, so the peer can see the flag raised before the critical write lands'], answer: 4, explain: 'The protocol\u2019s correctness argument assumes program-order visibility: my peer must observe "flag raised" only after my preceding store is visible. A weakly ordered memory model permits stores (and loads) to complete out of order, so the peer\u2019s read can observe a reordered view — and both processes can conclude they may enter. Why do the other options fail? The failure has nothing to do with flag widths, cache capacity, or process count (the two-process version is what fails). The cure is the memory barrier, which forces visibility order at the protocol\u2019s edges.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'State what test_and_set(lock) returns and what it stores, and explain why "atomic" is the whole game.', solution: ['Take the semantics: TAS returns the OLD value of lock and stores true — the read and the write are ONE indivisible step.', 'So, the returned old value is the whole verdict: false means "you are the one who took it"; true means "someone beat you to it".', 'Now, why atomicity is everything: if the read and write could be split, two threads could both read false (both "the taker") — the census\u2019s double-load disease applied to the lock itself.', 'Check against the witness: T0\u2019s swap and T1\u2019s swap cannot overlap, so exactly one false is ever issued per lock episode.', 'Hence mutual exclusion falls out of one indivisible instruction — the hardware did the hard part for us.'], answer: 'Returns the old value, stores true; atomicity guarantees exactly one false per episode.' },
      { q: 'A binary semaphore and a mutex: say how the two match, and one practical difference in what they are for.', solution: ['Take the structures: a binary semaphore takes values 0 and 1 with wait/signal; a mutex takes an available boolean with acquire/release.', 'So, map them: binary S = 1 is "available", S = 0 is "held"; wait = acquire, signal = release — the two tools have equal POWER.', 'Now, the intent difference: a mutex names OWNERSHIP — its holder is expected to release it (the Pathfinder story depends on the holder\u2019s identity for inheritance); a semaphore names AVAILABILITY — any passerby may signal it.', 'Check the consequence: the ownership notion is what lets priority inheritance attach to a mutex; a counting semaphore\u2019s signal may even come from a different thread than any waiter expects.', 'Hence: equal power, different contract — and the exam usually asks for exactly that sentence.'], answer: 'A binary semaphore equals a mutex in power; the mutex adds the ownership notion.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Walk the pinned semaphore census (S = 2; W1..W4 wait in order; then W1 and W2 signal) and give S and the queue contents after every operation.', solution: ['Take the open state: S = 2, queue empty — two free permits.', 'W1 waits: S 2 → 1 (nonnegative) — W1 enters holding a permit; queue empty.', 'W2 waits: S 1 → 0 — W2 enters; queue still empty.', 'W3 waits: S 0 → −1 (negative) — W3 BLOCKS, joins the queue; the queue now holds W3.', 'W4 waits: S −1 → −2 — W4 blocks behind W3; the queue holds W3, W4 (head to tail).', 'W1 signals: S −2 → −1; a waiter is queued, so wake the HEAD — W3 re-enters; the queue holds W4.', 'W2 signals: S −1 → 0; wake the head — W4 re-enters; the queue is empty, S = 0 with two holders again.', 'Check the invariant: the negative magnitudes (−1, −2) matched the queue lengths exactly. Hence the census closes with S = 0 and no waiters — the same shape it opened with, two holders, two permits spoken for.'], answer: 'S: 2→1→0→−1→−2→−1→0; queue: empty→empty→W3→W3,W4→W4→empty.', figures: [{ caption: 'This census panel shows the exercise\u2019s trace: the dial from 2 to −2 and back to 0, with W3 and W4 queued mid-walk and woken FIFO — exactly the figure\u2019s walk the exercise re-prices.', svg: os42SemaphoreDialSolSvg() }] },
      { q: 'A thread runs CAS(value, 10, 12) on a cell that reads 11. Say what comes back, what the cell holds now, and what the caller should do next.', solution: ['Take the semantics: CAS reads the cell, compares with the expectation, swaps only on equality — and returns the ORIGINAL value either way.', 'So, the cell reads 11, the expectation is 10 — no match, no swap.', 'Now, the return: the original value 11 (NOT the expectation, NOT the intended new value) — equality of returned and expected would have meant success.', 'The cell\u2019s new value: unchanged — it still reads 11.', 'Hence the caller\u2019s move (the lock-free pattern): re-read the cell, recompute the intended update, and RETRY the CAS — the lost race is not an error, it is the loop\u2019s normal air.'], answer: 'Returns 11, cell stays 11; retry the read-compute-CAS loop.' },
      { q: 'Explain why the bounded-waiting TAS repair satisfies bounded waiting, and say which property of the j-walk does the work.', solution: ['Take the failure the repair fixes: the naive TAS spin has no memory of WHO waited, so wins are arbitrary.', 'So, the repair adds waiting[i] flags and — the key piece — an EXIT walk instead of a plain release.', 'Now, the walk: the releaser starts at its own successor (j = (i+1) mod n) and circles the ring, skipping non-waiters, stopping at the first waiter to clear its flag and hand over the key.', 'Check the bound: a waiter at ring-distance k is reached within k skipped slots — at most ONE full turn of the ring — which IS the bound the third requirement demands.', 'Hence the walk\u2019s ring order is the work: it turns the implicit hardware arbitration into an explicit, deterministic queue — the same move the FIFO semaphore queue makes.'], answer: 'The releaser\u2019s ring walk reaches any waiter within one turn — the requirement\u2019s bound.', figures: [{ caption: 'This ring panel walks the exercise\u2019s answer: T0\u2019s exit starts the j-cycle at T1, finds waiting[1] true, and T1 inherits the key — one turn of the ring bounds every waiter\u2019s delay.', svg: os42JWalkRingSvg() }] },
      { q: 'Name the three tiers of priority inversion on Pathfinder, draw the two edges that make it pathological, and give the one-line mechanism of the cure.', solution: ['Take the tiers: HIGH — the bc dist bus manager, blocked; LOW — the ASI/MET meteorological thread, holding the mutex; MEDIUM — the communications tasks, preempting the holder.', 'So, the pathological edges: HIGH waits on the mutex LOW holds (a normal edge — waits happen), AND MEDIUM keeps LOW off the CPU (the edge that breaks the scheme).', 'Now, why it inverts: HIGH\u2019s progress depends on LOW\u2019s release, which depends on outrunning MEDIUM — but LOW is the lowest tier, so MEDIUM wins forever: HIGH effectively waits on MEDIUM.', 'Check the census\u2019s arithmetic: this is NOT deadlock — every tier could run; the wedge is purely priority arithmetic, which is why the watchdog (bc sched) reset the box instead of a deadlock detector firing.', 'Hence the cure in one line: while holding the lock, LOW inherits HIGH\u2019s priority — now above MEDIUM — runs to release, and the inversion dissolves.'], answer: 'HIGH bc dist / LOW ASI-MET / MEDIUM comms; the waits-on + preempted-by edges; inheritance boosts the holder above MEDIUM.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Design the witness: show an interleaving of P0\u2019s wait(A); wait(B) and P1\u2019s wait(B); wait(A) that deadlocks, and one that does not. What does the pair of walks teach about the word "interleaving"?', solution: ['Take the deadlocking walk: P0 completes wait(A) (holding A); THEN P1 completes wait(B) (holding B); now P0\u2019s wait(B) blocks (B held) and P1\u2019s wait(A) blocks (A held).', 'So, mark the cycle: P0 →waits→ B →held-by→ P1 →waits→ A →held-by→ P0 — closed; neither signal() can ever issue.', 'Now, the safe walk: P0 runs wait(A); wait(B) to completion BEFORE P1\u2019s wait(B) — P1 then blocks on B only until P0 finishes and signals; no cycle ever closes.', 'Check the lesson: same two statements, same locks, opposite fates. The deadlock is a property of the SCHEDULE, exactly like the census\u2019s lost update was a property of the schedule.', 'Hence the word that matters: interleaving — chapter 5\u2019s whole apparatus (the four conditions, the Banker\u2019s algorithm, detection) is the systematic study of which interleavings wedge, and how to forbid them.'], answer: 'A-hold-then-B-hold interleave cycles; full serialization of one thread first does not — deadlock is schedule-dependent.', figures: [{ caption: 'This wait-for panel marks the exercise\u2019s cycle: P0 holds A and waits for B while P1 holds B and waits for A — the dashed edges close the loop that the safe interleaving never lets form.', svg: os42DeadlockCycleSvg() }] },
      { q: 'A colleague proposes implementing wait(S)/signal(S) with a plain TAS lock guarding a counter and a sleep list. Walk the design, name what it gets right, and identify the subtle bug class it must avoid.', solution: ['Take the shape: S\u2019s decrement, the negativity test and the enqueue all happen inside a TAS-protected region; a releasing thread does the mirror — lock, increment, dequeue-and-wake, unlock.', 'So, what it gets right: every read-modify-write on S is now atomic (the lock covers the census\u2019s window), the sleep list implements block()/wakeup() without busy waiting, and FIFO ordering of the list gives bounded waiting.', 'Now, the subtle bug class: the WAKE-AND-RECHECK race — a woken thread must re-test the condition (the semaphore\u2019s sign) AFTER reacquiring the lock, because between its dequeue and its resume another thread may have consumed the newly freed permit.', 'Check the consequence: a wake-up that blindly proceeds without rechecking produces "spurious success" — a thread inside the guarded region with no permit — the exact disease the monitor\u2019s Mesa recheck (next seat) formalizes.', 'Hence the design is sound ONLY with the recheck discipline: wake is a hint, the condition is the truth — the sentence this whole chapter is building toward.'], answer: 'Lock-guarded counter plus sleep list works; the wake-then-recheck discipline is the subtlety.' },
      { q: 'On a multicore system, a critical section lasts 40 microseconds; a context switch costs 8 microseconds on each side (16 total). Compare spin-waiting versus blocking for a single contending waiter, and state the boundary the arithmetic suggests.', solution: ['Take the two columns. SPIN: the waiter burns CPU cycles on another core while the holder runs — total wasted CPU ≈ the hold time (40 microseconds of spinning).', 'So, blocking: the waiter sleeps (two context switches ≈ 16 microseconds of overhead) and consumes no CPU while asleep.', 'Now, compare: for THIS hold time, spinning wastes 40 microseconds of CPU but the waiter resumes INSTANTLY at release (no 16-microsecond re-entry cost); blocking wastes only 16 but delays resumption.', 'Check the crossover: spin wins when the expected wait is shorter than the context-switch round trip (here ~16 microseconds); blocking wins when waits routinely exceed it. With a 40-microsecond hold, blocking is the honest choice — the waiter\u2019s spin would cost 2.5 context-switch equivalents.', 'Hence the boundary rule the census prices: spin for very short holds, block for long ones — and design the data so holds stay short.'], answer: 'Spin ≈ 40 µs of CPU vs blocking ≈ 16 µs of overhead — beyond ~16 µs of expected wait, block.', figures: [{ caption: 'This ladder panel frames the exercise\u2019s arithmetic: the three-tier priority story is the blocking tool\u2019s dark side on priority schedulers — the same blocking choice this exercise prices has a POLICY cost the spin avoids but the fairness needs.', svg: os42PathfinderLadderSvg() }] },
    ] },
  ] },
]

// ==================== seat 43 — part-os43-a.ts ====================

// ==================== SVG builders (seat 4.3, self-contained) ====================

function os43MonitorHouseSvg(): string {
  const W = 760, H = 400
  const HALO = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The monitor house: processes queue in the entrance queue, at most one is active inside the monitor body, suspended processes wait on condition queues, and the shared data is reachable only through the monitor's procedures">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#e2e8f0" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" ${HALO} font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the monitor house: one active, all queued</text>`
  // entrance queue (left, outside)
  s += `<rect x="24" y="70" width="150" height="270" rx="9" fill="#d97706" opacity="0.08"/>`
  s += `<rect x="24" y="70" width="150" height="270" rx="9" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>`
  s += `<text x="99" y="96" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">entrance queue</text>`
  ;[['P3', 124], ['P4', 166], ['P5', 208]].forEach(([n, y]) => {
    s += `<rect x="52" y="${y}" width="94" height="32" rx="6" fill="#d97706" opacity="0.14"/>`
    s += `<rect x="52" y="${y}" width="94" height="32" rx="6" fill="none" stroke="#d97706" stroke-width="1.2"/>`
    s += `<text x="99" y="${Number(y) + 21}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">${n}</text>`
  })
  s += `<text x="99" y="272" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">admitted when free</text>`
  // monitor body
  s += `<rect x="220" y="70" width="360" height="270" rx="10" fill="#2563eb" opacity="0.07"/>`
  s += `<rect x="220" y="70" width="360" height="270" rx="10" fill="none" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<text x="400" y="96" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="3">the MONITOR — the ADT</text>`
  // the one-active slot
  s += `<rect x="240" y="112" width="140" height="86" rx="8" fill="#7c3aed" opacity="0.14"/>`
  s += `<rect x="240" y="112" width="140" height="86" rx="8" fill="none" stroke="#7c3aed" stroke-width="1.6"/>`
  s += `<text x="310" y="138" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">ONE active</text>`
  s += `<circle cx="310" cy="166" r="16" fill="#7c3aed" opacity="0.5"/>`
  s += `<text x="310" y="171" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#ffffff">P1</text>`
  s += `<text x="310" y="216" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">the type’s law</text>`
  // condition queue
  s += `<rect x="414" y="112" width="140" height="86" rx="8" fill="#059669" opacity="0.10"/>`
  s += `<rect x="414" y="112" width="140" height="86" rx="8" fill="none" stroke="#059669" stroke-width="1.5"/>`
  s += `<text x="484" y="134" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">condition queue x</text>`
  s += `<text x="484" y="152" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">x.wait() suspended</text>`
  s += `<rect x="444" y="160" width="80" height="30" rx="6" fill="#059669" opacity="0.16"/>`
  s += `<text x="484" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">P2</text>`
  s += `<text x="484" y="216" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">releases the monitor</text>`
  // shared data
  s += `<rect x="240" y="234" width="314" height="92" rx="8" fill="#e2e8f0" opacity="0.5"/>`
  s += `<rect x="240" y="234" width="314" height="92" rx="8" fill="none" stroke="#d97706" stroke-width="1.5"/>`
  s += `<text x="397" y="260" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the shared data — via the procedures</text>`
  s += `<text x="397" y="284" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">insert( ) · remove( ) · count( )</text>`
  s += `<text x="397" y="310" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">entry/exit: compiler-generated</text>`
  // arrows
  s += `<line x1="174" y1="140" x2="214" y2="156" stroke="#d97706" stroke-width="1.6" marker-end="url(#arr43a1)"/>`
  s += `<line x1="380" y1="160" x2="408" y2="160" stroke="#059669" stroke-width="1.6" marker-end="url(#arr43a2)"/>`
  s += `<line x1="452" y1="198" x2="430" y2="230" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr43a2)"/>`
  s += `<text x="${W / 2}" y="372" ${HALO} text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">x.signal() moves ONE waiting process back toward the entrance queue</text>`
  s += `<defs>`
  s += `<marker id="arr43a1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#d97706"/></marker>`
  s += `<marker id="arr43a2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#059669"/></marker>`
  s += `</defs>`
  s += `</svg>`
  return s
}

// ==================== blocks43a ====================

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 4.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson42: Lesson = {
  id: 'os-semaphores-locks-traced',
  number: '4.2',
  title: 'Semaphores and Locks Traced',
  concepts: ['the memory-model census: strongly vs weakly ordered, the barrier as the visibility cure', 'the test_and_set witness: one atomic swap, one false per episode', 'the compare_and_swap witness: the returned original is the verdict', 'the bounded-waiting exit walk: the j-cycle reaches every waiter in one turn', 'the mutex and the spinlock: the multicore honesty and the contention census', 'the semaphore census: S=2, four waiters, the dial to −2, FIFO wakeup', 'the Pathfinder witness: the three tiers, the VxWorks flag flip, Sha-Rajkumar-Lehoczky 1990', 'the liveness preview: the two-lock reversal closes the cycle'],
  objectives: ['trace test_and_set and compare_and_swap on concrete values and read the returns', 'walk the semaphore dial and read the negative magnitude as the waiter count', 'explain why the exit walk satisfies bounded waiting', 'recite the Pathfinder inversion with its three tiers and its cure', 'reproduce the two-lock deadlock and say what chapter 5 will do about it'],
  prerequisites: ['os-race-problem-computed', 'os-the-process-concept', 'os-multilevel-feedback-linux'],
  sources: ['cs-os-osc10e-ch6-7', 'cs-os-pathfinder'],
  blocks: [...blocks42a, ...blocks42b, ...blocks42c],
}

