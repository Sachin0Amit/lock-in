import type { Block } from '../../../src/data/library/types'

// ==================== SVG builders (seat 4.4, self-contained) ====================

function os44BufferDialPanelSvg(): string {
  // The empty/full/mutex triple at open, mid (3,5,1), close (6,2,1).
  const W = 760, H = 320
  const states = [
    { label: 'open', triple: [8, 0, 1], items: 0, note: 'empty = 8, full = 0, mutex = 1' },
    { label: 'after P1..P5', triple: [3, 5, 1], items: 5, note: 'five placements; mutex squeezed 1→0→1 each' },
    { label: 'after C1..C3', triple: [6, 2, 1], items: 2, note: 'three removals; the accounting mirrors' },
  ]
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The bounded-buffer dial panel: the empty, full and mutex semaphore triple at the open state (8,0,1), after five placements (3,5,1), and after three consumptions (6,2,1) with the 8-slot buffer shown filled per state">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the bounded-buffer census: three semaphores own the answer</text>`
  states.forEach((st, i) => {
    const x = 30 + i * 246
    s += `<text x="${x + 100}" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.label}</text>`
    // the 8-slot buffer
    for (let k = 0; k < 8; k++) {
      const filled = k < st.items
      s += `<rect x="${x + 8 + k * 24}" y="66" width="20" height="34" rx="3" fill="${filled ? '#16a34a' : '#5eead4'}" opacity="${filled ? '0.55' : '0.5'}"/>`
    }
    s += `<text x="${x + 100}" y="122" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.items} item${st.items === 1 ? '' : 's'} in the buffer</text>`
    // the three dials
    const names = ['empty', 'full', 'mutex']
    const cols = ['#0d9488', '#16a34a', '#d97706']
    names.forEach((n, j) => {
      const dx = x + 12 + j * 68
      const v = st.triple[j]
      const neg = v < 0
      s += `<rect x="${dx}" y="140" width="60" height="56" rx="7" fill="${cols[j]}" opacity="0.10"/>`
      s += `<rect x="${dx}" y="140" width="60" height="56" rx="7" fill="none" stroke="${cols[j]}" stroke-width="1.4"/>`
      s += `<text x="${dx + 30}" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" font-weight="700" fill="${cols[j]}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${n}</text>`
      s += `<text x="${dx + 30}" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="800" fill="${neg ? '#dc2626' : cols[j]}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${v}</text>`
    })
    s += `<text x="${x + 100}" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.note}</text>`
  })
  // the law band
  s += `<rect x="30" y="244" width="700" height="52" rx="8" fill="#ea580c" opacity="0.10"/>`
  s += `<rect x="30" y="244" width="700" height="52" rx="8" fill="none" stroke="#ea580c" stroke-width="1.5"/>`
  s += `<text x="380" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">the law the census teaches: mutex guards the BUFFER TOUCH only</text>`
  s += `<text x="380" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">empty and full own the capacity accounting — wait on one, signal the other</text>`
  s += `<text x="${W / 2}" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">final census (empty, full, mutex) = (6, 2, 1): 2 items in, 6 free permits, the guard closed</text>`
  s += `</svg>`
  return s
}

// ==================== blocks44a ====================

export const blocks44a: Block[] = [
  { kind: 'heading', text: 'The Three Skeletons' },
  { kind: 'para', text: 'The chapter\u2019s kit is complete — the hardware atoms, the mutexes and semaphores, the monitors. What remains is the apprenticeship: three problems the field has reused for sixty years, not because they are hard but because each COMPRESSES a whole family of real situations into its skeleton. The bounded buffer is every producer-consumer pipeline (a logging thread feeding a writer, a network card feeding a driver); the readers-writers is every shared structure with asymmetric traffic (a config store read constantly and rewritten rarely); the dining philosophers is every ring of exclusive resources (transactions taking locks in some order, processes requesting devices). Solve each skeleton ONCE, honestly, with the pinned censuses this chapter carries, and the family is yours.' },
  { kind: 'para', text: 'The discipline of the seat: every solution is walked on OUR OWN numbers — the 8-slot buffer, the three-reader census, the five-chair table — and every walk\u2019s arithmetic was engine-verified before this prose existed. And one more discipline, the seat\u2019s title: SOLVED HONESTLY. Each classic carries a trap its popular solution hides — the buffer\u2019s mutex is not where the accounting lives; the readers-writers solution starves someone by construction; the philosophers\u2019 obvious protocol deadlocks on schedule one. Naming the trap is the lesson; the tools only work when you know what they do not cover.' },
  { kind: 'para', text: 'Before the walk, one sentence on why the problem deserves its seniority: the bounded buffer is the smallest complete synchronization design in the book \u2014 it contains a capacity constraint (the producer must not overfill), a liveness constraint (the consumer must not starve waiting for items that exist), and an exclusion constraint (the array indices must not race), all interacting on one object. Every design mistake the unit warns about can be committed inside it, which is exactly why sixty years of courses open with it: it is the whole field in eight slots. Walk the solution slowly enough to see each constraint get its own tool \u2014 that mapping (constraint → tool) is the transferable skill; the buffer is only the practice ground.' },
  { kind: 'heading', text: 'The Bounded Buffer, Solved' },
  { kind: 'para', text: 'The problem: a fixed array of slots; producers place items, consumers remove them; no item may be lost, no slot double-filled, no consumer handed a stale slot. Seat 4.1 raced the naive version (the shared count); seat 4.3 wrapped a monitor around it. The semaphore solution — the one the reference census teaches and the exam requires — uses THREE semaphores, each with one job: **empty** (a counting semaphore initialized to the number of free slots — OUR census: 8), **full** (initialized to the number of filled slots — 0), and **mutex** (a binary semaphore initialized to 1 guarding the buffer TOUCH). The producer: wait(empty) — take a free-slot permit; wait(mutex) — enter the touch; place the item; signal(mutex) — leave the touch; signal(full) — announce a filled slot. The consumer mirrors: wait(full), wait(mutex), remove, signal(mutex), signal(empty).' },
  { kind: 'algorithm', title: 'The bounded buffer, the semaphore walk', lines: [
    { code: 'producer:                         consumer:', note: 'our census: 8 slots; (empty, full, mutex) = (8, 0, 1) at open' },
    { code: '  wait(empty);   // 8→7            wait(full);    // full+1 taken', note: 'the capacity accounting' },
    { code: '  wait(mutex);   // 1→0            wait(mutex);   // 1→0', note: 'enter the buffer touch' },
    { code: '  buffer[in] = item;               item = buffer[out];', note: 'the touch itself' },
    { code: '  in = (in + 1) % 8;               out = (out + 1) % 8;', note: 'the modulo walk' },
    { code: '  signal(mutex); // 0→1            signal(mutex); // 0→1', note: 'leave the touch' },
    { code: '  signal(full);  // full+1         signal(empty); // empty+1', note: 'announce to the mirror side' },
  ], note: 'The mutex ONLY guards the touch — never the capacity accounting; empty and full own that, and they are each other\u2019s mirror.' },
  { kind: 'para', text: 'Now the pinned census, walked: at open the triple is (8, 0, 1). P1 through P5 place five items — empty walks 8 down to 3, full climbs 0 to 5, and mutex is squeezed 1 → 0 → 1 on EVERY placement (five squeezes, five closed-and-opened guards). C1 through C3 consume three — full descends 5 to 2, empty climbs 3 to 6. The final census: **(empty, full, mutex) = (6, 2, 1)** — two items in the buffer, six free permits, the guard closed. Check the invariant that makes the solution trustworthy: at every instant, empty + full = 8 (the permits partition the slots), and mutex is 1 whenever nobody is inside the touch.' },
  { kind: 'figure', caption: 'The bounded-buffer dial panel. The (empty, full, mutex) triple at open (8, 0, 1), after the five placements (3, 5, 1), and after the three consumptions (6, 2, 1) — with the 8-slot buffer\u2019s fill shown per state. The mutex guards the touch; the accounting belongs to empty and full.', svg: os44BufferDialPanelSvg() },
  { kind: 'para', text: 'The trap the census teaches — and it is THE exam question on this problem: what breaks if the producer signals full BEFORE signaling mutex, or if the capacity accounting used mutex instead of empty/full? Walk it: a producer that holds the buffer touch while waiting on a FULL buffer (wait(empty) inside the mutex guard) deadlocks — the consumer that could free a slot cannot enter the touch. The rule the census burns in: **the mutex guards the touch only**; the accounting semaphores wait OUTSIDE it. Every bounded-buffer bug in the wild is this rule bent: a wait inside the guard, an accounting moved under the mutex, a signal pair forgotten. The ordering is the solution.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE\u2019s favorite ordering question', text: 'Why wait(empty) BEFORE wait(mutex) in the producer? Because the reverse order can deadlock: the producer takes the mutex, finds the buffer full, blocks ON empty — holding the guard the consumer needs to free a slot. Swap the two waits and the whole census jams. The general law (formalized in chapter 5 as the hold-and-wait condition): never wait for a resource while holding a lock that the resource\u2019s provider needs. The buffer\u2019s ordering IS the law in miniature.' },
]