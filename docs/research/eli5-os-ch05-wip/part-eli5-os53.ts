import type { Block, Lesson } from '../../src/data/library/types'
export const blocks53a: Block[] = [
  { kind: 'heading', text: 'We Found the Disease — Now We Price the Cures' },
  { kind: 'para', text: 'Here is where we stand. Lesson 5.1 caught the bug that makes a deadlock. For a deadlock to form, four conditions must hold at once — mutual exclusion, hold and wait, no preemption, and circular wait. Break any one of them and the deadlock melts away. 5.1 proved that four times over, as four little what-if walks. Lesson 5.2 built the doctor’s tool, the resource-allocation graph, and taught it two verdicts. With one instance per resource class, a cycle is the verdict. With several instances, a cycle is only a warning. Chapter 4 had already shown us the disease\u2019s face — the two-lock cycle of 4.2, the reversed buffer of 4.4. But the ward rounds are this chapter\u2019s to walk. Every cure family on this floor hands you the same kind of bill: safety costs something. You pay in utilization, starvation, information, or computation.' },
  { kind: 'para', text: 'The classic census counts three postures, and it is worth knowing which one your operating system actually picks. Picture three ways to face a messy playroom. First, ignore the problem and pretend deadlocks never occur — the folklore names this the **ostrich algorithm**, and it is the pick of most production kernels, Linux and Windows among them. Second, make sure a deadlock can never happen at all. Two roads lead there. **Prevention** passes laws that constrain how requests may be made, so at least one necessary condition cannot hold. **Avoidance** hears each request one at a time and says yes only when the yes keeps the system out of danger. Third, let a deadlock happen, detect it, and recover; that confession belongs to lesson 5.4. This seat owns the middle family: prevention first, then avoidance and its clerk, the **Banker\u2019s algorithm**, worked to the last digit.' },
  { kind: 'para', text: 'Before we dismiss the ostrich, read its price tag honestly, because it is not silliness — it is arithmetic. Deadlocks are rare, on the order of once a month in many systems, and the cure families charge rent every single day. An unseen deadlock is ugly, though. Resources rot in the hands of threads that can never run. More processes pile onto the pile as they make requests. Performance decays. Eventually a human reboots the machine. So the kernel delegates. Kernel and application developers are told to write with **lock discipline** — typically with ordering rules of exactly the kind this lesson prices — and the kernel ships tools that check the discipline instead of cures that enforce it.' },
  { kind: 'callout', tone: 'insight', title: 'Why the kernel shrugs — and what it ships instead', text: 'Ignoring deadlocks is cheaper than preventing them, and rarity is the whole argument: for an event that strikes seldom, the other families\u2019 standing costs are a bad buy. So what do kernels ship instead? A checkup at development time. Linux\u2019s lockdep watches lock acquisitions against ordering rules on a running kernel and reports possible deadlocks before users ever see them — locks taken out of order, or a spinlock used in an interrupt handler while interrupts are enabled. Its designers reported that within a few years of its 2006 debut, deadlock reports had fallen by an order of magnitude, and recent revisions extend the checking to user applications\u2019 Pthreads mutexes. Remember: lockdep is a development tool, not a cure. It slows a system noticeably, and it is not meant for production. The cure is delegated. The checkup is not.' },
  { kind: 'para', text: 'Prevention and avoidance buy the very same promise — the system will never enter a deadlocked state — but they pay in different coins, and it pays to know which coins you hold. Prevention is law written ahead of time. It shapes how requests may be made. It needs no arithmetic beyond its own rules, and it decides before any request is heard. Avoidance is judgment at the door. It listens to each request, consults a ledger of promises and holdings, and rules grant or wait case by case. The census closes with one more honesty: no single family fits every resource class, and real systems combine them — one policy for locks, another for memory, a third for the database. The next section prices the four prevention doors. The sections after it hire the banker.' },

  { kind: 'heading', text: 'Prevention, Priced: One Condition at a Time' },
  { kind: 'para', text: 'Each door on this floor breaks exactly one of 5.1\u2019s four conditions, and the trick is already proven: break any one and the deadlock cannot form. What 5.1 ran as little what-if walks — make the resource shareable, make the asking atomic, let the operating system repossess, impose a total order — this section re-advertises as engineering plans. The physics is free. The engineering is not. Walk the four doors and read the price tags. The examination question is never whether a door works. It is what the door charges.' },
  { kind: 'para', text: 'The first door attacks mutual exclusion. Picture a picture book that the whole class may look at together. Nobody waits, because everybody can hold it at the same time. A resource like that can never sit in a deadlock: if a dataset is read-only, every process can hold it at once, nobody ever waits for it, and the first necessary condition fails. Here is the price: sharability belongs to the resource itself. It is not a rule the kernel can impose. A **mutex lock** admits exactly one holder by its very definition. A printer serves one job at a time. A row being written has one writer. Where resources are exclusive by nature — precisely where chapter 4\u2019s two-lock cycles lived, and precisely the semaphores and monitors whose careless use patterns create the cycles — this door does not open. But open it wherever you can. Read-only files and shared datasets should be shared. For them, deadlock is then simply impossible.' },
  { kind: 'para', text: 'The second door attacks hold and wait, with the **all-or-nothing rule**, in either of two forms. The blunt form: a process must ask for, and be granted, every resource it will ever need before it begins to run. The softer form: a process may ask for more only while it holds nothing — before it asks again, it must give everything back. Both rules make hold-one-while-wanting-another impossible, and with it the deadlock of 5.1\u2019s second what-if walk. Now the bill. It has two lines, and both are printed on the rule itself, not on any implementation. Utilization: a process handed everything up front holds units it will not touch for most of its run. A mutex held for a whole execution but needed for one critical region is the classic waste. Starvation: a process that needs several popular resources can wait forever, because at least one of them is always allocated to someone else.' },
  { kind: 'callout', tone: 'warn', title: 'The all-or-nothing trap', text: '\u201cRequest everything at the start\u201d sounds like a free lunch — no deadlock, no bookkeeping — and examination halls set it as a trap anyway. Price both lines before you recommend it. Idle units: the rule trades deadlock for warehouses of allocated-but-unused resources, held for whole runs against moments of need. Starvation: the process whose popular units are never all free at once waits indefinitely — and 5.1 was careful to name that condition starvation, indefinite waiting without a cycle, precisely so it cannot be waved away as deadlock\u2019s cousin. You have not cured the disease. You have prescribed a different one.' },
  { kind: 'para', text: 'The third door attacks no preemption: let the operating system repossess, the way a teacher gently takes back a toy a child has set down. The blunt rule: the moment a process must wait for anything more, it loses everything it holds. The holdings are quietly released, added to the list the process is waiting for, and the process starts again only when it can hold the old things and the new things together. The refined rule is more careful: before making a requester wait, check whether the wanted units are currently held by another process that is itself waiting. A waiter\u2019s holdings are cold — nothing is running on them — so take from the waiter first. Now the price, posted on the door itself: repossession is only sound for resources whose state can be saved and restored — the CPU and its registers, memory pages, database transactions. It cannot apply to mutex locks and semaphores. That is to say: it cannot apply to exactly the resource class where deadlocks are most common. You may preempt a timeslice. You cannot preempt a printer mid-banner.' },
  { kind: 'para', text: 'The fourth door — the affordable one — attacks circular wait, and it grows out of a cure you have already met. Remember 5.1\u2019s pthread echo: thread 1 took lock A then B, while thread 2 took B then A. The cure was simply: A before B, for everyone. Now generalize it. Give every resource type in the system its own number — a **total order** — and let every process ask only in increasing order; before it may ask for a lower-numbered type, it must release everything above. (When a process needs several instances of one type, it must ask for them in a single request.) Every process now climbs the same staircase and may never step down. 4.4\u2019s all-left table — every diner reaching for the left utensil first — is circular wait at dinner; number the utensils and reach for the lowest number first, and it is the staircase at dinner. The proof that the loop cannot close is two inequalities and a contradiction:' },
  { kind: 'derivation', title: 'Why the staircase cannot close', statement: 'Under the total-order protocol — one global numbering of resource types, acquisition upward only — a circular wait is impossible.', steps: [
    { label: 'Assume the worst', explanation: 'Imagine the bad thing is true: processes T0, T1, …, Tn stand in a ring, each Ti waiting for a resource Ri held by the next process, and Tn waiting for a resource held by T0 — the loop is closed.' },
    { label: 'Read one edge', explanation: 'Look at one arrow of the ring. T(i+1) holds Ri and is waiting for R(i+1). The protocol let it acquire Ri only before, never after, requesting R(i+1), so the order numbers must satisfy F(Ri) < F(R(i+1)).' },
    { label: 'Chain the edges', explanation: 'Read every arrow the same way: F(R0) < F(R1) < … < F(Rn). But the closing edge of the loop gives F(Rn) < F(R0).' },
    { label: 'Land the contradiction', explanation: 'A strict order cannot bend into a circle, so F(R0) < F(Rn) < F(R0) is impossible. No such cycle can exist — the staircase has no downward step.' },
  ], result: 'Under one total order with upward-only acquisition, circular wait cannot hold — and since the four conditions are jointly necessary, neither can the deadlock.' },
  { kind: 'para', text: 'The staircase\u2019s bill is the shortest of the four, and you pay it in discipline rather than physics. The order prevents nothing by itself — developers must actually climb it, and a system with hundreds or thousands of locks makes the climb expensive to maintain. Java developers commonly manufacture the total order with System.identityHashCode, sorting any two locks before taking either. And the rule must survive dynamic asks: the transfer routine that locks the source account and then the destination can be entered with either account first, so it must re-sort its two locks by the global order before it locks — otherwise two opposite transfers replay 5.1\u2019s pthread echo inside a bank. Every other door charges physics or starvation. This one charges obedience. That is why it is the door the industry actually uses.' },
  { kind: 'table', caption: 'The four prevention doors — each one breaks a necessary condition of 5.1, and each one posts a price.', head: ['Condition broken', 'The protocol', 'The price posted'], rows: [
    ['Mutual exclusion', 'make the resource shareable — read-only data, shared datasets', 'sharability is the resource\u2019s own property — a mutex, a printer, one writer of a row, all stay exclusive'],
    ['Hold and wait', 'request everything before running, or ask only while holding nothing', 'units allocated but unused for whole runs; a process needing popular units can starve'],
    ['No preemption', 'repossess: preempt all holdings when a process must wait, or take from waiters first', 'only preemptible state qualifies — CPU, memory pages, transactions — never locks or printers'],
    ['Circular wait', 'one total order on resource types; acquire upward only, release to descend', 'global discipline on every process; dynamic acquisitions must re-sort before locking'],
  ] },

  { kind: 'heading', text: 'Avoidance: Promises and the Map of States' },
  { kind: 'para', text: 'Prevention makes laws about asking; avoidance questions each ask, one at a time. To judge a request by its future, the system needs to know things ahead of time, and the simplest useful model asks exactly one promise of every process: before it begins, it declares the maximum number of instances of each resource class it may ever need at once — its **maximum claim**, which may not exceed the system\u2019s totals. With the promises banked, the whole resource system turns into arithmetic: the **resource-allocation state** is defined by the number of available and allocated resources together with every process\u2019s maximum demand. A **deadlock-avoidance algorithm** examines that state again and again, at every request, to guarantee the system can never wander into a corner. It does not break the conditions. It refuses to pay for them.' },
  { kind: 'para', text: 'The thing the judge reads is the **safe sequence**: an ordering of all processes such that each process\u2019s remaining requests can be satisfied by what is free right now plus everything held by the processes earlier in the order. If such an order exists, the state is safe. If none exists, the state is unsafe. Read the definition like a contract, not like a fortune — nobody is guessing what the processes will do. A safe sequence is a proof. Even if every process ran to its declared worst case, there would still be an order in which all of them finish and hand their units back: each process, at its turn, can be granted its full remaining claim out of the pool plus the inheritances of everyone before it.' },
  { kind: 'callout', tone: 'definition', title: 'Safe and unsafe states', text: 'A system is in a safe state if there exists a safe sequence — an order in which every process can be granted its whole remaining claim, run to completion, and release everything, using only current availability plus the holdings of processes earlier in the order. A state with no safe sequence is unsafe. In five-year-old words: a good line-up still exists — each process, at its turn, can get everything it might still ask for, finish its job, and put every unit back on the shelf. If no such line-up exists, the state is unsafe. The banker\u2019s only rule of grant: an available request is granted precisely when the state that would result is still safe.' },
  { kind: 'para', text: 'Now the honest sentence most students never hear: an unsafe state is not a deadlock. Every deadlocked state is unsafe — a frozen set admits no finishing order. But an unsafe state may never deadlock at all; whether it does depends on what the processes actually request next. Picture three rings on a map, one inside the other: the safe region sits inside the unsafe region, and the deadlock region sits inside the unsafe region too, never touching the safe one. While the state is safe, the operating system holds the wheel. It can always keep the system safe by refusing the grants that would leave. The moment the state turns unsafe, the wheel passes to the processes: the system can no longer stop threads from requesting their way into a deadlock. Avoidance is the promise to never let go of that wheel, and its rule of grant is a single sentence: a request for available units is granted exactly when the resulting state would still be safe. Notice what that gives away — a thread asking for units that are sitting free may still be told to wait, so utilization can be lower than an unguarded system\u2019s. The banker is not chasing speed. It is buying a guarantee.' },
  { kind: 'para', text: 'When every resource class has a single instance, avoidance can run right on 5.2\u2019s graph. Before a process starts, it posts its promises as **claim edges** — dashed arrows meaning \u201cmay request in the future\u201d. A request turns a claim edge into a request edge, and a release turns the assignment edge back into a claim. The rule of grant is 5.2\u2019s verdict exactly: convert the request edge to an assignment only if no cycle forms. That check costs order $n^{2}$ in the number of processes. The Banker\u2019s algorithm exists for the case 5.2 left honest but unresolved: multiple instances per class, where a cycle is necessary but not sufficient, and the shape of the graph alone cannot rule. There the judgment must be arithmetic.' },
  { kind: 'terms', items: [
    { term: 'deadlock prevention', def: 'steady rules that stop at least one of the four necessary conditions from ever holding, by shaping how requests may be made.' },
    { term: 'deadlock avoidance', def: 'saying yes to a request only when the resulting resource-allocation state stays safe, using maximum claims declared in advance.' },
    { term: 'maximum claim', def: 'the biggest number of instances of each resource class a process says it may ever need at once — the ceiling the banker holds every request against.' },
    { term: 'resource-allocation state', def: 'the whole arithmetic picture: the available vector, the allocation matrix, and every process\u2019s maximum claim.' },
    { term: 'safe sequence', def: 'an order of all processes in which each one\u2019s remaining claim fits inside what is free now plus what the earlier processes hold.' },
    { term: 'safe state', def: 'a state with at least one safe sequence; the system can still promise that every process finishes.' },
    { term: 'unsafe state', def: 'a state with no safe sequence; deadlock becomes possible — not certain — and the wheel has passed from the system to the processes.' },
    { term: 'claim edge', def: 'the dashed graph arrow by which a process says it may ask for a single-instance resource later.' },
    { term: 'Banker\u2019s algorithm', def: 'the avoidance algorithm for many instances per class: keep the claim tables, and test every request with a pretend-grant and then a safety walk.' },
  ] },

  { kind: 'heading', text: 'The Safety Walk, Done on Our Own Ledger' },
  { kind: 'para', text: 'Now the engine room. From here to the end of the seat, every number comes from one ledger — ours, not the classic text\u2019s. The shape of the algorithm is the book\u2019s; the arithmetic is this book\u2019s own. Five processes, P0 through P4, share three resource classes: class A with 9 instances, class B with 4, class C with 7 — so the system total is (9,4,7). Each process has declared its maximum claim. Each currently holds an allocation. The banker\u2019s desk carries four tables: the allocation matrix, what each process holds now; the maximum-claim matrix, what each promised it might need; the need matrix, the unspent part of each promise; and the available vector, the vault.' },
  { kind: 'figure', caption: 'The banker\u2019s desk for our ledger: allocation, maximum claim and need for P0 through P4 over classes A (9), B (4), C (7). The vault\u2019s arithmetic: total (9,4,7) minus the (5,3,5) actually held leaves (4,1,2) available. Need is worked out row by row, claim minus allocation.', svg: os53LedgerDeskSvg() },
  { kind: 'table', caption: 'The whole ledger in one view — allocation, declared claim, and need for each process. The need column is claim minus allocation, row by row.', head: ['Process', 'Allocation (A·B·C)', 'Maximum claim (A·B·C)', 'Need (A·B·C)'], rows: [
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
  { kind: 'callout', tone: 'historical', title: 'Why \u201cbanker\u201d?', text: 'The name is the metaphor taken literally. The algorithm could run a real bank\u2019s loan desk: it makes sure the bank never hands out its available cash in a way that leaves it unable to pay all its customers. The processes are the customers. The resource instances are the cash. The maximum claim is each customer\u2019s credit line. And the safety walk is the manager\u2019s end-of-day drill — is there an order in which every customer can be paid in full? When your ledger\u2019s B column has only four instances in existence, you are that small-town banker, and the drill below is your afternoon.' },
  { kind: 'example', title: 'Illustration 1. Building the need table and the vault.', steps: [
    'Take the declared claims and the current holdings, one process at a time: P0 holds (1,0,1) against a claim of (3,2,2); P1 holds (2,1,0) against (4,1,3); P2 holds (1,1,2) against (6,2,4); P3 holds (0,1,1) against (2,2,2); P4 holds (1,0,1) against (4,2,3).',
    'Now subtract row by row, claim minus allocation. So, P0: $(3,2,2)-(1,0,1)=(2,2,1)$.',
    'P1: $(4,1,3)-(2,1,0)=(2,0,3)$ — see the zero in the B column: P1\u2019s promise never touches B again.',
    'P2: $(6,2,4)-(1,1,2)=(5,1,2)$ — the biggest appetite at the table: five more instances of A.',
    'Now P3: $(2,2,2)-(0,1,1)=(2,1,1)$; and P4: $(4,2,3)-(1,0,1)=(3,2,2)$.',
    'Check the vault: the allocation columns sum to $(5,3,5)$, and $(9,4,7)-(5,3,5)=(4,1,2)$.',
    'Hence the need table is P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2), and the vault holds (4,1,2).',
  ], answer: 'Need rows: P0 (2,2,1) · P1 (2,0,3) · P2 (5,1,2) · P3 (2,1,1) · P4 (3,2,2); Available (4,1,2).' },
  { kind: 'para', text: 'One convention before the walk, because every verdict in this seat turns on it: vectors compare coordinate by coordinate. $X \\le Y$ means $X$\u2019s entry is at most $Y$\u2019s in every class at once — a single failing column refuses the whole row. Keep an eye on the B column all the way through: with only 4 instances in existence, it is the scarce currency of this economy. The safety walk itself is a greedy little drill with two registers: a **work vector**, which starts equal to the available vector and grows as processes finish and hand back everything they hold, and one **finish flag** per process, false for all of them at the start.' },
  { kind: 'algorithm', title: 'The safety algorithm (the walk)', lines: [
    { code: 'Work ← Available ;  Finish[i] ← false for every process', note: 'the walk starts from the vault; nobody has finished yet' },
    { code: 'find i with Finish[i] = false and Need[i] ≤ Work', note: 'a process whose whole remaining claim fits in Work' },
    { code: 'if no such i exists → go to the final test', note: 'the scan stalls: either everyone finished, or nobody fits' },
    { code: 'Work ← Work + Allocation[i] ;  Finish[i] ← true', note: 'i runs to completion and returns everything it holds' },
    { code: 'repeat the search until no eligible process remains', note: 'each pass converts one process into returned units' },
    { code: 'safe iff every Finish[i] = true', note: 'if any flag is still false, no safe sequence exists — unsafe' },
  ], note: 'each pass rescans up to n rows of m numbers and there may be n passes: order m × n² work (n processes, m classes).' },
  { kind: 'para', text: 'Run the scan on our ledger, and its first discovery is this seat\u2019s first examination fact: P3 is the only possible opening. Each of the other four is refused by exactly one coordinate. P0 fails on the B column (2 wanted, 1 held). P1 fails on the C column (3 wanted, 2 held). P2 fails on the A column (5 wanted, 4 held). P4 fails on the B column again (2 wanted, 1 held). A tidy demonstration that eligibility is coordinate-wise, never a matter of appetite or size. P2 holds the joint-largest allocation at the table, yet it is the least eligible process in the room: what matters is the gap between promise and holding, not the holding itself.' },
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
  { kind: 'para', text: 'The walk also has a price tag. Read it now, because the next section pays it on every single request. Each pass of the scan re-reads every unfinished row, giving work of order $m \\times n^{2}$ for $n$ processes and $m$ resource classes — and avoidance reruns the walk each time a request clears its pre-checks. The count of witnesses is instructive too: this state has exactly 18 safe sequences, every single one opening with P3, because the vault\u2019s shape leaves no other first move. Exactness is not free. The close of this lesson will total the bill.' },
  { kind: 'callout', tone: 'insight', title: 'The walk is a proof, not a schedule', text: 'The safe sequence is not a promise to run P3 first; nothing in the machine enforces the order. It is a certificate: if every process suddenly demanded its full remaining claim, this order would still let everyone finish. That is why the walk hands each process its whole need before letting it \u201cfinish\u201d — it pretends the worst case, and never predicts the real one. Examination halls love the distinction: \u201cfind a safe sequence\u201d asks for any witness, never the schedule.' },
]

// ==================== seat 53 — part-os53-b.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 5.3 — figure builder (part B): the unsafe-witness panel.        */
/* Self-contained; no imports beyond the types.                        */
/* ------------------------------------------------------------------ */

function os53UnsafeWitnessSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const box = (y: number, h: number, stroke: string, sw: number) =>
    `<rect x="24" y="${y}" width="332" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const badge = (y: number) =>
    `<rect x="288" y="${y + 6}" width="48" height="18" rx="4" fill="#2563eb"/><text x="312" y="${y + 19}" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">PASS</text>`
  return `<svg viewBox="0 0 720 424" role="img" aria-label="The unsafe witness: P0 requests (2,1,1); the request passes the claim check against need (2,2,1) and the shelf check against the vault (4,1,2), but the pretend-grant drains the last B, the vault falls to (2,0,1), no need row fits, zero safe sequences exist, so the banker rolls the grant back and P0 waits." font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="28" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle" ${halo}>THE UNSAFE WITNESS — P0 requests (2,1,1) and must wait</text>
    <text x="360" y="48" font-size="12.5" fill="#059669" text-anchor="middle" ${halo}>both pre-checks pass — the grant is affordable — yet safety is not affordability</text>
    ${box(64, 58, '#2563eb', 1.5)}
    <text x="36" y="86" font-size="12.5" font-weight="bold" fill="#1e293b" ${halo}>CHECK 1 · (2,1,1) ≤ Need P0 (2,2,1)</text>
    <text x="36" y="106" font-size="12" fill="#334155" ${halo}>PASS — P0 stays inside its declared claim</text>
    ${badge(64)}
    ${box(130, 58, '#2563eb', 1.5)}
    <text x="36" y="152" font-size="12.5" font-weight="bold" fill="#1e293b" ${halo}>CHECK 2 · (2,1,1) ≤ Available (4,1,2)</text>
    <text x="36" y="172" font-size="12" fill="#334155" ${halo}>PASS — the shelf holds the units</text>
    ${badge(130)}
    ${box(196, 138, '#7c3aed', 1.8)}
    <text x="36" y="218" font-size="12.5" font-weight="bold" fill="#1e293b" ${halo}>CHECK 3 · pretend-grant, then walk the state</text>
    <text x="36" y="238" font-size="12" fill="#334155" ${halo}>Available (4,1,2) − (2,1,1) = (2,0,1)</text>
    <text x="36" y="258" font-size="12" fill="#1e293b" ${halo}>P0 (0,1,0) <tspan fill="#dc2626">✗ no B</tspan> · P3 (2,1,1) <tspan fill="#dc2626">✗ no B</tspan></text>
    <text x="36" y="276" font-size="12" fill="#1e293b" ${halo}>P2 (5,1,2) <tspan fill="#dc2626">✗ no A</tspan> · P4 (3,2,2) <tspan fill="#dc2626">✗ no A, no B</tspan></text>
    <text x="36" y="294" font-size="12" fill="#1e293b" ${halo}>P1 (2,0,3) <tspan fill="#dc2626">✗ no C</tspan> — the only row wanting no B</text>
    <text x="36" y="322" font-size="12.5" font-weight="bold" fill="#dc2626" ${halo}>no need row fits (2,0,1) — zero safe sequences</text>
    <rect x="380" y="64" width="316" height="190" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    <text x="538" y="88" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle" ${halo}>THE LAST B</text>
    <text x="538" y="106" font-size="12" fill="#334155" text-anchor="middle" ${halo}>4 exist · 3 allocated · 1 free</text>
    <rect x="466" y="118" width="30" height="30" fill="#d97706"/>
    <rect x="504" y="118" width="30" height="30" fill="#d97706"/>
    <rect x="542" y="118" width="30" height="30" fill="#d97706"/>
    <rect x="580" y="118" width="30" height="30" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <line x1="583" y1="121" x2="607" y2="145" stroke="#dc2626" stroke-width="2"/>
    <line x1="607" y1="121" x2="583" y2="145" stroke="#dc2626" stroke-width="2"/>
    <text x="481" y="162" font-size="12" fill="#d97706" text-anchor="middle" ${halo}>held</text>
    <text x="519" y="162" font-size="12" fill="#d97706" text-anchor="middle" ${halo}>held</text>
    <text x="557" y="162" font-size="12" fill="#d97706" text-anchor="middle" ${halo}>held</text>
    <text x="595" y="162" font-size="12" font-weight="bold" fill="#2563eb" text-anchor="middle" ${halo}>free</text>
    <text x="538" y="182" font-size="12" fill="#dc2626" text-anchor="middle" ${halo}>the request takes the last free B → 0 remain</text>
    <text x="538" y="202" font-size="12" fill="#1e293b" text-anchor="middle" ${halo}>B = 0, yet P0, P2, P3, P4 still want a B</text>
    <text x="538" y="220" font-size="12" fill="#334155" text-anchor="middle" ${halo}>P1 wants no B — but 3 C where 1 remains</text>
    <rect x="380" y="266" width="316" height="58" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>
    <text x="538" y="290" font-size="15" font-weight="bold" fill="#dc2626" text-anchor="middle" ${halo}>UNSAFE</text>
    <text x="538" y="310" font-size="12" fill="#1e293b" text-anchor="middle" ${halo}>the grant is refused; the tables roll back</text>
    <line x1="538" y1="326" x2="538" y2="340" stroke="#d97706" stroke-width="1.8"/>
    <polygon points="538,346 534,338 542,338" fill="#d97706"/>
    <rect x="24" y="348" width="672" height="60" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
    <text x="360" y="370" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle" ${halo}>ROLLBACK — Available (4,1,2), Allocation P0 (1,0,1), Need P0 (2,2,1): all restored</text>
    <text x="360" y="390" font-size="12" fill="#334155" text-anchor="middle" ${halo}>the refusal costs nothing — the state is exactly the one it started in; P0 waits</text>
  </svg>`
}

export const blocks53b: Block[] = [
  { kind: 'heading', text: 'The Resource-Request Protocol: Three Checks and a Rollback' },
  { kind: 'para', text: 'The safety walk answers one question: is this state safe? The resource-request protocol answers the question the system actually faces at run time: may this particular request be granted right now? The two are one algorithm — the protocol is the walk wrapped in bookkeeping — but the wrapper is where students lose examination marks and where real bankers earn their keep. When process Pi hands in a request vector, the banker runs three checks in strict order, and each check asks a different question: Is it legal? Is it affordable? Is it safe?' },
  { kind: 'list', marker: 'decimal', items: [
    'Check the promise: is Request ≤ Need? If not, raise an error — the process has asked for more than its declared maximum claim. This is not a wait and not a polite refusal. The contract itself is broken, and the banker will not pretend otherwise.',
    'Check the shelf: is Request ≤ Available? If not, the process must wait — the units are simply not free right now. This is ordinary shortage. No danger has been shown yet.',
    'Check the future: pretend to grant — take the request away from Available, add it to Allocation, take it away from Need — and run the safety walk on the pretend state. If the pretend state is safe, keep the grant. If it is unsafe, put the old state back and make the process wait.',
  ] },
  { kind: 'algorithm', title: 'The resource-request protocol (the banker\u2019s three checks)', lines: [
    { code: 'check 1: Request[i] ≤ Need[i] ? — else raise ERROR', note: 'the process promised this ceiling; asking more breaks the contract' },
    { code: 'check 2: Request[i] ≤ Available ? — else WAIT', note: 'ordinary shortage — the shelf cannot fill the request yet' },
    { code: 'pretend-grant: Available −= Request[i] ; Allocation[i] += Request[i] ; Need[i] −= Request[i]', note: 'bookkeeping only — nothing has physically moved yet' },
    { code: 'run the safety walk on the pretend state', note: 'could every process still finish from here?' },
    { code: 'safe → keep the grant ; unsafe → restore the old state, WAIT', note: 'the rollback returns the tables to exactly where they were' },
  ], note: 'the verdict vocabulary matters: a failed check 1 is an error, a failed check 2 is a wait, a failed check 3 is a wait — three different fates for three different findings.' },
  { kind: 'para', text: 'Here is the subtlety, and it deserves its own signpost: passing checks 1 and 2 proves only that the request is legal and affordable — the promise covers it, and the shelf holds it. Check 3 asks a different question altogether: after paying out, could every process still finish? A request can sail through both pre-checks and still be refused, because affordability is not safety. Our ledger now produces the cleanest such witness you will meet in any examination hall — a request that is legal, honest, payable, and refused anyway.' },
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
  { kind: 'para', text: 'Read the anatomy of the refusal, because it is the B column\u2019s story from start to finish. Class B has four instances in existence. Three are already allocated. The request takes the fourth, and the vault\u2019s B falls to zero. Four of the five need rows want at least one B — P0 one, P2 one, P3 one, P4 two — and the fifth, P1\u2019s (2,0,3), asks for no B at all but is refused by the C column instead: it wants 3 C where the pretend vault holds 1. Scarcity, not malice, closes every door at once. A single coordinate — the zero in the vault\u2019s B position — is the whole verdict. That is the comparison law of the last section doing its heaviest work.' },
  { kind: 'para', text: 'Now the sentence this witness was built to teach: the pretend state was unsafe, but it was not deadlocked. No process was blocked. All five were running with claims still outstanding, and had they released amicably instead of demanding up to their promises, no deadlock would ever have formed. An unsafe state has given up the wheel. The deadlock region is one further step — a step the processes might never take. Connect this to 5.2\u2019s honesty: with multiple instances per class, a cycle in the resource-allocation graph is a warning, not a verdict — and the banker\u2019s arithmetic is the exact test the graph cannot supply. The refusal happened precisely because, in the pretend state, there exists a future of legal, claim-respecting requests that ends in 5.1\u2019s frozen set. The banker does not gamble on that future staying away.' },
  { kind: 'para', text: 'Notice, too, what the banker did not do. It did not seize anything. It did not reorder anything. It did not break any of the four conditions — all four may hold at once in our ledger\u2019s state, and the banker leaves every one of them standing. Avoidance is not prevention\u2019s fifth door; it is the doorman. It keeps the system inside the safe region by declining the one step that would walk out, and in exchange it accepts the awkward truth of its office: an affordable request, from a promise-keeping process, can still be told to wait. P0\u2019s request was legal, honest, and payable — and refused anyway.' },
  { kind: 'para', text: 'The wait is not a punishment; it is a place in the queue. When some other process finishes and returns its units, the vault refills, and P0\u2019s request can be heard again — the three checks run once more on the new arithmetic, and a request refused today may be granted a moment from now. That is the practical meaning of the avoidance family: the system stays safe not by breaking the deadlock conditions but by rationing the door into the states where they could close. The price, as the closing section will tally, is bookkeeping — claims declared in advance, and a safety walk re-run on every request that clears both pre-checks.' },
  { kind: 'callout', tone: 'warn', title: 'The two verdicts examiners love to conflate', text: 'Unsafe is not deadlocked. Unsafe means no safe sequence exists — a fact about the worst case. Deadlocked means a set of processes is blocked forever right now — a fact about the present. In five-year-old words: unsafe is the sky looking stormy — a storm could still come; deadlocked is the storm already outside your window, with everyone stuck in the rain. The pretend state of Illustration 3 was unsafe and nothing more. And the rollback is real bookkeeping, not theater: the pretend-grant touches only the banker\u2019s tables, and a refusal restores them exactly, so a refused process has lost nothing but time. A waiting process is not a deadlocked process — 5.1\u2019s starvation-versus-deadlock distinction rides again.' },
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
      x: 24, y: 64, fill: '#e2e8f0', title: 'BREAK MUTUAL EXCLUSION — share it',
      cure: ['cure: read-only data, shared datasets —', 'many holders at once, nobody waits'],
      price: ['price: sharability is the resource\u2019s', 'property — a mutex, a printer, one writer'],
      chip: 'LIMITED BY THE RESOURCE', chipFill: '#7c3aed', chipW: 176,
    },
    {
      x: 376, y: 64, fill: '#e2e8f0', title: 'BREAK HOLD-AND-WAIT — one atomic ask',
      cure: ['cure: request every unit before you run,', 'or ask only while holding nothing'],
      price: ['price: units sit allocated but unused;', 'popular wants can starve a process'],
      chip: 'IDLE UNITS · STARVATION', chipFill: '#7c3aed', chipW: 176,
    },
    {
      x: 24, y: 252, fill: '#e2e8f0', title: 'BREAK NO-PREEMPTION — repossess',
      cure: ['cure: a waiter loses its holdings — or a', 'waiting holder is preempted first'],
      price: ['price: only preemptible state — CPU,', 'memory, transactions; never locks'],
      chip: 'PREEMPTIBLE STATE ONLY', chipFill: '#7c3aed', chipW: 184,
    },
    {
      x: 376, y: 252, fill: '#e2e8f0', title: 'BREAK CIRCULAR WAIT — the staircase',
      cure: ['cure: one total order on resource types;', 'everyone acquires upward, releases to fall'],
      price: ['price: global discipline — every process', 'must obey; dynamic asks must re-sort'],
      chip: 'THE AFFORDABLE ONE', chipFill: '#2563eb', chipW: 160,
    },
  ]
  let body = ''
  for (const p of panels) {
    body += `
    <rect x="${p.x}" y="${p.y}" width="336" height="172" rx="10" fill="${p.fill}" stroke="#2563eb" stroke-width="1.5"/>
    <text x="${p.x + 16}" y="${p.y + 24}" font-size="12.5" font-weight="bold" fill="#1e293b" ${halo}>${p.title}</text>
    <text x="${p.x + 16}" y="${p.y + 48}" font-size="12" fill="#334155" ${halo}>${p.cure[0]}</text>
    <text x="${p.x + 16}" y="${p.y + 65}" font-size="12" fill="#334155" ${halo}>${p.cure[1]}</text>
    <text x="${p.x + 16}" y="${p.y + 89}" font-size="12" fill="#d97706" ${halo}>${p.price[0]}</text>
    <text x="${p.x + 16}" y="${p.y + 106}" font-size="12" fill="#d97706" ${halo}>${p.price[1]}</text>
    <rect x="${p.x + 16}" y="${p.y + 124}" width="${p.chipW}" height="24" rx="12" fill="${p.chipFill}"/>
    <text x="${p.x + 16 + p.chipW / 2}" y="${p.y + 140}" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">${p.chip}</text>`
  }
  return `<svg viewBox="0 0 720 470" role="img" aria-label="The four prevention doors as a price quadrant: breaking mutual exclusion is limited by the resource itself; breaking hold and wait with the all-or-nothing request costs idle units and starvation; breaking no preemption fits only preemptible state such as CPU, memory and transactions; breaking circular wait with the total-order staircase is the affordable one, costing only discipline." font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="30" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle" ${halo}>PREVENTION, PRICED — four doors, four bills</text>
    <text x="360" y="50" font-size="12.5" fill="#059669" text-anchor="middle" ${halo}>break any one of 5.1\u2019s four conditions and the deadlock cannot form — the question is the bill</text>
    ${body}
    <text x="360" y="452" font-size="12" fill="#059669" text-anchor="middle" ${halo}>the staircase is 5.1\u2019s pthread cure generalised — both threads climb A before B, and the loop cannot close</text>
  </svg>`
}

function os53StateSpaceSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  return `<svg viewBox="0 0 720 424" role="img" aria-label="The state map: a safe region inside a larger unsafe region, with a deadlock core at the rim of the unsafe region. Our ledger sits safe with available (4,1,2); the refused pretend state (2,0,1) sits unsafe but not deadlocked, with a rollback arrow showing the banker refusing to leave the safe region." font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="28" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle" ${halo}>THE STATE MAP — safe inside, unsafe around it, deadlock at the rim</text>
    <text x="360" y="48" font-size="12.5" fill="#059669" text-anchor="middle" ${halo}>where our ledger lives, where the pretend state sat — and why unsafe is not deadlock</text>
    <rect x="50" y="68" width="620" height="310" rx="22" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>
    <text x="70" y="96" font-size="13.5" font-weight="bold" fill="#7c3aed" ${halo}>UNSAFE — no safe sequence exists; the processes hold the wheel</text>
    <rect x="80" y="120" width="280" height="200" rx="16" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="100" y="148" font-size="15" font-weight="bold" fill="#1e293b" ${halo}>SAFE</text>
    <text x="100" y="170" font-size="12" fill="#334155" ${halo}>a safe sequence exists —</text>
    <text x="100" y="187" font-size="12" fill="#334155" ${halo}>the OS holds the wheel</text>
    <circle cx="112" cy="224" r="5" fill="#2563eb"/>
    <text x="124" y="228" font-size="12" fill="#1e293b" ${halo}>our ledger: Available (4,1,2)</text>
    <text x="124" y="245" font-size="12" fill="#334155" ${halo}>the walk ends at (9,4,7)</text>
    <rect x="470" y="150" width="160" height="110" rx="14" fill="#dc2626" fill-opacity="0.12" stroke="#dc2626" stroke-width="2"/>
    <text x="550" y="186" font-size="14" font-weight="bold" fill="#dc2626" text-anchor="middle" ${halo}>DEADLOCK</text>
    <text x="550" y="206" font-size="12" fill="#dc2626" text-anchor="middle" ${halo}>a frozen set</text>
    <text x="550" y="223" font-size="12" fill="#dc2626" text-anchor="middle" ${halo}>nobody proceeds</text>
    <path d="M 413 295 Q 388 244 368 158" fill="none" stroke="#d97706" stroke-width="1.8"/>
    <polygon points="366,150 374,156 371,163" fill="#d97706"/>
    <text x="415" y="222" font-size="12" font-weight="bold" fill="#d97706" text-anchor="middle" ${halo}>rolled back</text>
    <circle cx="420" cy="302" r="6" fill="#dc2626"/>
    <text x="420" y="334" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle" ${halo}>the pretend state: (2,0,1)</text>
    <text x="420" y="351" font-size="12" fill="#1e293b" text-anchor="middle" ${halo}>unsafe — yet not deadlocked</text>
    <text x="240" y="356" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle" ${halo}>unsafe ≠ deadlock</text>
    <text x="240" y="373" font-size="12" fill="#334155" text-anchor="middle" ${halo}>the ring may still deadlock — it has not yet</text>
    <text x="360" y="404" font-size="12" fill="#059669" text-anchor="middle" ${halo}>the banker\u2019s rule: grant only what keeps the state inside the safe region</text>
  </svg>`
}

export const blocks53c: Block[] = [
  { kind: 'heading', text: 'Both Families Side by Side — and What Avoidance Really Costs' },
  { kind: 'para', text: 'Step back, and the ward rounds make one ward. Prevention and avoidance buy the same promise — the system will not enter a deadlocked state — but they pay with different coins, and they fail in different ways. Prevention is a blind law: it rules on the shape of every request before hearing any numbers, so it never needs a ledger. But it also cannot tell a harmless request from a fatal one, and its only affordable door is the fourth one, whose price is discipline. Avoidance is a judge with open eyes: it hears each request, consults the tables, and refuses exactly the requests that would walk out of the safe region — nothing more, and nothing less.' },
  { kind: 'para', text: 'This is 5.1\u2019s four what-if walks, repriced as engineering. Make the resource shareable: free wherever the resource allows it, impossible where it does not. Make the asking atomic: starvation and warehouses of idle units. Let the system repossess: preemptible state only — never the locks, which is where deadlocks actually live. Impose the total order: the staircase, affordable because its only bill is obedience. And the banker? It breaks none of the four conditions. In our ledger all four can hold at the same time — and the state is safe anyway, because safety is about the existence of a finishing order, not the absence of cycles. Avoidance does not fight the causes of the disease. It declines to pay for them.' },
  { kind: 'para', text: 'Avoidance\u2019s own bill has three lines, and honesty asks us to read each one. The claim fiction: real workloads rarely know their ceilings in advance, and a kernel cannot pull a maximum claim out of arbitrary user threads — the deepest reason Linux and Windows chose the ostrich of the opening section and left the discipline to developers. The computation: every request that clears both pre-checks triggers a fresh safety walk, of order $m \\times n^{2}$ for $n$ processes and $m$ classes — the standing price of never gambling. The utilization: a request can be affordable, legal, and still refused, the way P0\u2019s (2,1,1) was. The banker is not chasing throughput. It is buying a guarantee — and guarantees have premiums.' },
  { kind: 'list', items: [
    'the maximum-claim fiction — the foreknowledge the banker cannot live without, and most systems cannot honestly provide',
    'the safety walk per request — $m \\times n^{2}$ arithmetic re-run on every request that clears both pre-checks',
    'the refused-but-affordable request — utilization surrendered to keep the state inside the safe region',
  ] },
  { kind: 'formula', name: 'The price of every grant', latex: 'O(m \\times n^{2})', note: 'the safety walk, re-run on each request: linear in resource classes, quadratic in processes.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE and NET repeat marks — this seat\u2019s numbers, cold', text: 'The Banker\u2019s algorithm is a repeat mark on the GATE CSE operating-systems line and on the UGC NET schedule, and it always arrives as arithmetic. You are handed allocation, maximum and totals. You compute the need table and the available vector. You find who can move first. You produce a safe sequence. Then you rule on one request through the three checks. Drill our ledger until it is cold: totals (9,4,7), held (5,3,5), available (4,1,2); need rows P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2); the only first move P3; the index-order witness ⟨P3, P0, P1, P2, P4⟩ climbing Work to (9,4,7); and the verdict on P0\u2019s (2,1,1) — legal, affordable, unsafe: refused, rolled back, P0 waits. Every one of those numbers is one subtraction away from the one before it.' },
  { kind: 'para', text: 'When the claims cannot be had and the staircase cannot be enforced, the third family is what remains: let the deadlock happen, then find it and clean it up. That is lesson 5.4\u2019s confession — the wait-for graph walks and the victim\u2019s ledger. A detection algorithm that starts from what processes are actually requesting, not from what they promised. And a recovery census: abort processes, or take resources back from chosen victims. Databases, whose transactions do declare their lock intents, are that family\u2019s classic tenants. And the resource classes this chapter has been pricing — memory pages and file handles among them — come back in chapter 6, where virtual memory and file I/O become the customers at tables like these. One sentence closes the seat: the Banker\u2019s algorithm is a theorem wearing a green eyeshade — exact, elegant, and exactly as trustworthy as the promises you feed it.' },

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
      explain: 'Who may move first is decided coordinate by coordinate: the whole need row must fit the starting Work = Available = (4,1,2). P3\u2019s (2,1,1) fits — 2 ≤ 4, 1 ≤ 1, 1 ≤ 2 — and the full enumeration agrees: all 18 safe sequences open with P3. The first option is wrong on arithmetic: P0 fails on the B column, 2 wanted where 1 remains. The second option fails too: P2 needs 5 A where 4 remain, and its reasoning is backwards anyway — the first move is gated by need, not by allocation; what you would return matters only after you are admitted. The fourth option mixes up \u201csome\u201d with \u201cevery\u201d: a safe state promises that some finishing order exists, not that every order works — try opening with P0, and the walk stalls at Work (4,1,2). The fifth option fails on the B column, 2 wanted where 1 remains. One failing column refuses the whole row.',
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
      explain: 'Both pre-checks pass — (2,1,1) ≤ Need (2,2,1) and (2,1,1) ≤ Available (4,1,2) — but check 3 runs the safety walk on the pretend state. Available falls to (2,0,1). Every need row is refused: P0 and P3 by the B column, P2 and P4 by the A column, P1 by the C column. Zero safe sequences remain. The first option stops at affordability — exactly the mistake check 3 exists to catch. The second option is wrong on arithmetic: 2 ≤ 2, 1 ≤ 2, 1 ≤ 1 keeps P0 inside its claim, so there is no error. The third option is wrong because (2,0,1) does not cover (2,0,3) — P1 wants 3 C where 1 remains. The fourth option is wrong because the shelf does hold the units. The shortage is not here-and-now; it is a forecast. That is exactly what makes this refusal interesting.',
    },
    {
      q: 'Which sentence about an unsafe state tells the truth?',
      options: [
        'An unsafe state is a deadlocked state — the system has frozen',
        'A safe state guarantees no deadlock even if processes exceed their declared claims',
        'An unsafe state always becomes a deadlock eventually',
        'An unsafe state has no safe sequence, but it might never deadlock — releases can still rescue it',
        'A deadlocked state can be safe if at least one process finishes',
      ],
      answer: 3,
      explain: 'Unsafe means no safe sequence exists — a statement about the worst case. Deadlock means a set of processes is blocked forever right now. Every deadlocked state is unsafe, but the reverse fails: our pretend state (2,0,1) was unsafe while all five processes were still running. Had they released without demanding up to their claims, no deadlock would ever have formed — which is why the third option\u2019s \u201calways\u201d is the lie. The first option glues the two verdicts together: the deadlock region is a proper part of the unsafe region, not the whole of it. The second option says too much: the guarantee assumes claims are ceilings. A process that goes past its claim fails check 1 with an error, and the banker\u2019s arithmetic no longer binds it. The fifth option is doubly wrong — a deadlocked set is frozen with no finisher, and a deadlocked state is never safe.',
    },
    {
      q: 'Of the four prevention doors, which one is affordable — and what does it ask of you?',
      options: [
        'Circular wait — impose a total order on resource types and let every process acquire upward only',
        'Mutual exclusion — make every resource shareable, read-only style',
        'Hold and wait — require every process to request all its resources before it begins',
        'No preemption — let the operating system seize any resource from any process at any time',
        'None of them — ignore deadlocks and rely on reboots, the ostrich algorithm\u2019s way of preventing them',
      ],
      answer: 0,
      explain: 'The staircase — one total order, upward-only acquisition — is the one practical protocol. Its impossibility proof is two inequalities and a contradiction. Its only price is discipline: every process obeys one global order. The second option prices wrong: sharability is the resource\u2019s own property — a mutex or a printer stays exclusive — so that door opens only where the resource allows it. The third option is the all-or-nothing request: it does break hold and wait, but at the cost of units allocated-but-unused for whole runs, and starvation for processes needing popular resources. The fourth option reaches too far: repossession is sound only for state you can save and restore — CPU registers, memory pages, transactions — never the locks and semaphores where deadlocks mostly live. The fifth option is a category error: the ostrich algorithm belongs to the ignore family, not prevention — it prevents nothing.',
    },
    {
      q: 'What is P2\u2019s need row, and how do you get it?',
      options: [
        '(1,1,2) — it is P2\u2019s allocation row, used directly',
        '(5,1,2) — the maximum claim (6,2,4) minus the allocation (1,1,2)',
        '(6,2,4) — it is P2\u2019s declared maximum claim',
        '(2,1,1) — the row the safety walk grants first',
        '(3,2,2) — the claim minus the allocation column sums',
      ],
      answer: 1,
      explain: 'Need is the unspent part of the promise: claim minus allocation, row by row. For P2 that is (6,2,4) − (1,1,2) = (5,1,2) — the biggest appetite at the table. The first option hands in the allocation itself: that is what P2 holds, not what it may still ask for. The third option hands in the claim — the ceiling, not the remainder. The fourth option quotes P3\u2019s need row (2,1,1): the first move belongs to P3, and P2\u2019s need is exactly what makes P2 ineligible to open — its A column asks 5 where the vault holds 4. The fifth option subtracts the column sums (5,3,5), which is a vault computation, not a need computation: sums answer \u201chow much is free\u201d, rows answer \u201chow much may this process still want\u201d.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Work out the vault and one need row from the raw ledger. The system holds (9,4,7) in total. The five allocation rows are P0 (1,0,1), P1 (2,1,0), P2 (1,1,2), P3 (0,1,1), P4 (1,0,1). P1\u2019s declared maximum claim is (4,1,3). Find Available, and find Need for P1.',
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
          q: 'For each of the four necessary conditions of 5.1, name the prevention rule that breaks it and the price the rule pays. Which door is the affordable one?',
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
          q: 'Our ledger has 18 safe sequences in total, and every one of them starts with P3. Prove that no safe sequence can start with any other process.',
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
          q: 'P1 hands in two different requests on two different days: first its entire remaining need (2,0,3), then its entire declared maximum claim (4,1,3). Give the banker\u2019s verdict in each case, and name the check that decides each.',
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
          q: 'Check that ⟨P3, P1, P4, P0, P2⟩ really is a safe sequence too: trace Work from (4,1,2) up to the totals.',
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
          q: 'The last B, twice. P0\u2019s request (2,1,1) was refused even though it passed both pre-checks — its pretend-grant drained B down to zero, and no need row fit. Now P3 requests (0,1,1), which also drains B down to zero. Run the three checks on P3\u2019s request, give the verdict, and say in one sentence why the two requests fare differently.',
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
          q: 'The banker refuses P0\u2019s (2,1,1) and rolls the tables back. Is the system deadlocked now? Put the real system and the pretend state in their places on the map of safe, unsafe and deadlocked states.',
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
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">the single-instance detector — the ring of 5.2, repriced as a check</text>
<rect x="78" y="66" width="222" height="204" rx="14" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6,5"/>
<text x="189" y="58" text-anchor="middle" font-size="11.5" font-weight="600" fill="#dc2626">frozen — deadlocked {P1, P2, P3}</text>
<circle cx="120" cy="130" r="20" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="255" cy="105" r="20" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<circle cx="185" cy="235" r="20" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="120" y="134.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" ${halo}>P1</text>
<text x="255" y="109.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" ${halo}>P2</text>
<text x="185" y="239.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" ${halo}>P3</text>
<line x1="146" y1="125" x2="229" y2="110" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow)"/>
<line x1="242.5" y1="128" x2="197.5" y2="212" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow)"/>
<line x1="171.5" y1="213" x2="134" y2="152" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow)"/>
<text x="187" y="99" text-anchor="middle" font-size="11" fill="#059669">waits for</text>
<text x="252" y="174" font-size="11" fill="#059669">waits for</text>
<text x="100" y="187" text-anchor="end" font-size="11" fill="#059669">waits for</text>
<text x="189" y="296" text-anchor="middle" font-size="11.5" fill="#1e293b">rings convict: {P1, P2, P3} is the frozen set</text>
<text x="170" y="330" text-anchor="middle" font-size="11.5" fill="#334155">the sweep is 5.2's depth-first walk</text>
<text x="170" y="347" text-anchor="middle" font-size="11.5" fill="#334155">mark, recurse, unmark — circles only</text>
<text x="170" y="370" text-anchor="middle" font-size="11.5" fill="#059669">each arrow — the waiter points at the</text>
<text x="170" y="387" text-anchor="middle" font-size="11.5" fill="#059669">holder it waits on — rectangles are gone</text>
<circle cx="348" cy="332" r="20" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
<text x="348" y="336.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" ${halo}>P4</text>
<text x="348" y="372" text-anchor="middle" font-size="11.5" fill="#059669">waits for nobody —</text>
<text x="348" y="389" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2563eb">merely hungry, on no ring</text>
<text x="588" y="56" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">when does the detector run?</text>
<rect x="420" y="76" width="336" height="94" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="436" y="98" font-size="12.5" font-weight="600" fill="#1e293b" ${halo}>1 · on every unsatisfied request</text>
<text x="436" y="118" font-size="11.5" fill="#334155" ${halo}>a refused ask adds an edge, a granted or</text>
<text x="436" y="135" font-size="11.5" fill="#334155" ${halo}>ended wait deletes one — the picture stays</text>
<text x="436" y="152" font-size="11.5" fill="#334155" ${halo}>current, and the cycle sweep runs at once</text>
<rect x="420" y="182" width="336" height="94" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="436" y="204" font-size="12.5" font-weight="600" fill="#1e293b" ${halo}>2 · on a timer</text>
<text x="436" y="224" font-size="11.5" fill="#334155" ${halo}>cheap and steady — but between ticks lies</text>
<text x="436" y="241" font-size="11.5" fill="#334155" ${halo}>the damage window: waits pile up behind</text>
<text x="436" y="258" font-size="11.5" fill="#334155" ${halo}>the ring, and late detection costs more</text>
<rect x="420" y="288" width="336" height="94" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="436" y="310" font-size="12.5" font-weight="600" fill="#1e293b" ${halo}>3 · when CPU utilization sags</text>
<text x="436" y="330" font-size="11.5" fill="#334155" ${halo}>frozen processes do no work — idling</text>
<text x="436" y="347" font-size="11.5" fill="#334155" ${halo}>processors are the disease's shadow on</text>
<text x="436" y="364" font-size="11.5" fill="#334155" ${halo}>the meters; the symptom summons the walk</text>
<rect x="420" y="394" width="336" height="34" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
<text x="588" y="415" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b" ${halo}>in this world, the cycle IS the verdict</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 5.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson53: Lesson = {
  id: 'os-the-bankers-algorithm-worked',
  number: '5.3',
  title: 'The Banker’s Algorithm, Worked',
  concepts: ['the methods census: ignore, prevent, avoid, detect and recover', 'the prevention arcs priced: share it, ask atomically, preempt it, order the total', 'the safe state: a sequence exists that lets every process finish', 'the unsafe state: no such sequence — and unsafe does not mean deadlocked', 'the safety walk on our own ledger: available (4,1,2), P3 the only first move', 'the resource-request protocol: three checks, the pretend-grant, the rollback', 'the unsafe witness: P0 requests (2,1,1), zero B remain, zero safe sequences'],
  objectives: ['name the four methods out loud and say which systems actually pick each', 'say what each prevention arc costs, against the condition it breaks', 'work out the need table from max and allocation', 'walk the safety algorithm on a fresh ledger and say the work vector at each step', 'run the three checks on a request and decide grant or wait', 'tell why the banker says no to a legal request'],
  prerequisites: ['os-the-four-conditions-derived', 'os-the-resource-allocation-graph'],
  sources: ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks53a, ...blocks53b, ...blocks53c],
}

