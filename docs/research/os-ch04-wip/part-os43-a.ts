import type { Block } from '../../../src/data/library/types'

// ==================== SVG builders (seat 4.3, self-contained) ====================

function os43MonitorHouseSvg(): string {
  // The monitor as a house: entrance queue outside, one-active slot inside,
  // condition queues with the exit door.
  const W = 760, H = 400
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The monitor house: processes queue in the entrance queue, at most one is active inside the monitor body, suspended processes wait on condition queues, and the shared data is reachable only through the monitor's procedures">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534">the monitor house: one active, everyone else queued</text>`
  // entrance queue (left, outside)
  s += `<rect x="24" y="70" width="150" height="270" rx="9" fill="#d97706" opacity="0.08"/>`
  s += `<rect x="24" y="70" width="150" height="270" rx="9" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>`
  s += `<text x="99" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#d97706">entrance queue</text>`
  ;[['P3', 118], ['P4', 160], ['P5', 202]].forEach(([n, y]) => {
    s += `<rect x="52" y="${y}" width="94" height="32" rx="6" fill="#d97706" opacity="0.14"/>`
    s += `<rect x="52" y="${y}" width="94" height="32" rx="6" fill="none" stroke="#d97706" stroke-width="1.2"/>`
    s += `<text x="99" y="${Number(y) + 21}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#d97706">${n}</text>`
  })
  // monitor body
  s += `<rect x="220" y="70" width="360" height="270" rx="10" fill="#16a34a" opacity="0.07"/>`
  s += `<rect x="220" y="70" width="360" height="270" rx="10" fill="none" stroke="#16a34a" stroke-width="1.8"/>`
  s += `<text x="400" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="800" fill="#16a34a">the MONITOR — the ADT</text>`
  // the one-active slot
  s += `<rect x="244" y="112" width="140" height="90" rx="8" fill="#ea580c" opacity="0.14"/>`
  s += `<rect x="244" y="112" width="140" height="90" rx="8" fill="none" stroke="#ea580c" stroke-width="1.6"/>`
  s += `<text x="314" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#ea580c">ONE active</text>`
  s += `<circle cx="314" cy="168" r="16" fill="#ea580c" opacity="0.5"/>`
  s += `<text x="314" y="173" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="#ffffff">P1</text>`
  s += `<text x="314" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#ea580c">the mutual exclusion is the type\u2019s law</text>`
  // condition queue
  s += `<rect x="410" y="112" width="146" height="90" rx="8" fill="#0d9488" opacity="0.10"/>`
  s += `<rect x="410" y="112" width="146" height="90" rx="8" fill="none" stroke="#0d9488" stroke-width="1.5"/>`
  s += `<text x="483" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0f766e">condition queue x</text>`
  s += `<text x="483" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#0f766e">x.wait() suspended</text>`
  s += `<rect x="440" y="162" width="86" height="30" rx="6" fill="#0d9488" opacity="0.16"/>`
  s += `<text x="483" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0f766e">P2</text>`
  // shared data
  s += `<rect x="244" y="228" width="312" height="94" rx="8" fill="#ffedd5" opacity="0.5"/>`
  s += `<rect x="244" y="228" width="312" height="94" rx="8" fill="none" stroke="#d97706" stroke-width="1.5"/>`
  s += `<text x="400" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#166534">the shared data — reachable ONLY through the procedures</text>`
  s += `<text x="400" y="278" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#65a30d">insert( ) · remove( ) · count( )</text>`
  s += `<text x="400" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#d97706">the compiler inserts wait(mutex) at entry, signal(mutex) at exit</text>`
  // arrows
  s += `<line x1="174" y1="134" x2="216" y2="150" stroke="#d97706" stroke-width="1.6" marker-end="url(#arr43a1)"/>`
  s += `<text x="176" y="122" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#d97706">admitted when free</text>`
  s += `<line x1="384" y1="160" x2="406" y2="160" stroke="#0d9488" stroke-width="1.6" marker-end="url(#arr43a2)"/>`
  s += `<text x="380" y="216" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#0f766e">x.wait() releases the monitor</text>`
  s += `<line x1="483" y1="204" x2="440" y2="252" stroke="#0d9488" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr43a2)"/>`
  s += `<text x="${W / 2}" y="366" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ea580c">x.signal() moves ONE waiting process back toward the entrance queue</text>`
  s += `<defs>`
  s += `<marker id="arr43a1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#d97706"/></marker>`
  s += `<marker id="arr43a2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#0d9488"/></marker>`
  s += `</defs>`
  s += `</svg>`
  return s
}

// ==================== blocks43a ====================

export const blocks43a: Block[] = [
  { kind: 'heading', text: 'The Discipline Moves Into the Type' },
  { kind: 'para', text: 'Seat 4.2\u2019s tools work — the TAS/CAS atoms are indivisible, the semaphores count, the mutexes guard — but look at WHERE the discipline lives: in the programmer\u2019s habits. Every wait() must find its signal(); every acquire() its release(); the wrong order, the missing pair, the mismatched semaphore, and the census\u2019s disease walks straight through a codebase built entirely of correct primitives. The bug class is not exotic — it is the pairing census of the last seat, and it is how most production races are born. This seat\u2019s invention changes WHERE the discipline lives: from the programmer\u2019s habits into the TYPE\u2019s own law.' },
  { kind: 'para', text: 'The invention is the **monitor** — proposed by Brinch Hansen in 1973 and given its complete description by Hoare in 1974, two names the reference census carries in its bibliography beside Dijkstra\u2019s 1965 double debut. The monitor is an abstract data type with a superpower: the mutual exclusion is not something the caller does, it is something the monitor IS. Declare the shared data inside it; declare the only procedures allowed to touch it; and the guarantee comes built in — inside a monitor, at most ONE process may be active at a time. Nobody writes acquire() and release() anymore, because there is nothing to acquire: the entry is the procedure call, and the compiler has already wrapped it.' },
  { kind: 'callout', tone: 'definition', title: 'Monitor', text: 'An abstract data type that bundles shared data with the procedures permitted to operate on it, where the type guarantees that at most one process may be executing inside (in any of its procedures) at any instant. The entry discipline is mechanical: wait(mutex) is executed on entry, signal(mutex) on exit — generated, not written. The programmer\u2019s only synchronization job is the WAITING FOR CONDITIONS, which is what condition variables are for.' },
  { kind: 'para', text: 'Read the definition once more for what it removes rather than what it adds. The pairing census — the seat 4.2 bug class — is eliminated by construction: the compiler\u2019s generated entry/exit code cannot forget its pair, cannot invert its order, cannot signal the wrong gate. What remains for the programmer is the genuinely semantic half: sometimes a process inside the monitor must WAIT for a condition to become true (a slot to open, an item to arrive), and a process that waits while HOLDING the monitor would deadlock the type — nobody else could ever enter to make the condition true. That problem gets its own tool: the condition variable, this seat\u2019s centerpiece.' },
  { kind: 'figure', caption: 'The monitor house. Processes queue at the entrance; one is active inside; a suspended process (P2) waits on condition x\u2019s queue — having RELEASED the monitor when it waited — and the shared data is reachable only through the procedures the type declares. The compiler inserts the entry and exit discipline.', svg: os43MonitorHouseSvg() },
  { kind: 'para', text: 'The design\u2019s first insight is a match made in abstraction: an abstract data type already owns its data — fields are private, procedures are the interface — so the type is the natural OWNER of the discipline too. A class that hides its buffer behind insert() and remove() has already promised that no caller touches the buffer directly; the monitor completes the promise by ensuring no TWO callers touch it CONCURRENTLY. The object-oriented instinct (wrap the data) and the concurrent instinct (guard the data) converge on the same construction, which is why the idea transferred so cleanly into every later object-oriented runtime — the Java mapping later in this seat is that convergence, shipped.' },
  { kind: 'para', text: 'The second insight is about failure surface. Every tool before the monitor leaves at least one CORRECTNESS-CRITICAL decision in application code: Peterson leaves the protocol itself; TAS/CAS leave the spin loops and the fairness; semaphores leave the pairing. The monitor’s application-code surface is smaller and, crucially, SEMANTIC — the programmer decides WHEN to wait (which condition, which state) and the type decides HOW waiting works (release, park, recheck, re-compete). Semantic decisions get code review and tests; mechanical decisions get forgotten at 2 a.m. Moving the mechanical half out of the programmer’s hands is the whole productivity argument for the monitor, and it is the same argument the field has repeated at every altitude: package the discipline once, correctly, and let everyone inherit it.' },
  { kind: 'callout', tone: 'historical', title: 'Concurrent Pascal ships it (1975)', text: 'Brinch Hansen did not stop at the proposal: his Concurrent Pascal language implemented monitors (with processes, monitors and queue variables as language constructs) and the pilot applications — an operating system kernel among them — ran on real hardware by 1975. The monitor was production-tested within two years of its paper; Hoare\u2019s 1974 description had already shown the semantics; and by the time Java made every object a monitor in 1995, the discipline had twenty years of field service. Few concurrency ideas have traveled so far on so small a primitive set.' },
  { kind: 'heading', text: 'Condition Variables: Waiting Without Holding' },
  { kind: 'para', text: 'A **condition variable** x carries exactly two operations, and their semantics are the seat\u2019s most exam-repeated lines. **x.wait()** — the calling process suspends itself on x\u2019s queue AND RELEASES the monitor (the one-active slot opens for someone else; this release is the whole point). **x.signal()** — wake exactly ONE process suspended on x\u2019s queue. The two queues in the picture: the ENTRANCE queue (processes waiting to be admitted to the monitor at all) and the CONDITION queue (processes admitted once, but suspended waiting for x). A process on a condition queue holds no slot — it is parked outside the one-active law until signaled back.' },
  { kind: 'para', text: 'Why must wait() release the monitor? Walk the counterfactual: suppose x.wait() suspended the caller WITHOUT releasing. The buffer-full producer would park itself inside the monitor holding the only slot; the consumer that could free a slot cannot ENTER to do it (the slot is held); the producer waits for a change only the consumer can make — the deadlock cycle of seat 4.2, built from one missing release. The release-on-wait rule is what makes the monitor\u2019s mutual exclusion COMPOSABLE with waiting: exclusion applies to the RUNNING code, not to the sleeping code. This is also why the entrance queue and the condition queue are different objects — a signaled process re-competes for admission rather than teleporting straight into the slot.' },
  { kind: 'para', text: 'One vocabulary refinement before the disciplines: a monitor may carry SEVERAL condition variables, and choosing them well is the seat\u2019s real design craft. A bounded buffer’s monitor wants TWO — notFull for producers and notEmpty for consumers — because the two waiting populations wait for OPPOSITE conditions and waking the wrong one wastes the wakeup (a producer signaled into a still-full buffer just re-waits). The rule of thumb: one condition variable per distinct waiting REASON, not per procedure and not per process. Exam questions love the degenerate single-condition design (\u201cwhy does one x-not-full-or-empty condition misbehave?\u201d — because every wakeup wakes a possibly-wrong waiter, and under Mesa they all just re-wait, starving the useful one); the answer is always the per-reason rule.' },
  { kind: 'para', text: 'The history census, pinned for the exam: Dijkstra (1965) first formulated the mutual-exclusion problem and invented the semaphore; Brinch Hansen (1973) proposed the monitor concept; Hoare (1974) gave the complete description — the same Hoare of the communicating-sequential-processes line. Three decades of the field\u2019s sharpest minds, one problem, and each layer (software protocol, hardware atom, OS tool, language type) built on the last without abandoning it. The monitor is not a competitor to the semaphore; it is the semaphore\u2019s discipline, compiled.' },
]