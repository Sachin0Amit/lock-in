import type { Block, Lesson } from '../../src/data/library/types'
export const blocks54a: Block[] = [
  { kind: 'para', text: 'Here is where our story stands. 5.3 priced the two careful families, and the prices were honest. Prevention breaks one of the four conditions by law, and pays in idle units, starved processes or global discipline — the staircase being the one door whose only bill is obedience. Avoidance hears every request and grants only what keeps the state inside the safe region. Its bill is declared maximum claims, a safety walk per request, and the refusal of affordable grants. 5.3 also named the posture most systems actually take: the ostrich algorithm — ignore deadlocks and pretend they never occur. Why would anyone do that? Because deadlock is rare, the cures are constant, and a reboot is cheap. This lesson is the ostrich\u2019s honest sequel. When neither price is paid in advance, the system\u2019s remaining move is simple: let the deadlock happen, notice it, and clean up afterwards.' },
  { kind: 'para', text: 'The confession has two acts, and each needs its name at first use. **Detection** is the diagnosis. Think of a teacher walking around the playground, looking for kids stuck in a waiting circle. The system takes a **snapshot** — the allocation and request tables frozen at one instant, like a photo of every hand: what each process holds, and what each process is asking for. Then it asks the diagnostician\u2019s question: is some set of processes frozen forever, and exactly which set? **Recovery** is the treatment: having convicted the frozen set, the system breaks it, by aborting processes or by preempting resources from chosen victims. The acts are separable — a system may detect and simply report to a human operator, who picks the victims by hand — but they are usually bought together. Notice the tense, because it is the whole architecture. Avoidance was a doorman, ruling on requests before granting them. Detection is an auditor, ruling on waits after they have formed.' },
  { kind: 'para', text: 'The price must be stated before anything else, because it is this lesson\u2019s defining honesty. Detection prevents nothing: not one deadlock is avoided by running the detection walk, for the freeze has already happened by the time the auditor begins. What detection buys is information with a deadline — the name of the frozen set, delivered in time to act, instead of a machine that simply stops making progress. Think of a doctor. The checkup does not stop you from getting sick. It tells you what is wrong while there is still time to help. And the form of that information depends on the world the resources live in. With one instance per resource type, the disease is a picture — the wait-for graph of 5.2 — and detection is cycle-hunting. With several instances per type, the picture runs out of honesty, and detection becomes arithmetic on tables: the twin of 5.3\u2019s safety walk, wearing current requests where the banker wore declared maxima. This lesson owns both worlds, in that order.' },
  { kind: 'para', text: 'Who buys this family? Mostly, systems whose state can be rebuilt and whose operators can be patient. The database world is the classic tenant, and 5.3 already said why. Transactions declare their lock intents, so the tables the detector reads are exactly the tables the lock manager keeps. And a transaction can be rolled back to its beginning without anyone mourning the intermediate work. Batch systems tolerate recovery better than interactive ones — a payroll job restarts cleanly, while an interactive session loses the user\u2019s sitting work. The kernel itself, when it ostriches, is betting the other way: the tables exist, but no victim is cheap enough to justify the audit. This lesson runs the audit anyway, on our own tables, because the arithmetic is a repeat mark every examination asks and every operator should understand.' },
  { kind: 'terms', items: [
    { term: 'detection', def: 'The diagnosis step: run an algorithm on a snapshot of the allocation and request tables, and decide whether — and exactly which — processes are deadlocked.' },
    { term: 'recovery', def: 'The treatment that follows the diagnosis: break the deadlock by aborting processes or by preempting resources from chosen victims.' },
    { term: 'snapshot', def: 'The tables frozen at one instant, like a photo: what each process holds (Allocation) and what it is asking for right now (Request).' },
    { term: 'deadlocked set', def: 'The processes the detection walk convicts — the ones whose Finish flag stays false when the walk stalls.' },
    { term: 'trigger', def: 'The policy that decides when the detector runs: on every unsatisfied request, on a timer, or when CPU utilization sags.' },
  ] },

  { kind: 'heading', text: 'The Single-Instance World: Find the Ring' },
  { kind: 'para', text: 'In the single-instance world the detector has already been built; 5.2 drew it, and this lesson merely changes its job. The **wait-for graph** — the picture that keeps only who waits for whom — is 5.2\u2019s projection. Delete the resource rectangles, and re-point every request at the unique holder of the instance it names. That is legal exactly because a single-instance resource has one holder, so the re-pointing loses nothing. What survives is the pure story of blocking: an edge Pi → Pj is drawn precisely when Pi waits for something only Pj can release. Detection in this world is the search for cycles in that picture. The search itself is 5.2\u2019s depth-first walk — mark, recurse, unmark — and its cost is a single sweep over circles and arrows. Nothing new is needed. What is new is the policy wrapped around the sweep.' },
  { kind: 'para', text: 'Run the walk on the pinned ring and the census is exactly the one 5.2 produced. P1 waits for P2. P2 waits for P3. P3 waits for P1 — a closed three-ring. And P4 waits for nobody. The sweep starts at P1, marks P1, P2, P3 in visit order, and closes the ring when P3\u2019s edge returns to the marked P1. The deadlocked set is {P1, P2, P3}. The outer sweep then reaches P4, finds no outgoing edge at all, and unmarks it clean. In 5.1\u2019s vocabulary the ring is a frozen set — every member waits forever for a release only another member could perform. P4 is merely hungry: it may want resources, but it waits on the world, not on itself, and whatever it needs can still arrive from outside. Rings convict. Non-rings merely pity.' },
  { kind: 'example', title: 'Illustration 1. Run the single-instance detector on the ring.', steps: [
    'Take the pinned wait-for graph: P1 → P2, P2 → P3, P3 → P1 — and P4 with no outgoing edge. The single-instance world, drawn as circles only.',
    'So, seed the depth-first sweep at P1. Mark P1. Its single edge leads to P2 — unmarked, so mark it and recurse.',
    'Now P2\u2019s edge leads to P3 — unmarked again. Mark it. The current path reads P1 · P2 · P3.',
    'Check P3\u2019s edge: it returns to P1, which is marked and on the current path. The walk has closed the ring P1 → P2 → P3 → P1.',
    'So, the verdict: every member of the ring is deadlocked — the set {P1, P2, P3}. Each one waits for a release only another member could perform.',
    'Now unwind: P3, P2, P1 are popped and unmarked, all finished. The outer sweep reaches P4, which has no edge to follow at all.',
    'Hence the census: deadlocked {P1, P2, P3}; P4 hungry — outside every ring, never convicted.',
  ], answer: 'the walk closes P1 → P2 → P3 → P1 and convicts {P1, P2, P3}; P4, with no outgoing edge, is merely hungry.' },
  { kind: 'figure', caption: 'Single-instance detection, run as a living check. The wait-for ring P1 → P2 → P3 → P1 is the deadlocked set {P1, P2, P3}; P4 waits for nobody and stands outside every ring — merely hungry. The right panel prices the three triggers: the eager sweep on every unsatisfied request, the periodic timer with its damage window, and the utilization trigger that lets the meters summon the walk.', svg: os54WaitForRingSvg() },
  { kind: 'para', text: 'The wait-for picture is cheap to keep because it is a living document. When a request is refused, one edge appears — from the asker to the holder. When the wait is granted or the asker gives up, the edge disappears. When a process finishes, its outgoing edges vanish, and the instances it held become free for re-pointing. The kernel that already refuses and grants requests maintains the graph as a by-product of decisions it was making anyway. The picture never needs a special update trip — it grows and shrinks with the requests themselves. That is the deepest reason the eager trigger — run the check on every unsatisfied request — is affordable in this world: the picture is always current, and the sweep over it costs time proportional to the circles and arrows it touches.' },
  { kind: 'list', marker: 'decimal', items: [
    'The eager trigger — run the cycle sweep every time a request cannot be granted. The verdict arrives with the wait that caused it: the deadlocked set is named the moment it closes, and no recruit joins unnoticed. The bill: you pay the sweep\u2019s cost on every single wait.',
    'The periodic trigger — run the sweep on a timer. Each tick pays the same bill, but the cost spread over time is far lower. The price is the **damage window** — the gap between ticks. In that gap, units held by frozen processes stay out of circulation, and processes that wait on frozen holders pile up behind the ring. Late detection means a longer queue of collateral victims and a bigger eventual bill.',
    'The utilization trigger — summon the sweep when CPU utilization sags. Frozen processes do no work, so idling processors are the disease\u2019s shadow on the meters. But idleness has other causes too. So the symptom only summons — the walk itself decides.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The window is the difference — detection is not prevention', text: 'However often the detector runs, it cannot un-happen a deadlock. It can only shorten the gap between the freeze and the news. The eager trigger narrows the window to nearly nothing and pays on every wait. The timer spends less and admits more victims. The utilization trigger spends almost nothing until the disease is systemic. What no trigger changes is the verdict\u2019s honesty: in the single-instance world, a cycle in the wait-for graph IS the deadlock — 5.2\u2019s first law — so the check, once run, never convicts an innocent process. In five-year-old words: if the picture shows a waiting circle, the kids inside it are truly stuck — and no kid outside the circle is stuck at all. The single-instance detector\u2019s only failure mode is being late.' },

  { kind: 'heading', text: 'The Multiple-Instance World: Tables Do What Pictures Cannot' },
  { kind: 'para', text: 'The picture\u2019s honesty ends where 5.2 said it did: at the second dot. With several instances of a resource type, a cycle in the resource-allocation graph is necessary but not sufficient. The same ring shape can be frozen solid or perfectly thawable. The deciding fact is the dot-count: how many instances of each type remain unheld. The wait-for projection is worse than inconclusive there. It deletes the rectangles, and with them the count, so it is not even legal input for a verdict. 5.2 met the case concretely: one resource, two instances, two processes each holding one and each asking for another. The projected picture shows a two-cycle, yet either process can be served by the spare unit the picture never drew — and the ring is thawable. In the multiple-instance world, the verdict needs the tables.' },
  { kind: 'para', text: 'Fortunately the tables are the ones the kernel keeps anyway — the same pair 5.1\u2019s system model tracked and 5.3\u2019s banker priced. **Allocation** says what each process holds, class by class. **Request** says what each process is asking for right now — the unsatisfied asks, not the promised ceilings. And the algorithm that reads them is this chapter\u2019s great repeat, which this lesson now names precisely: the detection walk is the safety walk\u2019s twin. The same two variables — Work, the running pool of reclaimed units, and Finish, the flag that marks a process the walk has freed. The same single move — a row whose want fits Work finishes, and its holdings join the pool. What changes is the clothing: which column is read at the gate, which tense the question is asked in, and what the answer is called. The clothing is the entire point, so it gets the next section.' },
  { kind: 'table', caption: 'The two detection worlds — one picture, one arithmetic. Swapping them is the classic examination mistake.', head: ['The world', 'The detector', 'The verdict rests on', 'The honest price'], rows: [
    ['one instance per resource type', 'a cycle hunt on the wait-for graph', 'shape — a closed ring is the deadlock', 'a single depth-first sweep over circles and arrows'],
    ['several instances per type', 'the detection walk on Allocation and Request', 'arithmetic — the Finish flags when the walk stalls', 'm×n² work in the worst case — the safety walk\u2019s own price'],
  ] },
  { kind: 'para', text: 'The census explains why the tools must never be swapped. Run the arithmetic where the picture would do, and you waste work — sweeping circles costs less than walking tables. Run the picture where dots have multiplied, and you convict the innocent: the thawable two-cycle above would read as frozen, and an operator acting on that reading would abort a process whose deadlock existed only in the projection. The honesty gap cuts both ways — the shortcut is too weak for its verdict to be trusted, and the walk is too expensive to be run for pleasure. The engineering rule falls out: one instance per type, keep the picture. Several instances per type, pay for the walk.' },
  { kind: 'para', text: 'One distinction deserves the last word of the section, because it is the one examinations love to test. The banker asked: could everyone still finish, if they behave and request no more than their declared claims? That is a question about futures, answered from the Need column — claim minus allocation. The detector asks: can anyone finish as they stand? That is a question about the present, answered from the Request column — the asks that exist right now. Same Work, same Finish, same admission move. Different column, different tense, different verdict. A safe state was a promise-keeping forecast. A deadlocked set is an arithmetic fact about a photograph. The next section runs the twin on our own tables — twice, once for each future.' },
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
<text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="600" fill="#334155">the twin walks — one arithmetic, two tenses</text>
<rect x="24" y="44" width="352" height="352" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.8"/>
<rect x="404" y="44" width="352" height="352" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
<text x="200" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706" ${halo}>5.3 · THE SAFETY WALK — avoidance</text>
<text x="580" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed" ${halo}>5.4 · THE DETECTION WALK — detection</text>
<text x="40" y="100" font-size="11.5" font-weight="600" fill="#059669">reads:</text>
<text x="40" y="118" font-size="12.5" font-weight="600" fill="#1e293b">NEED = MAX − ALLOCATION</text>
<text x="40" y="135" font-size="11.5" fill="#334155">the promise — what each process MAY still ask</text>
<text x="40" y="164" font-size="11.5" font-weight="600" fill="#059669">asks:</text>
<text x="40" y="182" font-size="12.5" font-weight="600" fill="#1e293b">could everyone still finish?</text>
<text x="40" y="199" font-size="11.5" fill="#334155">grants are rehearsed — the future is audited</text>
<text x="40" y="228" font-size="11.5" font-weight="600" fill="#059669">tests:</text>
<text x="40" y="246" font-size="12.5" font-weight="600" fill="#1e293b">a pretend-grant state</text>
<text x="40" y="263" font-size="11.5" fill="#334155">one hypothetical grant ahead of the real one</text>
<text x="40" y="292" font-size="11.5" font-weight="600" fill="#059669">verdict:</text>
<text x="40" y="310" font-size="12.5" font-weight="600" fill="#1e293b">safe / unsafe — grant or refuse</text>
<text x="40" y="327" font-size="11.5" fill="#334155">output: a safe sequence, or none</text>
<text x="200" y="380" text-anchor="middle" font-size="11.5" font-weight="600" fill="#d97706">runs BEFORE every grant — a doorman</text>
<text x="420" y="100" font-size="11.5" font-weight="600" fill="#059669">reads:</text>
<text x="420" y="118" font-size="12.5" font-weight="600" fill="#1e293b">REQUEST — asked for right now</text>
<text x="420" y="135" font-size="11.5" fill="#334155">the present — what each process IS asking</text>
<text x="420" y="164" font-size="11.5" font-weight="600" fill="#059669">asks:</text>
<text x="420" y="182" font-size="12.5" font-weight="600" fill="#1e293b">can anyone finish as they stand?</text>
<text x="420" y="199" font-size="11.5" fill="#334155">no rehearsal — the snapshot is audited as is</text>
<text x="420" y="228" font-size="11.5" font-weight="600" fill="#059669">tests:</text>
<text x="420" y="246" font-size="12.5" font-weight="600" fill="#1e293b">the real, current state</text>
<text x="420" y="263" font-size="11.5" fill="#334155">nothing is pretend — the waits already exist</text>
<text x="420" y="292" font-size="11.5" font-weight="600" fill="#059669">verdict:</text>
<text x="420" y="310" font-size="12.5" font-weight="600" fill="#1e293b">Finish flags — a set of names</text>
<text x="420" y="327" font-size="11.5" fill="#334155">output: the deadlocked set, or none</text>
<text x="580" y="380" text-anchor="middle" font-size="11.5" font-weight="600" fill="#7c3aed">runs AFTER the freeze may have formed — an auditor</text>
<rect x="24" y="408" width="732" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="390" y="426" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" ${halo}>the shared spine: Work starts at Available · a fitting row finishes · its Allocation joins Work</text>
<text x="390" y="444" text-anchor="middle" font-size="11.5" fill="#334155" ${halo}>Finish flags the freed — all true: no deadlock · some false: the false ones are the deadlocked set</text>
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
    if (i > 0) left += `<line x1="32" y1="${y - 13}" x2="362" y2="${y - 13}" stroke="#94a3b8" stroke-width="1"/>`
    left += `<text x="48" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">${healthy[i][0]}</text>`
    left += `<text x="116" y="${y}" text-anchor="middle" font-size="11.5" fill="#1e293b">${healthy[i][1]}</text>`
    left += `<text x="182" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2563eb">${healthy[i][2]}</text>`
    left += `<text x="284" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#7c3aed">${healthy[i][3]}</text>`
  }
  let right = ''
  for (let i = 0; i < 5; i++) {
    const y = 100 + i * 19
    if (i > 0) right += `<line x1="418" y1="${y - 13}" x2="748" y2="${y - 13}" stroke="#94a3b8" stroke-width="1"/>`
    right += `<text x="434" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">${frozen[i][0]}</text>`
    right += `<text x="506" y="${y}" text-anchor="middle" font-size="11.5" fill="#1e293b">${frozen[i][1]}</text>`
    right += `<text x="600" y="${y}" text-anchor="middle" font-size="11.5" fill="#1e293b">${frozen[i][2]}</text>`
    right += `<text x="724" y="${y}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${i === 0 ? '#2563eb' : '#dc2626'}">${frozen[i][3]}</text>`
  }
  return `<svg viewBox="0 0 780 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The two Finish grids on the same allocation table. Left, with the healthy requests: admissions P0, P2, P3, P4, P1 climb Work from (0,0,0) to the totals (4,4,3) and every Finish flag is true — no deadlock. Right, with P2's request raised to (0,1,1): only P0 finishes, Work rests at (1,0,0), and P1, P2, P3, P4 are refused on the B and C columns — the deadlocked set." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">the Finish grids — same tables, two futures</text>
<text x="197" y="52" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">HEALTHY — all five finish</text>
<text x="563" y="52" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">DEADLOCK — four stay false</text>
<rect x="24" y="60" width="346" height="140" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<rect x="410" y="60" width="346" height="140" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>
<text x="48" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">P</text>
<text x="116" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">request</text>
<text x="182" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">order</text>
<text x="284" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Work after</text>
<line x1="32" y1="87" x2="362" y2="87" stroke="#94a3b8" stroke-width="1"/>
${left}
<text x="434" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">P</text>
<text x="506" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">request</text>
<text x="600" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">refused by (1,0,0)</text>
<text x="726" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Finish</text>
<line x1="418" y1="87" x2="748" y2="87" stroke="#94a3b8" stroke-width="1"/>
${right}
<text x="197" y="216" text-anchor="middle" font-size="11" fill="#1e293b">Work: (0,0,0) → (1,0,0) → (3,0,1) → (4,1,1) → (4,2,2) → (4,4,3)</text>
<text x="197" y="234" text-anchor="middle" font-size="12" font-weight="600" fill="#2563eb">every Finish true — no deadlock</text>
<text x="563" y="216" text-anchor="middle" font-size="11" fill="#1e293b">Finish false: {P1, P2, P3, P4} — the deadlocked set</text>
<text x="563" y="234" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626">the walk stalls at Work (1,0,0)</text>
<rect x="24" y="252" width="732" height="58" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="390" y="274" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" ${halo}>the only change: P2's request (0,0,0) → (0,1,1) — one B and one C</text>
<text x="390" y="294" text-anchor="middle" font-size="11.5" fill="#334155" ${halo}>the healthy walk had a second spark — P2's zero row; the frozen walk loses it, and Work never grows past (1,0,0)</text>
</svg>`
}

export const blocks54b: Block[] = [
  { kind: 'heading', text: 'The Detection Walk: The Safety Walk\u2019s Twin' },
  { kind: 'para', text: 'Name the twin\u2019s shape once, precisely, before running it. The safety walk of 5.3 read the Need column — the promise arithmetic, claim minus allocation. It asked whether some grant order finished everyone, and answered with a safe sequence or none. The detection walk reads the Request column — the present ledger, what each process is asking for now. It asks whether anyone can finish as things stand, and answers with a set of names: the processes the walk could not free. The banker audited a pretend-grant state, one hypothetical grant ahead of the real one. The detector audits the real snapshot, after the waits have already formed. Same Work, same Finish, same admission move. Different column, different tense, different verdict — that is the whole of it.' },
  { kind: 'para', text: 'Our own snapshot is a five-process, three-class system, pinned by the engine. The allocation rows: P0 (1,0,0), P1 (0,2,1), P2 (2,0,1), P3 (1,1,0), P4 (0,1,1). The request rows, in the healthy case: P0 (0,0,0), P1 (1,0,2), P2 (0,0,0), P3 (0,0,1), P4 (1,1,0). Now sum the allocation columns and the totals appear: 1+0+2+1+0 = 4 of A, 0+2+0+1+1 = 4 of B, 0+1+1+0+1 = 3 of C. The system owns $(4,4,3)$ in total, and every unit is allocated, so the available vector is $(0,0,0)$. That is the walk\u2019s starting problem, and it deserves a stare. Work begins empty — like the teacher\u2019s spare-toy box at the start of the day. And an empty box can admit only a process that asks for nothing.' },
  { kind: 'table', caption: 'The pinned snapshot: five processes, three classes A, B, C — totals (4,4,3), every unit allocated, so Work starts at Available (0,0,0). Requests shown in the healthy case.', head: ['Process', 'Allocation (A, B, C)', 'Request (A, B, C)', 'One-line reading'], rows: [
    ['P0', '(1,0,0)', '(0,0,0)', 'asks nothing — the walk\u2019s spark'],
    ['P1', '(0,2,1)', '(1,0,2)', 'wants an A and two C'],
    ['P2', '(2,0,1)', '(0,0,0)', 'asks nothing yet — a second spark'],
    ['P3', '(1,1,0)', '(0,0,1)', 'wants a single C'],
    ['P4', '(0,1,1)', '(1,1,0)', 'wants an A and a B'],
  ] },
  { kind: 'para', text: 'The walk itself is five sentences. Seed Work at Available. Set Finish false for every process that holds anything. Sweep: find a false process whose whole request row fits Work, coordinate by coordinate; mark it true and add its allocation to Work. Repeat the sweep until either every flag is true — an acquittal: no deadlock in this snapshot — or no false row fits Work: the stall, and the verdict. The false flags at the stall are the deadlocked set. That is the whole machine: a tiny game of fit-and-return. One clause never fires on our tables but belongs in any honest statement of the algorithm: a process holding nothing is marked true from the start. It cannot be inside a ring of holders, since it holds nothing anyone could need.' },
  { kind: 'algorithm', title: 'The detection walk (the safety walk\u2019s twin, in Request clothing)', lines: [
    { code: 'Work = Available', note: 'the pool starts with the free units — on our snapshot, (0,0,0)' },
    { code: 'for each Pi: Finish[i] = false if Allocation[i] ≠ 0, else true', note: 'a zero holder cannot be inside a ring of holders — it may wait, but only on the world' },
    { code: 'repeat', note: 'the sweep — at most one admission per pass' },
    { code: '  find i with Finish[i] = false and Request[i] ≤ Work', note: 'the admission gate: the CURRENT request must fit, coordinate by coordinate' },
    { code: '  if no such i: halt — every Finish[i] = false names a deadlocked process', note: 'the stall is the verdict' },
    { code: '  Work = Work + Allocation[i] ; Finish[i] = true', note: 'the finisher returns everything it holds — Work grows, the twin arithmetic of 5.3' },
    { code: 'until every Finish[i] = true — no deadlock in this snapshot', note: 'all true is an acquittal, not a forecast' },
  ], note: 'Cost: the same order the safety walk pays — m×n² in the worst case, for n processes and m resource classes. The only structural change from the banker is the column read at the gate: Request, not Need.' },
  { kind: 'figure', caption: 'The twin walks share one spine — Work starts at Available, a fitting row finishes, its Allocation joins Work, and the Finish flags record the freed. The banker reads the Need column (the promise) and audits a pretend-grant state before every grant; the detector reads the Request column (the present) and audits the real snapshot after the freeze may have formed. One arithmetic, two tenses — that is the twin shape this lesson keeps naming.', svg: os54DetectionPairSvg() },
  { kind: 'terms', items: [
    { term: 'detection walk', def: 'The safety walk\u2019s twin: seed Work at Available, finish any process whose Request fits Work coordinate by coordinate, add its Allocation to Work, and convict the processes left false when the sweep stalls.' },
    { term: 'Finish flag', def: 'One boolean per process: true once the walk has freed it. The flags still false at the stall name the deadlocked set.' },
    { term: 'Work vector', def: 'The walk\u2019s running pool: Available at the start, plus every finisher\u2019s allocation as the walk frees it.' },
    { term: 'stall', def: 'The walk\u2019s verdict state: no false row fits Work, so no further admission is possible, and the false flags are the deadlocked set.' },
    { term: 'damage window', def: 'The gap between detector runs: a formed deadlock keeps units out of circulation, and victims pile up behind the ring.' },
  ] },
  { kind: 'para', text: 'Watch the empty pool bootstrap itself. At Work $(0,0,0)$, the sweep scans in index order: P0\u2019s request is $(0,0,0)$ — nothing — and nothing is exactly what an empty pool can grant. P0 finishes, its $(1,0,0)$ joins Work, and the pool exists. P2\u2019s request is also $(0,0,0)$ — the honest tie. The pins order the walk P0 first, and either order completes the drain. Then the cascade: P2\u2019s $(2,0,1)$ takes Work to $(3,0,1)$. P3\u2019s single C fits, and its return takes Work to $(4,1,1)$. P4\u2019s $(1,1,0)$ fits, and Work reaches $(4,2,2)$. Finally P1\u2019s $(1,0,2)$ — refused at every earlier Work — fits, and its return brings Work to $(4,4,3)$, the system totals. Every flag true: no deadlock.' },
  { kind: 'example', title: 'Illustration 2. The healthy walk, run to the totals.', steps: [
    'Take the snapshot as pinned: allocations P0 $(1,0,0)$, P1 $(0,2,1)$, P2 $(2,0,1)$, P3 $(1,1,0)$, P4 $(0,1,1)$; requests P0 $(0,0,0)$, P1 $(1,0,2)$, P2 $(0,0,0)$, P3 $(0,0,1)$, P4 $(1,1,0)$; Work $=(0,0,0)$.',
    'So, sweep for the first admission: P0\u2019s request is $(0,0,0)$, and asking for nothing is exactly what an empty pool can serve. P0 finishes — Finish P0 true — and Work $=(0,0,0)+(1,0,0)=(1,0,0)$.',
    'Check the honest tie: P2 also requests $(0,0,0)$, so P2 was eligible to open too. The pins order the walk P0 first, and either order drains the system.',
    'Now the second pass: P1\u2019s $(1,0,2)$ is refused — the C column asks 2 where 0 remain. P2\u2019s $(0,0,0)$ fits. So, P2 finishes and Work $=(1,0,0)+(2,0,1)=(3,0,1)$.',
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
  { kind: 'figure', caption: 'The Finish grids on the same allocation table. Left — the healthy request column: admissions P0, P2, P3, P4, P1 climb Work from (0,0,0) to the totals (4,4,3), and every flag is true. Right — P2\u2019s request raised to (0,1,1): only P0 finishes, Work rests at (1,0,0), and {P1, P2, P3, P4} stay false — the deadlocked set. Same tables, one edited row, two different endings.', svg: os54FinishGridSvg() },
  { kind: 'para', text: 'Read the verdict the way the walk means it. All five flags true says: from this snapshot, there exists an order in which every process finishes and returns everything. That is the same drainability the safety walk tested, with the promise column replaced by the present one. The final Work $(4,4,3)$ equaling the totals is not decoration. It is the arithmetic\u2019s way of saying the pool recovered every unit — a finisher returns all it holds. And notice what the walk did not do: it executed no one, granted nothing, changed no table. It is a thought experiment over a photograph, proving the photograph could still drain. That is why the verdict is called detection, not resolution. Naming the healthy is cheap; the sick case pays next.' },
  { kind: 'callout', tone: 'insight', title: 'What the walk assumes — and why that is allowed', text: 'The walk assumes a finisher releases amicably — that when a process completes, every unit it holds returns to the pool. For a finishing process that is barely an assumption: completion is the voluntary surrender of holdings by definition. The subtler honesty is on the other side: the walk never assumes a stuck process will release anything. Deadlock, in the walk\u2019s arithmetic, is precisely the state in which no order of amicable completions exists — the refusals are permanent until someone intervenes. In five-year-old words: the walk only counts kids who hand their toys back when the game ends; a kid who will not let go is never counted as finished. When the flags all come true, the assumption did no work; when the walk stalls, the assumption has been exhausted — and that exhaustion is the conviction.' },

  { kind: 'heading', text: 'One Request Changes the Verdict' },
  { kind: 'para', text: 'Now break the snapshot with one edit. Raise P2\u2019s request from $(0,0,0)$ to $(0,1,1)$ — one B and one C, asked now — and leave every allocation row and every other request exactly as pinned. The walk starts identically: Work $(0,0,0)$ admits P0, whose zero row still fits the empty pool, and P0\u2019s return brings Work to $(1,0,0)$. And there the walk stops. P1 wants $(1,0,2)$: the A fits with zero slack, but the C column asks 2 where Work holds 0. P2 wants $(0,1,1)$: the A fits, the B asks 1 where 0 remain. P3 wants $(0,0,1)$: one C where 0 remain. P4 wants $(1,1,0)$: one B where 0 remain. No false row fits Work $(1,0,0)$. The sweep makes no progress. The walk stalls — and the verdict is the stall.' },
  { kind: 'example', title: 'Illustration 3. The frozen walk — one request, four victims.', steps: [
    'Take the edited snapshot: only P2\u2019s request changes, from $(0,0,0)$ to $(0,1,1)$ — one B and one C, asked now. Allocations untouched; Work starts $(0,0,0)$.',
    'So, the first pass still admits P0 — its $(0,0,0)$ fits the empty pool — and Work $=(1,0,0)$: the walk\u2019s only spark.',
    'Check P1: $(1,0,2)$ against $(1,0,0)$ — A fits with zero slack, but C asks 2 where 0 remain. Refused by C.',
    'Check P2: $(0,1,1)$ against $(1,0,0)$ — B asks 1 where 0 remain, and C likewise. Refused by B.',
    'Check P3: $(0,0,1)$ — C asks 1 where 0 remain. Refused by C. Check P4: $(1,1,0)$ — B asks 1 where 0 remain. Refused by B.',
    'So, the second pass admits nobody, and neither will any later pass: Work can never grow past $(1,0,0)$, and the walk stalls. No new fuel ever arrives.',
    'Hence the deadlocked set — every Finish that stayed false: $\\{P1, P2, P3, P4\\}$ — with every refusal living on the B or the C column; nobody is refused on A.',
  ], answer: 'the walk stalls after P0 with Work (1,0,0); deadlocked set {P1, P2, P3, P4} — P1 and P3 refused by C, P2 by B and C, P4 by B.' },
  { kind: 'table', caption: 'The frozen walk\u2019s refusal census: after P0 finishes, Work rests at (1,0,0) and every remaining row is refused — on the B or the C column, never on A.', head: ['Process', 'Request', 'Refused by Work (1,0,0)', 'Finish'], rows: [
    ['P1', '(1,0,2)', 'C — 2 wanted, 0 remain', 'false'],
    ['P2', '(0,1,1)', 'B — 1 wanted, 0 remain (C likewise)', 'false'],
    ['P3', '(0,0,1)', 'C — 1 wanted, 0 remain', 'false'],
    ['P4', '(1,1,0)', 'B — 1 wanted, 0 remain', 'false'],
  ] },
  { kind: 'para', text: 'The deadlocked set is {P1, P2, P3, P4} — every process whose Finish stayed false. Compare the two futures honestly. The allocation table never changed between them. The healthy walk drained $(4,4,3)$ through five admissions. The frozen walk managed one admission and stalled. The entire difference is one process\u2019s request row — one B and one C asked a moment before the walk could serve them. And notice the shape of the refusals: P1 and P3 are refused by the C column, P2 by the B and the C, P4 by the B — nobody is refused on A. That one observation will price the recovery in the next section, because it says exactly which units a victim must return to matter.' },
  { kind: 'callout', tone: 'warn', title: 'Two witnesses, two verdicts — do not cross them', text: 'This lesson has now run two deadlocked witnesses, and their P4s are NOT the same process. In the single-instance ring, P4 waits for nobody and is merely hungry — outside every cycle. In the multi-instance snapshot, P4\u2019s request $(1,1,0)$ is refused and its Finish stays false: P4 is deadlocked, inside the frozen set. Hunger is not a property of a name; it is a property of a walk\u2019s outcome on a given system. When an examination hands you a P4, read the world it lives in — one instance per type, or several — before deciding whether it is hungry or frozen.' },
  { kind: 'para', text: 'The walk\u2019s honesty and its blindness deserve one careful paragraph. Honesty: the walk never convicts the innocent. If it reports a deadlocked set, then in that snapshot no order of completions can free those processes. The units they need are held by processes that cannot finish, and the conviction is arithmetic, not suspicion. Blindness: the walk is a photograph, not a forecast. A process that finishes in today\u2019s snapshot — P0 did — may request its way into tomorrow\u2019s ring. A runnable process is one grant away from becoming a waiter. Detection is therefore not a certificate of health for the future, only for the instant the tables were frozen. That is exactly why the trigger policy matters: how stale may a photograph be before acting on it becomes gambling?' },
  { kind: 'para', text: 'The cost is the safety walk\u2019s own price tag, transplanted. Each sweep pass scans up to n rows against an m-entry Work, and the walk needs at most n passes that free someone — order $m \\times n^{2}$ arithmetic in the worst case, the same bill 5.3 attached to every grant the banker audited. The three triggers return, now with numbers attached. The eager trigger pays $m \\times n^{2}$ on every unsatisfied request — exact attribution at a standing cost. The timer pays it per tick and accepts the damage window. The utilization trigger waits for the meters and pays only on suspicion — accepting that idleness has innocent causes too. No trigger choice changes the arithmetic. It only changes how often the bill arrives and how late the news can be.' },
  { kind: 'formula', name: 'The price of every audit', latex: 'O(m \\times n^{2})', note: 'the detection walk, worst case, for n processes and m resource classes — the safety walk\u2019s bill, now paid per audit instead of per grant.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — the Finish/Work arithmetic is a repeat mark', text: 'On the GATE CSE and UGC NET operating-systems lines, the detection algorithm arrives as a table and leaves as a set. Given Allocation, Request and Available, run the walk and name every process whose Finish stays false. Drill our numbers cold. The healthy admissions P0, P2, P3, P4, P1 climb Work (0,0,0) → (1,0,0) → (3,0,1) → (4,1,1) → (4,2,2) → (4,4,3), all flags true. Then the single edit — P2\u2019s request to (0,1,1) — and the stall after P0 with {P1, P2, P3, P4} false. The companion repeat mark is the recovery census — abort all, abort one at a time with a rerun per abort, preempt and roll back, count rollbacks against starvation — which the next section works on these very tables.' },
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
    rows += `<text x="48" y="${y}" font-size="12" font-weight="600" fill="#1e293b" ${halo}>${factors[i][0]}</text>`
    rows += `<text x="60" y="${y + 14.5}" font-size="11" fill="#334155" ${halo}>${factors[i][1]}</text>`
  }
  return `<svg viewBox="0 0 780 416" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The victim's ledger. Left: the selection cost factors — priority, age and time invested, work remaining, resources held and still needed, rollbacks already suffered as the starvation guard, and interactive versus batch. Right: the pinned deadlock priced twice — aborting P0 returns only an A unit and the rerun convicts the same four processes; aborting P1 returns two B and the C, and every survivor finishes." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">the victim's ledger — pick from the convicted set</text>
<rect x="24" y="46" width="372" height="286" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="210" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>what the selection cost weighs</text>
${rows}
<text x="210" y="316" text-anchor="middle" font-size="11" font-style="italic" fill="#d97706" ${halo}>no universal formula — a weighting the designer fixes</text>
<rect x="420" y="46" width="336" height="286" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
<text x="588" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>the pinned deadlock, priced twice</text>
<rect x="436" y="84" width="304" height="108" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>
<text x="444" y="104" font-size="12" font-weight="700" fill="#dc2626" ${halo}>abort P0 — the outsider</text>
<rect x="652" y="90" width="80" height="18" rx="4" fill="#dc2626"/>
<text x="692" y="103" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">STILL FROZEN</text>
<text x="444" y="122" font-size="11.5" fill="#1e293b" ${halo}>P0 is not in the deadlocked set —</text>
<text x="444" y="138" font-size="11.5" fill="#1e293b" ${halo}>the walk already finished it. Its (1,0,0)</text>
<text x="444" y="154" font-size="11.5" fill="#1e293b" ${halo}>returns one A — and no stuck process</text>
<text x="444" y="170" font-size="11.5" fill="#1e293b" ${halo}>is refused on A: the rerun convicts</text>
<text x="444" y="186" font-size="11.5" fill="#1e293b" ${halo}>{P1, P2, P3, P4} all over again.</text>
<rect x="436" y="204" width="304" height="108" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
<text x="444" y="224" font-size="12" font-weight="700" fill="#2563eb" ${halo}>abort P1 — a convicted holder</text>
<rect x="664" y="210" width="64" height="18" rx="4" fill="#2563eb"/>
<text x="696" y="223" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">THAWS</text>
<text x="444" y="242" font-size="11.5" fill="#1e293b" ${halo}>Its (0,2,1) returns two B and the one C —</text>
<text x="444" y="258" font-size="11.5" fill="#1e293b" ${halo}>the units the frozen set starves for.</text>
<text x="444" y="274" font-size="11.5" fill="#1e293b" ${halo}>Rerun: P0 → (1,2,1) → P2 → (3,2,2) →</text>
<text x="444" y="290" font-size="11.5" fill="#1e293b" ${halo}>P3 → (4,3,2) → P4 → (4,4,3): all finish.</text>
<rect x="24" y="348" width="732" height="52" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="390" y="370" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" ${halo}>after every abort, the detector runs again — one victim may free the wrong units</text>
<text x="390" y="390" text-anchor="middle" font-size="11.5" fill="#334155" ${halo}>and the ledger never spends the healthy: killing a finisher buys nothing at all</text>
</svg>`
}

function os54CostLadderSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const bars = [
    { y: 124, fill: '#e2e8f0', stroke: '#dc2626', title: '4 · abort every deadlocked process at once', sub: 'bill: all their work in one stroke — maximal loss, one pass, no reruns' },
    { y: 200, fill: '#e2e8f0', stroke: '#7c3aed', title: '3 · abort one victim at a time until the walk comes clean', sub: 'bill: each victim\u2019s whole run, plus a detector rerun after every abort' },
    { y: 276, fill: '#e2e8f0', stroke: '#059669', title: '2 · preempt a resource and roll its holder back to a checkpoint', sub: 'bill: the work since the checkpoint, plus save and restore overhead — preemptible state only' },
    { y: 352, fill: '#e2e8f0', stroke: '#2563eb', title: '1 · ignore it — the ostrich already owns the bottom rung', sub: 'bill: nothing now · risk: the freeze stands until a human notices' },
  ]
  let body = ''
  for (const b of bars) {
    body += `<rect x="96" y="${b.y}" width="632" height="64" rx="8" fill="${b.fill}" stroke="${b.stroke}" stroke-width="1.8"/>`
    body += `<text x="112" y="${b.y + 24}" font-size="12.5" font-weight="600" fill="#1e293b" ${halo}>${b.title}</text>`
    body += `<text x="112" y="${b.y + 42}" font-size="11.5" fill="#334155" ${halo}>${b.sub}</text>`
  }
  return `<svg viewBox="0 0 780 462" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The recovery ladder, priced from the bottom up: rung one, ignore it — the ostrich, bill nothing, risk the freeze stands; rung two, preempt a resource and roll the holder back to a checkpoint — bill the work since the checkpoint plus save and restore overhead, preemptible state only; rung three, abort one victim at a time — bill each victim's whole run plus a detector rerun per abort; rung four, abort every deadlocked process — bill all their work in one stroke." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">the recovery ladder — every rung is a bill</text>
<line x1="72" y1="430" x2="72" y2="68" stroke="#d97706" stroke-width="1.8"/>
<polygon points="72,60 67,72 77,72" fill="#d97706"/>
<text x="84" y="58" font-size="11.5" font-weight="600" fill="#d97706">the bill grows</text>
<text x="412" y="106" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626" ${halo}>no rung is cheap — the ladder only prices the damage</text>
${body}
<text x="390" y="444" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>the same victim must not be chosen forever — the ledger counts rollbacks so no process starves</text>
</svg>`
}

function os54RingSolutionSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  return `<svg viewBox="0 0 780 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single-instance detection on the wait-for ring: P1 waits for P2, P2 for P3 and P3 for P1, so the deadlocked set is P1, P2 and P3; P4 waits for nobody and stands outside every ring, merely hungry. Three trigger policies price when the check runs: on every unsatisfied request, on a timer, or when CPU utilization sags." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os54wf-arrow2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/></marker>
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
<line x1="146" y1="125" x2="229" y2="110" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow2)"/>
<line x1="242.5" y1="128" x2="197.5" y2="212" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow2)"/>
<line x1="171.5" y1="213" x2="134" y2="152" stroke="#dc2626" stroke-width="2" marker-end="url(#os54wf-arrow2)"/>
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
    if (i > 0) left += `<line x1="32" y1="${y - 13}" x2="362" y2="${y - 13}" stroke="#94a3b8" stroke-width="1"/>`
    left += `<text x="48" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">${healthy[i][0]}</text>`
    left += `<text x="116" y="${y}" text-anchor="middle" font-size="11.5" fill="#1e293b">${healthy[i][1]}</text>`
    left += `<text x="182" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2563eb">${healthy[i][2]}</text>`
    left += `<text x="284" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#7c3aed">${healthy[i][3]}</text>`
  }
  let right = ''
  for (let i = 0; i < 5; i++) {
    const y = 100 + i * 19
    if (i > 0) right += `<line x1="418" y1="${y - 13}" x2="748" y2="${y - 13}" stroke="#94a3b8" stroke-width="1"/>`
    right += `<text x="434" y="${y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">${frozen[i][0]}</text>`
    right += `<text x="506" y="${y}" text-anchor="middle" font-size="11.5" fill="#1e293b">${frozen[i][1]}</text>`
    right += `<text x="600" y="${y}" text-anchor="middle" font-size="11.5" fill="#1e293b">${frozen[i][2]}</text>`
    right += `<text x="724" y="${y}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${i === 0 ? '#2563eb' : '#dc2626'}">${frozen[i][3]}</text>`
  }
  return `<svg viewBox="0 0 780 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The two Finish grids on the same allocation table. Left, with the healthy requests: admissions P0, P2, P3, P4, P1 climb Work from (0,0,0) to the totals (4,4,3) and every Finish flag is true — no deadlock. Right, with P2's request raised to (0,1,1): only P0 finishes, Work rests at (1,0,0), and P1, P2, P3, P4 are refused on the B and C columns — the deadlocked set." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">the Finish grids — same tables, two futures</text>
<text x="197" y="52" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">HEALTHY — all five finish</text>
<text x="563" y="52" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">DEADLOCK — four stay false</text>
<rect x="24" y="60" width="346" height="140" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<rect x="410" y="60" width="346" height="140" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>
<text x="48" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">P</text>
<text x="116" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">request</text>
<text x="182" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">order</text>
<text x="284" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Work after</text>
<line x1="32" y1="87" x2="362" y2="87" stroke="#94a3b8" stroke-width="1"/>
${left}
<text x="434" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">P</text>
<text x="506" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">request</text>
<text x="600" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">refused by (1,0,0)</text>
<text x="726" y="78" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Finish</text>
<line x1="418" y1="87" x2="748" y2="87" stroke="#94a3b8" stroke-width="1"/>
${right}
<text x="197" y="216" text-anchor="middle" font-size="11" fill="#1e293b">Work: (0,0,0) → (1,0,0) → (3,0,1) → (4,1,1) → (4,2,2) → (4,4,3)</text>
<text x="197" y="234" text-anchor="middle" font-size="12" font-weight="600" fill="#2563eb">every Finish true — no deadlock</text>
<text x="563" y="216" text-anchor="middle" font-size="11" fill="#1e293b">Finish false: {P1, P2, P3, P4} — the deadlocked set</text>
<text x="563" y="234" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626">the walk stalls at Work (1,0,0)</text>
<rect x="24" y="252" width="732" height="58" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="390" y="274" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" ${halo}>the only change: P2's request (0,0,0) → (0,1,1) — one B and one C</text>
<text x="390" y="294" text-anchor="middle" font-size="11.5" fill="#334155" ${halo}>the healthy walk had a second spark — P2's zero row; the frozen walk loses it, and Work never grows past (1,0,0)</text>
</svg>`
}

export const blocks54c: Block[] = [
  { kind: 'heading', text: 'Recovery: The Bill Comes Due' },
  { kind: 'para', text: 'Detection named the frozen set. Recovery decides what to spend to break it. The census counts three instruments, and the first costs nothing. Do nothing — report the deadlock to the operator and let a human choose. This is the ostrich\u2019s escape hatch with a warning light attached, and it is a real option. The deadlock is stable; nothing worsens while the operator thinks; and a person may know which victim matters least. The second instrument is termination: abort processes — all the deadlocked at once, or one at a time — and return their resources to the pool. The third is preemption: take resources away from their holders, roll the holders back, and let the survivors run on. Every instrument spends something. The census is a pricing exercise, not a menu of cures.' },
  { kind: 'para', text: 'Termination\u2019s two flavors price differently. Abort all deadlocked processes at once: the ring is certainly broken — every member is gone — and the cost is every member\u2019s entire work, plus whatever their users were waiting for. The bill is huge but simple: one pass, no reruns. Abort one at a time, re-running the detection walk after each abort: the bill per victim is smaller and the survivors keep their work. But the walk must be paid again and again — $m \\times n^{2}$ per rerun — because an abort helps only if it returns units the stuck set actually needs, and the only honest way to know is to walk again. A system that aborts one process, reruns, finds the same ring standing, aborts another, and so on, is doing the census correctly — patiently, expensively, correctly.' },
  { kind: 'para', text: 'Which victim, then? The question is answered by a cost function, and the honest first fact about it is that no universal formula exists — the designer fixes the weights. The census of factors is standard. Priority: the expendable dies before the essential. Age and time invested: a process with an hour of honest work behind it costs more to kill than one with a minute. Work remaining: a process about to finish anyway is the dearest victim in the system. Resources held: what its death returns — and, as our tables will show, WHICH units it returns decides whether the death buys anything at all. Resources still needed: a victim that would immediately request its way back into the ring is a poor purchase. Rollbacks already suffered: the starvation guard. And interactive versus batch: who feels the loss, and how loudly.' },
  { kind: 'figure', caption: 'The victim\u2019s ledger. Left — the cost factors the selection weighs, with the rollback count standing guard against starving one unlucky process. Right — the pinned deadlock priced twice: aborting P0 returns only an A unit and the rerun convicts the same four; aborting P1 returns the B and C the ring starves for, and every survivor finishes.', svg: os54VictimLedgerSvg() },
  { kind: 'table', caption: 'The selection cost, factor by factor — the weights a designer fixes; the rollback count is the starvation guard 5.1 promised this lesson.', head: ['The factor', 'What it weighs'], rows: [
    ['priority', 'the expendable dies before the essential — a daemon before a user-facing shell'],
    ['age · time invested', 'how much honest work the abort throws away'],
    ['work remaining', 'how close the victim was to finishing anyway'],
    ['resources held', 'what its death returns to the pool — and whether anyone needs those columns'],
    ['resources still needed', 'how far its appetite runs after the rollback'],
    ['rollbacks already suffered', 'the starvation guard — a repeatedly chosen victim grows dearer'],
    ['interactive or batch', 'who feels the loss, and how loudly'],
  ] },
  { kind: 'para', text: 'Before working the ledger, state its one iron rule: pick from the convicted set. The walk already proved that every process it finished — P0 in our snapshot — could complete and return everything. Killing a finisher destroys work that was about to release itself. Our own tables now prove the rule twice, once by failure and once by success, and the arithmetic is short enough to run in full. The convicted set is the only place to pick; the healthy are not for sale.' },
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
  { kind: 'para', text: 'Read what the two aborts taught. P0\u2019s death returned $(1,0,0)$ — one A — and the rerun refused everyone on the B and C columns exactly as before. The A unit is the one currency nobody in the frozen set needs, and the deadlock stood. P1\u2019s death returned $(0,2,1)$ — two B and the C — and the rerun walked every survivor to the totals. In this snapshot, any member of the convicted set would have served: P2\u2019s $(2,0,1)$ carries a C, P3\u2019s $(1,1,0)$ carries a B, P4\u2019s $(0,1,1)$ carries both — each returns at least one unit the refusals live on. That is a fact about these tables, not a law of nature. The general law is the rerun itself, and the ledger\u2019s job is to choose among sufficient victims cheaply.' },
  { kind: 'callout', tone: 'insight', title: 'The rerun is not overhead — it is the algorithm', text: 'An amateur recovery kills the biggest holder, or the oldest process, or the lowest priority, and assumes the ring is broken. The census knows better: an abort helps only if it returns units the stuck set needs, and needs now — the refusal census said B and C, so only B and C units can break this ring. The detector is the only honest judge of whether a given death helped. In five-year-old words: after you take a toy back, you must play the waiting game again to see whether the stuck circle is truly gone. That is why abort-one-at-a-time-and-rerun-the-walk is one algorithm, not a policy with a tax attached.' },
  { kind: 'para', text: 'Preemption is the subtler instrument: take a resource away, and let its holder continue from an earlier state. Three problems own the method. Selection — choose the cheapest victim, by the same ledger as before, but now the victim loses a resource rather than its life. Rollback — the preempted process must be restored to some safe state from which it can try again. In the limit that is a total restart, discarding all its work. The engineering compromise is the checkpoint — a saved state from which resumption costs only the work since the save, like a bookmark in a picture book. Starvation — the same process must not be chosen forever. A victim that always loses and always restarts is 5.1\u2019s starvation wearing recovery\u2019s uniform. The census\u2019s answer is to count rollbacks in the cost, so a repeatedly chosen victim grows dearer until someone else is cheaper.' },
  { kind: 'para', text: 'What may be preempted is fixed by a license, and 5.3 already wrote its terms: state that can be saved and restored. Memory pages, CPU registers, transaction state — data with a copy. Not locks, not semaphores, not the printer mid-sheet: a half-owned mutex is meaningless, and a half-printed page is litter. The prevention quadrant\u2019s repossession door and this lesson\u2019s preemption share one constraint and differ in office. Prevention bans the hold-and-wait posture forever, using repossession as a standing law. Recovery exercises the seizure once, on a frozen system, as medicine. Same license, different dosage — and the reason the prevent-and-avoid families refused to rely on it stands: in the worlds where deadlocks mostly live, the locks in the ring are exactly the resources the license does not cover.' },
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
  { kind: 'para', text: 'Where does this family actually live? 5.3 named the tenants, and the tables explain why: databases. A lock manager grants and refuses locks all day, so it maintains exactly the tables the detector reads — grants are allocations, and outstanding lock requests are the request column. Each lock is single-instance, so the wait-for picture is honest there too. Detection runs on a trigger. The walk convicts a set of transactions. The victim is the cheapest one by the ledger — a young transaction, having invested the least, is a natural cheap choice. Its abort is a rollback to the transaction\u2019s beginning, which is the total-restart flavor of recovery done cheaply, because the database was keeping the undo log for other reasons anyway. Rollback native, tables native, intents declared: the confession fits the tenant.' },
  { kind: 'para', text: 'Look ahead to chapter 6, \u201cMemory Management\u201d, because this lesson has been preparing its machinery all along. Memory is the preemptible resource par excellence: a page can be copied out to disk and restored later without losing the computation. The page IS the rollback machinery, and virtual memory industrializes repossession as a routine act rather than an emergency measure. The resource classes this chapter priced — memory frames, file handles, device channels, 5.2\u2019s whole census — return there as the customers at tables like these: allocation, request, and the same liveness questions. When chapter 6 evicts a page to serve a fault, you are watching a licensed, checkpointed, starvation-guarded preemption run at hardware speed. The deadlock chapter taught the census. The memory chapter runs it every millisecond.' },
  { kind: 'para', text: 'Chapter 5 closes where it opened: a disease with an anatomy, a portrait, a price list, and a confession. 5.1 took the witness apart and derived the four conditions. 5.2 drew the resource-allocation graph, projected the single-instance world onto circles, and swept them for rings. 5.3 priced prevention door by door and avoidance grant by grant. And this lesson let the deadlock happen, walked the twin arithmetic on the tables, named the frozen set, and paid the bill by ledger. The four postures — ignore, prevent, avoid, detect and recover — are not a ranking. They are a menu, and every system orders from it explicitly or by default. Prevention and avoidance buy certainty before the fact. Detection and recovery buy a way back after it. What no posture sells is both at once — the chapter\u2019s last honest sentence, and the reason the menu exists.' },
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
      explain: 'Detection is present-tense. It audits waits that already exist, and the only want-column the snapshot carries is Request — the current, unsatisfied asks. The walk frees a process whose request fits Work, exactly as the banker freed a process whose need fit. Only the column\u2019s meaning changed. Option 0 is two steps removed: the claim is the banker\u2019s raw input, and a detector that needed foreknowledge would need the avoidance family\u2019s fiction too. Option 1 confuses the pool with the gate: Available seeds Work in both walks, but it never decides admissions by itself. Option 2 names the twin\u2019s own column: reading Need would turn the detector back into the banker, and would demand the declared maxima that the confessing system refused to collect. Option 4 inverts the roles: allocation is what a finisher returns — the fuel the walk collects after an admission, never the gate.',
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
      explain: 'Work starts at the empty pool, and the only row that fits it is one that asks for nothing. P0\u2019s (0,0,0) fits with zero slack in every coordinate. P0 finishes, and its (1,0,0) becomes the pool\u2019s first fuel. P2\u2019s request row is also (0,0,0) — the honest tie. The pins order the walk P0 first, and either order completes the drain. Option 0 is wrong twice: P1\u2019s (1,0,2) is the largest request and is refused — on A and on C — and largeness delays admission anyway, since the gate is the whole row fitting Work. Option 1 confuses the columns: admission is gated by the request, never by the allocation, and P3\u2019s (0,0,1) is refused by the C column at the start. Option 3 is refuted by the zero row — an empty request always fits, which is why even a fully drained system has a first spark. Option 4 is refused on A and B both — the empty pool has nothing to spare in any column.',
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
      explain: 'After P0 finishes, Work rests at (1,0,0) and every remaining row is refused: P1 wants 2 C, P2 wants a B and a C, P3 wants one C, P4 wants one B. No row fits. The sweep makes no progress, and the walk stalls. So the deadlocked set is exactly the Finish-false processes {P1, P2, P3, P4}. Option 0 forgets that deadlock is a set phenomenon: P2 cannot be frozen alone, for its rescue would have to come from a holder, and the walk says every fellow waiter is equally stuck. Option 1 includes P0, which finished — the walk\u2019s whole point is to separate the frozen from the free, and P0\u2019s release even seeded Work. Option 2 invents a rule: P1 and P2 are stuck, but so are P3 and P4. Option 3 is half right and therefore wrong: the B column refuses P2 and P4, but P1 and P3 are refused on C — a census that misses two members will abort the wrong victims.',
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
      explain: 'Aborting P0 returns (1,0,0) to the pool and removes P0\u2019s rows. The rerun then refuses P1 by C, P2 by B, P3 by C and P4 by B against Work (1,0,0) — the same four stay frozen. The A unit frees nobody: every refusal in the census lives on the B or the C column. There is a deeper fault too: P0 is not in the deadlocked set at all — the walk finished it — so the ledger was never entitled to spend it. Option 0 misreads the tables: P1 holds (0,2,1), one C among its units, and aborting P1 does thaw the system. Option 2 states a true size and draws the wrong conclusion — P2\u2019s death works, but because it returns a C, not because the row is large. Option 3 turns a coincidence into a law: here every convicted member happens to be a sufficient victim, but the census\u2019s honest rule is to rerun the walk after every abort precisely because one victim may not be enough. Option 4 also names a working abort — P4\u2019s (0,1,1) returns a B and a C — but \u201ccheapest is always sufficient\u201d is exactly the overreach the rerun exists to guard.',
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
      explain: 'Preemption\u2019s license is save-and-restore: the seized state must be parked somewhere and reinstated later. That is why memory pages, CPU registers and transaction state are the sound targets — and the seizure must be paired with a rollback to a safe state, the checkpoint being the engineering compromise between losing everything and losing nothing. Option 1 is the posture 5.3\u2019s prevention quadrant already refused: repossession without save-and-restore destroys the computation instead of interrupting it. Option 2 names the classic NON-preemptibles — a half-owned mutex is meaningless, which is why the two-lock ring of chapter 4 could never be broken by repossessing the locks. Option 3 confuses the two worlds: instance counts license the wait-for projection, not the preemption decision. Option 4 imports a victim-cost factor — interactive-versus-batch — and mistakes a weighting for a soundness condition: a batch victim is cheaper, not more preemptible.',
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
            'Now sum the columns: A: 1+0+2+1+0 = 4; B: 0+2+0+1+1 = 4; C: 0+1+1+0+1 = 3. So, the five processes hold $(4,4,3)$ in total. Every unit is spoken for.',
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
            'Take Work $=(0,0,0)$ and scan in index order: P0 requests $(0,0,0)$ — nothing — and nothing is exactly what fits an empty pool. So, P0 finishes first and returns $(1,0,0)$: Work $=(1,0,0)$. The empty box serves the child who asks for nothing.',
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
            'Now the utilization trigger: it spends nothing while the meters look healthy and summons the walk when idling processors suggest a freeze — but idleness has other causes, so the symptom summons, and only the walk decides. A clue, not a verdict.',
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
            'Check the outcome: the same four stay false — {P1, P2, P3, P4} is still deadlocked. The A unit frees nobody, because every refusal lives on B or C. One currency nobody needs.',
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
            'Check the A alternative: an A unit in the pool makes Available $(1,0,0)$ — the walk then finishes only P0, Work $(2,0,0)$, and refuses P1 by C, P2 by B, P3 by C, P4 by B: the same four stay false. So, no single A does the job — the refusals live on the B and C columns, and only those columns\u2019 units can break the ring. Match the currency to the refusals before you spend.',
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
      x: 24, fill: '#e2e8f0', stroke: '#059669', title: 'CH. 4 · THE HANDOFF',
      lines: ['the two-lock cycle, named', 'in one sentence: P0 holds', 'S0 and wants S1; P1 holds S1', 'and wants S0 — plus a table', 'of frozen diners, each with', 'one chopstick and a stare'],
    },
    {
      x: 288, fill: '#e2e8f0', stroke: '#2563eb', title: '5.1 · THE ANATOMY',
      lines: ['the four conditions,', 'derived from the witness', '— not memorized; each', 'with its counterfactual', 'escape; starvation is a', 'queue, deadlock a ring'],
    },
    {
      x: 552, fill: '#e2e8f0', stroke: '#2563eb', title: '5.2 · THE PICTURE',
      lines: ['the RAG: circles,', 'rectangles, one dot per', 'instance, two arrows;', 'one dot — the cycle IS', 'the verdict; many dots —', 'necessary, not sufficient'],
    },
    {
      x: 816, fill: '#e2e8f0', stroke: '#2563eb', title: '5.3 · THE CURES, PRICED',
      lines: ['four doors, four bills;', 'the Banker on our ledger:', 'totals (9,4,7), vault', '(4,1,2); P3 the only', 'opening; Work climbs to', '(9,4,7); P0\u2019s ask refused'],
    },
    {
      x: 1080, fill: '#e2e8f0', stroke: '#2563eb', title: '5.4 · THE CONFESSION',
      lines: ['the wait-for census: a', '3-cycle, hungry P4', 'outside; the matrix walk', 'healthy to (4,4,3) vs', 'stuck at (1,0,0) — the', 'set {P1,P2,P3,P4} frozen'],
    },
    {
      x: 1344, fill: '#e2e8f0', stroke: '#059669', title: 'CH. 6 · MEMORY MGMT',
      lines: ['the resource classes', 'return as customers:', 'pages that can be saved,', 'revoked and restored —', 'the great preemptible', 'resource, at the door'],
    },
  ]
  let body = ''
  for (const b of boxes) {
    const cx = b.x + 110
    let lines = ''
    for (let i = 0; i < b.lines.length; i++) {
      lines += `\n<text x="${b.x + 14}" y="${154 + i * 22}" font-size="11.5" fill="#1e293b">${b.lines[i]}</text>`
    }
    body += `
<rect x="${b.x}" y="96" width="220" height="210" rx="10" fill="${b.fill}" stroke="${b.stroke}" stroke-width="1.6"/>
<text x="${cx}" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${halo}>${b.title}</text>${lines}`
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
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="120" cy="80" r="2"/><circle cx="480" cy="72" r="2"/><circle cx="900" cy="82" r="2"/><circle cx="1290" cy="70" r="2"/><circle cx="1520" cy="86" r="2"/>
    <circle cx="80" cy="330" r="2"/><circle cx="640" cy="338" r="2"/><circle cx="1050" cy="326" r="2"/><circle cx="1430" cy="336" r="2"/><circle cx="290" cy="332" r="2"/>
  </g>
  <text x="800" y="42" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b" ${halo}>THE DEADLOCKS UNIT AS ONE CHAIN — four seats, four engine-verified flagships</text>
  <text x="800" y="66" text-anchor="middle" font-size="12" fill="#059669" ${halo}>the bridges carry the fact the next seat could not have worked without</text>${body}${bridges}
  <text x="800" y="348" text-anchor="middle" font-size="12.5" fill="#1e293b" ${halo}>① the ghost, named in one sentence · ② the fourth condition, drawn as a ring · ③ the counterfactuals, repriced as doors</text>
  <text x="800" y="372" text-anchor="middle" font-size="12.5" fill="#1e293b" ${halo}>④ the confession — let it happen, find it, pay for it · ⑤ the resource classes return as customers</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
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

