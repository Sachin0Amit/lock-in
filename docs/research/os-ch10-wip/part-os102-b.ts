import type { Block } from '../../../src/data/library/types'

// ==================== seat 10.2, part b — the Banker’s cousin; the EAT cousin and the fork count ====================
// Figure builder: THE BANKER’S COUSIN — the Alloc/Max/Need table, the three-step safety walk
// (P2 → P3 → P1, Work ending at the system total (8,7)) and the unsafe cousin’s stuck state.

function os102BankerCousinSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rows = [
    { p: 'P1', alloc: '(0, 1)', max: '(7, 5)', need: '(7, 4)' },
    { p: 'P2', alloc: '(2, 0)', max: '(3, 2)', need: '(1, 2)' },
    { p: 'P3', alloc: '(3, 3)', max: '(4, 4)', need: '(1, 1)' },
  ]
  const tableRows = rows
    .map((r, i) => {
      const y = 86 + i * 36
      return `<rect x="24" y="${y}" width="70" height="36" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="59" y="${y + 22}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${F}>${r.p}</text>
  <rect x="94" y="${y}" width="80" height="36" fill="#ffedd5" stroke="#16a34a" stroke-width="1.2"/>
  <text x="134" y="${y + 22}" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>${r.alloc}</text>
  <rect x="174" y="${y}" width="80" height="36" fill="#ffedd5" stroke="#16a34a" stroke-width="1.2"/>
  <text x="214" y="${y + 22}" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>${r.max}</text>
  <rect x="254" y="${y}" width="82" height="36" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="295" y="${y + 22}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ea580c" ${F}>${r.need}</text>`
    })
    .join('\n  ')
  const card = (y: number, title: string, fit: string, release: string) => `<rect x="360" y="${y}" width="376" height="60" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="372" y="${y + 22}" font-size="10.5" font-weight="700" fill="#166534" ${F}>${title}</text>
  <text x="372" y="${y + 39}" font-size="10" fill="#166534" ${F}>${fit}</text>
  <text x="372" y="${y + 54}" font-size="10" font-weight="700" fill="#ea580c" ${F}>${release}</text>`
  const arrow = (y: number) => `<line x1="548" y1="${y}" x2="548" y2="${y + 8}" stroke="#ea580c" stroke-width="1.8"/>
  <path d="M 548 ${y + 14} L 543 ${y + 5} L 553 ${y + 5} Z" fill="#ea580c"/>`
  return `<svg viewBox="0 0 760 454" role="img" aria-label="The Banker’s cousin. Left: the table — Alloc P1 (0,1), P2 (2,0), P3 (3,3); Max P1 (7,5), P2 (3,2), P3 (4,4); Need P1 (7,4), P2 (1,2), P3 (1,1); Available (3,3); the system total (3,3) plus (5,4) equals (8,7). Right: the three-step safety walk — P2 first, Available becomes (5,3); P3 next, Available (8,6); P1 last, Available (8,7), the system total — SAFE. The bottom band prices the unsafe cousin: Available (0,1) leaves no first candidate — the stuck state." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE BANKER’S COUSIN — THE TABLE, THE WALK, THE STUCK STATE</text>
  <text x="380" y="44" text-anchor="middle" font-size="10.5" fill="#65a30d" ${F}>3 processes · 2 resource types, R1 and R2 · every pair printed (R1, R2)</text>

  <rect x="24" y="58" width="312" height="28" fill="#16a34a"/>
  <text x="59" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>process</text>
  <text x="134" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>Alloc</text>
  <text x="214" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>Max</text>
  <text x="295" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>Need</text>
  ${tableRows}
  <rect x="24" y="194" width="312" height="36" rx="6" fill="#fef3c7" stroke="#0d9488" stroke-width="1.4"/>
  <text x="180" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>Available (3, 3) — the free pool</text>

  <rect x="24" y="246" width="312" height="84" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="180" y="270" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${F}>NEED = MAX − ALLOC</text>
  <text x="180" y="292" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>P1 (7,5) − (0,1) = (7,4)</text>
  <text x="180" y="308" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>P2 (3,2) − (2,0) = (1,2) · P3 (4,4) − (3,3) = (1,1)</text>
  <text x="180" y="324" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ea580c" ${F}>system total (3,3) + (5,4) = (8,7)</text>

  ${card(58, 'STEP 1 — P2 finishes first', 'Need (1, 2) fits Available (3, 3)', 'release Alloc (2, 0) → Available (5, 3)')}
  ${arrow(120)}
  ${card(136, 'STEP 2 — P3 next', 'Need (1, 1) fits Available (5, 3)', 'release Alloc (3, 3) → Available (8, 6)')}
  ${arrow(198)}
  ${card(214, 'STEP 3 — P1 last', 'Need (7, 4) fits Available (8, 6)', 'release Alloc (0, 1) → Available (8, 7) = the total')}
  <rect x="360" y="282" width="376" height="36" rx="8" fill="#16a34a"/>
  <text x="548" y="305" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff" ${F}>SAFE — the walk P2 → P3 → P1 completes</text>

  <rect x="24" y="346" width="712" height="100" rx="10" fill="#ffedd5" stroke="#dc2626" stroke-width="1.6"/>
  <text x="380" y="372" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626" ${halo} ${F}>THE UNSAFE COUSIN — the same table, but Available (0, 1): NO first candidate</text>
  <text x="380" y="394" text-anchor="middle" font-size="10" fill="#166534" ${F}>P1 (7,4): 7 &gt; 0 — no · P2 (1,2): 1 &gt; 0 and 2 &gt; 1 — no · P3 (1,1): 1 &gt; 0 — no (R2 fits, R1 does not)</text>
  <text x="380" y="416" text-anchor="middle" font-size="10" fill="#166534" ${F}>the stuck state — no process can run first; the avoidance verdict is to refuse the grant that lands here</text>
</svg>`
}

export const blocks102b: Block[] = [
  { kind: 'heading', text: 'The Banker’s Cousin: The Table and the Walk' },
  {
    kind: 'para',
    text: 'The second craft changes the question. A Gantt trace asks how fast; a banker’s table asks whether the state is SAFE — whether the system, looking only at its ledger of allocations and declared claims, can promise that every process finishes. This is chapter 5’s deadlock-avoidance machinery, the Banker’s algorithm, and the examination asks it in one of two moods: find a safe sequence, or prove that none exists. The cousin runs it cold — three processes, two resource types, one verdict that flips on a single changed number.',
  },
  {
    kind: 'para',
    text: 'Three processes — P1, P2, P3 — share two resource pools, R1 and R2, and every quantity is a pair (R1, R2). The Alloc row says what each process HOLDS right now: P1 (0,1), P2 (2,0), P3 (3,3). The Max row says what each process has DECLARED it might still need at the worst moment of its run: P1 (7,5), P2 (3,2), P3 (4,4). The free pool — Available — holds (3,3). Close the ledger and it balances: the allocations sum to (5,4), and free plus held is the system total, (3,3) + (5,4) = (8,7). Every unit in the system is either granted or free; the table is the whole world the Banker needs.',
  },
  {
    kind: 'para',
    text: 'The Banker’s first move is one subtraction, and the examination nearly always opens there. Need = Max − Alloc, process by process, coordinate by coordinate: P1’s (7,5) − (0,1) = (7,4); P2’s (3,2) − (2,0) = (1,2); P3’s (4,4) − (3,3) = (1,1). The Need column is the soul of the table — it is what each process can still ASK FOR, and the safety walk tests Needs against the free pool, never Maxes. Test the wrong column and every verdict downstream is wrong: the Max row is a declaration, the Need row is the demand.',
  },
  {
    kind: 'derivation',
    title: 'The Need column — Max − Alloc, coordinate by coordinate',
    statement: 'For each process, the Banker subtracts what it holds from what it declared, one resource type at a time; the remainder is the claim the walk must clear against the free pool.',
    steps: [
      { label: 'P1', formula: '(7, 5) - (0, 1) = (7, 4)', explanation: 'P1 holds one R2 unit and nothing of R1; its remaining claim is seven R1 units and four R2 units.' },
      { label: 'P2', formula: '(3, 2) - (2, 0) = (1, 2)', explanation: 'P2 holds two R1 units; it may still ask for one R1 and two R2.' },
      { label: 'P3', formula: '(4, 4) - (3, 3) = (1, 1)', explanation: 'P3 holds three of each; one more of each would complete it.' },
    ],
    result: 'Need: P1 (7,4) · P2 (1,2) · P3 (1,1) — the three claims the safety walk must clear against Available (3,3).',
  },
  {
    kind: 'table',
    caption: 'The Banker’s cousin — every pair (R1, R2) · Available (3,3) · the system total (8,7) = (3,3) + the alloc sum (5,4).',
    head: ['process', 'Alloc (R1, R2)', 'Max (R1, R2)', 'Need = Max − Alloc'],
    rows: [
      ['P1', '(0, 1)', '(7, 5)', '(7, 4)'],
      ['P2', '(2, 0)', '(3, 2)', '(1, 2)'],
      ['P3', '(3, 3)', '(4, 4)', '(1, 1)'],
      ['the ledger', 'alloc sum (5, 4)', 'claims, declared ahead', 'Available (3, 3) · total (8, 7)'],
    ],
  },
  {
    kind: 'para',
    text: 'Now the question. A state is safe if some order exists in which every process can run to completion — even if every one of them hits its full declared Need at once. The walk hunts for that order. Work starts at Available (3,3). Who fits first? P1 needs (7,4), and 7 exceeds 3 — no. P2 needs (1,2): 1 ≤ 3 and 2 ≤ 3, yes. P3 needs (1,1): fits as well. The walk takes P2 (either candidate serves; the census walk takes P2 first), pretends it runs to completion, and pours its whole allocation back: Work = (3,3) + (2,0) = (5,3). Round two: P1 still fails, 7 exceeding 5; P3 fits, finishes, releases (3,3): Work = (8,6). Round three: P1’s (7,4) now fits — 7 ≤ 8 and 4 ≤ 6 — so P1 finishes, releases (0,1), and Work ends at (8,7): the system total, every unit back in the pool. The state is SAFE, and the witness is the sequence P2 → P3 → P1.',
  },
  {
    kind: 'figure',
    caption: 'The Banker’s cousin. Left: the table — Alloc, Max and the Need column (Max − Alloc), with Available (3,3) and the system total (3,3) + (5,4) = (8,7). Right: the three-step safety walk — P2 first (Need (1,2) fits; Available becomes (5,3)), then P3 (Available (8,6)), then P1 (Available (8,7), the system total) — SAFE. The bottom band prices the unsafe cousin: Available (0,1) leaves no first candidate — the stuck state.',
    svg: os102BankerCousinSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The safety walk — the avoidance engine',
    lines: [
      { code: 'Work ← Available · Finish[i] ← false for every process i', note: 'pretend every process still has its whole Need ahead of it' },
      { code: 'find i with Finish[i] = false and Need[i] ≤ Work', note: 'the fit test is a conjunction — BOTH coordinates must clear' },
      { code: 'if no such i exists → halt: the state is UNSAFE', note: 'the stuck state — no first candidate, the walk dies before it starts' },
      { code: 'else pretend i completes: Work ← Work + Alloc[i] · Finish[i] ← true', note: 'a finished process releases everything it holds' },
      { code: 'repeat until every Finish[i] = true → the state is SAFE', note: 'the witness sequence is the order the completions happened in' },
    ],
    note: 'Priced on the cousin: Work runs (3,3) → (5,3) → (8,6) → (8,7), the system total — the witness is P2 → P3 → P1.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the Banker’s cousin.',
    steps: [
      'Take the table cold — Alloc P1 (0,1), P2 (2,0), P3 (3,3); Max P1 (7,5), P2 (3,2), P3 (4,4); Available (3,3) — and compute the Need column before anything else: (7,4), (1,2), (1,1).',
      'So, set Work = (3,3) and test each Need: P1’s (7,4) fails on R1 (7 > 3); P2’s (1,2) fits both coordinates; P3’s (1,1) fits both — two candidates, and the walk takes P2 first.',
      'Now, let P2 finish and release its Alloc (2,0): Work = (3,3) + (2,0) = (5,3).',
      'Check the survivors: P1 still fails (7 > 5 on R1); P3’s (1,1) fits, so P3 finishes and releases (3,3): Work = (5,3) + (3,3) = (8,6).',
      'Now, the last test: P1’s Need (7,4) fits (8,6) — 7 ≤ 8 and 4 ≤ 6 — so P1 finishes and releases (0,1): Work = (8,6) + (0,1) = (8,7).',
      'Hence the verdict: the walk P2 → P3 → P1 completes, Work ends at (8,7) — exactly the system total, Available (3,3) plus the alloc sum (5,4) — and the state is SAFE.',
    ],
  },
  {
    kind: 'para',
    text: 'One honesty note that earns marks. The safety question asks whether AT LEAST ONE completing order exists — not which one. This cousin admits two witnesses: the census walk P2 → P3 → P1, and also P3 → P2 → P1 — start with P3 instead and Work goes (3,3) + (3,3) = (6,6), after which P2 clears easily and P1 finishes exactly as before. What no witness can do is begin with P1: (7,4) against (3,3) fails the very first fit test. When the examination asks for a safe sequence, any valid sequence earns the verdict; when it asks whether the state is safe, the answer is the existence — and your witness is the proof.',
  },
  {
    kind: 'para',
    text: 'Now break exactly one number and watch the verdict flip. Keep the table — the same Alloc, the same Max, the same Need — and shrink the free pool to (0,1), the difference being the (3,2) a careless grant would have handed away. Walk it. P1 needs (7,4) against (0,1): 7 exceeds 0 — no. P2 needs (1,2): 1 exceeds 0 and 2 exceeds 1 — no. P3 needs (1,1): the R2 coordinate fits, 1 ≤ 1, but R1 fails, 1 > 0 — no. The fit test is a conjunction, and not one process clears R1; there is no first candidate, and the walk halts before it starts. That is the stuck state — no process can run — and the verdict flips from SAFE to UNSAFE on a single changed number.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Unsafe is not deadlock',
    text: 'Deadlock is the circle itself: processes blocked, each holding and waiting on the next in a ring — mutual exclusion, hold and wait, no preemption and circular wait all closed at once. Unsafe is the lost GUARANTEE: the table can no longer prove everyone finishes, so the circle has become possible. The Banker is an avoidance engine — it refuses the grant that would land the system in the stuck state, which is why chapter 5 keeps detection (the circle has formed; unwind it or kill a victim) separate from avoidance (never let it form). Price the cousin’s lesson exactly: (0,1) is not a deadlock; it is the state the Banker refuses to enter.',
  },
  {
    kind: 'para',
    text: 'Banker’s tables arrive at the examination in three costumes. Compute the Need column — the free marks, one subtraction per process. Find a safe sequence or prove none exists — the walk, this cousin’s P2 → P3 → P1 being the model witness. Or answer the grant question: a process requests units; should the Banker say yes? The grant question is the walk in disguise — apply the grant tentatively (Alloc up, Available down, Need down by the same amount), re-walk the result, and grant only if the resulting state is still safe. The unsafe cousin is that costume’s warning shot: with the pool at (0,1) and these Needs, no walk exists at all, so the grant that empties the pool that far is the grant the Banker refuses.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Banker’s algorithm', def: 'the deadlock-avoidance engine: grant a request only if the resulting state is safe — only if some order lets every process run to completion.' },
      { term: 'safe state', def: 'a state from which at least one completing order exists; the safety sequence is the witness, and any valid witness proves the point.' },
      { term: 'safety sequence', def: 'an order in which every process, taking its full Need, still finishes and releases everything — P2 → P3 → P1 is this cousin’s pinned witness.' },
      { term: 'unsafe state', def: 'no completing order exists — the table cannot promise that every process finishes; a lost guarantee, not yet a deadlock.' },
      { term: 'Need', def: 'Max − Alloc, computed coordinate by coordinate — the claim a process can still make on the free pool.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: banker’s tables',
    text: 'The marks come as the Need subtraction (Max − Alloc, coordinate-wise), the safe sequence (walk the fit test; any valid witness earns the verdict), and the unsafe verdict (no first candidate — the stuck state). Served by chapter 5: the four conditions are the theory the walk stands on, and the walk is the avoidance engine that keeps those conditions from ever closing into a circle. The census pins this cousin’s numbers — Alloc, Max, Need, Available (3,3), the walk to (8,7), the (0,1) cousin with no first candidate — so that every one of those marks can be rehearsed on a table you can verify by hand.',
  },
  {
    kind: 'para',
    text: 'Two crafts down, two to go — and the third is the smallest engine in the book. Two memory numbers and a hit rate: the translation machinery of chapter 6, priced per reference. The examination calls the family fault arithmetic, because the same weighted-path engine prices page-fault service as well; our instance is the effective-access-time cousin, and it is fumbled at speed more often than the Banker’s walk itself.',
  },
  { kind: 'heading', text: 'The EAT Cousin and the Fork Count' },
  {
    kind: 'para',
    text: 'Chapter 6 built the translation path: every memory reference a process issues must first be translated — virtual page number to physical frame — and the TLB is the small, fast cache of recent translations that makes the lookup cheap when it hits. The craft prices that path. Given the TLB lookup time, the memory access time and a hit rate, compute the effective access time — the average cost of one translated reference. The cousin’s numbers: TLB lookup 20 ns, memory access 100 ns, hit rate 80 percent.',
  },
  {
    kind: 'para',
    text: 'Two paths price one reference. On a HIT — probability 0.8 — the translation is in the TLB: consult the TLB (20 ns), then fetch the data from memory (100 ns); the hit path costs 20 + 100 = 120 ns. On a MISS — probability 0.2 — the TLB is consulted and misses (20 ns), the page-table entry must be fetched from memory (100 ns), and only then can the data itself be fetched (another 100 ns); the miss path costs 20 + 100 + 100 = 220 ns. The miss path is exactly the hit path plus one extra memory trip, and that extra trip is the whole price of missing.',
  },
  {
    kind: 'equation',
    latex: '\\text{EAT} = 0.8 \\times (20 + 100) + 0.2 \\times (20 + 100 + 100) = 0.8 \\times 120 + 0.2 \\times 220 = 96 + 44 = 140\\ \\text{ns}',
    note: 'The hit path is one TLB consult plus one memory trip (120 ns); the miss path adds the page-table fetch — a second memory trip (220 ns); the weights are the hit rate and its complement.',
  },
  {
    kind: 'formula',
    name: 'Effective access time (EAT)',
    latex: '\\text{EAT} = h \\times (t_{\\text{TLB}} + t_{\\text{mem}}) + (1 - h) \\times (t_{\\text{TLB}} + 2 \\times t_{\\text{mem}})',
    note: 'with h the hit rate — here 0.8, with 20 ns and 100 ns giving 96 + 44 = 140 ns. The same engine prices page-fault service: put the fault-service time in the miss term and weight by the fault rate.',
  },
  {
    kind: 'para',
    text: 'Weight and add: EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns. Read the price back — at an 80 percent hit rate, translation adds 40 ns to the raw 100-ns access, two-fifths of an untranslated reference spent finding out where to go. The distractors are the paths themselves: 120 is the hit path priced alone, 220 the miss path alone, 170 the unweighted mean of the two, 96 the weighted hit term left unfinished. Only the full weighting lands at 140, and the census pins it there.',
  },
  {
    kind: 'para',
    text: 'The fourth craft is chapter 2 at its most countable. A process calls fork(), and the kernel clones it — one process becomes two, parent and child, each then executing the code that follows the call. When EVERY surviving process executes each remaining fork, the count doubles per call: 1 → 2 → 4 → 8 → 16. Four forks therefore leave $2^{4} = 16$ processes alive, and the census splits them: 15 children and exactly 1 original — every process in the final tree except the root was created by some fork along the way, which is why the children count is $2^{4} - 1$.',
  },
  {
    kind: 'para',
    text: 'The trap is the discipline the count silently assumes: no wait() that parks a parent, no exec() that replaces a child’s image, no early exit — every survivor forks on. Break any leg of that discipline and the doubling collapses: a parent that waits after its first fork sits out the remaining calls and the tree becomes a chain; an execed child stops multiplying even though its process entry survives. The examination’s variants are exactly such broken legs, and the defense never changes: redraw the tree level by level and count the leaves — never recite $2^{n}$ at a question that has quietly stopped being a pure cascade.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Count the fork tree.',
    steps: [
      'Take the original process — one — and the discipline of the cascade: every process alive executes each remaining fork call; no waits, no execs, no early exits.',
      'So, grow the tree level by level: after fork 1 there are 2 processes; after fork 2, 4; after fork 3, 8; after fork 4, 16 — the count doubles per call because every survivor splits.',
      'Now, read the total as a power: $2^{4} = 16$ processes alive when the cascade ends.',
      'Check the children census: every process except the original was created by some fork along the way, so the children number $16 - 1 = 15$, each a child of the process that forked it.',
      'Hence the two numbers the examination wants — 16 processes, 15 children plus the 1 original — and the discipline that earns them: the tree, redrawn level by level, never a formula recited blind.',
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'effective access time (EAT)', def: 'the weighted average cost of one translated memory reference — hit path and miss path priced by their probabilities.' },
      { term: 'TLB hit ratio', def: 'the fraction of references whose translation is found in the TLB — the weight h that prices the two paths.' },
      { term: 'fork count', def: 'the process census after a pure cascade of n fork calls, every survivor forking on: $2^{n}$ processes, of which $2^{n} - 1$ are children.' },
    ],
  },
  {
    kind: 'para',
    text: 'Four cousins fielded. What remains is the method itself — why the examination returns to exactly these four shapes, how each is priced cold in ninety seconds, and where every classic distractor hides. That is the census as method, and it opens the last third of this lesson.',
  },
]
