import type { Block } from '../../../src/data/library/types'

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
