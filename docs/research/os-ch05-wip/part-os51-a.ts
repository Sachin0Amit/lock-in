import type { Block } from '../../../src/data/library/types'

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
