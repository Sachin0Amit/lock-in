import type { Block } from '../../../src/data/library/types'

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
