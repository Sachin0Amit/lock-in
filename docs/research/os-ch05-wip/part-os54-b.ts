import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Seat 5.4 — Detection and Recovery (part B). Figure builders: the    */
/* twin-walk panels and the two Finish grids. Self-contained; no       */
/* imports beyond the types.                                           */
/* ------------------------------------------------------------------ */

function os54DetectionPairSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  return `<svg viewBox="0 0 780 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The twin walks side by side. Left, the safety walk of 5.3: it reads the Need column, claim minus allocation, asks whether everyone could still finish, tests a pretend-grant state, and answers safe or unsafe with a safe sequence. Right, the detection walk of 5.4: it reads the Request column, asks whether anyone can finish as they stand, tests the real snapshot, and answers with the deadlocked set. Both share one spine: Work starts at Available, a fitting row finishes, its Allocation joins Work, and the Finish flags record the freed." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="390" y="24" text-anchor="middle" font-size="13.5" font-weight="600" fill="#0f766e">the twin walks — one arithmetic, two tenses</text>
<rect x="24" y="44" width="352" height="352" rx="10" fill="#ffedd5" stroke="#d97706" stroke-width="1.8"/>
<rect x="404" y="44" width="352" height="352" rx="10" fill="#fef3c7" stroke="#ea580c" stroke-width="1.8"/>
<text x="200" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706" ${halo}>5.3 · THE SAFETY WALK — avoidance</text>
<text x="580" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ea580c" ${halo}>5.4 · THE DETECTION WALK — detection</text>
<text x="40" y="100" font-size="11.5" font-weight="600" fill="#0d9488">reads:</text>
<text x="40" y="118" font-size="12.5" font-weight="600" fill="#166534">NEED = MAX − ALLOCATION</text>
<text x="40" y="135" font-size="11.5" fill="#0f766e">the promise — what each process MAY still ask</text>
<text x="40" y="164" font-size="11.5" font-weight="600" fill="#0d9488">asks:</text>
<text x="40" y="182" font-size="12.5" font-weight="600" fill="#166534">could everyone still finish?</text>
<text x="40" y="199" font-size="11.5" fill="#0f766e">grants are rehearsed — the future is audited</text>
<text x="40" y="228" font-size="11.5" font-weight="600" fill="#0d9488">tests:</text>
<text x="40" y="246" font-size="12.5" font-weight="600" fill="#166534">a pretend-grant state</text>
<text x="40" y="263" font-size="11.5" fill="#0f766e">one hypothetical grant ahead of the real one</text>
<text x="40" y="292" font-size="11.5" font-weight="600" fill="#0d9488">verdict:</text>
<text x="40" y="310" font-size="12.5" font-weight="600" fill="#166534">safe / unsafe — grant or refuse</text>
<text x="40" y="327" font-size="11.5" fill="#0f766e">output: a safe sequence, or none</text>
<text x="200" y="380" text-anchor="middle" font-size="11.5" font-weight="600" fill="#d97706">runs BEFORE every grant — a doorman</text>
<text x="420" y="100" font-size="11.5" font-weight="600" fill="#0d9488">reads:</text>
<text x="420" y="118" font-size="12.5" font-weight="600" fill="#166534">REQUEST — asked for right now</text>
<text x="420" y="135" font-size="11.5" fill="#0f766e">the present — what each process IS asking</text>
<text x="420" y="164" font-size="11.5" font-weight="600" fill="#0d9488">asks:</text>
<text x="420" y="182" font-size="12.5" font-weight="600" fill="#166534">can anyone finish as they stand?</text>
<text x="420" y="199" font-size="11.5" fill="#0f766e">no rehearsal — the snapshot is audited as is</text>
<text x="420" y="228" font-size="11.5" font-weight="600" fill="#0d9488">tests:</text>
<text x="420" y="246" font-size="12.5" font-weight="600" fill="#166534">the real, current state</text>
<text x="420" y="263" font-size="11.5" fill="#0f766e">nothing is pretend — the waits already exist</text>
<text x="420" y="292" font-size="11.5" font-weight="600" fill="#0d9488">verdict:</text>
<text x="420" y="310" font-size="12.5" font-weight="600" fill="#166534">Finish flags — a set of names</text>
<text x="420" y="327" font-size="11.5" fill="#0f766e">output: the deadlocked set, or none</text>
<text x="580" y="380" text-anchor="middle" font-size="11.5" font-weight="600" fill="#ea580c">runs AFTER the freeze may have formed — an auditor</text>
<rect x="24" y="408" width="732" height="44" rx="8" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="390" y="426" text-anchor="middle" font-size="12" font-weight="600" fill="#166534" ${halo}>the shared spine: Work starts at Available · a fitting row finishes · its Allocation joins Work</text>
<text x="390" y="444" text-anchor="middle" font-size="11.5" fill="#0f766e" ${halo}>Finish flags the freed — all true: no deadlock · some false: the false ones are the deadlocked set</text>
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

export const blocks54b: Block[] = [
  { kind: 'heading', text: 'The Detection Walk: The Safety Walk\u2019s Twin' },
  { kind: 'para', text: 'Name the twin\u2019s shape once, precisely, before running it. The safety walk of 5.3 read the Need column — the promise arithmetic, claim minus allocation — asked whether some grant order finished everyone, and answered with a safe sequence or none. The detection walk reads the Request column — the present ledger, what each process is asking for now — asks whether anyone can finish as things stand, and answers with a set of names: the processes the walk could not free. The banker audited a pretend-grant state, one hypothetical grant ahead of the real one; the detector audits the real snapshot, after the waits have already formed. Same Work, same Finish, same admission move. Different column, different tense, different verdict — that is the whole of it.' },
  { kind: 'para', text: 'Our own snapshot is a five-process, three-class system, pinned by the engine. The allocation rows: P0 (1,0,0), P1 (0,2,1), P2 (2,0,1), P3 (1,1,0), P4 (0,1,1). The request rows, in the healthy case: P0 (0,0,0), P1 (1,0,2), P2 (0,0,0), P3 (0,0,1), P4 (1,1,0). Sum the allocation columns and the totals appear: 1+0+2+1+0 = 4 of A, 0+2+0+1+1 = 4 of B, 0+1+1+0+1 = 3 of C — the system owns $(4,4,3)$ in total, and every unit is allocated, so the available vector is $(0,0,0)$. That is the walk\u2019s starting problem, and it deserves a stare: Work begins empty, and an empty pool can admit only a process that asks for nothing.' },
  { kind: 'table', caption: 'The pinned snapshot: five processes, three classes A, B, C — totals (4,4,3), every unit allocated, so Work starts at Available (0,0,0). Requests shown in the healthy case.', head: ['Process', 'Allocation (A, B, C)', 'Request (A, B, C)', 'One-line reading'], rows: [
    ['P0', '(1,0,0)', '(0,0,0)', 'asks nothing — the walk\u2019s spark'],
    ['P1', '(0,2,1)', '(1,0,2)', 'wants an A and two C'],
    ['P2', '(2,0,1)', '(0,0,0)', 'asks nothing yet — a second spark'],
    ['P3', '(1,1,0)', '(0,0,1)', 'wants a single C'],
    ['P4', '(0,1,1)', '(1,1,0)', 'wants an A and a B'],
  ] },
  { kind: 'para', text: 'The walk itself is five sentences. Seed Work at Available. Set Finish false for every process that holds anything. Sweep: find a false process whose whole request row fits Work, coordinate by coordinate; mark it true and add its allocation to Work. Repeat the sweep until either every flag is true — an acquittal: no deadlock in this snapshot — or no false row fits Work: the stall, and the verdict. The false flags at the stall are the deadlocked set. One clause never fires on our tables but belongs in any honest statement of the algorithm: a process holding nothing is marked true from the start — it cannot be inside a ring of holders, since it holds nothing anyone could need.' },
  { kind: 'algorithm', title: 'The detection walk (the safety walk\u2019s twin, in Request clothing)', lines: [
    { code: 'Work = Available', note: 'the pool starts with the free units — on our snapshot, (0,0,0)' },
    { code: 'for each Pi: Finish[i] = false if Allocation[i] ≠ 0, else true', note: 'a zero holder cannot be inside a ring of holders — it may wait, but only on the world' },
    { code: 'repeat', note: 'the sweep — at most one admission per pass' },
    { code: '  find i with Finish[i] = false and Request[i] ≤ Work', note: 'the admission gate: the CURRENT request must fit, coordinate by coordinate' },
    { code: '  if no such i: halt — every Finish[i] = false names a deadlocked process', note: 'the stall is the verdict' },
    { code: '  Work = Work + Allocation[i] ; Finish[i] = true', note: 'the finisher returns everything it holds — Work grows, the twin arithmetic of 5.3' },
    { code: 'until every Finish[i] = true — no deadlock in this snapshot', note: 'all true is an acquittal, not a forecast' },
  ], note: 'Cost: the same order the safety walk pays — m×n² in the worst case, for n processes and m resource classes. The only structural change from the banker is the column read at the gate: Request, not Need.' },
  { kind: 'figure', caption: 'The twin walks share one spine — Work starts at Available, a fitting row finishes, its Allocation joins Work, and the Finish flags record the freed. The banker reads the Need column (the promise) and audits a pretend-grant state before every grant; the detector reads the Request column (the present) and audits the real snapshot after the freeze may have formed.', svg: os54DetectionPairSvg() },
  { kind: 'terms', items: [
    { term: 'detection walk', def: 'The safety walk\u2019s twin: seed Work at Available, finish any process whose Request fits Work coordinate by coordinate, add its Allocation to Work, and convict the processes left false when the sweep stalls.' },
    { term: 'Finish flag', def: 'One boolean per process: true once the walk has freed it; the flags still false at the stall name the deadlocked set.' },
    { term: 'Work vector', def: 'The walk\u2019s running pool: Available at the start, plus every finisher\u2019s allocation as the walk frees it.' },
    { term: 'stall', def: 'The walk\u2019s verdict state: no false row fits Work, so no further admission is possible, and the false flags are the deadlocked set.' },
    { term: 'damage window', def: 'The interval between detector runs in which a formed deadlock keeps units out of circulation and queues collateral victims behind the ring.' },
  ] },
  { kind: 'para', text: 'Watch the empty pool bootstrap itself. At Work $(0,0,0)$, the sweep scans in index order: P0\u2019s request is $(0,0,0)$ — nothing — and nothing is exactly what an empty pool can grant. P0 finishes, its $(1,0,0)$ joins Work, and the pool exists. P2\u2019s request is also $(0,0,0)$ — the honest tie; the pins order the walk P0 first, and either order completes the drain. Then the cascade: P2\u2019s $(2,0,1)$ takes Work to $(3,0,1)$; P3\u2019s single C fits, and its return takes Work to $(4,1,1)$; P4\u2019s $(1,1,0)$ fits, and Work reaches $(4,2,2)$; finally P1\u2019s $(1,0,2)$ — refused at every earlier Work — fits, and its return brings Work to $(4,4,3)$, the system totals. Every flag true: no deadlock.' },
  { kind: 'example', title: 'Illustration 2. The healthy walk, run to the totals.', steps: [
    'Take the snapshot as pinned: allocations P0 $(1,0,0)$, P1 $(0,2,1)$, P2 $(2,0,1)$, P3 $(1,1,0)$, P4 $(0,1,1)$; requests P0 $(0,0,0)$, P1 $(1,0,2)$, P2 $(0,0,0)$, P3 $(0,0,1)$, P4 $(1,1,0)$; Work $=(0,0,0)$.',
    'So, sweep for the first admission: P0\u2019s request is $(0,0,0)$, and nothing fits an empty pool exactly. P0 finishes — Finish P0 true — and Work $=(0,0,0)+(1,0,0)=(1,0,0)$.',
    'Check the honest tie: P2 also requests $(0,0,0)$, so P2 was eligible to open too; the pins order the walk P0 first, and either order drains the system.',
    'Now the second pass: P1\u2019s $(1,0,2)$ is refused — the C column asks 2 where 0 remain; P2\u2019s $(0,0,0)$ fits. So, P2 finishes and Work $=(1,0,0)+(2,0,1)=(3,0,1)$.',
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
  { kind: 'figure', caption: 'The Finish grids on the same allocation table. Left — the healthy request column: admissions P0, P2, P3, P4, P1 climb Work from (0,0,0) to the totals (4,4,3), and every flag is true. Right — P2\u2019s request raised to (0,1,1): only P0 finishes, Work rests at (1,0,0), and {P1, P2, P3, P4} stay false — the deadlocked set.', svg: os54FinishGridSvg() },
  { kind: 'para', text: 'Read the verdict the way the walk means it. All five flags true says: from this snapshot, there exists an order in which every process finishes and returns everything — the same drainability the safety walk tested, with the promise column replaced by the present one. The final Work $(4,4,3)$ equaling the totals is not decoration; it is the arithmetic\u2019s way of saying the pool recovered every unit, because a finisher returns all it holds. And notice what the walk did not do: it executed no one, granted nothing, changed no table — it is a thought experiment over a photograph, proving the photograph could still drain. That is why the verdict is called detection, not resolution: naming the healthy is cheap; the sick case pays next.' },
  { kind: 'callout', tone: 'insight', title: 'What the walk assumes — and why that is allowed', text: 'The walk assumes a finisher releases amicably — that when a process completes, every unit it holds returns to the pool. For a finishing process that is barely an assumption: completion is the voluntary surrender of holdings by definition. The subtler honesty is on the other side: the walk never assumes a stuck process will release anything. Deadlock, in the walk\u2019s arithmetic, is precisely the state in which no order of amicable completions exists — the refusals are permanent until someone intervenes. When the flags all come true, the assumption did no work; when the walk stalls, the assumption has been exhausted — and that exhaustion is the conviction.' },

  { kind: 'heading', text: 'One Request Changes the Verdict' },
  { kind: 'para', text: 'Now break the snapshot with one edit. Raise P2\u2019s request from $(0,0,0)$ to $(0,1,1)$ — one B and one C, asked now — and leave every allocation row and every other request exactly as pinned. The walk starts identically: Work $(0,0,0)$ admits P0, whose zero row still fits the empty pool, and P0\u2019s return brings Work to $(1,0,0)$. And there the walk stops. P1 wants $(1,0,2)$: the A fits with zero slack, but the C column asks 2 where Work holds 0. P2 wants $(0,1,1)$: the A fits, the B asks 1 where 0 remain. P3 wants $(0,0,1)$: one C where 0 remain. P4 wants $(1,1,0)$: one B where 0 remain. No false row fits Work $(1,0,0)$; the sweep makes no progress; the walk stalls — and the verdict is the stall.' },
  { kind: 'example', title: 'Illustration 3. The frozen walk — one request, four victims.', steps: [
    'Take the edited snapshot: only P2\u2019s request changes, from $(0,0,0)$ to $(0,1,1)$ — one B and one C, asked now. Allocations untouched; Work starts $(0,0,0)$.',
    'So, the first pass still admits P0 — its $(0,0,0)$ fits the empty pool — and Work $=(1,0,0)$: the walk\u2019s only spark.',
    'Check P1: $(1,0,2)$ against $(1,0,0)$ — A fits with zero slack, but C asks 2 where 0 remain. Refused by C.',
    'Check P2: $(0,1,1)$ against $(1,0,0)$ — B asks 1 where 0 remain, and C likewise. Refused by B.',
    'Check P3: $(0,0,1)$ — C asks 1 where 0 remain. Refused by C. Check P4: $(1,1,0)$ — B asks 1 where 0 remain. Refused by B.',
    'So, the second pass admits nobody, and neither will any later pass: Work can never grow past $(1,0,0)$, and the walk stalls.',
    'Hence the deadlocked set — every Finish that stayed false: $\\{P1, P2, P3, P4\\}$ — with every refusal living on the B or the C column; nobody is refused on A.',
  ], answer: 'the walk stalls after P0 with Work (1,0,0); deadlocked set {P1, P2, P3, P4} — P1 and P3 refused by C, P2 by B and C, P4 by B.' },
  { kind: 'table', caption: 'The frozen walk\u2019s refusal census: after P0 finishes, Work rests at (1,0,0) and every remaining row is refused — on the B or the C column, never on A.', head: ['Process', 'Request', 'Refused by Work (1,0,0)', 'Finish'], rows: [
    ['P1', '(1,0,2)', 'C — 2 wanted, 0 remain', 'false'],
    ['P2', '(0,1,1)', 'B — 1 wanted, 0 remain (C likewise)', 'false'],
    ['P3', '(0,0,1)', 'C — 1 wanted, 0 remain', 'false'],
    ['P4', '(1,1,0)', 'B — 1 wanted, 0 remain', 'false'],
  ] },
  { kind: 'para', text: 'The deadlocked set is {P1, P2, P3, P4} — every process whose Finish stayed false. Compare the two futures honestly: the allocation table never changed between them; the healthy walk drained $(4,4,3)$ through five admissions; the frozen walk managed one admission and stalled. The entire difference is one process\u2019s request row — one B and one C asked a moment before the walk could serve them. And notice the shape of the refusals: P1 and P3 are refused by the C column, P2 by the B and the C, P4 by the B — nobody is refused on A. That one observation will price the recovery in the next section, because it says exactly which units a victim must return to matter.' },
  { kind: 'callout', tone: 'warn', title: 'Two witnesses, two verdicts — do not cross them', text: 'This seat has now run two deadlocked witnesses, and their P4s are NOT the same process. In the single-instance ring, P4 waits for nobody and is merely hungry — outside every cycle. In the multi-instance snapshot, P4\u2019s request $(1,1,0)$ is refused and its Finish stays false: P4 is deadlocked, inside the frozen set. Hunger is not a property of a name; it is a property of a walk\u2019s outcome on a given system. When an examination hands you a P4, read the world it lives in — one instance per type, or several — before deciding whether it is hungry or frozen.' },
  { kind: 'para', text: 'The walk\u2019s honesty and its blindness deserve one careful paragraph. Honesty: the walk never convicts the innocent. If it reports a deadlocked set, then in that snapshot no order of completions can free those processes — the units they need are held by processes that cannot finish, and the conviction is arithmetic, not suspicion. Blindness: the walk is a photograph, not a forecast. A process that finishes in today\u2019s snapshot — P0 did — may request its way into tomorrow\u2019s ring; a runnable process is one grant away from becoming a waiter. Detection is therefore not a certificate of health for the future, only for the instant the tables were frozen. That is exactly why the trigger policy matters: how stale may a photograph be before acting on it becomes gambling?' },
  { kind: 'para', text: 'The cost is the safety walk\u2019s own price tag, transplanted. Each sweep pass scans up to n rows against an m-entry Work, and the walk needs at most n passes that free someone — order $m \\times n^{2}$ arithmetic in the worst case, the same bill 5.3 attached to every grant the banker audited. The three triggers return, now with numbers attached. The eager trigger pays $m \\times n^{2}$ on every unsatisfied request — exact attribution at a standing cost. The timer pays it per tick and accepts the damage window. The utilization trigger waits for the meters and pays only on suspicion — accepting that idleness has innocent causes too. No trigger choice changes the arithmetic; it only changes how often the bill arrives and how late the news can be.' },
  { kind: 'formula', name: 'The price of every audit', latex: 'O(m \\times n^{2})', note: 'the detection walk, worst case, for n processes and m resource classes — the safety walk\u2019s bill, now paid per audit instead of per grant.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — the Finish/Work arithmetic is a repeat mark', text: 'On the GATE CSE and UGC NET operating-systems lines, the detection algorithm arrives as a table and leaves as a set: given Allocation, Request and Available, run the walk and name every process whose Finish stays false. Drill our numbers cold — the healthy admissions P0, P2, P3, P4, P1 climbing Work (0,0,0) → (1,0,0) → (3,0,1) → (4,1,1) → (4,2,2) → (4,4,3), all flags true; then the single edit, P2\u2019s request to (0,1,1), and the stall after P0 with {P1, P2, P3, P4} false. The companion repeat mark is the recovery census — abort all, abort one at a time with a rerun per abort, preempt and roll back, count rollbacks against starvation — which the next section works on these very tables.' },
  { kind: 'para', text: 'Detection has now done its whole job: a set of names, {P1, P2, P3, P4}, and the knowledge of which columns froze them. What remains is the confession\u2019s second act — the bill. Someone must be aborted or preempted, and the choice of someone is a ledger of costs. The next section opens that ledger on the same tables, prices every instrument in it, and shows why the first victim an amateur would pick — the healthy outsider — is exactly the one the ledger refuses.' },
]
