import type { Block } from '../../../src/data/library/types'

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
