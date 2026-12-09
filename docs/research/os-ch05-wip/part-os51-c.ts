import type { Block } from '../../../src/data/library/types'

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
