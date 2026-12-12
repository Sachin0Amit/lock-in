import type { Block } from '../../../src/data/library/types'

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
