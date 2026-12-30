import type { Block, Lesson } from '../../src/data/library/types'
export const blocks51a: Block[] = [
  {
    kind: 'para',
    text: "Chapter 4 kept meeting the same ghost. In 4.2 you watched a thread take a first lock and then block forever on a second one. The thread holding that second lock blocked forever on the first. That was the two-lock cycle, delivered in a single warning sentence. In 4.4 the ghost returned twice. A reversed buffer protocol let a sender and a receiver each wait for a signal the other had stopped sending. And the all-left philosophers table froze every philosopher holding one chopstick while staring at a neighbour's. Each time the verdict was the same, and each time it was one sentence long: this can deadlock. The sentence was true. But it was anatomy-free. We never asked what, exactly, the disease needs in order to live. This chapter asks.",
  },
  {
    kind: 'para',
    text: "This chapter takes the disease apart. Lesson 5.1 builds the anatomy. It hands you three things. First, the system model: it says what counts as a **resource** — a thing a program must borrow before it can work. Second, a minimal two-process witness that catches the disease in the act. Third, the four conditions every deadlock needs. The conditions are derived, not memorized. Each one arrives attached to the counterfactual that kills it. Lesson 5.2 draws the diagnostic picture: the resource-allocation graph. In that picture a deadlock becomes a cycle you can literally see and search for. The cures come next, priced without mercy. There is the prevention menu these four counterfactuals preview. And there is the Banker's avoidance with its declared maximums and its safe-sequence ledger in 5.3. Finally 5.4 writes the confession. Real systems usually refuse both prices. So they detect the freeze after the fact and recover from it, honestly and expensively.",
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
    text: "A deadlock is a claim about resources, so the first job is to say what a resource is. In this chapter, a resource is anything a process must acquire from the operating system before it can proceed. Think of craft time: the glue, the scissors, the paper — the things you must borrow before you can build. CPU cycles are resources. So is memory. So are files, and I/O devices such as printers and network interfaces. And — the delicate part — so are the synchronization tools of chapter 4, mutex locks and semaphores. A system offers a finite number of resources, partitioned into **types** (also called **classes**), and each type consists of some number of identical **instances**. The CPUs of a machine form the type CPU, with one instance per core. The network interfaces form the type network, with one instance per interface. The identity rule is strict — a request for an instance of a type must be satisfiable by any instance of that type. If granting one instance would do and another would not, the instances were never identical, and the type was drawn wrong.",
  },
  {
    kind: 'para',
    text: "The tools you already own are the most common carriers of the disease. A **mutex lock** is a resource. So is a **semaphore**, a gate with a counter that can let a few programs pass. So, at a larger granularity, is an open file or a tape drive. A mutex lock is a tiny gate: only one program may pass through at a time. A lock is typically associated with one specific data structure — one lock guards a queue, another guards a linked list. That is why each lock instance is conventionally given its own resource class containing exactly one instance. On contemporary systems, locks and semaphores are where deadlocks actually breed. Chapter 4 built those tools to prevent race conditions. But look at how they are used — acquire this, then acquire that, then release both. It is precisely those use patterns that can close the circles this chapter dissects. The disease is not a bug in the tools. It is a consequence of their use.",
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
    text: "Read as verbs, the protocol has three operations. Read as lived experience, it has four beats, because the first verb hides one. Request. Wait-if-refused. Use. Release. The hidden beat is where this entire chapter lives. The kernel backs the protocol with a table that records whether each resource is free or allocated and, when allocated, to which process. A request for a held resource moves the requester onto that resource's waiting queue. Look at what the picture already contains. There is a holder that has not yet reached its release. There is a queue that a wait can sit in indefinitely. And — when several such holders meet — there is the raw material of a closed ring of waits. Nothing else is required. The protocol itself is innocent. The pattern of overlapping protocol instances is not.",
  },
  {
    kind: 'para',
    text: "Resources divide along two axes, and the axes — not taste — decide the cure space. The first axis is sharing. A **sharable resource** can serve several processes at once, the way a read-only dataset or a read-only file serves every reader simultaneously. A **dedicated resource** admits exactly one user at a time, as a printer, a tape drive, or every mutex lock must. The second axis is preemption. A **preemptible resource** can be taken away from its holder by the kernel and later given back — CPU cycles are revoked at every quantum, exactly as chapter 3's scheduler has been doing all along. A **non-preemptible resource** is released only voluntarily by its holder, after the work is done. Write out the four combinations and you have effectively written the menu of attacks this chapter will price. Sharing dissolves the first condition. Preemption dissolves the third. And whatever the axes refuse, the system must buy back with protocol.",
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
    text: "A set of processes is deadlocked when every process in the set holds a resource and is waiting for a resource that another process in the set holds. In five-year-old words: two friends each hold one toy, each wants the toy the other one holds, and neither will hand theirs over first — so both stand stuck forever. Equivalently: each member waits for an event — a release — that only a member of the set can cause, and no member can ever proceed. The definition is about a set, never a single process. One blocked process is merely blocked. The disease is the mutual, closed pattern — the ring.",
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
    text: "Do not memorize the coming cure menu — read it off the axes. Sharing is free where the resource's semantics allow it (a read-only dataset) and impossible where they do not (a printer). Preemption is cheap where state can be saved and restored (registers, memory pages). It is destructive where it cannot (a mutex held mid-critical-section: confiscating it would break the very invariant it exists to guard). Whatever the axes will not hand over, the system must buy with protocol — batching requests, ordering acquisitions. And protocol is paid for in assumptions. That is why 5.3's tables will ask processes to declare their maximums in advance.",
  },
  { kind: 'heading', text: 'The Witness, Walked' },
  {
    kind: 'para',
    text: "Definitions are cheapest after you have watched the accident. So here is the smallest accident the disease allows — our own witness, with every part of it deliberate. Picture two friends at craft time. Two processes, P1 and P2. Two resources, R1 and R2, each dedicated, single-instance and non-preemptible. Both axes are set against us, so that nothing in the resource world can rescue the system by accident. The grants come first. P1 requests R1 and is granted it. P2 requests R2 and is granted it. The kernel's table now reads R1 to P1, R2 to P2. Then the crossings. P1, still holding R1, requests R2 for the next stage of its task. R2 has one instance and one holder. So P1 is queued on R2 — holding R1 all the while. P2, still holding R2, requests R1 and is queued on R1 in exactly the same way. Each process now waits for a release that only the other could perform. Each is blocked before ever reaching its own release. Neither will execute another instruction. Both wait forever.",
  },
  {
    kind: 'figure',
    caption: "The witness ring. P1 holds R1 (the granted edge from R1 to P1) and waits for R2 (the requested edge from P1 to R2). P2 holds R2 and waits for R1. The two requested edges cross in the middle and close the ring — the smallest picture the disease can draw. The dot inside each rectangle marks the single instance.",
    svg: os51WitnessRingSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The witness, walked event by event',
    steps: [
      "Take the smallest stage the disease allows: processes P1 and P2, resources R1 and R2. Each resource is dedicated, single-instance and non-preemptible, so every condition is possible.",
      "So, the first two requests are granted at once. The kernel's table records R1 to P1 and R2 to P2. Each process now holds one resource.",
      "Now, P1 requests R2 for its next stage. R2 has one instance, and it is already held. So P1 joins R2's wait queue — still holding R1.",
      "Now, P2 requests R1: same refusal, same queue — P2 waits on R1, still holding R2.",
      "Check what each waiter needs. P1 needs P2's release of R2, and P2 needs P1's release of R1. Each waits for an event only the other can cause. Both are blocked before their own releases.",
      "Hence the set {P1, P2} is deadlocked: no timer, no scheduler decision and no third process can change anything, because the waits are mutual and closed.",
    ],
    answer: 'Both processes block forever, each holding one resource and waiting for the other\u2019s — the set {P1, P2} is deadlocked.',
  },
  {
    kind: 'para',
    text: "Stop the film on the final frame, and interrogate it — this one picture is about to hand over the entire chapter. Why could P2's request be refused, and stay refused? Because R1 cannot be shared — that is the first wall, hiding in plain sight. Why does a blocked P1 keep R1 while it waits? Because the protocol permits a holder to wait — the second wall. Why can no rescuer confiscate a resource and hand it across? Because these resources are non-preemptible — the third wall. And why is the waiting fatal rather than merely sad? Because the two waits point at each other and close a circle — the fourth wall. The next section names the four walls properly, in the classical wording. Then, one at a time, it knocks each wall down, to prove that the disease needs all four.",
  },
  {
    kind: 'para',
    text: "The same accident dresses in library clothes, and the costume is worth trying on. This is the form in which most programmers first meet the disease — this is the banked pthread census. Two threads share two mutex locks, lock A and lock B. Thread 1's routine acquires lock A and then lock B. Thread 2's routine acquires lock B and then lock A — the opposite order. Why the opposite order? For the most honest of reasons: two people wrote the two routines and never compared notes. Each acquire call blocks its caller until the lock's owner releases it. Now let the scheduler run. Suppose thread 1 gets as far as holding A, and thread 2 gets as far as holding B. Then the next two calls reproduce the witness exactly. Thread 1 blocks on B, which thread 2 holds. Thread 2 blocks on A, which thread 1 holds. A mutex is a dedicated, single-instance, non-preemptible resource. The ring is the witness's ring with the serial numbers filed off.",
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
    text: "The honest footnote: this program is only sometimes cursed. If thread 1 acquires A, then B, and releases both before thread 2 asks for anything, the run completes — no deadlock, no harm done. Whether the fatal interleaving occurs depends on the scheduler, the timing, the load. Nothing in the code separates the healthy schedules from the dead ones. That is what makes deadlock so much harder to test for than the races of chapter 4. A stress suite that passes ten thousand times has not enumerated the interleavings. The one schedule that freezes may need a coincidence the lab cannot reproduce on demand. The tools prevented corruption; they never promised liveness. And this chapter exists because no tool that grants exclusive access ever will.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: "Possible is not certain — and 'never happened' is not 'cannot happen'",
    text: "A witness is a possibility proof, not a prophecy. The lock ladder deadlocks only on some interleavings. So a green test suite proves nothing about the schedules it did not take. When you reason about deadlock, reason over all schedules, not over the one you observed. The disease lives in the space of interleavings. And that space does not shrink because you sampled it.",
  },
  {
    kind: 'para',
    text: "The cure for the ladder fits in one line, and it is the preview of an entire family. Impose a total order on the locks — A before B — and require every thread to acquire in that order. With both routines climbing the same direction, thread 2 can no longer hold B while wanting A. The crossing waits of the witness cannot both exist. Why does that one line work? What does it cost? And why is it the wall real systems knock down most willingly? The next section derives the answers: four definitions, four counterfactual walks, and the census that binds them.",
  },
]

// ==================== seat 51 — part-os51-b.ts ====================

// Figure 2 — THE FOUR-CONDITION LEDGER (pins-os5.txt §A: the four-conditions census,
// banked 8.3.1 — mutual exclusion, hold and wait, no preemption, circular wait;
// each panel also carries its own counterfactual walk from the pins).
function os51FourConditionsSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const panel = (x: number, y: number, fill: string): string =>
    `<rect x="${x}" y="${y}" width="300" height="182" rx="8" fill="${fill}" stroke="#2563eb" stroke-width="1.5"/>`
  const badge = (x: number, y: number, n: number): string =>
    `<circle cx="${x}" cy="${y}" r="14" fill="#2563eb"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">${n}</text>`
  const line = (x: number, y: number, text: string, fill: string, bold = false): string =>
    `<text x="${x}" y="${y}" fill="${fill}" font-size="12"${bold ? ' font-weight="700"' : ''}>${text}</text>`
  return `<svg viewBox="0 0 660 464" role="img" aria-label="The four-condition ledger: four panels — mutual exclusion, hold and wait, no preemption, circular wait — each naming what the witness needed and the counterfactual escape that breaks it." ${font}>
<text x="330" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the four-condition ledger — each panel breaks one wall of the freezer</text>
${panel(20, 42, '#e2e8f0')}
${badge(45, 66, 1)}
<text x="68" y="71" fill="#1e293b" font-size="14" font-weight="700">Mutual exclusion</text>
${line(36, 102, 'needs: R1 held in nonsharable mode —', '#1e293b')}
${line(36, 120, 'one holder at a time', '#1e293b')}
${line(36, 144, 'escape: make R1 shareable — a read-only', '#d97706')}
${line(36, 162, 'dataset; both hold it, neither waits', '#d97706')}
${line(36, 188, '→ the deadlock cannot form', '#7c3aed', true)}
${panel(340, 42, '#e2e8f0')}
${badge(365, 66, 2)}
<text x="388" y="71" fill="#1e293b" font-size="14" font-weight="700">Hold and wait</text>
${line(356, 102, 'needs: P1 holds R1 while waiting', '#1e293b')}
${line(356, 120, 'for R2 held by another process', '#1e293b')}
${line(356, 144, 'escape: request R1 and R2 together', '#d97706')}
${line(356, 162, 'in one atomic, all-or-nothing ask', '#d97706')}
${line(356, 188, '→ a waiter holds nothing — cannot form', '#7c3aed', true)}
${panel(20, 252, '#e2e8f0')}
${badge(45, 276, 3)}
<text x="68" y="281" fill="#1e293b" font-size="14" font-weight="700">No preemption</text>
${line(36, 312, 'needs: R1 and R2 released only', '#1e293b')}
${line(36, 330, 'voluntarily, by their blocked holders', '#1e293b')}
${line(36, 354, 'escape: let the kernel revoke R2', '#d97706')}
${line(36, 372, 'from P2 — a channel, or the CPU itself', '#d97706')}
${line(36, 398, '→ P1 proceeds — the deadlock dissolves', '#7c3aed', true)}
${panel(340, 252, '#e2e8f0')}
${badge(365, 276, 4)}
<text x="388" y="281" fill="#1e293b" font-size="14" font-weight="700">Circular wait</text>
${line(356, 312, 'needs: the waits close the ring —', '#1e293b')}
${line(356, 330, 'P1 waits on P2, P2 waits on P1', '#1e293b')}
${line(356, 354, 'escape: total order R1 before R2;', '#d97706')}
${line(356, 372, 'every acquirer requests upward', '#d97706')}
${line(356, 398, '→ no wait points down — no closed chain', '#7c3aed', true)}
<line x1="330" y1="60" x2="330" y2="434" stroke="#94a3b8" stroke-width="1"/>
<line x1="36" y1="238" x2="624" y2="238" stroke="#94a3b8" stroke-width="1"/>
<text x="330" y="454" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="700">break ANY one and the deadlock cannot form — all four must hold simultaneously</text>
</svg>`
}

export const blocks51b: Block[] = [
  { kind: 'heading', text: 'The Four Conditions, Derived' },
  {
    kind: 'para',
    text: "Here is the move the lesson's title promises. We will not memorize four labels. We will read them off the witness. A deadlock froze. So we ask — four separate times — what the world must have been like for that freeze to hold. Each answer is a condition. Then, to prove each answer is load-bearing rather than decorative, we negate that one condition alone and replay the witness. If the freeze thaws, the condition was necessary. Four definitions come first, in the classical wording, each with its derivation from the ring. Four counterfactual walks follow, gathered and audited in Illustration 2. Then comes the census that binds them. And then come two honest footnotes about what the census does and does not say.",
  },
  {
    kind: 'figure',
    caption: "The four-condition ledger. Each panel names one condition, what the frozen witness needed it for, and the counterfactual walk that breaks it. The census line beneath: break any one and the deadlock cannot form.",
    svg: os51FourConditionsSvg(),
  },
  {
    kind: 'para',
    text: "**Condition 1 — mutual exclusion.** At least one resource must be held in a nonsharable mode: only one process at a time can use it, and any other requester must be delayed until the resource is released. In five-year-old words: at least one of the toys may have only one owner at a time, and everyone else must wait for it. The witness needed this at both resources — P2's request for R1 was refused, and stayed refused, precisely because R1 admits exactly one holder. Had R1 and R2 been sharable, both requests would have been granted, and the word 'wait' would never have entered the story. Notice the condition's careful scope. It does not claim every resource must be non-sharable. One nonsharable resource, caught in the right pattern, is enough.",
  },
  {
    kind: 'para',
    text: "The counterfactual walk: make R1 shareable — say it is a read-only dataset that both processes may consult simultaneously, like a picture book both friends can read at once. Now P2's request for R1 is granted at once. P2 stops waiting, proceeds through its work, and releases R2. Then P1's queued request for R2 is granted too, and P1 finishes. One wall removed, the whole freeze thaws — with a shareable R1 the deadlock cannot form. The price is printed on the resource itself. Sharing is available exactly when the resource's semantics permit it, and a printer is not a dataset. Where the semantics forbid sharing, this door is simply locked. That is why real systems cannot always use the first cure.",
  },
  {
    kind: 'para',
    text: "**Condition 2 — hold and wait.** A process must be holding at least one resource while waiting for additional resources that are currently held by other processes. In five-year-old words: a stuck friend keeps clutching the toy it already has while reaching for the next one. The witness needed this desperately: P1 queued on R2 while keeping R1. That holding-while-waiting posture is what makes every waiter simultaneously a blocker. P1's wait endangers P2 precisely because P1 will not let go of R1 while it waits. A blocked process that had surrendered everything would be a harmless patient. It would wait, but it would strangulate nobody. The condition is the difference between an unlucky process and a contagious one.",
  },
  {
    kind: 'para',
    text: "The counterfactual walk: require P1 to request R1 and R2 together, in one atomic, all-or-nothing ask — both granted, or neither, and while refused the process holds nothing at all. Replayed under that rule, the witness cannot assemble. P1's combined request fails while P2 holds R2, so P1 waits empty-handed. P2 finishes and releases. P1 then takes both and proceeds. The deadlock cannot form, because the posture it needs — holding one while wanting the other's — is now illegal. The price is paid in foresight. The process must state its entire need in advance, an assumption 5.3's Banker will formalize into declared maximums and price without sentiment.",
  },
  {
    kind: 'para',
    text: "**Condition 3 — no preemption.** Resources cannot be preempted: a resource may be released only voluntarily by the process holding it, after that process has completed its task. In five-year-old words: nobody may snatch the toy away — it must be handed back by its own holder, when the holder is done. The witness needed this as its third wall, and the wall is what makes the freeze permanent: no rescuer exists. The kernel cannot confiscate R1 or R2 and hand either across. So the only events that could unblock the waiters are the holders' own releases — and the holders are blocked. In a world with preemption, the freeze would be a scheduling decision, revisable at the next tick, not a death sentence.",
  },
  {
    kind: 'para',
    text: "The counterfactual walk: let the kernel revoke R2 from P2 — suppose R2 is a preemptible channel, or simply imagine it treated the way chapter 3 treats a CPU core, revoked at every quantum. P2 loses R2. P1's request for it is granted. P1 proceeds, finishes, and releases R1. P2 retries for R2 afterwards and completes. The deadlock dissolves. The price is physical honesty. Preemption is only sound where the resource's state can be saved and restored — registers and memory pages, yes. A mutex held mid-critical-section, no: confiscating it would break the very invariant the lock exists to guard. What cannot be checkpointed cannot be preempted. Say it plainly.",
  },
  {
    kind: 'para',
    text: "**Condition 4 — circular wait.** There exists a set of waiting processes in which each member waits for a resource held by the next — formally, a set {T0, T1, …, Tn} where T0 waits for a resource T1 holds, T1 for one T2 holds, and so on until Tn waits for a resource T0 holds. In five-year-old words: the friends stand in a ring, each waiting for the toy the next friend holds, all the way round and back to the start. The witness is the two-member case: P1 waits on P2, P2 waits on P1, the ring P1 → P2 → P1. This condition names the disease's shape. The first three conditions say the ingredients exist. This one closes them into a circle. And it is the circle — not the waiting, not the holding — that makes the freeze mutual and permanent.",
  },
  {
    kind: 'para',
    text: "The counterfactual walk: impose a total order on resource types — R1 before R2 — and require every process to acquire upward, requesting R2 only after it holds R1, and never requesting R1 while holding R2 or anything higher. Replayed under the order, the witness's crossing waits cannot both exist. A process waiting for R2 may hold R1. But a process holding R2 can wait only for some R3 or higher — never for R1. So no chain of waits can bend back to its own start. The ring cannot close. This is the lock-ordering cure of the pthread ladder, generalized from two locks to every resource. And it is the wall that real systems knock down most willingly — a verdict the cure seats will price carefully, because the order must be global and maintained forever.",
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
    text: "A deadlock can arise only if all four conditions hold at the same time: mutual exclusion, hold and wait, no preemption, and circular wait. In five-year-old words: the freezer needs all four walls at once. Knock down any one wall, and it cannot freeze anything. Break ANY one and the deadlock cannot form — the four counterfactual walks each prove one negation. The conditions are jointly necessary for deadlock. They are not four independent dials, and they are not by themselves a sufficiency promise. That subtlety belongs to 5.2's graphs.",
  },
  {
    kind: 'equation',
    latex: '\\text{deadlock} \\;\\Rightarrow\\; \\text{ME} \\wedge \\text{HW} \\wedge \\text{NP} \\wedge \\text{CW}',
    note: "The necessity direction only: a deadlock implies all four conditions at once. The converse needs the cycle honesty of 5.2 — with multiple instances per resource type, four conditions and a visible cycle still do not settle the verdict.",
  },
  {
    kind: 'para',
    text: "Two honest footnotes belong in the margin of the census. First, the four are not independent. Circular wait implies hold and wait, because in a closed ring every member is both a holder and a waiter — the previous member is waiting for its resource. We keep four anyway, because prevention prices them separately. Attacking hold and wait with atomic batch requests is a different purchase from attacking circular wait with a global order. And mutual exclusion and no preemption are priced by the resource axes instead of by protocol at all. Second, 'jointly necessary' is not 'sufficient'. The clean claim is that the four conditions plus a closed cycle of single-instance waits deliver the verdict. When resource types carry multiple instances, even a cycle needs a closer look before it convicts. That gap is exactly what 5.2's resource-allocation graphs are built to see. So we park it there and keep the census as the necessity law it honestly is.",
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
    text: "One confusion survives most readers' first pass, and it deserves a section of its own rather than a footnote. If processes can wait forever, is this not just starvation — the hunger that chapter 3's scheduling queues already taught us to pity? It is not. And the difference is not sentimental. It is the difference between a queue and a ring. And it decides what any cure can possibly promise. Let us draw the line precisely.",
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
<text x="310" y="26" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the lock ladder — two threads, two locks, opposite orders</text>
<rect x="140" y="56" width="120" height="52" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="200" y="80" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="700">lock A</text>
<text x="200" y="98" text-anchor="middle" fill="#64748b" font-size="12">held by T1</text>
<rect x="360" y="56" width="120" height="52" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="420" y="80" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="700">lock B</text>
<text x="420" y="98" text-anchor="middle" fill="#64748b" font-size="12">held by T2</text>
<rect x="40" y="170" width="230" height="180" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="155" y="196" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="700">thread 1 — worker 1</text>
<text x="155" y="230" text-anchor="middle" fill="#1e293b" font-size="12">1. acquire(lock A) — granted</text>
<text x="155" y="254" text-anchor="middle" fill="#dc2626" font-size="12">2. acquire(lock B) — blocks</text>
<text x="155" y="288" text-anchor="middle" fill="#64748b" font-size="12">order: A, then B</text>
<rect x="350" y="170" width="230" height="180" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="465" y="196" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="700">thread 2 — worker 2</text>
<text x="465" y="230" text-anchor="middle" fill="#1e293b" font-size="12">1. acquire(lock B) — granted</text>
<text x="465" y="254" text-anchor="middle" fill="#dc2626" font-size="12">2. acquire(lock A) — blocks</text>
<text x="465" y="288" text-anchor="middle" fill="#64748b" font-size="12">order: B, then A</text>
<line x1="240" y1="168" x2="370" y2="112" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6,4"/>
${head(376, 109, 0.917, -0.399, '#7c3aed')}
<line x1="380" y1="168" x2="250" y2="112" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6,4"/>
${head(244, 109, -0.917, -0.399, '#7c3aed')}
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
<text x="300" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the total-order staircase — every acquirer climbs upward</text>
<rect x="60" y="320" width="120" height="50" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="120" y="344" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="700">R1</text>
<text x="120" y="362" text-anchor="middle" fill="#64748b" font-size="12">class 1</text>
<rect x="60" y="200" width="120" height="50" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="120" y="224" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="700">R2</text>
<text x="120" y="242" text-anchor="middle" fill="#64748b" font-size="12">class 2</text>
<rect x="60" y="80" width="120" height="50" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="120" y="104" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="700">R3</text>
<text x="120" y="122" text-anchor="middle" fill="#64748b" font-size="12">class 3</text>
<line x1="40" y1="105" x2="40" y2="238" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4"/>
${head(40, 246, 0, 1, '#dc2626')}
<line x1="30" y1="180" x2="52" y2="162" stroke="#dc2626" stroke-width="2"/>
<text x="40" y="152" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">forbidden</text>
<text x="60" y="72" text-anchor="middle" fill="#dc2626" font-size="12">holder of R3</text>
<text x="40" y="268" text-anchor="middle" fill="#dc2626" font-size="12">wants R2</text>
<circle cx="250" cy="225" r="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="250" y="229" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">T2</text>
<text x="250" y="256" text-anchor="middle" fill="#1e293b" font-size="12">holds R2</text>
<line x1="238" y1="216" x2="188" y2="122" stroke="#7c3aed" stroke-width="2"/>
${head(182, 112, -0.48, -0.878, '#7c3aed')}
<text x="240" y="168" fill="#334155" font-size="12">waits for R3 — allowed</text>
<text x="486" y="160" text-anchor="middle" fill="#1e293b" font-size="12.5">no wait points down —</text>
<text x="486" y="180" text-anchor="middle" fill="#1e293b" font-size="12.5">no chain can loop back —</text>
<text x="486" y="200" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">the ring cannot close</text>
<text x="300" y="406" text-anchor="middle" fill="#1e293b" font-size="12.5">the total order: request class 1, then class 2, then class 3 — never downward</text>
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
<text x="320" y="24" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">starvation is a queue; deadlock is a ring</text>
<rect x="20" y="44" width="292" height="262" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="166" y="70" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="700">starvation — waiting without a cycle</text>
<rect x="126" y="88" width="80" height="38" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="166" y="111" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">printer</text>
<line x1="140" y1="128" x2="86" y2="146" stroke="#7c3aed" stroke-width="2"/>
${head(80, 149, -0.906, 0.423, '#7c3aed')}
<circle cx="64" cy="168" r="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="64" y="172" text-anchor="middle" fill="#1e293b" font-size="12">j</text>
<circle cx="106" cy="168" r="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="106" y="172" text-anchor="middle" fill="#1e293b" font-size="12">k</text>
<circle cx="148" cy="168" r="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="148" y="172" text-anchor="middle" fill="#1e293b" font-size="12">L</text>
<circle cx="190" cy="168" r="14" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>
<text x="190" y="172" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">J</text>
<line x1="78" y1="168" x2="92" y2="168" stroke="#94a3b8" stroke-width="2"/>
<line x1="120" y1="168" x2="134" y2="168" stroke="#94a3b8" stroke-width="2"/>
<line x1="162" y1="168" x2="176" y2="168" stroke="#94a3b8" stroke-width="2"/>
<text x="166" y="210" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">J waits indefinitely</text>
<text x="166" y="232" text-anchor="middle" fill="#64748b" font-size="12">the printer never stops;</text>
<text x="166" y="250" text-anchor="middle" fill="#64748b" font-size="12">only J never gets a turn</text>
<text x="166" y="278" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">waiting WITHOUT a cycle</text>
<rect x="328" y="44" width="292" height="262" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="474" y="70" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="700">deadlock — a frozen set</text>
<rect x="384" y="92" width="56" height="32" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="412" y="112" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">R1</text>
<rect x="508" y="92" width="56" height="32" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="536" y="112" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">R2</text>
<circle cx="412" cy="200" r="17" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="412" y="205" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">P1</text>
<circle cx="536" cy="200" r="17" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="536" y="205" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">P2</text>
<line x1="412" y1="126" x2="412" y2="178" stroke="#059669" stroke-width="2"/>
${head(412, 182, 0, -1, '#059669')}
<line x1="536" y1="126" x2="536" y2="178" stroke="#059669" stroke-width="2"/>
${head(536, 182, 0, -1, '#059669')}
<line x1="426" y1="190" x2="514" y2="134" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5,4"/>
${head(520, 129, 0.858, -0.513, '#7c3aed')}
<line x1="522" y1="190" x2="434" y2="134" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5,4"/>
${head(428, 129, -0.858, -0.513, '#7c3aed')}
<text x="474" y="163" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700" ${halo}>frozen</text>
<text x="474" y="244" text-anchor="middle" fill="#1e293b" font-size="12">every member waits forever —</text>
<text x="474" y="262" text-anchor="middle" fill="#1e293b" font-size="12">no member can ever proceed</text>
<text x="474" y="284" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">the wait is a closed ring</text>
<text x="320" y="344" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="700">a deadlocked set starves — a starving process need not be deadlocked</text>
</svg>`
}

export const blocks51c: Block[] = [
  { kind: 'heading', text: 'Starvation Is Not Deadlock' },
  {
    kind: 'para',
    text: "**Starvation** is indefinite waiting: a process needs a resource, or a turn, and never gets it — not because it is blocked inside a ring, but because the world keeps handing the goods to someone else. You have already met it. Chapter 3's priority scheduling can starve a low-priority process indefinitely. The process is alive, runnable whenever scheduled, and simply never wins what it ultimately wants, while higher-priority work flows through the system without a hitch. The printer queue is the canonical scene: one low-priority job watches all day while higher-priority jobs keep arriving and being served. The printer never stops; only the one victim never gets its turn. That aliveness is the whole distinction. The starved process's world still moves.",
  },
  {
    kind: 'para',
    text: "Deadlock is a different shape of disaster: a **frozen set**. Every member of the set waits forever, and no member can ever proceed. The waits point at each other. Each member waits for a release only another member could perform, and that member is equally stuck. The witness ring is the two-member case. Now the exact relationship, pinned: a deadlocked set starves, because its members do wait indefinitely; but a starving process need not be deadlocked, because its wait has no cycle. The implication runs one way only. Starvation is indefinite waiting WITHOUT a cycle; deadlock is a closed cycle in which the whole set is frozen forever.",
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
    text: "The distinction is not pedantry; it decides what cures are even on the table. A starving system needs a fairness policy — aging, bounded waits, the scheduler's mercy. Why? Because the resource it waits for is being granted, just never to it. A deadlocked set is beyond fairness. No queue discipline helps, because its members are not waiting for a turn. They wait for a release that will never come from an equally frozen holder. Keep the line sharp for the rest of the chapter. 5.4's recovery by victim selection carries a starvation clause of its own — a process chosen as victim too often can starve, which is why the recovery census counts a victim's rollbacks. And chapter 6 will hand these tables whole new resource classes, memory pages and file locks, where the same distinction must be drawn again. The disease and the hunger will keep needing to be told apart.",
  },
  { kind: 'heading', text: 'Where the Anatomy Leaves Us' },
  {
    kind: 'para',
    text: "Lesson 5.1 set out to name the disease, and it now has four names and a shape. The system model said what can be waited for, and which two axes decide what any cure can cost. The witness caught the smallest possible freeze and handed us its anatomy. The census showed that the freeze needs all four walls — mutual exclusion, hold and wait, no preemption, circular wait — and that removing any single wall is a cure. The starvation line fenced the diagnosis: a queue is not a ring, and pitying a queue will not thaw a ring. What can the anatomy not yet do? It cannot draw the disease in a form a kernel could search for — and that is the next seat's whole job.",
  },
  {
    kind: 'para',
    text: "Lesson 5.2 builds the resource-allocation graph: processes drawn as circles, resource types drawn as rectangles with a dot per instance, request edges running from a process to a resource and assignment edges from a resource to its holder. In that picture the witness becomes a literal cycle, and cycle-hunting becomes the diagnostic test. There is the single-instance verdict, where a cycle in the graph simply is a deadlock. And there is the honest multi-instance footnote, where a cycle is necessary but not sufficient and the verdict needs one more look. Once the disease can be drawn, it can be priced. 5.3's Banker tables decide which grants keep the ledger safe, and 5.4 confesses that when neither prevention nor avoidance was bought, detection and recovery are what remain.",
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
    text: "The disease that chapter 4 kept meeting in single sentences — the two-lock cycle, the reversed buffer, the all-left philosophers table — has now had its anatomy taken apart on one page. Four walls, one ring, and a queue that must never be mistaken for it. Can you guess what comes next? The disease gets its portrait.",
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
        explain: "Making R1 shareable removes the nonsharable-mode requirement, and that requirement IS mutual exclusion — the first condition. With both processes able to hold R1 simultaneously, P2's request for R1 is granted at once instead of being refused. P2 proceeds and releases R2. P1 follows. The freeze thaws, exactly as the pinned counterfactual walk says. Hold and wait (option 0) is untouched: each process still holds one resource while waiting for another — sharing is not surrendering. No preemption (option 2) is untouched: the dataset is still released only voluntarily — sharing is not revocation. Circular wait (option 3) breaks only as a downstream consequence: the policy's direct target is the nonsharable mode, not the ring's shape. Starvation (option 4) is not one of the four conditions at all. It is the neighbouring, cycle-free phenomenon of this lesson's final section.",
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
        explain: "The census is exactly mutual exclusion, hold and wait, no preemption and circular wait — options 1, 2, 3 and 4 each state one member of the census correctly. Starvation (option 0) is real and neighbouring, but it is not a condition for deadlock. It is a different liveness failure: indefinite waiting WITHOUT a cycle, in which the world can still move and others are still served. The classic exam trap is to smuggle starvation into the list because it feels like deadlock. But the four conditions are all about the anatomy of a frozen set, not about waiting per se.",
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
        explain: "The all-or-nothing request is the pinned counterfactual for hold and wait (option 4). A process either receives everything before it begins or waits holding nothing. So the holds-one-wants-another posture — the posture that lets every waiter also be a blocker — becomes impossible. Mutual exclusion (option 0) is untouched: the resources remain dedicated, one holder at a time. No preemption (option 1) is untouched: release is still voluntary. Circular wait (option 2) does fall, but only derivatively — a closed ring implies members that hold while waiting, so removing hold and wait removes any possible ring too. Yet the policy's direct, named target is hold and wait. Starvation (option 3) is not one of the four conditions. And the policy promises no liveness: an unlucky process with a big atomic request can still wait a long time.",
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
        explain: "Under a total order with upward acquisition, a process waiting for class k may hold only classes below k, so every wait edge points up the order. Follow any chain of waits and the held classes strictly increase. You can never return to your starting point. So the closed ring required by circular wait cannot exist (option 3). Hold and wait (option 0) is intact: upward acquirers still hold lower classes while waiting. Indeed circular wait implies hold and wait, so attacking the ring is the stronger move, not the same one. No preemption (option 1) is intact: releases stay voluntary. Mutual exclusion (option 2) is intact: the classes stay dedicated. Starvation (option 4) is not a condition, and a total order says nothing about fairness — a process can still wait indefinitely for a busy class.",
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
        explain: "The implication runs one way only (option 2). Deadlock is a frozen set — every member waits forever — so its members certainly starve. But starvation is indefinite waiting WITHOUT a cycle, where the resource keeps being granted to others and only the one victim never gets its turn. Option 0 reverses the implication — the print-queue job starves but is not deadlocked. Option 1 erases a distinction the whole chapter depends on. The frozen set cannot be rescued by time, while the starving queue can be rescued by policy, say aging. Option 3 states the exact opposite of the definition — starvation is precisely the cycle-free wait. Option 4 confuses waiting on a resource with waiting on the CPU. A deadlocked process is blocked on a resource that will never be released by its equally blocked holder, and no amount of scheduler patience changes that.",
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
<marker id="os52g-req" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#7c3aed"/></marker>
<marker id="os52g-asg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#d97706"/></marker>
</defs>
<text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">the grammar of the picture</text>
<circle cx="105" cy="60" r="17" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="105" y="64.5" text-anchor="middle" font-size="12" fill="#1e293b">P</text>
<text x="105" y="92" text-anchor="middle" font-size="12" fill="#059669">process = circle</text>
<rect x="267" y="44" width="66" height="34" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="284" cy="61" r="4" fill="#d97706"/>
<circle cx="302" cy="61" r="4" fill="#d97706"/>
<text x="322" y="65.5" text-anchor="middle" font-size="12" fill="#1e293b">R</text>
<text x="300" y="92" text-anchor="middle" font-size="12" fill="#059669">resource = rectangle</text>
<text x="300" y="106" text-anchor="middle" font-size="12" fill="#059669">one dot per instance</text>
<circle cx="450" cy="60" r="13" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="450" y="64" text-anchor="middle" font-size="12" fill="#1e293b">P</text>
<rect x="508" y="48" width="40" height="26" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<circle cx="527" cy="61" r="3.5" fill="#d97706"/>
<line x1="465" y1="60" x2="504" y2="60" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52g-req)"/>
<text x="487" y="92" text-anchor="middle" font-size="12" fill="#059669">request edge</text>
<text x="487" y="106" text-anchor="middle" font-size="12" fill="#059669">process → resource</text>
<rect x="640" y="48" width="40" height="26" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<circle cx="660" cy="61" r="3.5" fill="#d97706"/>
<circle cx="725" cy="60" r="13" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="725" y="64" text-anchor="middle" font-size="12" fill="#1e293b">P</text>
<line x1="684" y1="60" x2="706" y2="60" stroke="#d97706" stroke-width="2" marker-end="url(#os52g-asg)"/>
<text x="690" y="92" text-anchor="middle" font-size="12" fill="#059669">assignment edge</text>
<text x="690" y="106" text-anchor="middle" font-size="12" fill="#059669">resource → process</text>
<line x1="30" y1="118" x2="750" y2="118" stroke="#94a3b8" stroke-width="1"/>
<rect x="356" y="164" width="68" height="42" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="376" cy="185" r="4.5" fill="#d97706"/>
<text x="401" y="190" text-anchor="middle" font-size="13" fill="#1e293b">R1</text>
<circle cx="165" cy="300" r="30" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="165" y="305" text-anchor="middle" font-size="14" fill="#1e293b">P1</text>
<rect x="356" y="399" width="68" height="42" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="376" cy="420" r="4.5" fill="#d97706"/>
<text x="401" y="425" text-anchor="middle" font-size="13" fill="#1e293b">R2</text>
<circle cx="615" cy="300" r="30" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="615" y="305" text-anchor="middle" font-size="14" fill="#1e293b">P2</text>
<line x1="352" y1="204" x2="195" y2="288" stroke="#d97706" stroke-width="2" marker-end="url(#os52g-asg)"/>
<line x1="192" y1="314" x2="350" y2="404" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52g-req)"/>
<line x1="428" y1="404" x2="584" y2="318" stroke="#d97706" stroke-width="2" marker-end="url(#os52g-asg)"/>
<line x1="584" y1="288" x2="432" y2="206" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52g-req)"/>
<text x="258" y="230" text-anchor="middle" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">assign</text>
<text x="258" y="372" text-anchor="middle" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">request</text>
<text x="522" y="370" text-anchor="middle" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">assign</text>
<text x="522" y="230" text-anchor="middle" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">request</text>
<text x="390" y="284" text-anchor="middle" font-size="12.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">read the ring clockwise:</text>
<text x="390" y="304" text-anchor="middle" font-size="13" font-weight="600" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">R1 → P1 → R2 → P2 → R1</text>
<text x="390" y="326" text-anchor="middle" font-size="12.5" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">each wants what the other holds</text>
<text x="390" y="350" text-anchor="middle" font-size="12.5" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">one dot each — the ring is a deadlock</text>
</svg>`
}

function os52TwoCyclePairSvg(): string {
  return `<svg viewBox="0 0 780 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two resource-allocation graphs compared: on the left each resource has one instance and the two-process ring is a deadlock; on the right one resource R has two instances, both held, each process requesting another — the same two-cycle shape in the wait-for read, yet a released instance can break it, so the cycle alone is not a verdict." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52p-req" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#7c3aed"/></marker>
<marker id="os52p-asg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#d97706"/></marker>
</defs>
<text x="200" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">I · one instance each</text>
<text x="575" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">II · two instances of R</text>
<line x1="312" y1="18" x2="334" y2="18" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52p-req)"/>
<text x="342" y="22" font-size="12" fill="#334155">request</text>
<line x1="312" y1="36" x2="334" y2="36" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<text x="342" y="40" font-size="12" fill="#334155">assign</text>
<line x1="390" y1="14" x2="390" y2="416" stroke="#94a3b8" stroke-width="1"/>
<rect x="170" y="48" width="60" height="36" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="184" cy="66" r="4" fill="#d97706"/>
<text x="209" y="71" text-anchor="middle" font-size="12.5" fill="#1e293b">R1</text>
<circle cx="92" cy="196" r="25" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="92" y="200" text-anchor="middle" font-size="13" fill="#1e293b">P1</text>
<rect x="170" y="308" width="60" height="36" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="184" cy="326" r="4" fill="#d97706"/>
<text x="209" y="331" text-anchor="middle" font-size="12.5" fill="#1e293b">R2</text>
<circle cx="308" cy="196" r="25" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="308" y="200" text-anchor="middle" font-size="13" fill="#1e293b">P2</text>
<line x1="166" y1="84" x2="109" y2="175" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<line x1="110" y1="218" x2="166" y2="312" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52p-req)"/>
<line x1="234" y1="312" x2="290" y2="217" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<line x1="290" y1="178" x2="234" y2="84" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52p-req)"/>
<text x="200" y="176" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">wait-for: P1 → P2 → P1</text>
<text x="200" y="198" text-anchor="middle" font-size="13" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">DEADLOCK</text>
<text x="200" y="220" text-anchor="middle" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">no release can ever occur</text>
<text x="200" y="408" text-anchor="middle" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">one instance each — the cycle IS the verdict</text>
<rect x="537" y="68" width="76" height="40" rx="3" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="553" cy="88" r="4" fill="#d97706"/>
<circle cx="571" cy="88" r="4" fill="#d97706"/>
<text x="597" y="93" text-anchor="middle" font-size="12.5" fill="#1e293b">R</text>
<circle cx="475" cy="250" r="25" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="475" y="254" text-anchor="middle" font-size="13" fill="#1e293b">P1</text>
<circle cx="675" cy="250" r="25" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="675" y="254" text-anchor="middle" font-size="13" fill="#1e293b">P2</text>
<line x1="546" y1="112" x2="490" y2="226" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<line x1="499" y1="228" x2="556" y2="112" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52p-req)"/>
<line x1="604" y1="112" x2="660" y2="226" stroke="#d97706" stroke-width="2" marker-end="url(#os52p-asg)"/>
<line x1="651" y1="228" x2="594" y2="112" stroke="#7c3aed" stroke-width="2" marker-end="url(#os52p-req)"/>
<text x="575" y="300" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">wait-for: P1 → P2 → P1</text>
<text x="575" y="320" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the same 2-cycle shape</text>
<text x="575" y="348" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">not necessarily a deadlock</text>
<text x="575" y="408" text-anchor="middle" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="3">two instances — a release can break the ring</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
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

