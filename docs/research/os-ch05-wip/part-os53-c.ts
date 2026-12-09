import type { Block } from '../../../src/data/library/types'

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
