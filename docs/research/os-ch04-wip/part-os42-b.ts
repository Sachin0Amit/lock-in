import type { Block } from '../../../src/data/library/types'

// ==================== seat 4.2, part b ====================

function os42CasWitnessSvg(): string {
  // CAS(value, 5, 7) wins; CAS(value, 5, 9) loses. The returned original = verdict.
  const W = 760, H = 280
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The compare-and-swap witness: T0's CAS(value, 5, 7) matches and swaps to 7 returning 5; T1's CAS(value, 5, 9) finds 7, fails, returns 7 and leaves the value unchanged">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the compare_and_swap witness: the returned original is the verdict</text>`
  // the cell
  s += `<rect x="40" y="86" width="150" height="110" rx="9" fill="#ffedd5" opacity="0.5"/>`
  s += `<rect x="40" y="86" width="150" height="110" rx="9" fill="none" stroke="#d97706" stroke-width="1.6"/>`
  s += `<text x="115" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">value</text>`
  s += `<text x="115" y="146" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="16" font-weight="800" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">5 → 7 → 7</text>`
  s += `<text x="115" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">only T0\u2019s swap fires</text>`
  const calls = [
    { y: 60, color: '#16a34a', call: 'T0: CAS(value, 5, 7)', res: 'returns 5 — original == expected → WIN; value becomes 7' },
    { y: 156, color: '#dc2626', call: 'T1: CAS(value, 5, 9)', res: 'returns 7 — original != expected → LOSE; value stays 7' },
  ]
  calls.forEach((c) => {
    s += `<rect x="280" y="${c.y}" width="200" height="56" rx="8" fill="${c.color}" opacity="0.10"/>`
    s += `<rect x="280" y="${c.y}" width="200" height="56" rx="8" fill="none" stroke="${c.color}" stroke-width="1.5"/>`
    s += `<text x="380" y="${c.y + 25}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="${c.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${c.call}</text>`
    s += `<text x="380" y="${c.y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="${c.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">atomic read-compare-write</text>`
    s += `<text x="500" y="${c.y + 34}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="600" fill="${c.color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${c.res}</text>`
  })
  s += `<text x="${W / 2}" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">equal return = you moved the world; different = the world moved first — retry</text>`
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
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the S = 2 census: four waiters, FIFO wakeup</text>`
  steps.forEach((st, i) => {
    const x = 20 + i * 106
    const neg = st.val < 0
    const wake = st.act.startsWith('wakes')
    const col = wake ? '#0f766e' : neg ? '#dc2626' : '#16a34a'
    s += `<rect x="${x}" y="56" width="96" height="64" rx="7" fill="${col}" opacity="0.10"/>`
    s += `<rect x="${x}" y="56" width="96" height="64" rx="7" fill="none" stroke="${col}" stroke-width="1.4"/>`
    s += `<text x="${x + 48}" y="76" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.label}</text>`
    s += `<text x="${x + 48}" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="800" fill="${col}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.val}</text>`
    s += `<text x="${x + 48}" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.act}</text>`
    if (i < steps.length - 1) {
      s += `<line x1="${x + 98}" y1="88" x2="${x + 104}" y2="88" stroke="#65a30d" stroke-width="1.2" marker-end="url(#arr42a)"/>`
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
  s += `<text x="510" y="250" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">−2 counts the TWO waiters;</text>`
  s += `<text x="510" y="268" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">nonnegative counts free permits</text>`
  s += `<text x="${W / 2}" y="322" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">signals wake the HEAD of the queue — FIFO gives bounded waiting for free</text>`
  s += `<defs><marker id="arr42a" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#65a30d"/></marker></defs>`
  s += `</svg>`
  return s
}

// ==================== blocks42b ====================

export const blocks42b: Block[] = [
  { kind: 'heading', text: 'The Bounded-Waiting Repair' },
  { kind: 'para', text: 'The naive TAS lock fails the third requirement in a specific, repairable way: nothing in the spin loop remembers who has been waiting, so a newcomer can win swap after swap while an early spinner starves. The reference census\u2019s repair adds ONE array and ONE walk. Each thread i gets a boolean **waiting[i]**; on entry it sets waiting[i] = true and spins on two conditions together (waiting[i] AND some other thread\u2019s key). On exit, the releaser does not simply store false — it WALKS the waiting array: starting at its own successor (j = (i + 1) mod n), it looks for the first waiter, clears that thread\u2019s waiting flag and hands it the key implicitly; if nobody waits, only then does the lock cell go false.' },
  { kind: 'algorithm', title: 'The exit walk (n = 3, T0 releasing)', lines: [
    { code: 'lock = false;  j = (0 + 1) % 3        // start at the successor', note: 'the walk begins at T1' },
    { code: 'while (j != 0 && !waiting[j])  j = (j + 1) % 3', note: 'skip the sleepers; stop at the first waiter' },
    { code: 'if (j == 0)  lock = false             // nobody waits: open the door', note: 'the plain release' },
    { code: 'else waiting[j] = false               // T1 inherits the key', note: 'the waiter wakes with lock STILL true for it' },
  ], note: 'On our pinned walk T0 exits, waiting[1] is true, so T1 is woken and the third requirement is satisfied: every waiter is reached within one full turn of the j-cycle.' },
  { kind: 'para', text: 'Why does the walk satisfy bounded waiting? Because the releaser\u2019s j-cycle visits every slot in ring order before returning to itself: a waiter at distance k is woken after at most k skipped slots. Compare with the naive lock where the "queue" is whatever the hardware arbitrates — the walk makes the queue EXPLICIT and deterministic. The cost is one array slot and a ring walk per release; the benefit is the third requirement, signed. This construction is worth memorizing as a pattern, not just an answer: many fairness mechanisms in later chapters (the aging rule of chapter 3\u2019s priority scheduler, the FIFO semaphore queue below) are the same idea — make the waiting explicit and serve it in order.' },
  { kind: 'heading', text: 'The Mutex: the OS Packages the Primitive' },
  { kind: 'para', text: 'Application programmers should not hand-roll TAS loops any more than they should hand-roll schedulers. The operating system packages the primitive behind the simplest tool in its kit: the **mutex lock** (the name is short for mutual exclusion, and it is exactly the contract of seat 4.1 in object form). The tool carries a boolean **available**; the **acquire()** call busy-waits while the lock is taken and then claims it; the **release()** call marks it free. Protect a critical section by calling acquire before it and release after — the four-section structure of seat 4.1 with the entry and exit sections now written for you, once, correctly, by the kernel team.' },
  { kind: 'para', text: 'The spin inside acquire() earns the tool its street name: a mutex that busy-waits is a **spinlock**. The spinlock\u2019s honesty is a two-column table. On a single-core system, spinning is pure waste — the spinner burns its whole time slice waiting for a lock whose holder can only run when the spinner yields; every spin cycle is a cycle stolen from the very thread that would free the lock. On a multicore machine, the arithmetic flips: the holder runs on ANOTHER core, so the spinner\u2019s wait is short and the context switch it avoids (with its cache flush and state save) costs more than the spin. The census\u2019s rule of thumb: spinlocks belong on multiprocessors, held BRIEFLY — and the low-contention framing matters more than any cleverness, because an uncontended acquire is one atomic instruction and contended ones are rare in a healthy design.' },
  { kind: 'callout', tone: 'insight', title: 'The contention census', text: 'The reference census\u2019s evaluation section prices tools by what happens UNDER CONTENTION, and the punchline is that the design goal is to never be there: low-contention locking is fast everywhere. Spin when the hold time is shorter than two context switches; block (the next tool) when it is longer; and structure the data so the two never meet. Every performance mystery that ends with "the lock was hot" is this census forgotten.' },
  { kind: 'heading', text: 'The Semaphore: Counting, Not Just Guarding' },
  { kind: 'para', text: 'A mutex answers one question — "may I enter?". The second OS tool answers a richer one: "how many may enter — and may I WAIT for room?". The **semaphore**, Dijkstra\u2019s 1965 invention (the same paper that named the mutual-exclusion problem), is an integer **S** with two atomic operations: **wait(S)** — decrement S, and if the result is negative, BLOCK the caller on the semaphore\u2019s queue; **signal(S)** — increment S, and if a process is waiting, wake one. Dijkstra named them P (proberen, "to test") and V (verhogen, "to increment") — the initials survive in the older literature and in exam papers; this book says wait and signal.' },
  { kind: 'para', text: 'The arithmetic deserves its walk, and the pins carry it: OUR census starts at **S = 2** (two permits — say, two equivalent I/O channels) and four waiters arrive in order. W1\u2019s wait takes S from 2 to 1 and enters. W2\u2019s wait takes S from 1 to 0 and enters. W3\u2019s wait takes S from 0 to −1 and — negative — BLOCKS on the queue. W4\u2019s wait takes S from −1 to −2 and blocks behind W3. Now the signals: W1 finishes and signals — S rises from −2 to −1, and because a waiter is queued, W3 (the queue HEAD) wakes. W2 signals — S rises to 0 and W4 wakes. Read the negative magnitude as a live instrument: it COUNTS THE WAITERS (two, mid-census), while the nonnegative value counts free permits.' },
  { kind: 'figure', caption: 'The counting-semaphore census. S walks 2 → 1 → 0 → −1 → −2 as four waiters arrive, then two signals wake the queue head FIFO — W3, then W4. The negative magnitude is the waiter count; the FIFO queue is what makes the wakeup fair.', svg: os42SemaphoreDialSvg() },
  { kind: 'para', text: 'Two refinements finish the tool. First, the family: a **counting semaphore** ranges over the whole domain and counts a finite resource (our S = 2 channels; a pool\u2019s connections; the free slots of 4.4\u2019s buffer); a **binary semaphore** is restricted to 0 and 1 — and a binary semaphore has exactly the power of a mutex: one permit, one holder. Second, the implementation honesty: the definition with block() and wakeup() has NO busy wait — the blocked caller is suspended off the ready queue (chapter 3\u2019s machinery doing its job), and the queue\u2019s discipline is a design choice. A **FIFO** queue wakes the longest-waited process first and gives bounded waiting for free; the reference census notes that a LIFO choice would risk starvation. The OS built the fairness in; you inherit it by using the tool.' },
  { kind: 'example', title: 'Illustration 3. Reading a semaphore trace cold', steps: ['Take the trace: S starts at 1; A waits; B waits; C signals; D waits; E signals.', 'So, read by the invariant: A takes S to 0 (enters, holding the only permit); B takes S to \u22121 (blocks, queue [B]); C signals to 0 (wakes B \u2014 FIFO head); D waits to \u22121 (blocks, queue [D]); E signals to 0 (wakes D).', 'Now, the final state: S = 0, holders A and D (D re-entered on its wakeup), queue empty.', 'Check the reading rule: the sign was the state at every step \u2014 nonnegative while permits lasted, negative exactly while the queue held someone.', 'Hence the day-3 reflex, demonstrated: any semaphore trace is readable line by line without simulating queues \u2014 the invariant carries it.'], answer: 'S ends at 0; A and D hold; B and D each woke FIFO on the signals.' },
  { kind: 'heading', text: 'The Three Patterns a Semaphore Serves' },
  { kind: 'para', text: 'Price the tool\u2019s RANGE — the semaphore is one object serving three distinct disciplines, and knowing which you are running prevents most semaphore bugs. Pattern one, MUTUAL EXCLUSION: a binary semaphore initialized to 1, wait() at the entry section, signal() at the exit — the mutex\u2019s job done with semaphore parts. The pattern\u2019s signature: every wait() is matched by a signal() from the SAME thread, in the same function. Pattern two, SIGNALING (event notification): a binary semaphore initialized to 0; thread A does work and calls signal(); thread B calls wait() and proceeds only when A\u2019s signal arrives. Here the wait and the signal come from DIFFERENT threads — that asymmetry is the pattern\u2019s signature, and initializing to 0 is what makes B wait for the FIRST event rather than consuming a stale permit.' },
  { kind: 'para', text: 'Pattern three, RESOURCE COUNTING: a counting semaphore initialized to the number of identical resources (our S = 2 channels); each user waits to take one and signals to return it — the semaphore\u2019s value IS the inventory. The counting discipline subsumes the other two (binary is the S = 1 corner), but reading a semaphore correctly means asking which pattern it serves: a wait() that blocks is either a door (mutual exclusion), a rendezvous (signaling) or an empty inventory (counting) — the diagnosis determines the fix. A leaked signal() in pattern one corrupts exclusion; in pattern two it fabricates an event that never happened; in pattern three it mints a resource out of nothing. One tool, three contracts — the exam loves asking which pattern a code fragment runs, and the answer is always readable from WHO signals and WHO waits.' },
  { kind: 'callout', tone: 'warn', title: 'The pairing census', text: 'Every semaphore bug the chapter will ever show you is a pairing bug: a wait() without its signal (permit leak — eventually everyone blocks), a signal() without its wait (permit minted — the guard thins), a signal on the wrong semaphore (the right queue never wakes). The monitor discipline of seat 4.3 is the response: move the pairing into the type. Until then, audit semaphore code by walking every wait() to its signal() like matching parentheses — the analogy is exact, and the GATE exercises bank on it.' },

]