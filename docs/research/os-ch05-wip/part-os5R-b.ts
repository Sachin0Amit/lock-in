import type { Block } from '../../../src/data/library/types'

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
      y: 68, fill: '#fef3c7', name: ['THE', 'CONDITION', 'LINE'],
      cells: [
        ['the four conditions,', 'read off the witness —', 'each with its escape'],
        ['the fourth condition', 'drawn: the circular wait', 'becomes a visible ring'],
        ['the escapes repriced:', 'four doors, each breaking', 'exactly one wall'],
        ['the walls left intact —', 'detection names the freeze,', 'it breaks nothing'],
      ],
    },
    {
      y: 206, fill: '#ffedd5', name: ['THE', 'STATE', 'LINE'],
      cells: [
        ['the snapshot: two tables —', 'who holds what,', 'who wants what'],
        ['the verdicts: one dot', 'decides; many dots only', 'warn — then project'],
        ['the safe-state arithmetic:', 'Work (4,1,2) climbs to', '(9,4,7), P3 first'],
        ['the detection walk:', 'healthy (4,4,3), stuck', '(1,0,0) — the set named'],
      ],
    },
    {
      y: 344, fill: '#fef3c7', name: ['THE', 'COST', 'LINE'],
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
    headers += `\n<text x="${colX[i] + 100}" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#0d9488" ${halo}>${colHeads[i]}</text>`
  }
  let body = ''
  for (const lane of lanes) {
    const c = lane.y + 59
    body += `
<text x="85" y="${c - 14}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>${lane.name[0]}</text>
<text x="85" y="${c + 3}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>${lane.name[1]}</text>
<text x="85" y="${c + 20}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>${lane.name[2]}</text>`
    for (let i = 0; i < 4; i++) {
      const cx = colX[i] + 100
      body += `
<rect x="${colX[i]}" y="${lane.y}" width="${colW}" height="118" rx="8" fill="${lane.fill}" stroke="#16a34a" stroke-width="1.4"/>
<text x="${cx}" y="${lane.y + 44}" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>${lane.cells[i][0]}</text>
<text x="${cx}" y="${lane.y + 63}" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>${lane.cells[i][1]}</text>
<text x="${cx}" y="${lane.y + 82}" text-anchor="middle" font-size="11.5" fill="#166534" ${halo}>${lane.cells[i][2]}</text>`
      if (i < 3) {
        body += `
<line x1="${colX[i] + 202}" y1="${c}" x2="${colX[i] + 212}" y2="${c}" stroke="#d97706" stroke-width="1.5"/>
${head(colX[i] + 222, c, 1, 0, '#d97706')}`
      }
    }
  }
  return `<svg viewBox="0 0 1080 500" role="img" aria-label="The three bloodlines of the Deadlocks unit traced across the four seats: the condition line runs from the derived conditions through the drawn ring to the priced doors and the walls detection leaves intact; the state line runs from the kernel\u2019s two tables through the graph verdicts to the Banker\u2019s walk with Work climbing from (4,1,2) to (9,4,7) and the detection walk healthy to (4,4,3) or stuck at (1,0,0); the cost line runs from the resource axes\u2019 price list through the doors\u2019 bills and the banker\u2019s premium to recovery\u2019s census." ${font}>
  <text x="540" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE THREE BLOODLINES — the condition line · the state line · the cost line</text>
  <line x1="156" y1="44" x2="156" y2="470" stroke="#fcd34d" stroke-width="1"/>${headers}${body}
  <text x="540" y="486" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>read each lane left to right — each seat inherits one question from the seat before it</text>
</svg>`
}

export const blocks5Rb: Block[] = [
  { kind: 'heading', text: 'The Three Bloodlines' },
  {
    kind: 'para',
    text: "A bloodline is a line of descent — each generation forced into existence by the failure of the one before it. The four seats are the unit's geography; the three bloodlines are its logic, and they cut across every seat. The condition line carries the disease's causes — what must hold for the freeze to live. The state line carries the system's snapshots and their verdicts — how bookkeeping becomes a picture, and a picture becomes arithmetic. The cost line carries the prices — what every promise of safety charges, and in which currency. Learn the seats and you can pass a quiz on this unit; learn the lines and you can diagnose a system you have never seen.",
  },
  {
    kind: 'para',
    text: "The condition line: the witness → the four conditions → the four escapes → the four doors. It opens at 5.1's frozen witness — P1 holds R1 and waits for R2; P2 holds R2 and waits for R1 — from which the four conditions are read off rather than memorized: mutual exclusion, hold and wait, no preemption, circular wait. Each is then proved load-bearing by a counterfactual that negates exactly one wall: make the resource shareable, demand the atomic all-or-nothing ask, let the kernel repossess, impose the total order — and the freeze thaws four times, in four different ways. Lesson 5.3 industrializes those walks as the four prevention doors, each door a counterfactual with an engineering budget; and lesson 5.4 closes the line by leaving all four walls standing: detection breaks nothing, it only names the freeze. The line's lesson in one clause: prevention is anatomy, weaponized.",
  },
  {
    kind: 'para',
    text: "The state line: the snapshot → the picture → the arithmetic. It opens with what the kernel already keeps — two tables, who holds what and who wants what — and 5.2 rearranges them into the resource-allocation graph, where the two verdicts live: with one instance per type on a ring, the cycle is the deadlock, because the supply of releases inside the ring is zero and stays zero; with several instances, the cycle is necessary but not sufficient, and the dot-count, not the shape, decides. The wait-for projection then shrinks the single-instance picture to circles, and the depth-first walk hunts rings mechanically — marking P1, P2, P3 and convicting on the closing edge, with hungry P4 left outside, waiting but not deadlocked. Lesson 5.3 turns the same state into arithmetic pointed at the future: Work climbs (4,1,2) → (9,4,7) in the safe state, and the pretend-grant that leaves (2,0,1) with zero safe sequences is refused. Lesson 5.4 points the same arithmetic at the present: the detection walk reads allocation and request — never claims — and either finishes everyone, Work to (4,4,3), or stalls at (1,0,0) and indicts the set {P1,P2,P3,P4}.",
  },
  {
    kind: 'para',
    text: "The cost line: the price list → the doors' bills → the banker's premium → the surgeon's fee. It opens in 5.1, where the two resource axes — sharing and preemption — are announced as the price list of the cures to come: whatever the axes refuse, the system must buy with protocol. 5.2's picture is the unit's only free lunch — it adds no data, only arrangement. Then 5.3 prices everything else without mercy: the four doors' bills (idle units and starvation for the atomic ask; preemptible state only for repossession; global discipline for the staircase; the first door simply locked wherever the resource refuses sharing), the banker's three-line premium (the claim fiction, a safety walk re-run on every grant that clears the pre-checks, and the affordable-but-refused request), and the ostrich's standing arithmetic — deadlocks on the order of once a month in many systems, against cures that charge rent every day. 5.4 bills the confession per incident: victims chosen by cost, total rollback, and the wait-count guard that keeps recovery from starving its own chosen.",
  },
  {
    kind: 'figure',
    caption: 'The three bloodlines traced across the four seats. The condition line runs from the derived conditions through the drawn ring to the priced doors and the walls detection leaves intact; the state line runs from the kernel\u2019s two tables through the graph verdicts to the Banker\u2019s walk — Work (4,1,2) climbing to (9,4,7) — and the detection walk\u2019s two endings; the cost line runs from the axes\u2019 price list through the doors\u2019 bills and the banker\u2019s premium to recovery\u2019s census. Each lane is read left to right.',
    svg: os5RBloodlinesSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The bloodlines walked',
    steps: [
      "Take the condition line at full length. Circular wait is read off the frozen witness in 5.1 — the waits close a ring; drawn as that same ring in 5.2 — R1 → P1 → R2 → P2 → R1, visible and searchable; priced in 5.3 as the fourth door, the total-order staircase whose two-inequality contradiction proves the ring cannot close; and left intact in 5.4, where detection names the ring without breaking a single wall.",
      "So follow the state line across the same facts. The kernel's two tables become the graph; the single-instance verdict convicts the ring; the two-instance counterexample — same shape, two dots, no verdict — forces the arithmetic; and the arithmetic runs twice in the unit: forward on claims (the Banker's Work climbing (4,1,2) → (9,4,7)) and on the present's actual requests (the detection walk, healthy to (4,4,3) or stuck at (1,0,0)).",
      "Now the cost line across those same two walks: the state line's arithmetic is the unit's most expensive item — the banker demands foreknowledge and a walk per grant, while detection demands no claims at all, which is exactly why the confession is the family real systems can afford.",
      "Check where the lines cross: the condition line's fourth wall is the state line's favourite shape — every verdict in the unit is a verdict about rings — and every ring verdict is priced on the cost line, from the staircase's obedience to the victim's total rollback.",
      "Hence the unit in one sentence per line: the disease needs four walls at once; the system's state can be seen and computed; and every promise of safety is purchased — in physics, in foreknowledge, or in victims.",
    ],
    answer: 'Three lines, one unit — causes, states, prices — and every seat inherits all three.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where any fact sits',
    text: "When a fact from this unit surprises you — in a lecture, a paper, or a production post-mortem — ask which line it lives on. A cause? Name the wall. A state? Name the verdict and the arithmetic that earns it. A price? Name the currency — physics, foreknowledge, or victims. The answer tells you which seat owns the repair, which seat to reread, and — on the examination — which of the four question families you are actually holding.",
  },
  { kind: 'heading', text: 'The Honest Trades, Repriced' },
  {
    kind: 'para',
    text: "The unit's deepest lessons are prices, and prices decay into vocabulary the moment they are chipped. So the four trades are repriced here in full sentences, both sides stated, every cost named as a measurement rather than a feeling. They are not opinions; each is a census verdict with a walk behind it that you have already climbed once. Read them the way the examination will ask them: never which mechanism, always which bill.",
  },
  {
    kind: 'para',
    text: "Blind law versus judged mercy. Both families purchase the identical guarantee — the system will never enter a deadlocked state — and they pay in different currencies. Prevention is blind law: it rules on the shape of requests before hearing any numbers, needs no ledger, and cannot distinguish a harmless request from a fatal one. Its doors price themselves: the first is locked wherever the resource refuses sharing (a mutex is not a dataset); the second warehouses idle units and starves popular wants; the third is barred wherever state cannot be checkpointed — never the locks, where deadlocks actually breed; only the fourth, the staircase, is affordable, and its currency is obedience. Avoidance is judged mercy: it hears each request, pretends the grant, walks the resulting state, and refuses exactly the requests that would exit the safe region — nothing more, nothing less. Its currency is foreknowledge: maximum claims declared in advance, the one thing arbitrary threads cannot honestly provide.",
  },
  {
    kind: 'para',
    text: "The wheel versus the premium. The banker's single rule — grant only what keeps the state safe — sounds free, and is not, and our ledger's own unsafe witness is the receipt. P0's request (2,1,1) was legal against its need (2,2,1), affordable against the vault (4,1,2), and refused anyway: the pretend-grant drains the last free B, available falls to (2,0,1), no need row fits, zero safe sequences exist, and the rollback restores the tables exactly. That refusal is the premium — utilization surrendered to keep the operating system holding the wheel: while the state is safe, the system decides; the moment it turns unsafe, the processes do. Add the standing charges: the claim fiction, and a safety walk re-run on every request that clears both pre-checks — order $m \\times n^{2}$ for $n$ processes and $m$ classes. A thread asking for units that are sitting free can be told to wait. The banker is not optimizing throughput; it is purchasing a guarantee, and guarantees have premiums.",
  },
  {
    kind: 'formula',
    name: 'The engine room in one subtraction',
    latex: '\\text{Need} = \\text{Maximum claim} - \\text{Allocation}',
    note: 'and one level up, Available = Totals − Σ Allocation = (9,4,7) − (5,3,5) = (4,1,2) — every number in the Banker\u2019s ledger is one subtraction from the number before it, which is why the walk is re-derivable and never worth memorizing.',
  },
  {
    kind: 'para',
    text: "Certainty versus the confession. The prevention and avoidance families sell never — the system will not freeze. The detection family sells a different good: when the freeze comes, it will be found, named, and paid for. The trade is honest because both sides are measurable. On one side, the standing premiums of the first two families — the doors' bills, the claim fiction, the walk per grant. On the other, the confession's per-incident bill: a walk on the request tables (no claims needed, which is why the family fits systems that never promised anything), and then recovery's surgery — termination or preemption, the victim chosen by cost, total rollback, and the wait-count rule that keeps one process from being the eternal victim. Databases, whose transactions do declare their lock intents, are the family's classic tenants: the claims exist, so the freeze can be found, and the victim's bill is priced precisely. The ostrich, meanwhile, buys nothing and pays nothing — until the month the freeze comes and a human pays with a reboot.",
  },
  {
    kind: 'para',
    text: "Physics versus obedience — the staircase's trade, read last because it is the one the industry actually makes. The fourth door breaks circular wait with one total order on resource types and upward-only acquisition, and its proof is two inequalities: every wait points up the numbering, so no chain of waits can bend back to its own start. The bill is not machinery but discipline: the order must be global, known to every process, and maintained forever — Java developers commonly manufacture it with System.identityHashCode, sorting any two locks before acquiring either, and every dynamically acquired pair must re-sort before it locks, or two opposite transfers replay the two-lock echo inside a bank. A single lock acquired out of order re-opens the ring. That is the trade in one sentence: the other doors charge physics or foreknowledge, and physics and foreknowledge are usually unavailable — obedience is always available, and it is cheap exactly until the day someone forgets.",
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
    text: "The state regions nest like map insets, and the examination's favourite conflation lives between the two inner ones: safe sits inside unsafe, and deadlock sits at the rim of unsafe, never touching safe. Our ledger sat safe with Work (4,1,2) and a sequence climbing to (9,4,7); the pretend state after P0's (2,1,1) sat unsafe — available (2,0,1), zero safe sequences — and nothing more: no process was blocked, and had the five released amicably instead of demanding to their ceilings, no deadlock would ever have formed. Unsafe is a fact about the worst case; deadlocked is a fact about the present. Say the three words in order — safe, unsafe, deadlocked — and refuse every question that skips one.",
  },
  {
    kind: 'para',
    text: "Four trades read in full sentences, and the unit's content is complete. What remains is proof of ownership, and this review will not accept recognition as evidence: a completion review that ends in prose has told you what you read; this one ends in a climb. The next section sets the bar first, then asks ten questions across all four seats — four of recall, four of combination, two of synthesis — with three worked end to end and the rest keyed honestly.",
  },
]
