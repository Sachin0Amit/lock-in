import type { Block, Lesson } from '../../src/data/library/types'
export const blocks5Ra: Block[] = [
  { kind: 'heading', text: 'The Unit in One Census' },
  {
    kind: 'para',
    text: "Chapter 4 ended with a warning it never cashed in. Twice, the tools froze on their own success. Once, a thread took a first lock and blocked forever on a second one. The holder of that second lock was blocked on the first lock. Once, a table of philosophers each picked up one chopstick and stared at a neighbour. Both times the verdict was a single sentence — this can deadlock. Both times we walked on, because chapter 4's business was the tools, not the disease. This unit cashed the sentence in. How? Four seats took the deadlock apart, in the only honest order there is. Seat 5.1 found the anatomy: what the disease needs. Seat 5.2 drew the picture: what it looks like on data the kernel already keeps. Seat 5.3 priced the cures: what every cure charges. Seat 5.4 made the confession: what remains when both prices are refused. This lesson is the unit's closing move. It gathers the engine-verified flagships. It draws the map. It names the bloodlines. It reprices the trades. Then it demands evidence from you: a self-test ladder, a drill week, and a doorstep.",
  },
  {
    kind: 'para',
    text: "A completion review owes you honesty about its own shape. So here is the route before you travel it. First the census — every flagship the engine verified, quoted exactly. A review that paraphrases its numbers will fail you in an examination hall. Second the concept map — one honest edge chain, with the bridge named on every edge. Third the three bloodlines: the condition line, the state line, the cost line. These are the unit's logic, not its geography. Fourth the honest trades, repriced in full sentences rather than left as chips. Fifth the self-test ladder: ten questions on three rungs. Three of them are worked end to end; the rest are keyed honestly. Sixth the drill week — keepers re-derived, forgettables merely re-named. And last the doorstep to chapter 6, where the resource classes this unit priced come back as customers. Nothing new is introduced here. And nothing is merely repeated either.",
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      "**5.1 — the anatomy.** The four conditions: mutual exclusion, hold and wait, no preemption, circular wait. All four are necessary, and each has its counterfactual escape: make it shareable, ask atomically, let the kernel repossess, impose the total order. And the distinction the whole unit leans on: starvation versus deadlock — a queue is not a ring.",
      "**5.2 — the picture.** The resource-allocation graph: the 2-cycle walk P1/P2 over single-instance R1 and R2. The single-instance law: with one instance per resource type, a cycle in the graph is the deadlock. The multi-instance honesty: with several instances, a cycle is necessary but not sufficient. And the wait-for projection, which shrinks the single-instance picture to circles alone.",
      "**5.3 — the cures, priced.** The Banker's algorithm ran on our own ledger: totals (9,4,7), available (4,1,2), need rows P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2). P3 is the only first move. The safe sequence P3, P0, P1, P2, P4 climbs Work (4,1,2) → (9,4,7). And the unsafe witness: P0 requests (2,1,1). The pretend-grant falls to available (2,0,1). Zero B remain. Zero safe sequences exist. The rollback restores the tables.",
      "**5.4 — the confession.** Detection and recovery: the 3-cycle with hungry P4 standing outside it. The matrix walk runs healthy to Work (4,4,3) versus stuck at (1,0,0), with the deadlocked set {P1,P2,P3,P4} named. And the recovery census: termination versus preemption, victims chosen by cost, total rollback, and the victim-starvation wait-count rule.",
    ],
  },
  {
    kind: 'table',
    caption: 'The unit census: four seats, four engine-verified flagships, four one-line verdicts.',
    head: ['Seat', 'The engine-verified flagship', 'The one-line verdict'],
    rows: [
      ['5.1 · the anatomy', 'the four conditions, each derived from the frozen witness, each with its counterfactual escape; starvation versus deadlock', 'all four necessary simultaneously — break any one and the deadlock cannot form'],
      ['5.2 · the picture', 'the 2-cycle walk P1/P2; the single-instance law; the multi-instance honesty; the wait-for projection', 'one dot on the ring — the cycle is the deadlock; several dots — necessary, not sufficient'],
      ['5.3 · the cures, priced', 'our own ledger — totals (9,4,7), available (4,1,2), need rows P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2)', 'P3 the only first move; P3, P0, P1, P2, P4 climbs Work (4,1,2) → (9,4,7); P0\u2019s (2,1,1) leaves zero safe sequences — refused, rolled back'],
      ['5.4 · the confession', 'the 3-cycle with hungry P4; the matrix walk healthy to Work (4,4,3) versus stuck at (1,0,0); the recovery census', 'the stuck walk names the deadlocked set {P1,P2,P3,P4}; recovery by termination or preemption, victims by cost, total rollback, the wait-count rule'],
    ],
  },
  {
    kind: 'para',
    text: "Read the four rows together and a shared shape appears. Every seat ends in a check that fits on one line. 5.1's counterfactual walks: break one wall and the freeze thaws. 5.2's dot-count: one dot convicts, many only warn. 5.3's Work vector: does it climb to the totals? 5.4's frozen set: who exactly is indicted? And the numbers are ours. The ledger is this book's own. The shape of every algorithm is the classic census's shape. The arithmetic is this book's own. That is why you may print it in an examination hall without borrowing anyone's work. Now look closer, because the deepest study advice in the unit is sitting in plain sight. Every number is one subtraction from the one before it. Need rows are maximum claims minus holdings. The vault is totals minus the held column sums. You do not memorize the Banker's walk — you re-derive it, and it takes ninety seconds.",
  },
  {
    kind: 'para',
    text: "Use the review in three passes, and resist the urge to read it once. Pass one: the census and the map. Remind yourself what the unit owns and how the seats depend on each other. Pass two: a day later, cold. Take the self-test ladder with no notes. Grade against the bar, not against the feeling of having understood. Pass three: spread across the week. Run the drill plan — keepers re-derived from nothing, forgettables merely re-named. This review is deliberately the unit's hardest lesson. Why? Because it is the only one that asks you to produce rather than recognize. The examination will apply that same standard. You get to apply it first.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One disease, four rooms',
    text: "Think of the unit as one disease toured through four rooms. Each room answers the question the room before it left open. What does the freeze need? — the anatomy. What does it look like on data the kernel already keeps? — the picture. What does each cure cost? — the prices. And what does honesty cost when both cures are refused? — the confession. In five-year-old words: the first room asks what the bug needs, the second asks what it looks like, the third asks what a fix costs, and the last asks what is left when nobody pays. The GATE and NET registers read the same way: four question families — conditions, verdicts, arithmetic, recovery — and every deadlock question you will ever meet is one of the four wearing a different coat.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'deadlock', def: 'A set of processes stuck in a ring: each one holds a resource and waits for one that another member of the set holds, so no member can ever proceed. The disease is the closed pattern — never just one blocked process.' },
      { term: 'the four conditions', def: 'Mutual exclusion, hold and wait, no preemption, circular wait — all four must hold together for deadlock; each one\u2019s negation is a prevention door.' },
      { term: 'resource-allocation graph', def: 'The kernel\u2019s two tables drawn as one picture: processes as circles, resources as rectangles with one dot per instance, request edges from process to resource, assignment edges from resource to process.' },
      { term: 'wait-for graph', def: 'The single-instance projection of the resource-allocation graph — the resource boxes are deleted and each request edge is re-pointed at the holder; a cycle here is a deadlock.' },
      { term: 'safe state', def: 'A resource-allocation state in which a safe sequence exists — some order in which every process can be granted its full remaining claim, run to completion, and release everything.' },
      { term: 'unsafe state', def: 'A state with no safe sequence — the processes hold the wheel. Unsafe is not deadlocked: it is a fact about the worst case, not about the present.' },
      { term: 'detection walk', def: 'The matrix walk over the allocation and request tables — never the claims — that either lets every process finish or names the frozen set.' },
      { term: 'victim', def: 'The process recovery chooses to pay for breaking the ring — picked by cost, rolled back all the way, and counted, so it is not chosen forever.' },
    ],
  },
  { kind: 'heading', text: 'The Concept Map, Edge by Edge' },
  {
    kind: 'para',
    text: "A unit map is honest only if its edges are real. Every arrow must carry a specific fact the next seat could not have worked without. Here is the chain. Chapter 4 hands off a named cycle. 5.1 derives the four conditions that cycle needs. 5.2 draws the fourth condition as a ring, and prices nothing. 5.3 prices the counterfactuals as doors and hires the banker. 5.4 confesses that the prices are usually refused, and pays for the freeze instead. Chapter 6 receives the resource classes as customers. Five bridges, five facts. Walk them once, out loud. Then the unit's order stops being a syllabus accident and becomes a proof's order.",
  },
  {
    kind: 'figure',
    caption: 'The unit as one chain. Chapter 4\u2019s named cycle crosses to 5.1\u2019s anatomy. The fourth condition, drawn as a ring, carries 5.1 to 5.2\u2019s picture. The counterfactuals, repriced as doors, carry 5.2 to 5.3\u2019s Banker. The refused premium carries 5.3 to 5.4\u2019s confession. And the resource classes return as chapter 6\u2019s customers. The numbered bridges are read in the legend beneath.',
    svg: os5RUnitMapSvg(),
  },
  {
    kind: 'para',
    text: "Bridge one — the ghost, named. Chapter 4 could say this can deadlock. It could not say why. The two-lock cycle and the frozen diners were verdicts without causes — anatomy-free warnings. So 5.1's first job was dissection: the system model, the witness, and the four conditions read off it. Bridge two — the fourth condition, drawn. Circular wait was the one condition chapter 4 had already shown us twice, in the ring of locks and the ring of diners. 5.2's graph makes it visible and searchable. And the graph costs nothing: it adds no data, only arrangement, because the kernel already keeps the allocation and request tables it is drawn from. Bridge three — the honesty that forces arithmetic. 5.2's own counterexample did it: two dots, both held, the same 2-cycle shape, and no verdict. That is why 5.3 needs tables at all. With several instances per class, the shape cannot rule. The Banker's walk is precisely the verdict the graph cannot supply — run one step into the future on declared claims, or run on the present's actual requests, which is 5.4's detection.",
  },
  {
    kind: 'para',
    text: "Bridge four — the refused premium. 5.3's own close priced the banker out of most kernels. The claim fiction is the deepest reason: arbitrary threads cannot honestly declare maximum claims. That is why Linux and Windows ship the ostrich instead. And when neither prevention nor avoidance is affordable, 5.4's confession is what remains: let it happen, walk the request tables, name the frozen set, and pay the victims. Bridge five — the resource classes return as customers. Memory pages were this unit's canonical preemptible resource — the third counterfactual's licence to repossess. Chapter 6 takes them up in earnest: saved, revoked, restored. And the kernel's who-holds-what bookkeeping grows into address translation. When you open chapter 6, its first move should feel like a handoff you have already priced.",
  },
  {
    kind: 'para',
    text: "Now read the chain backward, because the backward reading is the one examinations test. You cannot price a cure for a condition you have not derived. 5.3's doors are 5.1's counterfactuals with budgets, and a student who memorizes doors without walls cannot say which door fails where. You cannot draw the ring before you know the waits close. 5.2's grammar is worth nothing until 5.1 has said what a circular wait is. And you cannot honestly detect what you have not defined. 5.4's frozen set is 5.1's set definition, walked on tables. Every seat is the previous seat's unfinished sentence. That is why the unit reads as one lesson wearing four numbers. And that is why this review can honestly draw it as a single chain.",
  },
]

// ==================== seat 5R — part-os5R-b.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 5.R — figure builder (part B): THE BLOODLINES PANEL. The three */
/* lines (condition, state, cost) traced as swim lanes across the four */
/* seats, each lane read left to right. Self-contained.               */
/* ------------------------------------------------------------------ */

function os5RBloodlinesSvg(): string {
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
  const lanes = [
    {
      y: 68, fill: '#e2e8f0', name: ['THE', 'CONDITION', 'LINE'],
      cells: [
        ['the four conditions,', 'read off the witness —', 'each with its escape'],
        ['the fourth condition', 'drawn: the circular wait', 'becomes a visible ring'],
        ['the escapes repriced:', 'four doors, each breaking', 'exactly one wall'],
        ['the walls left intact —', 'detection names the freeze,', 'it breaks nothing'],
      ],
    },
    {
      y: 206, fill: '#e2e8f0', name: ['THE', 'STATE', 'LINE'],
      cells: [
        ['the snapshot: two tables —', 'who holds what,', 'who wants what'],
        ['the verdicts: one dot', 'decides; many dots only', 'warn — then project'],
        ['the safe-state arithmetic:', 'Work (4,1,2) climbs to', '(9,4,7), P3 first'],
        ['the detection walk:', 'healthy (4,4,3), stuck', '(1,0,0) — the set named'],
      ],
    },
    {
      y: 344, fill: '#e2e8f0', name: ['THE', 'COST', 'LINE'],
      cells: [
        ['the two resource axes', 'are the price list of', 'every cure on the floor'],
        ['the picture is free —', 'bookkeeping the kernel', 'already keeps'],
        ['the ostrich\u2019s arithmetic;', 'the doors\u2019 bills; the', 'banker\u2019s three-line bill'],
        ['recovery\u2019s census: victims', 'by cost, total rollback,', 'the wait-count guard'],
      ],
    },
  ]
  const colX = [166, 392, 618, 844]
  const colW = 200
  const colHeads = ['5.1 · ANATOMY', '5.2 · PICTURE', '5.3 · PRICES', '5.4 · CONFESSION']
  let headers = ''
  for (let i = 0; i < 4; i++) {
    headers += `\n<text x="${colX[i] + 100}" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#059669" ${halo}>${colHeads[i]}</text>`
  }
  let body = ''
  for (const lane of lanes) {
    const c = lane.y + 59
    body += `
<text x="85" y="${c - 14}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${halo}>${lane.name[0]}</text>
<text x="85" y="${c + 3}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${halo}>${lane.name[1]}</text>
<text x="85" y="${c + 20}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${halo}>${lane.name[2]}</text>`
    for (let i = 0; i < 4; i++) {
      const cx = colX[i] + 100
      body += `
<rect x="${colX[i]}" y="${lane.y}" width="${colW}" height="118" rx="8" fill="${lane.fill}" stroke="#2563eb" stroke-width="1.4"/>
<text x="${cx}" y="${lane.y + 44}" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>${lane.cells[i][0]}</text>
<text x="${cx}" y="${lane.y + 63}" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>${lane.cells[i][1]}</text>
<text x="${cx}" y="${lane.y + 82}" text-anchor="middle" font-size="11.5" fill="#1e293b" ${halo}>${lane.cells[i][2]}</text>`
      if (i < 3) {
        body += `
<line x1="${colX[i] + 202}" y1="${c}" x2="${colX[i] + 212}" y2="${c}" stroke="#d97706" stroke-width="1.5"/>
${head(colX[i] + 222, c, 1, 0, '#d97706')}`
      }
    }
  }
  return `<svg viewBox="0 0 1080 500" role="img" aria-label="The three bloodlines of the Deadlocks unit traced across the four seats: the condition line runs from the derived conditions through the drawn ring to the priced doors and the walls detection leaves intact; the state line runs from the kernel\u2019s two tables through the graph verdicts to the Banker\u2019s walk with Work climbing from (4,1,2) to (9,4,7) and the detection walk healthy to (4,4,3) or stuck at (1,0,0); the cost line runs from the resource axes\u2019 price list through the doors\u2019 bills and the banker\u2019s premium to recovery\u2019s census." ${font}>
  <text x="540" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE THREE BLOODLINES — the condition line · the state line · the cost line</text>
  <line x1="156" y1="44" x2="156" y2="470" stroke="#94a3b8" stroke-width="1"/>${headers}${body}
  <text x="540" y="486" text-anchor="middle" font-size="12" fill="#059669" ${halo}>read each lane left to right — each seat inherits one question from the seat before it</text>
</svg>`
}

export const blocks5Rb: Block[] = [
  { kind: 'heading', text: 'The Three Bloodlines' },
  {
    kind: 'para',
    text: "A bloodline is a line of descent, like a family photo album: each new picture exists because the picture before it ran into trouble. Here, each generation is forced into existence by the failure of the one before it. The four seats are the unit's geography. The three bloodlines are its logic, and they cut across every seat. The condition line carries the disease's causes — what must hold for the freeze to live. The state line carries the system's snapshots and their verdicts — how bookkeeping becomes a picture, and a picture becomes arithmetic. The cost line carries the prices — what every promise of safety charges, and in which currency. Learn the seats, and you can pass a quiz on this unit. Learn the lines, and you can diagnose a system you have never seen. Can you feel the difference? A map tells you where things are. A logic tells you why they must be there.",
  },
  {
    kind: 'para',
    text: "The condition line: the witness → the four conditions → the four escapes → the four doors. It opens at 5.1's frozen witness — P1 holds R1 and waits for R2; P2 holds R2 and waits for R1 — from which the four conditions are read off rather than memorized: mutual exclusion, hold and wait, no preemption, circular wait. Then each one is proved load-bearing by a counterfactual that knocks out exactly one wall. Make the resource shareable. Demand the atomic all-or-nothing ask. Let the kernel repossess. Impose the total order. And the freeze thaws four times, in four different ways. Lesson 5.3 industrializes those walks as the four prevention doors — each door a counterfactual with an engineering budget. And lesson 5.4 closes the line by leaving all four walls standing: detection breaks nothing, it only names the freeze. The line's lesson in one clause: prevention is anatomy, weaponized.",
  },
  {
    kind: 'para',
    text: "The state line: the snapshot → the picture → the arithmetic. It opens with what the kernel already keeps — two tables, who holds what and who wants what. 5.2 rearranges them into the resource-allocation graph, and the two verdicts live there. With one instance per type on a ring, the cycle is the deadlock, because the supply of releases inside the ring is zero and stays zero. With several instances, a cycle is necessary but not sufficient — and the dot-count, not the shape, decides. The wait-for projection then shrinks the single-instance picture to circles. The depth-first walk hunts rings mechanically — marking P1, P2, P3 and convicting on the closing edge, with hungry P4 left outside, waiting but not deadlocked. Lesson 5.3 turns the same state into arithmetic pointed at the future: Work climbs (4,1,2) → (9,4,7) in the safe state, and the pretend-grant that leaves (2,0,1) with zero safe sequences is refused. Lesson 5.4 points the same arithmetic at the present: the detection walk reads allocation and request — never claims — and either finishes everyone, Work to (4,4,3), or stalls at (1,0,0) and indicts the set {P1,P2,P3,P4}.",
  },
  {
    kind: 'para',
    text: "The cost line: the price list → the doors' bills → the banker's premium → the surgeon's fee. It opens in 5.1, where the two resource axes — sharing and preemption — are announced as the price list of the cures to come: whatever the axes refuse, the system must buy with protocol. 5.2's picture is the unit's only free lunch — it adds no data, only arrangement. Then 5.3 prices everything else without mercy. Here are the four doors' bills: idle units and starvation for the atomic ask; preemptible state only for repossession; global discipline for the staircase; and the first door simply locked wherever the resource refuses sharing. Here is the banker's three-line premium: the claim fiction; a safety walk re-run on every grant that clears the pre-checks; and the affordable-but-refused request. And here is the ostrich's standing arithmetic: deadlocks on the order of once a month in many systems, against cures that charge rent every day. 5.4 bills the confession per incident: victims chosen by cost, total rollback, and the wait-count guard that keeps recovery from starving its own chosen.",
  },
  {
    kind: 'figure',
    caption: 'The three bloodlines traced across the four seats. The condition line runs from the derived conditions through the drawn ring to the priced doors and the walls detection leaves intact. The state line runs from the kernel\u2019s two tables through the graph verdicts to the Banker\u2019s walk — Work (4,1,2) climbing to (9,4,7) — and the detection walk\u2019s two endings. The cost line runs from the axes\u2019 price list through the doors\u2019 bills and the banker\u2019s premium to recovery\u2019s census. Each lane is read left to right.',
    svg: os5RBloodlinesSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walking the three bloodlines',
    steps: [
      "Take the condition line at full length. Circular wait is read off the frozen witness in 5.1 — the waits close a ring. It is drawn as that same ring in 5.2 — R1 → P1 → R2 → P2 → R1, visible and searchable. It is priced in 5.3 as the fourth door: the total-order staircase, whose two-inequality contradiction proves the ring cannot close. And it is left intact in 5.4, where detection names the ring without breaking a single wall.",
      "So follow the state line across the same facts. The kernel's two tables become the graph. The single-instance verdict convicts the ring. The two-instance counterexample — same shape, two dots, no verdict — forces the arithmetic. And the arithmetic runs twice in the unit: forward on claims, the Banker's Work climbing (4,1,2) → (9,4,7), and on the present's actual requests, the detection walk healthy to (4,4,3) or stuck at (1,0,0).",
      "Now the cost line across those same two walks. The state line's arithmetic is the unit's most expensive item. The banker demands foreknowledge and a walk per grant. Detection demands no claims at all. That is exactly why the confession is the family real systems can afford.",
      "Check where the lines cross. The condition line's fourth wall is the state line's favourite shape: every verdict in the unit is a verdict about rings. And every ring verdict is priced on the cost line, from the staircase's obedience to the victim's total rollback.",
      "Hence the unit in one sentence per line: the disease needs four walls at once; the system's state can be seen and computed; and every promise of safety is purchased — in physics, in foreknowledge, or in victims.",
    ],
    answer: 'Three lines, one unit — causes, states, prices — and every seat inherits all three.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where any fact sits',
    text: "When a fact from this unit surprises you — in a lecture, a paper, or a production post-mortem — ask a small question first: which line does it live on? A cause? Name the wall. A state? Name the verdict and the arithmetic that earns it. A price? Name the currency — physics, foreknowledge, or victims. The answer tells you three things: which seat owns the repair, which seat to reread, and — on the examination — which of the four question families you are actually holding.",
  },
  { kind: 'heading', text: 'The Honest Trades, Repriced' },
  {
    kind: 'para',
    text: "The unit's deepest lessons are prices. And prices decay into vocabulary the moment they are chipped. So the four trades are repriced here in full sentences. Both sides are stated. Every cost is named as a measurement rather than a feeling. These are not opinions. Each is a census verdict with a walk behind it that you have already climbed once. Read them the way the examination will ask them: never which mechanism, always which bill. Say each bill out loud once. If you cannot name it, you do not own the trade yet.",
  },
  {
    kind: 'para',
    text: "Blind law versus judged mercy. Both families purchase the identical guarantee — the system will never enter a deadlocked state — and they pay in different currencies. Prevention is blind law. It rules on the shape of requests before hearing any numbers. It needs no ledger. It cannot tell a harmless request from a fatal one. Its doors price themselves. The first is locked wherever the resource refuses sharing — a mutex is not a dataset. The second warehouses idle units and starves popular wants. The third is barred wherever state cannot be checkpointed — never the locks, where deadlocks actually breed. Only the fourth, the staircase, is affordable, and its currency is obedience. Avoidance is judged mercy. It hears each request. It pretends the grant. It walks the resulting state. It refuses exactly the requests that would exit the safe region — nothing more, nothing less. Its currency is foreknowledge: maximum claims declared in advance, the one thing arbitrary threads cannot honestly provide.",
  },
  {
    kind: 'para',
    text: "The wheel versus the premium. The banker's single rule — grant only what keeps the state safe — sounds free. It is not, and our ledger's own unsafe witness is the receipt. P0's request (2,1,1) was legal against its need (2,2,1). It was affordable against the vault (4,1,2). It was refused anyway. The pretend-grant drains the last free B. Available falls to (2,0,1). No need row fits. Zero safe sequences exist. And the rollback restores the tables exactly. That refusal is the premium — utilization surrendered to keep the operating system holding the wheel. While the state is safe, the system decides. The moment it turns unsafe, the processes do. Add the standing charges: the claim fiction, and a safety walk re-run on every request that clears both pre-checks — order $m \\times n^{2}$ for $n$ processes and $m$ classes. A thread asking for units that are sitting free can still be told to wait. The banker is not optimizing throughput. It is purchasing a guarantee, and guarantees have premiums. A premium is not a punishment. It is the price of the promise.",
  },
  {
    kind: 'formula',
    name: 'The engine room in one subtraction',
    latex: '\\text{Need} = \\text{Maximum claim} - \\text{Allocation}',
    note: 'and one level up, Available = Totals − Σ Allocation = (9,4,7) − (5,3,5) = (4,1,2). Every number in the Banker\u2019s ledger is one subtraction from the number before it. That is why the walk is re-derivable — and never worth memorizing.',
  },
  {
    kind: 'para',
    text: "Certainty versus the confession. The prevention and avoidance families sell never — the system will not freeze. The detection family sells a different good: when the freeze comes, it will be found, named, and paid for. The trade is honest because both sides are measurable. On one side sit the standing premiums of the first two families — the doors' bills, the claim fiction, the walk per grant. On the other side sits the confession's per-incident bill: a walk on the request tables (no claims needed, which is why the family fits systems that never promised anything), and then recovery's surgery — termination or preemption, the victim chosen by cost, total rollback, and the wait-count rule that keeps one process from being the eternal victim. Databases are the family's classic tenants: their transactions do declare their lock intents. The claims exist, so the freeze can be found, and the victim's bill is priced precisely. The ostrich, meanwhile, buys nothing and pays nothing — until the month the freeze comes and a human pays with a reboot.",
  },
  {
    kind: 'para',
    text: "Physics versus obedience — the staircase's trade, read last because it is the one the industry actually makes. The fourth door breaks circular wait with one total order on resource types and upward-only acquisition. Its proof is two inequalities: every wait points up the numbering, so no chain of waits can bend back to its own start. The bill is not machinery but discipline. The order must be global, known to every process, and maintained forever. Java developers commonly manufacture it with System.identityHashCode, sorting any two locks before acquiring either. And every dynamically acquired pair must re-sort before it locks — or two opposite transfers replay the two-lock echo inside a bank. A single lock acquired out of order re-opens the ring. That is the trade in one sentence. The other doors charge physics or foreknowledge, and physics and foreknowledge are usually unavailable. Obedience is always available. And it is cheap exactly until the day someone forgets.",
  },
  {
    kind: 'table',
    caption: 'The four honest trades of the unit, both sides stated.',
    head: ['The trade', 'What it buys', 'What it costs'],
    rows: [
      ['Blind law vs judged mercy — prevention vs avoidance', 'the same guarantee: the system never enters a deadlocked state', 'shape-rules and four doors, three of them locked or dear, vs claims declared in advance and a walk per grant'],
      ['The wheel vs the premium — safety vs utilization', 'the operating system keeps the wheel; safety is a decision, not a hope', 'legal, affordable requests refused — P0\u2019s (2,1,1), rolled back, P0 waits'],
      ['Certainty vs the confession — prevent/avoid vs detect/recover', 'never frozen, versus frozen-then-freed', 'standing premiums vs the per-incident bill — victims by cost, total rollback, the wait-count guard'],
      ['Physics vs obedience — the four doors among themselves', 'the ring cannot close: break any one wall', 'the first three doors charge what the resource forbids; the staircase charges global discipline, forever'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Unsafe is not deadlocked — the nesting, once more',
    text: "The state regions nest like map insets, and the examination's favourite conflation lives between the two inner ones: safe sits inside unsafe, and deadlock sits at the rim of unsafe, never touching safe. In five-year-old words: unsafe means the shelf could jam if everyone demands the last cookie at once — deadlocked means it has jammed right now, and nobody can move. Our ledger sat safe with Work (4,1,2) and a sequence climbing to (9,4,7). The pretend state after P0's (2,1,1) sat unsafe — available (2,0,1), zero safe sequences — and nothing more: no process was blocked, and had the five released amicably instead of demanding to their ceilings, no deadlock would ever have formed. Unsafe is a fact about the worst case. Deadlocked is a fact about the present. Say the three words in order — safe, unsafe, deadlocked — and refuse every question that skips one.",
  },
  {
    kind: 'para',
    text: "Four trades read in full sentences, and the unit's content is complete. What remains is proof of ownership. And this review will not accept recognition as evidence. A completion review that ends in prose has told you what you read. This one ends in a climb. The next section sets the bar first. Then it asks ten questions across all four seats — four of recall, four of combination, two of synthesis — with three worked end to end and the rest keyed honestly.",
  },
]

// ==================== seat 5R — part-os5R-c.ts ====================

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
      x: 22, fill: '#e2e8f0', head: 'THE OSTRICH',
      buys: ['zero standing cost —', 'the system runs untouched'],
      bills: ['the rare freeze rots', 'until a human reboots;', 'discipline is delegated'],
      chip: ['shipped by most kernels', '— Linux and Windows'],
    },
    {
      x: 209, fill: '#e2e8f0', head: 'PREVENTION',
      buys: ['the deadlock cannot', 'form — one wall broken'],
      bills: ['idle units + starvation;', 'preemptible state only;', 'global discipline'],
      chip: ['the staircase is the', 'affordable door'],
    },
    {
      x: 396, fill: '#e2e8f0', head: 'AVOIDANCE',
      buys: ['never exits the safe', 'region — the wheel stays'],
      bills: ['the claim fiction; a walk', 'per grant (m × n²);', 'affordable asks refused'],
      chip: ['the claim fiction keeps', 'it out of the kernels'],
    },
    {
      x: 583, fill: '#e2e8f0', head: 'DETECT + RECOVER',
      buys: ['the freeze is found,', 'named, and paid for'],
      bills: ['a walk on the request', 'tables; victims by cost;', 'total rollback; the guard'],
      chip: ['the databases\u2019 family —', 'declared lock intents'],
    },
  ]
  let body = ''
  for (const c of cols) {
    const cx = c.x + 90
    body += `
<rect x="${c.x}" y="64" width="180" height="262" rx="10" fill="${c.fill}" stroke="#2563eb" stroke-width="1.5"/>
<rect x="${c.x + 8}" y="72" width="164" height="26" rx="6" fill="#2563eb"/>
<text x="${cx}" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${c.head}</text>
<text x="${c.x + 12}" y="118" font-size="10.5" font-weight="700" fill="#334155" ${halo}>BUYS</text>
<text x="${c.x + 12}" y="136" font-size="11" fill="#334155" ${halo}>${c.buys[0]}</text>
<text x="${c.x + 12}" y="154" font-size="11" fill="#334155" ${halo}>${c.buys[1]}</text>
<text x="${c.x + 12}" y="184" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>BILLS</text>
<text x="${c.x + 12}" y="202" font-size="11" fill="#1e293b" ${halo}>${c.bills[0]}</text>
<text x="${c.x + 12}" y="220" font-size="11" fill="#1e293b" ${halo}>${c.bills[1]}</text>
<text x="${c.x + 12}" y="238" font-size="11" fill="#1e293b" ${halo}>${c.bills[2]}</text>
<rect x="${c.x + 10}" y="254" width="160" height="50" rx="8" fill="#94a3b8" fill-opacity="0.45" stroke="#7c3aed" stroke-width="1.2"/>
<text x="${cx}" y="274" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${halo}>${c.chip[0]}</text>
<text x="${cx}" y="292" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${halo}>${c.chip[1]}</text>`
  }
  return `<svg viewBox="0 0 780 392" role="img" aria-label="The honest price ladder: four postures as columns. The ostrich buys zero standing cost and pays with the rare freeze that rots until a human reboots — shipped by most kernels, Linux and Windows included. Prevention buys a deadlock that cannot form and pays idle units, starvation, preemptible state only, and global discipline — the staircase is the affordable door. Avoidance buys never leaving the safe region and pays the claim fiction, a safety walk per grant, and refused-but-affordable requests. Detection and recovery buy a freeze that is found and named, and pay the walk, victims by cost, total rollback, and the wait-count guard — the databases\u2019 family." ${font}>
  <text x="390" y="28" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b" ${halo}>THE HONEST PRICE LADDER — four postures, four bills</text>
  <text x="390" y="48" text-anchor="middle" font-size="12" fill="#059669" ${halo}>the ostrich\u2019s arithmetic: the event is rare, the cures charge rent every day</text>${body}
  <text x="390" y="352" text-anchor="middle" font-size="12" fill="#059669" ${halo}>prevention and avoidance buy the same guarantee — never deadlocked — in different currencies;</text>
  <text x="390" y="372" text-anchor="middle" font-size="12" fill="#059669" ${halo}>detection buys honesty, and the ostrich buys nothing — until the month it pays everything</text>
</svg>`
}

function os5RSelfTestLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const chip = (x: number, y: number, w: number, t: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
<text x="${x + w / 2}" y="${y + 15}" font-size="10.5" fill="#1e293b" text-anchor="middle" ${halo}>${t}</text>`
  return `<svg viewBox="0 0 760 420" role="img" aria-label="The self-test ladder\u2019s grading design: a three-rung ladder of ten questions — four L1 recall questions on the four conditions, the graph verdicts, the banker\u2019s tables and the recovery census; four L2 combine questions on the two-instance counterexample, the safety walk from (4,1,2) to (9,4,7), the refused request (2,1,1), and the detection walk; two L3 synthesize questions assigning cure families — with the honest bar on the right: own the L1 answers verbatim, walk every L2 question cold, defend one L3 in full sentences; anything less names the seat to restudy." ${font}>
  <defs>
    <marker id="o5RstArr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="46" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>THE SELF-TEST LADDER · 10 QUESTIONS · 3 RUNGS</text>
  <rect x="140" y="90" width="420" height="90" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="160" y="112" font-size="12" font-weight="700" fill="#1e293b" ${halo}>L3 · SYNTHESIZE — 2 questions</text>
  ${chip(154, 126, 195, '9 · controller vs file server')}
  ${chip(358, 126, 195, '10 · the database vs the kernel')}
  <rect x="90" y="190" width="470" height="90" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="110" y="212" font-size="12" font-weight="700" fill="#1e293b" ${halo}>L2 · COMBINE — 4 questions</text>
  ${chip(104, 226, 215, '5 · the two-instance counterexample')}
  ${chip(330, 226, 215, '6 · the walk: (4,1,2) → (9,4,7)')}
  ${chip(104, 252, 215, '7 · P0\u2019s (2,1,1) — refused')}
  ${chip(330, 252, 215, '8 · the detection walk, twice')}
  <rect x="40" y="290" width="520" height="90" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="60" y="312" font-size="12" font-weight="700" fill="#1e293b" ${halo}>L1 · RECALL — 4 questions</text>
  ${chip(54, 326, 242, '1 · the four conditions + escapes')}
  ${chip(314, 326, 242, '2 · the grammar, the two verdicts')}
  ${chip(54, 352, 242, '3 · the banker\u2019s four tables')}
  ${chip(314, 352, 242, '4 · the recovery census')}
  <path d="M 20 375 L 20 285 L 70 285 L 70 185 L 120 185 L 120 135 L 130 135" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#o5RstArr)"/>
  <text x="24" y="397" font-size="10.5" fill="#d97706" ${halo}>the climb</text>
  <rect x="580" y="90" width="160" height="290" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>
  <text x="660" y="116" font-size="12.5" font-weight="700" fill="#7c3aed" text-anchor="middle" ${halo}>THE HONEST BAR</text>
  <g font-size="10.5" fill="#1e293b" text-anchor="middle" ${halo}>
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
  <g stroke="#94a3b8" stroke-width="1">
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
    const fill = d.keeper ? '#e2e8f0' : '#e2e8f0'
    const chipStroke = d.keeper ? '#334155' : '#d97706'
    const chipText = d.keeper ? 'KEEPER' : 'FORGETTABLE'
    body += `
  <rect x="${x}" y="70" width="98" height="210" rx="10" fill="${fill}" stroke="#2563eb" stroke-width="1.4"/>
  <text x="${cx}" y="92" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>${d.title}</text>
  <g font-size="10" fill="#334155" text-anchor="middle" ${halo}>
    <text x="${cx}" y="118">${d.lines[0]}</text>
    <text x="${cx}" y="134">${d.lines[1]}</text>
    <text x="${cx}" y="150">${d.lines[2]}</text>
    <text x="${cx}" y="166">${d.lines[3]}</text>
    <text x="${cx}" y="182">${d.lines[4]}</text>
  </g>
  <rect x="${x + 12}" y="240" width="74" height="20" rx="10" fill="#94a3b8" fill-opacity="0.45" stroke="${chipStroke}" stroke-width="1.2"/>
  <text x="${cx}" y="254" font-size="10" font-weight="700" fill="${chipStroke}" text-anchor="middle" ${halo}>${chipText}</text>`
  }
  return `<svg viewBox="0 0 770 360" role="img" aria-label="The one-week drill calendar: day 1 re-derive the four conditions with their escapes; day 2 the two cycle verdicts and the wait-for projection; day 3 name the banker\u2019s tables and the claim-edge vocabulary; day 4 the ledger cold — vault (4,1,2), P3 opens alone, Work climbs to (9,4,7), P0 waits; day 5 the recovery vocabulary; day 6 the detection walk — healthy (4,4,3), stuck (1,0,0), the frozen set; day 7 the full ten-question ladder again — keepers re-derived, forgettables only re-named." ${font}>
  <text x="385" y="44" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle" ${halo}>THE ONE-WEEK DRILL — keepers re-derived, forgettables only re-named</text>${body}
  <rect x="60" y="312" width="90" height="20" rx="10" fill="#94a3b8" fill-opacity="0.45" stroke="#334155" stroke-width="1.2"/>
  <text x="105" y="326" font-size="10" font-weight="700" fill="#334155" text-anchor="middle" ${halo}>KEEPER</text>
  <text x="162" y="326" font-size="10.5" fill="#1e293b" ${halo}>re-derive it cold, from nothing</text>
  <rect x="400" y="312" width="110" height="20" rx="10" fill="#94a3b8" fill-opacity="0.45" stroke="#d97706" stroke-width="1.2"/>
  <text x="455" y="326" font-size="10" font-weight="700" fill="#d97706" text-anchor="middle" ${halo}>FORGETTABLE</text>
  <text x="522" y="326" font-size="10.5" fill="#1e293b" ${halo}>drill the name once, then look it up freely</text>
</svg>`
}

export const blocks5Rc: Block[] = [
  { kind: 'heading', text: 'The Self-Test Ladder: Ten Questions, Three Rungs' },
  {
    kind: 'para',
    text: "Take it cold — no notes, no scrolling back. Think of it like a spelling test: the page stays turned over, and the words come from memory. Grade against the keys, not against the feeling of having understood. The bar is set before the climb, and it does not move. The four recall questions are owned verbatim, or not at all. Every combine question is walked with every state named — every Work value, every verdict, every refusal. And at least one synthesize question is defended in full sentences: the choice, the refused alternative, and the price. Each question carries its rung and its seat. So a failure is not a grade. It is an address: it names exactly where to return. Write your answers down before you read a single key.",
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '[L1 · seat 5.1] Say the four conditions verbatim, and attach to each its counterfactual escape in one clause.',
      '[L1 · seat 5.2] Give the grammar of the resource-allocation graph. Then give the two cycle verdicts — the single-instance law and the multi-instance honesty.',
      '[L1 · seat 5.3] Name the banker\u2019s four tables. Give our ledger\u2019s totals (9,4,7) and available (4,1,2). Compute one need row from its claim and allocation.',
      '[L1 · seat 5.4] State the recovery census: the two families, the victim rule, the rollback depth, and the starvation guard.',
      '[L2 · seat 5.2] Walk the two-instance counterexample: two dots, both held, each process requesting another — why the same 2-cycle shape is not a verdict.',
      '[L2 · seat 5.3] Run the safety walk cold on our ledger: every Work value from (4,1,2) to (9,4,7), naming the order, and say why P3 must open.',
      '[L2 · seat 5.3] The unsafe witness end to end: P0 requests (2,1,1) — the three checks, the pretend-grant arithmetic, the verdict, the rollback.',
      '[L2 · seat 5.4] The detection walk twice: where the healthy walk ends, where the stuck walk stalls, and the set the stuck walk returns.',
      '[L3 · seats 5.1 + 5.3] A real-time controller whose state is checkpointable, and a file server holding thousands of unordered locks — assign each its prevention door and price the bill.',
      '[L3 · seats 5.3 + 5.4] A database whose transactions declare lock intents, and a kernel serving arbitrary threads — assign each its posture and defend against the other three.',
    ],
  },
  {
    kind: 'para',
    text: "Three of the ten are worked end to end below — one per rung. A ladder is best demonstrated by climbing it in front of you. Question 1 shows what verbatim ownership sounds like. Question 6 shows a cold walk with every state named. And question 10 shows a defense with the alternatives refused by name. The remaining seven keys are tabled afterwards, each as a checkable fact rather than a nudge.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. The self-test worked',
    steps: [
      "Take question 1 at the recall rung. The four conditions, in the census's own words. Mutual exclusion: at least one resource held in nonsharable mode — one holder at a time, other requesters delayed. Hold and wait: a process holding at least one resource while waiting for more held by others. No preemption: resources are released only voluntarily by their holders, after the work is done. Circular wait: a set of waiting processes, each waiting for a resource the next member holds.",
      "So attach the escapes, one clause each. Make it shareable — the read-only dataset: both hold it, neither waits. Ask atomically — the all-or-nothing request: a waiter holds nothing. Let the kernel repossess — preemptible state only: the CPU and memory pages, never a mutex mid-section. Impose the total order — everyone acquires upward, so no wait points down.",
      "Now question 6 at the combine rung, walked cold. Work starts at the vault (4,1,2). P3 is the only row that fits — need (2,1,1): 2 ≤ 4, 1 ≤ 1, 1 ≤ 2. P0 fails on B (2 > 1). P1 fails on C (3 > 2). P2 fails on A (5 > 4). P4 fails on B (2 > 1). Admit P3, and it returns its allocation (0,1,1): Work becomes (4,2,3).",
      "Check the climb. P0 returns (1,0,1) → (5,2,4). P1 returns (2,1,0) → (7,3,4). P2 returns (1,1,2) → (8,4,6). P4 returns (1,0,1) → (9,4,7) — the totals. And the sequence ⟨P3, P0, P1, P2, P4⟩ is safe.",
      "Now question 10 at the synthesize rung. The database's transactions declare their lock intents, so the claims exist honestly. The databases' classic tenancy is the confession family: let it happen, detect by the request-table walk, recover by victim, and pay per incident. The kernel is different. It cannot extract maximum claims from arbitrary threads — the claim fiction bars avoidance. Prevention is only as affordable as its fourth door. So the kernel ships the ostrich plus discipline: lock-ordering rules for developers, and lockdep-style checkups at development time instead of cures in production.",
      "Check the defense names its refused alternatives. Avoidance — impossible: no honest claims. Prevention — only the staircase, and only where developers obey. Detection — possible, but a walk with no claims to guide it and a victim's bill per incident. Hence: database → detection and recovery; kernel → the ostrich with lock discipline. Two honest postures, both priced.",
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
    text: "The temptation after a unit review is to grade yourself on recognition — the keys look familiar, so the unit feels owned. Recognition is not recall. In five-year-old words: knowing the answer when you see it is not the same as saying it with the page turned over. So close the lesson. Write the four conditions from nothing. Walk the ledger with every Work value named. Defend the database-versus-kernel choice aloud. Only then compare. The keys are honest only if the comparison happens after the writing, never before — and the drill week exists precisely because one honest climb is not yet ownership.",
  },
  { kind: 'heading', text: 'The Drill Week and the Doorstep to Chapter 6' },
  {
    kind: 'para',
    text: "The unit now splits into keepers and forgettables, and the split is about re-derivation, not importance. The keepers: the four conditions with their escapes — the unit's load-bearing derivation. The two cycle verdicts — the difference between a proof and a suspicion is a dot-count. The Banker's walk on our ledger, every Work value from (4,1,2) to (9,4,7), with P3 the only opening and P0's (2,1,1) refused. And the detection walk's two endings — healthy to (4,4,3), stuck at (1,0,0), the frozen set {P1,P2,P3,P4}. If you can re-derive those cold, everything else in the unit is reconstructible from them. The forgettables: the table names — allocation, maximum claim, need, available — the claim-edge vocabulary, and the recovery terms' full phrasing. These are real knowledge, cheap to look up, and safe to look up precisely because the keepers give you the structure the names attach to.",
  },
  {
    kind: 'para',
    text: "The week alternates the load, so no day is heavy and every keeper returns at least twice. Days 1, 2, 4 and 6 re-derive the keepers: the conditions, the verdicts, the ledger, the detection walk. Days 3 and 5 drill the names once each — which is all a forgettable is asked to give. A name re-said aloud twice in a week is a name you will recognize forever, and recognition is its whole job. Day 7 is the full ten-question ladder again: cold, graded against the same bar. The table below is our week. The exercise set's last question asks you to commit your own, and its solution figure draws the calendar.",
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
    text: "The doorstep itself is a priced resource. This unit ends where chapter 6 begins. The resource classes we have been charging — memory pages and file handles among them — return as the customers and the merchandise. Chapter 6, Memory Management, takes up the great preemptible resource: the page that can be saved, revoked and restored. That is the very property 5.1's third counterfactual named as preemption's licence. And it is the very property the mutex will never have — which is why deadlocks live where they live. The tables return too. The kernel's who-holds-what bookkeeping grows an address translation. And the banker's questions — how much is free, who can finish, what may be granted — reappear as allocation questions asked a thousand times a second. When you open chapter 6, its first move should feel like a handoff you have already priced.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What the examiner asks of this unit',
    text: "The GATE CSE and UGC NET registers treat the deadlock unit as computation and verdict, not vocabulary. Produce the four conditions verbatim and attach each escape. Rule on a cycle by its dot-count — the single-instance law against the multi-instance honesty. Walk a Banker's ledger to the last digit: need from claims minus holdings, the vault from totals minus held, the first move, the safe sequence, then the three checks on one request. And name the frozen set a detection walk returns. The repeat marks are the numbers — totals (9,4,7), available (4,1,2), P3 the only opening, Work to (9,4,7), P0's (2,1,1) refused, the frozen set {P1,P2,P3,P4} — because they are checkable in one line and wrong in many. The unit's register in one sentence: the conditions, the verdicts, the arithmetic and the frozen set, produced cold.",
  },
  {
    kind: 'para',
    text: "The unit is complete. The disease was anatomized rather than asserted. The picture was drawn from bookkeeping the kernel already kept. The cures were priced without mercy. And the confession was written honestly, with the victims' bill on display. Four seats, one chain, three bloodlines, four honest trades, ten questions, one drill week. Chapter 6 is waiting at the door with the pages in its hands.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The unit\u2019s first census. What exactly must hold for a deadlock to form? And what does the census say about breaking the conditions?',
        options: [
          'All four conditions — mutual exclusion, hold and wait, no preemption, circular wait — must hold simultaneously; each is necessary, and breaking any one dissolves the deadlock.',
          'Only circular wait is necessary — the other three are conveniences that make deadlocks more likely but not possible.',
          'The four conditions are sufficient individually: any one of them, alone, freezes a set of processes.',
          'Mutual exclusion and hold and wait are jointly sufficient; no preemption and circular wait are optional refinements.',
          'The conditions are folklore; a deadlock needs only two processes and two resources in the wrong mood.',
        ],
        answer: 0,
        explain: 'The census is exact: the four conditions are jointly necessary. 5.1 derived each one from the frozen witness, then proved it load-bearing — negate it alone and watch the freeze thaw. So option 0 is the verdict. Option 1 demotes three load-bearing walls to conveniences. Each of the four counterfactual walks — the shareable dataset, the atomic ask, the kernel that repossesses, the total order — broke exactly one condition and dissolved the deadlock. Option 2 confuses necessary with sufficient: no condition freezes anything alone; all four must hold at once. Option 3 invents a pair the census never names. The derivation is the whole point: four walls, four audits, four thaws. Option 4 is the ostrich speaking, not the anatomist — the unit\u2019s business was precisely to replace moods with mechanisms.',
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
        explain: 'The single-instance law is the pinned verdict: with one instance per resource type on the cycle, no release can ever occur inside the ring, so the cycle is the deadlock. And with several instances a cycle is necessary but not sufficient — so option 3 states both halves correctly. Option 0 forgets the strong verdict: in the single-instance world the graph alone rules, and avoidance there even runs on the graph with claim edges. Option 1 forgets the honesty the two-instance counterexample taught: two dots, both held, each process requesting another, the same 2-cycle shape in the wait-for read — and yet a release can break the ring. Option 2 inverts the relationship: the wait-for projection is legal exactly in the single-instance world, so it carries the strong verdict rather than being its only home. Option 4 confuses the census\u2019s hungry bystander — P4 outside the ring, hungry, not deadlocked — with a condition of the verdict. The bystander is the lesson that the set, not the whole system, is the unit of the disease.',
      },
      {
        q: 'Here is our own ledger: totals (9,4,7), available (4,1,2), need rows P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2). Where can the safety walk begin? And where does the witness sequence end?',
        options: [
          'P0 opens the walk, and the index order P0, P1, P2, P3, P4 ends at Work (9,4,7).',
          'P3 is the only first move — the only need row that fits (4,1,2) coordinate by coordinate — and the sequence P3, P0, P1, P2, P4 climbs Work from (4,1,2) to (9,4,7).',
          'P2 opens, because finishing the largest holder returns the most units to Work.',
          'P1 opens, because its need row wants no B at all.',
          'No process fits the vault; the ledger\u2019s state is unsafe and the walk cannot start.',
        ],
        answer: 1,
        explain: 'The engine-verified walk is exact: P3\u2019s (2,1,1) is the only row that fits (4,1,2) — 2 ≤ 4, 1 ≤ 1, 1 ≤ 2 — while P0 fails on B (2 against 1), P2 on A (5 against 4), P4 on B (2 against 1), and P1 on C (3 against 2). Then the index-order climb P3, P0, P1, P2, P4 takes Work (4,1,2) → (4,2,3) → (5,2,4) → (7,3,4) → (8,4,6) → (9,4,7), the totals — so option 1 is the walk. Option 0 fails twice: P0\u2019s B column bars the opening, and the walk cannot run in index order from P0. Option 2 inverts the rule — the walk admits on need, not on allocation; holding much does not help if the remaining claim does not fit the vault. Option 3 is the honest near-miss: P1 wants no B, but its C column asks 3 where the vault holds 2, so it cannot open either. Option 4 confuses a tight opening with no opening: one row fits, a safe sequence exists, and the state is safe — tight is not unsafe.',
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
        explain: 'The two-walk census is pinned. The healthy variant finishes every process, and Work climbs to (4,4,3), the totals. The stuck variant stalls at Work (1,0,0) with no unfinished process\u2019s request row fitting, and the walk\u2019s honest return is the deadlocked set {P1,P2,P3,P4} — option 2 states both endings. Option 0 is half the lesson: one walk confirmed health, the other found the freeze. Option 1 over-reaches: detection names the frozen set precisely so the processes outside it — like the hungry bystander of the wait-for ring — are not punished with the guilty. A blocked process outside a ring is waiting, not deadlocked. Option 3 names the family boundary wrongly: detection reads the allocation and request tables, what processes are asking now — never the maximum claims. The claim fiction is avoidance\u2019s burden, which is why detection can run on systems that never promised anything. Option 4 invents an order the census never gave: in the wait-for census P4 stands hungry outside the 3-cycle — hungry, not deadlocked — and recovery\u2019s victim is chosen by cost, not by hunger.',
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
        explain: 'The ostrich\u2019s argument is arithmetic, not denial: the event is rare, the cures charge standing costs, and against a rare event standing costs are a bad purchase. So the kernel pays nothing standing, tells developers to write with lock discipline, and ships the checkups instead of the cures (Linux\u2019s lockdep — a development tool watching acquisitions against ordering rules — saw deadlock reports fall by an order of magnitude within a few years of its 2006 debut, and later revisions extended the checking to user applications\u2019 Pthreads mutexes). Option 4 is that arithmetic. Option 0 is false — the four conditions live most comfortably in kernel space, where every mutex is a single-instance, non-preemptible resource. Option 1 invents a legal barrier; the real barrier is the claim fiction — a kernel cannot extract honest maximum claims from arbitrary threads. Option 2 contradicts the four counterfactual walks: every door is proven; the question is always the bill. Option 3 misprices the confession family: detection is precisely the family for users who find prevention and avoidance too expensive, and its bill is paid only when the freeze is found.',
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
            q: 'Say the four conditions of deadlock verbatim. Attach to each the counterfactual escape that breaks it, in one clause.',
            solution: [
              'Take the frozen witness first — P1 holds R1 and waits for R2, while P2 holds R2 and waits for R1. The conditions are read off it, not recited at it.',
              'So condition one, mutual exclusion: at least one resource is held in nonsharable mode — one holder at a time, other requesters delayed. Its escape is to make the resource shareable: the read-only dataset, where both hold it and neither waits.',
              'Now condition two, hold and wait: a process holds at least one resource while waiting for more held by others. Its escape is the atomic, all-or-nothing ask, under which a waiter holds nothing at all.',
              'Check condition three, no preemption: resources are released only voluntarily by their holders, after the work is done. Its escape is letting the kernel repossess — sound only where state can be saved and restored, so preemptible state only.',
              'Hence condition four, circular wait: a set of waiting processes, each waiting for a resource the next member holds. Its escape is the total order: everyone acquiring upward, so no wait ever points down.',
            ],
            answer: 'All four necessary; each escape is a prevention door, and breaking any one wall dissolves the deadlock.',
          },
          {
            q: 'Give the grammar of the resource-allocation graph. Then give the two cycle verdicts — the single-instance law and the multi-instance honesty.',
            solution: [
              'Take the grammar. Processes are circles. Resources are rectangles with one dot per instance. A request edge runs from a process circle to a resource rectangle. An assignment edge runs from a resource rectangle to a process circle.',
              'So the strong verdict: if every resource type on a cycle has exactly one instance, the cycle is the deadlock. The supply of releases inside the ring is zero, and it stays zero.',
              'Now the honest verdict: with several instances per type, a cycle is necessary but not sufficient — the ring may still be broken by a release.',
              'Check it on the pinned counterexample: one resource with two dots, both assigned, each process requesting one more instance. The wait-for read shows the same 2-cycle P1 → P2 → P1 — yet a finishing holder returns an instance and the ring opens.',
              'Hence the dot-count, not the shape alone, decides — and that honesty is exactly why 5.3 needs arithmetic where the graph cannot rule.',
            ],
          },
          {
            q: 'Name the banker\u2019s four tables. Then, from our ledger — totals (9,4,7), available (4,1,2) — compute P2\u2019s need row from its maximum claim (6,2,4) and allocation (1,1,2). And verify the vault from the column sums.',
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
              'Take the two families. Termination: abort the deadlocked processes, all at once or one at a time until the ring breaks. Preemption: take resources away from chosen victims and hand them to the frozen waiters.',
              'So the victim rule: selection by cost. Recovery weighs what the candidate holds, how far it has run, and what restarting it spends, and picks the cheapest exit from the ring.',
              'Now the rollback depth: total rollback — the victim loses everything and restarts from the beginning. The census\u2019s world has no mid-task checkpoints to roll back to.',
              'Check the guard: the wait-count rule — a process can be picked as victim only a bounded number of times, or it starves as the eternal victim. 5.1\u2019s starvation distinction rides again inside the cure.',
              'Hence the census in one line: recovery buys the ring\u2019s breaking at the victim\u2019s expense, and the guard keeps that expense from landing on the same process forever.',
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Classify the two scenes. Scene one: a single printer scheduled by priority, where a low-priority job waits all day while higher-priority jobs arrive and finish. Scene two: the witness {P1, P2}, each holding one resource and waiting for the other\u2019s. Name each phenomenon and state the exact relationship.',
            solution: [
              'Take the printer queue: the low-priority job waits indefinitely, but every job ahead of it finishes and releases the printer. The waited-for events keep happening — just never for that job — and no cycle ever closes.',
              'So that scene is starvation — indefinite waiting without a cycle, a queue that moves without you.',
              'Now the witness: P1 waits only for P2\u2019s release and P2 waits only for P1\u2019s, and both are blocked before their releases. The waits close a ring, and the supply of releases inside it is zero forever.',
              'Check the relationship: deadlock is a frozen set — every member waits for an event only a member could cause — while starvation is a queue. Every deadlocked process is thereby also starved, but starvation needs no deadlock.',
              'Hence the two phenomena take different cures: a fairness or aging rule answers the queue; only breaking one of the four walls answers the ring — which is why conflating them loses examination marks.',
            ],
            answer: 'The printer queue is starvation (waiting without a cycle); the witness is deadlock (a frozen set); deadlock implies starvation of its members, never the converse.',
          },
          {
            q: 'Walk the pinned 2-cycle aloud and give its verdict. Then walk the two-instance counterexample, and say exactly why the same shape does not convict.',
            solution: [
              'Take the pinned ring: R1\u2019s single dot is assigned to P1, R2\u2019s single dot to P2, P1 requests R2, and P2 requests R1. Read it clockwise: R1 → P1 → R2 → P2 → R1.',
              'So the verdict: one dot per rectangle means P2 can proceed only after P1 releases, and P1 only after P2 releases. Each waits for the other, each is blocked, and the supply of releases inside the ring is zero forever. The cycle is the deadlock.',
              'Now the counterexample: a single resource type R with two dots, both assigned — one instance to P1, one to P2 — and each process requests one more instance of R.',
              'Check the wait-for read: P1 → P2 → P1, the same 2-cycle shape as the deadlocked pair. Yet the verdict cannot follow: a finishing holder returns an instance, the request is granted, and the ring opens — a release can break it.',
              'Hence the difference is the dot-count, not the shape: with several instances the cycle is necessary but not sufficient — the graph warns, and only the arithmetic can rule.',
            ],
          },
          {
            q: 'Run the safety walk cold on our ledger. Give Work after each admission, name the order, and say why P3 must open.',
            solution: [
              'Take the vault: Work starts at the available vector (4,1,2), and the unfinished rows are the need rows P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2).',
              'So test every row against the vault: P0 fails on B (2 where 1), P1 fails on C (3 where 2), P2 fails on A (5 where 4), P4 fails on B (2 where 1). Only P3\u2019s (2,1,1) fits — 2 ≤ 4, 1 ≤ 1, 1 ≤ 2.',
              'Now admit P3: it runs to completion and returns its allocation (0,1,1), so Work becomes $(4,1,2) + (0,1,1) = (4,2,3)$.',
              'Check the climb in index order: P0 returns (1,0,1) → $(5,2,4)$; P1 returns (2,1,0) → $(7,3,4)$; P2 returns (1,1,2) → $(8,4,6)$; P4 returns (1,0,1) → $(9,4,7)$ — the system totals.',
              'Hence the sequence ⟨P3, P0, P1, P2, P4⟩ is safe, P3 is the only possible opening, and the state is safe — tight at the first step, never unsafe.',
            ],
            answer: 'P3 opens alone; Work walks (4,1,2) → (4,2,3) → (5,2,4) → (7,3,4) → (8,4,6) → (9,4,7).',
          },
          {
            q: 'The unsafe witness, end to end: P0 requests (2,1,1). Run the three checks, give the pretend-grant arithmetic, and the verdict.',
            solution: [
              'Take check one, the promise: is $(2,1,1) \\le (2,2,1)$, P0\u2019s need? 2 ≤ 2, 1 ≤ 2, 1 ≤ 1 — pass. P0 stays inside its declared claim.',
              'So check two, the shelf: is $(2,1,1) \\le (4,1,2)$, the vault? Pass — the units exist and are free right now.',
              'Now the pretend-grant: available $(4,1,2) - (2,1,1) = (2,0,1)$; allocation P0 $(1,0,1) + (2,1,1) = (3,1,2)$; need P0 $(2,2,1) - (2,1,1) = (0,1,0)$.',
              'Check the walk on the pretend state: the request drained the last free B — 4 exist, 3 were allocated, the fourth is now gone — and no need row fits (2,0,1). P0 wants a B. P3 wants a B. P4 wants two B. P2 wants 5 A where 2 remain. And P1, wanting no B at all, is refused by the C column instead — 3 C where 1 remains.',
              'Hence zero safe sequences: the pretend state is unsafe, the grant is refused, the tables roll back to available (4,1,2), allocation P0 (1,0,1), need P0 (2,2,1) — and P0 waits: legal, affordable, and refused anyway.',
            ],
            answer: 'Refused — both pre-checks pass, the pretend-grant leaves zero safe sequences; rollback, P0 waits.',
          },
          {
            q: 'The detection walk, twice. State where the healthy walk ends, where the stuck walk stalls, what set the stuck walk returns, and how the walk treats processes that stand outside the frozen set.',
            solution: [
              'Take the two tables detection reads: allocation and request — actual asks, not promised claims. The maximum-claim fiction is avoidance\u2019s burden, not detection\u2019s.',
              'So the healthy walk: Work starts at the available vector, and each process whose request row fits is finished and returns its allocation. Every process finishes, and Work climbs to (4,4,3), the totals.',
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
            q: 'A real-time controller may lose its quantum at any tick and checkpoints its state. A file server holds thousands of locks with no order among them. Assign each the honest cure, and price the bill.',
            solution: [
              'Take the controller: its resources are preemptible state — CPU and registers, saveable and restorable — which is exactly the licence the third door requires.',
              'So the honest cure is preemption: let the kernel repossess. A waiter\u2019s holdings are cold, and confiscation is sound wherever state can be checkpointed and restored.',
              'Now the file server: its locks are single-instance, non-preemptible, and too many to order by hand overnight — the first door is locked by the resource, and the second warehouses idle locks while starving popular ones.',
              'Check the affordable door: the total-order staircase — one global numbering of lock types, everyone acquiring upward — costs discipline, not physics, and the two-inequality contradiction proves the ring cannot close.',
              'Hence both bills, stated honestly: the controller pays the repositioning machinery (and the honesty that preemption never applies to locks), while the server pays eternal obedience — and a single new lock acquired out of order re-opens the ring.',
            ],
            answer: 'Controller → the third door (preemption), bill: checkpoint machinery. File server → the fourth door (the staircase), bill: global discipline, forever.',
          },
          {
            q: 'A database whose transactions declare their lock intents, and a kernel serving arbitrary user threads. Assign each its posture and defend against the other three.',
            solution: [
              'Take the database: the claims exist honestly — transactions can declare the locks they will take. So the system can afford to let a deadlock happen, run the detection walk on the request tables, and recover by victim. Databases are that family\u2019s classic tenants.',
              'So consider the kernel: arbitrary threads cannot be made to declare maximum claims. The claim fiction is the deepest reason avoidance cannot ship there.',
              'Now check prevention: only as affordable as its fourth door — the staircase is real advice, but a kernel cannot force every driver to obey a global lock order.',
              'Check detection on the kernel: it could run the walk, but with no claims to guide it the walk is a standing cost hunting a rare event — deadlocks on the order of once a month in many systems, against cures charging rent daily.',
              'Hence the assignments: database → detection and recovery, paying per incident; kernel → the ostrich plus lock discipline at development time, with lockdep-style checkups shipped instead of cures — two honest postures, both priced.',
            ],
          },
          {
            q: 'The prevention doors, repriced. For each workload — (a) a shared read-only dataset, (b) a real-time process whose state is checkpointable, (c) a large graph of mutex locks — pick the door and name the exact bill, refusing the doors that do not open. The solution figure draws the price ladder.',
            solution: [
              'Take workload (a): the dataset is shareable by nature, so the first door opens — mutual exclusion cannot apply to a resource several processes may hold at once. The bill is only the honesty that a printer is not a dataset: where semantics forbid sharing, the door is locked.',
              'So workload (b): checkpointable state is preemptible, and the third door opens — the bill is the repositioning machinery, plus the honesty that this door never applies to locks or printers.',
              'Now workload (c): locks are single-instance and non-preemptible, so the first door is locked by definition. The second door — request everything at once — warehouses idle locks and starves popular ones. The third is barred: you may preempt a timeslice, never a mutex mid-section. Only the fourth opens.',
              'Check the fourth door\u2019s bill against the ladder: the staircase — one total order, upward-only acquisition — charges global discipline, and its proof is two inequalities: no wait points down, so no chain can bend home.',
              'Check the pattern the ladder shows: of prevention\u2019s four doors, one is limited by the resource, one charges idle units and starvation, one charges preemptible state, and only one is affordable — and its currency is obedience.',
              'Hence the unit\u2019s standing advice, unchanged since 5.3: share what the resource allows, preempt what the state allows, and order everything else — the staircase is the door the industry actually uses.',
            ],
            figures: [
              {
                caption: 'The honest price ladder: the ostrich, prevention, avoidance, and detection-and-recovery side by side — what each buys, what each bills, and who ships it. Prevention\u2019s affordable door is the staircase, and its currency is discipline.',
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
                caption: 'Our own grading design for the ten-question ladder: three rungs — four recall, four combine, two synthesize — with the honest bar on the right: L1 verbatim, every L2 walked cold, one L3 defended in full sentences. Anything less names the seat.',
                svg: os5RSelfTestLedgerSvg(),
              },
            ],
          },
          {
            q: 'Design your own one-week drill: split the unit into keepers you re-derive and forgettables you only re-name, assign each item to a day, and state what day 7 must prove. The solution figure draws our own calendar.',
            solution: [
              'Take the split first. Keepers — the four conditions with their escapes, the two cycle verdicts, the Banker\u2019s walk (Work (4,1,2) → (9,4,7) with P3 opening), and the detection walk\u2019s two endings (healthy (4,4,3), stuck (1,0,0), the frozen set {P1,P2,P3,P4}). Forgettables — the table names (allocation, maximum claim, need, available), the claim-edge vocabulary, and the recovery census\u2019s full phrasing.',
              'So assign the load: days 1, 2, 4 and 6 re-derive the keepers — the conditions, the verdicts, the ledger, the detection walk. Days 3 and 5 drill the names once each.',
              'Now space the returns: every keeper is met at least twice in the week, and no day carries more than one re-derivation — the load is alternated, not stacked.',
              'Check the split\u2019s principle: keepers are what you must rebuild from nothing. Forgettables are names that only need recognizing, safe to look up precisely because the keepers give them structure.',
              'Hence day 7: the full ten-question ladder again, cold and unaided, graded against the same bar — the week\u2019s proof of ownership, and the calendar in the figure is ours.',
            ],
            answer: 'A week in which keepers are re-derived on days 1, 2, 4 and 6, names drilled once on days 3 and 5, and day 7 re-runs the ten-question ladder cold.',
            figures: [
              {
                caption: 'Our own one-week drill calendar: seven day cards alternating keepers — re-derived cold — with forgettables, whose names are drilled once. Day 7 re-runs the full ten-question ladder under the same bar.',
                svg: os5RWeekPlanSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 5.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson5R: Lesson = {
  id: 'os-unit-5-completion-review',
  number: '5.R',
  title: 'Unit 5 Completion Review',
  concepts: ['the unit census: four seats, four engine-verified flagships', 'the concept map: the ghost named to the anatomy to the picture to the cures to the confession', 'the three bloodlines: the condition line, the state line, the cost line', 'the honest trades recap: prevention, avoidance, detection priced', 'the self-test ladder: recall, combine, synthesize with worked answers', 'the drill week and the doorstep to memory management'],
  objectives: ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name each bridge', 'walk the three bloodlines the full width of the unit', 're-price the honest trades and defend a cure family for a given resource census', 'work the self-test ladder cold and check the keys', 'schedule the drill week against the keepers and forgettables'],
  prerequisites: ['os-the-four-conditions-derived', 'os-the-resource-allocation-graph', 'os-the-bankers-algorithm-worked', 'os-detection-and-recovery'],
  sources: ['cs-os-osc10e-ch8', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks5Ra, ...blocks5Rb, ...blocks5Rc],
}
