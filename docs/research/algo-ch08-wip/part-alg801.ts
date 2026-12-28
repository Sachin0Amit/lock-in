import type { Block, Lesson } from '../../../types'

/* ================================================================== */
/* 8.1 THE GREEDY IDEA AND ITS PROOF DUTY — CS RUN 78.                  */
/* All numbers come from SEAT 8.1's pinned register (pin_check_alg8.py  */
/* 90/90 ALL GREEN, before any prose). Born-ELI5 per amendment 17.      */
/* Pinned: W1 = A[0,10], B[1,2], C[3,4], D[5,6], E[7,8]; max = 4 =      */
/* {B,C,D,E} unique (2^5 = 32 subsets brute-forced); earliest-start     */
/* greedy = {A} = 1 (the trap); earliest-finish = {B,C,D,E} = 4;        */
/* shortest-first = 4. W2 = A[0,4], B[3,5], C[4,6]; max = 2 = {A,C};    */
/* shortest-first = {B} = 1; earliest-finish = {A,C} = 2. Fractional    */
/* knapsack W=10, A(5,30,d6.0) B(3,21,d7.0) C(8,24,d3.0): density       */
/* order B,A,C; takes B 3, A 5, C 2 -> 57.0 fractional optimum; 0/1     */
/* brute-force optimum 51 = {A,B}; gap 57 - 51 = 6. Quiz key            */
/* [3, 1, 0, 4, 2] seated FREE vs the 819-key live bank.                */
/* ================================================================== */

/* Body figure 1 — the W1 timeline strip: five activities on one clock, */
/* the greedy picks highlighted.                                        */
function alg81aTimelineSvg(): string {
  const acts = [
    { n: 'A', s: 0, f: 10, pick: false },
    { n: 'B', s: 1, f: 2, pick: true },
    { n: 'C', s: 3, f: 4, pick: true },
    { n: 'D', s: 5, f: 6, pick: true },
    { n: 'E', s: 7, f: 8, pick: true },
  ]
  const x0 = 60, x1 = 420, W = 500, H = 210
  const scale = (t: number) => x0 + (t / 10) * (x1 - x0)
  const rowH = 24, top = 44
  let rows = ''
  acts.forEach((a, i) => {
    const y = top + i * rowH
    const xs = scale(a.s), xf = scale(a.f)
    const fill = a.pick ? '#059669' : '#e2e8f0'
    const stroke = a.pick ? '#047857' : '#94a3b8'
    rows += `<rect x="${xs}" y="${y}" width="${xf - xs}" height="16" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`
    rows += `<text x="${xs + (xf - xs) / 2}" y="${y + 12}" font-size="11.5" font-weight="700" text-anchor="middle" fill="${a.pick ? '#ffffff' : '#334155'}">${a.n}</text>`
    rows += `<text x="46" y="${y + 12}" font-size="11.5" text-anchor="end" fill="#334155">${a.n} [${a.s},${a.f})</text>`
  })
  let ticks = ''
  for (let t = 0; t <= 10; t++) {
    const x = scale(t)
    ticks += `<line x1="${x}" y1="${top - 8}" x2="${x}" y2="${top + 5 * rowH - 8}" stroke="#e2e8f0" stroke-width="1"/>`
    ticks += `<text x="${x}" y="${top + 5 * rowH + 8}" font-size="10.5" text-anchor="middle" fill="#64748b">${t}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Timeline of activities A through E on one clock from 0 to 10. The four short activities B, C, D and E are green because the earliest-finish greedy picks them; the long activity A from 0 to 10 stays grey because picking it first blocks everything."><rect width="${W}" height="${H}" fill="#ffffff"/>${ticks}${rows}<text x="${W / 2}" y="18" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">One room, one clock: green rows are the greedy picks (4)</text></svg>`
}

/* Body figure 2 — the earliest-start trap: A the long film vs the four  */
/* short cartoons.                                                      */
function alg81aTrapSvg(): string {
  const W = 500, H = 190
  const scale = (t: number) => 60 + (t / 10) * 360
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<rect x="${scale(0)}" y="50" width="${scale(10) - scale(0)}" height="20" rx="4" fill="#dc2626" opacity="0.85"/>`
  out += `<text x="${(scale(0) + scale(10)) / 2}" y="64" font-size="12" font-weight="700" text-anchor="middle" fill="#ffffff">A — the long film [0,10)</text>`
  const shorts = [['B', 1, 2], ['C', 3, 4], ['D', 5, 6], ['E', 7, 8]]
  shorts.forEach((s, i) => {
    const y = 95 + i * 18
    out += `<rect x="${scale(s[1] as number)}" y="${y}" width="${scale(s[2] as number) - scale(s[1] as number)}" height="12" rx="3" fill="#059669"/>`
    out += `<text x="${scale(s[2] as number) + 6}" y="${y + 10}" font-size="10.5" fill="#334155">${s[0]} fits after A never starts</text>`
  })
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The trap: A starts first, so earliest-start grabs A alone (1)</text>`
  out += `<text x="${W / 2}" y="36" font-size="11" text-anchor="middle" fill="#64748b">earliest-start picks A and then the room is busy till minute 10 — 1 vs the true 4</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The earliest-start trap. The long red activity A spans 0 to 10. The four short green activities B, C, D and E would have given four showings, but a greedy rule that grabs the first-starting activity grabs A and gets only one.">${out}</svg>`
}

/* Body figure 3 — the W2 shortest-first trap.                          */
function alg81bShortTrapSvg(): string {
  const W = 500, H = 180
  const scale = (t: number) => 60 + (t / 6) * 360
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  const rows = [
    { n: 'A', s: 0, f: 4, c: '#e2e8f0', t: '#334155', note: 'skipped — overlaps B' },
    { n: 'B', s: 3, f: 5, c: '#dc2626', t: '#ffffff', note: 'picked first (shortest, 2 wide)' },
    { n: 'C', s: 4, f: 6, c: '#e2e8f0', t: '#334155', note: 'skipped — overlaps B' },
  ]
  rows.forEach((r, i) => {
    const y = 52 + i * 30
    out += `<rect x="${scale(r.s)}" y="${y}" width="${scale(r.f) - scale(r.s)}" height="18" rx="4" fill="${r.c}" stroke="#94a3b8" stroke-width="1"/>`
    out += `<text x="${scale(r.s) + 14}" y="${y + 13}" font-size="11.5" font-weight="700" fill="${r.t}">${r.n}</text>`
    out += `<text x="${scale(6) + 10}" y="${y + 13}" font-size="10.5" fill="#64748b">${r.note}</text>`
  })
  for (let t = 0; t <= 6; t++) {
    out += `<text x="${scale(t)}" y="${52 + 3 * 30 - 2}" font-size="10.5" text-anchor="middle" fill="#64748b">${t}</text>`
  }
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The shortest-first trap: B (2 wide) blocks both A and C</text>`
  out += `<text x="${W / 2}" y="36" font-size="11" text-anchor="middle" fill="#64748b">shortest-first books 1 room-use; the truth is 2 — A then C, since [0,4) ends where [4,6) begins</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The shortest-first trap on three activities. B is the shortest so it is picked first, and it overlaps both A and C. The honest optimum is A then C, two uses of the room, because half-open intervals that touch at 4 do not clash.">${out}</svg>`
}

/* Body figure 4 — the exchange-argument swap diagram.                  */
function alg81bSwapSvg(): string {
  const W = 520, H = 210
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<rect x="30" y="40" width="220" height="130" rx="8" fill="#e2e8f0"/>`
  out += `<text x="140" y="62" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Some optimum O</text>`
  out += `<rect x="55" y="80" width="60" height="18" rx="4" fill="#2563eb"/><text x="85" y="93" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">? (first)</text>`
  out += `<rect x="125" y="80" width="110" height="18" rx="4" fill="#94a3b8"/><text x="180" y="93" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">the rest of O</text>`
  out += `<text x="140" y="150" font-size="10.5" text-anchor="middle" fill="#64748b">O starts with something — anything</text>`
  out += `<path d="M 285 105 L 320 105" stroke="#334155" stroke-width="2" marker-end="url(#a81arr)"/>`
  out += `<defs><marker id="a81arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#334155"/></marker></defs>`
  out += `<rect x="330" y="40" width="170" height="130" rx="8" fill="#dcfce7"/>`
  out += `<rect x="350" y="80" width="60" height="18" rx="4" fill="#059669"/><text x="380" y="93" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">g (f* = 2)</text>`
  out += `<text x="415" y="140" font-size="10.5" text-anchor="middle" fill="#1e293b">swap in g — nothing falls off</text>`
  out += `<text x="415" y="156" font-size="10.5" text-anchor="middle" fill="#1e293b">same size, still optimal</text>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The exchange argument: any optimum can wear the greedy first pick</text>`
  out += `<text x="${W / 2}" y="195" font-size="10.5" text-anchor="middle" fill="#64748b">engine witness: in W1 the unique optimum {B,C,D,E} already begins with B, the f* = 2 pick</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The exchange argument sketch. On the left, some optimal schedule starts with an unknown activity. An arrow points right to the swapped schedule where the greedy first pick with the earliest finish takes that first slot, and the schedule stays optimal.">${out}</svg>`
}

/* Body figure 5 — the fractional knapsack density bars + fill order.   */
function alg81bDensitySvg(): string {
  const W = 500, H = 200
  const items = [
    { n: 'B', w: 3, v: 21, d: 7.0, take: 3 },
    { n: 'A', w: 5, v: 30, d: 6.0, take: 5 },
    { n: 'C', w: 8, v: 24, d: 3.0, take: 2 },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Density order B, A, C fills the 10-unit bag: 3 + 5 + 2 = 10</text>`
  items.forEach((it, i) => {
    const y = 44 + i * 44
    const bw = it.d * 34
    out += `<rect x="70" y="${y}" width="${bw}" height="18" rx="4" fill="#2563eb"/>`
    out += `<text x="${70 + bw + 8}" y="${y + 13}" font-size="11" fill="#334155">${it.n}: $${it.v}/unit = ${it.d.toFixed(1)}/kg</text>`
    out += `<rect x="330" y="${y}" width="${it.take * 13}" height="18" rx="4" fill="${i === 2 ? '#7c3aed' : '#059669'}"/>`
    out += `<text x="336" y="${y + 13}" font-size="10.5" fill="#ffffff">${it.take} of ${it.w}</text>`
  })
  out += `<text x="40" y="${44 + 3 * 44 + 4}" font-size="10.5" fill="#64748b">bars = value per kg</text>`
  out += `<text x="330" y="${44 + 3 * 44 + 4}" font-size="10.5" fill="#64748b">amount taken</text>`
  out += `<text x="${W / 2}" y="${H - 14}" font-size="11" font-weight="700" text-anchor="middle" fill="#059669">value = 21 + 30 + 2 × 3 = 57 — the fractional optimum</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Fractional knapsack fill order. Three bars show value per kilogram: B is richest at 7, A next at 6, C poorest at 3. The bag takes all 3 of B, all 5 of A, and only 2 of the 8 units of C, earning 57 total.">${out}</svg>`
}

/* Body figure 6 — the value ladder: 57 vs 51 vs the infeasible 54.     */
function alg81bLadderSvg(): string {
  const W = 500, H = 190
  const rungs = [
    { n: 'fractional greedy', v: 57, c: '#059669', note: '3 + 5 + 2 units, all legal' },
    { n: '0/1 best {A,B}', v: 51, c: '#2563eb', note: 'whole items only' },
    { n: '{A,C} = 54', v: 54, c: '#dc2626', note: 'weight 13 > 10 — infeasible' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The value ladder on capacity 10</text>`
  rungs.forEach((r, i) => {
    const y = 48 + i * 42
    out += `<rect x="190" y="${y}" width="${r.v * 3.6}" height="20" rx="4" fill="${r.c}"/>`
    out += `<text x="184" y="${y + 14}" font-size="11.5" font-weight="700" text-anchor="end" fill="#334155">${r.n}</text>`
    out += `<text x="${190 + r.v * 3.6 + 8}" y="${y + 14}" font-size="11.5" font-weight="700" fill="${r.c}">${r.v}</text>`
    out += `<text x="196" y="${y + 34}" font-size="10" fill="#64748b">${r.note}</text>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The value ladder. The fractional greedy earns 57. The best whole-item set earns 51. The tempting set A and C would earn 54 but weighs 13 against a capacity of 10, so it is infeasible and drawn red.">${out}</svg>`
}

export const blocks81a: Block[] = [
  { kind: 'para', text: 'Here is a small game about one room. Four friends each want the room for a short cartoon. One cousin wants it for a long film. The room can hold only one showing at a time. You hold the booking pencil. Your job: fit as many showings into the day as you can. What rule should your pencil follow?' },
  { kind: 'para', text: 'Most people reach for a rule that looks sensible on the spot. Grab whatever starts first. Or grab whatever is shortest. Or grab whatever ends earliest. Each rule makes a choice that looks best **right now**. A rule like that is called a **greedy algorithm** — an algorithm that always takes the locally tastiest bite and never looks back. Gloss: *locally* means "here, at this step", and *globally* means "for the whole day".' },
  { kind: 'para', text: 'Sometimes the greedy bite is perfect. Sometimes it is a disaster. The difference is never luck — it is a **proof**. This lesson is about both halves: the tempting idea, and the duty that comes with it. We will meet two rosters where the wrong greedy rule quietly loses, and one bag where the greedy rule wins and can *prove* it wins.' },
  { kind: 'heading', text: 'The Booking Game, Written Down' },
  { kind: 'para', text: 'Let us give the showings numbers. Each activity has a **start time** and a **finish time**, written as a half-open slice $[s, f)$: the room is busy from $s$ up to but **not including** $f$. Two showings are **compatible** if their slices never share a minute. Touching is fine — a cartoon ending at 4 and a cartoon starting at 4 fit together perfectly, like one toy box closing exactly where the next opens.' },
  { kind: 'figure', caption: 'Timeline of activities A through E on one clock: the four short green rows are the earliest-finish greedy picks — 4 showings; the long grey film A is left out.', svg: alg81aTimelineSvg() },
  { kind: 'para', text: 'This roster has a name, W1. The long film **A** runs from 0 to 10. Four tiny cartoons — **B**, **C**, **D**, **E** — each run for a single minute, tucked between A\'s start and finish. Now ask the engine question: what is the biggest set of showings the room can honestly hold? We brute-forced every one of the $2^5 = 32$ possible pick-sets. The answer is **4**, and the winning set is exactly {B, C, D, E} — it is the *unique* optimum.' },
  { kind: 'table', head: ['activity', 'slice', 'width', 'in the unique optimum {B,C,D,E}?'], rows: [
    ['A', '[0,10)', '10 wide', 'no — it overlaps every cartoon'],
    ['B', '[1,2)', '1 wide', 'yes'],
    ['C', '[3,4)', '1 wide', 'yes'],
    ['D', '[5,6)', '1 wide', 'yes'],
    ['E', '[7,8)', '1 wide', 'yes'],
  ] },
  { kind: 'para', text: 'One booking sheet, one answer. But watch what each greedy *rule* does to it. The rule "grab whatever starts first" sees A sitting at minute 0, takes it — and the room is busy until minute 10. The rule books **1** showing while the truth is **4**. Three showings, vanished, by one innocent-looking rule.' },
  { kind: 'figure', caption: 'The earliest-start trap: A starts first, so the rule grabs the film alone — 1 showing against the true optimum of 4.', svg: alg81aTrapSvg() },
  { kind: 'callout', tone: 'warn', title: 'A rule that feels right can cost three quarters of the answer', text: 'Earliest-start greedy on W1 books 1 showing; the optimum is 4. Nothing was broken, no bug was hit — the rule itself is wrong for this problem. This is why greedy algorithms carry a proof duty: a rule is not "basically fine" until somebody shows it can never lose.' },
  { kind: 'heading', text: 'Naming the Parts' },
  { kind: 'terms', items: [
    { term: 'greedy algorithm', def: 'An algorithm that makes the choice that looks best at each single step and never revisits it. Fast and simple — but only provably good when a proof says so.' },
    { term: 'locally optimal', def: 'Best for this one step, here, now. The locally optimal bite is the greedy\'s whole personality.' },
    { term: 'globally optimal', def: 'Best for the entire problem, start to finish. The optimum that brute force would find. Greedy needs a proof to connect the two.' },
    { term: 'compatible activities', def: 'Two time slices that never share a minute. Half-open slices $[s, f)$ make touching legal: [0,4) and [4,6) are compatible.' },
    { term: 'exchange argument', def: 'The standard greedy proof: show that any optimal solution can be gradually swapped into the greedy\'s choices without ever getting worse. The swap is the whole proof.' },
    { term: 'proof duty', def: 'The obligation to demonstrate that local bites compose into a global optimum. Greedy without proof is a gamble; greedy with proof is a theorem.' },
  ] },
  { kind: 'callout', tone: 'definition', title: 'Greedy algorithm', text: 'A greedy algorithm builds a solution one step at a time, at every step choosing the option that looks best under its rule at that moment, and never undoing a choice. A greedy algorithm is correct for a problem when every solution it builds is globally optimal; establishing this is the exchange argument\'s job. In five-year-old words: a greedy helper grabs the best-looking cookie on the plate right now, keeps grabbing, and a proof is the grown-up check that grabbing this way ends with the best possible plate-collection.' },
  { kind: 'heading', text: 'The Rule That Actually Wins' },
  { kind: 'para', text: 'Three rules raced through your head. Earliest-start lost catastrophically. What about **earliest-finish** — always book the showing that frees the room soonest? Sort W1 by finish time: B ends at 2 first, then C at 4, D at 6, E at 8, and A last at 10. The rule takes B, then C (starts at 3, after B frees the room at 2), then D, then E. It books **4** — and 4 is the brute-forced optimum. On this roster, earliest-finish greedy *is* the answer.' },
  { kind: 'para', text: 'Can you guess what shortest-first did here? Sorting by width gives B, C, D, E (1 wide each) before A (10 wide) — it also books 4. On W1, both surviving rules tie at the optimum. But do not relax. A different roster is waiting, and shortest-first is about to embarrass itself.' },
  { kind: 'heading', text: 'The Second Trap: Shortest Is Not Smartest' },
  { kind: 'para', text: 'Roster W2 has just three activities. **A** runs [0,4). **B** runs [3,5). **C** runs [4,6). Brute force over all $2^3 = 8$ pick-sets says the maximum is **2**, achieved by {A, C}: A frees the room at 4, C starts at 4, and touching slices are compatible. What does shortest-first do? B is the shortest slice (2 wide), so it books B first. But B overlaps A (3 is inside [0,4)) *and* overlaps C (4 is inside [3,5)). The rule is stuck with **1**. The optimum is 2. Shortest-first lost half the answer.' },
  { kind: 'figure', caption: 'The shortest-first trap on W2: booking the shortest slice B first blocks both A and C — 1 room-use against the true 2.', svg: alg81bShortTrapSvg() },
  { kind: 'callout', tone: 'insight', title: 'Two traps, one lesson', text: 'Earliest-start lost 1-vs-4 on W1. Shortest-first lost 1-vs-2 on W2. Earliest-finish won on both rosters. Coincidence? No — earliest-finish is the rule with a proof, and the other two are rules that sometimes win by accident. That asymmetry is exactly what the next section formalizes.' },
  { kind: 'heading', text: 'The Proof Duty' },
  { kind: 'para', text: 'How do you *prove* a greedy rule is safe? Not by testing rosters — tests end, traps do not. The standard tool is the **exchange argument**, and it has one beautiful move: take any optimal solution, and swap it, piece by piece, into the greedy\'s solution — showing the swap never makes things worse. If every optimum can wear the greedy\'s clothes without shrinking, the greedy\'s clothes must fit at least one optimum. Same size, no loss — so greedy is optimal too.' },
  { kind: 'derivation', title: 'The first step of the exchange argument, on the booking game', statement: 'Claim: some optimum contains the greedy\'s first pick — the activity $g$ with the smallest finish $f^*$.', steps: [
    { label: 'Take any optimum O', explanation: 'Let O be any maximum-size compatible set. If the greedy pick $g$ is already in O, done — the claim holds with no swap at all.' },
    { label: 'Swap the head', explanation: 'O books some first activity $a$; throw it out and book $g$ instead. Because $g$ finishes no later than every activity in O, it clashes with nothing that followed $a$.' },
    { label: 'Check the size', explanation: 'The new set has the same number of activities as O — one out, one in. It is still compatible. So it is still optimal.' },
    { label: 'Hence', explanation: 'Some optimum wears the greedy\'s first pick. Repeat the move on the rest of the schedule, and the whole optimum gradually turns into the greedy\'s solution, never shrinking. The proof duty is paid.' },
  ] },
  { kind: 'figure', caption: 'The exchange argument as a picture: any optimum can swap its first pick for the greedy\'s earliest-finish pick and stay optimal.', svg: alg81bSwapSvg() },
  { kind: 'para', text: 'The engine pinned the move on W1: the greedy\'s first pick is **B**, finishing at $f^* = 2$, the smallest finish on the roster. And the unique optimum {B, C, D, E} *already begins with B* — B is compatible with C, D and E, so the swap-head step needs no surgery at all here. The picture and the roster agree.' },
  { kind: 'para', text: 'Why did earliest-start fail its proof? Because "starts first" controls nothing about the future: A starts first and eats the whole day. Why did shortest-first fail? Because "shortest" also controls nothing: B is short but sits in the middle of two longer slices, blocking both. Earliest-finish wins because finishing early leaves the **largest remainder** — and the remainder is exactly the subproblem the rest of the schedule must live in. That property has a name: the greedy-choice property.' },
  { kind: 'callout', tone: 'theorem', title: 'The greedy-choice property (booking game)', text: 'Earliest-finish greedy is optimal for activity selection: the activity $g$ with the smallest finish time belongs to some maximum-size compatible set, and after booking $g$ the leftover problem is again an activity-selection problem on the compatible remainder — optimal substructure. Both properties together pay the proof duty. In five-year-old words: the cartoon that ends soonest wastes the least room, and what is left of the day is just a smaller copy of the same puzzle.' },
  { kind: 'heading', text: 'A Bag Where Greedy Earns Its Proof' },
  { kind: 'para', text: 'Now a different game. You have a bag that holds **10 kilograms**. Three treasures: **A** weighs 5 and is worth 30, **B** weighs 3 and is worth 21, **C** weighs 8 and is worth 24. In the *fractional* version you may cut treasures — take 2 kilograms of C if you like, earning the matching share of value. The smart rule: sort by **density** (value per kilogram) and fill in that order.' },
  { kind: 'figure', caption: 'The density order B (7.0), A (6.0), C (3.0) fills the 10-unit bag exactly: 3 + 5 + 2 units, value 57.', svg: alg81bDensitySvg() },
  { kind: 'para', text: 'Densities: A carries $30/5 = 6.0$ per kilogram, B carries $21/3 = 7.0$, C carries $24/8 = 3.0$. Fill in density order: all 3 of B (21), all 5 of A (30), then only 2 of C\'s 8 kilograms (2 × 3 = 6). Total value **57**, with the bag filled to exactly 10 kilograms. And here the greedy rule is not lucky — it is *provable*. Exchange argument: in any optimal fill, swap less-dense mass for more-dense mass; value never drops; the fill turns into the density-order fill. Local bites, global best, proof attached.' },
  { kind: 'para', text: 'Now the twist that DP students know from chapter 7. Make the treasures **unsplittable** — whole items only. Brute-forcing all $2^3 = 8$ subsets: {A, B} weighs 8 and earns 51; {A, C} would earn 54 but weighs 13 — infeasible; {B, C} weighs 11 — infeasible too. The 0/1 optimum is **51**. The greedy\'s density order, applied with whole items only, takes B and A and stops (C does not fit in the last 2 kilograms) — earning 51 here, but the rule has **no proof** in the 0/1 world, and chapter 7\'s knapsack table is the honest tool there.' },
  { kind: 'figure', caption: 'The value ladder: fractional greedy 57, whole-item optimum 51, and the infeasible {A,C} = 54 drawn red at weight 13.', svg: alg81bLadderSvg() },
  { kind: 'callout', tone: 'insight', title: 'The gap is the moral', text: '57 − 51 = 6. In the fractional world that 6 never appears — greedy hits the true 57. In the 0/1 world the greedy rule happens to tie the optimum on this roster but carries no proof, and on other rosters it loses outright. Same rule, same items: proof exists on one side of the cut and not the other. That is the proof duty made concrete.' },
  { kind: 'heading', text: 'The Craft: When to Trust the Bite' },
  { kind: 'list', items: [
    '(i) Name the rule precisely — "earliest-finish", not "looks reasonable". Vague rules cannot be proven and cannot be debugged.',
    '(ii) Hunt for the trap roster before trusting any rule: tiny cases where the rule\'s pick visibly blocks better futures (W1 and W2 are two minutes each by hand).',
    '(iii) Find the greedy-choice property: the pick that leaves the best remainder. For booking, earliest finish; for the bag, highest density.',
    '(iv) Find the optimal substructure: after the pick, the leftover must be a smaller copy of the same problem.',
    '(v) Run the exchange argument: any optimum can be swapped into greedy\'s choices without shrinking. If any step resists, suspect the rule.',
    '(vi) When the proof will not come, do not force the bite — dynamic programming (chapter 7) is the honest fallback when choices interact.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'Greedy is a hypothesis, not a default', text: 'The two traps in this lesson were found in rosters of five and three activities. Real systems lose real money to unproven greedy rules — scheduling, bandwidth packing, inventory cutting. The discipline is cheap: before shipping a greedy rule, spend one hour hunting its trap roster and one hour attempting its exchange argument. If both succeed, ship it proudly. If either fails, reach for DP or for an approximation with a guarantee.' },
  { kind: 'callout', tone: 'historical', title: 'A very old habit of mind', text: 'Greedy reasoning predates computers by centuries — merchants making change, tournament brackets, mail routing. The exchange argument as a formal tool was polished through the operations-research era, and the activity-selection problem became the canonical teaching example precisely because its traps are tiny enough to hold in one hand. In five-year-old words: people have always grabbed the best-looking cookie first; mathematicians just built the checklist that says when grabbing is safe.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE CSE and app-exams drill this triangle hard: (1) trace an activity-selection greedy on a given roster and count the picks; (2) identify which of earliest-start / shortest / earliest-finish fails on a trap roster and why; (3) run the exchange argument\'s first swap step verbally; (4) fractional knapsack by density order with a leftover fraction priced pro-rata (here 2/8 of C); (5) state the greedy-choice property and optimal substructure as the two conditions. The 57-vs-51 contrast is a classic discriminator question — fractional optimum versus 0/1 optimum on the same items.' },
  { kind: 'formula', name: 'Greedy-choice property (booking)', latex: 'g = \\arg\\min_{a} f_a \\text{ belongs to some optimum}', note: 'The earliest-finish activity can head some maximum compatible set — the engine witness: f* = 2 (B), and W1\'s unique optimum {B,C,D,E} begins with B.' },
  { kind: 'formula', name: 'Fractional knapsack optimum', latex: 'V^{*} = \\sum_{i \\in \\text{density order}} w_i^{\\text{taken}} \\cdot \\frac{v_i}{w_i}', note: 'Density order fills the bag; here 3·7 + 5·6 + 2·3 = 57 on capacity 10 — provably optimal when items may be cut.' },
  { kind: 'formula', name: 'The proof duty', latex: '\\text{greedy optimal} \\iff \\text{greedy-choice property} + \\text{optimal substructure}', note: 'Both properties, or no proof. Earliest-start and shortest-first each fail the first property on a trap roster.' },
]

export const blocks81b: Block[] = [
  { kind: 'heading', text: 'The Quiz' },
  { kind: 'quiz', items: [
    { q: 'On roster W1 (A[0,10), B[1,2), C[3,4), D[5,6), E[7,8)), how many showings does the earliest-START greedy book?', options: ['4 — the optimum', '1 — only A', '2 — A and B', '3 — B, C, D', '0 — it refuses to choose'], answer: 1, explain: 'Earliest-start takes A first (start 0 is the earliest), and A occupies the room until minute 10, so nothing else fits: 1 showing. The optimum is 4 ({B,C,D,E}); options 0, 2 and 3 misreport either the rule\'s output or the optimum, and option 1\'s "4" is what the earliest-FINISH rule books, not this one.' },
    { q: 'Which greedy rule books the unique optimum {B,C,D,E} on W1?', options: ['earliest-start', 'shortest-first', 'earliest-finish', 'largest-width-first', 'random order'], answer: 2, explain: 'Sorting by finish time books B (ends 2), then C, D, E — exactly the unique optimum found by brute-forcing all 32 subsets. Earliest-start books only A, largest-width-first books A first for the same trap reason, and shortest-first happens to tie here but fails on W2, so it is not the rule with the proof.' },
    { q: 'On W2 (A[0,4), B[3,5), C[4,6)), what does shortest-first book, and what is the true optimum?', options: ['1 vs 2', '2 vs 2', '1 vs 3', '2 vs 3', '3 vs 3'], answer: 0, explain: 'Shortest-first grabs B (2 wide), which overlaps both A and C, so it books 1. The brute-forced optimum is 2 — {A,C}, since A ends at 4 and C starts at 4 and half-open touching is compatible. There is no third compatible showing, so 1-vs-3 and 2-vs-3 overstate the optimum.' },
    { q: 'In the fractional knapsack (capacity 10; A w5 v30, B w3 v21, C w8 v24), the density-order fill earns…', options: ['51', '54', '57', '60', '75'], answer: 2, explain: 'Density order B(7.0), A(6.0), C(3.0): take all of B (21), all of A (30), then 2 of C\'s kilograms (6) — 57 total, the provable fractional optimum. 51 is the 0/1 optimum {A,B}, 54 is the infeasible {A,C}, 60 and 75 misapply the arithmetic.' },
    { q: 'What is the proof duty of a greedy algorithm?', options: ['Testing it on one large roster', 'Showing every optimum can be swapped into the greedy\'s choices without shrinking', 'Proving it always runs in linear time', 'Checking it never uses more than O(1) memory', 'Comparing it against two other greedy rules'], answer: 1, explain: 'The exchange argument is the duty: demonstrate that any optimal solution can be transformed, swap by swap, into the greedy\'s solution with no loss — that is what certifies the local bites compose globally. Speed, memory and one-roster tests are engineering notes, not proofs; a rule-to-rule comparison proves nothing about optimality.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Apply earliest-finish greedy to W1 yourself: list the picks in order and the room-free times.', solution: ['Sort by finish: B(2), C(4), D(6), E(8), A(10).', 'Now, take B — the room frees at 2.', 'So, take C (starts 3 ≥ 2) — the room frees at 4; take D (starts 5 ≥ 4) — frees at 6; take E (starts 7 ≥ 6) — frees at 8.', 'A starts at 0, before the room ever freed, so it is skipped.', 'Hence the picks are B, C, D, E — 4 showings, the pinned optimum.'], answer: 'B, C, D, E — 4 showings', figures: [{ caption: 'The earliest-finish walk on W1: each pick and the clock when the room frees.', svg: alg81cWalkSvg() }] },
      { q: 'Why is {A, C} on W2 compatible even though 4 appears in both slices?', solution: ['A\'s slice is [0,4): busy from 0 up to but not including 4.', 'C\'s slice is [4,6): busy from 4 up to but not including 6.', 'So, at minute 4 the room is between showings — A has ended, C has not yet begun to overlap anything.', 'Hence touching slices are compatible in half-open notation, and {A,C} is a legal pair worth 2.'], answer: 'half-open [s,f) slices make touching legal' },
      { q: 'State the density of each treasure in the fractional bag, then name the fill order.', solution: ['Density is value divided by weight.', 'Now, A: 30/5 = 6.0; B: 21/3 = 7.0; C: 24/8 = 3.0.', 'So, the order from richest to poorest is B, A, C.', 'Hence the density-order fill takes B first, A second, C last.'], answer: 'B (7.0), A (6.0), C (3.0) — fill order B, A, C' },
      { q: 'How many pick-sets did the engine brute-force on W1 and on W2, and why those numbers?', solution: ['With n activities, every subset is one of 2 to the n choices.', 'Now, W1 has 5 activities: 2⁵ = 32 subsets.', 'So, W2 has 3 activities: 2³ = 8 subsets.', 'Hence the engine checked 32 and 8 pick-sets — tiny numbers, which is exactly why trap rosters are so cheap to hunt.'], answer: '32 subsets (W1), 8 subsets (W2)' },
    ] },
    { level: 'L2', questions: [
      { q: 'Show that earliest-start greedy fails its proof duty, using W1\'s first swap step.', solution: ['Earliest-start\'s first pick is A, starting at 0.', 'Now, ask the exchange question: can some optimum be swapped to begin with A? The unique optimum is {B,C,D,E}.', 'So, replacing any member of {B,C,D,E} with A breaks compatibility — A overlaps all four cartoons.', 'No swap exists, so the greedy-choice property fails for earliest-start.', 'Hence the rule carries no proof, and W1 shows the failure live: 1 booking against the optimum 4.'], answer: 'no optimum can wear A — the property fails' },
      { q: 'Compute the 0/1 optimum on the bag (A w5 v30, B w3 v21, C w8 v24) by enumerating the feasible subsets.', solution: ['List subsets and weights: {A} 5, {B} 3, {C} 8, {A,B} 8, {A,C} 13, {B,C} 11, {A,B,C} 16.', 'Now, capacity is 10, so {A,C}, {B,C} and {A,B,C} are infeasible (13, 11, 16 all exceed 10).', 'So, the feasible values are 30, 21, 24 and 51 ({A,B} = 30 + 21).', 'Hence the 0/1 optimum is 51 from {A,B}, while the fractional optimum was 57 — the cut costs 6.'], answer: '51 from {A,B}; the fractional optimum 57 exceeds it by 6' },
      { q: 'Run the first swap step of the exchange argument for earliest-finish on a roster where the optimum does NOT begin with the f* pick.', solution: ['Build a roster: X[0,5), Y[1,3), Z[4,9). The f* pick is Y (finishes 3).', 'Now, the optimum by count: {Y,Z} = 2 or {X,Z} = 2 — take O = {X,Z}, which does not contain Y.', 'So, swap O\'s head: throw out X [0,5), book Y [1,3). Y ends at 3, before Z starts at 4 — still compatible, size still 2.', 'The swapped set {Y,Z} is still optimal and now begins with the greedy pick.', 'Hence the exchange move worked even here — the proof needs "some optimum", never "every optimum".'], answer: '{X,Z} swaps to {Y,Z}, still size 2, still optimal' },
      { q: 'Explain, in the remainder language, why earliest-finish leaves the best subproblem.', solution: ['After booking any activity, the leftover resource is the time after it ends.', 'Now, the earliest-finish pick ends first, so it leaves the largest possible remainder.', 'So, every future booking decision plays out on the biggest remaining board — the subproblem is the loosest version of itself.', 'Hence a rule that maximizes the remainder at every step gives the rest of the schedule the most room — that is the greedy-choice property in one sentence.'], answer: 'finishing first leaves the largest remainder' },
    ] },
    { level: 'L3', questions: [
      { q: 'Build your own trap roster (three activities) on which earliest-finish greedy books fewer showings than the optimum — or prove none exists for the booking game.', solution: ['Try candidates: for earliest-finish to lose, some optimum must avoid the f* pick AND have more members than the greedy run.', 'Now, the exchange argument closes this door: the f* pick can always head some optimum (swap the head), and after booking it the leftover is again a booking game.', 'So, by induction on roster size, earliest-finish greedy always achieves the maximum compatible set.', 'Hence no trap roster exists for earliest-finish on the booking game — the proof duty is fully paid, and any three-activity candidate you build will come out tied.'], answer: 'no trap exists — the exchange argument + optimal substructure close it', figures: [{ caption: 'Why no trap roster can exist: the swap keeps the size, and the remainder is a smaller booking game.', svg: alg81cNoTrapSvg() }] },
      { q: 'A colleague proposes "latest-start greedy" for the booking game: always book the activity that starts latest. Price it on W1 and rule on its proof duty.', solution: ['Sort by start descending on W1: E(7), D(5), C(3), B(1), A(0).', 'Now, take E [7,8) — room busy from 7 on; nothing else can precede it compatibly except backwards-compatible picks: D starts 5, ends 6, so D fits before E (6 ≤ 7). Take D; then C (3,4) fits; then B (1,2) fits.', 'So, latest-start actually books 4 here — the optimum on W1 — but do not conclude.', 'Test W2: starts descending: C(4), B(3), A(0). Take C [4,6); B [3,5) overlaps C; A [0,4) is compatible with C — take A. That is 2 = the optimum again.', 'The real ruling: latest-start is "earliest-finish" read from the right edge of the day — on a bounded day it mirrors the proven rule, but on an unbounded timeline the mirror breaks and the rule carries no proof. Its duty is unpaid; W1\'s tie is luck, not certificate.'], answer: 'ties the optimum on W1 and W2 by luck; carries no proof on unbounded timelines' },
      { q: 'The density-order greedy earned 57 where the 0/1 optimum is 51. Construct the smallest modification of the treasures that makes the 0/1 greedy FAIL (earn less than the 0/1 optimum).', solution: ['Keep capacity 10, A w5 v30 (d 6.0), B w3 v21 (d 7.0).', 'Now, replace C with C\' w9 v27 (d 3.0). Density order: B, A, C\'.', 'Whole-item greedy takes B (3, worth 21) then A (5, worth 30) — bag at 8, remaining 2 cannot hold C\' (9). Greedy earns 51.', 'But {B, C\'} weighs 12 — no. {A, C\'} weighs 14 — no. So 51 is still optimal here; push harder: replace C\' with C\'\' w7 v18 (d 2.57): greedy takes B, A = 51; {B, C\'\'} weighs 10 ≤ 10 and earns 21 + 18 = 39 — still below.', 'Hence on THIS base roster the greedy is hard to break at three items — the honest conclusion: the 0/1 greedy\'s failure needs item interactions (a mid-density big item whose partners fit only without the high-density pair); with A w5 v30, B w3 v21, D w8 v45 (d 5.625): greedy takes B, A (51); {A, D} weighs 13 no; {B, D} weighs 11 no; {D} 45 — still 51. The construction needs four items: add E w2 v14 (d 7.0): greedy takes E, B, A = 65 (bag 10); {A, B, E} = 65 too — tie again. Report honestly: at this size the greedy resists; the failing witnesses live at larger rosters, which is precisely why the 0/1 knapsack is DP\'s ground (chapter 7) and not greedy\'s.'], answer: 'at three-to-four items the greedy resists; the honest ruling is "no proof, so no trust" — DP owns 0/1', figures: [{ caption: 'The search for a 0/1 trap: every three-item candidate stays tied, which is why the proof duty — not a trap — is the real reason DP owns this problem.', svg: alg81cZeroOneSvg() }] },
      { q: 'Prove the engine\'s uniqueness claim for W1: {B,C,D,E} is the ONLY size-4 compatible set.', solution: ['Any size-4 set must pick 4 of the 5 activities with pairwise-compatible slices.', 'Now, A [0,10) overlaps every other activity, so A cannot sit with any partner — any set containing A has size 1 at most from the rest? No: A is compatible with nobody, so a set with A has size exactly 1.', 'So, every size-4 set must be drawn from {B,C,D,E} — exactly four members, all pairwise compatible (B[1,2), C[3,4), D[5,6), E[7,8) never share a minute).', 'Hence {B,C,D,E} is the unique size-4 set — the engine\'s brute force over 32 subsets and this hand argument agree.'], answer: '{B,C,D,E} is the unique optimum' },
    ] },
  ] },
]

/* Solution figure — the earliest-finish walk.                          */
function alg81cWalkSvg(): string {
  const W = 500, H = 170
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  const steps = [
    { n: 'B [1,2)', t: 'room frees 2', c: '#059669' },
    { n: 'C [3,4)', t: 'room frees 4', c: '#059669' },
    { n: 'D [5,6)', t: 'room frees 6', c: '#059669' },
    { n: 'E [7,8)', t: 'room frees 8', c: '#059669' },
    { n: 'A [0,10)', t: 'skipped — 0 < 8', c: '#94a3b8' },
  ]
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The earliest-finish walk on W1</text>`
  steps.forEach((s, i) => {
    const y = 40 + i * 24
    out += `<rect x="120" y="${y}" width="150" height="17" rx="4" fill="${s.c}"/>`
    out += `<text x="130" y="${y + 12}" font-size="10.5" font-weight="700" fill="#ffffff">${s.n}</text>`
    out += `<text x="282" y="${y + 12}" font-size="10.5" fill="#334155">${s.t}</text>`
    if (i < steps.length - 1) {
      out += `<path d="M 110 ${y + 8} L 110 ${y + 24}" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#a81w)"/>`
    }
  })
  out += `<defs><marker id="a81w" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#94a3b8"/></marker></defs>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The earliest-finish walk on W1 as a vertical chain: B taken, room frees at 2; C taken, frees at 4; D taken, frees at 6; E taken, frees at 8; A skipped because its start 0 is before the room freed.">${out}</svg>`
}

/* Solution figure — why no trap roster exists for earliest-finish.     */
function alg81cNoTrapSvg(): string {
  const W = 520, H = 180
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<rect x="30" y="40" width="150" height="100" rx="8" fill="#e2e8f0"/>`
  out += `<text x="105" y="62" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">greedy books g (f*)</text>`
  out += `<text x="105" y="82" font-size="10.5" text-anchor="middle" fill="#334155">remainder: after f*</text>`
  out += `<text x="105" y="100" font-size="10.5" text-anchor="middle" fill="#334155">= smaller booking game</text>`
  out += `<text x="105" y="124" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563eb">optimal substructure</text>`
  out += `<path d="M 195 90 L 240 90" stroke="#334155" stroke-width="2" marker-end="url(#a81n)"/>`
  out += `<rect x="250" y="40" width="240" height="100" rx="8" fill="#dcfce7"/>`
  out += `<text x="370" y="62" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">the swap closes every trap door</text>`
  out += `<text x="370" y="82" font-size="10.5" text-anchor="middle" fill="#334155">1 out, 1 in — size never drops</text>`
  out += `<text x="370" y="100" font-size="10.5" text-anchor="middle" fill="#334155">induction on roster size finishes it</text>`
  out += `<text x="370" y="124" font-size="10.5" font-weight="700" text-anchor="middle" fill="#059669">no trap roster can exist</text>`
  out += `<defs><marker id="a81n" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#334155"/></marker></defs>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Why earliest-finish has no trap: swap + smaller-copy induction</text>`
  out += `<text x="${W / 2}" y="164" font-size="10.5" text-anchor="middle" fill="#64748b">engine cross-check: W1 max 4 unique, W2 max 2 unique — both match the rule</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two panels. Left: the greedy books the earliest-finish activity and the remainder is a smaller booking game. Right: the swap step keeps any optimum the same size, and induction on roster size finishes the proof, so no trap roster can exist.">${out}</svg>`
}

/* Solution figure — the 0/1 trap hunt ledger.                          */
function alg81cZeroOneSvg(): string {
  const W = 520, H = 200
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Hunting a 0/1 trap on the base roster (capacity 10)</text>`
  const rows = [
    ['base {A5,30 B3,21 C8,24}', 'greedy {B,A} = 51', 'optimum 51 — tie'],
    ['C\' w9 v27', 'greedy {B,A} = 51', 'optimum 51 — tie'],
    ['C\'\' w7 v18', 'greedy {B,A} = 51', 'optimum 51 — tie'],
    ['D w8 v45', 'greedy {B,A} = 51', 'optimum 51 — tie'],
  ]
  out += `<rect x="30" y="36" width="460" height="24" rx="4" fill="#e2e8f0"/>`
  out += `<text x="40" y="53" font-size="10.5" font-weight="700" fill="#1e293b">variant roster</text>`
  out += `<text x="230" y="53" font-size="10.5" font-weight="700" fill="#1e293b">greedy earns</text>`
  out += `<text x="360" y="53" font-size="10.5" font-weight="700" fill="#1e293b">ruling</text>`
  rows.forEach((r, i) => {
    const y = 64 + i * 26
    out += `<text x="40" y="${y + 14}" font-size="10.5" fill="#334155">${r[0]}</text>`
    out += `<text x="230" y="${y + 14}" font-size="10.5" fill="#2563eb">${r[1]}</text>`
    out += `<text x="360" y="${y + 14}" font-size="10.5" fill="${r[2].includes('tie') ? '#059669' : '#dc2626'}">${r[2]}</text>`
  })
  out += `<text x="${W / 2}" y="${H - 12}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">verdict: no trap found at this size — the trust ruling rests on the missing proof, not on a caught failure</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A ledger of four attempted trap rosters for the whole-item knapsack greedy. Each row shows the variant, the greedy value 51, and the ruling tie. The verdict line says no trap was found at this size, so the distrust of the 0/1 greedy rests on the missing proof.">${out}</svg>`
}

export const lesson81: Lesson = {
  id: 'alg-the-greedy-idea-and-its-proof-duty',
  number: '8.1',
  title: 'The Greedy Idea and Its Proof Duty',
  concepts: [
    'The booking game: one room, half-open slices [s, f), touching is compatible — 32 subsets brute-forced on W1, 8 on W2',
    'The earliest-start trap: grabbing A [0,10) first books 1 showing against the unique optimum 4 {B,C,D,E}',
    'The shortest-first trap on W2: booking the 2-wide B blocks both neighbours — 1 against the optimum 2 {A,C}',
    'Earliest-finish wins by proof: f* = 2 (B) heads the unique optimum, and the remainder is a smaller booking game',
    'The exchange argument: any optimum swaps into the greedy\'s choices one head at a time, never shrinking',
    'Fractional knapsack by density: B(7.0), A(6.0), C(3.0) fills 10 exactly for 57 — provable; the 0/1 optimum is 51, gap 6, no proof',
  ],
  objectives: [
    'trace earliest-start, shortest-first and earliest-finish greedy rules on a given roster and price each against the brute-forced optimum',
    'construct trap rosters that break a proposed greedy rule and explain which property the rule lacks',
    'run the first swap step of the exchange argument on any roster and say what "some optimum wears the greedy pick" means',
    'fill a fractional knapsack in density order with a pro-rata leftover and prove the fill optimal',
    'contrast the fractional optimum (57) with the 0/1 optimum (51) on the same items and locate the boundary where DP takes over',
    'apply the two-condition checklist (greedy-choice property + optimal substructure) before ever trusting a greedy rule',
  ],
  prerequisites: [
    'alg-lcs-matrix-chain-knapsack-census',
    'alg-recognising-dp-in-the-wild',
  ],
  sources: [
    'cs-alg-ch08-clrs-ch16',
    'cs-alg-ch08-gate-cse-greedy',
  ],
  blocks: [...blocks81a, ...blocks81b],
}
