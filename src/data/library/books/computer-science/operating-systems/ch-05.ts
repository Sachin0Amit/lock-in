import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 5 "Deadlocks"
 * (whole-chapter 5-of-5: CS RUN 37, 2026-12-09 — opened at lesson 1 and
 * closed in one run by the swarm: fifteen part files; the pins engine
 * ALL GREEN 31/31 before any prose — OUR OWN Banker ledger (A9/B4/C7,
 * available (4,1,2), the P3-only safety walk P3-P0-P1-P2-P4 with the
 * work vector (4,1,2) growing to (9,4,7), the unsafe witness P0
 * requests (2,1,1) leaving zero B and zero safe sequences) and OUR OWN
 * detection states (the healthy walk to Work (4,4,3) against the stuck
 * walk at (1,0,0) with {P1,P2,P3,P4} deadlocked) replace the book's
 * tables throughout). The pins: the system model with the
 * resource-operation census, the deadlock witness walked, the four
 * conditions derived with their counterfactual escapes, the starvation
 * distinction, the pthread lock-ordering echo, the RAG grammar with the
 * two cycle verdicts (single-instance: cycle <=> deadlock;
 * multiple-instance: necessary but not sufficient), the wait-for
 * projection, the depth-first cycle walk, the methods census with the
 * ostrich honesty, the prevention arcs priced, the safe/unsafe state
 * space, the three-check resource-request protocol, the detection
 * matrix walk, the recovery census with the victim/rollback/starvation
 * rules, and the cost ladder).
 *
 * PROVENANCE: ground = cs-os-osc10e-ch8 (Silberschatz OSC 10e ch.8,
 * the banked extract osc-ch8-ref.txt — pp.416-454: the system model,
 * the four conditions, the RAG, the methods census, prevention,
 * avoidance with the Banker's algorithm, detection, recovery) and
 * cs-os-hlw3e-ch1-5-6 (the banked How Linux Works extracts — the
 * userspace view of resource waits). STUDY-NEVER-REPRODUCE absolute:
 * every roster, ledger, walk, figure, quiz item and exercise below is
 * OUR OWN, engine-pinned in scripts/pins_os5.py and closed per-lesson
 * by the Z census (verify-cs-os-ch05.ts).
 */
// ==================== seat 51 — part-os51-a.ts ====================

// Figure 1 — THE WITNESS PANEL (pins-os5.txt §A: the deadlock witness, OUR OWN:
// P1 holds R1 and waits for R2; P2 holds R2 and waits for R1 — both block forever).
function os51WitnessRingSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  return `<svg viewBox="0 0 640 428" role="img" aria-label="The deadlock witness: process P1 holds resource R1 and waits for R2; process P2 holds R2 and waits for R1; the requested edges cross and close a ring — both wait forever." ${font}>
<text x="320" y="24" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the witness — two processes, two dedicated resources</text>
<circle cx="180" cy="110" r="46" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="180" y="115" text-anchor="middle" fill="#166534" font-size="14" font-weight="700">P1</text>
<circle cx="460" cy="110" r="46" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="460" y="115" text-anchor="middle" fill="#166534" font-size="14" font-weight="700">P2</text>
<rect x="132" y="280" width="96" height="56" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="180" y="304" text-anchor="middle" fill="#166534" font-size="14" font-weight="700">R1</text>
<circle cx="180" cy="318" r="4" fill="#16a34a"/>
<rect x="412" y="280" width="96" height="56" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="460" y="304" text-anchor="middle" fill="#166534" font-size="14" font-weight="700">R2</text>
<circle cx="460" cy="318" r="4" fill="#16a34a"/>
<line x1="180" y1="278" x2="180" y2="164" stroke="#0d9488" stroke-width="2"/>
${head(180, 160, 0, -1, '#0d9488')}
<line x1="460" y1="278" x2="460" y2="164" stroke="#0d9488" stroke-width="2"/>
${head(460, 160, 0, -1, '#0d9488')}
<line x1="216" y1="139" x2="403" y2="293" stroke="#ea580c" stroke-width="2" stroke-dasharray="6,4"/>
${head(411, 299, 0.773, 0.633, '#ea580c')}
<line x1="424" y1="139" x2="237" y2="293" stroke="#ea580c" stroke-width="2" stroke-dasharray="6,4"/>
${head(229, 299, -0.773, 0.633, '#ea580c')}
<text x="320" y="196" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="700" ${halo}>the waits cross —</text>
<text x="320" y="216" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="700" ${halo}>the ring closes</text>
<text x="18" y="194" fill="#166534" font-size="12">P1 holds R1,</text>
<text x="18" y="212" fill="#166534" font-size="12">waits for R2</text>
<text x="622" y="194" text-anchor="end" fill="#166534" font-size="12">P2 holds R2,</text>
<text x="622" y="212" text-anchor="end" fill="#166534" font-size="12">waits for R1</text>
<text x="320" y="380" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="700">both wait forever — the set {P1, P2} is deadlocked</text>
<line x1="20" y1="402" x2="42" y2="402" stroke="#0d9488" stroke-width="2"/>
${head(47, 402, 1, 0, '#0d9488')}
<text x="52" y="406" fill="#166534" font-size="12">granted — the holder keeps it</text>
<line x1="260" y1="402" x2="282" y2="402" stroke="#ea580c" stroke-width="2" stroke-dasharray="6,4"/>
${head(287, 402, 1, 0, '#ea580c')}
<text x="294" y="406" fill="#166534" font-size="12">requested — the waiter blocks</text>
</svg>`
}

export const blocks51a: Block[] = [
  {
    kind: 'para',
    text: "Chapter 4 kept meeting the same ghost. In 4.2 you watched a thread take a first lock and then block forever on a second one, while the thread holding that second lock blocked forever on the first — the two-lock cycle, delivered in a single warning sentence. In 4.4 the ghost returned twice: a reversed buffer protocol let a sender and a receiver each wait for a signal the other had stopped sending, and the all-left philosophers table froze every philosopher holding one chopstick while staring at a neighbour's. Each time the verdict was the same, and each time it was one sentence long: this can deadlock. The sentence was true, but it was anatomy-free — we never asked what, exactly, the disease needs in order to live.",
  },
  {
    kind: 'para',
    text: "This chapter takes the disease apart. Lesson 5.1 builds the anatomy: the system model that says what counts as a resource, a minimal two-process witness that catches the disease in the act, and the four conditions every deadlock needs — derived rather than memorized, so that each one arrives attached to the counterfactual that kills it. Lesson 5.2 draws the diagnostic picture: the resource-allocation graph, in which a deadlock becomes a cycle you can literally see and search for. The cures come next, priced without mercy — the prevention menu these four counterfactuals preview, and the Banker's avoidance with its declared maximums and its safe-sequence ledger in 5.3. Finally 5.4 writes the confession: real systems usually refuse both prices, so they detect the freeze after the fact and recover from it, honestly and expensively.",
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      '5.1 — the anatomy: the system model, the witness, the four conditions derived.',
      '5.2 — the diagnostic picture: the resource-allocation graph and its cycle verdicts.',
      '5.3 — the cures, priced: prevention by broken condition, avoidance by the Banker\u2019s tables.',
      '5.4 — the confession: detection, and recovery by termination or preemption.',
    ],
  },
  { kind: 'heading', text: 'The System Model: What Counts as a Resource' },
  {
    kind: 'para',
    text: "A deadlock is a claim about resources, so the first job is to say what a resource is. In this chapter, a resource is anything a process must acquire from the operating system before it can proceed: CPU cycles, memory, files, I/O devices such as printers and network interfaces, and — the delicate part — the synchronization tools of chapter 4, mutex locks and semaphores. A system offers a finite number of resources, partitioned into types (also called classes), and each type consists of some number of identical instances: the CPUs of a machine form the type CPU, with one instance per core, and the network interfaces form the type network, with one instance per interface. The identity rule is strict — a request for an instance of a type must be satisfiable by any instance of that type. If granting one instance would do and another would not, the instances were never identical and the type was drawn wrong.",
  },
  {
    kind: 'para',
    text: "The tools you already own are the most common carriers of the disease. A mutex lock is a resource; so is a semaphore; so, at a larger granularity, is an open file or a tape drive. A lock is typically associated with one specific data structure — one lock guards a queue, another guards a linked list — which is why each lock instance is conventionally given its own resource class containing exactly one instance. On contemporary systems, locks and semaphores are where deadlocks actually breed. Chapter 4 built those tools to prevent race conditions; it is precisely their use patterns — acquire this, then acquire that, then release both — that can close the circles this chapter dissects. The disease is not a bug in the tools. It is a consequence of their use.",
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      "**Request.** The process asks the kernel for the resource. If the grant is not immediate — the mutex is already held, the printer is mid-job — the requesting process is delayed: it blocks and joins the queue of processes waiting for that resource.",
      "**Use.** The process operates on the resource: enters the critical section, reads the file, drives the device, spends its quantum.",
      "**Release.** The process returns the resource voluntarily, through a system call — close() on a file, free() on memory, or the unlock() and signal() primitives of chapter 4.",
    ],
  },
  {
    kind: 'para',
    text: "Read as verbs, the protocol has three operations; read as lived experience, it has four beats, because the first verb hides one. Request, wait-if-refused, use, release — and the hidden beat is where this entire chapter lives. The kernel backs the protocol with a table that records whether each resource is free or allocated and, when allocated, to which process; a request for a held resource moves the requester onto that resource's waiting queue. Look at what the picture already contains: a holder that has not yet reached its release, a queue that a wait can sit in indefinitely, and — when several such holders meet — the raw material of a closed ring of waits. Nothing else is required. The protocol itself is innocent; the pattern of overlapping protocol instances is not.",
  },
  {
    kind: 'para',
    text: "Resources divide along two axes, and the axes — not taste — decide the cure space. The first axis is sharing: a sharable resource can serve several processes at once, the way a read-only dataset or a read-only file serves every reader simultaneously, while a dedicated resource admits exactly one user at a time, as a printer, a tape drive, or every mutex lock must. The second axis is preemption: a preemptible resource can be taken away from its holder by the kernel and later given back — CPU cycles are revoked at every quantum, exactly as chapter 3's scheduler has been doing all along — while a non-preemptible resource is released only voluntarily by its holder, after the work is done. Write out the four combinations and you have effectively written the menu of attacks this chapter will price: sharing dissolves the first condition, preemption dissolves the third, and whatever the axes refuse, the system must buy back with protocol.",
  },
  {
    kind: 'table',
    caption: 'The resource census: two axes — sharing and preemption — and what each axis switches off.',
    head: ['Resource', 'Shareable?', 'Preemptible?', 'What the axes imply'],
    rows: [
      ['Read-only dataset', 'Yes — many simultaneous readers', 'Moot — never exclusively held', 'Mutual exclusion cannot apply to it'],
      ['CPU core', 'By slicing — time is shared, not simultaneity', 'Yes — revoked every quantum', 'No preemption cannot apply to it'],
      ['Printer', 'No — interleaved pages corrupt the job', 'No — a half-finished job is not resumable', 'Both conditions can live here'],
      ['Mutex lock', 'No — one holder at a time', 'No — seizing it mid-section breaks the invariant it guards', 'All four conditions can live here'],
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Deadlock — the set definition',
    text: "A set of processes is deadlocked when every process in the set holds a resource and is waiting for a resource that another process in the set holds. Equivalently: each member waits for an event — a release — that only a member of the set can cause, and no member can ever proceed. The definition is about a set, never a single process: one blocked process is merely blocked. The disease is the mutual, closed pattern — the ring.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'resource', def: "Anything a process must acquire from the operating system before it can proceed — CPU cycles, memory, files, devices, locks, semaphores." },
      { term: 'resource type (class)', def: 'A group of identical resource instances; a request for the type must be satisfiable by any instance of it.' },
      { term: 'instance', def: 'One copy of a resource type. A type with exactly one instance is the tightest case, and the one where the disease is easiest to see.' },
      { term: 'sharable resource', def: 'A resource several processes can use simultaneously — a read-only dataset or file.' },
      { term: 'dedicated resource', def: 'A resource admitting exactly one user at a time — a printer, a tape drive, a mutex lock.' },
      { term: 'preemptible resource', def: 'A resource the kernel can revoke from its holder and later restore — CPU cycles, memory pages.' },
      { term: 'non-preemptible resource', def: 'A resource released only voluntarily by its holder after use — locks, printers, tape drives.' },
      { term: 'deadlock', def: 'A set of processes, each holding a resource and waiting for a resource another member of the set holds, so that no member can ever proceed.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two axes are the price list',
    text: "Do not memorize the coming cure menu — read it off the axes. Sharing is free where the resource's semantics allow it (a read-only dataset) and impossible where they do not (a printer). Preemption is cheap where state can be saved and restored (registers, memory pages) and destructive where it cannot (a mutex held mid-critical-section: confiscating it would break the very invariant it exists to guard). Whatever the axes will not hand over, the system must buy with protocol — batching requests, ordering acquisitions — and protocol is paid for in assumptions, which is why 5.3's tables will ask processes to declare their maximums in advance.",
  },
  { kind: 'heading', text: 'The Witness, Walked' },
  {
    kind: 'para',
    text: "Definitions are cheapest after you have watched the accident, so here is the smallest accident the disease allows — our own witness, with every part of it deliberate. Two processes, P1 and P2. Two resources, R1 and R2, each dedicated, single-instance and non-preemptible: both axes set against us, so that nothing in the resource world can rescue the system by accident. The grants come first. P1 requests R1 and is granted it; P2 requests R2 and is granted it; the kernel's table now reads R1 to P1, R2 to P2. Then the crossings. P1, still holding R1, requests R2 for the next stage of its task; R2 has one instance and one holder, so P1 is queued on R2 — holding R1 all the while. P2, still holding R2, requests R1 and is queued on R1 in exactly the same way. Each process now waits for a release that only the other could perform, and each is blocked before ever reaching its own release. Neither will execute another instruction. Both wait forever.",
  },
  {
    kind: 'figure',
    caption: "The witness ring. P1 holds R1 (the granted edge from R1 to P1) and waits for R2 (the requested edge from P1 to R2); P2 holds R2 and waits for R1. The two requested edges cross in the middle and close the ring — the smallest picture the disease can draw; the dot inside each rectangle marks the single instance.",
    svg: os51WitnessRingSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The witness, walked event by event',
    steps: [
      "Take the smallest stage the disease allows: processes P1 and P2, resources R1 and R2 — each dedicated, single-instance and non-preemptible, so every condition is possible.",
      "So, the first two requests are granted at once: the kernel's table records R1 to P1 and R2 to P2, and each process holds one resource.",
      "Now, P1 requests R2 for its next stage: R2 has one instance, already held, so P1 joins R2's wait queue — still holding R1.",
      "Now, P2 requests R1: same refusal, same queue — P2 waits on R1, still holding R2.",
      "Check what each waiter needs: P1 needs P2's release of R2, and P2 needs P1's release of R1 — each waits for an event only the other can cause, and both are blocked before their own releases.",
      "Hence the set {P1, P2} is deadlocked: no timer, no scheduler decision and no third process can change anything, because the waits are mutual and closed.",
    ],
    answer: 'Both processes block forever, each holding one resource and waiting for the other\u2019s — the set {P1, P2} is deadlocked.',
  },
  {
    kind: 'para',
    text: "Stop the film on the final frame and interrogate it, because this one picture is about to hand over the entire chapter. Why could P2's request be refused, and stay refused? Because R1 cannot be shared — that is the first wall, hiding in plain sight. Why does a blocked P1 keep R1 while it waits? Because the protocol permits a holder to wait — the second wall. Why can no rescuer confiscate a resource and hand it across? Because these resources are non-preemptible — the third wall. And why is the waiting fatal rather than merely sad? Because the two waits point at each other and close a circle — the fourth wall. The next section names the four walls properly, in the classical wording, and then, one at a time, knocks each of them out to prove that the disease needs all four.",
  },
  {
    kind: 'para',
    text: "The same accident dresses in library clothes, and the costume is worth trying on because it is the form in which most programmers first meet the disease — this is the banked pthread census. Two threads share two mutex locks, lock A and lock B. Thread 1's routine acquires lock A and then lock B. Thread 2's routine acquires lock B and then lock A — the opposite order, for the most honest of reasons: two people wrote the two routines and never compared notes. Each acquire call blocks its caller until the lock's owner releases it. Now let the scheduler run: if thread 1 gets as far as holding A, and thread 2 gets as far as holding B, the next two calls reproduce the witness exactly — thread 1 blocks on B, which thread 2 holds; thread 2 blocks on A, which thread 1 holds. A mutex is a dedicated, single-instance, non-preemptible resource. The ring is the witness's ring with the serial numbers filed off.",
  },
  {
    kind: 'algorithm',
    title: 'The opposite-order lock ladder (the pthread echo)',
    lines: [
      { code: 'worker 1():                    // thread 1 runs this', note: 'thread 1\u2019s routine' },
      { code: '  acquire(lock A)   // granted' },
      { code: '  acquire(lock B)   // blocks — B is thread 2\u2019s', note: 'the fatal second rung' },
      { code: '  … critical section …' },
      { code: '  release(lock B)' },
      { code: '  release(lock A)' },
      { code: '' },
      { code: 'worker 2():                    // thread 2 runs this', note: 'thread 2\u2019s routine' },
      { code: '  acquire(lock B)   // granted' },
      { code: '  acquire(lock A)   // blocks — A is thread 1\u2019s', note: 'the crossing wait' },
      { code: '  … critical section …' },
      { code: '  release(lock A)' },
      { code: '  release(lock B)' },
    ],
    note: "Same two locks, opposite orders: if each thread's first acquire succeeds before either reaches its second, both seconds block forever — the two-resource circular wait wearing library clothes. The cure is one line, the total order on the locks (A before B in both routines), which the fourth condition below justifies and the cure seats price.",
  },
  {
    kind: 'para',
    text: "The honest footnote: this program is only sometimes cursed. If thread 1 acquires A, then B, and releases both before thread 2 asks for anything, the run completes — no deadlock, no harm done. Whether the fatal interleaving occurs depends on the scheduler, the timing, the load; nothing in the code separates the healthy schedules from the dead ones. That is what makes deadlock so much harder to test for than the races of chapter 4: a stress suite that passes ten thousand times has not enumerated the interleavings, and the one schedule that freezes may need a coincidence the lab cannot reproduce on demand. The tools prevented corruption; they never promised liveness — and this chapter exists because no tool that grants exclusive access ever will.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: "Possible is not certain — and 'never happened' is not 'cannot happen'",
    text: "A witness is a possibility proof, not a prophecy. The lock ladder deadlocks only on some interleavings, so a green test suite proves nothing about the schedules it did not take. When you reason about deadlock, reason over all schedules, not over the one you observed: the disease lives in the space of interleavings, and that space does not shrink because you sampled it.",
  },
  {
    kind: 'para',
    text: "The cure for the ladder fits in one line, and it is the preview of an entire family: impose a total order on the locks — A before B — and require every thread to acquire in that order. With both routines climbing the same direction, thread 2 can no longer hold B while wanting A, and the crossing waits of the witness cannot both exist. Why that one line works, what it costs, and why it is the wall real systems knock down most willingly is precisely what the next section derives: four definitions, four counterfactual walks, and the census that binds them.",
  },
]

// ==================== seat 51 — part-os51-b.ts ====================

// Figure 2 — THE FOUR-CONDITION LEDGER (pins-os5.txt §A: the four-conditions census,
// banked 8.3.1 — mutual exclusion, hold and wait, no preemption, circular wait;
// each panel also carries its own counterfactual walk from the pins).
function os51FourConditionsSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const panel = (x: number, y: number, fill: string): string =>
    `<rect x="${x}" y="${y}" width="300" height="182" rx="8" fill="${fill}" stroke="#16a34a" stroke-width="1.5"/>`
  const badge = (x: number, y: number, n: number): string =>
    `<circle cx="${x}" cy="${y}" r="14" fill="#16a34a"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">${n}</text>`
  const line = (x: number, y: number, text: string, fill: string, bold = false): string =>
    `<text x="${x}" y="${y}" fill="${fill}" font-size="12"${bold ? ' font-weight="700"' : ''}>${text}</text>`
  return `<svg viewBox="0 0 660 464" role="img" aria-label="The four-condition ledger: four panels — mutual exclusion, hold and wait, no preemption, circular wait — each naming what the witness needed and the counterfactual escape that breaks it." ${font}>
<text x="330" y="24" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the four-condition ledger — each panel breaks one wall of the freezer</text>
${panel(20, 42, '#fef3c7')}
${badge(45, 66, 1)}
<text x="68" y="71" fill="#166534" font-size="14" font-weight="700">Mutual exclusion</text>
${line(36, 102, 'needs: R1 held in nonsharable mode —', '#166534')}
${line(36, 120, 'one holder at a time', '#166534')}
${line(36, 144, 'escape: make R1 shareable — a read-only', '#d97706')}
${line(36, 162, 'dataset; both hold it, neither waits', '#d97706')}
${line(36, 188, '→ the deadlock cannot form', '#ea580c', true)}
${panel(340, 42, '#ffedd5')}
${badge(365, 66, 2)}
<text x="388" y="71" fill="#166534" font-size="14" font-weight="700">Hold and wait</text>
${line(356, 102, 'needs: P1 holds R1 while waiting', '#166534')}
${line(356, 120, 'for R2 held by another process', '#166534')}
${line(356, 144, 'escape: request R1 and R2 together', '#d97706')}
${line(356, 162, 'in one atomic, all-or-nothing ask', '#d97706')}
${line(356, 188, '→ a waiter holds nothing — cannot form', '#ea580c', true)}
${panel(20, 252, '#ffedd5')}
${badge(45, 276, 3)}
<text x="68" y="281" fill="#166534" font-size="14" font-weight="700">No preemption</text>
${line(36, 312, 'needs: R1 and R2 released only', '#166534')}
${line(36, 330, 'voluntarily, by their blocked holders', '#166534')}
${line(36, 354, 'escape: let the kernel revoke R2', '#d97706')}
${line(36, 372, 'from P2 — a channel, or the CPU itself', '#d97706')}
${line(36, 398, '→ P1 proceeds — the deadlock dissolves', '#ea580c', true)}
${panel(340, 252, '#fef3c7')}
${badge(365, 276, 4)}
<text x="388" y="281" fill="#166534" font-size="14" font-weight="700">Circular wait</text>
${line(356, 312, 'needs: the waits close the ring —', '#166534')}
${line(356, 330, 'P1 waits on P2, P2 waits on P1', '#166534')}
${line(356, 354, 'escape: total order R1 before R2;', '#d97706')}
${line(356, 372, 'every acquirer requests upward', '#d97706')}
${line(356, 398, '→ no wait points down — no closed chain', '#ea580c', true)}
<line x1="330" y1="60" x2="330" y2="434" stroke="#fcd34d" stroke-width="1"/>
<line x1="36" y1="238" x2="624" y2="238" stroke="#fcd34d" stroke-width="1"/>
<text x="330" y="454" text-anchor="middle" fill="#166534" font-size="13" font-weight="700">break ANY one and the deadlock cannot form — all four must hold simultaneously</text>
</svg>`
}

export const blocks51b: Block[] = [
  { kind: 'heading', text: 'The Four Conditions, Derived' },
  {
    kind: 'para',
    text: "Here is the move the lesson's title promises. We will not memorize four labels; we will read them off the witness. A deadlock froze, so we ask — four separate times — what the world must have been like for that freeze to hold, and each answer is a condition. Then, to prove each answer is load-bearing rather than decorative, we negate that one condition alone and replay the witness: if the freeze thaws, the condition was necessary. Four definitions come first, in the classical wording, each with its derivation from the ring. Four counterfactual walks follow, gathered and audited in Illustration 2. Then comes the census that binds them — and two honest footnotes about what the census does and does not say.",
  },
  {
    kind: 'figure',
    caption: "The four-condition ledger. Each panel names one condition, what the frozen witness needed it for, and the counterfactual walk that breaks it. The census line beneath: break any one and the deadlock cannot form.",
    svg: os51FourConditionsSvg(),
  },
  {
    kind: 'para',
    text: "**Condition 1 — mutual exclusion.** At least one resource must be held in a nonsharable mode: only one process at a time can use it, and any other requester must be delayed until the resource is released. The witness needed this at both resources — P2's request for R1 was refused, and stayed refused, precisely because R1 admits exactly one holder. Had R1 and R2 been sharable, both requests would have been granted and the word 'wait' would never have entered the story. Notice the condition's careful scope: it does not claim every resource must be non-sharable. One nonsharable resource, caught in the right pattern, is enough.",
  },
  {
    kind: 'para',
    text: "The counterfactual walk: make R1 shareable — say it is a read-only dataset that both processes may consult simultaneously. Now P2's request for R1 is granted at once; P2 stops waiting, proceeds through its work, and releases R2; P1's queued request for R2 is then granted too, and P1 finishes. One wall removed, the whole freeze thaws — with a shareable R1 the deadlock cannot form. The price is printed on the resource itself: sharing is available exactly when the resource's semantics permit it, and a printer is not a dataset. Where the semantics forbid sharing, this door is simply locked, which is why real systems cannot always use the first cure.",
  },
  {
    kind: 'para',
    text: "**Condition 2 — hold and wait.** A process must be holding at least one resource while waiting for additional resources that are currently held by other processes. The witness needed this desperately: P1 queued on R2 while keeping R1. That holding-while-waiting posture is what makes every waiter simultaneously a blocker — P1's wait endangers P2 precisely because P1 will not let go of R1 while it waits. A blocked process that had surrendered everything would be a harmless patient: it would wait, but it would strangulate nobody. The condition is the difference between an unlucky process and a contagious one.",
  },
  {
    kind: 'para',
    text: "The counterfactual walk: require P1 to request R1 and R2 together, in one atomic, all-or-nothing ask — both granted, or neither, and while refused the process holds nothing at all. Replayed under that rule, the witness cannot assemble: P1's combined request fails while P2 holds R2, so P1 waits empty-handed; P2 finishes and releases; P1 then takes both and proceeds. The deadlock cannot form, because the posture it needs — holding one while wanting the other's — is now illegal. The price is paid in foresight: the process must state its entire need in advance, an assumption 5.3's Banker will formalize into declared maximums and price without sentiment.",
  },
  {
    kind: 'para',
    text: "**Condition 3 — no preemption.** Resources cannot be preempted: a resource may be released only voluntarily by the process holding it, after that process has completed its task. The witness needed this as its third wall, and the wall is what makes the freeze permanent: no rescuer exists. The kernel cannot confiscate R1 or R2 and hand either across, so the only events that could unblock the waiters are the holders' own releases — and the holders are blocked. In a world with preemption, the freeze would be a scheduling decision, revisable at the next tick, not a death sentence.",
  },
  {
    kind: 'para',
    text: "The counterfactual walk: let the kernel revoke R2 from P2 — suppose R2 is a preemptible channel, or simply imagine it treated the way chapter 3 treats a CPU core, revoked at every quantum. P2 loses R2; P1's request for it is granted; P1 proceeds, finishes, and releases R1; P2 retries for R2 afterwards and completes. The deadlock dissolves. The price is physical honesty: preemption is only sound where the resource's state can be saved and restored — registers and memory pages, yes; a mutex held mid-critical-section, no, because confiscating it would break the very invariant the lock exists to guard. What cannot be checkpointed cannot be preempted, say it plainly.",
  },
  {
    kind: 'para',
    text: "**Condition 4 — circular wait.** There exists a set of waiting processes in which each member waits for a resource held by the next — formally, a set {T0, T1, …, Tn} where T0 waits for a resource T1 holds, T1 for one T2 holds, and so on until Tn waits for a resource T0 holds. The witness is the two-member case: P1 waits on P2, P2 waits on P1, the ring P1 → P2 → P1. This condition names the disease's shape. The first three conditions say the ingredients exist; this one closes them into a circle, and it is the circle — not the waiting, not the holding — that makes the freeze mutual and permanent.",
  },
  {
    kind: 'para',
    text: "The counterfactual walk: impose a total order on resource types — R1 before R2 — and require every process to acquire upward, requesting R2 only after it holds R1, and never requesting R1 while holding R2 or anything higher. Replayed under the order, the witness's crossing waits cannot both exist: a process waiting for R2 may hold R1, but a process holding R2 can wait only for some R3 or higher — never for R1 — so no chain of waits can bend back to its own start. The ring cannot close. This is the lock-ordering cure of the pthread ladder generalized from two locks to every resource, and it is the wall that real systems knock down most willingly — a verdict the cure seats will price carefully, because the order must be global and maintained forever.",
  },
  {
    kind: 'derivation',
    title: 'The four walls of the freezer',
    statement: "Freeze the witness — P1 holds R1 and waits for R2; P2 holds R2 and waits for R1 — and ask what the world must be like for that freeze to be permanent. Four properties fall out, one per wall.",
    steps: [
      {
        label: 'Wall 1 — the resource refuses sharing',
        explanation: "P2's request for R1 was refused and stayed refused: R1 must be held in a nonsharable mode, one holder at a time, with other requesters delayed — mutual exclusion.",
      },
      {
        label: 'Wall 2 — the waiter stays a holder',
        explanation: "P1 queued on R2 while still holding R1: a blocked process keeps its resources while it waits — hold and wait. If blocked processes surrendered what they hold, every wait would be harmless.",
      },
      {
        label: 'Wall 3 — nobody may rescue',
        explanation: "No outside agent can take R1 or R2 away: each resource is released only voluntarily by its holder, and both holders are blocked before their releases — no preemption.",
      },
      {
        label: 'Wall 4 — the waits close a circle',
        explanation: "P1 waits on P2 and P2 waits on P1: the wait relation, followed from any member, returns home — circular wait, the shape that makes the freeze mutual.",
      },
    ],
    result: "So the freeze needs all four walls at once: $ME \\wedge HW \\wedge NP \\wedge CW$. Remove any single wall and the witness thaws — the four conditions are jointly necessary for deadlock.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. The four counterfactuals, audited',
    steps: [
      "Take the frozen witness of Illustration 1, and change exactly one property of the world per audit.",
      "First, make R1 shareable — a read-only dataset: P2's request for R1 is granted at once, P2 proceeds and releases R2, and P1 follows — mutual exclusion broken, the freeze thaws.",
      "Second, make the request atomic — P1 must ask for R1 and R2 together: the combined ask fails while P2 holds R2, so P1 waits holding nothing; P2 finishes, R2 frees, P1 takes both — hold and wait broken.",
      "Now, third, allow preemption — the kernel revokes R2 from P2, as it revokes a CPU core every quantum: P1 is granted R2, finishes, releases R1, and P2 retries afterwards — no preemption broken.",
      "Now, fourth, impose the total order R1 before R2 with upward acquisition: P2, holding R2, may never request R1, so the crossing waits of the witness cannot both exist — circular wait broken.",
      "Check the pattern across all four audits: each walk negated exactly one condition, and each walk ended with both processes completing.",
      "Hence the four conditions are jointly necessary — break any single one and the deadlock cannot form.",
    ],
    answer: 'Each single negation is a complete cure for the witness: mutual exclusion, hold and wait, no preemption, circular wait — all four must hold simultaneously for the freeze.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The census — all four, simultaneously',
    text: "A deadlock can arise only if all four conditions hold at the same time: mutual exclusion, hold and wait, no preemption, and circular wait. Break ANY one and the deadlock cannot form — the four counterfactual walks each prove one negation. The conditions are jointly necessary for deadlock; they are not four independent dials, and they are not by themselves a sufficiency promise. That subtlety belongs to 5.2's graphs.",
  },
  {
    kind: 'equation',
    latex: '\\text{deadlock} \\;\\Rightarrow\\; \\text{ME} \\wedge \\text{HW} \\wedge \\text{NP} \\wedge \\text{CW}',
    note: "The necessity direction only: a deadlock implies all four conditions at once. The converse needs the cycle honesty of 5.2 — with multiple instances per resource type, four conditions and a visible cycle still do not settle the verdict.",
  },
  {
    kind: 'para',
    text: "Two honest footnotes belong in the margin of the census. First, the four are not independent: circular wait implies hold and wait, because in a closed ring every member is both a holder — the previous member is waiting for its resource — and a waiter. We keep four anyway, because prevention prices them separately: attacking hold and wait with atomic batch requests is a different purchase from attacking circular wait with a global order, and mutual exclusion and no preemption are priced by the resource axes instead of by protocol at all. Second, 'jointly necessary' is not 'sufficient'. The clean claim is that the four conditions plus a closed cycle of single-instance waits deliver the verdict; when resource types carry multiple instances, even a cycle needs a closer look before it convicts. That gap is exactly what 5.2's resource-allocation graphs are built to see, so we park it there and keep the census as the necessity law it honestly is.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The conditions have a name',
    text: "The census is old enough to be classical: the 1971 survey 'System Deadlocks' by Coffman, Elphick and Shoshani codified the four conditions, and much of the literature calls them the Coffman conditions. The wording this book uses — nonsharable mode, hold and wait, no preemption, circular wait — descends from that survey through every operating-systems textbook since. When an examiner says 'Coffman conditions', they mean exactly this ledger.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'mutual exclusion (condition 1)', def: 'At least one resource is held in a nonsharable mode: one user at a time, other requesters delayed until release.' },
      { term: 'hold and wait (condition 2)', def: 'A process holds at least one resource while waiting for additional resources held by other processes.' },
      { term: 'no preemption (condition 3)', def: 'Resources are released only voluntarily by their holders; the kernel cannot confiscate them mid-use.' },
      { term: 'circular wait (condition 4)', def: 'A closed ring of waiting processes, each waiting for a resource the next member holds.' },
      { term: 'counterfactual walk', def: 'The audit move that proves a condition load-bearing: negate that one condition, replay the witness, and watch the deadlock fail to form.' },
      { term: 'jointly necessary', def: 'The claim that deadlock implies all four conditions at once — break any one and no deadlock; sufficiency is a separate, subtler matter.' },
    ],
  },
  {
    kind: 'para',
    text: "One confusion survives most readers' first pass, and it deserves a section of its own rather than a footnote. If processes can wait forever, is this not just starvation — the hunger that chapter 3's scheduling queues already taught us to pity? It is not, and the difference is not sentimental. It is the difference between a queue and a ring, and it decides what any cure can possibly promise. Let us draw the line precisely.",
  },
]

// ==================== seat 51 — part-os51-c.ts ====================

// Solution figure — THE LOCK LADDER (pins-os5.txt §A: the pthread witness census,
// banked 8.2 — thread 1 takes lock A then B, thread 2 takes lock B then A).
function os51LockLadderSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  return `<svg viewBox="0 0 620 420" role="img" aria-label="The lock ladder: thread 1 acquires lock A then blocks on lock B; thread 2 acquires lock B then blocks on lock A — the blocked requests cross, and both threads wait forever." ${font}>
<text x="310" y="26" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the lock ladder — two threads, two locks, opposite orders</text>
<rect x="140" y="56" width="120" height="52" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="200" y="80" text-anchor="middle" fill="#166534" font-size="13" font-weight="700">lock A</text>
<text x="200" y="98" text-anchor="middle" fill="#65a30d" font-size="12">held by T1</text>
<rect x="360" y="56" width="120" height="52" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="420" y="80" text-anchor="middle" fill="#166534" font-size="13" font-weight="700">lock B</text>
<text x="420" y="98" text-anchor="middle" fill="#65a30d" font-size="12">held by T2</text>
<rect x="40" y="170" width="230" height="180" rx="8" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="155" y="196" text-anchor="middle" fill="#166534" font-size="13" font-weight="700">thread 1 — worker 1</text>
<text x="155" y="230" text-anchor="middle" fill="#166534" font-size="12">1. acquire(lock A) — granted</text>
<text x="155" y="254" text-anchor="middle" fill="#dc2626" font-size="12">2. acquire(lock B) — blocks</text>
<text x="155" y="288" text-anchor="middle" fill="#65a30d" font-size="12">order: A, then B</text>
<rect x="350" y="170" width="230" height="180" rx="8" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="465" y="196" text-anchor="middle" fill="#166534" font-size="13" font-weight="700">thread 2 — worker 2</text>
<text x="465" y="230" text-anchor="middle" fill="#166534" font-size="12">1. acquire(lock B) — granted</text>
<text x="465" y="254" text-anchor="middle" fill="#dc2626" font-size="12">2. acquire(lock A) — blocks</text>
<text x="465" y="288" text-anchor="middle" fill="#65a30d" font-size="12">order: B, then A</text>
<line x1="240" y1="168" x2="370" y2="112" stroke="#ea580c" stroke-width="2" stroke-dasharray="6,4"/>
${head(376, 109, 0.917, -0.399, '#ea580c')}
<line x1="380" y1="168" x2="250" y2="112" stroke="#ea580c" stroke-width="2" stroke-dasharray="6,4"/>
${head(244, 109, -0.917, -0.399, '#ea580c')}
<text x="310" y="150" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700" ${halo}>the waits cross</text>
<text x="310" y="386" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="700">each holds one lock and waits for the other\u2019s — both block forever</text>
</svg>`
}

// Solution figure — THE TOTAL-ORDER STAIRCASE (pins-os5.txt §A: the circular-wait
// counterfactual — a total resource order R1 before R2, every acquirer upward:
// the closed chain cannot form).
function os51OrderStaircaseSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  return `<svg viewBox="0 0 600 424" role="img" aria-label="The total-order staircase: resource classes R1, R2 and R3 stack in a column, class 1 at the bottom; a thread holding R2 may wait upward for R3, but a holder of R3 may never wait downward for R2 — the closed chain cannot form." ${font}>
<text x="300" y="24" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the total-order staircase — every acquirer climbs upward</text>
<rect x="60" y="320" width="120" height="50" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="120" y="344" text-anchor="middle" fill="#166534" font-size="14" font-weight="700">R1</text>
<text x="120" y="362" text-anchor="middle" fill="#65a30d" font-size="12">class 1</text>
<rect x="60" y="200" width="120" height="50" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="120" y="224" text-anchor="middle" fill="#166534" font-size="14" font-weight="700">R2</text>
<text x="120" y="242" text-anchor="middle" fill="#65a30d" font-size="12">class 2</text>
<rect x="60" y="80" width="120" height="50" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="120" y="104" text-anchor="middle" fill="#166534" font-size="14" font-weight="700">R3</text>
<text x="120" y="122" text-anchor="middle" fill="#65a30d" font-size="12">class 3</text>
<line x1="40" y1="105" x2="40" y2="238" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4"/>
${head(40, 246, 0, 1, '#dc2626')}
<line x1="30" y1="180" x2="52" y2="162" stroke="#dc2626" stroke-width="2"/>
<text x="40" y="152" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">forbidden</text>
<text x="60" y="72" text-anchor="middle" fill="#dc2626" font-size="12">holder of R3</text>
<text x="40" y="268" text-anchor="middle" fill="#dc2626" font-size="12">wants R2</text>
<circle cx="250" cy="225" r="14" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="250" y="229" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">T2</text>
<text x="250" y="256" text-anchor="middle" fill="#166534" font-size="12">holds R2</text>
<line x1="238" y1="216" x2="188" y2="122" stroke="#ea580c" stroke-width="2"/>
${head(182, 112, -0.48, -0.878, '#ea580c')}
<text x="240" y="168" fill="#0f766e" font-size="12">waits for R3 — allowed</text>
<text x="486" y="160" text-anchor="middle" fill="#166534" font-size="12.5">no wait points down —</text>
<text x="486" y="180" text-anchor="middle" fill="#166534" font-size="12.5">no chain can loop back —</text>
<text x="486" y="200" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">the ring cannot close</text>
<text x="300" y="406" text-anchor="middle" fill="#166534" font-size="12.5">the total order: request class 1, then class 2, then class 3 — never downward</text>
</svg>`
}

// Solution figure — THE STARVATION PANEL (pins-os5.txt §A: the starvation honesty —
// starvation is indefinite waiting WITHOUT a cycle; deadlock is a frozen SET).
function os51StarvationPanelSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  return `<svg viewBox="0 0 640 380" role="img" aria-label="Starvation versus deadlock: on the left, a printer queue where the low-priority job J waits indefinitely while others keep being served — waiting without a cycle; on the right, the frozen witness ring where P1 and P2 each hold one resource and wait for the other's — a closed cycle in which no member can proceed." ${font}>
<text x="320" y="24" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">starvation is a queue; deadlock is a ring</text>
<rect x="20" y="44" width="292" height="262" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="166" y="70" text-anchor="middle" fill="#166534" font-size="13" font-weight="700">starvation — waiting without a cycle</text>
<rect x="126" y="88" width="80" height="38" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="166" y="111" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">printer</text>
<line x1="140" y1="128" x2="86" y2="146" stroke="#ea580c" stroke-width="2"/>
${head(80, 149, -0.906, 0.423, '#ea580c')}
<circle cx="64" cy="168" r="14" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="64" y="172" text-anchor="middle" fill="#166534" font-size="12">j</text>
<circle cx="106" cy="168" r="14" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="106" y="172" text-anchor="middle" fill="#166534" font-size="12">k</text>
<circle cx="148" cy="168" r="14" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="148" y="172" text-anchor="middle" fill="#166534" font-size="12">L</text>
<circle cx="190" cy="168" r="14" fill="#ffedd5" stroke="#dc2626" stroke-width="2"/>
<text x="190" y="172" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">J</text>
<line x1="78" y1="168" x2="92" y2="168" stroke="#fcd34d" stroke-width="2"/>
<line x1="120" y1="168" x2="134" y2="168" stroke="#fcd34d" stroke-width="2"/>
<line x1="162" y1="168" x2="176" y2="168" stroke="#fcd34d" stroke-width="2"/>
<text x="166" y="210" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">J waits indefinitely</text>
<text x="166" y="232" text-anchor="middle" fill="#65a30d" font-size="12">the printer never stops;</text>
<text x="166" y="250" text-anchor="middle" fill="#65a30d" font-size="12">only J never gets a turn</text>
<text x="166" y="278" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">waiting WITHOUT a cycle</text>
<rect x="328" y="44" width="292" height="262" rx="8" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="474" y="70" text-anchor="middle" fill="#166534" font-size="13" font-weight="700">deadlock — a frozen set</text>
<rect x="384" y="92" width="56" height="32" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="412" y="112" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">R1</text>
<rect x="508" y="92" width="56" height="32" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="536" y="112" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">R2</text>
<circle cx="412" cy="200" r="17" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="412" y="205" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">P1</text>
<circle cx="536" cy="200" r="17" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="536" y="205" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">P2</text>
<line x1="412" y1="126" x2="412" y2="178" stroke="#0d9488" stroke-width="2"/>
${head(412, 182, 0, -1, '#0d9488')}
<line x1="536" y1="126" x2="536" y2="178" stroke="#0d9488" stroke-width="2"/>
${head(536, 182, 0, -1, '#0d9488')}
<line x1="426" y1="190" x2="514" y2="134" stroke="#ea580c" stroke-width="2" stroke-dasharray="5,4"/>
${head(520, 129, 0.858, -0.513, '#ea580c')}
<line x1="522" y1="190" x2="434" y2="134" stroke="#ea580c" stroke-width="2" stroke-dasharray="5,4"/>
${head(428, 129, -0.858, -0.513, '#ea580c')}
<text x="474" y="163" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700" ${halo}>frozen</text>
<text x="474" y="244" text-anchor="middle" fill="#166534" font-size="12">every member waits forever —</text>
<text x="474" y="262" text-anchor="middle" fill="#166534" font-size="12">no member can ever proceed</text>
<text x="474" y="284" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">the wait is a closed ring</text>
<text x="320" y="344" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="700">a deadlocked set starves — a starving process need not be deadlocked</text>
</svg>`
}

export const blocks51c: Block[] = [
  { kind: 'heading', text: 'Starvation Is Not Deadlock' },
  {
    kind: 'para',
    text: "Starvation is indefinite waiting: a process needs a resource, or a turn, and never gets it — not because it is blocked inside a ring, but because the world keeps handing the goods to someone else. You have already met it: chapter 3's priority scheduling can starve a low-priority process indefinitely — the process is alive, runnable whenever scheduled, and simply never wins what it ultimately wants, while higher-priority work flows through the system without a hitch. The printer queue is the canonical scene: one low-priority job watches all day while higher-priority jobs keep arriving and being served. The printer never stops; only the one victim never gets its turn. That aliveness is the whole distinction. The starved process's world still moves.",
  },
  {
    kind: 'para',
    text: "Deadlock is a different shape of disaster: a frozen set. Every member of the set waits forever, and no member can ever proceed — the waits point at each other, each member waits for a release only another member could perform, and that member is equally stuck. The witness ring is the two-member case. Now the exact relationship, pinned: a deadlocked set starves, because its members do wait indefinitely; but a starving process need not be deadlocked, because its wait has no cycle. The implication runs one way only. Starvation is indefinite waiting WITHOUT a cycle; deadlock is a closed cycle in which the whole set is frozen forever.",
  },
  {
    kind: 'table',
    caption: 'The distinction pinned: starvation is a queue the world keeps serving; deadlock is a ring the world cannot reach.',
    head: ['Aspect', 'Starvation', 'Deadlock'],
    rows: [
      ['The wait', 'Indefinite — could end at any moment', 'Forever — cannot end at all'],
      ['The cycle', 'None — a queue, not a ring', 'A closed ring among the set'],
      ['The rest of the system', 'Moves on — others are served', 'Frozen — members hold each other\u2019s hostages'],
      ['The classic scene', 'A low-priority job behind an endless stream of higher-priority jobs', 'The two-lock ring of 4.2 and the witness of 5.1'],
      ['The first remedy that comes to mind', 'Fairness — aging, bounded queues (chapter 3)', 'Prevention, avoidance, or detection and recovery (5.2\u20135.4)'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 3. The starvation distinction, drawn',
    steps: [
      "Take scene A, the printer: one printer, a priority queue, and a low-priority job J that watches higher-priority jobs arrive and finish all day long.",
      "So J waits indefinitely — but trace its wait: J waits for the printer, and the printer is never itself waiting for J, or for anything J holds; no cycle closes anywhere.",
      "Now, take scene B, the witness {P1, P2}: P1 waits for R2, which only P2 can release, and P2 waits for R1, which only P1 can release.",
      "Check the two shapes: A's wait is a queue that the world keeps shortening at the front, while B's wait is a ring that nothing outside the set can touch.",
      "So A is starvation without deadlock, and B is deadlock — whose members, note carefully, also starve.",
      "Hence the pinned line: a deadlocked set starves, but a starving process need not be deadlocked.",
    ],
    answer: 'Scene A starves with no cycle; scene B is deadlocked as a frozen set — the implication runs from deadlock to starvation, never the reverse.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'starvation', def: 'Indefinite waiting — the process never gets what it needs, though the world moves on and others keep being served.' },
      { term: 'frozen set', def: 'The deadlock shape: every member waits forever, and no member can ever proceed, because the waits point at each other.' },
      { term: 'liveness failure', def: 'Any failure where processes keep existing but stop making progress — deadlock, starvation and livelock are the three classical members of the family.' },
      { term: 'livelock', def: 'The third family member: threads are not blocked but keep retrying failing actions in step, busy yet progress-free — a neighbour of both, not our subject here.' },
    ],
  },
  {
    kind: 'para',
    text: "The distinction is not pedantry; it decides what cures are even on the table. A starving system needs a fairness policy — aging, bounded waits, the scheduler's mercy — because the resource it waits for is being granted, just never to it. A deadlocked set is beyond fairness: no queue discipline helps, because its members are not waiting for a turn but for a release that will never come from an equally frozen holder. Keep the line sharp for the rest of the chapter: 5.4's recovery by victim selection carries a starvation clause of its own — a process chosen as victim too often can starve, which is why the recovery census counts a victim's rollbacks — and chapter 6 will hand these tables whole new resource classes, memory pages and file locks, where the same distinction must be drawn again. The disease and the hunger will keep needing to be told apart.",
  },
  { kind: 'heading', text: 'Where the Anatomy Leaves Us' },
  {
    kind: 'para',
    text: "Lesson 5.1 set out to name the disease, and it now has four names and a shape. The system model said what can be waited for, and which two axes decide what any cure can cost. The witness caught the smallest possible freeze and handed us its anatomy. The census showed that the freeze needs all four walls — mutual exclusion, hold and wait, no preemption, circular wait — and that removing any single wall is a cure. The starvation line fenced the diagnosis: a queue is not a ring, and pitying a queue will not thaw a ring. What the anatomy cannot yet do is draw the disease in a form a kernel could search for — and that is the next seat's whole job.",
  },
  {
    kind: 'para',
    text: "Lesson 5.2 builds the resource-allocation graph: processes drawn as circles, resource types drawn as rectangles with a dot per instance, request edges running from a process to a resource and assignment edges from a resource to its holder. In that picture the witness becomes a literal cycle, and cycle-hunting becomes the diagnostic test — with the single-instance verdict, where a cycle in the graph simply is a deadlock, and the honest multi-instance footnote, where a cycle is necessary but not sufficient and the verdict needs one more look. Once the disease can be drawn, it can be priced: 5.3's Banker tables decide which grants keep the ledger safe, and 5.4 confesses that when neither prevention nor avoidance was bought, detection and recovery are what remain.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE lens — repeat marks',
    text: "The four conditions and the necessity logic are repeat marks in GATE CSE and in UGC NET's operating-systems portions. The standard shape is 'which condition is violated if…': a resource is made shareable (mutual exclusion), requests are batched into one atomic ask (hold and wait), the kernel revokes a resource (no preemption), a global acquisition order is imposed (circular wait). Train the reflex in that direction — from the policy to the broken condition — and the perennial distractor 'starvation' stops working on you, because starvation is not one of the four conditions at all.",
  },
  {
    kind: 'formula',
    name: 'The deadlock census',
    latex: '\\text{deadlock} \\Rightarrow \\text{ME} \\wedge \\text{HW} \\wedge \\text{NP} \\wedge \\text{CW}',
    note: 'All four at once, or no deadlock: mutual exclusion, hold and wait, no preemption, circular wait. Jointly necessary — break any one and the freeze cannot form; sufficiency needs the cycle honesty that 5.2 draws.',
  },
  {
    kind: 'para',
    text: "The disease that chapter 4 kept meeting in single sentences — the two-lock cycle, the reversed buffer, the all-left philosophers table — has now had its anatomy taken apart on one page. Four walls, one ring, and a queue that must never be mistaken for it. Next, the disease gets its portrait.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "In the two-process witness, R1 is replaced by a shareable read-only dataset, so P1 and P2 can both hold R1 at the same time. Which of the four conditions has been broken, and why does the deadlock dissolve?",
        options: [
          "Hold and wait — the processes now wait while holding nothing.",
          "Mutual exclusion — a shareable resource can be held by many at once, so no request for it can be refused forever.",
          "No preemption — the kernel can now take the dataset away from either process.",
          "Circular wait — the waits no longer form a closed ring.",
          "Starvation — the waiting processes are merely hungry, not blocked.",
        ],
        answer: 1,
        explain: "Making R1 shareable removes the nonsharable-mode requirement, and that requirement IS mutual exclusion — the first condition. With both processes able to hold R1 simultaneously, P2's request for R1 is granted at once instead of being refused; P2 proceeds and releases R2; P1 follows. The freeze thaws, exactly as the pinned counterfactual walk says. Hold and wait (option 0) is untouched: each process still holds one resource while waiting for another — sharing is not surrendering. No preemption (option 2) is untouched: the dataset is still released only voluntarily — sharing is not revocation. Circular wait (option 3) breaks only as a downstream consequence: the policy's direct target is the nonsharable mode, not the ring's shape. Starvation (option 4) is not one of the four conditions at all — it is the neighbouring, cycle-free phenomenon of this lesson's final section.",
      },
      {
        q: 'Which of the following is NOT one of the four necessary conditions for deadlock?',
        options: [
          'Starvation — indefinite waiting without a cycle.',
          'Mutual exclusion — at least one resource held in a nonsharable mode.',
          'Hold and wait — holding one resource while waiting for another.',
          'No preemption — resources released only voluntarily by their holders.',
          'Circular wait — a closed ring of processes, each waiting for a resource the next one holds.',
        ],
        answer: 0,
        explain: "The census is exactly mutual exclusion, hold and wait, no preemption and circular wait — options 1, 2, 3 and 4 each state one member of the census correctly. Starvation (option 0) is real and neighbouring, but it is not a condition for deadlock: it is a different liveness failure, indefinite waiting WITHOUT a cycle, in which the world can still move and others are still served. The classic exam trap is to smuggle starvation into the list because it feels like deadlock; the four conditions are all about the anatomy of a frozen set, not about waiting per se.",
      },
      {
        q: 'A kernel requires every process to request all the resources it will ever need in one atomic, all-or-nothing request. Which condition does this policy directly break?',
        options: [
          'Mutual exclusion — the resources become shareable.',
          'No preemption — the kernel can now revoke any resource.',
          'Circular wait — the wait-for relation becomes a tree.',
          'Starvation — every request is eventually granted.',
          'Hold and wait — a process can no longer hold one resource while waiting for another.',
        ],
        answer: 4,
        explain: "The all-or-nothing request is the pinned counterfactual for hold and wait (option 4): a process either receives everything before it begins or waits holding nothing, so the holds-one-wants-another posture — the posture that lets every waiter also be a blocker — becomes impossible. Mutual exclusion (option 0) is untouched: the resources remain dedicated, one holder at a time. No preemption (option 1) is untouched: release is still voluntary. Circular wait (option 2) does fall, but only derivatively — a closed ring implies members that hold while waiting, so removing hold and wait removes any possible ring too — yet the policy's direct, named target is hold and wait. Starvation (option 3) is not one of the four conditions, and the policy promises no liveness: an unlucky process with a big atomic request can still wait a long time.",
      },
      {
        q: 'A system numbers its resource classes and requires every process to acquire classes only in increasing order. Which condition does this rule directly break, and why?',
        options: [
          'Hold and wait — processes no longer hold anything while waiting.',
          'No preemption — the kernel can now take classes away.',
          'Mutual exclusion — the classes become shareable.',
          'Circular wait — every wait points up the order, so a chain of waits can never loop back on itself.',
          'Starvation — the numbering guarantees fairness.',
        ],
        answer: 3,
        explain: "Under a total order with upward acquisition, a process waiting for class k may hold only classes below k, so every wait edge points up the order. Follow any chain of waits and the held classes strictly increase — you can never return to your starting point — so the closed ring required by circular wait cannot exist (option 3). Hold and wait (option 0) is intact: upward acquirers still hold lower classes while waiting — indeed circular wait implies hold and wait, so attacking the ring is the stronger move, not the same one. No preemption (option 1) is intact: releases stay voluntary. Mutual exclusion (option 2) is intact: the classes stay dedicated. Starvation (option 4) is not a condition, and a total order says nothing about fairness — a process can still wait indefinitely for a busy class.",
      },
      {
        q: 'Which statement about starvation and deadlock is TRUE?',
        options: [
          'Every starving process is deadlocked.',
          'Deadlock and starvation are two names for the same frozen set.',
          'A deadlocked set starves, but a starving process need not be deadlocked.',
          'Starvation requires a closed cycle of waiting processes.',
          'A sufficiently patient scheduler can always complete a deadlocked process.',
        ],
        answer: 2,
        explain: "The implication runs one way only (option 2): deadlock is a frozen set — every member waits forever — so its members certainly starve; but starvation is indefinite waiting WITHOUT a cycle, where the resource keeps being granted to others and only the one victim never gets its turn. Option 0 reverses the implication — the print-queue job starves but is not deadlocked. Option 1 erases a distinction the whole chapter depends on: the frozen set cannot be rescued by time, while the starving queue can be rescued by policy, say aging. Option 3 states the exact opposite of the definition — starvation is precisely the cycle-free wait. Option 4 confuses waiting on a resource with waiting on the CPU: a deadlocked process is blocked on a resource that will never be released by its equally blocked holder, and no amount of scheduler patience changes that.",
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
            q: 'A system has two processes P1 and P2 and two dedicated, single-instance, non-preemptible resources R1 and R2. P1 is granted R1 and P2 is granted R2; then P1 requests R2 and P2 requests R1. Audit the state against all four conditions and give the verdict.',
            solution: [
              "Take the two grants first: the kernel's table records R1 to P1 and R2 to P2, so each process holds exactly one dedicated resource.",
              "So, when P1 requests R2, the request is refused — R2 has one instance and one holder — and P1 queues on R2, still holding R1.",
              "Now, P2 requests R1 and queues on R1 still holding R2, for exactly the same reason.",
              "Check mutual exclusion: R1 and R2 are dedicated, one holder each — it holds.",
              "Check hold and wait: each process holds one resource while waiting for the other's — it holds.",
              "Check no preemption: both resources are released only voluntarily, and both holders are blocked before their release points — it holds.",
              "Check circular wait: P1 waits for a resource P2 holds and P2 waits for a resource P1 holds — the ring P1 → P2 → P1 closes, so it holds.",
              "Hence all four conditions hold simultaneously, and the set {P1, P2} is deadlocked — both wait forever.",
            ],
            answer: 'The set {P1, P2} is deadlocked: mutual exclusion, hold and wait, no preemption and circular wait all hold at once.',
          },
          {
            q: 'Two threads share two mutex locks, A and B. Thread 1 acquires A then B; thread 2 acquires B then A. The scheduler runs thread 1 until it holds A, then thread 2 until it holds B. Describe the resulting state, name the classic it echoes, and give the one-line cure.',
            solution: [
              "Take the interleaving: thread 1's first acquire (lock A) succeeds, and thread 2's first acquire (lock B) succeeds.",
              "So each thread now holds one lock and needs the other's for its second acquire.",
              "Now, thread 1 calls acquire(B) and blocks — B is held by thread 2 — and thread 2 calls acquire(A) and blocks — A is held by thread 1.",
              "Check the census: the locks are dedicated (mutual exclusion), each thread holds while waiting (hold and wait), a held mutex is never taken away (no preemption), and the waits form the ring thread 1 → thread 2 → thread 1 (circular wait).",
              "So the state is the two-resource circular wait of the witness wearing library clothes — each thread holds one lock and waits for the other's, forever.",
              "Hence the cure is one line: make both threads acquire the locks in the same total order — A before B — and the ring cannot close.",
            ],
            answer: 'Both threads block forever, each holding one lock — the same deadlock as the witness; the cure is a shared total order on the locks.',
            figures: [
              {
                caption: 'The lock ladder for this solution: thread 1 climbs A then B, thread 2 climbs B then A — each first rung granted, each second rung blocked, and the two blocked waits crossing in the middle.',
                svg: os51LockLadderSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'For each of the four counterfactual walks — (a) R1 made shareable, (b) requests for R1 and R2 made atomic and all-or-nothing, (c) the kernel allowed to revoke R2 from P2, (d) a total order R1 before R2 with upward acquisition — name the condition broken and walk the witness to completion.',
            solution: [
              "Take counterfactual (a): with R1 a shareable read-only dataset, P2's request for R1 is granted at once — mutual exclusion broken — so P2 finishes and releases R2, and P1 takes R2 and finishes too.",
              "So, in world (b), P1 must ask for R1 and R2 together: while P2 holds R2 the atomic ask fails and P1 waits holding nothing — hold and wait broken — until P2 finishes; then P1 takes both.",
              "Now, in world (c) the kernel revokes R2 from P2 — no preemption broken — P1's request is granted, P1 finishes and releases R1, and P2 retries for R2 afterwards.",
              "Now, in world (d) the total order forbids P2, a holder of R2, from ever requesting R1 — circular wait broken — so the crossing waits cannot both exist: P2 requests R1 first, waits holding nothing if P1 has it, and proceeds once P1 finishes.",
              "Check the pattern across the four worlds: each walk broke exactly one condition, and each walk ended with both processes completing.",
              "Hence the four conditions are jointly necessary — break any single one and the deadlock cannot form.",
            ],
            answer: 'Each counterfactual breaks its own condition and completes: mutual exclusion, hold and wait, no preemption, circular wait — all four must hold at once for the freeze.',
          },
          {
            q: 'A single printer is scheduled by priority, and a low-priority job J watches higher-priority jobs arrive and finish all day. Separately, the witness {P1, P2} of Illustration 1 sits frozen. Classify both scenes and state the exact relationship between the two phenomena.',
            solution: [
              "Take the printer scene: the printer never stops — it serves job after job — but J never reaches the head of the queue; J waits indefinitely while others proceed.",
              "So the printer scene has waiting without any cycle: nothing waits for a resource J holds; the wait is a queue, not a ring.",
              "Now, take the witness: P1 waits for a resource P2 holds, and P2 waits for a resource P1 holds — a closed ring in which no member can ever proceed.",
              "Check the definitions: indefinite waiting without a cycle is starvation; a frozen set in which every member waits forever is deadlock.",
              "So J starves without being deadlocked, while {P1, P2} is deadlocked — and its members certainly wait indefinitely too.",
              "Hence the relationship runs one way: a deadlocked set starves, but a starving process need not be deadlocked.",
            ],
            answer: 'J starves (no cycle, others proceed); {P1, P2} is deadlocked (a frozen ring) — deadlock implies starvation, and starvation does not imply deadlock.',
            figures: [
              {
                caption: 'The two panels of this solution: a moving queue in which one victim never gets a turn, against a frozen ring in which no member can ever proceed.',
                svg: os51StarvationPanelSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A kernel orders its resource classes R1, then R2, then R3, and requires every process to request strictly upward. A thread holds R2 and briefly needs R1. (a) What must the thread do? (b) Prove that no closed chain of waits can form under this rule. (c) Name the condition broken.',
            solution: [
              "Take the awkward moment: the thread holds R2 and needs R1 — a downward request, which the rule forbids outright.",
              "So the thread must release R2, acquire R1, do the brief work, release R1, and then re-acquire R2 in the proper order.",
              "Now, suppose a closed chain of waits somehow formed: each member waits for a resource the next member holds, all the way around the ring.",
              "Check what the rule forces on each edge: a member may wait for class k only if every class it holds is below k — so the resource it waits for sits above its own highest held class, and that resource is held by the next member.",
              "So each member's highest held class is strictly below the next member's — the maxima strictly increase around the chain.",
              "But the chain closes, so the same increase must hold on the final edge too, giving one maximum strictly below itself all the way around — a contradiction.",
              "Hence no chain of waits can close under the rule, and the broken condition is circular wait — the total-order staircase, the same cure as the lock-ordering rule for the pthread echo.",
            ],
            answer: 'The thread must release R2, take R1, and re-climb; upward-only waits force the held classes to strictly increase along any chain, so the chain cannot close — circular wait is broken.',
            figures: [
              {
                caption: 'The staircase for this solution: the classes stack in a column, T2 waits upward for R3 (allowed), while a holder of R3 wanting R2 is forbidden — no wait points down, so the ring cannot close.',
                svg: os51OrderStaircaseSvg(),
              },
            ],
          },
          {
            q: "Explain why circular wait implies hold and wait, why the four conditions are nevertheless listed separately, and what 'jointly necessary' does and does not promise.",
            solution: [
              "Take a circular-wait set: each member waits for a resource the next member holds, all the way around the ring.",
              "So every member is a waiter — and every member is also a holder, because the resource it holds is exactly what the previous member waits for.",
              "Hence each member holds at least one resource while waiting for another: that is hold and wait, so circular wait implies hold and wait.",
              "Now, the census still lists four because prevention prices them separately: breaking hold and wait with atomic batch requests and breaking circular wait with a total order are different purchases with different costs, even though the second subsumes the first, and mutual exclusion and no preemption are priced by the resource axes rather than by protocol.",
              "Check what necessity promises: if a deadlock exists, all four conditions hold — and if any one fails, no deadlock. That is the jointly necessary claim, and it is all it says.",
              "Hence 'jointly necessary' does not promise the converse: sufficiency needs the cycle honesty too, and 5.2 will show a cycle with multiple instances per type that is not yet a verdict.",
            ],
            answer: 'Circular wait makes every ring member both holder and waiter, so it implies hold and wait; the four stay separate because prevention prices them separately; necessity means deadlock implies all four — never that four imply deadlock.',
          },
        ],
      },
    ],
  },
]

// ==================== seat 52 — part-os52-a.ts ====================

function os52RagGrammarSvg(): string {
  return `<svg viewBox="0 0 780 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The grammar of the resource-allocation graph: processes are circles, resources are rectangles with one dot per instance, request edges run from process to resource, assignment edges run from resource to process; below, the pinned two-cycle graph assigns R1 to P1 and R2 to P2 while P1 requests R2 and P2 requests R1, closing a ring." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52g-req" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#ea580c"/></marker>
<marker id="os52g-asg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#d97706"/></marker>
</defs>
<text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the grammar of the picture</text>
<circle cx="105" cy="60" r="17" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="105" y="64.5" text-anchor="middle" font-size="12" fill="#166534">P</text>
<text x="105" y="92" text-anchor="middle" font-size="12" fill="#0d9488">process = circle</text>
<rect x="267" y="44" width="66" height="34" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="284" cy="61" r="4" fill="#d97706"/>
<circle cx="302" cy="61" r="4" fill="#d97706"/>
<text x="322" y="65.5" text-anchor="middle" font-size="12" fill="#166534">R</text>
<text x="300" y="92" text-anchor="middle" font-size="12" fill="#0d9488">resource = rectangle</text>
<text x="300" y="106" text-anchor="middle" font-size="12" fill="#0d9488">one dot per instance</text>
<circle cx="450" cy="60" r="13" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="450" y="64" text-anchor="middle" font-size="12" fill="#166534">P</text>
<rect x="508" y="48" width="40" height="26" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<circle cx="527" cy="61" r="3.5" fill="#d97706"/>
<line x1="465" y1="60" x2="504" y2="60" stroke="#ea580c" stroke-width="2" marker-end="url(#os52g-req)"/>
<text x="487" y="92" text-anchor="middle" font-size="12" fill="#0d9488">request edge</text>
<text x="487" y="106" text-anchor="middle" font-size="12" fill="#0d9488">process → resource</text>
<rect x="640" y="48" width="40" height="26" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<circle cx="660" cy="61" r="3.5" fill="#d97706"/>
<circle cx="725" cy="60" r="13" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="725" y="64" text-anchor="middle" font-size="12" fill="#166534">P</text>
<line x1="684" y1="60" x2="706" y2="60" stroke="#d97706" stroke-width="2" marker-end="url(#os52g-asg)"/>
<text x="690" y="92" text-anchor="middle" font-size="12" fill="#0d9488">assignment edge</text>
<text x="690" y="106" text-anchor="middle" font-size="12" fill="#0d9488">resource → process</text>
<line x1="30" y1="118" x2="750" y2="118" stroke="#fcd34d" stroke-width="1"/>
<rect x="356" y="164" width="68" height="42" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="376" cy="185" r="4.5" fill="#d97706"/>
<text x="401" y="190" text-anchor="middle" font-size="13" fill="#166534">R1</text>
<circle cx="165" cy="300" r="30" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="165" y="305" text-anchor="middle" font-size="14" fill="#166534">P1</text>
<rect x="356" y="399" width="68" height="42" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="376" cy="420" r="4.5" fill="#d97706"/>
<text x="401" y="425" text-anchor="middle" font-size="13" fill="#166534">R2</text>
<circle cx="615" cy="300" r="30" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="615" y="305" text-anchor="middle" font-size="14" fill="#166534">P2</text>
<line x1="352" y1="204" x2="195" y2="288" stroke="#d97706" stroke-width="2" marker-end="url(#os52g-asg)"/>
<line x1="192" y1="314" x2="350" y2="404" stroke="#ea580c" stroke-width="2" marker-end="url(#os52g-req)"/>
<line x1="428" y1="404" x2="584" y2="318" stroke="#d97706" stroke-width="2" marker-end="url(#os52g-asg)"/>
<line x1="584" y1="288" x2="432" y2="206" stroke="#ea580c" stroke-width="2" marker-end="url(#os52g-req)"/>
<text x="258" y="230" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">assign</text>
<text x="258" y="372" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">request</text>
<text x="522" y="370" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">assign</text>
<text x="522" y="230" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">request</text>
<text x="390" y="284" text-anchor="middle" font-size="12.5" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">read the ring clockwise:</text>
<text x="390" y="304" text-anchor="middle" font-size="13" font-weight="600" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">R1 → P1 → R2 → P2 → R1</text>
<text x="390" y="326" text-anchor="middle" font-size="12.5" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">each wants what the other holds</text>
<text x="390" y="350" text-anchor="middle" font-size="12.5" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">one dot each — the ring is a deadlock</text>
</svg>`
}

function os52TwoCyclePairSvg(): string {
  return `<svg viewBox="0 0 780 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two resource-allocation graphs compared: on the left each resource has one instance and the two-process ring is a deadlock; on the right one resource R has two instances, both held, each process requesting another — the same two-cycle shape in the wait-for read, yet a released instance can break it, so the cycle alone is not a verdict." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52p-req" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#ea580c"/></marker>
<marker id="os52p-asg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#d97706"/></marker>
</defs>
<text x="200" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">I · one instance each</text>
<text x="575" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">II · two instances of R</text>
<line x1="312" y1="18" x2="334" y2="18" stroke="#ea580c" stroke-width="2" marker-end="url(#os52p-req)"/>
<text x="342" y="22" font-size="12" fill="#0f766e">request</text>
<line x1="312" y1="36" x2="334" y2="36" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<text x="342" y="40" font-size="12" fill="#0f766e">assign</text>
<line x1="390" y1="14" x2="390" y2="416" stroke="#fcd34d" stroke-width="1"/>
<rect x="170" y="48" width="60" height="36" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="184" cy="66" r="4" fill="#d97706"/>
<text x="209" y="71" text-anchor="middle" font-size="12.5" fill="#166534">R1</text>
<circle cx="92" cy="196" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="92" y="200" text-anchor="middle" font-size="13" fill="#166534">P1</text>
<rect x="170" y="308" width="60" height="36" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="184" cy="326" r="4" fill="#d97706"/>
<text x="209" y="331" text-anchor="middle" font-size="12.5" fill="#166534">R2</text>
<circle cx="308" cy="196" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="308" y="200" text-anchor="middle" font-size="13" fill="#166534">P2</text>
<line x1="166" y1="84" x2="109" y2="175" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<line x1="110" y1="218" x2="166" y2="312" stroke="#ea580c" stroke-width="2" marker-end="url(#os52p-req)"/>
<line x1="234" y1="312" x2="290" y2="217" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<line x1="290" y1="178" x2="234" y2="84" stroke="#ea580c" stroke-width="2" marker-end="url(#os52p-req)"/>
<text x="200" y="176" text-anchor="middle" font-size="12" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">wait-for: P1 → P2 → P1</text>
<text x="200" y="198" text-anchor="middle" font-size="13" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">DEADLOCK</text>
<text x="200" y="220" text-anchor="middle" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">no release can ever occur</text>
<text x="200" y="408" text-anchor="middle" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">one instance each — the cycle IS the verdict</text>
<rect x="537" y="68" width="76" height="40" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="553" cy="88" r="4" fill="#d97706"/>
<circle cx="571" cy="88" r="4" fill="#d97706"/>
<text x="597" y="93" text-anchor="middle" font-size="12.5" fill="#166534">R</text>
<circle cx="475" cy="250" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="475" y="254" text-anchor="middle" font-size="13" fill="#166534">P1</text>
<circle cx="675" cy="250" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="675" y="254" text-anchor="middle" font-size="13" fill="#166534">P2</text>
<line x1="546" y1="112" x2="490" y2="226" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<line x1="499" y1="228" x2="556" y2="112" stroke="#ea580c" stroke-width="2" marker-end="url(#os52p-req)"/>
<line x1="604" y1="112" x2="660" y2="226" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<line x1="651" y1="228" x2="594" y2="112" stroke="#ea580c" stroke-width="2" marker-end="url(#os52p-req)"/>
<text x="575" y="300" text-anchor="middle" font-size="12" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">wait-for: P1 → P2 → P1</text>
<text x="575" y="320" text-anchor="middle" font-size="12" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">the same 2-cycle shape</text>
<text x="575" y="348" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">not necessarily a deadlock</text>
<text x="575" y="408" text-anchor="middle" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">two instances — a release can break the ring</text>
</svg>`
}

export const blocks52a: Block[] = [
  {
    kind: 'heading',
    text: 'From Words to a Picture',
  },
  {
    kind: 'para',
    text: 'Lesson 5.1 ended with a checklist: **mutual exclusion**, **hold and wait**, **no preemption**, and **circular wait** — four conditions, each named, each with a counterfactual that dissolves a would-be deadlock by breaking exactly one of them. A checklist is honest, but it is also unwieldy: no operating system can interview every process about its future intentions, and no examiner can verify four conditions for every subset of a running system by hand. What the system can do — what it must already do, simply to schedule anything — is keep two tables: who holds what, and who wants what. This lesson turns those tables into a picture.',
  },
  {
    kind: 'para',
    text: 'The picture is a directed graph — a set of nodes joined by arrows, each arrow pointing one way along its edge — and its name here is the **resource-allocation graph**. Two claims organise everything we do with it. First, the graph is drawn from data the kernel already maintains, so drawing it costs bookkeeping, not new instruments. Second, and far more important: the graph’s shapes decide what the picture can prove. With one particular shape — a closed ring — and one particular dot-count inside the rectangles, the picture carries a proof of deadlock. Change the dot-count, and the very same ring carries only a suspicion. The difference between a proof and a suspicion will be, quite literally, a dot.',
  },
  {
    kind: 'para',
    text: 'Here is the seat’s route. We begin with the grammar — circles, rectangles, dots, and the two arrow kinds — until any graph can be read aloud as sentences about holdings and wants. Then come the two cycle verdicts, which are the engine of the lesson and a favourite of the examinations: when a ring proves, and when it only warns. We shorten the picture with the wait-for projection, and we finish with the depth-first walk that hunts rings mechanically. Throughout, keep 5.1’s fourth condition in view: the circular wait is the condition this seat draws — a ring in the graph is that condition made visible.',
  },
  {
    kind: 'para',
    text: 'One framing sentence before we draw. This is the diagnostician’s seat. A diagnosis is not a cure: the graph tells us whether the disease is present, not what the treatment costs. The cures are priced in the two seats that follow — lesson 5.3 on prevention and avoidance, where the Banker’s ledger decides whether a grant keeps the system safe, and lesson 5.4 on detection and recovery, where the system confesses that deadlock may happen and pays to undo it. Graph first, verdict second, price tag last: that is the chapter’s order of operations.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A proof wearing a picture',
    text: 'The operating system already keeps both tables this graph needs — the allocation table and the request table. The resource-allocation graph adds no data; it re-arranges what exists so that the eye, and the algorithm, can hunt for rings. Turning bookkeeping into a picture is the entire trick: from that point on, the shapes carry the proof.',
  },
  {
    kind: 'heading',
    text: 'The Grammar of the Graph',
  },
  {
    kind: 'para',
    text: 'The census is short, and every rule in it is a convention worth memorising exactly. Processes are drawn as circles, labelled with their names — P1, P2, and so on. Resources are drawn as rectangles, labelled with the resource type’s name — R1, R2, and so on. Inside each rectangle sits one dot for every **instance** of that type, where an instance is one usable copy: a resource type with two instances — two identical drives, say — is one rectangle carrying two dots, and a type with a single copy is the same rectangle carrying one. The dot is the unit that can be held, granted, requested, or left free — never the rectangle itself.',
  },
  {
    kind: 'para',
    text: 'The arrows come in exactly two kinds, and their direction is their meaning. A **request edge** runs from a process circle to a resource rectangle: it says that this process wants one instance of that resource and is waiting for it — a want, drawn pointing at the thing wanted. An **assignment edge** runs from a resource rectangle to a process circle: it says that one instance of that resource is currently held by that process — a hold, drawn pointing from the thing held at its holder. Memorise the pair as two questions: request edges answer “who wants what?”, assignment edges answer “who holds what?”.',
  },
  {
    kind: 'para',
    text: 'Reading a graph aloud is the first skill, and it is mechanical. Every assignment edge becomes a sentence of the form “P1 holds an instance of R1”, and every request edge becomes one of the form “P2 wants an instance of R1”. Read all the edges and you have spoken the entire snapshot — the holdings, the wants, and nothing else. This matters because the graph carries no other information: not how long anyone has waited, not what anyone will request next, and not which process the CPU is running right now. It is a still photograph of holdings and wants, taken at one instant.',
  },
  {
    kind: 'para',
    text: 'The snapshot honesty deserves its own paragraph, because the whole lesson rests on it. Grants and releases rewrite the graph from moment to moment: a grant turns a request edge around into an assignment edge, and a release erases an assignment edge outright. So a cycle in the graph is a claim about this instant, while deadlock is a claim about the whole future — that no member of some set of processes will ever proceed. The verdicts below are precisely the cases in which the instant’s shape settles the future’s question: we will learn exactly when a ring can never be rewritten, and when it merely has not been rewritten yet.',
  },
  {
    kind: 'para',
    text: 'If the objects look familiar, they should. Chapter 4’s classic one-sentence witnesses were tiny resource-allocation graphs in disguise. The two-lock cycle of section 4.2 — two threads each taking two mutex locks in opposite orders — is a two-circle, two-rectangle ring exactly like the one we draw below, because a mutex is a single-instance resource and a blocked lock call is a request edge. The reversed buffer and the all-left table of section 4.4 are the same disease in library clothes. Chapter 4 named the disease in a sentence per classic; this chapter owns it, and this lesson is where it becomes visible as a shape.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'resource-allocation graph', def: 'A directed graph drawing one system snapshot: processes as circles, resource types as rectangles with one dot per instance, and request and assignment edges between them.' },
      { term: 'process node', def: 'A circle labelled with the process’s name — the active party that can hold instances and want instances.' },
      { term: 'resource node', def: 'A rectangle labelled with the resource type’s name; the dots inside it say how many instances of the type exist.' },
      { term: 'instance dot', def: 'A dot inside a resource rectangle, one per instance — the unit that can be held, granted, requested, or free.' },
      { term: 'request edge', def: 'A directed edge from a process circle to a resource rectangle: the process wants one instance of that type and is waiting for it.' },
      { term: 'assignment edge', def: 'A directed edge from a resource rectangle to a process circle: one instance of that type is currently held by that process.' },
    ],
  },
  {
    kind: 'figure',
    caption: 'The grammar of the resource-allocation graph. Top: the four shapes — a process is a circle, a resource is a rectangle with one dot per instance, a request edge runs process → resource, and an assignment edge runs resource → process. Bottom: the pinned two-cycle drawn in full — assignments R1 → P1 and R2 → P2, requests P1 → R2 and P2 → R1 — with the ring read clockwise through all four nodes.',
    svg: os52RagGrammarSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the pinned graph aloud',
    steps: [
      'Take the four edges exactly as the pins fix them: assignments R1 → P1 and R2 → P2, and requests P1 → R2 and P2 → R1.',
      'So, read the holdings first: “P1 holds the only instance of R1” and “P2 holds the only instance of R2” — two assignment edges, two dots spoken for.',
      'Now, read the wants: “P1 wants an instance of R2” and “P2 wants an instance of R1” — two request edges, both pointing at rectangles whose supply is already exhausted.',
      'Check the shapes: the four arrows close a directed ring, R1 → P1 → R2 → P2 → R1 — a cycle in the resource-allocation graph.',
      'Hence the one-sentence diagnosis the picture speaks: each process holds exactly what the other needs — 5.1’s circular-wait condition drawn as a ring, with mutual exclusion, hold and wait, and no preemption quietly holding the ring together.',
    ],
    answer: 'P1 holds R1 and wants R2; P2 holds R2 and wants R1 — a closed ring, the drawn form of the circular wait.',
  },
  {
    kind: 'table',
    caption: 'The pinned pair, edge by edge.',
    head: ['Edge', 'Kind', 'Runs', 'Reads aloud as'],
    rows: [
      ['R1 → P1', 'assignment', 'resource → process', 'P1 holds the only instance of R1'],
      ['R2 → P2', 'assignment', 'resource → process', 'P2 holds the only instance of R2'],
      ['P1 → R2', 'request', 'process → resource', 'P1 waits for an instance of R2'],
      ['P2 → R1', 'request', 'process → resource', 'P2 waits for an instance of R1'],
    ],
  },
  {
    kind: 'heading',
    text: 'The Cycle Verdicts',
  },
  {
    kind: 'para',
    text: 'A **cycle** is a directed walk that leaves a node and returns to it: follow the arrows head to tail, and if you can come home without lifting the pencil, you have a cycle. The examination question — and the engineering question — is what a cycle is worth, and the answer comes in two verdicts whose border is the number of dots inside the rectangles on the ring. First, the easy direction, which holds in every world: if the graph has no cycle at all, there is no deadlock. Deadlock requires the circular-wait condition of 5.1, and circular waiting among holders and requesters is exactly what a ring draws — no ring, no circular wait, no deadlock. A cycle is therefore always necessary for deadlock; the only question is when it is also sufficient.',
  },
  {
    kind: 'para',
    text: 'Now the strong verdict. Take the pinned pair from Illustration 1 and walk its ring edge by edge. R1’s rectangle carries one dot, and that dot is assigned to P1; P2 requests R1, so P2 can proceed only after P1 releases. But P1 requests R2, whose single dot is assigned to P2 — so P1 proceeds only after P2 releases. Each waits for the other, and each is itself blocked: the supply of releases inside this ring is zero, and it stays zero forever. That is deadlock, and nothing but the shape and the dot-count were needed to prove it.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The single-instance cycle law',
    text: 'If every resource involved in a cycle of the resource-allocation graph has exactly one instance, then the processes on that cycle are deadlocked. Conversely, in this single-instance world every deadlock shows a cycle in the graph. With one dot per rectangle on the ring, the cycle is the verdict — necessity and sufficiency in one shape.',
  },
  {
    kind: 'derivation',
    title: 'Why the single-instance ring cannot thaw',
    statement: 'The pinned pair, walked edge by edge, shows why one dot per rectangle turns a ring into a verdict.',
    steps: [
      { label: 'Assign R1', formula: 'R1 \\to P1', explanation: 'R1’s rectangle holds one dot — its only instance — and the assignment edge hands that instance to P1.' },
      { label: 'Assign R2', formula: 'R2 \\to P2', explanation: 'Likewise R2’s only instance sits with P2, so the full supply of both resources is already inside the ring.' },
      { label: 'Request P2 → R1', formula: 'P2 \\to R1', explanation: 'P2 asks for an instance of R1; the only one is held by P1, so P2 can proceed only after P1 releases.' },
      { label: 'Request P1 → R2', formula: 'P1 \\to R2', explanation: 'P1 asks for an instance of R2; the only one is held by P2, so P1 waits on P2 in exactly the same way.' },
      { label: 'Close the ring', formula: 'P1 \\to P2 \\to P1', explanation: 'Each process waits for the other: the wait-for read of the ring is the two-cycle P1 → P2 → P1, formalised in the next section.' },
      { label: 'No release is possible', explanation: 'A release requires a process that can run to completion, but both holders are blocked inside the ring — the supply of releases is zero, forever.' },
    ],
    result: 'With one instance per resource on a ring, every member is blocked and no member can ever unblock another — $\\text{the cycle is the verdict: deadlock.}$',
  },
  {
    kind: 'para',
    text: 'Notice what the ring quietly collects. The single-instance law proved deadlock from shape plus dots, but 5.1’s four conditions are all present in the drawn ring, holding it together: the instances are non-shareable (mutual exclusion), each process holds one resource while waiting for another (hold and wait), the system will not snatch an assigned instance away (no preemption), and the two waits close a loop (circular wait). The graph does not replace the four conditions — it displays the fourth and lets the other three be read off the edges. That is why the circular wait is the condition this seat owns: it is the one that has a shape.',
  },
  {
    kind: 'para',
    text: 'Now break the verdict gently — with more dots. Keep the two processes, but replace the two single-instance resources with a single resource R whose rectangle carries two dots. P1 holds one instance, P2 holds the other — both dots are spoken for — and each process requests another instance of R. The drawn graph: rectangle R with two dots, assignment edges R → P1 and R → P2, and request edges P1 → R and P2 → R. Hunt for cycles and you find them immediately: P1 → R → P1, and P2 → R → P2. The graph is just as cyclic as the deadlocked pair — and the wait-for read of it is the same two-cycle, P1 → P2 → P1.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the two-instance counterexample',
    steps: [
      'Take the pins’ counterexample: one resource R whose rectangle carries two dots, and two processes, P1 and P2, that each hold one instance and each request another.',
      'So, draw the edges: assignments R → P1 and R → P2 — both dots are spoken for — and requests P1 → R and P2 → R, each pointing at a rectangle with no free dot left.',
      'Now, hunt for cycles: P1 → R → P1 and P2 → R → P2 — the graph is cyclic, and the wait-for read is the same two-cycle P1 → P2 → P1 as the deadlocked pair of Illustration 1.',
      'Check the dot-count, though: R has two instances, not one, so the single-instance law does not apply — the shape alone cannot decide.',
      'Now, test the thaw: if P1 releases its instance — say its program can finish with the one it holds — a free dot appears, P2’s pending request is granted from it, P2 finishes and releases, and the ring dissolves completely.',
      'Hence the verdict’s honesty: a cycle is necessary but not sufficient when instances are multiple — whether the ring is frozen or thawable is a fact about programs, not about shapes.',
    ],
    answer: 'Same two-cycle shape, different verdict — with two instances the ring can thaw, so the graph alone cannot convict.',
  },
  {
    kind: 'para',
    text: 'And yet this ring is not a verdict, and the pins are exact about why: it is not necessarily deadlock — a released instance breaks it. Suppose P1’s program can finish its work with the one instance it holds: then P1 releases, a free dot appears, P2’s pending request is granted from it, P2 finishes and releases, and the ring that looked frozen thaws completely. Suppose instead that both programs must hold two instances before they can proceed at all: then the ring is frozen and the two processes are deadlocked. The graph looks identical in both cases — same circles, same rectangle, same four arrows, same two dots. Whether a ring is frozen or thawable is a fact about programs, not about shapes, and that is the precise sense in which a cycle with multiple instances is necessary but not sufficient.',
  },
  {
    kind: 'para',
    text: 'So the tell is the dot-count, and the discipline is to read it before convicting. One dot per rectangle on the ring: the cycle is the verdict. Two or more dots somewhere on the ring: the cycle is a lead, not a conviction — the deciding arithmetic lives in the allocation and request tables, and lesson 5.4’s detection walk is the procedure that reads them. In the meantime the graph has told you everything a picture can: where to look, and how much suspicion is justified.',
  },
  {
    kind: 'figure',
    caption: 'The two-cycle pair, side by side. Left: one dot per rectangle — assignments R1 → P1 and R2 → P2 with cross requests P2 → R1 and P1 → R2 close a ring, and the single-instance law convicts: deadlock. Right: one rectangle R with two dots, both held, both processes requesting another — the same two-cycle shape in the wait-for read, yet a released instance can break the ring, so the cycle alone is not a verdict.',
    svg: os52TwoCyclePairSvg(),
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Necessary is not sufficient — read the dots',
    text: 'The classic blunder is to find a cycle and shout deadlock. A cycle is always worth attention — it is necessary for deadlock — but it is only decisive when every resource on it carries one dot. The moment a rectangle on the ring carries two or more, the same shape may be frozen or thawable, and the picture cannot tell which. Count the dots before you convict.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE line on cycle verdicts',
    text: 'For the GATE CSE S8 and UGC NET U5 lines, the two verdicts of this seat are repeat marks. Expect them as a pair of one-liners: “cycle present, one instance per resource — deadlock”, and “cycle present, multiple instances — cannot conclude”. The second is the favourite trap: the correct option says the cycle is necessary but not sufficient, never that deadlock is impossible, and never that deadlock is certain.',
  },
  {
    kind: 'table',
    caption: 'The verdict matrix for a snapshot.',
    head: ['The snapshot shows', 'The verdict'],
    rows: [
      ['a cycle, and every resource on it has one instance', 'deadlock — the cycle is the verdict'],
      ['a cycle, but some resource on it has several instances', 'necessary, not sufficient — the ring may thaw; the arithmetic of 5.4 decides'],
      ['no cycle at all', 'no deadlock — a cycle is necessary for deadlock in the first place'],
    ],
  },
  {
    kind: 'formula',
    name: 'The single-instance cycle verdict',
    latex: '\\text{cycle in the RAG} \\;\\wedge\\; \\text{one instance per resource on it} \\;\\Longleftrightarrow\\; \\text{deadlock}',
    note: 'Read both directions: with single instances, a cycle proves deadlock, and a deadlock always shows a cycle — the ring is the disease’s signature.',
  },
  {
    kind: 'para',
    text: 'One more reading before we shorten the picture. A verdict convicts only the processes on the ring — everyone else stands outside it. A process with no request edge is not waiting at all, and a process whose waits lead into no ring is blocked but not deadlocked: it is merely hungry, in exactly the sense 5.1 fixed — indefinite waiting without a cycle. The rings name the frozen set; the non-rings merely name the unlucky. The next two sections make this reading mechanical: first a smaller picture that keeps only the waits, then a walk that hunts its rings.',
  },
]

// ==================== seat 52 — part-os52-b.ts ====================

function os52WaitForProjectionSvg(): string {
  return `<svg viewBox="0 0 780 336" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three steps of the projection: first the resource-allocation graph with single-instance resources R1 and R2; second, the resource nodes are deleted and each request edge is re-pointed at the holder of the resource it names; third, the wait-for graph shows only P1 and P2 with the two-cycle P1 to P2 and P2 to P1." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52w-req" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#ea580c"/></marker>
<marker id="os52w-asg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#d97706"/></marker>
</defs>
<text x="110" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f766e">1 · the RAG</text>
<text x="330" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f766e">2 · delete, then re-route</text>
<text x="570" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f766e">3 · the wait-for graph</text>
<line x1="688" y1="18" x2="708" y2="18" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<text x="714" y="22" font-size="12" fill="#0f766e">request</text>
<line x1="688" y1="33" x2="708" y2="33" stroke="#d97706" stroke-width="2" marker-end="url(#os52w-asg)"/>
<text x="714" y="37" font-size="12" fill="#0f766e">assign</text>
<line x1="225" y1="40" x2="225" y2="310" stroke="#fcd34d" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="470" y1="40" x2="470" y2="310" stroke="#fcd34d" stroke-width="1" stroke-dasharray="4 4"/>
<rect x="82" y="56" width="56" height="34" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="94" cy="73" r="3.5" fill="#d97706"/>
<text x="117" y="78" text-anchor="middle" font-size="12" fill="#166534">R1</text>
<circle cx="53" cy="175" r="22" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="53" y="179.5" text-anchor="middle" font-size="12.5" fill="#166534">P1</text>
<rect x="82" y="246" width="56" height="34" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="94" cy="263" r="3.5" fill="#d97706"/>
<text x="117" y="268" text-anchor="middle" font-size="12" fill="#166534">R2</text>
<circle cx="167" cy="175" r="22" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="167" y="179.5" text-anchor="middle" font-size="12.5" fill="#166534">P2</text>
<line x1="86" y1="92" x2="65" y2="154" stroke="#d97706" stroke-width="2" marker-end="url(#os52w-asg)"/>
<line x1="66" y1="197" x2="84" y2="242" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<line x1="134" y1="242" x2="152" y2="198" stroke="#d97706" stroke-width="2" marker-end="url(#os52w-asg)"/>
<line x1="154" y1="154" x2="136" y2="92" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<text x="110" y="306" text-anchor="middle" font-size="12" fill="#0d9488">one instance each</text>
<rect x="302" y="56" width="56" height="34" rx="3" fill="none" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="314" cy="73" r="3.5" fill="#5eead4"/>
<text x="337" y="78" text-anchor="middle" font-size="12" fill="#5eead4">R1</text>
<rect x="302" y="246" width="56" height="34" rx="3" fill="none" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="314" cy="263" r="3.5" fill="#5eead4"/>
<text x="337" y="268" text-anchor="middle" font-size="12" fill="#5eead4">R2</text>
<circle cx="280" cy="175" r="22" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="280" y="179.5" text-anchor="middle" font-size="12.5" fill="#166534">P1</text>
<circle cx="380" cy="175" r="22" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="380" y="179.5" text-anchor="middle" font-size="12.5" fill="#166534">P2</text>
<path d="M 296,191 C 302,272 358,272 364,191" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<path d="M 364,159 C 358,60 302,60 296,159" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<text x="330" y="300" text-anchor="middle" font-size="12" fill="#0d9488">resource nodes dropped</text>
<text x="330" y="316" text-anchor="middle" font-size="12" fill="#0d9488">requests re-pointed at holders</text>
<circle cx="545" cy="165" r="24" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="545" y="169.5" text-anchor="middle" font-size="12.5" fill="#166534">P1</text>
<circle cx="640" cy="165" r="24" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="640" y="169.5" text-anchor="middle" font-size="12.5" fill="#166534">P2</text>
<path d="M 561,146 C 575,104 610,104 624,146" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<path d="M 624,184 C 610,226 575,226 561,184" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<text x="593" y="96" text-anchor="middle" font-size="12" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">P1 waits for P2</text>
<text x="593" y="242" text-anchor="middle" font-size="12" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">P2 waits for P1</text>
<text x="592.5" y="169.5" text-anchor="middle" font-size="12" font-weight="600" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">2-cycle</text>
<text x="570" y="306" text-anchor="middle" font-size="12" fill="#0d9488">cycle check runs here</text>
</svg>`
}

function os52DfsWalkSvg(): string {
  return `<svg viewBox="0 0 780 374" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Depth-first cycle detection on a wait-for graph: a ring P1 to P2 to P3 back to P1, with P4 off to the side waiting for nobody; the walk marks P1, P2, P3 in visit order and the closing edge returns to the marked P1, finding the cycle, while P4 stands outside every ring — hungry, not deadlocked." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52d-w" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#ea580c"/></marker>
<marker id="os52d-c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/></marker>
</defs>
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the depth-first walk on the wait-for ring</text>
<circle cx="250" cy="100" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="250" y="105" text-anchor="middle" font-size="13" fill="#166534">P1</text>
<circle cx="450" cy="100" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="450" y="105" text-anchor="middle" font-size="13" fill="#166534">P2</text>
<circle cx="350" cy="244" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="350" y="249" text-anchor="middle" font-size="13" fill="#166534">P3</text>
<line x1="278" y1="100" x2="420" y2="100" stroke="#ea580c" stroke-width="2" marker-end="url(#os52d-w)"/>
<line x1="434" y1="122" x2="367" y2="221" stroke="#ea580c" stroke-width="2" marker-end="url(#os52d-w)"/>
<line x1="336" y1="222" x2="268" y2="123" stroke="#dc2626" stroke-width="2" marker-end="url(#os52d-c)"/>
<circle cx="212" cy="66" r="10" fill="#d97706"/>
<text x="212" y="70" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">1</text>
<circle cx="488" cy="66" r="10" fill="#d97706"/>
<text x="488" y="70" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">2</text>
<circle cx="394" cy="262" r="10" fill="#d97706"/>
<text x="394" y="266" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">3</text>
<text x="350" y="170" text-anchor="middle" font-size="12.5" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">P1 → P2 → P3 → P1</text>
<text x="350" y="192" text-anchor="middle" font-size="12" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">the ring closes — cycle</text>
<circle cx="640" cy="244" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="640" y="249" text-anchor="middle" font-size="13" fill="#166534">P4</text>
<text x="640" y="294" text-anchor="middle" font-size="12" fill="#0d9488">waits for nobody</text>
<line x1="60" y1="322" x2="720" y2="322" stroke="#fcd34d" stroke-width="1"/>
<text x="390" y="344" text-anchor="middle" font-size="12" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">walk from P1: mark P1, then P2, then P3 — the closing edge finds P1 marked: cycle</text>
<text x="390" y="362" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">P4 never joins the ring — it waits for nobody: hungry, not deadlocked</text>
</svg>`
}

export const blocks52b: Block[] = [
  {
    kind: 'heading',
    text: 'The Wait-For Projection',
  },
  {
    kind: 'para',
    text: 'The resource-allocation graph carries a lot of furniture for a single question. When all we want is rings, the rectangles are scaffolding: a request edge Pi → Rk and the matching assignment edge Rk → Pj say, together, one simple thing — Pi waits for Pj. The **wait-for graph** is the resource-allocation graph with the resource nodes deleted: only the circles remain, and a single edge Pi → Pj is drawn exactly when Pi waits for a resource that Pj holds. The **projection** is the act of performing this deletion: drop every rectangle, then re-point each request edge at the holder of the resource it names. What survives is the pure sociology of blocking — who is stuck on whom.',
  },
  {
    kind: 'para',
    text: 'Why is the deletion honest? Because in a system where every resource type has a single instance, each rectangle carries at most one assignment edge — the holder, when there is one, is unique. A request through Rk therefore has exactly one possible target, and re-pointing it loses no information. Walk the pinned pair to see the whole construction at once: P1’s request P1 → R2 combines with R2’s assignment R2 → P2 to give the edge P1 → P2; P2’s request P2 → R1 combines with R1’s assignment R1 → P1 to give P2 → P1. Two circles and two arrows are the entire wait-for graph, and the two-cycle P1 → P2 → P1 stands there in the open — the same ring the resource-allocation graph showed, with the rectangles filed away.',
  },
  {
    kind: 'figure',
    caption: 'The wait-for projection in three steps, on the pinned pair. Left: the resource-allocation graph, single instances. Middle: the resource nodes are deleted (dashed ghosts) and each request edge is re-pointed at the holder of the resource it names — the wants are routed around the deleted rectangles. Right: the wait-for graph — two circles, two edges, the two-cycle P1 → P2 → P1, which is where the cycle check runs.',
    svg: os52WaitForProjectionSvg(),
  },
  {
    kind: 'para',
    text: 'The trade is honesty about cost, and it must be stated exactly. The wait-for graph has only as many nodes as there are processes — no rectangles — so cycle checks run on a smaller graph, and a check that runs often wants to be small. When to run the check — on every unsatisfied request, or on a timer — is a policy question that lesson 5.4 prices. But the shortcut is truthful only in the single-instance world, and for a reason worth stating precisely: the projection forgets the dot-count. The multi-instance honesty of the last section lived entirely in the number of dots — the same ring shape, two different verdicts — and a graph with no rectangles cannot carry that number. Worse, with several instances “the holder” is no longer one node: a request might be satisfiable by any instance, held by anyone. The projection inherits the honesty gap and hides the tell at the same time — use it where every resource has one instance, and only there.',
  },
  {
    kind: 'equation',
    latex: 'P_i \\to P_j \\;\\iff\\; \\exists\\, R_k : (P_i \\to R_k) \\;\\wedge\\; (R_k \\to P_j)',
    note: 'The wait-for edge rule: Pi points at Pj exactly when some request of Pi meets the assignment of Rk to Pj — well-defined only when each Rk has a single instance, so its holder is unique.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A projection is honest only when its key is unique',
    text: 'Deleting the resource nodes loses nothing exactly because a single-instance resource has exactly one holder — the request’s target is unambiguous. The moment instances multiply, “the holder” is no longer a single node, and the projection would have to choose — erasing the dot-count that the honesty of the last section depended on. The shortcut and the honesty gap are two faces of the same dot.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'wait-for graph', def: 'The single-instance projection of the resource-allocation graph: resource nodes deleted, with an edge Pi → Pj exactly when Pi waits for a resource instance that Pj holds.' },
      { term: 'projection', def: 'The act of building a wait-for graph: drop every resource node, then re-point each request edge at the holder of the resource it names.' },
      { term: 'cycle', def: 'A directed walk that returns to its starting node; in a wait-for graph, a candidate deadlock ring.' },
      { term: 'current path', def: 'The chain of marked nodes the depth-first walk is inside at a given moment — an edge back into it is a cycle.' },
      { term: 'finished node', def: 'A node the walk has fully explored and unmarked; every path out of it was already walked without closing a ring, so edges into it are harmless.' },
    ],
  },
  {
    kind: 'para',
    text: 'In practice the wait-for graph is exactly where the detection question is asked, and lesson 5.4 returns to it with the full arithmetic for the multiple-instance world — the detection walk that reads allocation and request tables instead of shapes. What this seat contributes is the shortcut’s geometry and its price tag. The recipe, in four moves:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Delete every resource node — the rectangles vanish, the circles remain.',
      'For each request edge Pi → Rk, find Rk’s assignment edge Rk → Pj.',
      'Draw the process-to-process edge Pi → Pj — Pi now points at the holder it waits on.',
      'Search for cycles among the circles only — a ring there is the deadlock candidate.',
    ],
  },
  {
    kind: 'heading',
    text: 'Walking the Graph: Depth-First Cycle Detection',
  },
  {
    kind: 'para',
    text: 'A verdict now needs a procedure: given a wait-for graph, does it contain a cycle, and if so, which processes sit on one? The classical answer is a **depth-first walk** — the same walk you met on trees, promoted to general graphs — with one discipline added: bookkeeping about the walk’s own past. The walk keeps three states per node. A node is unmarked before the walk has ever touched it. A node is marked while the walk is inside its subtree — marked means on the current path. And a node becomes finished when the walk leaves it after exploring everything reachable from it; the leaving step is the unmark. Mark, recurse, unmark: the pins’ three verbs are the entire algorithm.',
  },
  {
    kind: 'para',
    text: 'The ring-detector is one sentence: if the walk ever follows an edge into a marked node — a node on its own current path — then the segment of the path from that node around to this edge is a cycle. Everything else is the discipline that makes the sentence true. An edge into an unmarked node is just exploration: recurse. An edge into a finished node is harmless — and this is the subtlety — because when the walk finished that node it had already walked every path out of it; if a ring passed through it, the walk would have closed that ring during its own exploration. Only the marked state convicts.',
  },
  {
    kind: 'algorithm',
    title: 'Depth-first cycle walk on the wait-for graph',
    lines: [
      { code: 'procedure Visit(Pi):', note: 'One call per node the walk enters.' },
      { code: '  mark Pi and push it on the current path', note: 'Marked means on the path — the walk is inside this node’s subtree.' },
      { code: '  for each edge Pi → Pj:', note: 'Follow the waits, one at a time.' },
      { code: '    if Pj is on the current path: report the ring and halt', note: 'An edge back into the walk’s own path is a cycle — the deadlock candidate.' },
      { code: '    else if Pj is unmarked: Visit(Pj)', note: 'Recurse into nodes never seen before.' },
      { code: '  pop Pi and record it as finished', note: 'The unmark: every path out of Pi has now been walked without a ring.' },
      { code: 'for each process Pi:', note: 'The outer sweep starts a walk from every never-visited node.' },
      { code: '  if Pi is unmarked: Visit(Pi)', note: 'Rings can hide from bad starts; the sweep misses nothing.' },
      { code: 'report: no ring found', note: 'Every node finished cleanly — the wait-for graph is acyclic.' },
    ],
    note: 'Cost: each node is visited once and each edge followed at most once — O(V + E) with adjacency lists, O(n²) with a matrix over the n process nodes. The unmark is what keeps finished nodes from being mistaken for rings.',
  },
  {
    kind: 'para',
    text: 'Run it on the pinned three-process ring with the hungry outsider. The wait-for graph: P1 waits for P2, P2 waits for P3, P3 waits for P1 — and P4 waits for nobody. Start the walk at P1: mark P1, follow its edge to P2, mark P2, follow on to P3, mark P3 — and now follow P3’s edge, which returns to P1. P1 is marked and on the current path, so the walk has closed the ring P1 → P2 → P3 → P1, and the deadlock candidate is exactly the set {P1, P2, P3}. Then unwind — unmark P3, unmark P2, unmark P1, all finished — and let the outer sweep continue: it visits P4, marks it, finds no outgoing edges at all, and unmarks it. No ring ever touches P4, and the census the engine verified falls out of the walk: deadlocked {P1, P2, P3}, P4 merely hungry.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Trace the depth-first walk on the ring',
    steps: [
      'Take the wait-for graph exactly as the pins fix it: P1 waits for P2, P2 for P3, P3 for P1 — a three-ring — and P4 waits for nobody.',
      'So, start the walk at P1: mark P1 and push it on the current path, which now reads P1.',
      'Now, follow P1’s only edge to P2: P2 is unmarked, so mark it and recurse; the path reads P1 · P2.',
      'Now, follow P2’s only edge to P3: unmarked again — mark it; the path reads P1 · P2 · P3.',
      'Check the next edge: P3 → P1, and P1 is marked and on the current path, not merely finished.',
      'So, the walk closes the ring P1 → P2 → P3 → P1 — the deadlocked set is {P1, P2, P3}.',
      'Now, unwind: pop and unmark P3, then P2, then P1 — each is finished, and no later ring can pass through a finished node, because every path out of it was already walked.',
      'Hence the outer sweep reaches P4 last: marked, no outgoing edges, unmarked — it sits on no ring, and the census reads: deadlocked {P1, P2, P3}, P4 merely hungry.',
    ],
    answer: 'The walk closes P1 → P2 → P3 → P1 — deadlocked set {P1, P2, P3}; P4 waits for nobody and is only hungry.',
    figures: [
      {
        caption: 'The annotated walk — the three marks in visit order, the closing edge returning to a marked node, and P4 standing outside every ring.',
        svg: os52DfsWalkSvg(),
      },
    ],
  },
  {
    kind: 'table',
    caption: 'The walk on the pinned ring, step by step.',
    head: ['Step', 'The walk', 'Marks on the current path', 'What it proves'],
    rows: [
      ['1', 'visit P1 — mark it', 'P1', 'the walk is inside P1’s subtree'],
      ['2', 'follow P1 → P2 — unmarked, visit', 'P1 · P2', 'the path grows'],
      ['3', 'follow P2 → P3 — unmarked, visit', 'P1 · P2 · P3', 'the path grows again'],
      ['4', 'follow P3 → P1 — P1 is on the path', 'P1 · P2 · P3', 'ring: P1 → P2 → P3 → P1'],
      ['5', 'unwind: pop P3, P2, P1 — finished', '—', 'no new ring can pass through them'],
      ['6', 'outer sweep visits P4 — no out-edges', 'P4', 'P4 sits on no ring'],
      ['7', 'verdict', '—', 'deadlocked set {P1, P2, P3}; P4 merely hungry'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'On the path is not the same as seen before',
    text: 'The walk’s mark means “on my current path”, not merely “visited”. An edge into a marked node closes a ring; an edge into a finished node — one the walk has fully explored and unmarked — is harmless. If you never unmark, the two states blur and the walk reports phantom cycles. The unmark is not bookkeeping: it is the difference between a ring and a memory.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the frozen set is exactly the ring',
    text: 'Every member of a wait-for cycle is blocked, and every wake-up it waits for would have to arrive from inside the ring — so the ring is frozen forever. A process outside every ring may wait a long time, but the releases it waits for can still come from outside: it is hungry, not deadlocked, in exactly 5.1’s sense. The walk’s verdict therefore splits the snapshot cleanly: rings convict, non-rings merely pity.',
  },
  {
    kind: 'para',
    text: 'The unmark is also why the walk never misses a real ring. The outer sweep starts a walk from every never-visited node, so if a ring exists, some walk starts inside it — and from any member, the ring’s own edges carry the walk all the way around home. Conversely, if no ring exists, every branch of every walk must eventually end — the graph is finite — and every ending node is unmarked and finished cleanly. So the walk reports a ring exactly when one exists, which is the correctness claim a diagnostician needs before trusting the tool.',
  },
  {
    kind: 'para',
    text: 'The walk’s cost is a single sweep. Each node is visited once and each edge followed at most once, so with adjacency lists the walk runs in O(V + E); with an adjacency matrix over the n process nodes it runs in O(n²). And n counts circles only — the projection already deleted the rectangles, so the walk’s input is as small as the single-instance world allows. That is the payoff chain of the whole seat: tables become a graph, the graph shrinks to circles, and the circles are swept once for rings.',
  },
]

// ==================== seat 52 — part-os52-c.ts ====================

function os52DfsWalkSolutionSvg(): string {
  return `<svg viewBox="0 0 780 374" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Depth-first cycle detection on a wait-for graph: a ring P1 to P2 to P3 back to P1, with P4 off to the side waiting for nobody; the walk marks P1, P2, P3 in visit order and the closing edge returns to the marked P1, finding the cycle, while P4 stands outside every ring — hungry, not deadlocked." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52d-w" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#ea580c"/></marker>
<marker id="os52d-c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/></marker>
</defs>
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the depth-first walk on the wait-for ring</text>
<circle cx="250" cy="100" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="250" y="105" text-anchor="middle" font-size="13" fill="#166534">P1</text>
<circle cx="450" cy="100" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="450" y="105" text-anchor="middle" font-size="13" fill="#166534">P2</text>
<circle cx="350" cy="244" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="350" y="249" text-anchor="middle" font-size="13" fill="#166534">P3</text>
<line x1="278" y1="100" x2="420" y2="100" stroke="#ea580c" stroke-width="2" marker-end="url(#os52d-w)"/>
<line x1="434" y1="122" x2="367" y2="221" stroke="#ea580c" stroke-width="2" marker-end="url(#os52d-w)"/>
<line x1="336" y1="222" x2="268" y2="123" stroke="#dc2626" stroke-width="2" marker-end="url(#os52d-c)"/>
<circle cx="212" cy="66" r="10" fill="#d97706"/>
<text x="212" y="70" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">1</text>
<circle cx="488" cy="66" r="10" fill="#d97706"/>
<text x="488" y="70" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">2</text>
<circle cx="394" cy="262" r="10" fill="#d97706"/>
<text x="394" y="266" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">3</text>
<text x="350" y="170" text-anchor="middle" font-size="12.5" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">P1 → P2 → P3 → P1</text>
<text x="350" y="192" text-anchor="middle" font-size="12" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">the ring closes — cycle</text>
<circle cx="640" cy="244" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="640" y="249" text-anchor="middle" font-size="13" fill="#166534">P4</text>
<text x="640" y="294" text-anchor="middle" font-size="12" fill="#0d9488">waits for nobody</text>
<line x1="60" y1="322" x2="720" y2="322" stroke="#fcd34d" stroke-width="1"/>
<text x="390" y="344" text-anchor="middle" font-size="12" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">walk from P1: mark P1, then P2, then P3 — the closing edge finds P1 marked: cycle</text>
<text x="390" y="362" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">P4 never joins the ring — it waits for nobody: hungry, not deadlocked</text>
</svg>`
}

function os52ReadingPanelSvg(): string {
  return `<svg viewBox="0 0 780 392" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reading exercise graph: P1 and P2 close a two-cycle over the single-instance resources R1 and R2, while P3 holds one instance of the two-instance resource R3 and requests another as the second instance sits free; the panel asks which processes are deadlocked." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52r-req" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#ea580c"/></marker>
<marker id="os52r-asg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#d97706"/></marker>
</defs>
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">a mixed graph — read it before you judge</text>
<rect x="158" y="61" width="64" height="38" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="174" cy="80" r="4" fill="#d97706"/>
<text x="202" y="85" text-anchor="middle" font-size="12.5" fill="#166534">R1</text>
<circle cx="115" cy="200" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="115" y="204.5" text-anchor="middle" font-size="13" fill="#166534">P1</text>
<rect x="158" y="301" width="64" height="38" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="174" cy="320" r="4" fill="#d97706"/>
<text x="202" y="325" text-anchor="middle" font-size="12.5" fill="#166534">R2</text>
<circle cx="290" cy="200" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="290" y="204.5" text-anchor="middle" font-size="13" fill="#166534">P2</text>
<line x1="166" y1="103" x2="131" y2="176" stroke="#d97706" stroke-width="2" marker-end="url(#os52r-asg)"/>
<line x1="131" y1="224" x2="165" y2="297" stroke="#ea580c" stroke-width="2" marker-end="url(#os52r-req)"/>
<line x1="215" y1="297" x2="270" y2="224" stroke="#d97706" stroke-width="2" marker-end="url(#os52r-asg)"/>
<line x1="270" y1="176" x2="215" y2="103" stroke="#ea580c" stroke-width="2" marker-end="url(#os52r-req)"/>
<text x="114" y="130" text-anchor="end" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">assign</text>
<text x="116" y="272" text-anchor="end" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">request</text>
<text x="284" y="272" text-anchor="start" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">assign</text>
<text x="282" y="130" text-anchor="start" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">request</text>
<text x="548" y="44" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">the free instance</text>
<text x="548" y="60" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">no assignment edge leaves it</text>
<line x1="548" y1="66" x2="548" y2="80" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3 2"/>
<rect x="502" y="69" width="76" height="42" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="520" cy="90" r="4" fill="#d97706"/>
<circle cx="548" cy="90" r="4" fill="#d97706"/>
<text x="569" y="95" text-anchor="middle" font-size="12.5" fill="#166534">R3</text>
<circle cx="540" cy="250" r="25" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="540" y="254.5" text-anchor="middle" font-size="13" fill="#166534">P3</text>
<line x1="521" y1="115" x2="536" y2="222" stroke="#d97706" stroke-width="2" marker-end="url(#os52r-asg)"/>
<line x1="545" y1="224" x2="548" y2="115" stroke="#ea580c" stroke-width="2" marker-end="url(#os52r-req)"/>
<text x="540" y="294" text-anchor="middle" font-size="12" fill="#0d9488">holds one instance · requests another</text>
<line x1="60" y1="352" x2="720" y2="352" stroke="#fcd34d" stroke-width="1"/>
<text x="390" y="374" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">one dot per instance · a dot with an assignment edge is held · a dot with no edge is free</text>
</svg>`
}

export const blocks52c: Block[] = [
  {
    kind: 'heading',
    text: 'The Diagnosis, Priced',
  },
  {
    kind: 'para',
    text: 'Take stock of the toolkit. A grammar — circles, rectangles, dots, and two arrow kinds — that turns the kernel’s two tables into a picture any snapshot can be read from. Two verdicts — with one instance per resource on a ring, the cycle is the verdict; with several instances, the cycle is necessary but not sufficient, and the dot-count is the tell. A projection — the wait-for graph, legal exactly in the single-instance world, where it shrinks the picture to circles. And a walk — mark, recurse, unmark — that hunts rings mechanically and names the frozen set, leaving the merely hungry outside.',
  },
  {
    kind: 'para',
    text: 'Now the honest ledger of what the picture cannot do. The graph diagnoses; it does not price. When instances multiply, the verdict needs arithmetic — the allocation and request tables read together, which is lesson 5.4’s detection walk, where the same ring P1 → P2 → P3 → P1 with the hungry P4 reappears as the worked census of a full detection. And when we would rather never reach the diagnostician at all, the cures of lesson 5.3 begin from exactly the shapes drawn here: prevention breaks one of 5.1’s four conditions — a total order on resources, for instance, is a law that makes the ring un-drawable — and avoidance prices each grant against a claimed maximum before the shape can even form. Prevention is geometry turned into policy; avoidance is geometry turned into bookkeeping.',
  },
  {
    kind: 'para',
    text: 'The resource classes make the stakes concrete. Chapter 6’s virtual memory and file I/O will multiply the tables this lesson draws on — memory frames, file handles, device channels — and every one of them will pass through the same grammar: a type, a count of instances, holders and requesters. A semaphore guarding a buffer is a single-instance resource; a pool of two tape drives is a rectangle with two dots; a blocked acquire is a request edge. When you meet the Banker’s ledger in 5.3 and the detection walk in 5.4, read them as this lesson’s graph continued: the same holdings and wants, priced instead of drawn.',
  },
  {
    kind: 'para',
    text: 'The GATE CSE S8 and UGC NET U5 examination lines treat this seat as a source of cheap, certain marks, which is the kindest thing an exam can do. The four moves — read a graph, apply the two verdicts, project, walk — each have a worked example above, and the ring P1 → P2 → P3 → P1 with the hungry P4 is the setting the exams return to. Practise until the two verdicts are reflexes: one dot convicts, several dots only suspect.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What this seat earns on the exam line',
    text: 'From this seat the exams ask four moves: read a drawn graph aloud; apply the two verdicts — single instance, the cycle is the verdict; multiple instances, necessary but not sufficient; project a single-instance system onto its wait-for graph; and run the depth-first walk to name the deadlocked set and the merely hungry. Every move is a worked example above, and the classic setting is the ring P1 → P2 → P3 → P1 with P4 free.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In a resource-allocation graph, what do the two edge kinds record, exactly?',
        options: [
          'A request edge runs from a resource to a process, and an assignment edge runs from a process to a resource.',
          'Both edge kinds run from process to resource; they differ only in the colour the drawing gives them.',
          'An assignment edge records a want, and a request edge records a hold.',
          'Request edges join two processes, and assignment edges join two resources.',
          'A request edge runs from a process to a resource and records a want; an assignment edge runs from a resource to a process and records a hold.',
        ],
        answer: 4,
        explain: 'Option 4 states the grammar exactly: wants point at rectangles, holds point out of rectangles at circles, and the direction is the meaning. Option 0 swaps the two directions — the classic reversal the read-aloud drill exists to fix. Option 1 treats direction as decoration; in this grammar the direction is the entire content, and colour merely helps the eye. Option 2 swaps the roles, asking a hold to point at a want. Option 3 describes edges no resource-allocation graph contains — edges between two processes belong to the wait-for projection, a different graph built from this one, not to the RAG itself.',
      },
      {
        q: 'A cycle is found in the resource-allocation graph of a system in which every resource type has exactly one instance. What may you conclude?',
        options: [
          'The processes on the cycle are deadlocked — with a single instance per resource, a cycle is necessary and sufficient.',
          'Nothing at all: a cycle never supports any conclusion about deadlock.',
          'The system is unsafe, so the Banker’s algorithm must pretend-grant every pending request.',
          'Only starvation is present: the cycle’s members wait a long time, but each will eventually proceed.',
          'Deadlock follows only if the resources on the cycle are also shareable.',
        ],
        answer: 0,
        explain: 'Option 0 is the single-instance law: each member of the ring waits for the only instance of a resource another member holds, both are blocked, and no release can ever come from inside the ring — the cycle is the verdict. Option 1 overstates the honesty: the caution belongs to the multiple-instance world, where a cycle is only necessary. Option 2 confuses diagnosis with avoidance — the Banker’s tables of 5.3 price grants against claimed maxima and are never invoked by a shape, and the pretend-grant happens one request at a time, followed by a safety walk, never for “every” request at once. Option 3 is the starvation reading, which belongs to a wait with no cycle — a single-instance ring never thaws, so “eventually” is exactly wrong. Option 4 inverts a condition: shareable resources break mutual exclusion, so a request for them would not even block; shareability makes deadlock less possible, not more.',
      },
      {
        q: 'Resource R has two instances. P1 and P2 each hold one, and each requests another; the projected wait-for picture shows the same two-cycle P1 → P2 → P1 as a deadlocked pair. Which statement is true?',
        options: [
          'The two-cycle proves deadlock — a cycle is always sufficient.',
          'No system whose wait-for graph contains a two-cycle can ever be deadlocked.',
          'The projection is invalid, because resource nodes may never be deleted.',
          'The cycle is necessary but not sufficient — a released instance can break the ring, so the graph alone cannot decide.',
          'One of P1, P2 must be terminated at once to break the cycle.',
        ],
        answer: 3,
        explain: 'Option 3 is the multi-instance honesty: the identical ring shape can be frozen or thawable, and which one it is depends on whether a holder can release — a fact about programs that the graph never draws. The dot-count is the tell, and the deciding arithmetic belongs to 5.4’s detection walk. Option 0 misapplies the single-instance law, whose sufficiency ends at one dot per rectangle. Option 1 overreacts in the opposite direction: with one instance per resource a two-cycle is a deadlock, so “ever” is exactly wrong. Option 2 attacks the wrong tool — the projection is the pinned shortcut for single-instance systems, and this very scenario is why its verdict must be read with the instance count in hand. Option 4 jumps to recovery, which is 5.4’s business — and no sane system aborts a process on a suspicion the graph itself admits it cannot settle.',
      },
      {
        q: 'When may an operating system replace the resource-allocation graph with a wait-for graph for the purpose of deadlock detection?',
        options: [
          'Always — the two graphs carry exactly the same information for every detection purpose.',
          'Whenever every resource is shareable, so that no process ever waits.',
          'When every resource type has a single instance — each request edge then re-points at exactly one holder.',
          'Only after the system is already known to be deadlocked.',
          'Only when the number of processes exceeds the number of resource types.',
        ],
        answer: 2,
        explain: 'Option 2 is the projection’s license: a single instance means a unique holder, so re-pointing each request at that holder loses nothing and the rectangles can be deleted. Option 0 is false precisely where it matters — with several instances, “the holder” is not one node, and the projection would erase the dot-count that the honesty of the verdicts depends on. Option 1 describes a world with no waiting at all: the wait-for graph would have no edges, which makes it useless rather than legal. Option 3 has the dependency backwards — detection is how deadlock is discovered, not something that presupposes it. Option 4 invents a counting rule that does not exist: the legality of the projection is about instances per resource type, never about how many circles there are.',
      },
      {
        q: 'During a depth-first cycle walk on a wait-for graph, the walk follows an edge into a node that is marked — that is, on the walk’s current path. What has it found?',
        options: [
          'Nothing — the node must have been finished earlier, and edges into finished nodes are always harmless.',
          'A cycle: the walk has returned to a node on its own current path, and the path segment it closes is a deadlock candidate.',
          'An ambiguity — the walk must restart from an unmarked node before anything can be concluded.',
          'A recovery obligation — the marked node must be aborted so the walk can continue.',
          'Proof that the graph is acyclic and the mark was left by mistake.',
        ],
        answer: 1,
        explain: 'Option 1 is the ring-detector’s whole sentence: marked means on the current path, so an edge back into it closes a directed ring — exactly how the walk closes P1 → P2 → P3 → P1 on the pinned three-process ring. Option 0 confuses the two seen-states: an edge into a finished node is indeed harmless, but a finished node has been unmarked, and the question says the node is marked. Option 2 misreads the discovery as a defect — the closing edge is the answer, not an error, and no restart is needed. Option 3 imports recovery, which is 5.4’s business; detection never kills, it only names. Option 4 asserts the exact opposite of what a closing edge proves.',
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
            q: 'Translate the pinned snapshot into the graph grammar: R1’s only instance is assigned to P1, R2’s only instance is assigned to P2, P1 requests an instance of R2, and P2 requests an instance of R1. Name the node kinds, the instance dots, and all four edges with their directions.',
            solution: [
              'Take the cast exactly as the pins fix it: two processes, P1 and P2, and two single-instance resources, R1 and R2.',
              'So, the nodes: P1 and P2 are circles; R1 and R2 are rectangles carrying one dot each — each dot is the type’s single instance.',
              'Now, the assignment edges run resource → process: R1 → P1 and R2 → P2, each recording a hold.',
              'Now, the request edges run process → resource: P1 → R2 and P2 → R1, each recording a want.',
              'Check the shape the four edges close: R1 → P1 → R2 → P2 → R1 — a directed ring through all four nodes.',
              'Hence this is the pinned two-cycle, the drawn form of 5.1’s circular-wait witness: each process holds exactly what the other needs.',
            ],
            answer: 'Circles P1, P2; rectangles R1, R2 with one dot each; assignments R1 → P1 and R2 → P2; requests P1 → R2 and P2 → R1 — a closed ring.',
          },
          {
            q: 'The pinned system grows: in the wait-for graph, P1 waits for P2, P2 for P3, P3 for P1, and P4 waits for nobody. Where does P4 sit in the wait-for graph, and what is its exact status?',
            solution: [
              'Take P4’s row in the census: no process holds something P4 needs, and P4 holds nothing anyone waits on.',
              'So, in the wait-for graph P4 is an isolated circle — no edge leaves it and no edge enters it.',
              'Now, apply the ring test: the only cycle in the graph is P1 → P2 → P3 → P1, and P4 stands on none of its edges.',
              'Check the single-instance verdict: only processes on a ring can be deadlocked, and P4 is on no ring.',
              'Hence P4 is not deadlocked — at worst it is hungry, in 5.1’s exact sense: indefinite waiting without a cycle.',
            ],
            answer: 'P4 is isolated in the wait-for graph — outside the ring P1 → P2 → P3 → P1, never deadlocked, at most merely hungry.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Read the mixed graph in the panel: three processes, three resources. Name the deadlocked set, and justify every membership — and every non-membership.',
            solution: [
              'Take the left cluster first: R1 and R2 each carry one dot — single instances — with assignments R1 → P1 and R2 → P2, and cross requests P1 → R2 and P2 → R1.',
              'So, the four edges close the ring R1 → P1 → R2 → P2 → R1, and the wait-for read is the two-cycle P1 → P2 → P1.',
              'Now, apply the single-instance law: one instance per resource on the cycle plus the cycle itself is a verdict — P1 and P2 are deadlocked.',
              'Check why no release can save them: each holds the very instance the other needs, and both are blocked — the ring is frozen.',
              'Now, the right cluster: R3 carries two dots, one with an assignment edge into P3 and one with no edge at all — a free instance.',
              'So, P3’s request for another instance can be granted from the free dot the moment the scheduler looks — P3 is not blocked forever.',
              'Check the cycle honesty: P3 → R3 → P3 is a cycle too, but two dots mean the cycle alone cannot decide — the free dot does.',
              'Hence the deadlocked set is {P1, P2}; P3 proceeds, and the free instance is exactly the detail a shape-only reader misses.',
            ],
            answer: 'Deadlocked set {P1, P2}; P3 survives — its request is satisfied by the free instance of R3.',
            figures: [
              {
                caption: 'The reading panel — the single-instance pair on the left, the two-dot resource with a free instance on the right.',
                svg: os52ReadingPanelSvg(),
              },
            ],
          },
          {
            q: 'Project the pinned single-instance pair onto its wait-for graph, step by step, and run the verdict there.',
            solution: [
              'Take the resource-allocation graph: assignments R1 → P1 and R2 → P2, requests P1 → R2 and P2 → R1, one dot per rectangle.',
              'So, delete the resource nodes R1 and R2 — legal, because each single-instance resource has at most one holder.',
              'Now, re-route the wants: P1’s request for R2 re-points at R2’s holder P2, giving P1 → P2; P2’s request for R1 re-points at P1, giving P2 → P1.',
              'Check the result: two nodes, two edges, the two-cycle P1 → P2 → P1.',
              'Now, run the verdict: the projection is truthful here because the world is single-instance, and a cycle in the wait-for graph is a verdict — both processes are deadlocked.',
              'Hence the projection lost nothing but the rectangles: the wait-for two-cycle says exactly what the resource-allocation ring said.',
            ],
            answer: 'Wait-for graph: P1 → P2 → P1 — a two-cycle; verdict: deadlock.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Run the depth-first walk on the wait-for ring P1 → P2 → P3 → P1 with P4 free. Report every mark and unmark, the cycle you close, the deadlocked set, and P4’s exact status.',
            solution: [
              'Take the wait-for graph as the pins fix it: P1 waits for P2, P2 for P3, P3 for P1 — and P4 waits for nobody.',
              'So, start the walk at P1: mark P1 — it is now on the current path, which reads P1.',
              'Now, follow P1’s edge to P2: unmarked, so mark it and recurse — the path reads P1 · P2.',
              'Now, follow P2’s edge to P3: unmarked again — mark it — the path reads P1 · P2 · P3.',
              'Check the next edge: P3 → P1, and P1 is marked and on the current path, not merely finished.',
              'So, the walk closes the cycle P1 → P2 → P3 → P1, and the deadlocked set is {P1, P2, P3}.',
              'Now, unwind: pop and unmark P3, then P2, then P1 — each is finished, and no later ring can pass through a finished node, because every path out of it was already walked.',
              'Hence the outer sweep visits P4 last: marked, no outgoing edges, unmarked — no cycle ever touches it, so P4 is merely hungry, not deadlocked.',
            ],
            answer: 'Cycle P1 → P2 → P3 → P1; deadlocked set {P1, P2, P3}; P4 hungry — outside every cycle.',
            figures: [
              {
                caption: 'The ring with the hungry P4 — the walk from P1 marks the ring in order and closes it at P1.',
                svg: os52DfsWalkSolutionSvg(),
              },
            ],
          },
          {
            q: 'Draw, in words, the two-instance counterexample and settle the verdict question: what exactly does the graph fail to know, and where is that knowledge found?',
            solution: [
              'Take the pins’ counterexample: one resource R with two instances; P1 holds one, P2 holds the other; each requests another instance of R.',
              'So, draw it: one rectangle R carrying two dots, assignment edges R → P1 and R → P2, and request edges P1 → R and P2 → R.',
              'Check for cycles: P1 → R → P1 and P2 → R → P2 — the graph is cyclic, and the wait-for read is the same two-cycle P1 → P2 → P1 as the deadlocked pair.',
              'Now, the honest question: is the ring frozen? If both processes must hold two instances before they can proceed, it is; if either can finish with one and release it, the freed instance satisfies the other’s request and the ring thaws.',
              'So, the shape alone cannot tell a frozen ring from a thawable one — that is the necessary-but-not-sufficient honesty, and the dot-count (two, not one) is the tell.',
              'Hence the tie is broken outside the graph: by the allocation and request arithmetic — the detection walk of 5.4, which reads the tables the picture never drew.',
            ],
            answer: 'The graph cannot know whether a holder can release; with multiple instances the cycle is necessary but not sufficient — the arithmetic decides.',
          },
        ],
      },
    ],
  },
]

// ==================== seat 53 — part-os53-a.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 5.3 — figure builders (part A): the banker's ledger desk and    */
/* the work-vector walk. Self-contained; no imports beyond the types.  */
/* ------------------------------------------------------------------ */

function os53LedgerDeskSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const alloc: number[][] = [[1, 0, 1], [2, 1, 0], [1, 1, 2], [0, 1, 1], [1, 0, 1]]
  const max: number[][] = [[3, 2, 2], [4, 1, 3], [6, 2, 4], [2, 2, 2], [4, 2, 3]]
  const need: number[][] = [[2, 2, 1], [2, 0, 3], [5, 1, 2], [2, 1, 1], [3, 2, 2]]
  const cols = [69, 123, 177]
  const panels = [
    { x: 33, title: 'ALLOCATION — held now', data: alloc, fill: '#fef3c7', ink: '#0f766e', bold: false },
    { x: 257, title: 'MAXIMUM CLAIM — promised', data: max, fill: '#ffedd5', ink: '#0f766e', bold: false },
    { x: 481, title: 'NEED — still askable', data: need, fill: '#fef3c7', ink: '#ea580c', bold: true },
  ]
  let body = ''
  for (const p of panels) {
    let rows = ''
    for (let i = 0; i < 5; i++) {
      const y = 136 + i * 18
      if (i > 0) {
        rows += `<line x1="${p.x + 10}" y1="${y - 9}" x2="${p.x + 196}" y2="${y - 9}" stroke="#fcd34d" stroke-width="1"/>`
      }
      rows += `<text x="${p.x + 25}" y="${y}" font-size="12" fill="#166534" text-anchor="middle" ${halo}>P${i}</text>`
      for (let j = 0; j < 3; j++) {
        rows += `<text x="${p.x + cols[j]}" y="${y}" font-size="12.5" ${p.bold ? 'font-weight="600"' : ''} fill="${p.ink}" text-anchor="middle" ${halo}>${p.data[i][j]}</text>`
      }
    }
    body += `
    <rect x="${p.x}" y="72" width="206" height="150" rx="10" fill="${p.fill}" stroke="#16a34a" stroke-width="1.5"/>
    <text x="${p.x + 103}" y="90" font-size="12.5" font-weight="bold" fill="#166534" text-anchor="middle" ${halo}>${p.title}</text>
    <line x1="${p.x + 10}" y1="100" x2="${p.x + 196}" y2="100" stroke="#fcd34d" stroke-width="1"/>
    <text x="${p.x + 25}" y="114" font-size="12" fill="#0f766e" text-anchor="middle" ${halo}>P</text>
    <text x="${p.x + 69}" y="114" font-size="12" fill="#0f766e" text-anchor="middle" ${halo}>A</text>
    <text x="${p.x + 123}" y="114" font-size="12" fill="#0f766e" text-anchor="middle" ${halo}>B</text>
    <text x="${p.x + 177}" y="114" font-size="12" fill="#0f766e" text-anchor="middle" ${halo}>C</text>
    <line x1="${p.x + 10}" y1="122" x2="${p.x + 196}" y2="122" stroke="#fcd34d" stroke-width="1"/>
    ${rows}`
  }
  const chip = (x: number, w: number, label: string, vec: string, ink: string, stroke: string) => `
    <rect x="${x}" y="306" width="${w}" height="34" rx="7" fill="#fef3c7" stroke="${stroke}" stroke-width="${stroke === '#ea580c' ? 1.8 : 1.2}"/>
    <text x="${x + w / 2}" y="320" font-size="12" fill="#0f766e" text-anchor="middle" ${halo}>${label}</text>
    <text x="${x + w / 2}" y="336" font-size="13.5" font-weight="bold" fill="${ink}" text-anchor="middle" ${halo}>${vec}</text>`
  return `<svg viewBox="0 0 720 400" role="img" aria-label="The banker's ledger: allocation, maximum claim and need tables for processes P0 through P4 over resource classes A, B and C, plus the vault computing available (4,1,2) as the total (9,4,7) minus the (5,3,5) held." font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="30" font-size="14" font-weight="bold" fill="#166534" text-anchor="middle" ${halo}>THE BANKER'S LEDGER — five processes, three resource classes</text>
    <text x="360" y="50" font-size="12.5" fill="#0d9488" text-anchor="middle" ${halo}>the pool: A = 9 · B = 4 · C = 7 — every table answers to it</text>
    ${body}
    <text x="360" y="248" font-size="12.5" font-weight="bold" fill="#65a30d" text-anchor="middle" ${halo}>NEED = MAXIMUM CLAIM − ALLOCATION — computed row by row</text>
    <line x1="216" y1="256" x2="504" y2="256" stroke="#d97706" stroke-width="1.2"/>
    <rect x="33" y="266" width="654" height="88" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
    <text x="50" y="290" font-size="12.5" font-weight="bold" fill="#166534" ${halo}>THE VAULT — what the banker may lend right now</text>
    ${chip(56, 142, 'total', '(9,4,7)', '#166534', '#16a34a')}
    <text x="212" y="329" font-size="15" font-weight="bold" fill="#65a30d" text-anchor="middle" ${halo}>−</text>
    ${chip(228, 158, 'Σ allocation', '(5,3,5)', '#166534', '#16a34a')}
    <text x="399" y="329" font-size="15" font-weight="bold" fill="#65a30d" text-anchor="middle" ${halo}>=</text>
    ${chip(412, 158, 'available', '(4,1,2)', '#ea580c', '#ea580c')}
    <text x="634" y="322" font-size="12" fill="#0d9488" text-anchor="middle" ${halo}>the banker lends</text>
    <text x="634" y="338" font-size="12" fill="#0d9488" text-anchor="middle" ${halo}>only from here</text>
    <text x="360" y="380" font-size="12" fill="#0d9488" text-anchor="middle" ${halo}>declared in advance — the claim is a promise; the need table is the unspent part of it</text>
  </svg>`
}

function os53WorkWalkSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const steps = [
    { tag: 'start', work: '(4,1,2)', need: '', gives: '' },
    { tag: '+ P3', work: '(4,2,3)', need: 'need (2,1,1)', gives: 'gives (0,1,1)' },
    { tag: '+ P0', work: '(5,2,4)', need: 'need (2,2,1)', gives: 'gives (1,0,1)' },
    { tag: '+ P1', work: '(7,3,4)', need: 'need (2,0,3)', gives: 'gives (2,1,0)' },
    { tag: '+ P2', work: '(8,4,6)', need: 'need (5,1,2)', gives: 'gives (1,1,2)' },
    { tag: '+ P4', work: '(9,4,7)', need: 'need (3,2,2)', gives: 'gives (1,0,1)' },
  ]
  const x = (i: number) => 40 + i * 112
  const y = (i: number) => 320 - i * 38
  const arrow = (x1: number, y1: number, x2: number, y2: number) => {
    const a = Math.atan2(y2 - y1, x2 - x1)
    const bx = x2 - 9 * Math.cos(a)
    const by = y2 - 9 * Math.sin(a)
    const px = -Math.sin(a)
    const py = Math.cos(a)
    return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="#d97706" stroke-width="1.5"/><polygon points="${x2},${y2} ${bx + 3.5 * px},${by + 3.5 * py} ${bx - 3.5 * px},${by - 3.5 * py}" fill="#d97706"/>`
  }
  let body = ''
  for (let i = 0; i < 6; i++) {
    const s = steps[i]
    const cx = x(i) + 44
    const last = i === 5
    const first = i === 0
    body += `
    <rect x="${x(i)}" y="${y(i)}" width="88" height="44" rx="8" fill="${last ? '#ffedd5' : first ? '#ffedd5' : '#fef3c7'}" stroke="${last ? '#ea580c' : '#16a34a'}" stroke-width="${last ? 2 : 1.5}"/>
    <text x="${cx}" y="${y(i) + 17}" font-size="12" font-weight="bold" fill="#0f766e" text-anchor="middle" ${halo}>${s.tag}</text>
    <text x="${cx}" y="${y(i) + 35}" font-size="13.5" font-weight="bold" fill="${last ? '#ea580c' : '#166534'}" text-anchor="middle" ${halo}>${s.work}</text>`
    if (s.need) {
      body += `
    <text x="${cx}" y="${y(i) - 24}" font-size="12" fill="#65a30d" text-anchor="middle" ${halo}>${s.need}</text>
    <text x="${cx}" y="${y(i) - 10}" font-size="12" fill="#d97706" text-anchor="middle" ${halo}>${s.gives}</text>`
    }
    if (i > 0) body += arrow(x(i - 1) + 90, y(i - 1) + 28, x(i) - 2, y(i) + 28)
  }
  return `<svg viewBox="0 0 720 400" role="img" aria-label="The safety walk as a rising stair: Work starts at the vault (4,1,2); P3 is the only process whose need fits; after each process finishes and returns its allocation the work vector grows to (4,2,3), (5,2,4), (7,3,4), (8,4,6) and finally (9,4,7), the system totals." font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="30" font-size="14" font-weight="bold" fill="#166534" text-anchor="middle" ${halo}>THE SAFETY WALK — Work grows from the vault to the whole system</text>
    <text x="360" y="50" font-size="12.5" fill="#0d9488" text-anchor="middle" ${halo}>P3 must open — then the index-order stair P3 → P0 → P1 → P2 → P4 finishes everyone</text>
    <text x="84" y="298" font-size="12" fill="#65a30d" text-anchor="middle" ${halo}>the vault</text>
    ${body}
    <text x="644" y="192" font-size="12" font-weight="bold" fill="#ea580c" text-anchor="middle" ${halo}>equals the totals</text>
    <text x="360" y="384" font-size="12" fill="#166534" text-anchor="middle" ${halo}>only P3's need fits the vault — so all 18 safe sequences open with P3</text>
  </svg>`
}

export const blocks53a: Block[] = [
  { kind: 'heading', text: 'The Diagnosis Is In — Now Price the Cures' },
  { kind: 'para', text: 'Lesson 5.1 isolated the pathogen. For a deadlock to form, four conditions must hold at once — mutual exclusion, hold and wait, no preemption, and circular wait — and breaking any one of them dissolves the deadlock, a fact 5.1 proved four times over as counterfactual walks. Lesson 5.2 built the diagnostic instrument, the resource-allocation graph, and sharpened its verdicts: with one instance per resource class a cycle is the verdict, while with several instances a cycle is only a warning. Chapter 4 had already shown us the disease\u2019s face — the two-lock cycle of 4.2, the reversed buffer of 4.4 — but the ward rounds are this chapter\u2019s to walk. Every cure family on this floor presents the same kind of bill: safety, purchased at a price, paid in utilization, starvation, information, or computation.' },
  { kind: 'para', text: 'The classic census counts three postures, and it is worth knowing which one your operating system actually takes. First, ignore the problem and pretend deadlocks never occur — the folklore names this the ostrich algorithm, and it is the posture of most production kernels, Linux and Windows among them. Second, ensure a deadlock can never happen, either by prevention — passing laws that constrain how requests may be made so that at least one necessary condition cannot hold — or by avoidance, which hears each request individually and grants only what keeps the system out of danger. Third, let a deadlock happen, detect it, and recover; that confession belongs to lesson 5.4. This seat owns the middle family: prevention first, then avoidance and its clerk, the Banker\u2019s algorithm, worked to the last digit.' },
  { kind: 'para', text: 'Before dismissing the ostrich, read its price tag honestly, because it is not insanity — it is arithmetic. Deadlocks are rare, on the order of once a month in many systems, and the cure families charge rent every single day. An undetected deadlock is ugly, though: resources rot in the hands of threads that can never run, more processes pile onto the pile as they make requests, performance decays, and eventually a human reboots. So the kernel delegates. Kernel and application developers are told to write with lock discipline — typically with ordering rules of exactly the kind this lesson prices — and the kernel ships tools that check the discipline instead of cures that enforce it.' },
  { kind: 'callout', tone: 'insight', title: 'Why the kernel shrugs — and what it ships instead', text: 'Ignoring deadlocks is cheaper than preventing them, and rarity is the whole argument: for an event that strikes seldom, the other families\u2019 standing costs are a bad purchase. What kernels ship instead is diagnosis at development time. Linux\u2019s lockdep watches lock acquisitions against ordering rules on a running kernel and reports possible deadlocks before users ever see them — locks acquired out of order, or a spinlock used in an interrupt handler while interrupts are enabled. Its designers reported that within a few years of its 2006 debut, deadlock reports had fallen by an order of magnitude, and recent revisions extend the checking to user applications\u2019 Pthreads mutexes. It is a development tool, not a cure — it slows a system noticeably and is not meant for production. The cure is delegated; the checkup is not.' },
  { kind: 'para', text: 'Prevention and avoidance buy the identical guarantee — the system will never enter a deadlocked state — but they pay in different currencies, and it pays to know which coinage you hold. Prevention is static law: it legislates the shape of requests, needs no arithmetic beyond the rules themselves, and decides before any request is heard. Avoidance is dynamic judgment: it listens to each request, consults a ledger of promises and holdings, and rules grant or wait case by case. The census closes with one more honesty: no single family fits every resource class, and real systems combine them — one policy for locks, another for memory, a third for the database. The next section prices the four prevention doors; the sections after it hire the banker.' },

  { kind: 'heading', text: 'Prevention, Priced: Breaking One Condition at a Time' },
  { kind: 'para', text: 'Each door on this floor breaks exactly one of 5.1\u2019s four conditions, and the mechanism is already proven: break any one and the deadlock cannot form. What 5.1 ran as counterfactuals — make the resource shareable, make the asking atomic, let the operating system repossess, impose a total order — this section re-advertises as engineering protocols. The physics is free; the engineering is not. Walk the four doors and read the price tags, because the examination question is never whether a door works. It is what the door charges.' },
  { kind: 'para', text: 'The first door attacks mutual exclusion. A resource that can be shared cannot appear in a deadlock: if a dataset is read-only, every process can hold it at once, nobody ever waits for it, and the first necessary condition fails. The price is that sharability is a property of the resource, not a policy the kernel can impose. A mutex lock admits exactly one holder by its very definition; a printer serves one job at a time; a row being written has one writer. Where resources are intrinsically exclusive — precisely where chapter 4\u2019s two-lock cycles lived, and precisely the semaphores and monitors whose careless use patterns create the cycles — this door does not open. It is still worth opening wherever it can be: read-only files and shared datasets should be shared, and deadlock is then simply impossible for them.' },
  { kind: 'para', text: 'The second door attacks hold and wait with the all-or-nothing rule, in either of two forms. The blunt form: a process must request and be granted every resource it will ever need before it begins execution. The softer form: a process may request more only while it holds nothing — before asking again it must release everything it has. Both protocols make hold-one-while-wanting-another impossible, and with it the deadlock of 5.1\u2019s second counterfactual. The bill has two lines, and both are printed on the protocol itself, not on any implementation. Utilization: a process granted everything up front holds units it will not touch for most of its run — a mutex held for an entire execution but needed for one critical region is the canonical waste. Starvation: a process needing several popular resources can wait indefinitely, because at least one of them is always allocated to someone else.' },
  { kind: 'callout', tone: 'warn', title: 'The all-or-nothing trap', text: '\u201cRequest everything at the start\u201d reads like a free lunch — no deadlock, no bookkeeping — and exam halls set it as a trap anyway. Price both lines before recommending it. Idle units: the protocol trades deadlock for warehouses of allocated-but-unused resources, held for whole runs against moments of need. Starvation: the process whose popular units are never all free at once waits indefinitely — and 5.1 was careful to name that condition starvation, indefinite waiting without a cycle, precisely so it cannot be waved away as deadlock\u2019s cousin. You have not cured the disease; you have prescribed a different one.' },
  { kind: 'para', text: 'The third door attacks no preemption: let the operating system repossess. The blunt protocol preempts everything a process holds the moment it must wait for anything more — the holdings are implicitly released, added to the list the process is waiting for, and the process restarts only when it can regain the old and the new together. The refined protocol is more surgical: before making a requester wait, check whether the wanted units are currently held by another process that is itself waiting — a waiter\u2019s holdings are cold, so take from the waiter first. The price is posted on the door itself: preemption is only sound for resources whose state can be saved and restored — the CPU and its registers, memory pages, database transactions. It cannot apply to mutex locks and semaphores, which is to say it cannot apply to exactly the resource class where deadlocks are most common. You may preempt a timeslice; you cannot preempt a printer mid-banner.' },
  { kind: 'para', text: 'The fourth door — the affordable one — attacks circular wait, and it is the generalization of a cure you have already met. 5.1\u2019s pthread echo had thread 1 take lock A then B while thread 2 took B then A, and the cure was simply: A before B, for everyone. Generalize: assign every resource type in the system a unique number — a total order — and require every process to request in increasing order; before it may request a lower-numbered type it must release everything above. (When a process needs several instances of one type, it must ask for them in a single request.) Every process now climbs the same staircase and may never step down. 4.4\u2019s all-left table — every diner reaching for the left utensil first — is circular wait at dinner; numbering the utensils and reaching lowest-number-first is the staircase at dinner. The proof that the loop cannot close is two inequalities and a contradiction:' },
  { kind: 'derivation', title: 'Why the staircase cannot close', statement: 'Under the total-order protocol — one global numbering of resource types, acquisition upward only — a circular wait is impossible.', steps: [
    { label: 'Assume the worst', explanation: 'Suppose, for contradiction, that a circular wait exists: processes T0, T1, …, Tn, each Ti waiting for a resource Ri held by the next process, and Tn waiting for a resource held by T0, closing the loop.' },
    { label: 'Read one edge', explanation: 'T(i+1) holds Ri and is waiting for R(i+1). The protocol let it acquire Ri only before, never after, requesting R(i+1), so the order numbers must satisfy F(Ri) < F(R(i+1)).' },
    { label: 'Chain the edges', explanation: 'The same reading at every edge gives F(R0) < F(R1) < … < F(Rn), and the closing edge of the loop gives F(Rn) < F(R0).' },
    { label: 'Land the contradiction', explanation: 'A strict order is transitive, so F(R0) < F(Rn) < F(R0) is impossible. No such cycle can exist — the staircase has no descending step.' },
  ], result: 'Under one total order with upward-only acquisition, circular wait cannot hold — and since the four conditions are jointly necessary, neither can the deadlock.' },
  { kind: 'para', text: 'The staircase\u2019s bill is the shortest of the four, and it is paid in discipline rather than physics. The order prevents nothing by itself — developers must actually climb it, and a system with hundreds or thousands of locks makes the discipline expensive to maintain. Java developers commonly manufacture the total order with System.identityHashCode, sorting any two locks before acquiring either. And the rule must survive dynamic acquisition: the transfer routine that locks the source account and then the destination can be entered with either account first, so it must re-sort its two locks by the global order before it locks — otherwise two opposite transfers replay 5.1\u2019s pthread echo inside a bank. Every other door charges physics or starvation; this one charges obedience, which is why it is the door the industry actually uses.' },
  { kind: 'table', caption: 'The four prevention doors — each breaks one necessary condition of 5.1, and each posts a price.', head: ['Condition broken', 'The protocol', 'The price posted'], rows: [
    ['Mutual exclusion', 'make the resource shareable — read-only data, shared datasets', 'sharability is the resource\u2019s own property — a mutex, a printer, one writer of a row, all stay exclusive'],
    ['Hold and wait', 'request everything before running, or ask only while holding nothing', 'units allocated but unused for whole runs; a process needing popular units can starve'],
    ['No preemption', 'repossess: preempt all holdings when a process must wait, or take from waiters first', 'only preemptible state qualifies — CPU, memory pages, transactions — never locks or printers'],
    ['Circular wait', 'one total order on resource types; acquire upward only, release to descend', 'global discipline on every process; dynamic acquisitions must re-sort before locking'],
  ] },

  { kind: 'heading', text: 'Avoidance: The State Space and the Maximum Claim' },
  { kind: 'para', text: 'Prevention legislates the shape of asking; avoidance interrogates each ask. To judge a request by its future, the system needs foreknowledge, and the simplest useful model demands exactly one promise from every process: before it begins, it declares the maximum number of instances of each resource class it may ever need at once — its maximum claim, which may not exceed the system\u2019s totals. With the claims banked, the whole resource system becomes arithmetic: the resource-allocation state is defined by the number of available and allocated resources together with every process\u2019s maximum demand. A deadlock-avoidance algorithm examines that state dynamically, at every request, to guarantee the system can never wander into a corner. It does not break the conditions; it refuses to fund them.' },
  { kind: 'para', text: 'The unit of judgment is the safe sequence: an ordering of all processes such that each process\u2019s remaining requests can be satisfied by what is free right now plus everything held by the processes earlier in the order. If such an order exists, the state is safe; if none exists, the state is unsafe. Read the definition contractually rather than clairvoyantly — nobody is predicting what processes will do. A safe sequence is a proof that even if every process runs to its declared worst case, there is still an order in which all of them finish and return their units: each process, at its turn, can be granted its full remaining claim out of the pool plus the inheritances of everyone before it.' },
  { kind: 'callout', tone: 'definition', title: 'Safe and unsafe states', text: 'A system is in a safe state if there exists a safe sequence — an order in which every process can be granted its whole remaining claim, run to completion, and release everything, using only current availability plus the holdings of processes earlier in the order. A state with no safe sequence is unsafe. The banker\u2019s only rule of grant: an available request is granted precisely when the state that would result is still safe.' },
  { kind: 'para', text: 'Now the honest sentence most students never hear: an unsafe state is not a deadlock. Every deadlocked state is unsafe — a frozen set admits no finishing order — but an unsafe state may never deadlock at all; whether it does depends on what the processes actually request next. The regions nest like map insets: the safe region sits inside the unsafe region, and the deadlock region sits inside the unsafe region too, never touching the safe one. While the state is safe, the operating system holds the wheel — it can always keep the system safe by refusing the grants that would leave. The moment the state turns unsafe, the wheel passes to the processes: the system can no longer prevent threads from requesting their way into a deadlock. Avoidance is the policy of never letting go of that wheel, and its rule of grant is a single sentence: a request for available units is granted exactly when the resulting state would still be safe. Note what that concedes — a thread asking for units that are sitting free may still be told to wait, so utilization can be lower than an unguarded system\u2019s. The banker is not optimizing throughput; it is purchasing a guarantee.' },
  { kind: 'para', text: 'When every resource class has a single instance, avoidance can run directly on 5.2\u2019s graph. Before a process starts, it posts its claims as claim edges — dashed arrows meaning \u201cmay request in the future\u201d; a request converts a claim edge into a request edge, and a release converts the assignment edge back into a claim. The rule of grant is 5.2\u2019s verdict exactly — convert the request edge to an assignment only if no cycle forms, a check costing order $n^{2}$ in the number of processes. The Banker\u2019s algorithm exists for the case 5.2 left honest but unresolved: multiple instances per class, where a cycle is necessary but not sufficient, and the shape of the graph alone cannot rule. There the judgment must be arithmetic.' },
  { kind: 'terms', items: [
    { term: 'deadlock prevention', def: 'static protocols that make at least one of the four necessary conditions impossible to hold, by constraining how requests may be made.' },
    { term: 'deadlock avoidance', def: 'the dynamic policy of granting each request only when the resulting resource-allocation state remains safe, using maximum claims declared in advance.' },
    { term: 'maximum claim', def: 'the most instances of each resource class a process declares it may ever need at once; the ceiling the banker holds every request against.' },
    { term: 'resource-allocation state', def: 'the complete arithmetic picture: the available vector, the allocation matrix, and every process\u2019s maximum claim.' },
    { term: 'safe sequence', def: 'an order of all processes in which each one\u2019s remaining claim is coverable by current availability plus the holdings of processes earlier in the order.' },
    { term: 'safe state', def: 'a state in which at least one safe sequence exists; the operating system can still guarantee that every process finishes.' },
    { term: 'unsafe state', def: 'a state with no safe sequence; deadlock becomes possible — not certain — and control has passed from the system to the processes.' },
    { term: 'claim edge', def: 'the dashed graph edge by which a process declares it may request a single-instance resource in the future.' },
    { term: 'Banker\u2019s algorithm', def: 'the avoidance algorithm for multiple instances per class: maintain the claim tables, and test every request by a pretend-grant followed by a safety walk.' },
  ] },

  { kind: 'heading', text: 'The Safety Walk, Worked on Our Own Ledger' },
  { kind: 'para', text: 'Now the engine room, and from here to the end of the seat every number comes from one ledger — ours, not the classic text\u2019s; the shape of the algorithm is the book\u2019s, the arithmetic is this book\u2019s own. Five processes, P0 through P4, share three resource classes: class A with 9 instances, class B with 4, class C with 7 — the system total is (9,4,7). Each process has declared its maximum claim; each currently holds an allocation. The banker\u2019s desk carries four tables: the allocation matrix, what each process holds now; the maximum-claim matrix, what each promised it might need; the need matrix, the unspent part of each promise; and the available vector, the vault.' },
  { kind: 'figure', caption: 'The banker\u2019s desk for our ledger: allocation, maximum claim and need for P0 through P4 over classes A (9), B (4), C (7), with the vault\u2019s arithmetic — total (9,4,7) minus the (5,3,5) actually held leaves (4,1,2) available. Need is computed row by row as claim minus allocation.', svg: os53LedgerDeskSvg() },
  { kind: 'table', caption: 'The whole ledger in one view — allocation, declared claim, and need per process; the need column is claim minus allocation, row by row.', head: ['Process', 'Allocation (A·B·C)', 'Maximum claim (A·B·C)', 'Need (A·B·C)'], rows: [
    ['P0', '(1,0,1)', '(3,2,2)', '(2,2,1)'],
    ['P1', '(2,1,0)', '(4,1,3)', '(2,0,3)'],
    ['P2', '(1,1,2)', '(6,2,4)', '(5,1,2)'],
    ['P3', '(0,1,1)', '(2,2,2)', '(2,1,1)'],
    ['P4', '(1,0,1)', '(4,2,3)', '(3,2,2)'],
  ] },
  { kind: 'table', caption: 'The vault is a subtraction, not a measurement: total minus everything held.', head: ['System total (A·B·C)', 'Σ allocation — held', 'Available — free'], rows: [
    ['(9,4,7)', '(5,3,5)', '(4,1,2)'],
  ] },
  { kind: 'formula', name: 'The need law', latex: '\\mathrm{Need}_i = \\mathrm{Max}_i - \\mathrm{Allocation}_i', note: 'row by row: the unspent part of each promise — the banker\u2019s most-drilled one-liner.' },
  { kind: 'formula', name: 'The vault law', latex: '\\mathrm{Available} = \\mathrm{Total} - \\sum_i \\mathrm{Allocation}_i', note: 'for our ledger: (9,4,7) − (5,3,5) = (4,1,2), the pool the banker may lend from.' },
  { kind: 'formula', name: 'The comparison law', latex: 'X \\le Y \\iff X[j] \\le Y[j] \\text{ for every class } j', note: 'vectors compare coordinate by coordinate — one failing column refuses the whole row.' },
  { kind: 'callout', tone: 'historical', title: 'Why \u201cbanker\u201d?', text: 'The name is the metaphor taken literally. The algorithm could run a banking system\u2019s loan desk: it ensures the bank never hands out its available cash in a way that leaves it unable to satisfy the needs of all its customers. The processes are customers, the resource instances are cash, the maximum claim is each customer\u2019s credit line, and the safety walk is the manager\u2019s end-of-day drill — is there an order in which every customer can be paid in full? When your ledger\u2019s B column has only four instances in existence, you are that small-town banker, and the drill below is your afternoon.' },
  { kind: 'example', title: 'Illustration 1. Computing the need table and the vault.', steps: [
    'Take the declared claims and the current holdings: P0 holds (1,0,1) against a claim of (3,2,2); P1 holds (2,1,0) against (4,1,3); P2 holds (1,1,2) against (6,2,4); P3 holds (0,1,1) against (2,2,2); P4 holds (1,0,1) against (4,2,3).',
    'Now subtract row by row, claim minus allocation. So, P0: $(3,2,2)-(1,0,1)=(2,2,1)$.',
    'P1: $(4,1,3)-(2,1,0)=(2,0,3)$ — note the zero in the B column: P1\u2019s promise never touches B again.',
    'P2: $(6,2,4)-(1,1,2)=(5,1,2)$ — the biggest appetite at the table, five more instances of A.',
    'Now P3: $(2,2,2)-(0,1,1)=(2,1,1)$; and P4: $(4,2,3)-(1,0,1)=(3,2,2)$.',
    'Check the vault: the allocation columns sum to $(5,3,5)$, and $(9,4,7)-(5,3,5)=(4,1,2)$.',
    'Hence the need table is P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2), and the vault holds (4,1,2).',
  ], answer: 'Need rows: P0 (2,2,1) · P1 (2,0,3) · P2 (5,1,2) · P3 (2,1,1) · P4 (3,2,2); Available (4,1,2).' },
  { kind: 'para', text: 'One convention before the walk, because every verdict in this seat turns on it: vectors compare coordinate by coordinate. $X \\le Y$ means $X$\u2019s entry is at most $Y$\u2019s in every class simultaneously — a single failing column refuses the whole row. Keep an eye on the B column throughout: with only 4 instances in existence, it is the scarce currency of this economy. The safety walk itself is a greedy drill over two registers: a work vector, which starts equal to the available vector and grows as processes finish and return everything they hold, and one finish flag per process, false for all at the start.' },
  { kind: 'algorithm', title: 'The safety algorithm (the walk)', lines: [
    { code: 'Work ← Available ;  Finish[i] ← false for every process', note: 'the walk starts from the vault; nobody has finished yet' },
    { code: 'find i with Finish[i] = false and Need[i] ≤ Work', note: 'a process whose whole remaining claim fits in Work' },
    { code: 'if no such i exists → go to the final test', note: 'the scan stalls: either everyone finished, or nobody fits' },
    { code: 'Work ← Work + Allocation[i] ;  Finish[i] ← true', note: 'i runs to completion and returns everything it holds' },
    { code: 'repeat the search until no eligible process remains', note: 'each pass converts one process into returned units' },
    { code: 'safe iff every Finish[i] = true', note: 'if any flag is still false, no safe sequence exists — unsafe' },
  ], note: 'each pass rescans up to n rows of m numbers and there may be n passes: order m × n² work (n processes, m classes).' },
  { kind: 'para', text: 'Run the scan on our ledger and its first discovery is the seat\u2019s first examination fact: P3 is the only possible opening. Each of the other four is refused by exactly one coordinate — P0 by the B column (2 wanted, 1 held), P1 by the C column (3 wanted, 2 held), P2 by the A column (5 wanted, 4 held), P4 by the B column again (2 wanted, 1 held) — a tidy demonstration that eligibility is coordinate-wise, never a matter of appetite or size. P2 holds the joint-largest allocation at the table and is the least eligible process in the room: what matters is the gap between promise and holding, not the holding itself.' },
  { kind: 'example', title: 'Illustration 2. The safety walk, step by step.', steps: [
    'Take Work $= (4,1,2)$ — the vault — with every process unfinished.',
    'Check who can go first. P0 needs $(2,2,1)$: the B column asks 2 where Work holds 1 — refused. P1 needs $(2,0,3)$: the C column asks 3 where 2 remain — refused. P2 needs $(5,1,2)$: the A column asks 5 where 4 remain — refused. P4 needs $(3,2,2)$: B again, 2 asked where 1 remains — refused.',
    'So, only P3\u2019s need $(2,1,1)$ fits inside $(4,1,2)$ coordinate by coordinate. P3 is the only legal first move — and a full enumeration agrees: all 18 safe sequences of this state open with P3.',
    'Now run P3 to completion: grant it its need, let it finish, and take back everything it holds, $(0,1,1)$. Work becomes $(4,1,2)+(0,1,1)=(4,2,3)$.',
    'Continue in index order among the eligible. P0: $(2,2,1)\\le(4,2,3)$ — granted; Work $=(4,2,3)+(1,0,1)=(5,2,4)$.',
    'Now P1: $(2,0,3)\\le(5,2,4)$ — granted; Work $=(5,2,4)+(2,1,0)=(7,3,4)$.',
    'Now P2: $(5,1,2)\\le(7,3,4)$ — granted; Work $=(7,3,4)+(1,1,2)=(8,4,6)$.',
    'Now P4: $(3,2,2)\\le(8,4,6)$ — granted; Work $=(8,4,6)+(1,0,1)=(9,4,7)$.',
    'Check the end: $(9,4,7)$ is the whole system — every instance of every class is back on the desk. Hence the state is safe, and one witness is the sequence $\\langle P3, P0, P1, P2, P4\\rangle$.',
  ], answer: 'safe — witness $\\langle P3, P0, P1, P2, P4\\rangle$, Work climbing from (4,1,2) to (9,4,7).' },
  { kind: 'table', caption: 'The same walk as a table: each step admits one process, and its finish returns its whole allocation to Work.', head: ['Step', 'Admits', 'Need (A·B·C)', 'Work before', 'Returns', 'Work after'], rows: [
    ['1', 'P3', '(2,1,1)', '(4,1,2)', '(0,1,1)', '(4,2,3)'],
    ['2', 'P0', '(2,2,1)', '(4,2,3)', '(1,0,1)', '(5,2,4)'],
    ['3', 'P1', '(2,0,3)', '(5,2,4)', '(2,1,0)', '(7,3,4)'],
    ['4', 'P2', '(5,1,2)', '(7,3,4)', '(1,1,2)', '(8,4,6)'],
    ['5', 'P4', '(3,2,2)', '(8,4,6)', '(1,0,1)', '(9,4,7)'],
  ] },
  { kind: 'figure', caption: 'The same safe sequence as a staircase: Work starts at the vault (4,1,2) and grows by each finisher\u2019s returned allocation — (0,1,1), (1,0,1), (2,1,0), (1,1,2), (1,0,1) — until it equals the system totals (9,4,7). Every one of the 18 safe sequences opens with P3, the only process whose need fits the vault.', svg: os53WorkWalkSvg() },
  { kind: 'para', text: 'The walk also has a price tag, and it is worth reading now because the next section pays it on every request. Each pass of the scan rescans every unfinished row, giving work of order $m \\times n^{2}$ for $n$ processes and $m$ resource classes — and avoidance reruns the walk each time a request clears its pre-checks. The count of witnesses is instructive too: this state has exactly 18 safe sequences, every single one opening with P3, because the vault\u2019s shape leaves no other first move. Exactness is not free, and the close of this lesson will total the bill.' },
  { kind: 'callout', tone: 'insight', title: 'The walk is a proof, not a schedule', text: 'The safe sequence is not a commitment to run P3 first; nothing in the machine enforces the order. It is a certificate: if every process suddenly demanded its full remaining claim, this order would still let everyone finish. That is why the walk hands each process its whole need before letting it \u201cfinish\u201d — it simulates the worst case, never predicting the real one. Examination halls love the distinction: \u201cfind a safe sequence\u201d asks for any witness, never the schedule.' },
]

// ==================== seat 53 — part-os53-b.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 5.3 — figure builder (part B): the unsafe-witness panel.        */
/* Self-contained; no imports beyond the types.                        */
/* ------------------------------------------------------------------ */

function os53UnsafeWitnessSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const box = (y: number, h: number, stroke: string, sw: number) =>
    `<rect x="24" y="${y}" width="332" height="${h}" rx="8" fill="#fef3c7" stroke="${stroke}" stroke-width="${sw}"/>`
  const badge = (y: number) =>
    `<rect x="288" y="${y + 6}" width="48" height="18" rx="4" fill="#16a34a"/><text x="312" y="${y + 19}" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">PASS</text>`
  return `<svg viewBox="0 0 720 424" role="img" aria-label="The unsafe witness: P0 requests (2,1,1); the request passes the claim check against need (2,2,1) and the shelf check against the vault (4,1,2), but the pretend-grant drains the last B, the vault falls to (2,0,1), no need row fits, zero safe sequences exist, so the banker rolls the grant back and P0 waits." font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="28" font-size="14" font-weight="bold" fill="#166534" text-anchor="middle" ${halo}>THE UNSAFE WITNESS — P0 requests (2,1,1) and must wait</text>
    <text x="360" y="48" font-size="12.5" fill="#0d9488" text-anchor="middle" ${halo}>both pre-checks pass — the grant is affordable — yet safety is not affordability</text>
    ${box(64, 58, '#16a34a', 1.5)}
    <text x="36" y="86" font-size="12.5" font-weight="bold" fill="#166534" ${halo}>CHECK 1 · (2,1,1) ≤ Need P0 (2,2,1)</text>
    <text x="36" y="106" font-size="12" fill="#0f766e" ${halo}>PASS — P0 stays inside its declared claim</text>
    ${badge(64)}
    ${box(130, 58, '#16a34a', 1.5)}
    <text x="36" y="152" font-size="12.5" font-weight="bold" fill="#166534" ${halo}>CHECK 2 · (2,1,1) ≤ Available (4,1,2)</text>
    <text x="36" y="172" font-size="12" fill="#0f766e" ${halo}>PASS — the shelf holds the units</text>
    ${badge(130)}
    ${box(196, 138, '#ea580c', 1.8)}
    <text x="36" y="218" font-size="12.5" font-weight="bold" fill="#166534" ${halo}>CHECK 3 · pretend-grant, then walk the state</text>
    <text x="36" y="238" font-size="12" fill="#0f766e" ${halo}>Available (4,1,2) − (2,1,1) = (2,0,1)</text>
    <text x="36" y="258" font-size="12" fill="#166534" ${halo}>P0 (0,1,0) <tspan fill="#dc2626">✗ no B</tspan> · P3 (2,1,1) <tspan fill="#dc2626">✗ no B</tspan></text>
    <text x="36" y="276" font-size="12" fill="#166534" ${halo}>P2 (5,1,2) <tspan fill="#dc2626">✗ no A</tspan> · P4 (3,2,2) <tspan fill="#dc2626">✗ no A, no B</tspan></text>
    <text x="36" y="294" font-size="12" fill="#166534" ${halo}>P1 (2,0,3) <tspan fill="#dc2626">✗ no C</tspan> — the only row wanting no B</text>
    <text x="36" y="322" font-size="12.5" font-weight="bold" fill="#dc2626" ${halo}>no need row fits (2,0,1) — zero safe sequences</text>
    <rect x="380" y="64" width="316" height="190" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
    <text x="538" y="88" font-size="12.5" font-weight="bold" fill="#166534" text-anchor="middle" ${halo}>THE LAST B</text>
    <text x="538" y="106" font-size="12" fill="#0f766e" text-anchor="middle" ${halo}>4 exist · 3 allocated · 1 free</text>
    <rect x="466" y="118" width="30" height="30" fill="#d97706"/>
    <rect x="504" y="118" width="30" height="30" fill="#d97706"/>
    <rect x="542" y="118" width="30" height="30" fill="#d97706"/>
    <rect x="580" y="118" width="30" height="30" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
    <line x1="583" y1="121" x2="607" y2="145" stroke="#dc2626" stroke-width="2"/>
    <line x1="607" y1="121" x2="583" y2="145" stroke="#dc2626" stroke-width="2"/>
    <text x="481" y="162" font-size="12" fill="#d97706" text-anchor="middle" ${halo}>held</text>
    <text x="519" y="162" font-size="12" fill="#d97706" text-anchor="middle" ${halo}>held</text>
    <text x="557" y="162" font-size="12" fill="#d97706" text-anchor="middle" ${halo}>held</text>
    <text x="595" y="162" font-size="12" font-weight="bold" fill="#16a34a" text-anchor="middle" ${halo}>free</text>
    <text x="538" y="182" font-size="12" fill="#dc2626" text-anchor="middle" ${halo}>the request takes the last free B → 0 remain</text>
    <text x="538" y="202" font-size="12" fill="#166534" text-anchor="middle" ${halo}>B = 0, yet P0, P2, P3, P4 still want a B</text>
    <text x="538" y="220" font-size="12" fill="#0f766e" text-anchor="middle" ${halo}>P1 wants no B — but 3 C where 1 remains</text>
    <rect x="380" y="266" width="316" height="58" rx="10" fill="#ffedd5" stroke="#dc2626" stroke-width="2"/>
    <text x="538" y="290" font-size="15" font-weight="bold" fill="#dc2626" text-anchor="middle" ${halo}>UNSAFE</text>
    <text x="538" y="310" font-size="12" fill="#166534" text-anchor="middle" ${halo}>the grant is refused; the tables roll back</text>
    <line x1="538" y1="326" x2="538" y2="340" stroke="#d97706" stroke-width="1.8"/>
    <polygon points="538,346 534,338 542,338" fill="#d97706"/>
    <rect x="24" y="348" width="672" height="60" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="360" y="370" font-size="12.5" font-weight="bold" fill="#166534" text-anchor="middle" ${halo}>ROLLBACK — Available (4,1,2), Allocation P0 (1,0,1), Need P0 (2,2,1): all restored</text>
    <text x="360" y="390" font-size="12" fill="#0f766e" text-anchor="middle" ${halo}>the refusal costs nothing — the state is exactly the one it started in; P0 waits</text>
  </svg>`
}

export const blocks53b: Block[] = [
  { kind: 'heading', text: 'The Resource-Request Protocol: Three Checks and a Rollback' },
  { kind: 'para', text: 'The safety walk answers one question: is this state safe? The resource-request protocol answers the question the system actually faces at run time: may this particular request be granted now? The two are one algorithm — the protocol is the walk wrapped in bookkeeping — but the wrapper is where students lose examination marks and where real bankers earn their keep. When process Pi hands in a request vector, the banker runs three checks in strict order, and each check asks a different question: legality, affordability, and safety.' },
  { kind: 'list', marker: 'decimal', items: [
    'Check the promise: is Request ≤ Need? If not, raise an error condition — the process has exceeded its declared maximum claim. This is not a wait and not a polite refusal; the contract itself is broken, and the banker will not pretend otherwise.',
    'Check the shelf: is Request ≤ Available? If not, the process must wait — the units are simply not free. This is ordinary shortage; no danger has been demonstrated yet.',
    'Check the future: pretend to grant — subtract the request from Available, add it to Allocation, subtract it from Need — and run the safety walk on the pretend state. If the pretend state is safe, keep the grant; if it is unsafe, restore the old state and make the process wait.',
  ] },
  { kind: 'algorithm', title: 'The resource-request protocol (the banker\u2019s three checks)', lines: [
    { code: 'check 1: Request[i] ≤ Need[i] ? — else raise ERROR', note: 'the process promised this ceiling; asking more breaks the contract' },
    { code: 'check 2: Request[i] ≤ Available ? — else WAIT', note: 'ordinary shortage — the shelf cannot fill the request yet' },
    { code: 'pretend-grant: Available −= Request[i] ; Allocation[i] += Request[i] ; Need[i] −= Request[i]', note: 'bookkeeping only — nothing has physically moved yet' },
    { code: 'run the safety walk on the pretend state', note: 'could every process still finish from here?' },
    { code: 'safe → keep the grant ; unsafe → restore the old state, WAIT', note: 'the rollback returns the tables to exactly where they were' },
  ], note: 'the verdict vocabulary matters: a failed check 1 is an error, a failed check 2 is a wait, a failed check 3 is a wait — three different fates for three different findings.' },
  { kind: 'para', text: 'The subtlety deserves its own margin note: passing checks 1 and 2 proves only that the request is legal and affordable — the promise covers it, and the shelf holds it. Check 3 asks a different question entirely: would the system still be able to finish everyone after paying? A request can sail through both pre-checks and still be refused, because affordability is not safety. Our ledger now produces the cleanest such witness you will meet in any examination hall — a request that is legal, honest, payable, and refused anyway.' },
  { kind: 'example', title: 'Illustration 3. The request that must be refused.', steps: [
    'Take P0\u2019s request: $(2,1,1)$.',
    'Check 1 — the promise: $(2,1,1)\\le(2,2,1)$, P0\u2019s need. Coordinate by coordinate: 2 ≤ 2, 1 ≤ 2, 1 ≤ 1. Pass — P0 stays inside its claim.',
    'Check 2 — the shelf: $(2,1,1)\\le(4,1,2)$, the vault. Pass — the units exist and are free right now.',
    'Now the pretend-grant. Available: $(4,1,2)-(2,1,1)=(2,0,1)$. Allocation P0: $(1,0,1)+(2,1,1)=(3,1,2)$. Need P0: $(2,2,1)-(2,1,1)=(0,1,0)$.',
    'Check the walk on the pretend state, Work $=(2,0,1)$. P0\u2019s own remaining need is $(0,1,0)$: one B, and zero B remain. P1 needs $(2,0,3)$: A and B fit exactly, but the C column asks 3 where 1 remains. P2 needs $(5,1,2)$: 5 A where 2 remain. P3 needs $(2,1,1)$: one B where zero remain. P4 needs $(3,2,2)$: three A and two B where two A and zero B remain.',
    'So, not one row fits $(2,0,1)$: Work never grows, no process can finish, and the enumeration returns zero safe sequences. The pretend state is unsafe.',
    'Hence the banker rolls back: Available, P0\u2019s allocation, and P0\u2019s need return to their pre-request values, and P0 waits. The system state is exactly the one it started in — nothing was lost by the refusal.',
  ], answer: 'refused — legal and affordable, but the pretend-grant leaves zero safe sequences; P0 waits, the grant is rolled back.' },
  { kind: 'table', caption: 'The pretend state after granting P0\u2019s (2,1,1): the vault holds (2,0,1), and every need row is refused by at least one column.', head: ['Process', 'Allocation after', 'Need after', 'Refused by the vault (2,0,1)'], rows: [
    ['P0', '(3,1,2)', '(0,1,0)', 'wants 1 B — 0 remain'],
    ['P1', '(2,1,0)', '(2,0,3)', 'wants 3 C — 1 remains'],
    ['P2', '(1,1,2)', '(5,1,2)', 'wants 5 A — 2 remain'],
    ['P3', '(0,1,1)', '(2,1,1)', 'wants 1 B — 0 remain'],
    ['P4', '(1,0,1)', '(3,2,2)', 'wants 3 A and 2 B — 2 A and 0 B remain'],
  ] },
  { kind: 'figure', caption: 'The unsafe witness end to end: P0\u2019s request (2,1,1) passes the promise check against its need (2,2,1) and the shelf check against the vault (4,1,2) — but the pretend-grant drains the last B, the vault falls to (2,0,1), no need row fits, and zero safe sequences exist. The banker undoes the grant, restores (4,1,2), and P0 waits.', svg: os53UnsafeWitnessSvg() },
  { kind: 'para', text: 'Read the anatomy of the refusal, because it is the B column\u2019s story from start to finish. Class B has four instances in existence; three are already allocated; the request takes the fourth, and the vault\u2019s B falls to zero. Four of the five need rows want at least one B — P0 one, P2 one, P3 one, P4 two — and the fifth, P1\u2019s (2,0,3), asks for no B at all but is refused by the C column instead: it wants 3 C where the pretend vault holds 1. Scarcity, not malice, closes every door at once. A single coordinate — the zero in the vault\u2019s B position — is the whole verdict, which is the comparison law of the last section doing its worst work.' },
  { kind: 'para', text: 'Now the sentence this witness was built to teach: the pretend state was unsafe, but it was not deadlocked. No process was blocked — all five were running with claims outstanding, and had they released amicably instead of demanding up to their promises, no deadlock would ever have formed. An unsafe state has surrendered the wheel; the deadlock region is a further step the processes might never take. Connect this to 5.2\u2019s honesty: with multiple instances per class, a cycle in the resource-allocation graph is a warning, not a verdict — and the banker\u2019s arithmetic is the exact test the graph cannot supply. The refusal happened precisely because, in the pretend state, there exists a future of legal, claim-respecting requests that ends in 5.1\u2019s frozen set. The banker does not gamble on that future not arriving.' },
  { kind: 'para', text: 'Notice, too, what the banker did not do. It did not seize anything, reorder anything, or break any of the four conditions — all four may hold simultaneously in our ledger\u2019s state, and the banker leaves every one of them intact. Avoidance is not prevention\u2019s fifth door; it is the doorman. It keeps the system inside the safe region by declining the one step that would exit, and in exchange it accepts the awkward truth of its office: an affordable request, from a promise-keeping process, can still be told to wait. P0\u2019s request was legal, honest, and payable — and refused anyway.' },
  { kind: 'para', text: 'The wait is not a sentence; it is a queue position. When some other process finishes and returns its units, the vault refills, and P0\u2019s request can be reheard — the three checks run again on the new arithmetic, and a request refused today may be granted a moment from now. That is the practical meaning of the avoidance family: the system stays safe not by breaking the deadlock conditions but by rationing entry into the states where they could close. The price, as the closing section will tally, is bookkeeping — claims declared in advance, and a safety walk re-run on every request that clears both pre-checks.' },
  { kind: 'callout', tone: 'warn', title: 'The two verdicts examiners love to conflate', text: 'Unsafe is not deadlocked. Unsafe means no safe sequence exists — a fact about the worst case; deadlocked means a set of processes is blocked forever right now — a fact about the present. The pretend state of Illustration 3 was unsafe and nothing more. And the rollback is real bookkeeping, not theater: the pretend-grant touches only the banker\u2019s tables, and a refusal restores them exactly, so a refused process has lost nothing but time. A waiting process is not a deadlocked process — 5.1\u2019s starvation-versus-deadlock distinction rides again.' },
]

// ==================== seat 53 — part-os53-c.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 5.3 — figure builders (part C): the prevention-cost quadrant    */
/* and the safe/unsafe/deadlock state map — both used as solution        */
/* figures inside the exercises. Self-contained; no cross-imports.      */
/* ------------------------------------------------------------------ */

function os53PreventionQuadrantSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const panels = [
    {
      x: 24, y: 64, fill: '#fef3c7', title: 'BREAK MUTUAL EXCLUSION — share it',
      cure: ['cure: read-only data, shared datasets —', 'many holders at once, nobody waits'],
      price: ['price: sharability is the resource\u2019s', 'property — a mutex, a printer, one writer'],
      chip: 'LIMITED BY THE RESOURCE', chipFill: '#ea580c', chipW: 176,
    },
    {
      x: 376, y: 64, fill: '#ffedd5', title: 'BREAK HOLD-AND-WAIT — one atomic ask',
      cure: ['cure: request every unit before you run,', 'or ask only while holding nothing'],
      price: ['price: units sit allocated but unused;', 'popular wants can starve a process'],
      chip: 'IDLE UNITS · STARVATION', chipFill: '#ea580c', chipW: 176,
    },
    {
      x: 24, y: 252, fill: '#ffedd5', title: 'BREAK NO-PREEMPTION — repossess',
      cure: ['cure: a waiter loses its holdings — or a', 'waiting holder is preempted first'],
      price: ['price: only preemptible state — CPU,', 'memory, transactions; never locks'],
      chip: 'PREEMPTIBLE STATE ONLY', chipFill: '#ea580c', chipW: 184,
    },
    {
      x: 376, y: 252, fill: '#fef3c7', title: 'BREAK CIRCULAR WAIT — the staircase',
      cure: ['cure: one total order on resource types;', 'everyone acquires upward, releases to fall'],
      price: ['price: global discipline — every process', 'must obey; dynamic asks must re-sort'],
      chip: 'THE AFFORDABLE ONE', chipFill: '#16a34a', chipW: 160,
    },
  ]
  let body = ''
  for (const p of panels) {
    body += `
    <rect x="${p.x}" y="${p.y}" width="336" height="172" rx="10" fill="${p.fill}" stroke="#16a34a" stroke-width="1.5"/>
    <text x="${p.x + 16}" y="${p.y + 24}" font-size="12.5" font-weight="bold" fill="#166534" ${halo}>${p.title}</text>
    <text x="${p.x + 16}" y="${p.y + 48}" font-size="12" fill="#0f766e" ${halo}>${p.cure[0]}</text>
    <text x="${p.x + 16}" y="${p.y + 65}" font-size="12" fill="#0f766e" ${halo}>${p.cure[1]}</text>
    <text x="${p.x + 16}" y="${p.y + 89}" font-size="12" fill="#d97706" ${halo}>${p.price[0]}</text>
    <text x="${p.x + 16}" y="${p.y + 106}" font-size="12" fill="#d97706" ${halo}>${p.price[1]}</text>
    <rect x="${p.x + 16}" y="${p.y + 124}" width="${p.chipW}" height="24" rx="12" fill="${p.chipFill}"/>
    <text x="${p.x + 16 + p.chipW / 2}" y="${p.y + 140}" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">${p.chip}</text>`
  }
  return `<svg viewBox="0 0 720 470" role="img" aria-label="The four prevention doors as a price quadrant: breaking mutual exclusion is limited by the resource itself; breaking hold and wait with the all-or-nothing request costs idle units and starvation; breaking no preemption fits only preemptible state such as CPU, memory and transactions; breaking circular wait with the total-order staircase is the affordable one, costing only discipline." font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="30" font-size="14" font-weight="bold" fill="#166534" text-anchor="middle" ${halo}>PREVENTION, PRICED — four doors, four bills</text>
    <text x="360" y="50" font-size="12.5" fill="#0d9488" text-anchor="middle" ${halo}>break any one of 5.1\u2019s four conditions and the deadlock cannot form — the question is the bill</text>
    ${body}
    <text x="360" y="452" font-size="12" fill="#0d9488" text-anchor="middle" ${halo}>the staircase is 5.1\u2019s pthread cure generalised — both threads climb A before B, and the loop cannot close</text>
  </svg>`
}

function os53StateSpaceSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  return `<svg viewBox="0 0 720 424" role="img" aria-label="The state map: a safe region inside a larger unsafe region, with a deadlock core at the rim of the unsafe region. Our ledger sits safe with available (4,1,2); the refused pretend state (2,0,1) sits unsafe but not deadlocked, with a rollback arrow showing the banker refusing to leave the safe region." font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="28" font-size="14" font-weight="bold" fill="#166534" text-anchor="middle" ${halo}>THE STATE MAP — safe inside, unsafe around it, deadlock at the rim</text>
    <text x="360" y="48" font-size="12.5" fill="#0d9488" text-anchor="middle" ${halo}>where our ledger lives, where the pretend state sat — and why unsafe is not deadlock</text>
    <rect x="50" y="68" width="620" height="310" rx="22" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
    <text x="70" y="96" font-size="13.5" font-weight="bold" fill="#ea580c" ${halo}>UNSAFE — no safe sequence exists; the processes hold the wheel</text>
    <rect x="80" y="120" width="280" height="200" rx="16" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
    <text x="100" y="148" font-size="15" font-weight="bold" fill="#166534" ${halo}>SAFE</text>
    <text x="100" y="170" font-size="12" fill="#0f766e" ${halo}>a safe sequence exists —</text>
    <text x="100" y="187" font-size="12" fill="#0f766e" ${halo}>the OS holds the wheel</text>
    <circle cx="112" cy="224" r="5" fill="#16a34a"/>
    <text x="124" y="228" font-size="12" fill="#166534" ${halo}>our ledger: Available (4,1,2)</text>
    <text x="124" y="245" font-size="12" fill="#0f766e" ${halo}>the walk ends at (9,4,7)</text>
    <rect x="470" y="150" width="160" height="110" rx="14" fill="#dc2626" fill-opacity="0.12" stroke="#dc2626" stroke-width="2"/>
    <text x="550" y="186" font-size="14" font-weight="bold" fill="#dc2626" text-anchor="middle" ${halo}>DEADLOCK</text>
    <text x="550" y="206" font-size="12" fill="#dc2626" text-anchor="middle" ${halo}>a frozen set</text>
    <text x="550" y="223" font-size="12" fill="#dc2626" text-anchor="middle" ${halo}>nobody proceeds</text>
    <path d="M 413 295 Q 388 244 368 158" fill="none" stroke="#d97706" stroke-width="1.8"/>
    <polygon points="366,150 374,156 371,163" fill="#d97706"/>
    <text x="415" y="222" font-size="12" font-weight="bold" fill="#d97706" text-anchor="middle" ${halo}>rolled back</text>
    <circle cx="420" cy="302" r="6" fill="#dc2626"/>
    <text x="420" y="334" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle" ${halo}>the pretend state: (2,0,1)</text>
    <text x="420" y="351" font-size="12" fill="#166534" text-anchor="middle" ${halo}>unsafe — yet not deadlocked</text>
    <text x="240" y="356" font-size="13" font-weight="bold" fill="#166534" text-anchor="middle" ${halo}>unsafe ≠ deadlock</text>
    <text x="240" y="373" font-size="12" fill="#0f766e" text-anchor="middle" ${halo}>the ring may still deadlock — it has not yet</text>
    <text x="360" y="404" font-size="12" fill="#0d9488" text-anchor="middle" ${halo}>the banker\u2019s rule: grant only what keeps the state inside the safe region</text>
  </svg>`
}

export const blocks53c: Block[] = [
  { kind: 'heading', text: 'Both Families on the Table — and the Honest Price of Avoidance' },
  { kind: 'para', text: 'Stand back, and the ward rounds make one ward. Prevention and avoidance purchase the same guarantee — the system will not enter a deadlocked state — but they pay in different currencies, and they fail in different ways. Prevention is blind law: it rules on the shape of every request before hearing any numbers, so it never needs a ledger, but it also cannot distinguish a harmless request from a fatal one, and its only affordable door is the fourth one, whose price is discipline. Avoidance is judged mercy: it hears each request, consults the tables, and refuses exactly the requests that would exit the safe region — nothing more, nothing less.' },
  { kind: 'para', text: 'This is 5.1\u2019s four counterfactual walks, repriced as engineering. Make the resource shareable: free wherever the resource allows it, impossible where it does not. Make the asking atomic: starvation and idle warehouses. Let the system repossess: preemptible state only — never the locks where deadlocks actually live. Impose the total order: the staircase, affordable because its only bill is obedience. And the banker? It breaks none of the four conditions. In our ledger all four can hold simultaneously — the state is safe anyway, because safety is about the existence of a completion order, not the absence of cycles. Avoidance does not fight the disease\u2019s causes; it declines to fund them.' },
  { kind: 'para', text: 'Avoidance\u2019s own bill has three lines, and honesty requires reading each. The claim fiction: real workloads rarely know their ceilings in advance, and a kernel cannot extract a maximum claim from arbitrary user threads — the deepest reason Linux and Windows chose the ostrich of the opening section and delegated the discipline to developers. The computation: every request that clears both pre-checks triggers a fresh safety walk, of order $m \\times n^{2}$ for $n$ processes and $m$ classes — the standing price of never gambling. The utilization: a request can be affordable, legal, and still refused, as P0\u2019s (2,1,1) was — the banker is not optimizing throughput, it is purchasing a guarantee, and guarantees have premiums.' },
  { kind: 'list', items: [
    'the maximum-claim fiction — the foreknowledge the banker cannot live without, and most systems cannot honestly provide',
    'the safety walk per request — $m \\times n^{2}$ arithmetic re-run on every request that clears both pre-checks',
    'the refused-but-affordable request — utilization surrendered to keep the state inside the safe region',
  ] },
  { kind: 'formula', name: 'The price of every grant', latex: 'O(m \\times n^{2})', note: 'the safety walk, re-run on each request: linear in resource classes, quadratic in processes.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE and NET repeat marks — this seat\u2019s numbers, cold', text: 'The Banker\u2019s algorithm is a repeat mark on the GATE CSE operating-systems line and on the UGC NET schedule, and it always arrives as arithmetic: given allocation, maximum and totals, compute the need table and the available vector; find who can move first; produce a safe sequence; then rule on one request through the three checks. Drill our ledger until it is cold: totals (9,4,7), held (5,3,5), available (4,1,2); need rows P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2); the only first move P3; the index-order witness ⟨P3, P0, P1, P2, P4⟩ climbing Work to (9,4,7); and the verdict on P0\u2019s (2,1,1) — legal, affordable, unsafe: refused, rolled back, P0 waits. Every one of those numbers is one subtraction from the one before it.' },
  { kind: 'para', text: 'When the claims cannot be had and the staircase cannot be enforced, the third family is what remains: let the deadlock happen, then find it and clean up. That is lesson 5.4\u2019s confession — the wait-for graph walks and the victim\u2019s ledger; a detection algorithm that starts from what processes are actually requesting rather than what they promised; and the recovery census of aborting processes or preempting resources from chosen victims. Databases, whose transactions do declare their lock intents, are that family\u2019s classic tenants. And the resource classes this chapter has been pricing — memory pages and file handles among them — return in chapter 6, where virtual memory and file I/O become the customers at tables like these. One sentence closes the seat: the Banker\u2019s algorithm is a theorem wearing a green eyeshade — exact, elegant, and exactly as trustworthy as the promises it is fed.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'In our ledger, which process can the safety walk admit first, and why?',
      options: [
        'P0 — its need (2,2,1) fits inside the available vector (4,1,2)',
        'P2 — it holds the joint-largest allocation (1,1,2), so finishing it would return the most units',
        'P3 — its need (2,1,1) is the only row that fits inside (4,1,2) coordinate by coordinate',
        'Any of the five — the state is safe, so every ordering is a safe sequence',
        'P4 — its need (3,2,2) fits the vault in the A column, 3 ≤ 4',
      ],
      answer: 2,
      explain: 'Eligibility for the first move is coordinate-wise: the whole need row must fit the starting Work = Available = (4,1,2). P3\u2019s (2,1,1) fits — 2 ≤ 4, 1 ≤ 1, 1 ≤ 2 — and the full enumeration agrees: all 18 safe sequences open with P3. P0 fails on the B column, 2 wanted where 1 remains, so the first option is wrong on arithmetic. P2 fails on the A column, 5 wanted where 4 remain — and the second option\u2019s reasoning is backwards anyway: the first move is gated by need, not by allocation; what you would return matters only after you are admitted. The fourth option confuses existence with universality: a safe state guarantees some finishing order exists, not that every order works — try opening with P0 and the walk stalls at Work (4,1,2). P4 fails on the B column, 2 wanted where 1 remains, so fitting the A column alone is not enough: one failing column refuses the row.',
    },
    {
      q: 'P0 requests (2,1,1). What is the banker\u2019s verdict, and on which ground?',
      options: [
        'Grant it — (2,1,1) ≤ Available (4,1,2), so the units exist and that is all that matters',
        'Refuse it with an error — the request exceeds P0\u2019s declared maximum claim',
        'Grant it — the pretend vault (2,0,1) still covers P1\u2019s need (2,0,3)',
        'Make P0 wait — the units are not currently on the shelf',
        'Make P0 wait — the pretend-grant leaves (2,0,1) where no need row fits, so the state is unsafe and the grant rolls back',
      ],
      answer: 4,
      explain: 'Both pre-checks pass — (2,1,1) ≤ Need (2,2,1) and (2,1,1) ≤ Available (4,1,2) — but check 3 runs the safety walk on the pretend state: Available falls to (2,0,1), every need row is refused (P0 and P3 by the B column, P2 and P4 by the A column, P1 by the C column), and zero safe sequences remain. The first option stops at affordability, which is exactly the mistake check 3 exists to catch. The second option is wrong on arithmetic: 2 ≤ 2, 1 ≤ 2, 1 ≤ 1 keeps P0 inside its claim, so there is no error. The third option is wrong because (2,0,1) does not cover (2,0,3) — P1 wants 3 C where 1 remains. The fourth option is wrong because the shelf does hold the units; the shortage is not present-tense but forecast, and that is precisely what makes this refusal interesting.',
    },
    {
      q: 'Which is the honest sentence about an unsafe state?',
      options: [
        'An unsafe state is a deadlocked state — the system has frozen',
        'A safe state guarantees no deadlock even if processes exceed their declared claims',
        'An unsafe state always becomes a deadlock eventually',
        'An unsafe state has no safe sequence, but it might never deadlock — releases can still rescue it',
        'A deadlocked state can be safe if at least one process finishes',
      ],
      answer: 3,
      explain: 'Unsafe means no safe sequence exists — a statement about the worst case — while deadlock means a set of processes is blocked forever right now. Every deadlocked state is unsafe, but the converse fails: our pretend state (2,0,1) was unsafe while all five processes were still running, and had they released without demanding up to their claims, no deadlock would ever have formed — which is why the third option\u2019s \u201calways\u201d is the lie. The first option conflates the two verdicts: the deadlock region is a proper part of the unsafe region, not the whole of it. The second option overstates safety: the guarantee assumes claims are ceilings; a process exceeding its claim fails check 1 with an error, and the banker\u2019s arithmetic no longer binds it. The fifth option is doubly wrong — a deadlocked set is frozen with no finisher, and a deadlocked state is never safe.',
    },
    {
      q: 'Among the four prevention doors, which is the affordable one, and what does it demand?',
      options: [
        'Circular wait — impose a total order on resource types and let every process acquire upward only',
        'Mutual exclusion — make every resource shareable, read-only style',
        'Hold and wait — require every process to request all its resources before it begins',
        'No preemption — let the operating system seize any resource from any process at any time',
        'None of them — ignore deadlocks and rely on reboots, the ostrich algorithm\u2019s way of preventing them',
      ],
      answer: 0,
      explain: 'The staircase — one total order, upward-only acquisition — is the one practical protocol: its impossibility proof is two inequalities and a contradiction, and its only price is discipline, that every process obey one global order. The second option prices wrong: sharability is the resource\u2019s own property — a mutex or a printer stays exclusive, so that door opens only where the resource allows it. The third option is the all-or-nothing request: it does break hold and wait, but at the cost of units allocated-but-unused for whole runs and starvation for processes needing popular resources. The fourth option overreaches: preemption is sound only for state you can save and restore — CPU registers, memory pages, transactions — never the locks and semaphores where deadlocks mostly live. The fifth option is a category error: the ostrich algorithm is the ignore family, not prevention — it prevents nothing.',
    },
    {
      q: 'What is P2\u2019s need row, and how is it obtained?',
      options: [
        '(1,1,2) — it is P2\u2019s allocation row, used directly',
        '(5,1,2) — the maximum claim (6,2,4) minus the allocation (1,1,2)',
        '(6,2,4) — it is P2\u2019s declared maximum claim',
        '(2,1,1) — the row the safety walk grants first',
        '(3,2,2) — the claim minus the allocation column sums',
      ],
      answer: 1,
      explain: 'Need is the unspent part of the promise: claim minus allocation, computed row by row — for P2 that is (6,2,4) − (1,1,2) = (5,1,2), the biggest appetite at the table. The first option hands in the allocation itself — that is what P2 holds, not what it may still ask. The third option hands in the claim — the ceiling, not the remainder. The fourth option quotes P3\u2019s need row (2,1,1): the first move belongs to P3, and P2\u2019s need is exactly what makes P2 ineligible to open — its A column asks 5 where the vault holds 4. The fifth option subtracts the column sums (5,3,5), which is a vault computation, not a need computation: sums answer \u201chow much is free\u201d, rows answer \u201chow much may this process still want\u201d.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Recompute the vault and one need row from the raw ledger. The system holds (9,4,7) in total; the five allocation rows are P0 (1,0,1), P1 (2,1,0), P2 (1,1,2), P3 (0,1,1), P4 (1,0,1); P1\u2019s declared maximum claim is (4,1,3). Find Available and Need for P1.',
          solution: [
            'Take the allocation columns and sum them: A: 1+2+1+0+1 = 5; B: 0+1+1+1+0 = 3; C: 1+0+2+1+1 = 5. So, the five processes hold (5,3,5) of the pool.',
            'Now subtract from the totals: $(9,4,7)-(5,3,5)=(4,1,2)$. Hence Available = (4,1,2).',
            'Check the B column alone: 4 exist, 3 are held, 1 is free — the scarcity that decides the unsafe witness later in this lesson.',
            'Now P1\u2019s need: claim minus allocation, $(4,1,3)-(2,1,0)=(2,0,3)$.',
            'Check by adding back: $(2,1,0)+(2,0,3)=(4,1,3)$, the claim itself — the arithmetic closes.',
          ],
          answer: 'Available = (4,1,2); Need P1 = (2,0,3).',
        },
        {
          q: 'For each of the four necessary conditions of 5.1, name the prevention protocol that breaks it and the price the protocol pays. Which door is the affordable one?',
          solution: [
            'Take mutual exclusion: the break is shareability — read-only data can be held by many at once, and nobody waits. The price: sharability is the resource\u2019s own property — a mutex or a printer stays exclusive, so the door opens only where the resource allows it.',
            'Now hold and wait: the break is the all-or-nothing rule — ask for everything in one atomic request before running, or ask only while holding nothing. The price: units sit allocated-but-unused for whole runs, and a process needing popular units can starve.',
            'Now no preemption: the break is repossession — a process forced to wait loses everything it holds, or a waiting holder is preempted first. The price: only preemptible state qualifies — CPU registers, memory pages, transactions — never locks or printers.',
            'Now circular wait: the break is the staircase — one total order on resource types, everyone acquires upward, releases to descend. The price: global discipline — every process must obey, and dynamic acquisitions must re-sort before locking.',
            'Check the four bills: three doors are limited by physics or starve their users; the staircase\u2019s only cost is obedience. Hence the staircase is the affordable one — 5.1\u2019s pthread cure, generalised.',
          ],
          answer: 'shareability (limited by the resource) · the all-or-nothing ask (idle units and starvation) · repossession (preemptible state only) · the total order (discipline) — the last is the affordable door.',
          figures: [{ caption: 'The four prevention doors as a price quadrant: shareability is the resource\u2019s call, the all-or-nothing ask starves, repossession fits only preemptible state, and the staircase — the affordable one — costs only discipline.', svg: os53PreventionQuadrantSvg() }],
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'A full enumeration of our ledger counts 18 safe sequences, and every one of them starts with P3. Prove that no safe sequence can start with any other process.',
          solution: [
            'Take the first move\u2019s gate: a process may be scheduled first only if its whole need row fits inside the starting work vector, Work = Available = (4,1,2).',
            'Check P0: need (2,2,1) — the B coordinate asks 2 where only 1 remains. Refused.',
            'Check P1: need (2,0,3) — the C coordinate asks 3 where only 2 remain. Refused.',
            'Check P2: need (5,1,2) — the A coordinate asks 5 where only 4 remain. Refused.',
            'Check P4: need (3,2,2) — the B coordinate asks 2 where only 1 remains. Refused.',
            'Hence P3, whose (2,1,1) fits coordinate by coordinate — 2 ≤ 4, 1 ≤ 1, 1 ≤ 2 — is the only legal opening, and all 18 safe sequences must share the P3 prefix.',
          ],
          answer: 'only P3\u2019s need fits (4,1,2); every safe sequence opens with P3.',
        },
        {
          q: 'P1 submits two different requests on two different days: first its entire remaining need (2,0,3), then its entire declared maximum claim (4,1,3). Give the banker\u2019s verdict in each case, naming the check that decides each.',
          solution: [
            'Take the first request, (2,0,3). Check 1: $(2,0,3)\\le(2,0,3)$, P1\u2019s own need row — exact, so the claim is respected and there is no error.',
            'Now Check 2: is $(2,0,3)\\le(4,1,2)$, the vault? The C coordinate asks 3 where only 2 remain. So, the shelf cannot fill it — P1 waits. A shortage, not a fault.',
            'Take the second request, (4,1,3). Check 1: is $(4,1,3)\\le(2,0,3)$? The A coordinate asks 4 where the claim left only 2 — P1 would exceed its declared maximum.',
            'Hence the banker never looks at the shelf: the request is an error — the process lied about its ceiling, and check 1 rejects it before availability matters at all.',
            'Check the contrast: a failed check 2 is a wait — try again when the vault refills; a failed check 1 is an error — the contract is broken.',
          ],
          answer: '(2,0,3): legal but unavailable → P1 waits at check 2. (4,1,3): exceeds the claim → error at check 1.',
        },
        {
          q: 'Verify the enumeration\u2019s word that ⟨P3, P1, P4, P0, P2⟩ is also a safe sequence: trace Work from (4,1,2) to the totals.',
          solution: [
            'Take Work $=(4,1,2)$ and schedule P3 first: need $(2,1,1)\\le(4,1,2)$ — granted; P3 finishes and returns $(0,1,1)$. So, Work $=(4,2,3)$.',
            'Now P1: need $(2,0,3)\\le(4,2,3)$ — the C coordinate lands exactly, 3 ≤ 3. P1 returns $(2,1,0)$. So, Work $=(6,3,3)$.',
            'Now P4: need $(3,2,2)\\le(6,3,3)$. P4 returns $(1,0,1)$. So, Work $=(7,3,4)$.',
            'Now P0: need $(2,2,1)\\le(7,3,4)$. P0 returns $(1,0,1)$. So, Work $=(8,3,5)$.',
            'Now P2: need $(5,1,2)\\le(8,3,5)$ — the A coordinate fits with 3 to spare. P2 returns $(1,1,2)$. So, Work $=(9,4,7)$.',
            'Check the end: $(9,4,7)$ equals the system totals — every process finished. Hence the sequence is safe, one of the 18.',
          ],
          answer: 'Work climbs (4,1,2) → (4,2,3) → (6,3,3) → (7,3,4) → (8,3,5) → (9,4,7): safe.',
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'The last B, twice. P0\u2019s request (2,1,1) was refused even though it passed both pre-checks — its pretend-grant drained B to zero and no need row fit. P3 now requests (0,1,1), which also drains B to zero. Run the three checks on P3\u2019s request, give the verdict, and say in one sentence why the two requests fare differently.',
          solution: [
            'Take P3\u2019s request $(0,1,1)$. Check 1: $(0,1,1)\\le(2,1,1)$, P3\u2019s need — inside the claim.',
            'Check 2: $(0,1,1)\\le(4,1,2)$, the vault — the last B and one C are on the shelf. Affordable.',
            'Now the pretend-grant: Available $(4,1,2)-(0,1,1)=(4,0,1)$; Allocation P3 $(0,1,1)+(0,1,1)=(0,2,2)$; Need P3 $(2,1,1)-(0,1,1)=(2,0,0)$.',
            'Check the first move on the pretend state, Work $=(4,0,1)$: P0 wants 2 B — refused; P1 wants 3 C — refused; P2 wants 5 A — refused; P4 wants 2 B — refused. But P3\u2019s own remaining need is $(2,0,0)$ — no B at all — and it fits.',
            'So P3 runs first, finishes, and returns everything: Work $=(4,0,1)+(0,2,2)=(4,2,3)$ — the walk rejoins the pinned trace.',
            'Now the rest climbs the familiar stair: P0 → (5,2,4), P1 → (7,3,4), P2 → (8,4,6), P4 → (9,4,7). Safe — the grant stands.',
            'Hence the contrast, in one sentence: both requests take the last B, but P0\u2019s grant left P0 itself still wanting a B it could never get, while P3\u2019s grant left P3 needing no B at all — the requester could still finish and return two.',
          ],
          answer: 'grant P3\u2019s (0,1,1): the pretend state is safe (P3, P0, P1, P2, P4 rejoins the walk); P0\u2019s (2,1,1) remains refused.',
        },
        {
          q: 'After the banker refuses P0\u2019s (2,1,1) and rolls the tables back, is the system deadlocked? Locate the real system and the pretend state on the map of safe, unsafe and deadlocked states.',
          solution: [
            'Take the restored state: the refusal rolled the tables back, so the system sits exactly where it started — Available (4,1,2), the pinned safe state whose walk ⟨P3, P0, P1, P2, P4⟩ ends at (9,4,7).',
            'Check the definition of deadlock from 5.1: a frozen set — every member waits forever and none can proceed. Here P3 can still be granted its need and run; nothing is blocked. So, no deadlock — the system is not merely undamaged, it is safe.',
            'Now the pretend state the banker tested: Available (2,0,1) with no need row fitting — zero safe sequences. That state is unsafe: the system has surrendered the wheel, and whether deadlock happens depends on what the processes ask next.',
            'But check the pretend state against deadlock itself: no process is blocked — all five are running with claims outstanding. If they released without asking up to their claims, no deadlock would ever form. Hence unsafe, not deadlocked: the pretend state sits in the unsafe ring, outside the deadlock core.',
            'So the map reads: the real system in the safe region; the pretend state one refused step into the unsafe ring; the deadlock core a further step the processes might never take. The rollback is what kept the system inside the safe region — that is the whole point of check 3.',
          ],
          answer: 'no deadlock — the restored state is safe; the pretend state (2,0,1) was unsafe but not deadlocked, and the rollback is exactly what kept the system out of the ring.',
          figures: [{ caption: 'The state map: the safe region inside the unsafe ring, the deadlock core at the rim. Our ledger sits safe with (4,1,2); the refused pretend state (2,0,1) sat unsafe yet not deadlocked — the rollback kept the system inside the safe region.', svg: os53StateSpaceSvg() }],
        },
      ],
    },
  ] },
]

// ==================== seat 54 — part-os54-a.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 5.4 — Detection and Recovery (part A). Figure builder: the     */
/* single-instance detector (the wait-for ring repriced). Self-        */
/* contained; no imports beyond the types.                             */
/* ------------------------------------------------------------------ */

function os54WaitForRingSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  return `<svg viewBox="0 0 780 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single-instance detection on the wait-for ring: P1 waits for P2, P2 for P3 and P3 for P1, so the deadlocked set is P1, P2 and P3; P4 waits for nobody and stands outside every ring, merely hungry. Three trigger policies price when the check runs: on every unsatisfied request, on a timer, or when CPU utilization sags." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os54wf-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/></marker>
</defs>
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the single-instance detector — the ring of 5.2, repriced as a check</text>
<rect x="78" y="66" width="222" height="204" rx="14" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6,5"/>
<text x="189" y="58" text-anchor="middle" font-size="11.5" font-weight="600" fill="#dc2626">frozen — deadlocked {P1, P2, P3}</text>
<circle cx="120" cy="130" r="20" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<circle cx="255" cy="105" r="20" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<circle cx="185" cy="235" r="20" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="120" y="134.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" ${halo}>P1</text>
<text x="255" y="109.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" ${halo}>P2</text>
<text x="185" y="239.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" ${halo}>P3</text>
<line x1="146" y1="125" x2="229" y2="110" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow)"/>
<line x1="242.5" y1="128" x2="197.5" y2="212" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow)"/>
<line x1="171.5" y1="213" x2="134" y2="152" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow)"/>
<text x="187" y="99" text-anchor="middle" font-size="11" fill="#0d9488">waits for</text>
<text x="252" y="174" font-size="11" fill="#0d9488">waits for</text>
<text x="100" y="187" text-anchor="end" font-size="11" fill="#0d9488">waits for</text>
<text x="189" y="296" text-anchor="middle" font-size="11.5" fill="#166534">rings convict: {P1, P2, P3} is the frozen set</text>
<text x="170" y="330" text-anchor="middle" font-size="11.5" fill="#0f766e">the sweep is 5.2's depth-first walk</text>
<text x="170" y="347" text-anchor="middle" font-size="11.5" fill="#0f766e">mark, recurse, unmark — circles only</text>
<text x="170" y="370" text-anchor="middle" font-size="11.5" fill="#0d9488">each arrow — the waiter points at the</text>
<text x="170" y="387" text-anchor="middle" font-size="11.5" fill="#0d9488">holder it waits on — rectangles are gone</text>
<circle cx="348" cy="332" r="20" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<text x="348" y="336.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" ${halo}>P4</text>
<text x="348" y="372" text-anchor="middle" font-size="11.5" fill="#0d9488">waits for nobody —</text>
<text x="348" y="389" text-anchor="middle" font-size="11.5" font-weight="600" fill="#16a34a">merely hungry, on no ring</text>
<text x="588" y="56" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">when does the detector run?</text>
<rect x="420" y="76" width="336" height="94" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="436" y="98" font-size="12.5" font-weight="600" fill="#166534" ${halo}>1 · on every unsatisfied request</text>
<text x="436" y="118" font-size="11.5" fill="#0f766e" ${halo}>a refused ask adds an edge, a granted or</text>
<text x="436" y="135" font-size="11.5" fill="#0f766e" ${halo}>ended wait deletes one — the picture stays</text>
<text x="436" y="152" font-size="11.5" fill="#0f766e" ${halo}>current, and the cycle sweep runs at once</text>
<rect x="420" y="182" width="336" height="94" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="436" y="204" font-size="12.5" font-weight="600" fill="#166534" ${halo}>2 · on a timer</text>
<text x="436" y="224" font-size="11.5" fill="#0f766e" ${halo}>cheap and steady — but between ticks lies</text>
<text x="436" y="241" font-size="11.5" fill="#0f766e" ${halo}>the damage window: waits pile up behind</text>
<text x="436" y="258" font-size="11.5" fill="#0f766e" ${halo}>the ring, and late detection costs more</text>
<rect x="420" y="288" width="336" height="94" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="436" y="310" font-size="12.5" font-weight="600" fill="#166534" ${halo}>3 · when CPU utilization sags</text>
<text x="436" y="330" font-size="11.5" fill="#0f766e" ${halo}>frozen processes do no work — idling</text>
<text x="436" y="347" font-size="11.5" fill="#0f766e" ${halo}>processors are the disease's shadow on</text>
<text x="436" y="364" font-size="11.5" fill="#0f766e" ${halo}>the meters; the symptom summons the walk</text>
<rect x="420" y="394" width="336" height="34" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
<text x="588" y="415" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534" ${halo}>in this world, the cycle IS the verdict</text>
</svg>`
}

export const blocks54a: Block[] = [
  { kind: 'para', text: '5.3 priced the two careful families, and the prices were honest. Prevention breaks one of the four conditions by law, and pays in idle units, starved processes or global discipline — the staircase being the one door whose only bill is obedience. Avoidance hears every request and grants only what keeps the state inside the safe region, and pays in declared maximum claims, a safety walk per request, and the refusal of affordable grants. 5.3 also named the posture most systems actually take: the ostrich algorithm — ignore deadlocks and pretend they never occur — because deadlock is rare, the cures are constant, and a reboot is cheap. This seat is the ostrich\u2019s honest sequel. When neither price is paid in advance, the system\u2019s remaining move is to let the deadlock happen, notice it, and clean up afterwards.' },
  { kind: 'para', text: 'The confession has two acts, and each needs its name at first use. **Detection** is the diagnosis: the system takes a **snapshot** — the allocation and request tables frozen at one instant — and asks the diagnostician\u2019s question: is some set of processes frozen forever, and exactly which set? **Recovery** is the treatment: having convicted the frozen set, the system breaks it, by aborting processes or by preempting resources from chosen victims. The acts are separable — a system may detect and simply report to a human operator, who picks the victims by hand — but they are usually bought together. Notice the tense, because it is the whole architecture: avoidance was a doorman, ruling on requests before granting them; detection is an auditor, ruling on waits after they have formed.' },
  { kind: 'para', text: 'The price must be stated before anything else, because it is the seat\u2019s defining honesty. Detection prevents nothing: not one deadlock is avoided by running the detection walk, for the freeze has already happened by the time the auditor begins. What detection buys is information with a deadline — the name of the frozen set, delivered in time to act, instead of a machine that simply stops making progress. And the form of that information depends on the world the resources live in. With one instance per resource type, the disease is a picture — the wait-for graph of 5.2 — and detection is cycle-hunting. With several instances per type, the picture runs out of honesty, and detection becomes arithmetic on tables: the twin of 5.3\u2019s safety walk, wearing current requests where the banker wore declared maxima. This seat owns both worlds, in that order.' },
  { kind: 'para', text: 'Who buys this family? Mostly, systems whose state is recoverable and whose operators can be patient. The database world is the classic tenant, and 5.3 already said why: transactions declare their lock intents, so the tables the detector reads are exactly the tables the lock manager keeps; and a transaction can be rolled back to its beginning without anyone mourning the intermediate work. Batch systems tolerate recovery better than interactive ones — a payroll job restarts cleanly, while an interactive session loses the user\u2019s sitting work. The kernel itself, when it ostriches, is betting the other way: the tables exist, but no victim is cheap enough to justify the audit. This lesson runs the audit anyway, on our own tables, because the arithmetic is a repeat mark every examination asks and every operator should understand.' },
  { kind: 'terms', items: [
    { term: 'detection', def: 'The diagnostician\u2019s act: run an algorithm on a snapshot of the allocation and request tables and decide whether — and exactly which — processes are deadlocked.' },
    { term: 'recovery', def: 'The treatment that follows a conviction: break the deadlock by aborting processes or by preempting resources from chosen victims.' },
    { term: 'snapshot', def: 'The tables frozen at one instant: what each process holds (Allocation) and what it is asking for right now (Request).' },
    { term: 'deadlocked set', def: 'The processes the detection walk convicts — the ones whose Finish flag stays false when the walk stalls.' },
    { term: 'trigger', def: 'The policy that decides when the detector runs: on every unsatisfied request, on a timer, or when CPU utilization sags.' },
  ] },

  { kind: 'heading', text: 'The Single-Instance World: The Ring, Repriced' },
  { kind: 'para', text: 'In the single-instance world the detector has already been built; 5.2 drew it, and this seat merely changes its office. The **wait-for graph** is 5.2\u2019s projection: delete the resource rectangles, and re-point every request at the unique holder of the instance it names — legal exactly because a single-instance resource has one holder, so the re-pointing loses nothing. What survives is the pure sociology of blocking: an edge Pi → Pj is drawn precisely when Pi waits for something only Pj can release, and detection in this world is the search for cycles in that picture. The search itself is 5.2\u2019s depth-first walk — mark, recurse, unmark — and its cost is a single sweep over circles and arrows. Nothing new is needed; what is new is the policy wrapped around the sweep.' },
  { kind: 'para', text: 'Run the walk on the pinned ring and the census is exactly the one 5.2 produced. P1 waits for P2, P2 waits for P3, P3 waits for P1 — a closed three-ring — and P4 waits for nobody. The sweep starts at P1, marks P1, P2, P3 in visit order, and closes the ring when P3\u2019s edge returns to the marked P1: the deadlocked set is {P1, P2, P3}. The outer sweep then reaches P4, finds no outgoing edge at all, and unmarks it clean. In 5.1\u2019s vocabulary the ring is a frozen set — every member waits forever for a release only another member could perform — while P4 is merely hungry: it may want resources, but it waits on the world, not on itself, and whatever it needs can still arrive from outside. Rings convict; non-rings merely pity.' },
  { kind: 'example', title: 'Illustration 1. Run the single-instance detector on the ring.', steps: [
    'Take the pinned wait-for graph: P1 → P2, P2 → P3, P3 → P1 — and P4 with no outgoing edge, the projection of a single-instance world onto its circles.',
    'So, seed the depth-first sweep at P1: mark P1, and its single edge leads to P2 — unmarked, so mark it and recurse.',
    'Now P2\u2019s edge leads to P3 — unmarked again; mark it, and the current path reads P1 · P2 · P3.',
    'Check P3\u2019s edge: it returns to P1, which is marked and on the current path — the walk has closed the ring P1 → P2 → P3 → P1.',
    'So, the verdict: every member of the ring is deadlocked — the set {P1, P2, P3} — because each waits for a release only another member could perform.',
    'Now unwind: P3, P2, P1 are popped and unmarked, all finished; and the outer sweep reaches P4, which has no edge to follow at all.',
    'Hence the census: deadlocked {P1, P2, P3}; P4 hungry — outside every ring, never convicted.',
  ], answer: 'the walk closes P1 → P2 → P3 → P1 and convicts {P1, P2, P3}; P4, with no outgoing edge, is merely hungry.' },
  { kind: 'figure', caption: 'Single-instance detection, repriced as a running check. The wait-for ring P1 → P2 → P3 → P1 is the deadlocked set {P1, P2, P3}; P4 waits for nobody and stands outside every ring — merely hungry. The right panel prices the three triggers: the eager sweep on every unsatisfied request, the periodic timer with its damage window, and the utilization trigger that lets the meters summon the walk.', svg: os54WaitForRingSvg() },
  { kind: 'para', text: 'The wait-for picture is cheap to keep because it is a living document. When a request is refused, one edge appears — from the asker to the holder; when the wait is granted or the asker gives up, the edge disappears; when a process finishes, its outgoing edges vanish and the instances it held become free for re-pointing. The kernel that already refuses and grants requests maintains the graph as a by-product of decisions it was making anyway. That is the deepest reason the eager trigger — run the check on every unsatisfied request — is affordable in this world: the picture is always current, and the sweep over it costs time proportional to the circles and arrows it touches.' },
  { kind: 'list', marker: 'decimal', items: [
    'The eager trigger — run the cycle sweep every time a request cannot be granted. The verdict arrives with the wait that caused it: the deadlocked set is named the moment it closes, and no recruit joins unnoticed. The bill is the sweep\u2019s cost, paid on every wait.',
    'The periodic trigger — run the sweep on a timer. The bill per tick is identical, but the amortized cost is far lower. The price is the **damage window**: between ticks, units held by frozen processes stay out of circulation, and processes that wait on frozen holders pile up behind the ring — late detection means a longer queue of collateral victims and a bigger eventual bill.',
    'The utilization trigger — summon the sweep when CPU utilization sags. Frozen processes do no work, so idling processors are the disease\u2019s shadow on the meters; but idleness has other causes, so the symptom only summons — the walk itself decides.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The window is the difference — detection is not prevention', text: 'However often the detector runs, it cannot un-happen a deadlock; it can only shorten the gap between the freeze and the news. The eager trigger narrows the window to nearly nothing and pays on every wait; the timer spends less and admits more victims; the utilization trigger spends almost nothing until the disease is systemic. What no trigger changes is the verdict\u2019s honesty: in the single-instance world, a cycle in the wait-for graph IS the deadlock — 5.2\u2019s first law — so the check, once run, never convicts an innocent process. The single-instance detector\u2019s only failure mode is being late.' },

  { kind: 'heading', text: 'The Multiple-Instance World: The Arithmetic the Graph Cannot Do' },
  { kind: 'para', text: 'The picture\u2019s honesty ends where 5.2 said it did: at the second dot. With several instances of a resource type, a cycle in the resource-allocation graph is necessary but not sufficient — the same ring shape can be frozen solid or perfectly thawable, and the deciding fact is the dot-count: how many instances of each type remain unheld. The wait-for projection is worse than inconclusive there; it deletes the rectangles and with them the count, so it is not even legal input for a verdict. 5.2 met the case concretely: one resource, two instances, two processes each holding one and each asking for another — the projected picture shows a two-cycle, yet either process can be served by the spare unit the picture never drew, and the ring is thawable. In the multiple-instance world, the verdict needs the tables.' },
  { kind: 'para', text: 'Fortunately the tables are the ones the kernel keeps anyway — the same pair 5.1\u2019s system model tracked and 5.3\u2019s banker priced. **Allocation** says what each process holds, class by class; **Request** says what each process is asking for right now — the unsatisfied asks, not the promised ceilings. And the algorithm that reads them is this chapter\u2019s great repeat, which this seat now names precisely: the detection walk is the safety walk\u2019s twin. The same two variables — Work, the running pool of reclaimed units, and Finish, the flag that marks a process the walk has freed. The same single move — a row whose want fits Work finishes, and its holdings join the pool. What changes is the clothing: which column is read at the gate, which tense the question is asked in, and what the answer is called. The clothing is the entire point, so it gets the next section.' },
  { kind: 'table', caption: 'The two detection worlds — one picture, one arithmetic; swapping them is the classic examination error.', head: ['The world', 'The detector', 'The verdict rests on', 'The honest price'], rows: [
    ['one instance per resource type', 'a cycle hunt on the wait-for graph', 'shape — a closed ring is the deadlock', 'a single depth-first sweep over circles and arrows'],
    ['several instances per type', 'the detection walk on Allocation and Request', 'arithmetic — the Finish flags when the walk stalls', 'm×n² work in the worst case — the safety walk\u2019s own price'],
  ] },
  { kind: 'para', text: 'The census explains why the tools must never be swapped. Run the arithmetic where the picture would do, and you waste work — sweeping circles costs less than walking tables. Run the picture where dots have multiplied, and you convict the innocent: the thawable two-cycle above would read as frozen, and an operator acting on that reading would abort a process whose deadlock existed only in the projection. The honesty gap cuts both ways — the shortcut is too weak for its verdict to be trusted, and the walk is too expensive to be run for pleasure. The engineering rule falls out: one instance per type, keep the picture; several instances, pay for the walk.' },
  { kind: 'para', text: 'One distinction deserves the last word of the section, because it is the one examinations love to test. The banker asked: could everyone still finish, if they behave and request no more than their declared claims? — a question about futures, answered from the Need column, claim minus allocation. The detector asks: can anyone finish as they stand? — a question about the present, answered from the Request column, the asks that exist right now. Same Work, same Finish, same admission move; different column, different tense, different verdict. A safe state was a promise-keeping forecast; a deadlocked set is an arithmetic fact about a photograph. The next section runs the twin on our own tables — twice, once for each future.' },
]

// ==================== seat 54 — part-os54-b.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 5.4 — Detection and Recovery (part B). Figure builders: the    */
/* twin-walk panels and the two Finish grids. Self-contained; no       */
/* imports beyond the types.                                           */
/* ------------------------------------------------------------------ */

function os54DetectionPairSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  return `<svg viewBox="0 0 780 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The twin walks side by side. Left, the safety walk of 5.3: it reads the Need column, claim minus allocation, asks whether everyone could still finish, tests a pretend-grant state, and answers safe or unsafe with a safe sequence. Right, the detection walk of 5.4: it reads the Request column, asks whether anyone can finish as they stand, tests the real snapshot, and answers with the deadlocked set. Both share one spine: Work starts at Available, a fitting row finishes, its Allocation joins Work, and the Finish flags record the freed." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="600" fill="#0f766e">the twin walks — one arithmetic, two tenses</text>
<rect x="24" y="44" width="352" height="352" rx="10" fill="#ffedd5" stroke="#d97706" stroke-width="1.8"/>
<rect x="404" y="44" width="352" height="352" rx="10" fill="#fef3c7" stroke="#ea580c" stroke-width="1.8"/>
<text x="200" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706" ${halo}>5.3 · THE SAFETY WALK — avoidance</text>
<text x="580" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ea580c" ${halo}>5.4 · THE DETECTION WALK — detection</text>
<text x="40" y="100" font-size="11.5" font-weight="600" fill="#0d9488">reads:</text>
<text x="40" y="118" font-size="12.5" font-weight="600" fill="#166534">NEED = MAX − ALLOCATION</text>
<text x="40" y="135" font-size="11.5" fill="#0f766e">the promise — what each process MAY still ask</text>
<text x="40" y="164" font-size="11.5" font-weight="600" fill="#0d9488">asks:</text>
<text x="40" y="182" font-size="12.5" font-weight="600" fill="#166534">could everyone still finish?</text>
<text x="40" y="199" font-size="11.5" fill="#0f766e">grants are rehearsed — the future is audited</text>
<text x="40" y="228" font-size="11.5" font-weight="600" fill="#0d9488">tests:</text>
<text x="40" y="246" font-size="12.5" font-weight="600" fill="#166534">a pretend-grant state</text>
<text x="40" y="263" font-size="11.5" fill="#0f766e">one hypothetical grant ahead of the real one</text>
<text x="40" y="292" font-size="11.5" font-weight="600" fill="#0d9488">verdict:</text>
<text x="40" y="310" font-size="12.5" font-weight="600" fill="#166534">safe / unsafe — grant or refuse</text>
<text x="40" y="327" font-size="11.5" fill="#0f766e">output: a safe sequence, or none</text>
<text x="200" y="380" text-anchor="middle" font-size="11.5" font-weight="600" fill="#d97706">runs BEFORE every grant — a doorman</text>
<text x="420" y="100" font-size="11.5" font-weight="600" fill="#0d9488">reads:</text>
<text x="420" y="118" font-size="12.5" font-weight="600" fill="#166534">REQUEST — asked for right now</text>
<text x="420" y="135" font-size="11.5" fill="#0f766e">the present — what each process IS asking</text>
<text x="420" y="164" font-size="11.5" font-weight="600" fill="#0d9488">asks:</text>
<text x="420" y="182" font-size="12.5" font-weight="600" fill="#166534">can anyone finish as they stand?</text>
<text x="420" y="199" font-size="11.5" fill="#0f766e">no rehearsal — the snapshot is audited as is</text>
<text x="420" y="228" font-size="11.5" font-weight="600" fill="#0d9488">tests:</text>
<text x="420" y="246" font-size="12.5" font-weight="600" fill="#166534">the real, current state</text>
<text x="420" y="263" font-size="11.5" fill="#0f766e">nothing is pretend — the waits already exist</text>
<text x="420" y="292" font-size="11.5" font-weight="600" fill="#0d9488">verdict:</text>
<text x="420" y="310" font-size="12.5" font-weight="600" fill="#166534">Finish flags — a set of names</text>
<text x="420" y="327" font-size="11.5" fill="#0f766e">output: the deadlocked set, or none</text>
<text x="580" y="380" text-anchor="middle" font-size="11.5" font-weight="600" fill="#ea580c">runs AFTER the freeze may have formed — an auditor</text>
<rect x="24" y="408" width="732" height="44" rx="8" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="390" y="426" text-anchor="middle" font-size="12" font-weight="600" fill="#166534" ${halo}>the shared spine: Work starts at Available · a fitting row finishes · its Allocation joins Work</text>
<text x="390" y="444" text-anchor="middle" font-size="11.5" fill="#0f766e" ${halo}>Finish flags the freed — all true: no deadlock · some false: the false ones are the deadlocked set</text>
</svg>`
}

function os54FinishGridSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const healthy: string[][] = [
    ['P0', '(0,0,0)', '1st', '(1,0,0)'],
    ['P2', '(0,0,0)', '2nd', '(3,0,1)'],
    ['P3', '(0,0,1)', '3rd', '(4,1,1)'],
    ['P4', '(1,1,0)', '4th', '(4,2,2)'],
    ['P1', '(1,0,2)', '5th', '(4,4,3)'],
  ]
  const frozen: string[][] = [
    ['P0', '(0,0,0)', '— finishes', 'TRUE'],
    ['P1', '(1,0,2)', 'C: 2 > 0', 'FALSE'],
    ['P2', '(0,1,1)', 'B: 1 > 0 · C: 1 > 0', 'FALSE'],
    ['P3', '(0,0,1)', 'C: 1 > 0', 'FALSE'],
    ['P4', '(1,1,0)', 'B: 1 > 0', 'FALSE'],
  ]
  let left = ''
  for (let i = 0; i < 5; i++) {
    const y = 100 + i * 19
    if (i > 0) left += `<line x1="32" y1="${y - 13}" x2="362" y2="${y - 13}" stroke="#fcd34d" stroke-width="1"/>`
    left += `<text x="48" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534">${healthy[i][0]}</text>`
    left += `<text x="116" y="${y}" text-anchor="middle" font-size="11.5" fill="#166534">${healthy[i][1]}</text>`
    left += `<text x="182" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#16a34a">${healthy[i][2]}</text>`
    left += `<text x="284" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#ea580c">${healthy[i][3]}</text>`
  }
  let right = ''
  for (let i = 0; i < 5; i++) {
    const y = 100 + i * 19
    if (i > 0) right += `<line x1="418" y1="${y - 13}" x2="748" y2="${y - 13}" stroke="#fcd34d" stroke-width="1"/>`
    right += `<text x="434" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534">${frozen[i][0]}</text>`
    right += `<text x="506" y="${y}" text-anchor="middle" font-size="11.5" fill="#166534">${frozen[i][1]}</text>`
    right += `<text x="600" y="${y}" text-anchor="middle" font-size="11.5" fill="#166534">${frozen[i][2]}</text>`
    right += `<text x="724" y="${y}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${i === 0 ? '#16a34a' : '#dc2626'}">${frozen[i][3]}</text>`
  }
  return `<svg viewBox="0 0 780 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The two Finish grids on the same allocation table. Left, with the healthy requests: admissions P0, P2, P3, P4, P1 climb Work from (0,0,0) to the totals (4,4,3) and every Finish flag is true — no deadlock. Right, with P2's request raised to (0,1,1): only P0 finishes, Work rests at (1,0,0), and P1, P2, P3, P4 are refused on the B and C columns — the deadlocked set." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the Finish grids — same tables, two futures</text>
<text x="197" y="52" text-anchor="middle" font-size="12.5" font-weight="700" fill="#16a34a">HEALTHY — all five finish</text>
<text x="563" y="52" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">DEADLOCK — four stay false</text>
<rect x="24" y="60" width="346" height="140" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<rect x="410" y="60" width="346" height="140" rx="6" fill="#ffedd5" stroke="#dc2626" stroke-width="1.8"/>
<text x="48" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">P</text>
<text x="116" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">request</text>
<text x="182" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">order</text>
<text x="284" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">Work after</text>
<line x1="32" y1="87" x2="362" y2="87" stroke="#fcd34d" stroke-width="1"/>
${left}
<text x="434" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">P</text>
<text x="506" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">request</text>
<text x="600" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">refused by (1,0,0)</text>
<text x="726" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">Finish</text>
<line x1="418" y1="87" x2="748" y2="87" stroke="#fcd34d" stroke-width="1"/>
${right}
<text x="197" y="216" text-anchor="middle" font-size="11" fill="#166534">Work: (0,0,0) → (1,0,0) → (3,0,1) → (4,1,1) → (4,2,2) → (4,4,3)</text>
<text x="197" y="234" text-anchor="middle" font-size="12" font-weight="600" fill="#16a34a">every Finish true — no deadlock</text>
<text x="563" y="216" text-anchor="middle" font-size="11" fill="#166534">Finish false: {P1, P2, P3, P4} — the deadlocked set</text>
<text x="563" y="234" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626">the walk stalls at Work (1,0,0)</text>
<rect x="24" y="252" width="732" height="58" rx="8" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="390" y="274" text-anchor="middle" font-size="12" font-weight="600" fill="#166534" ${halo}>the only change: P2's request (0,0,0) → (0,1,1) — one B and one C</text>
<text x="390" y="294" text-anchor="middle" font-size="11.5" fill="#0f766e" ${halo}>the healthy walk had a second spark — P2's zero row; the frozen walk loses it, and Work never grows past (1,0,0)</text>
</svg>`
}

export const blocks54b: Block[] = [
  { kind: 'heading', text: 'The Detection Walk: The Safety Walk\u2019s Twin' },
  { kind: 'para', text: 'Name the twin\u2019s shape once, precisely, before running it. The safety walk of 5.3 read the Need column — the promise arithmetic, claim minus allocation — asked whether some grant order finished everyone, and answered with a safe sequence or none. The detection walk reads the Request column — the present ledger, what each process is asking for now — asks whether anyone can finish as things stand, and answers with a set of names: the processes the walk could not free. The banker audited a pretend-grant state, one hypothetical grant ahead of the real one; the detector audits the real snapshot, after the waits have already formed. Same Work, same Finish, same admission move. Different column, different tense, different verdict — that is the whole of it.' },
  { kind: 'para', text: 'Our own snapshot is a five-process, three-class system, pinned by the engine. The allocation rows: P0 (1,0,0), P1 (0,2,1), P2 (2,0,1), P3 (1,1,0), P4 (0,1,1). The request rows, in the healthy case: P0 (0,0,0), P1 (1,0,2), P2 (0,0,0), P3 (0,0,1), P4 (1,1,0). Sum the allocation columns and the totals appear: 1+0+2+1+0 = 4 of A, 0+2+0+1+1 = 4 of B, 0+1+1+0+1 = 3 of C — the system owns $(4,4,3)$ in total, and every unit is allocated, so the available vector is $(0,0,0)$. That is the walk\u2019s starting problem, and it deserves a stare: Work begins empty, and an empty pool can admit only a process that asks for nothing.' },
  { kind: 'table', caption: 'The pinned snapshot: five processes, three classes A, B, C — totals (4,4,3), every unit allocated, so Work starts at Available (0,0,0). Requests shown in the healthy case.', head: ['Process', 'Allocation (A, B, C)', 'Request (A, B, C)', 'One-line reading'], rows: [
    ['P0', '(1,0,0)', '(0,0,0)', 'asks nothing — the walk\u2019s spark'],
    ['P1', '(0,2,1)', '(1,0,2)', 'wants an A and two C'],
    ['P2', '(2,0,1)', '(0,0,0)', 'asks nothing yet — a second spark'],
    ['P3', '(1,1,0)', '(0,0,1)', 'wants a single C'],
    ['P4', '(0,1,1)', '(1,1,0)', 'wants an A and a B'],
  ] },
  { kind: 'para', text: 'The walk itself is five sentences. Seed Work at Available. Set Finish false for every process that holds anything. Sweep: find a false process whose whole request row fits Work, coordinate by coordinate; mark it true and add its allocation to Work. Repeat the sweep until either every flag is true — an acquittal: no deadlock in this snapshot — or no false row fits Work: the stall, and the verdict. The false flags at the stall are the deadlocked set. One clause never fires on our tables but belongs in any honest statement of the algorithm: a process holding nothing is marked true from the start — it cannot be inside a ring of holders, since it holds nothing anyone could need.' },
  { kind: 'algorithm', title: 'The detection walk (the safety walk\u2019s twin, in Request clothing)', lines: [
    { code: 'Work = Available', note: 'the pool starts with the free units — on our snapshot, (0,0,0)' },
    { code: 'for each Pi: Finish[i] = false if Allocation[i] ≠ 0, else true', note: 'a zero holder cannot be inside a ring of holders — it may wait, but only on the world' },
    { code: 'repeat', note: 'the sweep — at most one admission per pass' },
    { code: '  find i with Finish[i] = false and Request[i] ≤ Work', note: 'the admission gate: the CURRENT request must fit, coordinate by coordinate' },
    { code: '  if no such i: halt — every Finish[i] = false names a deadlocked process', note: 'the stall is the verdict' },
    { code: '  Work = Work + Allocation[i] ; Finish[i] = true', note: 'the finisher returns everything it holds — Work grows, the twin arithmetic of 5.3' },
    { code: 'until every Finish[i] = true — no deadlock in this snapshot', note: 'all true is an acquittal, not a forecast' },
  ], note: 'Cost: the same order the safety walk pays — m×n² in the worst case, for n processes and m resource classes. The only structural change from the banker is the column read at the gate: Request, not Need.' },
  { kind: 'figure', caption: 'The twin walks share one spine — Work starts at Available, a fitting row finishes, its Allocation joins Work, and the Finish flags record the freed. The banker reads the Need column (the promise) and audits a pretend-grant state before every grant; the detector reads the Request column (the present) and audits the real snapshot after the freeze may have formed.', svg: os54DetectionPairSvg() },
  { kind: 'terms', items: [
    { term: 'detection walk', def: 'The safety walk\u2019s twin: seed Work at Available, finish any process whose Request fits Work coordinate by coordinate, add its Allocation to Work, and convict the processes left false when the sweep stalls.' },
    { term: 'Finish flag', def: 'One boolean per process: true once the walk has freed it; the flags still false at the stall name the deadlocked set.' },
    { term: 'Work vector', def: 'The walk\u2019s running pool: Available at the start, plus every finisher\u2019s allocation as the walk frees it.' },
    { term: 'stall', def: 'The walk\u2019s verdict state: no false row fits Work, so no further admission is possible, and the false flags are the deadlocked set.' },
    { term: 'damage window', def: 'The interval between detector runs in which a formed deadlock keeps units out of circulation and queues collateral victims behind the ring.' },
  ] },
  { kind: 'para', text: 'Watch the empty pool bootstrap itself. At Work $(0,0,0)$, the sweep scans in index order: P0\u2019s request is $(0,0,0)$ — nothing — and nothing is exactly what an empty pool can grant. P0 finishes, its $(1,0,0)$ joins Work, and the pool exists. P2\u2019s request is also $(0,0,0)$ — the honest tie; the pins order the walk P0 first, and either order completes the drain. Then the cascade: P2\u2019s $(2,0,1)$ takes Work to $(3,0,1)$; P3\u2019s single C fits, and its return takes Work to $(4,1,1)$; P4\u2019s $(1,1,0)$ fits, and Work reaches $(4,2,2)$; finally P1\u2019s $(1,0,2)$ — refused at every earlier Work — fits, and its return brings Work to $(4,4,3)$, the system totals. Every flag true: no deadlock.' },
  { kind: 'example', title: 'Illustration 2. The healthy walk, run to the totals.', steps: [
    'Take the snapshot as pinned: allocations P0 $(1,0,0)$, P1 $(0,2,1)$, P2 $(2,0,1)$, P3 $(1,1,0)$, P4 $(0,1,1)$; requests P0 $(0,0,0)$, P1 $(1,0,2)$, P2 $(0,0,0)$, P3 $(0,0,1)$, P4 $(1,1,0)$; Work $=(0,0,0)$.',
    'So, sweep for the first admission: P0\u2019s request is $(0,0,0)$, and nothing fits an empty pool exactly. P0 finishes — Finish P0 true — and Work $=(0,0,0)+(1,0,0)=(1,0,0)$.',
    'Check the honest tie: P2 also requests $(0,0,0)$, so P2 was eligible to open too; the pins order the walk P0 first, and either order drains the system.',
    'Now the second pass: P1\u2019s $(1,0,2)$ is refused — the C column asks 2 where 0 remain; P2\u2019s $(0,0,0)$ fits. So, P2 finishes and Work $=(1,0,0)+(2,0,1)=(3,0,1)$.',
    'Now P3: $(0,0,1) \\le (3,0,1)$ — the C lands exactly. So, P3 finishes and Work $=(3,0,1)+(1,1,0)=(4,1,1)$.',
    'Now P4: $(1,1,0) \\le (4,1,1)$ — fits. So, P4 finishes and Work $=(4,1,1)+(0,1,1)=(4,2,2)$.',
    'Now P1 again: $(1,0,2) \\le (4,2,2)$ — the C column finally has 2 to spare. So, P1 finishes and Work $=(4,2,2)+(0,2,1)=(4,4,3)$.',
    'Hence the verdict: every Finish true — no deadlock — and the final Work $(4,4,3)$ equals the system totals: the walk drained every unit.',
  ], answer: 'admissions P0, P2, P3, P4, P1; Work climbs (0,0,0) → (1,0,0) → (3,0,1) → (4,1,1) → (4,2,2) → (4,4,3); all five flags true — no deadlock.' },
  { kind: 'table', caption: 'The healthy walk, admission by admission: each request fits the Work it meets, each finisher returns its whole allocation, and the pool climbs to the totals.', head: ['Admission', 'Process', 'Request fits Work', 'Allocation returned', 'Work after'], rows: [
    ['1st', 'P0', '(0,0,0) ≤ (0,0,0)', '(1,0,0)', '(1,0,0)'],
    ['2nd', 'P2', '(0,0,0) ≤ (1,0,0)', '(2,0,1)', '(3,0,1)'],
    ['3rd', 'P3', '(0,0,1) ≤ (3,0,1)', '(1,1,0)', '(4,1,1)'],
    ['4th', 'P4', '(1,1,0) ≤ (4,1,1)', '(0,1,1)', '(4,2,2)'],
    ['5th', 'P1', '(1,0,2) ≤ (4,2,2)', '(0,2,1)', '(4,4,3)'],
  ] },
  { kind: 'figure', caption: 'The Finish grids on the same allocation table. Left — the healthy request column: admissions P0, P2, P3, P4, P1 climb Work from (0,0,0) to the totals (4,4,3), and every flag is true. Right — P2\u2019s request raised to (0,1,1): only P0 finishes, Work rests at (1,0,0), and {P1, P2, P3, P4} stay false — the deadlocked set.', svg: os54FinishGridSvg() },
  { kind: 'para', text: 'Read the verdict the way the walk means it. All five flags true says: from this snapshot, there exists an order in which every process finishes and returns everything — the same drainability the safety walk tested, with the promise column replaced by the present one. The final Work $(4,4,3)$ equaling the totals is not decoration; it is the arithmetic\u2019s way of saying the pool recovered every unit, because a finisher returns all it holds. And notice what the walk did not do: it executed no one, granted nothing, changed no table — it is a thought experiment over a photograph, proving the photograph could still drain. That is why the verdict is called detection, not resolution: naming the healthy is cheap; the sick case pays next.' },
  { kind: 'callout', tone: 'insight', title: 'What the walk assumes — and why that is allowed', text: 'The walk assumes a finisher releases amicably — that when a process completes, every unit it holds returns to the pool. For a finishing process that is barely an assumption: completion is the voluntary surrender of holdings by definition. The subtler honesty is on the other side: the walk never assumes a stuck process will release anything. Deadlock, in the walk\u2019s arithmetic, is precisely the state in which no order of amicable completions exists — the refusals are permanent until someone intervenes. When the flags all come true, the assumption did no work; when the walk stalls, the assumption has been exhausted — and that exhaustion is the conviction.' },

  { kind: 'heading', text: 'One Request Changes the Verdict' },
  { kind: 'para', text: 'Now break the snapshot with one edit. Raise P2\u2019s request from $(0,0,0)$ to $(0,1,1)$ — one B and one C, asked now — and leave every allocation row and every other request exactly as pinned. The walk starts identically: Work $(0,0,0)$ admits P0, whose zero row still fits the empty pool, and P0\u2019s return brings Work to $(1,0,0)$. And there the walk stops. P1 wants $(1,0,2)$: the A fits with zero slack, but the C column asks 2 where Work holds 0. P2 wants $(0,1,1)$: the A fits, the B asks 1 where 0 remain. P3 wants $(0,0,1)$: one C where 0 remain. P4 wants $(1,1,0)$: one B where 0 remain. No false row fits Work $(1,0,0)$; the sweep makes no progress; the walk stalls — and the verdict is the stall.' },
  { kind: 'example', title: 'Illustration 3. The frozen walk — one request, four victims.', steps: [
    'Take the edited snapshot: only P2\u2019s request changes, from $(0,0,0)$ to $(0,1,1)$ — one B and one C, asked now. Allocations untouched; Work starts $(0,0,0)$.',
    'So, the first pass still admits P0 — its $(0,0,0)$ fits the empty pool — and Work $=(1,0,0)$: the walk\u2019s only spark.',
    'Check P1: $(1,0,2)$ against $(1,0,0)$ — A fits with zero slack, but C asks 2 where 0 remain. Refused by C.',
    'Check P2: $(0,1,1)$ against $(1,0,0)$ — B asks 1 where 0 remain, and C likewise. Refused by B.',
    'Check P3: $(0,0,1)$ — C asks 1 where 0 remain. Refused by C. Check P4: $(1,1,0)$ — B asks 1 where 0 remain. Refused by B.',
    'So, the second pass admits nobody, and neither will any later pass: Work can never grow past $(1,0,0)$, and the walk stalls.',
    'Hence the deadlocked set — every Finish that stayed false: $\\{P1, P2, P3, P4\\}$ — with every refusal living on the B or the C column; nobody is refused on A.',
  ], answer: 'the walk stalls after P0 with Work (1,0,0); deadlocked set {P1, P2, P3, P4} — P1 and P3 refused by C, P2 by B and C, P4 by B.' },
  { kind: 'table', caption: 'The frozen walk\u2019s refusal census: after P0 finishes, Work rests at (1,0,0) and every remaining row is refused — on the B or the C column, never on A.', head: ['Process', 'Request', 'Refused by Work (1,0,0)', 'Finish'], rows: [
    ['P1', '(1,0,2)', 'C — 2 wanted, 0 remain', 'false'],
    ['P2', '(0,1,1)', 'B — 1 wanted, 0 remain (C likewise)', 'false'],
    ['P3', '(0,0,1)', 'C — 1 wanted, 0 remain', 'false'],
    ['P4', '(1,1,0)', 'B — 1 wanted, 0 remain', 'false'],
  ] },
  { kind: 'para', text: 'The deadlocked set is {P1, P2, P3, P4} — every process whose Finish stayed false. Compare the two futures honestly: the allocation table never changed between them; the healthy walk drained $(4,4,3)$ through five admissions; the frozen walk managed one admission and stalled. The entire difference is one process\u2019s request row — one B and one C asked a moment before the walk could serve them. And notice the shape of the refusals: P1 and P3 are refused by the C column, P2 by the B and the C, P4 by the B — nobody is refused on A. That one observation will price the recovery in the next section, because it says exactly which units a victim must return to matter.' },
  { kind: 'callout', tone: 'warn', title: 'Two witnesses, two verdicts — do not cross them', text: 'This seat has now run two deadlocked witnesses, and their P4s are NOT the same process. In the single-instance ring, P4 waits for nobody and is merely hungry — outside every cycle. In the multi-instance snapshot, P4\u2019s request $(1,1,0)$ is refused and its Finish stays false: P4 is deadlocked, inside the frozen set. Hunger is not a property of a name; it is a property of a walk\u2019s outcome on a given system. When an examination hands you a P4, read the world it lives in — one instance per type, or several — before deciding whether it is hungry or frozen.' },
  { kind: 'para', text: 'The walk\u2019s honesty and its blindness deserve one careful paragraph. Honesty: the walk never convicts the innocent. If it reports a deadlocked set, then in that snapshot no order of completions can free those processes — the units they need are held by processes that cannot finish, and the conviction is arithmetic, not suspicion. Blindness: the walk is a photograph, not a forecast. A process that finishes in today\u2019s snapshot — P0 did — may request its way into tomorrow\u2019s ring; a runnable process is one grant away from becoming a waiter. Detection is therefore not a certificate of health for the future, only for the instant the tables were frozen. That is exactly why the trigger policy matters: how stale may a photograph be before acting on it becomes gambling?' },
  { kind: 'para', text: 'The cost is the safety walk\u2019s own price tag, transplanted. Each sweep pass scans up to n rows against an m-entry Work, and the walk needs at most n passes that free someone — order $m \\times n^{2}$ arithmetic in the worst case, the same bill 5.3 attached to every grant the banker audited. The three triggers return, now with numbers attached. The eager trigger pays $m \\times n^{2}$ on every unsatisfied request — exact attribution at a standing cost. The timer pays it per tick and accepts the damage window. The utilization trigger waits for the meters and pays only on suspicion — accepting that idleness has innocent causes too. No trigger choice changes the arithmetic; it only changes how often the bill arrives and how late the news can be.' },
  { kind: 'formula', name: 'The price of every audit', latex: 'O(m \\times n^{2})', note: 'the detection walk, worst case, for n processes and m resource classes — the safety walk\u2019s bill, now paid per audit instead of per grant.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — the Finish/Work arithmetic is a repeat mark', text: 'On the GATE CSE and UGC NET operating-systems lines, the detection algorithm arrives as a table and leaves as a set: given Allocation, Request and Available, run the walk and name every process whose Finish stays false. Drill our numbers cold — the healthy admissions P0, P2, P3, P4, P1 climbing Work (0,0,0) → (1,0,0) → (3,0,1) → (4,1,1) → (4,2,2) → (4,4,3), all flags true; then the single edit, P2\u2019s request to (0,1,1), and the stall after P0 with {P1, P2, P3, P4} false. The companion repeat mark is the recovery census — abort all, abort one at a time with a rerun per abort, preempt and roll back, count rollbacks against starvation — which the next section works on these very tables.' },
  { kind: 'para', text: 'Detection has now done its whole job: a set of names, {P1, P2, P3, P4}, and the knowledge of which columns froze them. What remains is the confession\u2019s second act — the bill. Someone must be aborted or preempted, and the choice of someone is a ledger of costs. The next section opens that ledger on the same tables, prices every instrument in it, and shows why the first victim an amateur would pick — the healthy outsider — is exactly the one the ledger refuses.' },
]

// ==================== seat 54 — part-os54-c.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 5.4 — Detection and Recovery (part C). Figure builders: the    */
/* victim ledger and the recovery cost ladder (body), plus self-       */
/* contained copies of the ring and Finish-grid builders used as      */
/* exercise solution figures. No imports beyond the types.             */
/* ------------------------------------------------------------------ */

function os54VictimLedgerSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const factors: string[][] = [
    ['priority', 'the expendable dies before the essential'],
    ['age · time invested', 'how much honest work the abort throws away'],
    ['work remaining', 'how close the victim was to finishing anyway'],
    ['resources held', 'what its death returns — and to which columns'],
    ['resources still needed', 'how far its appetite runs after recovery'],
    ['rollbacks already suffered', 'the starvation guard — repeated victims grow dearer'],
    ['interactive or batch', 'who feels the loss, and how loudly'],
  ]
  let rows = ''
  for (let i = 0; i < factors.length; i++) {
    const y = 92 + i * 30
    rows += `<circle cx="40" cy="${y - 4}" r="2.5" fill="#d97706"/>`
    rows += `<text x="48" y="${y}" font-size="12" font-weight="600" fill="#166534" ${halo}>${factors[i][0]}</text>`
    rows += `<text x="60" y="${y + 14.5}" font-size="11" fill="#0f766e" ${halo}>${factors[i][1]}</text>`
  }
  return `<svg viewBox="0 0 780 416" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The victim's ledger. Left: the selection cost factors — priority, age and time invested, work remaining, resources held and still needed, rollbacks already suffered as the starvation guard, and interactive versus batch. Right: the pinned deadlock priced twice — aborting P0 returns only an A unit and the rerun convicts the same four processes; aborting P1 returns two B and the C, and every survivor finishes." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the victim's ledger — pick from the convicted set</text>
<rect x="24" y="46" width="372" height="286" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="210" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo}>what the selection cost weighs</text>
${rows}
<text x="210" y="316" text-anchor="middle" font-size="11" font-style="italic" fill="#d97706" ${halo}>no universal formula — a weighting the designer fixes</text>
<rect x="420" y="46" width="336" height="286" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
<text x="588" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo}>the pinned deadlock, priced twice</text>
<rect x="436" y="84" width="304" height="108" rx="8" fill="#fef3c7" stroke="#dc2626" stroke-width="1.8"/>
<text x="444" y="104" font-size="12" font-weight="700" fill="#dc2626" ${halo}>abort P0 — the outsider</text>
<rect x="652" y="90" width="80" height="18" rx="4" fill="#dc2626"/>
<text x="692" y="103" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">STILL FROZEN</text>
<text x="444" y="122" font-size="11.5" fill="#166534" ${halo}>P0 is not in the deadlocked set —</text>
<text x="444" y="138" font-size="11.5" fill="#166534" ${halo}>the walk already finished it. Its (1,0,0)</text>
<text x="444" y="154" font-size="11.5" fill="#166534" ${halo}>returns one A — and no stuck process</text>
<text x="444" y="170" font-size="11.5" fill="#166534" ${halo}>is refused on A: the rerun convicts</text>
<text x="444" y="186" font-size="11.5" fill="#166534" ${halo}>{P1, P2, P3, P4} all over again.</text>
<rect x="436" y="204" width="304" height="108" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.8"/>
<text x="444" y="224" font-size="12" font-weight="700" fill="#16a34a" ${halo}>abort P1 — a convicted holder</text>
<rect x="664" y="210" width="64" height="18" rx="4" fill="#16a34a"/>
<text x="696" y="223" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">THAWS</text>
<text x="444" y="242" font-size="11.5" fill="#166534" ${halo}>Its (0,2,1) returns two B and the one C —</text>
<text x="444" y="258" font-size="11.5" fill="#166534" ${halo}>the units the frozen set starves for.</text>
<text x="444" y="274" font-size="11.5" fill="#166534" ${halo}>Rerun: P0 → (1,2,1) → P2 → (3,2,2) →</text>
<text x="444" y="290" font-size="11.5" fill="#166534" ${halo}>P3 → (4,3,2) → P4 → (4,4,3): all finish.</text>
<rect x="24" y="348" width="732" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
<text x="390" y="370" text-anchor="middle" font-size="12" font-weight="600" fill="#166534" ${halo}>after every abort, the detector runs again — one victim may free the wrong units</text>
<text x="390" y="390" text-anchor="middle" font-size="11.5" fill="#0f766e" ${halo}>and the ledger never spends the healthy: killing a finisher buys nothing at all</text>
</svg>`
}

function os54CostLadderSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const bars = [
    { y: 124, fill: '#ffedd5', stroke: '#dc2626', title: '4 · abort every deadlocked process at once', sub: 'bill: all their work in one stroke — maximal loss, one pass, no reruns' },
    { y: 200, fill: '#fef3c7', stroke: '#ea580c', title: '3 · abort one victim at a time until the walk comes clean', sub: 'bill: each victim\u2019s whole run, plus a detector rerun after every abort' },
    { y: 276, fill: '#fef3c7', stroke: '#0d9488', title: '2 · preempt a resource and roll its holder back to a checkpoint', sub: 'bill: the work since the checkpoint, plus save and restore overhead — preemptible state only' },
    { y: 352, fill: '#fef3c7', stroke: '#16a34a', title: '1 · ignore it — the ostrich already owns the bottom rung', sub: 'bill: nothing now · risk: the freeze stands until a human notices' },
  ]
  let body = ''
  for (const b of bars) {
    body += `<rect x="96" y="${b.y}" width="632" height="64" rx="8" fill="${b.fill}" stroke="${b.stroke}" stroke-width="1.8"/>`
    body += `<text x="112" y="${b.y + 24}" font-size="12.5" font-weight="600" fill="#166534" ${halo}>${b.title}</text>`
    body += `<text x="112" y="${b.y + 42}" font-size="11.5" fill="#0f766e" ${halo}>${b.sub}</text>`
  }
  return `<svg viewBox="0 0 780 462" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The recovery ladder, priced from the bottom up: rung one, ignore it — the ostrich, bill nothing, risk the freeze stands; rung two, preempt a resource and roll the holder back to a checkpoint — bill the work since the checkpoint plus save and restore overhead, preemptible state only; rung three, abort one victim at a time — bill each victim's whole run plus a detector rerun per abort; rung four, abort every deadlocked process — bill all their work in one stroke." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the recovery ladder — every rung is a bill</text>
<line x1="72" y1="430" x2="72" y2="68" stroke="#d97706" stroke-width="1.8"/>
<polygon points="72,60 67,72 77,72" fill="#d97706"/>
<text x="84" y="58" font-size="11.5" font-weight="600" fill="#d97706">the bill grows</text>
<text x="412" y="106" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626" ${halo}>no rung is cheap — the ladder only prices the damage</text>
${body}
<text x="390" y="444" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>the same victim must not be chosen forever — the ledger counts rollbacks so no process starves</text>
</svg>`
}

function os54RingSolutionSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  return `<svg viewBox="0 0 780 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single-instance detection on the wait-for ring: P1 waits for P2, P2 for P3 and P3 for P1, so the deadlocked set is P1, P2 and P3; P4 waits for nobody and stands outside every ring, merely hungry. Three trigger policies price when the check runs: on every unsatisfied request, on a timer, or when CPU utilization sags." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os54wf-arrow2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/></marker>
</defs>
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the single-instance detector — the ring of 5.2, repriced as a check</text>
<rect x="78" y="66" width="222" height="204" rx="14" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6,5"/>
<text x="189" y="58" text-anchor="middle" font-size="11.5" font-weight="600" fill="#dc2626">frozen — deadlocked {P1, P2, P3}</text>
<circle cx="120" cy="130" r="20" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<circle cx="255" cy="105" r="20" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<circle cx="185" cy="235" r="20" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="120" y="134.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" ${halo}>P1</text>
<text x="255" y="109.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" ${halo}>P2</text>
<text x="185" y="239.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" ${halo}>P3</text>
<line x1="146" y1="125" x2="229" y2="110" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow2)"/>
<line x1="242.5" y1="128" x2="197.5" y2="212" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow2)"/>
<line x1="171.5" y1="213" x2="134" y2="152" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow2)"/>
<text x="187" y="99" text-anchor="middle" font-size="11" fill="#0d9488">waits for</text>
<text x="252" y="174" font-size="11" fill="#0d9488">waits for</text>
<text x="100" y="187" text-anchor="end" font-size="11" fill="#0d9488">waits for</text>
<text x="189" y="296" text-anchor="middle" font-size="11.5" fill="#166534">rings convict: {P1, P2, P3} is the frozen set</text>
<text x="170" y="330" text-anchor="middle" font-size="11.5" fill="#0f766e">the sweep is 5.2's depth-first walk</text>
<text x="170" y="347" text-anchor="middle" font-size="11.5" fill="#0f766e">mark, recurse, unmark — circles only</text>
<text x="170" y="370" text-anchor="middle" font-size="11.5" fill="#0d9488">each arrow — the waiter points at the</text>
<text x="170" y="387" text-anchor="middle" font-size="11.5" fill="#0d9488">holder it waits on — rectangles are gone</text>
<circle cx="348" cy="332" r="20" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<text x="348" y="336.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534" ${halo}>P4</text>
<text x="348" y="372" text-anchor="middle" font-size="11.5" fill="#0d9488">waits for nobody —</text>
<text x="348" y="389" text-anchor="middle" font-size="11.5" font-weight="600" fill="#16a34a">merely hungry, on no ring</text>
<text x="588" y="56" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">when does the detector run?</text>
<rect x="420" y="76" width="336" height="94" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="436" y="98" font-size="12.5" font-weight="600" fill="#166534" ${halo}>1 · on every unsatisfied request</text>
<text x="436" y="118" font-size="11.5" fill="#0f766e" ${halo}>a refused ask adds an edge, a granted or</text>
<text x="436" y="135" font-size="11.5" fill="#0f766e" ${halo}>ended wait deletes one — the picture stays</text>
<text x="436" y="152" font-size="11.5" fill="#0f766e" ${halo}>current, and the cycle sweep runs at once</text>
<rect x="420" y="182" width="336" height="94" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="436" y="204" font-size="12.5" font-weight="600" fill="#166534" ${halo}>2 · on a timer</text>
<text x="436" y="224" font-size="11.5" fill="#0f766e" ${halo}>cheap and steady — but between ticks lies</text>
<text x="436" y="241" font-size="11.5" fill="#0f766e" ${halo}>the damage window: waits pile up behind</text>
<text x="436" y="258" font-size="11.5" fill="#0f766e" ${halo}>the ring, and late detection costs more</text>
<rect x="420" y="288" width="336" height="94" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="436" y="310" font-size="12.5" font-weight="600" fill="#166534" ${halo}>3 · when CPU utilization sags</text>
<text x="436" y="330" font-size="11.5" fill="#0f766e" ${halo}>frozen processes do no work — idling</text>
<text x="436" y="347" font-size="11.5" fill="#0f766e" ${halo}>processors are the disease's shadow on</text>
<text x="436" y="364" font-size="11.5" fill="#0f766e" ${halo}>the meters; the symptom summons the walk</text>
<rect x="420" y="394" width="336" height="34" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
<text x="588" y="415" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534" ${halo}>in this world, the cycle IS the verdict</text>
</svg>`
}

function os54FinishGridSolutionSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const healthy: string[][] = [
    ['P0', '(0,0,0)', '1st', '(1,0,0)'],
    ['P2', '(0,0,0)', '2nd', '(3,0,1)'],
    ['P3', '(0,0,1)', '3rd', '(4,1,1)'],
    ['P4', '(1,1,0)', '4th', '(4,2,2)'],
    ['P1', '(1,0,2)', '5th', '(4,4,3)'],
  ]
  const frozen: string[][] = [
    ['P0', '(0,0,0)', '— finishes', 'TRUE'],
    ['P1', '(1,0,2)', 'C: 2 > 0', 'FALSE'],
    ['P2', '(0,1,1)', 'B: 1 > 0 · C: 1 > 0', 'FALSE'],
    ['P3', '(0,0,1)', 'C: 1 > 0', 'FALSE'],
    ['P4', '(1,1,0)', 'B: 1 > 0', 'FALSE'],
  ]
  let left = ''
  for (let i = 0; i < 5; i++) {
    const y = 100 + i * 19
    if (i > 0) left += `<line x1="32" y1="${y - 13}" x2="362" y2="${y - 13}" stroke="#fcd34d" stroke-width="1"/>`
    left += `<text x="48" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534">${healthy[i][0]}</text>`
    left += `<text x="116" y="${y}" text-anchor="middle" font-size="11.5" fill="#166534">${healthy[i][1]}</text>`
    left += `<text x="182" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#16a34a">${healthy[i][2]}</text>`
    left += `<text x="284" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#ea580c">${healthy[i][3]}</text>`
  }
  let right = ''
  for (let i = 0; i < 5; i++) {
    const y = 100 + i * 19
    if (i > 0) right += `<line x1="418" y1="${y - 13}" x2="748" y2="${y - 13}" stroke="#fcd34d" stroke-width="1"/>`
    right += `<text x="434" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534">${frozen[i][0]}</text>`
    right += `<text x="506" y="${y}" text-anchor="middle" font-size="11.5" fill="#166534">${frozen[i][1]}</text>`
    right += `<text x="600" y="${y}" text-anchor="middle" font-size="11.5" fill="#166534">${frozen[i][2]}</text>`
    right += `<text x="724" y="${y}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${i === 0 ? '#16a34a' : '#dc2626'}">${frozen[i][3]}</text>`
  }
  return `<svg viewBox="0 0 780 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The two Finish grids on the same allocation table. Left, with the healthy requests: admissions P0, P2, P3, P4, P1 climb Work from (0,0,0) to the totals (4,4,3) and every Finish flag is true — no deadlock. Right, with P2's request raised to (0,1,1): only P0 finishes, Work rests at (1,0,0), and P1, P2, P3, P4 are refused on the B and C columns — the deadlocked set." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the Finish grids — same tables, two futures</text>
<text x="197" y="52" text-anchor="middle" font-size="12.5" font-weight="700" fill="#16a34a">HEALTHY — all five finish</text>
<text x="563" y="52" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">DEADLOCK — four stay false</text>
<rect x="24" y="60" width="346" height="140" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<rect x="410" y="60" width="346" height="140" rx="6" fill="#ffedd5" stroke="#dc2626" stroke-width="1.8"/>
<text x="48" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">P</text>
<text x="116" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">request</text>
<text x="182" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">order</text>
<text x="284" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">Work after</text>
<line x1="32" y1="87" x2="362" y2="87" stroke="#fcd34d" stroke-width="1"/>
${left}
<text x="434" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">P</text>
<text x="506" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">request</text>
<text x="600" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">refused by (1,0,0)</text>
<text x="726" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">Finish</text>
<line x1="418" y1="87" x2="748" y2="87" stroke="#fcd34d" stroke-width="1"/>
${right}
<text x="197" y="216" text-anchor="middle" font-size="11" fill="#166534">Work: (0,0,0) → (1,0,0) → (3,0,1) → (4,1,1) → (4,2,2) → (4,4,3)</text>
<text x="197" y="234" text-anchor="middle" font-size="12" font-weight="600" fill="#16a34a">every Finish true — no deadlock</text>
<text x="563" y="216" text-anchor="middle" font-size="11" fill="#166534">Finish false: {P1, P2, P3, P4} — the deadlocked set</text>
<text x="563" y="234" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626">the walk stalls at Work (1,0,0)</text>
<rect x="24" y="252" width="732" height="58" rx="8" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="390" y="274" text-anchor="middle" font-size="12" font-weight="600" fill="#166534" ${halo}>the only change: P2's request (0,0,0) → (0,1,1) — one B and one C</text>
<text x="390" y="294" text-anchor="middle" font-size="11.5" fill="#0f766e" ${halo}>the healthy walk had a second spark — P2's zero row; the frozen walk loses it, and Work never grows past (1,0,0)</text>
</svg>`
}

export const blocks54c: Block[] = [
  { kind: 'heading', text: 'Recovery: The Bill Comes Due' },
  { kind: 'para', text: 'Detection named the frozen set; recovery decides what to spend to break it. The census counts three instruments, and the first costs nothing. Do nothing — report the deadlock to the operator and let a human choose: this is the ostrich\u2019s escape hatch with a warning light attached, and it is a real option, for the deadlock is stable, nothing worsens while the operator thinks, and a person may know which victim matters least. The second instrument is termination: abort processes — all the deadlocked at once, or one at a time — and return their resources to the pool. The third is preemption: take resources away from their holders, roll the holders back, and let the survivors run on. Every instrument spends something; the census is a pricing exercise, not a menu of cures.' },
  { kind: 'para', text: 'Termination\u2019s two flavors price differently. Abort all deadlocked processes at once: the ring is certainly broken — every member is gone — and the cost is every member\u2019s entire work, plus whatever their users were waiting for. The bill is huge but simple: one pass, no reruns. Abort one at a time, re-running the detection walk after each abort: the bill per victim is smaller and the survivors keep their work, but the walk must be paid again and again — $m \\times n^{2}$ per rerun — because an abort helps only if it returns units the stuck set actually needs, and the only honest way to know is to walk again. A system that aborts one process, reruns, finds the same ring standing, aborts another, and so on, is doing the census correctly — patiently, expensively, correctly.' },
  { kind: 'para', text: 'Which victim, then? The question is answered by a cost function, and the honest first fact about it is that no universal formula exists — the designer fixes the weights. The census of factors is standard. Priority: the expendable dies before the essential. Age and time invested: a process with an hour of honest work behind it costs more to kill than one with a minute. Work remaining: a process about to finish anyway is the dearest victim in the system. Resources held: what its death returns — and, as our tables will show, WHICH units it returns decides whether the death buys anything at all. Resources still needed: a victim that would immediately request its way back into the ring is a poor purchase. Rollbacks already suffered: the starvation guard. And interactive versus batch: who feels the loss, and how loudly.' },
  { kind: 'figure', caption: 'The victim\u2019s ledger. Left — the cost factors the selection weighs, with the rollback count standing guard against starving one unlucky process. Right — the pinned deadlock priced twice: aborting P0 returns only an A unit and the rerun convicts the same four; aborting P1 returns the B and C the ring starves for, and every survivor finishes.', svg: os54VictimLedgerSvg() },
  { kind: 'table', caption: 'The selection cost, factor by factor — the weights a designer fixes; the rollback count is the starvation guard 5.1 promised this seat.', head: ['The factor', 'What it weighs'], rows: [
    ['priority', 'the expendable dies before the essential — a daemon before a user-facing shell'],
    ['age · time invested', 'how much honest work the abort throws away'],
    ['work remaining', 'how close the victim was to finishing anyway'],
    ['resources held', 'what its death returns to the pool — and whether anyone needs those columns'],
    ['resources still needed', 'how far its appetite runs after the rollback'],
    ['rollbacks already suffered', 'the starvation guard — a repeatedly chosen victim grows dearer'],
    ['interactive or batch', 'who feels the loss, and how loudly'],
  ] },
  { kind: 'para', text: 'Before working the ledger, state its one iron rule: pick from the convicted set. The walk already proved that every process it finished — P0 in our snapshot — could complete and return everything; killing a finisher destroys work that was about to release itself. Our own tables now prove the rule twice, once by failure and once by success, and the arithmetic is short enough to run in full.' },
  { kind: 'example', title: 'Illustration 4. The victim ledger, worked — one failure, one success.', steps: [
    'Take the frozen verdict: deadlocked set $\\{P1, P2, P3, P4\\}$; P0 finished the walk and is not in the set; Work stalled at $(1,0,0)$.',
    'First candidate, the amateur\u2019s pick: abort P0. Its allocation $(1,0,0)$ returns to the pool — Available becomes $(1,0,0)$ — and P0\u2019s rows leave the tables.',
    'So, rerun the walk on the new tables: P1 $(1,0,2)$ refused by C; P2 $(0,1,1)$ refused by B; P3 $(0,0,1)$ refused by C; P4 $(1,1,0)$ refused by B — against Work $(1,0,0)$, exactly as before.',
    'Check the outcome: the same four stay false — $\\{P1, P2, P3, P4\\}$ is still deadlocked. The abort bought nothing: the A unit frees nobody, because every refusal lives on B or C.',
    'Now restore the tables and abort P1 instead — a member of the convicted set. Its $(0,2,1)$ returns: Available becomes $(0,2,1)$ — two B and the C the frozen set starves for.',
    'So, rerun the walk: P0 $(0,0,0)$ fits — Work $(1,2,1)$; P2 $(0,1,1)$ fits — Work $(3,2,2)$; P3 $(0,0,1)$ fits — Work $(4,3,2)$; P4 $(1,1,0)$ fits — Work $(4,4,3)$.',
    'Check the flags: every survivor finishes. The deadlock is broken and the system drains to its totals — one victim, correctly chosen, was enough here.',
    'Hence the ledger\u2019s rule and its reason in one: pick from the convicted set — P0 was a finisher, and killing a finisher destroys work that was about to release itself, returning the one currency nobody needs.',
  ], answer: 'aborting P0 leaves {P1, P2, P3, P4} frozen — its A unit frees no one; aborting P1 returns the B and C the ring starves for, and every survivor finishes at Work (4,4,3).' },
  { kind: 'para', text: 'Read what the two aborts taught. P0\u2019s death returned $(1,0,0)$ — one A — and the rerun refused everyone on the B and C columns exactly as before: the A unit is the one currency nobody in the frozen set needs, and the deadlock stood. P1\u2019s death returned $(0,2,1)$ — two B and the C — and the rerun walked every survivor to the totals. In this snapshot, any member of the convicted set would have served: P2\u2019s $(2,0,1)$ carries a C, P3\u2019s $(1,1,0)$ carries a B, P4\u2019s $(0,1,1)$ carries both — each returns at least one unit the refusals live on. That is a fact about these tables, not a law of nature; the general law is the rerun itself, and the ledger\u2019s job is to choose among sufficient victims cheaply.' },
  { kind: 'callout', tone: 'insight', title: 'The rerun is not overhead — it is the algorithm', text: 'An amateur recovery kills the biggest holder, or the oldest process, or the lowest priority, and assumes the ring is broken. The census knows better: an abort helps only if it returns units the stuck set needs, and needs now — the refusal census said B and C, so only B and C units can break this ring. The detector is the only honest judge of whether a given death helped, which is why abort-one-at-a-time-and-rerun-the-walk is one algorithm, not a policy with a tax attached.' },
  { kind: 'para', text: 'Preemption is the subtler instrument: take a resource away, and let its holder continue from an earlier state. Three problems own the method. Selection — choose the cheapest victim, by the same ledger as before, but now the victim loses a resource rather than its life. Rollback — the preempted process must be restored to some safe state from which it can try again: in the limit, a total restart, discarding all its work; the engineering compromise is the checkpoint, a saved state from which resumption costs only the work since the save. Starvation — the same process must not be chosen forever: a victim that always loses and always restarts is 5.1\u2019s starvation wearing recovery\u2019s uniform, and the census\u2019s answer is to count rollbacks in the cost, so a repeatedly chosen victim grows dearer until someone else is cheaper.' },
  { kind: 'para', text: 'What may be preempted is fixed by a license, and 5.3 already wrote its terms: state that can be saved and restored. Memory pages, CPU registers, transaction state — data with a copy. Not locks, not semaphores, not the printer mid-sheet: a half-owned mutex is meaningless, and a half-printed page is litter. The prevention quadrant\u2019s repossession door and this seat\u2019s preemption share one constraint and differ in office: prevention bans the hold-and-wait posture forever, using repossession as a standing law; recovery exercises the seizure once, on a frozen system, as medicine. Same license, different dosage — and the reason the prevent-and-avoid families refused to rely on it stands: in the worlds where deadlocks mostly live, the locks in the ring are exactly the resources the license does not cover.' },
  { kind: 'example', title: 'Illustration 5. The rollback, worked — one preempted C thaws the system.', steps: [
    'Take the frozen tables and choose preemption: seize the single C held by P2 — allocation $(2,0,1)$ — and roll P2 back to its checkpoint, where it held $(2,0,0)$ and still wanted $(0,1,1)$.',
    'So, the preempted C joins the pool: Available becomes $(0,0,1)$, and the tables read P0 $(1,0,0)/(0,0,0)$, P1 $(0,2,1)/(1,0,2)$, P2 $(2,0,0)/(0,1,1)$, P3 $(1,1,0)/(0,0,1)$, P4 $(0,1,1)/(1,1,0)$.',
    'Now the walk, Work $=(0,0,1)$: P0\u2019s $(0,0,0)$ fits first, and its return takes Work to $(1,0,1)$.',
    'Check the others at $(1,0,1)$: P1 wants 2 C — refused; P2 wants $(0,1,1)$ — B refused; P3 wants $(0,0,1)$ — fits exactly. So, P3 finishes and Work $=(1,0,1)+(1,1,0)=(2,1,1)$.',
    'Now P2: $(0,1,1) \\le (2,1,1)$ — fits. So, the rolled-back process finishes — that is the point of the checkpoint — and Work $=(2,1,1)+(2,0,0)=(4,1,1)$.',
    'Now P4: $(1,1,0) \\le (4,1,1)$ — Work $(4,2,2)$; and P1: $(1,0,2) \\le (4,2,2)$ — Work $(4,4,3)$.',
    'Hence the freeze breaks with nobody killed: one C, preempted and paired with a rollback, thaws the whole system — and every process finishes, including the victim that was rolled back.',
  ], answer: 'one preempted C breaks the deadlock: the walk finishes all five, Work (0,0,1) → (1,0,1) → (2,1,1) → (4,1,1) → (4,2,2) → (4,4,3); nobody is killed.' },
  { kind: 'figure', caption: 'The recovery ladder, priced from the bottom: the ostrich pays nothing and leaves the freeze standing; preemption with a checkpoint rollback pays the victim\u2019s work since the checkpoint; one abort at a time pays each victim\u2019s whole run plus a detector rerun per abort; aborting every deadlocked process pays everything in one stroke.', svg: os54CostLadderSvg() },
  { kind: 'para', text: 'Where does this family actually live? 5.3 named the tenants, and the tables explain why: databases. A lock manager grants and refuses locks all day, so it maintains exactly the tables the detector reads — grants are allocations, outstanding lock requests are the request column — and each lock is single-instance, so the wait-for picture is honest there too. Detection runs on a trigger; the walk convicts a set of transactions; the victim is the cheapest one by the ledger — a young transaction, having invested the least, is a natural cheap choice — and its abort is a rollback to the transaction\u2019s beginning, which is the total-restart flavor of recovery done cheaply, because the database was keeping the undo log for other reasons anyway. Rollback native, tables native, intents declared: the confession fits the tenant.' },
  { kind: 'para', text: 'Look ahead to chapter 6, \u201cMemory Management\u201d, because this seat has been preparing its machinery all along. Memory is the preemptible resource par excellence: a page can be copied out to disk and restored later without losing the computation — the page IS the rollback machinery, and virtual memory industrializes repossession as a routine act rather than an emergency measure. The resource classes this chapter priced — memory frames, file handles, device channels, 5.2\u2019s whole census — return there as the customers at tables like these: allocation, request, and the same liveness questions. When chapter 6 evicts a page to serve a fault, you are watching a licensed, checkpointed, starvation-guarded preemption run at hardware speed. The deadlock chapter taught the census; the memory chapter runs it every millisecond.' },
  { kind: 'para', text: 'Chapter 5 closes where it opened: a disease with an anatomy, a portrait, a price list, and a confession. 5.1 took the witness apart and derived the four conditions; 5.2 drew the resource-allocation graph, projected the single-instance world onto circles, and swept them for rings; 5.3 priced prevention door by door and avoidance grant by grant; and this seat let the deadlock happen, walked the twin arithmetic on the tables, named the frozen set, and paid the bill by ledger. The four postures — ignore, prevent, avoid, detect and recover — are not a ranking; they are a menu, and every system orders from it explicitly or by default. Prevention and avoidance buy certainty before the fact; detection and recovery buy a way back after it. What no posture sells is both at once — the chapter\u2019s last honest sentence, and the reason the menu exists.' },
  { kind: 'terms', items: [
    { term: 'victim', def: 'The process or resource the recovery policy spends — the process aborted, or the holder whose resource is preempted.' },
    { term: 'termination', def: 'Recovery by aborting: killing a deadlocked process and returning all its resources to the pool — all the deadlocked at once, or one at a time with a rerun per abort.' },
    { term: 'preemption', def: 'Recovery by repossessing: taking a resource from its holder, licensed only where the state can be saved and restored.' },
    { term: 'rollback', def: 'Restoring a preempted process to a safe state — to its last checkpoint if one exists, otherwise to a total restart.' },
    { term: 'checkpoint', def: 'A saved state from which a rolled-back process resumes, so the loss is only the work since the save.' },
    { term: 'total restart', def: 'The simplest rollback: resume the victim from its beginning and discard all its intermediate work.' },
    { term: 'selection cost', def: 'The weighting — priority, age, work remaining, resources held and still needed, rollbacks already suffered — by which the cheapest victim is chosen.' },
    { term: 'starvation guard', def: 'The rollback count carried in the selection cost so that the same process is not chosen as victim forever.' },
  ] },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The detection walk is the safety walk of 5.3 with one column swapped. Which column does it read, and why that one?',
      options: [
        'The declared maximum claim — detection must know how greedy processes might yet become.',
        'The available vector — the walk admits a process exactly when its allocation fits what is free.',
        'The need row, claim minus allocation — the banker\u2019s own column, carried over unchanged.',
        'The request row — what the process is asking for right now, not what it once promised.',
        'The allocation row — what the process holds is what it must be tested against.',
      ],
      answer: 3,
      explain: 'Detection is present-tense: it audits waits that already exist, and the only want-column the snapshot carries is Request — the current, unsatisfied asks. The walk frees a process whose request fits Work, exactly as the banker freed a process whose need fit; only the column\u2019s meaning changed. Option 0 is two steps removed — the claim is the banker\u2019s raw input, and a detector that needed foreknowledge would need the avoidance family\u2019s fiction too. Option 1 confuses the pool with the gate: Available seeds Work in both walks, but it never decides admissions by itself. Option 2 names the twin\u2019s own column — reading Need would turn the detector back into the banker, and would demand the declared maxima that the confessing system refused to collect. Option 4 inverts the roles — allocation is what a finisher returns, the fuel the walk collects after an admission, never the gate.',
    },
    {
      q: 'Work starts at Available (0,0,0) on the healthy snapshot. Which process finishes first, and why is that admission possible at all?',
      options: [
        'P1 — the largest request at the table, and large requests finish first.',
        'P3 — the smallest allocation row, so it is the cheapest process to finish.',
        'P0 — its request row is (0,0,0), and asking for nothing fits an empty pool coordinate by coordinate.',
        'No process — Work (0,0,0) refuses every row, so the walk cannot even begin.',
        'P4 — its request (1,1,0) is refused only by the A column, the one column Work can spare.',
      ],
      answer: 2,
      explain: 'Work starts at the empty pool, and the only row that fits it is one that asks for nothing: P0\u2019s (0,0,0) fits with zero slack in every coordinate, P0 finishes, and its (1,0,0) becomes the pool\u2019s first fuel. P2\u2019s request row is also (0,0,0) — the honest tie; the pins order the walk P0 first, and either order completes the drain. Option 0 is wrong twice: P1\u2019s (1,0,2) is the largest request and is refused — on A and on C — and largeness delays admission anyway, since the gate is the whole row fitting Work. Option 1 confuses the columns: admission is gated by the request, never by the allocation, and P3\u2019s (0,0,1) is refused by the C column at the start. Option 3 is refuted by the zero row — an empty request always fits, which is why even a fully drained system has a first spark. Option 4 is refused on A and B both — the empty pool has nothing to spare in any column.',
    },
    {
      q: 'P2\u2019s request rises to (0,1,1) on the same tables. After the walk finishes P0 and Work reaches (1,0,0), it stalls. Which is the deadlocked set, and why exactly these?',
      options: [
        '{P2} alone — only the process whose request changed can be part of the freeze.',
        '{P0, P1, P2, P3, P4} — the whole system froze with it.',
        '{P1, P2} — the two rows with the largest C demands.',
        '{P2, P3, P4} — everyone refused on the B column.',
        '{P1, P2, P3, P4} — every process whose Finish stayed false when the walk stalled.',
      ],
      answer: 4,
      explain: 'After P0 finishes, Work rests at (1,0,0) and every remaining row is refused: P1 wants 2 C, P2 wants a B and a C, P3 wants one C, P4 wants one B. No row fits, the sweep makes no progress, and the walk stalls — so the deadlocked set is exactly the Finish-false processes {P1, P2, P3, P4}. Option 0 forgets that deadlock is a set phenomenon: P2 cannot be frozen alone, for its rescue would have to come from a holder, and the walk says every fellow waiter is equally stuck. Option 1 includes P0, which finished — the walk\u2019s whole point is to separate the frozen from the free, and P0\u2019s release even seeded Work. Option 2 invents a rule: P1 and P2 are stuck, but so are P3 and P4. Option 3 is half right and therefore wrong: the B column refuses P2 and P4, but P1 and P3 are refused on C — a census that misses two members will abort the wrong victims.',
    },
    {
      q: 'The recovery census says: abort one victim at a time. On the deadlocked snapshot, which single abort fails to break the deadlock?',
      options: [
        'Aborting P1 — it holds no C, so its death cannot return the unit the ring needs.',
        'Aborting P0 — its (1,0,0) returns only an A, and no stuck process is refused on the A column.',
        'Aborting P2 — its (2,0,1) is the joint-largest allocation row.',
        'Aborting P3 — the walk convicted it, and the convicted are always sufficient victims.',
        'Aborting P4 — the smallest holder makes the cheapest victim, and cheap is always sufficient.',
      ],
      answer: 1,
      explain: 'Aborting P0 returns (1,0,0) to the pool and removes P0\u2019s rows; the rerun then refuses P1 by C, P2 by B, P3 by C and P4 by B against Work (1,0,0) — the same four stay frozen, because the A unit frees nobody: every refusal in the census lives on the B or the C column. There is a deeper fault too: P0 is not in the deadlocked set at all — the walk finished it — so the ledger was never entitled to spend it. Option 0 misreads the tables: P1 holds (0,2,1), one C among its units, and aborting P1 does thaw the system. Option 2 states a true size and draws the wrong conclusion — P2\u2019s death works, but because it returns a C, not because the row is large. Option 3 turns a coincidence into a law: here every convicted member happens to be a sufficient victim, but the census\u2019s honest rule is to rerun the walk after every abort precisely because one victim may not be enough. Option 4 also names a working abort — P4\u2019s (0,1,1) returns a B and a C — but \u201ccheapest is always sufficient\u201d is exactly the overreach the rerun exists to guard.',
    },
    {
      q: 'When recovery proceeds by preemption instead of termination, which resources are sound targets, and what must accompany the seizure?',
      options: [
        'State that can be saved and restored — a memory page, CPU registers, a transaction\u2019s intermediate results — and the holder must be rolled back to a safe state.',
        'Any held resource whatever — the kernel owns the machine, so repossession is always legal and always sound.',
        'Locks and semaphores first — the nonsharable resources are what deadlocks are made of, so they are the natural targets.',
        'Resources with exactly one instance — preemption must keep the wait-for graph legal, and single instances do.',
        'Resources held by batch processes only — interactive work is too valuable to roll back.',
      ],
      answer: 0,
      explain: 'Preemption\u2019s license is save-and-restore: the seized state must be parked somewhere and reinstated later, which is why memory pages, CPU registers and transaction state are the sound targets — and the seizure must be paired with a rollback to a safe state, the checkpoint being the engineering compromise between losing everything and losing nothing. Option 1 is the posture 5.3\u2019s prevention quadrant already refused: repossession without save-and-restore destroys the computation instead of interrupting it. Option 2 names the classic NON-preemptibles — a half-owned mutex is meaningless, which is why the two-lock ring of chapter 4 could never be broken by repossessing the locks. Option 3 confuses the two worlds: instance counts license the wait-for projection, not the preemption decision. Option 4 imports a victim-cost factor — interactive-versus-batch — and mistakes a weighting for a soundness condition: a batch victim is cheaper, not more preemptible.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'From the pinned snapshot, compute the system totals, the sum of all allocations, and the available vector. Why does Work start at (0,0,0) in both of this lesson\u2019s walks?',
          solution: [
            'Take the allocation rows as pinned: P0 $(1,0,0)$, P1 $(0,2,1)$, P2 $(2,0,1)$, P3 $(1,1,0)$, P4 $(0,1,1)$.',
            'Now sum the columns: A: 1+0+2+1+0 = 4; B: 0+2+0+1+1 = 4; C: 0+1+1+0+1 = 3. So, the five processes hold $(4,4,3)$ in total.',
            'Check the same number from the other end: the healthy walk finished at Work $(4,4,3)$ — the totals, returned unit by unit.',
            'Hence Available = totals − held = $(4,4,3)-(4,4,3)=(0,0,0)$: every unit in existence is allocated.',
            'So the walk seeds Work at $(0,0,0)$, and only a process requesting nothing — P0, or the healthy P2 — can be the first spark.',
          ],
          answer: 'totals (4,4,3), all allocated; Available (0,0,0) — the pool starts empty, so a zero request must open every walk.',
        },
        {
          q: 'The single-instance detector runs on the pinned wait-for graph: P1 waits for P2, P2 for P3, P3 for P1, and P4 waits for nobody. Report the deadlocked set and P4\u2019s exact status, and say why the ring\u2019s members cannot rescue themselves.',
          solution: [
            'Take the graph as pinned: three edges close the ring P1 → P2 → P3 → P1, and P4 has no outgoing edge at all.',
            'So, run the depth-first sweep: mark P1, recurse to P2, mark it, recurse to P3, mark it — and P3\u2019s edge returns to P1, which is on the current path.',
            'Check the ring is closed: the walk has found the cycle, and every member waits for a release only another member could perform.',
            'Hence the deadlocked set is {P1, P2, P3} — a frozen set in 5.1\u2019s exact sense: each member\u2019s rescuer is equally stuck.',
            'Now P4: the outer sweep visits it, finds no edge to follow, and unmarks it clean. So, P4 is not deadlocked — it is merely hungry; it waits on the world, not on itself.',
            'Hence the census: deadlocked {P1, P2, P3}; P4 hungry, outside every ring.',
          ],
          answer: 'deadlocked {P1, P2, P3}; P4 waits for nobody — merely hungry, never convicted.',
          figures: [{ caption: 'Solution figure — the single-instance census: the ring P1 → P2 → P3 → P1 convicts {P1, P2, P3}; P4, with no outgoing edge, stands outside every ring, merely hungry.', svg: os54WaitForRingSvg() }],
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'Run the detection walk on the healthy snapshot in index order — Allocation P0 (1,0,0), P1 (0,2,1), P2 (2,0,1), P3 (1,1,0), P4 (0,1,1); Request P0 (0,0,0), P1 (1,0,2), P2 (0,0,0), P3 (0,0,1), P4 (1,1,0); Work starts (0,0,0). Report every admission with the Work value after it, and give the verdict.',
          solution: [
            'Take Work $=(0,0,0)$ and scan in index order: P0 requests $(0,0,0)$ — nothing — and nothing is exactly what fits an empty pool. So, P0 finishes first and returns $(1,0,0)$: Work $=(1,0,0)$.',
            'Check the honest tie: P2 also requests $(0,0,0)$, so P2 could have opened instead — the pins order the walk P0 first, and either order completes.',
            'Now P1: $(1,0,2)$ against $(1,0,0)$ — the C column asks 2 where 0 remain. Refused. P2: $(0,0,0)$ fits — finishes, returns $(2,0,1)$: Work $=(3,0,1)$.',
            'Now P3: $(0,0,1) \\le (3,0,1)$ — finishes, returns $(1,1,0)$: Work $=(4,1,1)$.',
            'Now P4: $(1,1,0) \\le (4,1,1)$ — finishes, returns $(0,1,1)$: Work $=(4,2,2)$.',
            'Now P1 again: $(1,0,2) \\le (4,2,2)$ — finishes, returns $(0,2,1)$: Work $=(4,4,3)$.',
            'Hence all five flags are true — no deadlock — and the final Work $(4,4,3)$ equals the system totals: the walk drained every unit.',
          ],
          answer: 'admissions P0, P2, P3, P4, P1; Work (0,0,0) → (1,0,0) → (3,0,1) → (4,1,1) → (4,2,2) → (4,4,3); every Finish true — no deadlock.',
          figures: [{ caption: 'Solution figure — the healthy Finish grid: admissions P0, P2, P3, P4, P1 climb Work from (0,0,0) to the totals (4,4,3); every flag true.', svg: os54FinishGridSvg() }],
        },
        {
          q: 'Now raise P2\u2019s request to (0,1,1) and leave everything else pinned. Run the walk, name the deadlocked set, and give the refusing column for every process that stays false.',
          solution: [
            'Take Work $=(0,0,0)$ again. P0 still requests $(0,0,0)$ — the spark survives — so P0 finishes and Work $=(1,0,0)$.',
            'Check P1: $(1,0,2)$ against $(1,0,0)$ — A fits exactly, but C asks 2 where 0 remain. Refused by C.',
            'Check P2: $(0,1,1)$ against $(1,0,0)$ — A fits, but B asks 1 where 0 remain. Refused by B (and C likewise).',
            'Check P3: $(0,0,1)$ — refused by C. Check P4: $(1,1,0)$ — refused by B.',
            'So, no remaining row fits Work $(1,0,0)$: the sweep makes no progress, and the walk stalls.',
            'Hence the deadlocked set is {P1, P2, P3, P4} — every Finish that stayed false — and note the shape: nobody is refused on the A column.',
          ],
          answer: 'P0 finishes; {P1, P2, P3, P4} are deadlocked — P1 and P3 refused by C, P2 by B and C, P4 by B.',
        },
        {
          q: 'Price the three detection triggers for a system with n processes and m resource classes, and say what the periodic trigger risks that the eager trigger does not.',
          solution: [
            'Take the eager trigger: the walk runs on every unsatisfied request — $m \\times n^{2}$ arithmetic in the worst case per run, the same order the banker paid per grant in 5.3.',
            'So, its bill is constant vigilance: exact attribution — the deadlocked set is named the moment it closes — with the walk\u2019s cost paid on every wait.',
            'Now the periodic trigger: the walk runs on a timer — the same $m \\times n^{2}$ per run, but paid only per tick, so the amortized bill is far smaller.',
            'Check the damage window: between ticks, a ring that has formed keeps every unit it holds out of circulation, and processes that wait on frozen holders pile up behind it — late detection means a longer bill.',
            'Now the utilization trigger: it spends nothing while the meters look healthy and summons the walk when idling processors suggest a freeze — but idleness has other causes, so the symptom summons, and only the walk decides.',
            'Hence the census: exactness is the eager trigger\u2019s purchase; economy is the timer\u2019s; the utilization trigger trades certainty of timing for nothing more than a summons.',
          ],
          answer: 'eager: exact, m×n² paid on every wait · timer: cheap, but the damage window grows the victim list · utilization: symptom-led — the walk still decides.',
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'On the deadlocked snapshot, test two single aborts: kill P0, then (on fresh tables) kill P1. Show that the first leaves the deadlock standing and the second thaws the system, and state the ledger\u2019s rule in one sentence.',
          solution: [
            'Take the deadlocked tables: deadlocked set {P1, P2, P3, P4}, Work stalled at $(1,0,0)$ after P0 finished the walk.',
            'Kill P0: its allocation $(1,0,0)$ returns to the pool — Available becomes $(1,0,0)$ — and P0\u2019s rows leave the tables.',
            'So, rerun the walk: P1 $(1,0,2)$ refused by C, P2 $(0,1,1)$ by B, P3 $(0,0,1)$ by C, P4 $(1,1,0)$ by B — against Work $(1,0,0)$, exactly as before.',
            'Check the outcome: the same four stay false — {P1, P2, P3, P4} is still deadlocked. The A unit frees nobody, because every refusal lives on B or C.',
            'Now restore the tables and kill P1 instead: its $(0,2,1)$ returns — Available becomes $(0,2,1)$, two B and the C the ring starves for.',
            'So, rerun the walk: P0 $(0,0,0)$ fits — Work $(1,2,1)$; P2 $(0,1,1)$ fits — Work $(3,2,2)$; P3 $(0,0,1)$ fits — Work $(4,3,2)$; P4 $(1,1,0)$ fits — Work $(4,4,3)$. Every survivor finishes.',
            'Hence the rule in one sentence: pick victims from the convicted set — the walk had already finished P0, and killing a finisher spends work while returning the one currency nobody needs.',
          ],
          answer: 'aborting P0 leaves {P1, P2, P3, P4} frozen; aborting P1 thaws every survivor to Work (4,4,3) — choose victims from the convicted set, never the healthy.',
          figures: [{ caption: 'Solution figure — the victim ledger: aborting P0 returns only an A unit and the rerun convicts the same four; aborting P1 returns the B and C the ring starves for, and every survivor finishes.', svg: os54VictimLedgerSvg() }],
        },
        {
          q: 'Recovery by preemption: the system takes back the single C unit held by P2 — allocation (2,0,1) — and rolls P2 back to its checkpoint, where it held (2,0,0) and still wanted (0,1,1). The preempted C joins the pool, so Available becomes (0,0,1). Run the walk and say whether the freeze breaks. Then check whether a preempted A unit would have done the same job.',
          solution: [
            'Take the rolled-back tables: P0 $(1,0,0)/(0,0,0)$, P1 $(0,2,1)/(1,0,2)$, P2 $(2,0,0)/(0,1,1)$, P3 $(1,1,0)/(0,0,1)$, P4 $(0,1,1)/(1,1,0)$, and Work seeded at Available $(0,0,1)$.',
            'So, P0\u2019s $(0,0,0)$ fits first: P0 finishes and returns $(1,0,0)$ — Work $(1,0,1)$.',
            'Now P1: $(1,0,2)$ — C asks 2 where 1 remains. Refused. P2: $(0,1,1) \\le (1,0,1)$ — B asks 1 where 0 remain. Refused. P3: $(0,0,1) \\le (1,0,1)$ — fits exactly. So, P3 finishes and returns $(1,1,0)$: Work $(2,1,1)$.',
            'Now P2 again: $(0,1,1) \\le (2,1,1)$ — fits. So, the rolled-back process finishes — that is the point of the checkpoint — and returns $(2,0,0)$: Work $(4,1,1)$.',
            'Now P4: $(1,1,0) \\le (4,1,1)$ — Work $(4,2,2)$; and P1: $(1,0,2) \\le (4,2,2)$ — Work $(4,4,3)$. Everyone finishes, including the victim that was rolled back.',
            'Hence the freeze breaks with nobody killed: one preempted C, paired with a rollback, thaws the whole system.',
            'Check the A alternative: an A unit in the pool makes Available $(1,0,0)$ — the walk then finishes only P0, Work $(2,0,0)$, and refuses P1 by C, P2 by B, P3 by C, P4 by B: the same four stay false. So, no single A does the job — the refusals live on the B and C columns, and only those columns\u2019 units can break the ring.',
          ],
          answer: 'yes — one preempted C breaks the freeze: the walk finishes everyone at (4,4,3), including the rolled-back P2; one A would not — it frees no one refused on B or C.',
        },
      ],
    },
  ] },
]

// ==================== seat 5R — part-os5R-a.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 5.R — figure builder (part A): THE UNIT MAP. The four seats    */
/* as one chain, ch. 4's handoff at the left doorpost, ch. 6's door   */
/* at the right, every bridge numbered and named in the legend.       */
/* Self-contained; no imports beyond the types.                       */
/* ------------------------------------------------------------------ */

function os5RUnitMapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const boxes = [
    {
      x: 24, fill: '#ffedd5', stroke: '#0d9488', title: 'CH. 4 · THE HANDOFF',
      lines: ['the two-lock cycle, named', 'in one sentence: P0 holds', 'S0 and wants S1; P1 holds S1', 'and wants S0 — plus a table', 'of frozen diners, each with', 'one chopstick and a stare'],
    },
    {
      x: 288, fill: '#fef3c7', stroke: '#16a34a', title: '5.1 · THE ANATOMY',
      lines: ['the four conditions,', 'derived from the witness', '— not memorized; each', 'with its counterfactual', 'escape; starvation is a', 'queue, deadlock a ring'],
    },
    {
      x: 552, fill: '#fef3c7', stroke: '#16a34a', title: '5.2 · THE PICTURE',
      lines: ['the RAG: circles,', 'rectangles, one dot per', 'instance, two arrows;', 'one dot — the cycle IS', 'the verdict; many dots —', 'necessary, not sufficient'],
    },
    {
      x: 816, fill: '#fef3c7', stroke: '#16a34a', title: '5.3 · THE CURES, PRICED',
      lines: ['four doors, four bills;', 'the Banker on our ledger:', 'totals (9,4,7), vault', '(4,1,2); P3 the only', 'opening; Work climbs to', '(9,4,7); P0\u2019s ask refused'],
    },
    {
      x: 1080, fill: '#fef3c7', stroke: '#16a34a', title: '5.4 · THE CONFESSION',
      lines: ['the wait-for census: a', '3-cycle, hungry P4', 'outside; the matrix walk', 'healthy to (4,4,3) vs', 'stuck at (1,0,0) — the', 'set {P1,P2,P3,P4} frozen'],
    },
    {
      x: 1344, fill: '#ffedd5', stroke: '#0d9488', title: 'CH. 6 · MEMORY MGMT',
      lines: ['the resource classes', 'return as customers:', 'pages that can be saved,', 'revoked and restored —', 'the great preemptible', 'resource, at the door'],
    },
  ]
  let body = ''
  for (const b of boxes) {
    const cx = b.x + 110
    let lines = ''
    for (let i = 0; i < b.lines.length; i++) {
      lines += `\n<text x="${b.x + 14}" y="${154 + i * 22}" font-size="11.5" fill="#166534">${b.lines[i]}</text>`
    }
    body += `
<rect x="${b.x}" y="96" width="220" height="210" rx="10" fill="${b.fill}" stroke="${b.stroke}" stroke-width="1.6"/>
<text x="${cx}" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>${b.title}</text>${lines}`
  }
  let bridges = ''
  for (let i = 0; i < 5; i++) {
    const x1 = boxes[i].x + 226
    const x2 = boxes[i + 1].x - 4
    const mid = (boxes[i].x + 220 + boxes[i + 1].x) / 2
    bridges += `
<line x1="${x1}" y1="201" x2="${x2 - 10}" y2="201" stroke="#d97706" stroke-width="1.8"/>
${head(x2, 201, 1, 0, '#d97706')}
<circle cx="${mid}" cy="174" r="11" fill="#d97706"/>
<text x="${mid}" y="178.5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${i + 1}</text>`
  }
  return `<svg viewBox="0 0 1600 404" role="img" aria-label="The Deadlocks unit as one chain: chapter 4 hands off the named two-lock cycle to lesson 5.1, the anatomy of four conditions; the fourth condition, drawn as a ring, carries 5.1 to 5.2, the resource-allocation graph; the counterfactuals, repriced as prevention doors, carry 5.2 to 5.3, the Banker\u2019s ledger with totals (9,4,7) and vault (4,1,2); the refused premium carries 5.3 to 5.4, detection and recovery with the frozen set; and the resource classes return as chapter 6\u2019s customers." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="120" cy="80" r="2"/><circle cx="480" cy="72" r="2"/><circle cx="900" cy="82" r="2"/><circle cx="1290" cy="70" r="2"/><circle cx="1520" cy="86" r="2"/>
    <circle cx="80" cy="330" r="2"/><circle cx="640" cy="338" r="2"/><circle cx="1050" cy="326" r="2"/><circle cx="1430" cy="336" r="2"/><circle cx="290" cy="332" r="2"/>
  </g>
  <text x="800" y="42" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534" ${halo}>THE DEADLOCKS UNIT AS ONE CHAIN — four seats, four engine-verified flagships</text>
  <text x="800" y="66" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>the bridges carry the fact the next seat could not have worked without</text>${body}${bridges}
  <text x="800" y="348" text-anchor="middle" font-size="12.5" fill="#166534" ${halo}>① the ghost, named in one sentence · ② the fourth condition, drawn as a ring · ③ the counterfactuals, repriced as doors</text>
  <text x="800" y="372" text-anchor="middle" font-size="12.5" fill="#166534" ${halo}>④ the confession — let it happen, find it, pay for it · ⑤ the resource classes return as customers</text>
</svg>`
}

export const blocks5Ra: Block[] = [
  { kind: 'heading', text: 'The Unit in One Census' },
  {
    kind: 'para',
    text: "Chapter 4 ended with a warning it never cashed. Twice the tools froze on their own success — a thread took a first lock and blocked forever on a second while the holder of that second blocked on the first, and a table of philosophers each picked up one chopstick and stared at a neighbour's. Both times the verdict was a single sentence — this can deadlock — and both times we walked on, because chapter 4's business was the tools, not the disease. This unit cashed the sentence. Four seats took the deadlock apart in the only honest order there is: the anatomy (what the disease needs), the picture (what it looks like on data the kernel already keeps), the prices (what every cure charges), and the confession (what remains when both prices are refused). This lesson is the unit's closing move: it gathers the engine-verified flagships, draws the map, names the bloodlines, reprices the trades, and then demands evidence — a self-test ladder, a drill week, and a doorstep.",
  },
  {
    kind: 'para',
    text: "A completion review owes you honesty about its own shape, so here is the route before you travel it. First the census — every flagship the engine verified, quoted exactly, because a review that paraphrases its numbers will fail you in an examination hall. Second the concept map — one honest edge chain, with the bridge named on every edge. Third the three bloodlines — the condition line, the state line, the cost line — the unit's logic as opposed to its geography. Fourth the honest trades, repriced in full sentences rather than left as chips. Fifth the self-test ladder: ten questions on three rungs, three of them worked end to end, the rest keyed honestly. Sixth the drill week — keepers re-derived, forgettables merely re-named. And last the doorstep to chapter 6, where the resource classes this unit priced come back as customers. Nothing new is introduced; nothing is merely repeated.",
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      "**5.1 — the anatomy.** The four conditions — mutual exclusion, hold and wait, no preemption, circular wait — all four necessary, each with its counterfactual escape: make it shareable, ask atomically, let the kernel repossess, impose the total order. And the distinction the whole unit leans on: starvation versus deadlock — a queue is not a ring.",
      "**5.2 — the picture.** The resource-allocation graph: the 2-cycle walk P1/P2 over single-instance R1 and R2; the single-instance law — with one instance per resource type, a cycle in the graph is the deadlock; the multi-instance honesty — with several instances, a cycle is necessary but not sufficient; and the wait-for projection, which shrinks the single-instance picture to circles alone.",
      "**5.3 — the cures, priced.** The Banker's algorithm on our own ledger: totals (9,4,7), available (4,1,2), need rows P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2); P3 the only first move; the safe sequence P3, P0, P1, P2, P4 with Work (4,1,2) → (9,4,7); and the unsafe witness — P0 requests (2,1,1), the pretend-grant falls to available (2,0,1), zero B remain, zero safe sequences exist, and the rollback restores the tables.",
      "**5.4 — the confession.** Detection and recovery: the 3-cycle with hungry P4 standing outside it; the matrix walk that runs healthy to Work (4,4,3) versus stuck at (1,0,0) with the deadlocked set {P1,P2,P3,P4} named; and the recovery census — termination versus preemption, victims chosen by cost, total rollback, and the victim-starvation wait-count rule.",
    ],
  },
  {
    kind: 'table',
    caption: 'The unit census: four seats, four engine-verified flagships, four one-line verdicts.',
    head: ['Seat', 'The engine-verified flagship', 'The one-line verdict'],
    rows: [
      ['5.1 · the anatomy', 'the four conditions, each derived from the frozen witness, each with its counterfactual escape; starvation versus deadlock', 'all four necessary simultaneously — break any one and the deadlock cannot form'],
      ['5.2 · the picture', 'the 2-cycle walk P1/P2; the single-instance law; the multi-instance honesty; the wait-for projection', 'one dot on the ring — the cycle is the deadlock; several dots — necessary, not sufficient'],
      ['5.3 · the cures, priced', 'our own ledger — totals (9,4,7), available (4,1,2), need rows P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2)', 'P3 the only first move; P3, P0, P1, P2, P4 climbs Work (4,1,2) → (9,4,7); P0\u2019s (2,1,1) leaves zero safe sequences — refused, rolled back'],
      ['5.4 · the confession', 'the 3-cycle with hungry P4; the matrix walk healthy to Work (4,4,3) versus stuck at (1,0,0); the recovery census', 'the stuck walk names the deadlocked set {P1,P2,P3,P4}; recovery by termination or preemption, victims by cost, total rollback, the wait-count rule'],
    ],
  },
  {
    kind: 'para',
    text: "Read the four rows together and a shared anatomy appears. Every seat ends in a check that fits on one line: 5.1's counterfactual walks (break one wall and the freeze thaws), 5.2's dot-count (one dot convicts, many only warn), 5.3's Work vector (does it climb to the totals?), 5.4's frozen set (who exactly is indicted?). And the numbers are ours: the ledger is this book's own — the shape of every algorithm is the classic census's, the arithmetic is this book's — which is why you may print it in an examination hall without borrowing anyone's. The deepest study advice in the unit is sitting in plain sight: every number is one subtraction from the one before it. Need rows are maximum claims minus holdings; the vault is totals minus the held column sums. You do not memorize the Banker's walk — you re-derive it, and it takes ninety seconds.",
  },
  {
    kind: 'para',
    text: "Use the review in three passes, and resist the urge to read it once. Pass one: the census and the map — remind yourself what the unit owns and how the seats depend on each other. Pass two, a day later and cold: the self-test ladder, no notes, graded against the bar and not against the feeling of having understood. Pass three, spread across the week: the drill plan, keepers re-derived from nothing and forgettables merely re-named. The review is deliberately the unit's hardest lesson, because it is the only one that asks you to produce rather than recognize — the same standard the examination will apply, applied first by you.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One disease, four rooms',
    text: "The unit is one disease toured through four rooms, and each room answers the question the previous room left open. What does the freeze need? — the anatomy. What does it look like on data the kernel already keeps? — the picture. What does each cure cost? — the prices. And what does honesty cost when both cures are refused? — the confession. The GATE and NET registers read the same way: four question families — conditions, verdicts, arithmetic, recovery — and every deadlock question you will ever meet is one of the four wearing a different coat.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'deadlock', def: 'A set of processes, each holding a resource and waiting for one that another member of the set holds, so that no member can ever proceed — the disease is the closed pattern, never one blocked process.' },
      { term: 'the four conditions', def: 'Mutual exclusion, hold and wait, no preemption, circular wait — jointly necessary for deadlock; each one\u2019s negation is a prevention door.' },
      { term: 'resource-allocation graph', def: 'The kernel\u2019s two tables rearranged: processes as circles, resources as rectangles with one dot per instance, request edges from process to resource, assignment edges from resource to process.' },
      { term: 'wait-for graph', def: 'The single-instance projection of the resource-allocation graph — resource nodes deleted, request edges re-pointed at holders; a cycle here is a deadlock.' },
      { term: 'safe state', def: 'A resource-allocation state in which a safe sequence exists — an order in which every process can be granted its full remaining claim, run to completion, and release everything.' },
      { term: 'unsafe state', def: 'A state with no safe sequence — the processes hold the wheel. Unsafe is not deadlocked: it is a fact about the worst case, not the present.' },
      { term: 'detection walk', def: 'The matrix walk on allocation and request tables — never claims — that finishes every process or names the frozen set.' },
      { term: 'victim', def: 'The process recovery chooses to pay for breaking the ring — selected by cost, rolled back totally, and counted so it is not chosen forever.' },
    ],
  },
  { kind: 'heading', text: 'The Concept Map, Edge by Edge' },
  {
    kind: 'para',
    text: "A unit map is honest only if its edges are real — every arrow must carry a specific fact the next seat could not have worked without. The chain runs: chapter 4 hands off a named cycle; 5.1 derives the four conditions that cycle needs; 5.2 draws the fourth condition as a ring and prices nothing; 5.3 prices the counterfactuals as doors and hires the banker; 5.4 confesses that the prices are usually refused, and pays for the freeze instead; chapter 6 receives the resource classes as customers. Five bridges, five facts. Walk them once, aloud, and the unit's order stops being a syllabus accident and becomes a proof's order.",
  },
  {
    kind: 'figure',
    caption: 'The unit as one chain. Chapter 4\u2019s named cycle crosses to 5.1\u2019s anatomy; the fourth condition, drawn as a ring, carries 5.1 to 5.2\u2019s picture; the counterfactuals, repriced as doors, carry 5.2 to 5.3\u2019s Banker; the refused premium carries 5.3 to 5.4\u2019s confession; and the resource classes return as chapter 6\u2019s customers. The numbered bridges are read in the legend beneath.',
    svg: os5RUnitMapSvg(),
  },
  {
    kind: 'para',
    text: "Bridge one — the ghost, named. Chapter 4 could say this can deadlock but could not say why: the two-lock cycle and the frozen diners were verdicts without causes, anatomy-free warnings, so 5.1's first job was dissection — the system model, the witness, and the four conditions read off it. Bridge two — the fourth condition, drawn. Circular wait was the one condition chapter 4 had already shown us twice, in the ring of locks and the ring of diners; 5.2's graph makes it visible and searchable, and the graph costs nothing — it adds no data, only arrangement, because the kernel already keeps the allocation and request tables it is drawn from. Bridge three — the honesty that forces arithmetic. 5.2's own counterexample (two dots, both held, the same 2-cycle shape and no verdict) is the reason 5.3 needs tables at all: with several instances per class the shape cannot rule, so the Banker's walk is precisely the verdict the graph cannot supply — run one step into the future on declared claims, or run on the present's actual requests, which is 5.4's detection.",
  },
  {
    kind: 'para',
    text: "Bridge four — the refused premium. 5.3's own close priced the banker out of most kernels: the claim fiction — arbitrary threads cannot honestly declare maximum claims — is the deepest reason Linux and Windows ship the ostrich instead; and when neither prevention nor avoidance is affordable, 5.4's confession is what remains: let it happen, walk the request tables, name the frozen set, and pay the victims. Bridge five — the resource classes return as customers. Memory pages were this unit's canonical preemptible resource, the third counterfactual's licence to repossess; chapter 6 takes them up in earnest — saved, revoked, restored — and the kernel's who-holds-what bookkeeping grows into address translation. When you open chapter 6, its first move should feel like a handoff you have already priced.",
  },
  {
    kind: 'para',
    text: "Now read the chain backward, because the backward reading is the one examinations test. You cannot price a cure for a condition you have not derived — 5.3's doors are 5.1's counterfactuals with budgets, and a student who memorizes doors without walls cannot say which door fails where. You cannot draw the ring before you know the waits close — 5.2's grammar is worth nothing until 5.1 has said what a circular wait is. And you cannot honestly detect what you have not defined — 5.4's frozen set is 5.1's set definition, walked on tables. Every seat is the previous seat's unfinished sentence; that is why the unit reads as one lesson wearing four numbers, and why this review can honestly draw it as a single chain.",
  },
]

// ==================== seat 5R — part-os5R-b.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 5.R — figure builder (part B): THE BLOODLINES PANEL. The three */
/* lines (condition, state, cost) traced as swim lanes across the four */
/* seats, each lane read left to right. Self-contained.               */
/* ------------------------------------------------------------------ */

function os5RBloodlinesSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const lanes = [
    {
      y: 68, fill: '#fef3c7', name: ['THE', 'CONDITION', 'LINE'],
      cells: [
        ['the four conditions,', 'read off the witness —', 'each with its escape'],
        ['the fourth condition', 'drawn: the circular wait', 'becomes a visible ring'],
        ['the escapes repriced:', 'four doors, each breaking', 'exactly one wall'],
        ['the walls left intact —', 'detection names the freeze,', 'it breaks nothing'],
      ],
    },
    {
      y: 206, fill: '#ffedd5', name: ['THE', 'STATE', 'LINE'],
      cells: [
        ['the snapshot: two tables —', 'who holds what,', 'who wants what'],
        ['the verdicts: one dot', 'decides; many dots only', 'warn — then project'],
        ['the safe-state arithmetic:', 'Work (4,1,2) climbs to', '(9,4,7), P3 first'],
        ['the detection walk:', 'healthy (4,4,3), stuck', '(1,0,0) — the set named'],
      ],
    },
    {
      y: 344, fill: '#fef3c7', name: ['THE', 'COST', 'LINE'],
      cells: [
        ['the two resource axes', 'are the price list of', 'every cure on the floor'],
        ['the picture is free —', 'bookkeeping the kernel', 'already keeps'],
        ['the ostrich\u2019s arithmetic;', 'the doors\u2019 bills; the', 'banker\u2019s three-line bill'],
        ['recovery\u2019s census: victims', 'by cost, total rollback,', 'the wait-count guard'],
      ],
    },
  ]
  const colX = [166, 392, 618, 844]
  const colW = 200
  const colHeads = ['5.1 · ANATOMY', '5.2 · PICTURE', '5.3 · PRICES', '5.4 · CONFESSION']
  let headers = ''
  for (let i = 0; i < 4; i++) {
    headers += `\n<text x="${colX[i] + 100}" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#0d9488" ${halo}>${colHeads[i]}</text>`
  }
  let body = ''
  for (const lane of lanes) {
    const c = lane.y + 59
    body += `
<text x="85" y="${c - 14}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>${lane.name[0]}</text>
<text x="85" y="${c + 3}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>${lane.name[1]}</text>
<text x="85" y="${c + 20}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>${lane.name[2]}</text>`
    for (let i = 0; i < 4; i++) {
      const cx = colX[i] + 100
      body += `
<rect x="${colX[i]}" y="${lane.y}" width="${colW}" height="118" rx="8" fill="${lane.fill}" stroke="#16a34a" stroke-width="1.4"/>
<text x="${cx}" y="${lane.y + 44}" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>${lane.cells[i][0]}</text>
<text x="${cx}" y="${lane.y + 63}" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>${lane.cells[i][1]}</text>
<text x="${cx}" y="${lane.y + 82}" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>${lane.cells[i][2]}</text>`
      if (i < 3) {
        body += `
<line x1="${colX[i] + 202}" y1="${c}" x2="${colX[i] + 212}" y2="${c}" stroke="#d97706" stroke-width="1.5"/>
${head(colX[i] + 222, c, 1, 0, '#d97706')}`
      }
    }
  }
  return `<svg viewBox="0 0 1080 500" role="img" aria-label="The three bloodlines of the Deadlocks unit traced across the four seats: the condition line runs from the derived conditions through the drawn ring to the priced doors and the walls detection leaves intact; the state line runs from the kernel\u2019s two tables through the graph verdicts to the Banker\u2019s walk with Work climbing from (4,1,2) to (9,4,7) and the detection walk healthy to (4,4,3) or stuck at (1,0,0); the cost line runs from the resource axes\u2019 price list through the doors\u2019 bills and the banker\u2019s premium to recovery\u2019s census." ${font}>
  <text x="540" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE THREE BLOODLINES — the condition line · the state line · the cost line</text>
  <line x1="156" y1="44" x2="156" y2="470" stroke="#fcd34d" stroke-width="1"/>${headers}${body}
  <text x="540" y="486" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>read each lane left to right — each seat inherits one question from the seat before it</text>
</svg>`
}

export const blocks5Rb: Block[] = [
  { kind: 'heading', text: 'The Three Bloodlines' },
  {
    kind: 'para',
    text: "A bloodline is a line of descent — each generation forced into existence by the failure of the one before it. The four seats are the unit's geography; the three bloodlines are its logic, and they cut across every seat. The condition line carries the disease's causes — what must hold for the freeze to live. The state line carries the system's snapshots and their verdicts — how bookkeeping becomes a picture, and a picture becomes arithmetic. The cost line carries the prices — what every promise of safety charges, and in which currency. Learn the seats and you can pass a quiz on this unit; learn the lines and you can diagnose a system you have never seen.",
  },
  {
    kind: 'para',
    text: "The condition line: the witness → the four conditions → the four escapes → the four doors. It opens at 5.1's frozen witness — P1 holds R1 and waits for R2; P2 holds R2 and waits for R1 — from which the four conditions are read off rather than memorized: mutual exclusion, hold and wait, no preemption, circular wait. Each is then proved load-bearing by a counterfactual that negates exactly one wall: make the resource shareable, demand the atomic all-or-nothing ask, let the kernel repossess, impose the total order — and the freeze thaws four times, in four different ways. Lesson 5.3 industrializes those walks as the four prevention doors, each door a counterfactual with an engineering budget; and lesson 5.4 closes the line by leaving all four walls standing: detection breaks nothing, it only names the freeze. The line's lesson in one clause: prevention is anatomy, weaponized.",
  },
  {
    kind: 'para',
    text: "The state line: the snapshot → the picture → the arithmetic. It opens with what the kernel already keeps — two tables, who holds what and who wants what — and 5.2 rearranges them into the resource-allocation graph, where the two verdicts live: with one instance per type on a ring, the cycle is the deadlock, because the supply of releases inside the ring is zero and stays zero; with several instances, the cycle is necessary but not sufficient, and the dot-count, not the shape, decides. The wait-for projection then shrinks the single-instance picture to circles, and the depth-first walk hunts rings mechanically — marking P1, P2, P3 and convicting on the closing edge, with hungry P4 left outside, waiting but not deadlocked. Lesson 5.3 turns the same state into arithmetic pointed at the future: Work climbs (4,1,2) → (9,4,7) in the safe state, and the pretend-grant that leaves (2,0,1) with zero safe sequences is refused. Lesson 5.4 points the same arithmetic at the present: the detection walk reads allocation and request — never claims — and either finishes everyone, Work to (4,4,3), or stalls at (1,0,0) and indicts the set {P1,P2,P3,P4}.",
  },
  {
    kind: 'para',
    text: "The cost line: the price list → the doors' bills → the banker's premium → the surgeon's fee. It opens in 5.1, where the two resource axes — sharing and preemption — are announced as the price list of the cures to come: whatever the axes refuse, the system must buy with protocol. 5.2's picture is the unit's only free lunch — it adds no data, only arrangement. Then 5.3 prices everything else without mercy: the four doors' bills (idle units and starvation for the atomic ask; preemptible state only for repossession; global discipline for the staircase; the first door simply locked wherever the resource refuses sharing), the banker's three-line premium (the claim fiction, a safety walk re-run on every grant that clears the pre-checks, and the affordable-but-refused request), and the ostrich's standing arithmetic — deadlocks on the order of once a month in many systems, against cures that charge rent every day. 5.4 bills the confession per incident: victims chosen by cost, total rollback, and the wait-count guard that keeps recovery from starving its own chosen.",
  },
  {
    kind: 'figure',
    caption: 'The three bloodlines traced across the four seats. The condition line runs from the derived conditions through the drawn ring to the priced doors and the walls detection leaves intact; the state line runs from the kernel\u2019s two tables through the graph verdicts to the Banker\u2019s walk — Work (4,1,2) climbing to (9,4,7) — and the detection walk\u2019s two endings; the cost line runs from the axes\u2019 price list through the doors\u2019 bills and the banker\u2019s premium to recovery\u2019s census. Each lane is read left to right.',
    svg: os5RBloodlinesSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The bloodlines walked',
    steps: [
      "Take the condition line at full length. Circular wait is read off the frozen witness in 5.1 — the waits close a ring; drawn as that same ring in 5.2 — R1 → P1 → R2 → P2 → R1, visible and searchable; priced in 5.3 as the fourth door, the total-order staircase whose two-inequality contradiction proves the ring cannot close; and left intact in 5.4, where detection names the ring without breaking a single wall.",
      "So follow the state line across the same facts. The kernel's two tables become the graph; the single-instance verdict convicts the ring; the two-instance counterexample — same shape, two dots, no verdict — forces the arithmetic; and the arithmetic runs twice in the unit: forward on claims (the Banker's Work climbing (4,1,2) → (9,4,7)) and on the present's actual requests (the detection walk, healthy to (4,4,3) or stuck at (1,0,0)).",
      "Now the cost line across those same two walks: the state line's arithmetic is the unit's most expensive item — the banker demands foreknowledge and a walk per grant, while detection demands no claims at all, which is exactly why the confession is the family real systems can afford.",
      "Check where the lines cross: the condition line's fourth wall is the state line's favourite shape — every verdict in the unit is a verdict about rings — and every ring verdict is priced on the cost line, from the staircase's obedience to the victim's total rollback.",
      "Hence the unit in one sentence per line: the disease needs four walls at once; the system's state can be seen and computed; and every promise of safety is purchased — in physics, in foreknowledge, or in victims.",
    ],
    answer: 'Three lines, one unit — causes, states, prices — and every seat inherits all three.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where any fact sits',
    text: "When a fact from this unit surprises you — in a lecture, a paper, or a production post-mortem — ask which line it lives on. A cause? Name the wall. A state? Name the verdict and the arithmetic that earns it. A price? Name the currency — physics, foreknowledge, or victims. The answer tells you which seat owns the repair, which seat to reread, and — on the examination — which of the four question families you are actually holding.",
  },
  { kind: 'heading', text: 'The Honest Trades, Repriced' },
  {
    kind: 'para',
    text: "The unit's deepest lessons are prices, and prices decay into vocabulary the moment they are chipped. So the four trades are repriced here in full sentences, both sides stated, every cost named as a measurement rather than a feeling. They are not opinions; each is a census verdict with a walk behind it that you have already climbed once. Read them the way the examination will ask them: never which mechanism, always which bill.",
  },
  {
    kind: 'para',
    text: "Blind law versus judged mercy. Both families purchase the identical guarantee — the system will never enter a deadlocked state — and they pay in different currencies. Prevention is blind law: it rules on the shape of requests before hearing any numbers, needs no ledger, and cannot distinguish a harmless request from a fatal one. Its doors price themselves: the first is locked wherever the resource refuses sharing (a mutex is not a dataset); the second warehouses idle units and starves popular wants; the third is barred wherever state cannot be checkpointed — never the locks, where deadlocks actually breed; only the fourth, the staircase, is affordable, and its currency is obedience. Avoidance is judged mercy: it hears each request, pretends the grant, walks the resulting state, and refuses exactly the requests that would exit the safe region — nothing more, nothing less. Its currency is foreknowledge: maximum claims declared in advance, the one thing arbitrary threads cannot honestly provide.",
  },
  {
    kind: 'para',
    text: "The wheel versus the premium. The banker's single rule — grant only what keeps the state safe — sounds free, and is not, and our ledger's own unsafe witness is the receipt. P0's request (2,1,1) was legal against its need (2,2,1), affordable against the vault (4,1,2), and refused anyway: the pretend-grant drains the last free B, available falls to (2,0,1), no need row fits, zero safe sequences exist, and the rollback restores the tables exactly. That refusal is the premium — utilization surrendered to keep the operating system holding the wheel: while the state is safe, the system decides; the moment it turns unsafe, the processes do. Add the standing charges: the claim fiction, and a safety walk re-run on every request that clears both pre-checks — order $m \\times n^{2}$ for $n$ processes and $m$ classes. A thread asking for units that are sitting free can be told to wait. The banker is not optimizing throughput; it is purchasing a guarantee, and guarantees have premiums.",
  },
  {
    kind: 'formula',
    name: 'The engine room in one subtraction',
    latex: '\\text{Need} = \\text{Maximum claim} - \\text{Allocation}',
    note: 'and one level up, Available = Totals − Σ Allocation = (9,4,7) − (5,3,5) = (4,1,2) — every number in the Banker\u2019s ledger is one subtraction from the number before it, which is why the walk is re-derivable and never worth memorizing.',
  },
  {
    kind: 'para',
    text: "Certainty versus the confession. The prevention and avoidance families sell never — the system will not freeze. The detection family sells a different good: when the freeze comes, it will be found, named, and paid for. The trade is honest because both sides are measurable. On one side, the standing premiums of the first two families — the doors' bills, the claim fiction, the walk per grant. On the other, the confession's per-incident bill: a walk on the request tables (no claims needed, which is why the family fits systems that never promised anything), and then recovery's surgery — termination or preemption, the victim chosen by cost, total rollback, and the wait-count rule that keeps one process from being the eternal victim. Databases, whose transactions do declare their lock intents, are the family's classic tenants: the claims exist, so the freeze can be found, and the victim's bill is priced precisely. The ostrich, meanwhile, buys nothing and pays nothing — until the month the freeze comes and a human pays with a reboot.",
  },
  {
    kind: 'para',
    text: "Physics versus obedience — the staircase's trade, read last because it is the one the industry actually makes. The fourth door breaks circular wait with one total order on resource types and upward-only acquisition, and its proof is two inequalities: every wait points up the numbering, so no chain of waits can bend back to its own start. The bill is not machinery but discipline: the order must be global, known to every process, and maintained forever — Java developers commonly manufacture it with System.identityHashCode, sorting any two locks before acquiring either, and every dynamically acquired pair must re-sort before it locks, or two opposite transfers replay the two-lock echo inside a bank. A single lock acquired out of order re-opens the ring. That is the trade in one sentence: the other doors charge physics or foreknowledge, and physics and foreknowledge are usually unavailable — obedience is always available, and it is cheap exactly until the day someone forgets.",
  },
  {
    kind: 'table',
    caption: 'The four honest trades of the unit, both sides stated.',
    head: ['The trade', 'What it buys', 'What it costs'],
    rows: [
      ['Blind law vs judged mercy — prevention vs avoidance', 'the same guarantee: the system never enters a deadlocked state', 'shape-rules and four doors, three of them locked or dear, vs claims declared in advance and a walk per grant'],
      ['The wheel vs the premium — safety vs utilization', 'the operating system keeps the wheel; safety is a decision, not a hope', 'legal, affordable requests refused — P0\u2019s (2,1,1), rolled back, P0 waits'],
      ['Certainty vs the confession — prevent/avoid vs detect/recover', 'never frozen, versus frozen-then-freed', 'standing premiums vs the per-incident bill — victims by cost, total rollback, the wait-count guard'],
      ['Physics vs obedience — the four doors among themselves', 'the ring cannot close: break any one wall', 'the first three doors charge what the resource forbids; the staircase charges global discipline, forever'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Unsafe is not deadlocked — the nesting, once more',
    text: "The state regions nest like map insets, and the examination's favourite conflation lives between the two inner ones: safe sits inside unsafe, and deadlock sits at the rim of unsafe, never touching safe. Our ledger sat safe with Work (4,1,2) and a sequence climbing to (9,4,7); the pretend state after P0's (2,1,1) sat unsafe — available (2,0,1), zero safe sequences — and nothing more: no process was blocked, and had the five released amicably instead of demanding to their ceilings, no deadlock would ever have formed. Unsafe is a fact about the worst case; deadlocked is a fact about the present. Say the three words in order — safe, unsafe, deadlocked — and refuse every question that skips one.",
  },
  {
    kind: 'para',
    text: "Four trades read in full sentences, and the unit's content is complete. What remains is proof of ownership, and this review will not accept recognition as evidence: a completion review that ends in prose has told you what you read; this one ends in a climb. The next section sets the bar first, then asks ten questions across all four seats — four of recall, four of combination, two of synthesis — with three worked end to end and the rest keyed honestly.",
  },
]

// ==================== seat 5R — part-os5R-c.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 5.R — figure builders (part C): the honest price ladder, the  */
/* self-test grading ledger, and the one-week drill calendar — all    */
/* three used as exercise solution figures. Self-contained.          */
/* ------------------------------------------------------------------ */

function os5RCostLadderSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const cols = [
    {
      x: 22, fill: '#fef3c7', head: 'THE OSTRICH',
      buys: ['zero standing cost —', 'the system runs untouched'],
      bills: ['the rare freeze rots', 'until a human reboots;', 'discipline is delegated'],
      chip: ['shipped by most kernels', '— Linux and Windows'],
    },
    {
      x: 209, fill: '#ffedd5', head: 'PREVENTION',
      buys: ['the deadlock cannot', 'form — one wall broken'],
      bills: ['idle units + starvation;', 'preemptible state only;', 'global discipline'],
      chip: ['the staircase is the', 'affordable door'],
    },
    {
      x: 396, fill: '#fef3c7', head: 'AVOIDANCE',
      buys: ['never exits the safe', 'region — the wheel stays'],
      bills: ['the claim fiction; a walk', 'per grant (m × n²);', 'affordable asks refused'],
      chip: ['the claim fiction keeps', 'it out of the kernels'],
    },
    {
      x: 583, fill: '#ffedd5', head: 'DETECT + RECOVER',
      buys: ['the freeze is found,', 'named, and paid for'],
      bills: ['a walk on the request', 'tables; victims by cost;', 'total rollback; the guard'],
      chip: ['the databases\u2019 family —', 'declared lock intents'],
    },
  ]
  let body = ''
  for (const c of cols) {
    const cx = c.x + 90
    body += `
<rect x="${c.x}" y="64" width="180" height="262" rx="10" fill="${c.fill}" stroke="#16a34a" stroke-width="1.5"/>
<rect x="${c.x + 8}" y="72" width="164" height="26" rx="6" fill="#16a34a"/>
<text x="${cx}" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${c.head}</text>
<text x="${c.x + 12}" y="118" font-size="10.5" font-weight="700" fill="#0f766e" ${halo}>BUYS</text>
<text x="${c.x + 12}" y="136" font-size="11" fill="#0f766e" ${halo}>${c.buys[0]}</text>
<text x="${c.x + 12}" y="154" font-size="11" fill="#0f766e" ${halo}>${c.buys[1]}</text>
<text x="${c.x + 12}" y="184" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>BILLS</text>
<text x="${c.x + 12}" y="202" font-size="11" fill="#166534" ${halo}>${c.bills[0]}</text>
<text x="${c.x + 12}" y="220" font-size="11" fill="#166534" ${halo}>${c.bills[1]}</text>
<text x="${c.x + 12}" y="238" font-size="11" fill="#166534" ${halo}>${c.bills[2]}</text>
<rect x="${c.x + 10}" y="254" width="160" height="50" rx="8" fill="#fcd34d" fill-opacity="0.45" stroke="#ea580c" stroke-width="1.2"/>
<text x="${cx}" y="274" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${halo}>${c.chip[0]}</text>
<text x="${cx}" y="292" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${halo}>${c.chip[1]}</text>`
  }
  return `<svg viewBox="0 0 780 392" role="img" aria-label="The honest price ladder: four postures as columns. The ostrich buys zero standing cost and pays with the rare freeze that rots until a human reboots — shipped by most kernels, Linux and Windows included. Prevention buys a deadlock that cannot form and pays idle units, starvation, preemptible state only, and global discipline — the staircase is the affordable door. Avoidance buys never leaving the safe region and pays the claim fiction, a safety walk per grant, and refused-but-affordable requests. Detection and recovery buy a freeze that is found and named, and pay the walk, victims by cost, total rollback, and the wait-count guard — the databases\u2019 family." ${font}>
  <text x="390" y="28" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534" ${halo}>THE HONEST PRICE LADDER — four postures, four bills</text>
  <text x="390" y="48" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>the ostrich\u2019s arithmetic: the event is rare, the cures charge rent every day</text>${body}
  <text x="390" y="352" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>prevention and avoidance buy the same guarantee — never deadlocked — in different currencies;</text>
  <text x="390" y="372" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>detection buys honesty, and the ostrich buys nothing — until the month it pays everything</text>
</svg>`
}

function os5RSelfTestLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const chip = (x: number, y: number, w: number, t: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="#ffedd5" stroke="#d97706" stroke-width="1.2"/>
<text x="${x + w / 2}" y="${y + 15}" font-size="10.5" fill="#166534" text-anchor="middle" ${halo}>${t}</text>`
  return `<svg viewBox="0 0 760 420" role="img" aria-label="The self-test ladder\u2019s grading design: a three-rung ladder of ten questions — four L1 recall questions on the four conditions, the graph verdicts, the banker\u2019s tables and the recovery census; four L2 combine questions on the two-instance counterexample, the safety walk from (4,1,2) to (9,4,7), the refused request (2,1,1), and the detection walk; two L3 synthesize questions assigning cure families — with the honest bar on the right: own the L1 answers verbatim, walk every L2 question cold, defend one L3 in full sentences; anything less names the seat to restudy." ${font}>
  <defs>
    <marker id="o5RstArr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="46" font-size="13" font-weight="700" fill="#166534" text-anchor="middle" ${halo}>THE SELF-TEST LADDER · 10 QUESTIONS · 3 RUNGS</text>
  <rect x="140" y="90" width="420" height="90" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="160" y="112" font-size="12" font-weight="700" fill="#166534" ${halo}>L3 · SYNTHESIZE — 2 questions</text>
  ${chip(154, 126, 195, '9 · controller vs file server')}
  ${chip(358, 126, 195, '10 · the database vs the kernel')}
  <rect x="90" y="190" width="470" height="90" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.4"/>
  <text x="110" y="212" font-size="12" font-weight="700" fill="#166534" ${halo}>L2 · COMBINE — 4 questions</text>
  ${chip(104, 226, 215, '5 · the two-instance counterexample')}
  ${chip(330, 226, 215, '6 · the walk: (4,1,2) → (9,4,7)')}
  ${chip(104, 252, 215, '7 · P0\u2019s (2,1,1) — refused')}
  ${chip(330, 252, 215, '8 · the detection walk, twice')}
  <rect x="40" y="290" width="520" height="90" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="60" y="312" font-size="12" font-weight="700" fill="#166534" ${halo}>L1 · RECALL — 4 questions</text>
  ${chip(54, 326, 242, '1 · the four conditions + escapes')}
  ${chip(314, 326, 242, '2 · the grammar, the two verdicts')}
  ${chip(54, 352, 242, '3 · the banker\u2019s four tables')}
  ${chip(314, 352, 242, '4 · the recovery census')}
  <path d="M 20 375 L 20 285 L 70 285 L 70 185 L 120 185 L 120 135 L 130 135" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#o5RstArr)"/>
  <text x="24" y="397" font-size="10.5" fill="#d97706" ${halo}>the climb</text>
  <rect x="580" y="90" width="160" height="290" rx="10" fill="#ffedd5" stroke="#d97706" stroke-width="1.6"/>
  <text x="660" y="116" font-size="12.5" font-weight="700" fill="#ea580c" text-anchor="middle" ${halo}>THE HONEST BAR</text>
  <g font-size="10.5" fill="#166534" text-anchor="middle" ${halo}>
    <text x="660" y="142">own all four L1</text>
    <text x="660" y="158">answers verbatim</text>
    <text x="660" y="192">walk every L2</text>
    <text x="660" y="208">question cold</text>
    <text x="660" y="242">defend one L3 in</text>
    <text x="660" y="258">full sentences</text>
    <text x="660" y="292">anything less</text>
    <text x="660" y="308">names the seat</text>
    <text x="660" y="342">then return on</text>
    <text x="660" y="358">the drill week</text>
  </g>
  <g stroke="#fcd34d" stroke-width="1">
    <line x1="600" y1="170" x2="720" y2="170"/>
    <line x1="600" y1="220" x2="720" y2="220"/>
    <line x1="600" y1="270" x2="720" y2="270"/>
    <line x1="600" y1="320" x2="720" y2="320"/>
  </g>
</svg>`
}

function os5RWeekPlanSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const days = [
    { title: 'DAY 1', lines: ['re-derive the', 'four conditions,', 'each with its', 'counterfactual', 'escape'], keeper: true },
    { title: 'DAY 2', lines: ['the two verdicts:', 'one dot decides,', 'many only warn;', 'then the wait-for', 'projection'], keeper: true },
    { title: 'DAY 3', lines: ['name the tables:', 'allocation, max,', 'need, available;', 'the claim-edge', 'vocabulary'], keeper: false },
    { title: 'DAY 4', lines: ['the ledger cold:', 'vault (4,1,2);', 'P3 opens alone;', 'Work climbs to', '(9,4,7); P0 waits'], keeper: true },
    { title: 'DAY 5', lines: ['the recovery', 'vocabulary:', 'termination,', 'preemption,', 'victim, rollback'], keeper: false },
    { title: 'DAY 6', lines: ['the detection', 'walk: healthy', '(4,4,3), stuck', '(1,0,0) — the set', '{P1,P2,P3,P4}'], keeper: true },
    { title: 'DAY 7', lines: ['the full ladder', 'again — ten', 'questions, no', 'notes, graded', 'honestly'], keeper: true },
  ]
  let body = ''
  for (let i = 0; i < days.length; i++) {
    const x = 18 + i * 104
    const cx = x + 49
    const d = days[i]
    const fill = d.keeper ? '#fef3c7' : '#ffedd5'
    const chipStroke = d.keeper ? '#0f766e' : '#d97706'
    const chipText = d.keeper ? 'KEEPER' : 'FORGETTABLE'
    body += `
  <rect x="${x}" y="70" width="98" height="210" rx="10" fill="${fill}" stroke="#16a34a" stroke-width="1.4"/>
  <text x="${cx}" y="92" font-size="12" font-weight="700" fill="#166534" text-anchor="middle" ${halo}>${d.title}</text>
  <g font-size="10" fill="#0f766e" text-anchor="middle" ${halo}>
    <text x="${cx}" y="118">${d.lines[0]}</text>
    <text x="${cx}" y="134">${d.lines[1]}</text>
    <text x="${cx}" y="150">${d.lines[2]}</text>
    <text x="${cx}" y="166">${d.lines[3]}</text>
    <text x="${cx}" y="182">${d.lines[4]}</text>
  </g>
  <rect x="${x + 12}" y="240" width="74" height="20" rx="10" fill="#fcd34d" fill-opacity="0.45" stroke="${chipStroke}" stroke-width="1.2"/>
  <text x="${cx}" y="254" font-size="10" font-weight="700" fill="${chipStroke}" text-anchor="middle" ${halo}>${chipText}</text>`
  }
  return `<svg viewBox="0 0 770 360" role="img" aria-label="The one-week drill calendar: day 1 re-derive the four conditions with their escapes; day 2 the two cycle verdicts and the wait-for projection; day 3 name the banker\u2019s tables and the claim-edge vocabulary; day 4 the ledger cold — vault (4,1,2), P3 opens alone, Work climbs to (9,4,7), P0 waits; day 5 the recovery vocabulary; day 6 the detection walk — healthy (4,4,3), stuck (1,0,0), the frozen set; day 7 the full ten-question ladder again — keepers re-derived, forgettables only re-named." ${font}>
  <text x="385" y="44" font-size="12.5" font-weight="700" fill="#166534" text-anchor="middle" ${halo}>THE ONE-WEEK DRILL — keepers re-derived, forgettables only re-named</text>${body}
  <rect x="60" y="312" width="90" height="20" rx="10" fill="#fcd34d" fill-opacity="0.45" stroke="#0f766e" stroke-width="1.2"/>
  <text x="105" y="326" font-size="10" font-weight="700" fill="#0f766e" text-anchor="middle" ${halo}>KEEPER</text>
  <text x="162" y="326" font-size="10.5" fill="#166534" ${halo}>re-derive it cold, from nothing</text>
  <rect x="400" y="312" width="110" height="20" rx="10" fill="#fcd34d" fill-opacity="0.45" stroke="#d97706" stroke-width="1.2"/>
  <text x="455" y="326" font-size="10" font-weight="700" fill="#d97706" text-anchor="middle" ${halo}>FORGETTABLE</text>
  <text x="522" y="326" font-size="10.5" fill="#166534" ${halo}>drill the name once, then look it up freely</text>
</svg>`
}

export const blocks5Rc: Block[] = [
  { kind: 'heading', text: 'The Self-Test Ladder: Ten Questions, Three Rungs' },
  {
    kind: 'para',
    text: "Take it cold — no notes, no scrolling back, and grading against the keys rather than against the feeling of having understood. The bar is set before the climb and it does not move: the four recall questions are owned verbatim or not at all; every combine question is walked with every state named — every Work value, every verdict, every refusal; and at least one synthesize question is defended in full sentences — the choice, the refused alternative, and the price. Each question carries its rung and its seat, so a failure is not a grade, it is an address: it names exactly where to return. Write your answers down before you read a single key.",
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '[L1 · seat 5.1] State the four conditions verbatim, and attach to each its counterfactual escape in one clause.',
      '[L1 · seat 5.2] Give the grammar of the resource-allocation graph, then the two cycle verdicts — the single-instance law and the multi-instance honesty.',
      '[L1 · seat 5.3] Name the banker\u2019s four tables; give our ledger\u2019s totals (9,4,7) and available (4,1,2); compute one need row from its claim and allocation.',
      '[L1 · seat 5.4] State the recovery census — the two families, the victim rule, the rollback depth, and the starvation guard.',
      '[L2 · seat 5.2] Walk the two-instance counterexample: two dots, both held, each process requesting another — why the same 2-cycle shape is not a verdict.',
      '[L2 · seat 5.3] Run the safety walk cold on our ledger: every Work value from (4,1,2) to (9,4,7), naming the order and why P3 must open.',
      '[L2 · seat 5.3] The unsafe witness end to end: P0 requests (2,1,1) — the three checks, the pretend-grant arithmetic, the verdict, the rollback.',
      '[L2 · seat 5.4] The detection walk twice: where the healthy walk ends, where the stuck walk stalls, and the set the stuck walk returns.',
      '[L3 · seats 5.1 + 5.3] A real-time controller whose state is checkpointable, and a file server holding thousands of unordered locks — assign each its prevention door and price the bill.',
      '[L3 · seats 5.3 + 5.4] A database whose transactions declare lock intents, and a kernel serving arbitrary threads — assign each its posture and defend against the other three.',
    ],
  },
  {
    kind: 'para',
    text: "Three of the ten are worked end to end below — one per rung — because a ladder is best demonstrated by climbing it in front of you: question 1 shows what verbatim ownership sounds like, question 6 shows a cold walk with every state named, and question 10 shows a defense with the alternatives refused by name. The remaining seven keys are tabled afterwards, each as a checkable fact rather than a nudge.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. The self-test worked',
    steps: [
      "Take question 1 at the recall rung. The four conditions, in the census's own words: mutual exclusion — at least one resource held in nonsharable mode, one holder at a time, other requesters delayed; hold and wait — a process holding at least one resource while waiting for more held by others; no preemption — resources released only voluntarily by their holders, after the work is done; circular wait — a set of waiting processes each waiting for a resource the next member holds.",
      "So attach the escapes, one clause each: make it shareable — the read-only dataset, both hold it, neither waits; ask atomically — the all-or-nothing request, a waiter holds nothing; let the kernel repossess — preemptible state only, the CPU and memory pages, never a mutex mid-section; impose the total order — everyone acquires upward, so no wait points down.",
      "Now question 6 at the combine rung, walked cold: Work starts at the vault (4,1,2). P3 is the only row that fits — need (2,1,1): 2 ≤ 4, 1 ≤ 1, 1 ≤ 2 — while P0 fails on B (2 > 1), P1 on C (3 > 2), P2 on A (5 > 4), P4 on B (2 > 1). Admit P3 and it returns its allocation (0,1,1): Work becomes (4,2,3).",
      "Check the climb: P0 returns (1,0,1) → (5,2,4); P1 returns (2,1,0) → (7,3,4); P2 returns (1,1,2) → (8,4,6); P4 returns (1,0,1) → (9,4,7) — the totals, and the sequence ⟨P3, P0, P1, P2, P4⟩ is safe.",
      "Now question 10 at the synthesize rung: the database's transactions declare their lock intents, so the claims exist honestly — and the databases' classic tenancy is the confession family: let it happen, detect by the request-table walk, recover by victim, and pay per incident. The kernel cannot extract maximum claims from arbitrary threads — the claim fiction bars avoidance; prevention is only as affordable as its fourth door; so the kernel ships the ostrich plus discipline: lock-ordering rules for developers, and lockdep-style checkups at development time instead of cures in production.",
      "Check the defense names its refused alternatives: avoidance — impossible, no honest claims; prevention — only the staircase, and only where developers obey; detection — possible, but a walk with no claims to guide it and a victim's bill per incident. Hence: database → detection and recovery; kernel → the ostrich with lock discipline. Two honest postures, both priced.",
    ],
    answer: 'Three rungs in miniature — recall verbatim, walk cold with every state named, defend in full sentences with the alternatives refused by name.',
  },
  {
    kind: 'table',
    caption: 'The honest keys for the seven questions not worked above.',
    head: ['Question', 'The honest key'],
    rows: [
      ['2 · the grammar and the verdicts', 'Circles for processes, rectangles with one dot per instance; request edges process → resource, assignment edges resource → process. One instance per type on the cycle — the cycle is the deadlock; several instances — necessary but not sufficient.'],
      ['3 · the banker\u2019s four tables', 'Allocation, maximum claim, need, available; totals (9,4,7), held column sums (5,3,5), vault (4,1,2); need = claim − allocation, row by row.'],
      ['4 · the recovery census', 'Termination versus preemption; the victim chosen by cost; total rollback — restart from the beginning; the wait-count rule — no process is the eternal victim.'],
      ['5 · the two-instance counterexample', 'R with two dots, both held, each process requesting another — the same wait-for 2-cycle P1 → P2 → P1, yet a release can break the ring; the shape warns, the arithmetic rules.'],
      ['7 · the unsafe witness', 'Check 1 passes: (2,1,1) ≤ (2,2,1). Check 2 passes: (2,1,1) ≤ (4,1,2). The pretend-grant leaves (2,0,1) — the last B gone — no row fits, zero safe sequences; refused, rolled back, P0 waits.'],
      ['8 · the detection walk', 'It reads allocation and request, never claims; healthy — every process finishes, Work climbs to (4,4,3); stuck — Work stalls at (1,0,0) and the frozen set is {P1,P2,P3,P4}.'],
      ['9 · the controller versus the file server', 'The controller\u2019s state is checkpointable — the third door, preemption, bill: the repositioning machinery. The server\u2019s thousands of locks — the fourth door, the staircase, bill: global discipline. The first door is locked by the resource; the second warehouses idle locks and starves popular ones.'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Grade against the keys',
    text: "The temptation after a unit review is to grade yourself on recognition — the keys look familiar, so the unit feels owned. Recognition is not recall. Close the lesson, write the four conditions from nothing, walk the ledger with every Work value named, defend the database-versus-kernel choice aloud, and only then compare. The keys are honest only if the comparison happens after the writing, never before — and the drill week exists precisely because one honest climb is not yet ownership.",
  },
  { kind: 'heading', text: 'The Drill Week and the Doorstep to Chapter 6' },
  {
    kind: 'para',
    text: "The unit now splits into keepers and forgettables, and the split is about re-derivation, not importance. The keepers: the four conditions with their escapes — the unit's load-bearing derivation; the two cycle verdicts — the difference between a proof and a suspicion is a dot-count; the Banker's walk on our ledger, every Work value from (4,1,2) to (9,4,7), with P3 the only opening and P0's (2,1,1) refused; and the detection walk's two endings — healthy to (4,4,3), stuck at (1,0,0), the frozen set {P1,P2,P3,P4}. If you can re-derive those cold, everything else in the unit is reconstructible from them. The forgettables: the table names — allocation, maximum claim, need, available — the claim-edge vocabulary, and the recovery terms' full phrasing: real knowledge, cheap to look up, and safe to look up precisely because the keepers give you the structure the names attach to.",
  },
  {
    kind: 'para',
    text: "The week alternates the load so no day is heavy and every keeper returns at least twice. Days 1, 2, 4 and 6 re-derive the keepers — the conditions, the verdicts, the ledger, the detection walk. Days 3 and 5 drill the names once each, which is all a forgettable is asked to give: a name re-said aloud twice in a week is a name you will recognize forever, and recognition is its whole job. Day 7 is the full ten-question ladder again, cold, graded against the same bar. The table below is our week; the exercise set's last question asks you to commit your own, and its solution figure draws the calendar.",
  },
  {
    kind: 'table',
    caption: 'The one-week drill: keepers re-derived, forgettables only re-named.',
    head: ['Day', 'The drill', 'Type'],
    rows: [
      ['Day 1', 'Re-derive the four conditions, each with its counterfactual escape; then the starvation-versus-deadlock distinction', 'Keeper'],
      ['Day 2', 'The two cycle verdicts cold — one dot decides, many only warn — then the wait-for projection', 'Keeper'],
      ['Day 3', 'Name the forgettables: the four table names, the claim-edge vocabulary', 'Forgettable'],
      ['Day 4', 'The ledger cold: totals (9,4,7), vault (4,1,2), P3 the only opening, Work to (9,4,7), P0\u2019s (2,1,1) refused', 'Keeper'],
      ['Day 5', 'The recovery vocabulary: termination, preemption, victim by cost, total rollback, the wait-count guard', 'Forgettable'],
      ['Day 6', 'The detection walk: healthy to Work (4,4,3) versus stuck at (1,0,0), the frozen set {P1,P2,P3,P4}', 'Keeper'],
      ['Day 7', 'The full ten-question ladder again, no notes, graded against the same bar', 'Keeper'],
    ],
  },
  {
    kind: 'para',
    text: "The doorstep itself is a priced resource. This unit ends where chapter 6 begins: the resource classes we have been charging — memory pages and file handles among them — return as the customers and the merchandise. Chapter 6, Memory Management, takes up the great preemptible resource: the page that can be saved, revoked and restored, the very property 5.1's third counterfactual named as preemption's licence — and the very property the mutex will never have, which is why deadlocks live where they live. The tables return too: the kernel's who-holds-what bookkeeping grows an address translation, and the banker's questions — how much is free, who can finish, what may be granted — reappear as allocation questions asked a thousand times a second. When you open chapter 6, its first move should feel like a handoff you have already priced.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What the examiner asks of this unit',
    text: "The GATE CSE and UGC NET registers treat the deadlock unit as computation and verdict, not vocabulary: produce the four conditions verbatim and attach each escape; rule on a cycle by its dot-count — the single-instance law against the multi-instance honesty; walk a Banker's ledger to the last digit — need from claims minus holdings, the vault from totals minus held, the first move, the safe sequence, then the three checks on one request; and name the frozen set a detection walk returns. The repeat marks are the numbers — totals (9,4,7), available (4,1,2), P3 the only opening, Work to (9,4,7), P0's (2,1,1) refused, the frozen set {P1,P2,P3,P4} — because they are checkable in one line and wrong in many. The unit's register in one sentence: the conditions, the verdicts, the arithmetic and the frozen set, produced cold.",
  },
  {
    kind: 'para',
    text: "The unit is complete. The disease was anatomized rather than asserted; the picture was drawn from bookkeeping the kernel already kept; the cures were priced without mercy; and the confession was written honestly, with the victims' bill on display. Four seats, one chain, three bloodlines, four honest trades, ten questions, one drill week. Chapter 6 is waiting at the door with the pages in its hands.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The unit\u2019s first census: what exactly must hold for a deadlock to form, and what does the census say about breaking the conditions?',
        options: [
          'All four conditions — mutual exclusion, hold and wait, no preemption, circular wait — must hold simultaneously; each is necessary, and breaking any one dissolves the deadlock.',
          'Only circular wait is necessary — the other three are conveniences that make deadlocks more likely but not possible.',
          'The four conditions are sufficient individually: any one of them, alone, freezes a set of processes.',
          'Mutual exclusion and hold and wait are jointly sufficient; no preemption and circular wait are optional refinements.',
          'The conditions are folklore; a deadlock needs only two processes and two resources in the wrong mood.',
        ],
        answer: 0,
        explain: 'The census is exact: the four conditions are jointly necessary — 5.1 derived each one from the frozen witness and then proved it load-bearing by negating it alone and watching the freeze thaw, so option 0 is the verdict. Option 1 demotes three load-bearing walls to conveniences: each of the four counterfactual walks — the shareable dataset, the atomic ask, the kernel that repossesses, the total order — broke exactly one condition and dissolved the deadlock. Option 2 confuses necessary with sufficient: no condition freezes anything alone; all four must hold at once. Option 3 invents a pair the census never names, and the derivation is the whole point: four walls, four audits, four thaws. Option 4 is the ostrich speaking, not the anatomist — the unit\u2019s business was precisely to replace moods with mechanisms.',
      },
      {
        q: 'In the resource-allocation graph, when does a cycle carry a verdict, and when only a warning?',
        options: [
          'Never — a cycle is always just a suspicion; only the banker\u2019s arithmetic can rule.',
          'Always — any cycle in the graph is a deadlock, whatever the dot-counts say.',
          'Only in the wait-for projection, where the resource rectangles have been deleted.',
          'When every resource type on the cycle has exactly one instance, the cycle is the deadlock; with several instances, the cycle is necessary but not sufficient.',
          'Only when a hungry process stands outside the ring, watching the frozen set.',
        ],
        answer: 3,
        explain: 'The single-instance law is the pinned verdict: with one instance per resource type on the cycle, no release can ever occur inside the ring, so the cycle is the deadlock — and with several instances a cycle is necessary but not sufficient, so option 3 states both halves correctly. Option 0 forgets the strong verdict: in the single-instance world the graph alone rules, and avoidance there even runs on the graph with claim edges. Option 1 forgets the honesty the two-instance counterexample taught — two dots, both held, each process requesting another, the same 2-cycle shape in the wait-for read, and yet a release can break the ring. Option 2 inverts the relationship: the wait-for projection is legal exactly in the single-instance world, so it carries the strong verdict rather than being its only home. Option 4 confuses the census\u2019s hungry bystander — P4 outside the ring, hungry, not deadlocked — with a condition of the verdict; the bystander is the lesson that the set, not the whole system, is the unit of the disease.',
      },
      {
        q: 'Our own ledger — totals (9,4,7), available (4,1,2), need rows P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2). Where can the safety walk begin, and where does the witness sequence end?',
        options: [
          'P0 opens the walk, and the index order P0, P1, P2, P3, P4 ends at Work (9,4,7).',
          'P3 is the only first move — the only need row that fits (4,1,2) coordinate by coordinate — and the sequence P3, P0, P1, P2, P4 climbs Work from (4,1,2) to (9,4,7).',
          'P2 opens, because finishing the largest holder returns the most units to Work.',
          'P1 opens, because its need row wants no B at all.',
          'No process fits the vault; the ledger\u2019s state is unsafe and the walk cannot start.',
        ],
        answer: 1,
        explain: 'The engine-verified walk is exact: P3\u2019s (2,1,1) is the only row that fits (4,1,2) — 2 ≤ 4, 1 ≤ 1, 1 ≤ 2 — while P0 fails on B (2 against 1), P2 on A (5 against 4), P4 on B (2 against 1), and P1 on C (3 against 2); then the index-order climb P3, P0, P1, P2, P4 takes Work (4,1,2) → (4,2,3) → (5,2,4) → (7,3,4) → (8,4,6) → (9,4,7), the totals — so option 1 is the walk. Option 0 fails twice: P0\u2019s B column bars the opening, and the walk cannot run in index order from P0. Option 2 inverts the rule — the walk admits on need, not on allocation; holding much does not help if the remaining claim does not fit the vault. Option 3 is the honest near-miss: P1 wants no B, but its C column asks 3 where the vault holds 2, so it cannot open either. Option 4 confuses a tight opening with no opening: one row fits, a safe sequence exists, and the state is safe — tight is not unsafe.',
      },
      {
        q: 'Lesson 5.4\u2019s confession ran the detection walk twice on the same census. What did the two walks establish?',
        options: [
          'Both walks finished every process — the detection walk only confirms that the system is healthy.',
          'The stuck walk stalled at Work (1,0,0) and indicted the whole system: every process, healthy or frozen, is deadlocked.',
          'The healthy walk finished every process and climbed Work to (4,4,3); the stuck walk stalled at Work (1,0,0), no unfinished request row fitting — so the deadlocked set is {P1,P2,P3,P4}.',
          'The walk is the Banker\u2019s safety walk under a new name — it reads maximum claims and rules on the future.',
          'The hungry P4 of the wait-for ring was the walk\u2019s first victim, terminated to break the cycle.',
        ],
        answer: 2,
        explain: 'The two-walk census is pinned: the healthy variant finishes every process and Work climbs to (4,4,3), the totals; the stuck variant stalls at Work (1,0,0) with no unfinished process\u2019s request row fitting, and the walk\u2019s honest return is the deadlocked set {P1,P2,P3,P4} — option 2 states both endings. Option 0 is half the lesson: one walk confirmed health, the other found the freeze. Option 1 over-reaches: detection names the frozen set precisely so the processes outside it — like the hungry bystander of the wait-for ring — are not punished with the guilty; a blocked process outside a ring is waiting, not deadlocked. Option 3 names the family boundary wrongly: detection reads the allocation and request tables, what processes are asking now — never the maximum claims; the claim fiction is avoidance\u2019s burden, which is why detection can run on systems that never promised anything. Option 4 invents an order the census never gave: in the wait-for census P4 stands hungry outside the 3-cycle — hungry, not deadlocked — and recovery\u2019s victim is chosen by cost, not by hunger.',
      },
      {
        q: 'Why do most production kernels — Linux and Windows among them — ship the ostrich posture on deadlocks?',
        options: [
          'Because deadlocks are impossible in kernel space — the hardware forbids the four conditions.',
          'Because the Banker\u2019s safety walk is forbidden in kernel code by licensing.',
          'Because the prevention doors are unproven — no counterfactual walk has ever cleared review.',
          'Because detection\u2019s matrix walk costs more than recovery\u2019s victims are worth.',
          'Because deadlocks are rare — on the order of once a month in many systems — while the cure families charge rent every day; the arithmetic favours paying nothing standing and delegating the discipline to developers.',
        ],
        answer: 4,
        explain: 'The ostrich\u2019s argument is arithmetic, not denial: the event is rare, the cures charge standing costs, and against a rare event standing costs are a bad purchase — so the kernel pays nothing standing, tells developers to write with lock discipline, and ships the checkups instead of the cures (Linux\u2019s lockdep, a development tool watching acquisitions against ordering rules, saw deadlock reports fall by an order of magnitude within a few years of its 2006 debut, and later revisions extended the checking to user applications\u2019 Pthreads mutexes). Option 4 is that arithmetic. Option 0 is false — the four conditions live most comfortably in kernel space, where every mutex is a single-instance, non-preemptible resource. Option 1 invents a legal barrier; the real barrier is the claim fiction — a kernel cannot extract honest maximum claims from arbitrary threads. Option 2 contradicts the four counterfactual walks: every door is proven; the question is always the bill. Option 3 misprices the confession family: detection is precisely the family for users who find prevention and avoidance too expensive, and its bill is paid only when the freeze is found.',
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
            q: 'State the four conditions of deadlock verbatim, and attach to each the counterfactual escape that breaks it, in one clause.',
            solution: [
              'Take the frozen witness first — P1 holds R1 and waits for R2 while P2 holds R2 and waits for R1 — because the conditions are read off it, not recited at it.',
              'So condition one, mutual exclusion: at least one resource is held in nonsharable mode, one holder at a time, other requesters delayed; its escape is to make the resource shareable — the read-only dataset, where both hold it and neither waits.',
              'Now condition two, hold and wait: a process holds at least one resource while waiting for more held by others; its escape is the atomic, all-or-nothing ask, under which a waiter holds nothing at all.',
              'Check condition three, no preemption: resources are released only voluntarily by their holders, after the work is done; its escape is letting the kernel repossess — sound only where state can be saved and restored, so preemptible state only.',
              'Hence condition four, circular wait: a set of waiting processes each waiting for a resource the next member holds; its escape is the total order, everyone acquiring upward, so no wait ever points down.',
            ],
            answer: 'All four necessary; each escape is a prevention door, and breaking any one wall dissolves the deadlock.',
          },
          {
            q: 'Give the grammar of the resource-allocation graph, then the two cycle verdicts — the single-instance law and the multi-instance honesty.',
            solution: [
              'Take the grammar: processes are circles; resources are rectangles with one dot per instance; a request edge runs from a process circle to a resource rectangle; an assignment edge runs from a resource rectangle to a process circle.',
              'So the strong verdict: if every resource type on a cycle has exactly one instance, the cycle is the deadlock — the supply of releases inside the ring is zero and stays zero.',
              'Now the honest verdict: with several instances per type, a cycle is necessary but not sufficient — the ring may still be broken by a release.',
              'Check it on the pinned counterexample: one resource with two dots, both assigned, each process requesting one more instance — the wait-for read shows the same 2-cycle P1 → P2 → P1, yet a finishing holder returns an instance and the ring opens.',
              'Hence the dot-count, not the shape alone, decides — and that honesty is exactly why 5.3 needs arithmetic where the graph cannot rule.',
            ],
          },
          {
            q: 'Name the banker\u2019s four tables. Then, from our ledger — totals (9,4,7), available (4,1,2) — compute P2\u2019s need row from its maximum claim (6,2,4) and allocation (1,1,2), and verify the vault from the column sums.',
            solution: [
              'Take the four tables: allocation (held now), maximum claim (the promise), need (the unspent promise), and available (the vault).',
              'So compute P2\u2019s need row: $(6,2,4) - (1,1,2) = (5,1,2)$ — claim minus allocation, coordinate by coordinate.',
              'Now the column sums of the allocation table: A holds $1+2+1+0+1 = 5$; B holds $0+1+1+1+0 = 3$; C holds $1+0+2+1+1 = 5$ — the held total is (5,3,5).',
              'Check the vault: $(9,4,7) - (5,3,5) = (4,1,2)$ — the pinned available vector.',
              'Hence the full need column: P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2) — every number one subtraction from the one before it.',
            ],
            answer: 'Need P2 = (5,1,2); held (5,3,5); the vault verifies as (4,1,2).',
          },
          {
            q: 'State the recovery census: the two families, the victim rule, the rollback depth, and the starvation guard.',
            solution: [
              'Take the two families: termination — abort the deadlocked processes, all at once or one at a time until the ring breaks — and preemption — take resources away from chosen victims and hand them to the frozen waiters.',
              'So the victim rule: selection by cost — recovery weighs what the candidate holds, how far it has run, and what restarting it spends, and picks the cheapest exit from the ring.',
              'Now the rollback depth: total rollback — the victim loses everything and restarts from the beginning; the census\u2019s world has no mid-task checkpoints to roll back to.',
              'Check the guard: the wait-count rule — a process can be picked as victim only a bounded number of times, or it starves as the eternal victim; 5.1\u2019s starvation distinction riding again inside the cure.',
              'Hence the census in one line: recovery buys the ring\u2019s breaking at the victim\u2019s expense, and the guard keeps that expense from landing on the same process forever.',
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Classify the two scenes: a single printer scheduled by priority, where a low-priority job waits all day while higher-priority jobs arrive and finish; and the witness {P1, P2}, each holding one resource and waiting for the other\u2019s. Name each phenomenon and state the exact relationship.',
            solution: [
              'Take the printer queue: the low-priority job waits indefinitely, but every job ahead of it finishes and releases the printer — the waited-for events keep happening, just never for that job, and no cycle ever closes.',
              'So that scene is starvation — indefinite waiting without a cycle, a queue that moves without you.',
              'Now the witness: P1 waits only for P2\u2019s release and P2 waits only for P1\u2019s, and both are blocked before their releases — the waits close a ring, and the supply of releases inside it is zero forever.',
              'Check the relationship: deadlock is a frozen set — every member waits for an event only a member could cause — while starvation is a queue; every deadlocked process is thereby also starved, but starvation needs no deadlock.',
              'Hence the two phenomena take different cures: a fairness or aging rule answers the queue; only breaking one of the four walls answers the ring — which is why conflating them loses examination marks.',
            ],
            answer: 'The printer queue is starvation (waiting without a cycle); the witness is deadlock (a frozen set); deadlock implies starvation of its members, never the converse.',
          },
          {
            q: 'Walk the pinned 2-cycle aloud and give its verdict; then walk the two-instance counterexample and say exactly why the same shape does not convict.',
            solution: [
              'Take the pinned ring: R1\u2019s single dot is assigned to P1, R2\u2019s single dot to P2, P1 requests R2, and P2 requests R1 — read clockwise: R1 → P1 → R2 → P2 → R1.',
              'So the verdict: one dot per rectangle means P2 can proceed only after P1 releases, and P1 only after P2 releases — each waits for the other, each is blocked, and the supply of releases inside the ring is zero forever: the cycle is the deadlock.',
              'Now the counterexample: a single resource type R with two dots, both assigned — one instance to P1, one to P2 — and each process requests one more instance of R.',
              'Check the wait-for read: P1 → P2 → P1, the same 2-cycle shape as the deadlocked pair; yet the verdict cannot follow, because a finishing holder returns an instance, the request is granted, and the ring opens — a release can break it.',
              'Hence the difference is the dot-count, not the shape: with several instances the cycle is necessary but not sufficient — the graph warns, and only the arithmetic can rule.',
            ],
          },
          {
            q: 'Run the safety walk cold on our ledger. Give Work after each admission, name the order, and say why P3 must open.',
            solution: [
              'Take the vault: Work starts at the available vector (4,1,2), and the unfinished rows are the need rows P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2).',
              'So test every row against the vault: P0 fails on B (2 where 1), P1 fails on C (3 where 2), P2 fails on A (5 where 4), P4 fails on B (2 where 1); only P3\u2019s (2,1,1) fits — 2 ≤ 4, 1 ≤ 1, 1 ≤ 2.',
              'Now admit P3: it runs to completion and returns its allocation (0,1,1), so Work becomes $(4,1,2) + (0,1,1) = (4,2,3)$.',
              'Check the climb in index order: P0 returns (1,0,1) → $(5,2,4)$; P1 returns (2,1,0) → $(7,3,4)$; P2 returns (1,1,2) → $(8,4,6)$; P4 returns (1,0,1) → $(9,4,7)$ — the system totals.',
              'Hence the sequence ⟨P3, P0, P1, P2, P4⟩ is safe, P3 is the only possible opening, and the state is safe — tight at the first step, never unsafe.',
            ],
            answer: 'P3 opens alone; Work walks (4,1,2) → (4,2,3) → (5,2,4) → (7,3,4) → (8,4,6) → (9,4,7).',
          },
          {
            q: 'The unsafe witness, end to end: P0 requests (2,1,1). Run the three checks, give the pretend-grant arithmetic, and the verdict.',
            solution: [
              'Take check one, the promise: is $(2,1,1) \\le (2,2,1)$, P0\u2019s need? 2 ≤ 2, 1 ≤ 2, 1 ≤ 1 — pass; P0 stays inside its declared claim.',
              'So check two, the shelf: is $(2,1,1) \\le (4,1,2)$, the vault? Pass — the units exist and are free right now.',
              'Now the pretend-grant: available $(4,1,2) - (2,1,1) = (2,0,1)$; allocation P0 $(1,0,1) + (2,1,1) = (3,1,2)$; need P0 $(2,2,1) - (2,1,1) = (0,1,0)$.',
              'Check the walk on the pretend state: the request drained the last free B — 4 exist, 3 were allocated, the fourth is now gone — and no need row fits (2,0,1): P0 wants a B, P3 wants a B, P4 wants two B, P2 wants 5 A where 2 remain, and P1, wanting no B at all, is refused by the C column instead — 3 C where 1 remains.',
              'Hence zero safe sequences: the pretend state is unsafe, the grant is refused, the tables roll back to available (4,1,2), allocation P0 (1,0,1), need P0 (2,2,1) — and P0 waits: legal, affordable, and refused anyway.',
            ],
            answer: 'Refused — both pre-checks pass, the pretend-grant leaves zero safe sequences; rollback, P0 waits.',
          },
          {
            q: 'The detection walk, twice. State where the healthy walk ends, where the stuck walk stalls, what set the stuck walk returns, and how the walk treats processes that stand outside the frozen set.',
            solution: [
              'Take the two tables detection reads: allocation and request — actual asks, not promised claims; the maximum-claim fiction is avoidance\u2019s burden, not detection\u2019s.',
              'So the healthy walk: Work starts at the available vector, and each process whose request row fits is finished and returns its allocation — every process finishes, and Work climbs to (4,4,3), the totals.',
              'Now the stuck walk: Work stalls at (1,0,0) — no unfinished process\u2019s request row fits, nothing is returned, and the walk cannot move.',
              'Check the return: the deadlocked set is {P1,P2,P3,P4} — precisely the frozen members, not the whole system.',
              'Hence the verdict vocabulary: a process outside the frozen set is blocked or running — waiting, not deadlocked, like the hungry bystander of the wait-for ring — and detection names the ring so recovery punishes only its members.',
            ],
            answer: 'Healthy: Work to (4,4,3). Stuck: Work (1,0,0), deadlocked set {P1,P2,P3,P4}; outsiders are waiting, not deadlocked.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A real-time controller may lose its quantum at any tick and checkpoints its state; a file server holds thousands of locks with no order among them. Assign each the honest cure and price the bill.',
            solution: [
              'Take the controller: its resources are preemptible state — CPU and registers, saveable and restorable — which is exactly the licence the third door requires.',
              'So the honest cure is preemption: let the kernel repossess; a waiter\u2019s holdings are cold, and confiscation is sound wherever state can be checkpointed and restored.',
              'Now the file server: its locks are single-instance, non-preemptible, and too many to order by hand overnight — the first door is locked by the resource, and the second warehouses idle locks while starving popular ones.',
              'Check the affordable door: the total-order staircase — one global numbering of lock types, everyone acquiring upward — costs discipline, not physics, and the two-inequality contradiction proves the ring cannot close.',
              'Hence both bills, stated honestly: the controller pays the repositioning machinery (and the honesty that preemption never applies to locks), while the server pays eternal obedience — and a single new lock acquired out of order re-opens the ring.',
            ],
            answer: 'Controller → the third door (preemption), bill: checkpoint machinery. File server → the fourth door (the staircase), bill: global discipline, forever.',
          },
          {
            q: 'A database whose transactions declare their lock intents, and a kernel serving arbitrary user threads. Assign each its posture and defend against the other three.',
            solution: [
              'Take the database: the claims exist honestly — transactions can declare the locks they will take — so the system can afford to let a deadlock happen, run the detection walk on the request tables, and recover by victim; databases are that family\u2019s classic tenants.',
              'So consider the kernel: arbitrary threads cannot be made to declare maximum claims — the claim fiction is the deepest reason avoidance cannot ship there.',
              'Now check prevention: only as affordable as its fourth door — the staircase is real advice, but a kernel cannot force every driver to obey a global lock order.',
              'Check detection on the kernel: it could run the walk, but with no claims to guide it the walk is a standing cost hunting a rare event — deadlocks on the order of once a month in many systems, against cures charging rent daily.',
              'Hence the assignments: database → detection and recovery, paying per incident; kernel → the ostrich plus lock discipline at development time, with lockdep-style checkups shipped instead of cures — two honest postures, both priced.',
            ],
          },
          {
            q: 'The prevention doors, repriced. For each workload — (a) a shared read-only dataset, (b) a real-time process whose state is checkpointable, (c) a large graph of mutex locks — pick the door and name the exact bill, refusing the doors that do not open. The solution figure draws the price ladder.',
            solution: [
              'Take workload (a): the dataset is shareable by nature, so the first door opens — mutual exclusion cannot apply to a resource several processes may hold at once, and the bill is only the honesty that a printer is not a dataset: where semantics forbid sharing, the door is locked.',
              'So workload (b): checkpointable state is preemptible, and the third door opens — the bill is the repositioning machinery, plus the honesty that this door never applies to locks or printers.',
              'Now workload (c): locks are single-instance and non-preemptible, so the first door is locked by definition; the second door — request everything at once — warehouses idle locks and starves popular ones; the third is barred — you may preempt a timeslice, never a mutex mid-section; only the fourth opens.',
              'Check the fourth door\u2019s bill against the ladder: the staircase — one total order, upward-only acquisition — charges global discipline, and its proof is two inequalities: no wait points down, so no chain can bend home.',
              'Check the pattern the ladder shows: of prevention\u2019s four doors, one is limited by the resource, one charges idle units and starvation, one charges preemptible state, and only one is affordable — and its currency is obedience.',
              'Hence the unit\u2019s standing advice, unchanged since 5.3: share what the resource allows, preempt what the state allows, and order everything else — the staircase is the door the industry actually uses.',
            ],
            figures: [
              {
                caption: 'The honest price ladder: the ostrich, prevention, avoidance, and detection-and-recovery side by side — what each buys, what each bills, and who ships it; prevention\u2019s affordable door is the staircase, and its currency is discipline.',
                svg: os5RCostLadderSvg(),
              },
            ],
          },
          {
            q: 'Design your own ten-question self-test ladder for this unit: choose the rungs, place at least one question on each of the four seats, set the grading bar, and state what a failure names. The solution figure draws our own grading design.',
            solution: [
              'Take the rung structure: three rungs — L1 recall, four questions; L2 combine, four; L3 synthesize, two — so the ladder climbs from producing facts to defending choices.',
              'So place the seats: one L1 per seat — the four conditions with escapes (5.1), the grammar and the two verdicts (5.2), the four tables with one need row computed (5.3), and the recovery census (5.4).',
              'Now the L2 middle: one walk per seat\u2019s engine — the two-instance counterexample (5.2), the safety walk with every Work value (5.3), the refused request (5.3), and the detection walk\u2019s two endings (5.4).',
              'Check the L3 top: two defenses — assign a cure family to a workload and refuse the alternatives by name, because synthesis is a choice with a bill attached.',
              'Hence the grading bar, set before the climb: L1 owned verbatim, every L2 walked cold with every state named, one L3 defended in full sentences — and any failure is an address (the seat to restudy), never a grade.',
            ],
            figures: [
              {
                caption: 'Our own grading design for the ten-question ladder: three rungs — four recall, four combine, two synthesize — with the honest bar on the right: L1 verbatim, every L2 walked cold, one L3 defended in full sentences; anything less names the seat.',
                svg: os5RSelfTestLedgerSvg(),
              },
            ],
          },
          {
            q: 'Design your own one-week drill: split the unit into keepers you re-derive and forgettables you only re-name, assign each item to a day, and state what day 7 must prove. The solution figure draws our own calendar.',
            solution: [
              'Take the split first. Keepers — the four conditions with their escapes, the two cycle verdicts, the Banker\u2019s walk (Work (4,1,2) → (9,4,7) with P3 opening), and the detection walk\u2019s two endings (healthy (4,4,3), stuck (1,0,0), the frozen set {P1,P2,P3,P4}). Forgettables — the table names (allocation, maximum claim, need, available), the claim-edge vocabulary, and the recovery census\u2019s full phrasing.',
              'So assign the load: days 1, 2, 4 and 6 re-derive the keepers — the conditions, the verdicts, the ledger, the detection walk; days 3 and 5 drill the names once each.',
              'Now space the returns: every keeper is met at least twice in the week, and no day carries more than one re-derivation — the load is alternated, not stacked.',
              'Check the split\u2019s principle: keepers are what you must rebuild from nothing; forgettables are names that only need recognizing, safe to look up precisely because the keepers give them structure.',
              'Hence day 7: the full ten-question ladder again, cold and unaided, graded against the same bar — the week\u2019s proof of ownership, and the calendar in the figure is ours.',
            ],
            answer: 'A week in which keepers are re-derived on days 1, 2, 4 and 6, names drilled once on days 3 and 5, and day 7 re-runs the ten-question ladder cold.',
            figures: [
              {
                caption: 'Our own one-week drill calendar: seven day cards alternating keepers — re-derived cold — with forgettables, whose names are drilled once; day 7 re-runs the full ten-question ladder under the same bar.',
                svg: os5RWeekPlanSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 5.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson51: Lesson = {
  id: 'os-the-four-conditions-derived',
  number: '5.1',
  title: 'The Four Conditions, Derived',
  concepts: ['the system model: request, use, release; sharable vs dedicated, preemptible vs not', 'the deadlock witness: P1 holds R1 and waits for R2, P2 holds R2 and waits for R1', 'the four conditions: mutual exclusion, hold and wait, no preemption, circular wait', 'the counterfactual escapes: share it, ask atomically, preempt it, order the total', 'the necessity logic: all four necessary, break any one and the deadlock cannot form', 'the starvation distinction: indefinite waiting without a cycle against the frozen set'],
  objectives: ['name the four resource operations and the two resource axes', 'walk the two-process, two-resource witness event by event', 'state each of the four conditions in the banked wording', 'walk each counterfactual and say which condition it breaks', 'argue the necessity logic from the counterfactuals', 'distinguish a starving process from a deadlocked set'],
  prerequisites: ['os-classic-problems-solved', 'os-semaphores-locks-traced', 'os-the-race-problem-computed'],
  sources: ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks51a, ...blocks51b, ...blocks51c],
}

// ---------------------------------------------------------------------------
// Lesson 5.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson52: Lesson = {
  id: 'os-the-resource-allocation-graph',
  number: '5.2',
  title: 'The Resource-Allocation Graph',
  concepts: ['the RAG grammar: circles for processes, rectangles with instance dots for resources, request and assignment edges', 'the single-instance law: a cycle in the RAG is deadlock', 'the multiple-instance honesty: a cycle is necessary but not sufficient', 'the wait-for projection: delete the resource nodes, keep process-to-process edges', 'the depth-first cycle walk: mark, recurse, unmark', 'the verdict table: on a cycle dead, off a cycle at worst starving'],
  objectives: ['read a resource-allocation graph aloud: who wants what, who holds what', 'draw the two-cycle witness graph with its instance dots', 'walk the multi-instance counterexample and say why the cycle is not a verdict there', 'project a RAG onto its wait-for graph', 'run the depth-first walk and name the deadlocked set', 'decide for a given graph whether the cycle convicts'],
  prerequisites: ['os-the-four-conditions-derived', 'os-classic-problems-solved'],
  sources: ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks52a, ...blocks52b, ...blocks52c],
}

// ---------------------------------------------------------------------------
// Lesson 5.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson53: Lesson = {
  id: 'os-the-bankers-algorithm-worked',
  number: '5.3',
  title: 'The Banker’s Algorithm, Worked',
  concepts: ['the methods census: ignore, prevent, avoid, detect and recover', 'the prevention arcs priced: share it, ask atomically, preempt it, order the total', 'the safe state: a sequence exists that lets every process finish', 'the unsafe state: no such sequence — and unsafe does not mean deadlocked', 'the safety walk on our own ledger: available (4,1,2), P3 the only first move', 'the resource-request protocol: three checks, the pretend-grant, the rollback', 'the unsafe witness: P0 requests (2,1,1), zero B remain, zero safe sequences'],
  objectives: ['recite the four methods and say which systems actually pick each', 'price each prevention arc against the condition it breaks', 'compute the need table from max and allocation', 'walk the safety algorithm on a fresh ledger and print the work vector at each step', 'apply the three checks to a request and decide grant or wait', 'explain why the banker refuses a legal request'],
  prerequisites: ['os-the-four-conditions-derived', 'os-the-resource-allocation-graph'],
  sources: ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks53a, ...blocks53b, ...blocks53c],
}

// ---------------------------------------------------------------------------
// Lesson 5.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson54: Lesson = {
  id: 'os-detection-and-recovery',
  number: '5.4',
  title: 'Detection and Recovery',
  concepts: ['the wait-for ring: the 3-cycle with hungry P4 outside it', 'the detection matrix walk: Work and Finish, scan, add, repeat', 'the twin shapes: the detection walk is the safety walk wearing current requests', 'the two states: healthy to Work (4,4,3), stuck at (1,0,0) with four deadlocked', 'the recovery census: abort all, abort one at a time, preempt a victim', 'the victim rules: select by cost, roll back, guard the victim against starvation'],
  objectives: ['walk the depth-first cycle search on a wait-for graph and name the deadlocked set', 'run the detection matrix walk on a given state', 'explain the twin-shapes honesty between safety and detection', 'walk a state where the detection algorithm stalls and print the deadlocked set', 'select a victim by a cost function and show the ring broken', 'guard a repeated victim with the wait-count rule'],
  prerequisites: ['os-the-bankers-algorithm-worked', 'os-the-resource-allocation-graph'],
  sources: ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks54a, ...blocks54b, ...blocks54c],
}

// ---------------------------------------------------------------------------
// Lesson 5.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson5R: Lesson = {
  id: 'os-unit-5-completion-review',
  number: '5.R',
  title: 'Unit 5 Completion Review',
  concepts: ['the unit census: four seats, four engine-verified flagships', 'the concept map: the ghost named to the anatomy to the picture to the cures to the confession', 'the three bloodlines: the condition line, the state line, the cost line', 'the honest trades recap: prevention, avoidance, detection priced', 'the self-test ladder: recall, combine, synthesize with worked answers', 'the drill week and the doorstep to memory management'],
  objectives: ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'walk the three bloodlines the full width of the unit', 're-price the honest trades and defend a cure family for a given resource census', 'work the self-test ladder cold and check the keys', 'schedule the drill week against the keepers and forgettables'],
  prerequisites: ['os-the-four-conditions-derived', 'os-the-resource-allocation-graph', 'os-the-bankers-algorithm-worked', 'os-detection-and-recovery'],
  sources: ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks5Ra, ...blocks5Rb, ...blocks5Rc],
}

export const chapter5: Chapter = {
  number: 5,
  slug: 'deadlocks',
  title: 'Deadlocks',
  summary:
    'The system that stops: the four conditions derived (why each is necessary), the resource-allocation graph as the diagnostic picture, prevention and avoidance (the Banker’s algorithm worked honestly through its tables), detection and recovery, and starvation’s separate disease named.',
  status: 'complete',
  lessons: [
    lesson51,
  lesson52,
  lesson53,
  lesson54,
  lesson5R,
  ],
  plannedLessons: [],
}
