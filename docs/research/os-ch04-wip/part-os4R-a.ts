import type { Block } from '../../../src/data/library/types'

// ==================== SVG builders (seat 4.R, self-contained) ====================

function os4RUnitMapSvg(): string {
  // The unit concept map: race → requirements → tool ladder → classics → liveness → ch.5
  const W = 760, H = 400
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The unit concept map: the race condition flows to the three requirements, then the tool ladder of four altitudes, then the classic problems and the liveness preview, with bridges back to chapters 2 and 3 and forward to chapter 5">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#fef3c7" opacity="0.35"/>`
  s += `<text x="${W / 2}" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">the unit on one page</text>`
  const boxes = [
    { x: 40, y: 56, w: 200, h: 54, t: 'the race (4.1)', sub: '20 schedules, correct in 2', c: '#dc2626' },
    { x: 280, y: 56, w: 200, h: 54, t: 'the three requirements (4.1)', sub: 'exclusion · progress · bound', c: '#ea580c' },
    { x: 520, y: 56, w: 200, h: 54, t: 'the tool ladder (4.2-4.3)', sub: 'atoms → mutex/sem → monitor', c: '#16a34a' },
    { x: 40, y: 170, w: 200, h: 54, t: 'the classics (4.4)', sub: 'buffer · readers · philosophers', c: '#0d9488' },
    { x: 280, y: 170, w: 200, h: 54, t: 'the liveness preview (4.2)', sub: 'deadlock · inversion', c: '#d97706' },
    { x: 520, y: 170, w: 200, h: 54, t: 'ch.5 Deadlocks', sub: 'four conditions · Banker', c: '#166534' },
    { x: 160, y: 284, w: 200, h: 54, t: 'ch.2 bridge', sub: 'the bounded buffer\u2019s count', c: '#65a30d' },
    { x: 400, y: 284, w: 200, h: 54, t: 'ch.3 bridge', sub: 'the preemption that races', c: '#65a30d' },
  ]
  boxes.forEach((b) => {
    s += `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="8" fill="${b.c}" opacity="0.10"/>`
    s += `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="8" fill="none" stroke="${b.c}" stroke-width="1.5"/>`
    s += `<text x="${b.x + b.w / 2}" y="${b.y + 22}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="800" fill="${b.c}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${b.t}</text>`
    s += `<text x="${b.x + b.w / 2}" y="${b.y + 40}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="${b.c}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${b.sub}</text>`
  })
  // edges
  s += `<line x1="240" y1="83" x2="278" y2="83" stroke="#ea580c" stroke-width="1.6" marker-end="url(#arr4r1)"/>`
  s += `<line x1="480" y1="83" x2="518" y2="83" stroke="#16a34a" stroke-width="1.6" marker-end="url(#arr4r2)"/>`
  s += `<line x1="620" y1="110" x2="500" y2="168" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#arr4r3)"/>`
  s += `<line x1="140" y1="110" x2="130" y2="168" stroke="#0d9488" stroke-width="1.5" marker-end="url(#arr4r3)"/>`
  s += `<line x1="380" y1="110" x2="380" y2="168" stroke="#d97706" stroke-width="1.5" marker-end="url(#arr4r4)"/>`
  s += `<line x1="480" y1="197" x2="518" y2="197" stroke="#166534" stroke-width="1.6" marker-end="url(#arr4r5)"/>`
  s += `<line x1="260" y1="284" x2="120" y2="226" stroke="#65a30d" stroke-width="1.3" stroke-dasharray="4 4" marker-end="url(#arr4r6)"/>`
  s += `<line x1="500" y1="284" x2="360" y2="226" stroke="#65a30d" stroke-width="1.3" stroke-dasharray="4 4" marker-end="url(#arr4r6)"/>`
  s += `<text x="${W / 2}" y="368" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">the requirements are the fixed point — every tool and every classic orbits them</text>`
  s += `<defs>`
  s += `<marker id="arr4r1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#ea580c"/></marker>`
  s += `<marker id="arr4r2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#16a34a"/></marker>`
  s += `<marker id="arr4r3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#0d9488"/></marker>`
  s += `<marker id="arr4r4" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#d97706"/></marker>`
  s += `<marker id="arr4r5" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#166534"/></marker>`
  s += `<marker id="arr4r6" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#65a30d"/></marker>`
  s += `</defs>`
  s += `</svg>`
  return s
}

// ==================== blocks4Ra ====================

export const blocks4Ra: Block[] = [
  { kind: 'heading', text: 'The Unit Census' },
  { kind: 'para', text: 'Unit 4 built the operating system\u2019s answer to a question chapter 3\u2019s close left hanging: the preemption the scheduler bought is exactly what can corrupt shared data. Four seats carried the answer, each with an engine-verified flagship. Seat 4.1 named the disease and priced it: the **race census** — a shared count starting at 12, the producer\u2019s count++ racing the consumer\u2019s count--, six machine steps interleaving in C(6,3) = 20 valid schedules, outcomes 11, 12 and 13, the CORRECT value in exactly 2 of 20 (the two fully-serialized orders), the lost-update witness P0/C0/P1/C1/C2/P2 walked step by step. Seat 4.2 built the mechanisms: the memory-model census (strongly versus weakly ordered, the barrier as the visibility cure), the **TAS witness** (one atomic swap, one false per lock episode), the **CAS witness** (the returned original is the verdict), the bounded-waiting exit walk, the mutex and the semaphore with the **S = 2 four-waiter census** (the dial 2 → 1 → 0 → −1 → −2, FIFO wakeups, the negative magnitude counting the queue).' },
  { kind: 'para', text: 'Seat 4.2\u2019s other flagship was the unit\u2019s historical witness: the **Pathfinder inversion** — the 1997 rover\u2019s frequent resets, the high-priority bc dist task waiting on the mutex held by the low-priority ASI/MET task while medium-priority tasks preempted the holder, the VxWorks priority-inheritance flag flipped FALSE → TRUE by the uploaded patch, and the theory (Sha, Rajkumar and Lehoczky, IEEE Transactions on Computers, vol. 39, pp. 1175-1185, September 1990) waiting on the shelf for twenty years. Seat 4.3 raised the discipline into the type: the **monitor\u2019s one-active law**, the condition variables with release-on-wait, the two signaling disciplines (Hoare\u2019s signal-and-wait versus Mesa\u2019s signal-and-continue with its mandatory while-loop recheck), the 8-slot monitor walk (6 free → 0 → suspend → 1 free → 0), and the Java echo (synchronized, wait, notify, notifyAll). Seat 4.4 drilled it all on the three classics: the **bounded-buffer census** ((8,0,1) → (3,5,1) → (6,2,1), the mutex-guards-the-touch law), the **readers-writers census** ((0,1,1) → (3,1,0) → (0,1,1), the guarded readcount, the preference trade), and the **five-chopstick cycle** with its three cures.' },
  { kind: 'figure', caption: 'The unit on one page. The race flows to the three requirements; the requirements to the tool ladder of four altitudes; the ladder to the classics and the liveness preview; the liveness preview to chapter 5 — with the chapter 2 and chapter 3 bridges dashed underneath.', svg: os4RUnitMapSvg() },
  { kind: 'heading', text: 'The Unit’s Bloodlines' },
  { kind: 'para', text: 'Three intellectual bloodlines ran through the unit, and naming them turns the census into an inheritance map. The MEASUREMENT bloodline: every claim was priced before it was believed \u2014 the census enumerated 20 schedules rather than asserting \u201craces are bad\u201d; the semaphore’s dial was walked step by step rather than described; the self-test was computed independently before it was assigned. This is the book’s founding discipline (verify-first) applied to a chapter where verification is unusually hard: the subject matter IS counterfactual schedules, and only enumeration makes them honest. The STRUCTURE bloodline: each rung removed the previous rung’s bug class \u2014 Peterson proved the problem, the atoms proved atomicity, the OS tools packaged both with fairness, the monitor moved the discipline into the type \u2014 a chain of bug-class removals, not a pile of alternatives.' },
  { kind: 'para', text: 'The WITNESS bloodline: every abstraction carried a story that survives beyond the exam \u2014 Pathfinder’s resets (the correct cure implemented but switched off; the trace, the replica, the uploaded patch), the lost update’s silent arithmetic (no exception, no crash \u2014 just wrong), the philosophers’ five correct processes wedging a system. The stories are not decoration: they are how the census’s abstract schedule-space claims become memorable, and each one is an exam witness by name (the Pathfinder question is a standing repeat precisely because the story carries the mechanism). Carry the three bloodlines forward: measure before believing, remove bug classes structurally, and attach every mechanism to its witness.' },
  { kind: 'heading', text: 'The Concept Map, Walked' },
  { kind: 'para', text: 'Walk the map\u2019s edges, because the edges ARE the unit\u2019s logic. Race → requirements: the census showed WHAT goes wrong; the three clauses (mutual exclusion, progress, bounded waiting) specify what any cure must guarantee — a specification written from a failure, the strongest kind. Requirements → tool ladder: each rung signs the same contract at a new altitude (Peterson and the atoms indivisibly; the mutex and semaphore with queues and fairness; the monitor structurally), and each rung exists to remove the previous rung\u2019s failure mode — the pairing census was the semaphore\u2019s disease, and the monitor is its cure. Ladder → classics: the three skeletons are the DRILL GROUND where the tools meet realistic shapes (capacity, asymmetry, rings) rather than single variables.' },
  { kind: 'para', text: 'The dashed bridges matter as much as the solid flow. The chapter 2 bridge: the bounded buffer\u2019s innocent integer count — introduced there as mere bookkeeping — became seat 4.1\u2019s racing witness; the shared-memory model that chapter defined is what makes the race possible at all. The chapter 3 bridge: the scheduler\u2019s preemption points are WHERE the six machine steps split; the ready-queue discipline is what the semaphore\u2019s blocking queue mirrors (block() takes the process OFF the ready queue; wakeup() returns it — chapter 3\u2019s machinery doing chapter 4\u2019s bidding). And the forward edge: the liveness preview (the two-lock reversal\u2019s cycle, the inversion\u2019s tier arithmetic) is chapter 5\u2019s opening chapter — the four conditions, the Banker\u2019s tables, detection and recovery.' },
  { kind: 'para', text: 'A closing observation about the census\u2019s generality, because it explains why this unit’s arithmetic keeps reappearing in later books: the 9/2/9 shape is not about counters. Any two read-modify-write regions racing on shared state produce the same histogram \u2014 the safe corner is the non-overlapping schedules and everything else is a lost update \u2014 which is why the same census shape prices a database’s read-modify-write transaction (the deep book’s isolation levels), a distributed system’s last-writer-wins register (the Distributed Systems book’s conflict census), and a filesystem’s metadata update (chapter 7’s journaling motivation). The unit taught the shape on an integer because the integer is the smallest honest instance; the shape itself is the transferable asset.' },
  { kind: 'callout', tone: 'insight', title: 'The unit\u2019s one-sentence summary', text: 'Correctness in concurrent systems is a property of the whole schedule space — so the tools exist to REMOVE schedules (the census\u2019s 18 losing interleavings, the philosopher cycle\u2019s closing edge) rather than to hope over them, and the three requirements are the specification every remover must sign. If you carry one sentence out of this unit, carry that one; every exam question in the unit is the sentence wearing a detail.' },
]