import type { Block } from '../../../src/data/library/types'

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
