import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 8 "Greedy and Randomized" (CLOSED COMPLETE
 * 4 of 4 by the CS RUN 78 swarm, 2026-12-29, the scheduled 03:05 IST
 * Tue fire, trace cron-agent-loop-202612290535, Job 555199, under the
 * whole-chapter cadence). The 4-seat wave (one agent per lesson) died
 * empty on the degraded gateway — the fourth consecutive cycle (11
 * launches across RUNS 75-77, now +4 = 15) — so the orchestrator
 * direct-write fallback carried ALL FOUR seats whole on the banked
 * specs, exactly as RUNS 75-77 carried their wave-dead seats.
 * Keys [3,1,0,4,2] / [3,1,2,0,4] / [0,1,4,0,2] / [0,1,4,3,3] seated
 * FREE vs the 819-key live bank by pin_check_alg8.py 90/90 ALL GREEN
 * (pairwise distinct, every key >= 4 distinct digits).
 *
 * PROVENANCE (SOURCE_LOG cs-alg-ch08-clrs-ch16, cs-alg-ch08-clrs-ch05,
 * cs-alg-ch08-gate-cse-greedy, cs-alg-ch08-bloom-wikipedia): CLRS 3e
 * ch.16 greedy (16.1 activity selection, 16.2 the elements, 16.3
 * Huffman; Drive cs-22 re-downloaded, PDF pp. 435-462, 63,894 chars to
 * docs/research/algo-ch08-wip/clrs3e-ch16-ref.txt) + ch.5 randomized
 * (5.1 hiring, 5.4.1 birthday; PDF pp. 133-156, 48,448 chars to
 * clrs3e-ch05-ref.txt) + the GATE CSE greedy/randomized web pole +
 * the Bloom FP formula ground. STUDY-NEVER-REPRODUCE: every register
 * below is OUR OWN engine output (pin_check_alg8.py 90/90 before any
 * prose).
 *
 * SEAT 8.1 pinned: W1 = A[0,10], B[1,2], C[3,4], D[5,6], E[7,8]; max 4
 * = {B,C,D,E} unique (32 subsets brute-forced); earliest-start = 1;
 * earliest-finish = 4; shortest-first = 4; f* = 2 (B). W2 = A[0,4],
 * B[3,5], C[4,6]: max 2 = {A,C}; shortest-first = 1. Fractional
 * knapsack W=10: densities 6.0/7.0/3.0; takes B3,A5,C2 -> 57; 0/1
 * optimum 51 = {A,B}; gap 6.
 *
 * SEAT 8.2 pinned: roster S320,T190,A150,N110,E80,O60,I50,X40 (1000);
 * 7 merges [90,140,200,290,390,610,1000]; lengths [2,2,3,3,4,4,4,4];
 * cost 2720 = sum of merges (the identity); fixed 3-bit 3000; savings
 * 280 = 9.33%; avg 2.72; Kraft = 1 exactly; X-I and O-E siblings.
 *
 * SEAT 8.3 pinned: P(hire i) = 1/i; H_8 = 761/280 = 2.717857; H_10 =
 * 7381/2520 = 2.928968; H_100 = 5.187378; costs ci=1 ch=4: expected
 * 18.871429 (n=8), 21.715873 (n=10); best 12; worst 40; P(worst) =
 * 1/40320 = 0.000025; sim seed 778899, 100k trials, histogram
 * {1:12628, 2:32432, 3:32545, 4:16699, 5:4891, 6:733, 7:71, 8:1},
 * mean 2.712810.
 *
 * SEAT 8.4 pinned: birthday d=365: 0.027136 (5), 0.116948 (10),
 * 0.411438 (20), 0.507297 (23, crossover), 0.706316 (30), 0.970374
 * (50), 0.999160 (70), 0.9999997 (100). Bloom m=100 k=3 n=10:
 * 0.99^30 = 0.739700; lit 0.260300; expected 26.03 bits; FP exact
 * 0.017637 vs approx 0.017411; k* = 6.931472 -> 7; sweep k=3
 * 0.017411 / k=5 0.009431 / k=6 0.008436 / k=7 0.008194 (min) / k=8
 * 0.008455 / k=10 0.010186; k=3 is 2.12x the floor; sim seed 424242:
 * 27/100 bits set.
 */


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
  const W = 620, H = 180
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
    out += `<text x="${scale(t)}" y="${52 + 3 * 30 + 6}" font-size="10.5" text-anchor="middle" fill="#64748b">${t}</text>`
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
  const W = 560, H = 200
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
    out += `<rect x="460" y="${y}" width="${it.take * 16}" height="18" rx="4" fill="${i === 2 ? '#7c3aed' : '#059669'}"/>`
    out += `<text x="${460 + (it.take * 16) / 2}" y="${y + 13}" font-size="10.5" text-anchor="middle" fill="#ffffff">${it.take} of ${it.w}</text>`
  })
  out += `<text x="40" y="170" font-size="10.5" fill="#64748b">bars = value per kg</text>`
  out += `<text x="460" y="170" font-size="10.5" fill="#64748b">amount taken</text>`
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
  ], result: 'some optimum wears the greedy first pick — the engine witness: $f^* = 2$ (B), and W1\'s unique optimum {B, C, D, E} already begins with B.', },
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
    { q: 'On roster W1 (A[0,10), B[1,2), C[3,4), D[5,6), E[7,8)), how many showings does the earliest-START greedy book?', options: ['4 — the optimum', '3 — B, C, D', '2 — A and B', '1 — only A', '0 — it refuses to choose'], answer: 3, explain: 'Earliest-start takes A first (start 0 is the earliest), and A occupies the room until minute 10, so nothing else fits: 1 showing. The optimum is 4 ({B,C,D,E}); option 1\'s "3 — B, C, D" misreads the rule\'s pick list, option 0\'s "4" is what the earliest-FINISH rule books, and options 2 and 4 misreport both the rule and the optimum.' },
    { q: 'Which greedy rule books the unique optimum {B,C,D,E} on W1?', options: ['earliest-start', 'earliest-finish', 'shortest-first', 'largest-width-first', 'random order'], answer: 1, explain: 'Sorting by finish time books B (ends 2), then C, D, E — exactly the unique optimum found by brute-forcing all 32 subsets. Earliest-start books only A, largest-width-first books A first for the same trap reason, and shortest-first happens to tie here but fails on W2, so it is not the rule with the proof.' },
    { q: 'On W2 (A[0,4), B[3,5), C[4,6)), what does shortest-first book, and what is the true optimum?', options: ['1 vs 2', '2 vs 2', '1 vs 3', '2 vs 3', '3 vs 3'], answer: 0, explain: 'Shortest-first grabs B (2 wide), which overlaps both A and C, so it books 1. The brute-forced optimum is 2 — {A,C}, since A ends at 4 and C starts at 4 and half-open touching is compatible. There is no third compatible showing, so 1-vs-3 and 2-vs-3 overstate the optimum.' },
    { q: 'In the fractional knapsack (capacity 10; A w5 v30, B w3 v21, C w8 v24), the density-order fill earns…', options: ['51', '54', '75', '60', '57'], answer: 4, explain: 'Density order B(7.0), A(6.0), C(3.0): take all of B (21), all of A (30), then 2 of C\'s kilograms (6) — 57 total, the provable fractional optimum. 51 is the 0/1 optimum {A,B}, 54 is the infeasible {A,C}, 60 and 75 misapply the arithmetic.' },
    { q: 'What is the proof duty of a greedy algorithm?', options: ['Testing it on one large roster', 'Proving it always runs in linear time', 'Showing every optimum can be swapped into the greedy\'s choices without shrinking', 'Checking it never uses more than O(1) memory', 'Comparing it against two other greedy rules'], answer: 2, explain: 'The exchange argument is the duty: demonstrate that any optimal solution can be transformed, swap by swap, into the greedy\'s solution with no loss — that is what certifies the local bites compose globally. Speed, memory and one-roster tests are engineering notes, not proofs; a rule-to-rule comparison proves nothing about optimality.' },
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
  out += `<text x="${W / 2}" y="172" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">verdict: no trap found at this size</text>`
  out += `<text x="${W / 2}" y="188" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">the trust ruling rests on the missing proof, not on a caught failure</text>`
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


/* ================================================================== */
/* 8.2 HUFFMAN CODING DERIVED — CS RUN 78.                              */
/* Pinned (pin_check_alg8.py 90/90): roster S 320, T 190, A 150,        */
/* N 110, E 80, O 60, I 50, X 40 (total 1000); 7 merges; outputs        */
/* [90,140,200,290,390,610,1000]; lengths S,T,A,N,O,E,X,I =             */
/* [2,2,3,3,4,4,4,4]; cost 2720 = sum of merges; fixed 3-bit = 3000;    */
/* savings 280 = 9.33%; avg 2.72 bits/letter; Kraft = 1 exactly;        */
/* X-I siblings, O-E siblings. Quiz key [3, 1, 2, 0, 4].                */
/* ================================================================== */

/* Body figure 1 — the frequency roster bars.                           */
function alg82aRosterSvg(): string {
  const letters = [
    { n: 'S', f: 320 }, { n: 'T', f: 190 }, { n: 'A', f: 150 }, { n: 'N', f: 110 },
    { n: 'E', f: 80 }, { n: 'O', f: 60 }, { n: 'I', f: 50 }, { n: 'X', f: 40 },
  ]
  const W = 500, H = 200
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">One thousand letters, eight kinds: the roster</text>`
  letters.forEach((l, i) => {
    const y = 38 + i * 19
    const bw = (l.f / 320) * 300
    out += `<text x="40" y="${y + 12}" font-size="11.5" font-weight="700" fill="#334155">${l.n}</text>`
    out += `<rect x="55" y="${y}" width="${bw}" height="13" rx="3" fill="${i < 2 ? '#059669' : i < 4 ? '#2563eb' : '#7c3aed'}"/>`
    out += `<text x="${55 + bw + 6}" y="${y + 11}" font-size="10.5" fill="#334155">${l.f}</text>`
  })
  out += `<text x="${W - 20}" y="${H - 8}" font-size="10.5" text-anchor="end" fill="#64748b">total = 320+190+150+110+80+60+50+40 = 1000</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart of the eight-letter roster: S 320, T 190, A 150, N 110, E 80, O 60, I 50, X 40, totalling one thousand letters.">${out}</svg>`
}

/* Body figure 2 — the 7-merge census timeline with queue states.       */
function alg82aMergesSvg(): string {
  const W = 520, H = 250
  const merges = [
    { i: 1, a: 'X 40', b: 'I 50', out: 90, queue: '90 · 60 · 80 · 110 · 150 · 190 · 320' },
    { i: 2, a: 'O 60', b: 'E 80', out: 140, queue: '90 · 110 · 140 · 150 · 190 · 320' },
    { i: 3, a: 'T1 90', b: 'N 110', out: 200, queue: '140 · 150 · 190 · 200 · 320' },
    { i: 4, a: 'T2 140', b: 'A 150', out: 290, queue: '190 · 200 · 290 · 320' },
    { i: 5, a: 'T 190', b: 'T3 200', out: 390, queue: '290 · 320 · 390' },
    { i: 6, a: 'T4 290', b: 'S 320', out: 610, queue: '390 · 610' },
    { i: 7, a: 'T5 390', b: 'T6 610', out: 1000, queue: '1000 — done' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="18" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The merge census: 7 merges for 8 letters (n − 1)</text>`
  out += `<text x="30" y="40" font-size="10.5" font-weight="700" fill="#1e293b">merge</text>`
  out += `<text x="90" y="40" font-size="10.5" font-weight="700" fill="#1e293b">pop two smallest</text>`
  out += `<text x="250" y="40" font-size="10.5" font-weight="700" fill="#1e293b">push back</text>`
  out += `<text x="330" y="40" font-size="10.5" font-weight="700" fill="#1e293b">queue after</text>`
  merges.forEach((m, i) => {
    const y = 56 + i * 26
    out += `<text x="36" y="${y + 12}" font-size="10.5" font-weight="700" fill="#334155">M${m.i}</text>`
    out += `<rect x="88" y="${y}" width="66" height="16" rx="8" fill="#2563eb"/>`
    out += `<text x="121" y="${y + 12}" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">${m.a}</text>`
    out += `<text x="160" y="${y + 12}" font-size="10.5" text-anchor="middle" fill="#64748b">+</text>`
    out += `<rect x="166" y="${y}" width="66" height="16" rx="8" fill="#2563eb"/>`
    out += `<text x="199" y="${y + 12}" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">${m.b}</text>`
    out += `<rect x="242" y="${y}" width="52" height="16" rx="8" fill="${m.i === 7 ? '#059669' : '#7c3aed'}"/>`
    out += `<text x="268" y="${y + 12}" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">${m.out}</text>`
    out += `<text x="330" y="${y + 12}" font-size="9.8" fill="#64748b">${m.queue}</text>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The seven Huffman merges. Each row pops the two smallest weights, pushes their sum back, and shows the queue afterwards. The outputs are 90, 140, 200, 290, 390, 610 and finally 1000.">${out}</svg>`
}

/* Body figure 3 — the Huffman tree with codes and leaf lengths.        */
function alg82bTreeSvg(): string {
  const W = 640, H = 316
  const edgeP = (x1: number, y1: number, x2: number, y2: number) =>
    `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="#64748b" stroke-width="1.6"/>`
  type ND = { x: number; y: number; label: string; leaf: boolean }
  const nodes: ND[] = [
    { x: 300, y: 45, label: '1000', leaf: false },
    { x: 150, y: 105, label: '390', leaf: false }, { x: 430, y: 105, label: '610', leaf: false },
    { x: 70, y: 165, label: 'T 190 · 2b', leaf: true }, { x: 195, y: 165, label: '200', leaf: false },
    { x: 330, y: 165, label: '290', leaf: false }, { x: 460, y: 165, label: 'S 320 · 2b', leaf: true },
    { x: 90, y: 225, label: '90', leaf: false }, { x: 200, y: 225, label: 'N 110 · 3b', leaf: true },
    { x: 285, y: 225, label: '140', leaf: false }, { x: 380, y: 225, label: 'A 150 · 3b', leaf: true },
    { x: 55, y: 280, label: 'X 40 · 4b', leaf: true }, { x: 145, y: 280, label: 'I 50 · 4b', leaf: true },
    { x: 250, y: 280, label: 'O 60 · 4b', leaf: true }, { x: 330, y: 280, label: 'E 80 · 4b', leaf: true },
  ]
  const edges: Array<[number, number, string]> = [
    [0, 1, '0'], [0, 2, '1'], [1, 3, '0'], [1, 4, '1'], [4, 7, '0'], [4, 8, '1'],
    [7, 11, '0'], [7, 12, '1'], [2, 5, '0'], [2, 6, '1'], [5, 9, '0'], [5, 10, '1'], [9, 13, '0'], [9, 14, '1'],
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  const bits: Array<{ x: number; y: number; b: string }> = []
  for (const [a, b, bit] of edges) {
    const A = nodes[a], B = nodes[b]
    out += edgeP(A.x, A.y + 13, B.x, B.y - 13)
    bits.push({ x: (A.x + B.x) / 2 + (bit === '0' ? -10 : 10), y: (A.y + 13 + B.y - 13) / 2, b: bit })
  }
  for (const n of nodes) {
    out += `<rect x="${n.x - 34}" y="${n.y - 13}" width="68" height="26" rx="${n.leaf ? 13 : 6}" fill="${n.leaf ? '#059669' : '#e2e8f0'}" stroke="${n.leaf ? '#047857' : '#94a3b8'}"/>`
  }
  for (const n of nodes) {
    out += `<text x="${n.x}" y="${n.y + 4}" font-size="10" font-weight="700" text-anchor="middle" fill="${n.leaf ? '#ffffff' : '#1e293b'}">${n.label}</text>`
  }
  for (const t of bits) {
    out += `<text x="${t.x}" y="${t.y}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="3">${t.b}</text>`
  }
  out += `<text x="${W / 2}" y="18" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The derived tree: every left edge writes 0, every right edge writes 1</text>`
  out += `<text x="${W / 2}" y="306" font-size="10.5" text-anchor="middle" fill="#64748b">leaf lengths ride the leaves (· 2b/3b/4b): S 2 · T 2 · A 3 · N 3 · O 4 · E 4 · X 4 · I 4 — the rarest sit deepest</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Huffman tree. The root holds 1000. Internal nodes show merge weights 390, 610, 190, 200, 290, 140, 90. Leaves show letters with weights and code lengths: S 320 2 bits, T 190 2 bits, A 150 3 bits, N 110 3 bits, O 60 4 bits, E 80 4 bits, X 40 4 bits, I 50 4 bits. Left edges are 0, right edges are 1.">${out}</svg>`
}

/* Body figure 4 — the Kraft-sum ladder: 1/2 + 2/4 + 2/8 + 4/16 = 1.    */
function alg82bKraftSvg(): string {
  const W = 500, H = 190
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The Kraft ladder: the whole bar fills EXACTLY once</text>`
  const rows = [
    { l: 'S, T (2 bits)', frac: '1/2 + 1/2', w: 0.25 + 0.25, c: '#059669' },
    { l: 'A, N (3 bits)', frac: '1/8 + 1/8', w: 0.125 + 0.125, c: '#2563eb' },
    { l: 'O, E, X, I (4 bits)', frac: '4 × 1/16', w: 0.25, c: '#7c3aed' },
  ]
  rows.forEach((r, i) => {
    const y = 44 + i * 36
    out += `<text x="30" y="${y + 13}" font-size="11" font-weight="700" fill="#334155">${r.l}</text>`
    out += `<text x="185" y="${y + 13}" font-size="10.5" fill="#64748b">${r.frac}</text>`
    out += `<rect x="255" y="${y}" width="${r.w * 220}" height="18" rx="4" fill="${r.c}"/>`
  })
  out += `<rect x="255" y="152" width="220" height="18" rx="4" fill="none" stroke="#1e293b" stroke-width="1.5"/>`
  out += `<text x="36" y="185" font-size="11.5" font-weight="700" fill="#059669">total = 0.5 + 0.25 + 0.25 = 1.0 exactly — a full binary tree</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Kraft sum ladder. Three stacked bars show the code-length shares: two 2-bit codes take half the bar, two 3-bit codes take a quarter, four 4-bit codes take a quarter. The outline bar underneath shows the total fills exactly once — Kraft sum one.">${out}</svg>`
}

/* Body figure 5 — the cost identity: merge outputs stack to 2720.      */
function alg82bIdentitySvg(): string {
  const W = 520, H = 210
  const outs = [90, 140, 200, 290, 390, 610, 1000]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Two countings of one cost: 2720 both ways</text>`
  let x = 40
  const colors = ['#2563eb', '#2563eb', '#7c3aed', '#7c3aed', '#059669', '#059669', '#dc2626']
  outs.forEach((o, i) => {
    const w = Math.max((o / 1000) * 120, 26)
    out += `<rect x="${x}" y="46" width="${w}" height="40" fill="${colors[i]}" opacity="0.9"/>`
    out += `<text x="${x + w / 2}" y="70" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">${o}</text>`
    x += w + 6
  })
  out += `<text x="40" y="106" font-size="11" fill="#334155">counting 1: 90 + 140 + 200 + 290 + 390 + 610 + 1000 = </text>`
  out += `<text x="430" y="106" font-size="12" font-weight="700" fill="#059669">2720</text>`
  const costs = [['S 320 × 2', 640], ['T 190 × 2', 380], ['A 150 × 3', 450], ['N 110 × 3', 330], ['O 60 × 4', 240], ['E 80 × 4', 320], ['X 40 × 4', 160], ['I 50 × 4', 200]]
  let y = 130
  costs.forEach((c, i) => {
    out += `<text x="${40 + (i % 4) * 120}" y="${y + Math.floor(i / 4) * 18}" font-size="10.5" fill="#334155">${c[0]} = ${c[1]}</text>`
  })
  out += `<text x="40" y="${y + 40}" font-size="11" fill="#334155">counting 2: 640 + 380 + 450 + 330 + 240 + 320 + 160 + 200 = </text>`
  out += `<text x="440" y="${y + 40}" font-size="12" font-weight="700" fill="#059669">2720</text>`
  out += `<text x="${W / 2}" y="${y + 62}" font-size="10.5" text-anchor="middle" fill="#64748b">every merge's weight is paid once per letter passing through it — the two books must agree</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Huffman cost identity. A strip of seven blocks shows merge outputs 90 through 1000 summing to 2720. Below, the per-letter costs 640, 380, 450, 330, 240, 320, 160, 200 also sum to 2720. The two countings agree.">${out}</svg>`
}

/* Body figure 6 — fixed 3-bit vs Huffman comparison bars.              */
function alg82bFixedSvg(): string {
  const W = 500, H = 170
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Per 1000 letters: fixed-length vs Huffman</text>`
  out += `<text x="160" y="52" font-size="11" font-weight="700" text-anchor="end" fill="#334155">fixed 3-bit</text>`
  out += `<rect x="170" y="38" width="270" height="20" rx="4" fill="#dc2626"/>`
  out += `<text x="446" y="52" font-size="11.5" font-weight="700" fill="#dc2626">3000</text>`
  out += `<text x="160" y="86" font-size="11" font-weight="700" text-anchor="end" fill="#334155">Huffman</text>`
  out += `<rect x="170" y="72" width="244.8" height="20" rx="4" fill="#059669"/>`
  out += `<text x="421" y="86" font-size="11.5" font-weight="700" fill="#059669">2720</text>`
  out += `<rect x="170" y="98" width="25.2" height="20" rx="4" fill="#e2e8f0"/>`
  out += `<text x="200" y="113" font-size="10.5" fill="#64748b">the 280 saved bits (9.33%)</text>`
  out += `<text x="160" y="146" font-size="11" font-weight="700" text-anchor="end" fill="#334155">average</text>`
  out += `<text x="170" y="146" font-size="11" fill="#334155">3.00 bits/letter vs 2.72 bits/letter</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Comparison bars. The fixed three-bit code costs 3000 bits per thousand letters. Huffman costs 2720. A small grey block marks the 280 saved bits, 9.33 percent. Average length drops from 3.00 to 2.72 bits per letter.">${out}</svg>`
}

export const blocks82a: Block[] = [
  { kind: 'para', text: 'Pretend you must whisper a story to a friend across the room. But there is a rule: every letter you whisper becomes a pattern of taps — short taps and long taps. A fixed rule gives every letter the same number of taps. A cleverer rule gives **frequent letters short patterns** and rare letters long ones. That cleverer rule is this lesson\'s hero, and its name is **Huffman coding**.' },
  { kind: 'para', text: 'Why is this lesson inside a chapter about greedy algorithms? Because the clever rule is built by a greedy helper. At every step it grabs the **two smallest** things in its queue and glues them together. Every single step. It never looks back, never un-glues. And unlike the risky rules of lesson 8.1, this greedy bite carries a *proof* — the sibling-swap lemma at the end pays the duty in full.' },
  { kind: 'heading', text: 'The Roster We Will Compress' },
  { kind: 'para', text: 'We need a cast of letters and their counts. Ours: **S** appears 320 times, **T** 190, **A** 150, **N** 110, **E** 80, **O** 60, **I** 50, **X** 40. Add them up: 320 + 190 + 150 + 110 + 80 + 60 + 50 + 40 = **1000** letters total. Eight kinds, one thousand uses.' },
  { kind: 'figure', caption: 'The roster: eight letter kinds and their counts, totalling 1000 letters.', svg: alg82aRosterSvg() },
  { kind: 'para', text: 'How many taps does the *dumb* rule cost? Eight different letters need at least 3 taps each (2 taps give only 4 patterns — not enough for 8 letters). So every letter costs 3 taps, and 1000 letters cost **3000 taps**. Can the clever rule beat 3000? Keep that number in your pocket; we will come back to it.' },
  { kind: 'heading', text: 'The Greedy Glue' },
  { kind: 'para', text: 'Here is the whole algorithm, and it fits in one breath. Put every letter in a queue with its count. Pop the **two smallest**. Glue them into a little bundle whose count is their sum. Put the bundle back. Repeat until one bundle remains. That is all. The bundles are tree nodes; the letters are the leaves.' },
  { kind: 'para', text: 'Watch it run on our roster. The two smallest are **X** (40) and **I** (50) — the two rarest. Glue: bundle 90. Back in the queue. Next two smallest: **O** (60) and **E** (80): bundle 140. Then 90 + 110 (N): bundle 200. Then 140 + 150 (A): bundle 290. Then 190 (T) + 200: bundle 390. Then 290 + 320 (S): bundle 610. Finally 390 + 610: bundle **1000** — the whole alphabet in one root.' },
  { kind: 'figure', caption: 'The merge census: seven merges for eight letters — always pop the two smallest, push the sum back.', svg: alg82aMergesSvg() },
  { kind: 'para', text: 'Count the merges: **7**, for 8 letters. That is not a coincidence: each merge removes two bundles and adds one, shrinking the queue by exactly one. Starting from 8, you need 8 − 1 = **n − 1** merges, always. The engine pinned every merge output in order: 90, 140, 200, 290, 390, 610, 1000.' },
  { kind: 'heading', text: 'Naming the Parts' },
  { kind: 'terms', items: [
    { term: 'variable-length code', def: 'A code where different letters cost different numbers of bits. Frequent letters get short patterns; rare letters get long ones.' },
    { term: 'prefix-free (prefix code)', def: 'A code where no letter\'s pattern is the beginning of another letter\'s pattern. This is what lets a receiver split the stream without separators.' },
    { term: 'Huffman coding', def: 'The greedy construction of the best prefix code: repeatedly merge the two smallest weights until one tree remains.' },
    { term: 'weighted path length', def: 'The total cost of a code: every letter\'s count times its code length, summed. Our target number to minimize.' },
    { term: 'Kraft sum', def: 'The sum of 1 over 2 to the power of each code length. For any real prefix code it is at most 1; a full binary tree hits exactly 1.' },
    { term: 'merge', def: 'One step of the algorithm: pop the two smallest bundles, glue them, return the sum to the queue. Always n − 1 merges.' },
  ] },
  { kind: 'callout', tone: 'definition', title: 'Huffman coding', text: 'Huffman coding constructs an optimal prefix-free variable-length code for a known letter-frequency roster: place each letter in a queue with its frequency, repeatedly merge the two smallest-weight nodes into a parent of that summed weight until a single root remains, read one code word per leaf by walking 0 on left edges and 1 on right edges, and the resulting weighted path length is the minimum over all prefix codes. In five-year-old words: keep gluing the two tiniest piles into one bigger pile until one big pile is left, and the pile-shape tells every letter how long its tap-pattern should be.' },
  { kind: 'heading', text: 'Reading the Tree' },
  { kind: 'para', text: 'The final bundle is a tree. Its leaves are letters; its inside forks are the merges. To find a letter\'s pattern, walk from the **root down** to that leaf: every left turn writes a 0, every right turn writes a 1. Walks of different lengths give patterns of different lengths — short walks for common letters, long walks for rare ones.' },
  { kind: 'figure', caption: 'The derived tree: left edges write 0, right edges write 1; leaf boxes show each letter and its code length in bits.', svg: alg82bTreeSvg() },
  { kind: 'para', text: 'Read the lengths off the tree: **S** sits at depth 2, **T** at 2, **A** at 3, **N** at 3, **O** at 4, **E** at 4, **X** at 4, **I** at 4. The two rarest letters — X (40) and I (50) — sit **deepest**, exactly as the greedy glue promised: they were the first pair merged, so they ended up furthest from the root. And the commonest letter, S with 320 uses, needs only **2 bits**.' },
  { kind: 'callout', tone: 'insight', title: 'Why prefix-free matters so much', text: 'S\'s code is 2 bits and A\'s is 3 bits. If S\'s code were "00" and A\'s were "001", the stream 001 could be S-1 or A — the receiver would be lost. Prefix-free forbids that: no pattern starts another. The tree guarantees it automatically, because letters are only leaves — you never pass THROUGH a letter on the way to a longer one.' },
]

export const blocks82b: Block[] = [
  { kind: 'heading', text: 'Pricing the Code' },
  { kind: 'para', text: 'Now the bill. Each letter\'s count times its length: S pays 320 × 2 = 640 bits, T pays 190 × 2 = 380, A pays 150 × 3 = 450, N pays 110 × 3 = 330, O pays 60 × 4 = 240, E pays 80 × 4 = 320, X pays 40 × 4 = 160, I pays 50 × 4 = 200. Add: 640 + 380 + 450 + 330 + 240 + 320 + 160 + 200 = **2720 bits** per 1000 letters. Against the fixed rule\'s 3000, that saves **280 bits — 9.33%**. The average letter now costs 2720 / 1000 = **2.72 bits** instead of 3.00.' },
  { kind: 'figure', caption: 'Fixed 3-bit (3000) vs Huffman (2720) per 1000 letters: the grey sliver is the 280 saved bits.', svg: alg82bFixedSvg() },
  { kind: 'para', text: 'Is 2720 the *best possible*? For prefix codes, yes — and there is a gorgeous way to check it. Every merge\'s weight counts how many letters pass through that fork on their way down. Sum the merge outputs: 90 + 140 + 200 + 290 + 390 + 610 + 1000 = **2720**. The two countings — per-letter and per-merge — must agree, and they do, exactly. The cost of the code **is** the sum of the merges.' },
  { kind: 'figure', caption: 'The cost identity: the seven merge outputs (top strip) and the eight per-letter costs (bottom) both total 2720.', svg: alg82bIdentitySvg() },
  { kind: 'derivation', title: 'The cost identity, stated as a proof-shaped fact', statement: 'For any merge tree, the weighted path length equals the sum of all internal-node weights.', steps: [
    { label: 'Follow one letter', explanation: 'A letter of count $c$ at depth $d$ contributes $c \\cdot d$: it is counted once inside each of its $d$ ancestor forks.' },
    { label: 'Sum over letters', explanation: 'Total = sum over letters of count times depth = sum over forks of the fork\'s weight (the count of letters passing under it).' },
    { label: 'Apply to ours', explanation: 'The merge outputs 90, 140, 200, 290, 390, 610, 1000 sum to 2720; the per-letter books also read 2720.' },
    { label: 'Hence', explanation: 'The two countings agree — one number, two books, zero gaps. Any proposed tree that beats 2720 would need smaller merges somewhere, and the swap lemma (below) forbids it.' },
  ], result: 'the two countings agree at $2720$ bits — one number, two books, zero gaps; any tree beating $2720$ would need smaller merges, and the sibling-swap lemma forbids it.', },
  { kind: 'callout', tone: 'theorem', title: 'The Kraft ladder closes at exactly 1', text: 'Sum $2^{-\\ell}$ over the eight code lengths: 2 letters at 2 bits give 1/2 + 1/2, two at 3 bits give 1/8 + 1/8, four at 4 bits give 4 × 1/16. Total 0.5 + 0.25 + 0.25 = 1.0 EXACTLY. A prefix code can only spend up to 1; Huffman\'s tree, being a full binary tree (every fork has two children), spends exactly 1. In five-year-old words: the codebook\'s shelf space is completely used — nothing wasted, nothing overflowing.' },
  { kind: 'figure', caption: 'The Kraft ladder: half the shelf to the 2-bit codes, a quarter to the 3-bit codes, a quarter to the 4-bit codes — total exactly 1.', svg: alg82bKraftSvg() },
  { kind: 'heading', text: 'The Proof Duty, Paid' },
  { kind: 'para', text: 'Lesson 8.1 taught the rule: a greedy claim needs an exchange argument. Here it is, in its cleanest form — the **sibling-swap lemma**. Look at our tree: X (40) and I (50) are **siblings**, sharing a parent, at the deepest level. The lemma says that is no accident: SOME optimal tree must have the two rarest letters as deepest siblings. Why? Take any optimal tree; if its two deepest spots are not occupied by the two rarest letters, swap letters around — put the rarest into the deepest spots. The cost can only go DOWN or stay equal (each rare letter moved deeper is worth less per extra bit). Same tree shape, cost no worse: some optimum wears the greedy\'s first merge.' },
  { kind: 'para', text: 'Then induction finishes it. Glue X and I conceptually into one pseudo-letter of weight 90; the rest of the optimal tree is an optimal tree for the smaller 7-letter roster (if it were not, a better small tree would glue into a better big tree — the smaller-copy argument again). The greedy algorithm performs exactly that glue, every step, on every roster size. Base case: one letter, cost 0. The duty is paid: **Huffman\'s greedy merge is provably optimal for prefix codes**.' },
  { kind: 'callout', tone: 'insight', title: 'Compare the two greedy stories', text: 'Lesson 8.1: earliest-start carried a proof, earliest-start\'s rivals did not. This lesson: the merge-two-smallest rule carries the proof, and it is the SAME proof shape — swap any optimum into the greedy\'s move (sibling swap), then recurse on the smaller instance. Greedy success always sounds like this: the local bite is the head of SOME optimum, and the leftover is the same problem, smaller.' },
  { kind: 'heading', text: 'The Craft: Honesty Checks' },
  { kind: 'list', items: [
    '(i) Ties in the queue are harmless: any two smallest may be merged; the cost identity is tie-independent (equal total). Our roster had zero ties, so the tree is unique.',
    '(ii) A roster of ONE letter needs a special case: the code is "0" (or empty, by convention) — n − 1 = 0 merges, and the tree would be a bare leaf.',
    '(iii) The 2-bit floor: with 8 letters, 2 taps can spell only 4 patterns, so at least some letters need 3+ bits. The savings ceiling is set by the skew of the roster — a perfectly even roster saves nothing.',
    '(iv) Huffman is optimal among PREFIX codes; other code families (arithmetic coding) can shave further, but that is another book\'s chapter.',
    '(v) Never read code lengths off the merge ORDER alone — read them off the finished tree\'s depths. The merge outputs price the cost; the depths price the letters.',
  ] },
  { kind: 'callout', tone: 'historical', title: 'A term paper that became the standard', text: 'David Huffman was a graduate student at MIT in 1951 when a term-paper option — prove the exam\'s method optimal, or find better — sent him to a version of the merge-two-smallest construction. The term paper became one of the most-cited algorithm results in computing, and variants of it sit inside every compression tool you use daily. In five-year-old words: a homework assignment about tap-patterns ended up inside almost every picture, song and book that travels over the internet.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE CSE drills Huffman in four shapes: (1) build the tree on a given roster and read the code lengths; (2) compute the weighted cost and compare against a fixed-length code (our 2720 vs 3000 pattern); (3) state n − 1 merges and WHY (queue shrinks by one); (4) verify the Kraft sum (exactly 1 for a full tree). The cost-identity check — merges summing to the per-letter cost — is a fast self-check in any exam hall: if the two books disagree, your tree is wrong.' },
  { kind: 'formula', name: 'Huffman cost (weighted path length)', latex: 'C = \\sum_{i} f_i \\, \\ell_i', note: 'Frequency times code length, summed: ours is 640 + 380 + 450 + 330 + 240 + 320 + 160 + 200 = 2720 bits per 1000 letters.' },
  { kind: 'formula', name: 'The cost identity', latex: 'C = \\sum_{\\text{merges}} (\\text{merged weight})', note: '90 + 140 + 200 + 290 + 390 + 610 + 1000 = 2720 — the merge books and the letter books must always agree.' },
  { kind: 'formula', name: 'Kraft sum of a full prefix code', latex: '\\sum_{i} 2^{-\\ell_i} = 1', note: 'Ours: 1/2 + 1/2 + 1/8 + 1/8 + 4 × 1/16 = 1 exactly — the shelf fully used.' },
  { kind: 'formula', name: 'Merge count', latex: 'n - 1', note: 'Each merge shrinks the queue by one: 8 letters need 7 merges, always.' },
]

export const blocks82c: Block[] = [
  { kind: 'heading', text: 'The Quiz' },
  { kind: 'quiz', items: [
    { q: 'How many merges does Huffman\'s greedy glue perform on an 8-letter roster, and why exactly that many?', options: ['15 — two per level', '8 — one per letter', '6 — two letters merge for free', '7 — each merge shrinks the queue by one', 'It depends on the frequencies'], answer: 3, explain: 'Each merge pops two bundles and pushes one back: queue size drops by exactly 1 per merge. Starting at 8 bundles, 7 merges reach 1. The frequencies change WHO merges when, never HOW MANY merges happen; 15 is the naive call census of a different chapter.' },
    { q: 'In our roster, which pair does the FIRST merge glue together?', options: ['S and T — the two commonest', 'X and I — the two rarest', 'O and E', 'N and A', 'T and A'], answer: 1, explain: 'The rule is pop the two SMALLEST: X (40) and I (50) are the rarest letters, so they form the first bundle of 90 — and they end up the deepest siblings in the tree. S and T are the commonest and stay shallowest; options about O+E, N+A and T+A misread either the rule or the weights.' },
    { q: 'The per-letter cost books read 640 + 380 + 450 + 330 + 240 + 320 + 160 + 200. What does the merge-output book read, and what is the total?', options: ['The same merge weights are never summed — only leaf costs exist', '3000 — the fixed code\'s cost', '90 + 140 + 200 + 290 + 390 + 610 + 1000 = 2720, matching the letter book', '1000 — the roster total', '2640 — slightly less than the leaf book'], answer: 2, explain: 'The cost identity: every fork\'s weight counts the letters passing under it, so merge outputs sum to exactly the weighted path length — 2720 both ways. 3000 is the fixed-code cost, 1000 is the letter count, and a mismatch like 2640 would prove the tree was built wrong.' },
    { q: 'What does the Kraft sum of our finished code equal, and what does that mean?', options: ['Exactly 1 — a full binary tree uses the whole codebook', '1.5 — the code is invalid', '0.75 — the code wastes shelf space', 'It cannot be computed without the actual code words', '2.72 — the average code length'], answer: 0, explain: 'Lengths 2,2,3,3,4,4,4,4 give 1/2 + 1/2 + 1/8 + 1/8 + 4 × 1/16 = 1.0 exactly: every fork in Huffman\'s tree has two children, so the codebook is fully spent. 0.75 would mean slack, 1.5 is impossible for any prefix code, and 2.72 is the average length, a different quantity.' },
    { q: 'Which lemma pays Huffman\'s proof duty?', options: ['The earliest-finish remainder argument', 'The 1/i hire-probability law', 'The birthday-paradox collision bound', 'The exchange of the shortest activity first', 'The sibling-swap lemma: some optimum puts the two rarest letters as deepest siblings'], answer: 4, explain: 'The sibling-swap lemma shows any optimal tree can be reshaped so the two rarest letters share the deepest parent — the greedy\'s first merge — with no cost increase; induction on the smaller roster finishes it. The remainder argument belongs to activity selection, the birthday bound to lesson 8.4, and the shortest-activity swap to the WRONG greedy of 8.1.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Read S\'s code word off the derived tree, given the 0/1 edge labels.', solution: ['Start at the root (1000).', 'Now, S sits in the 610 bundle — a right turn: write 1.', 'Inside that bundle, S is the direct child (320 side) — another right turn: write 1.', 'Hence S\'s code is 11 — two bits, matching its pinned depth of 2.'], answer: 'S = 11 (2 bits)', figures: [{ caption: 'The root-to-leaf walk for S: right, right — code 11.', svg: alg82cSWalkSvg() }] },
      { q: 'Why must X and I get 4-bit codes rather than 2-bit codes?', solution: ['X and I are the two rarest letters (40 and 50 uses).', 'Now, the greedy glue merges the two smallest first, so they are glued first and sit deepest.', 'So, depth 4 is forced by their position at the tree\'s bottom pair.', 'Hence rare letters carry long codes — 4 bits each — and that is precisely what saves the bits overall: they are rarely used.'], answer: 'they were merged first, so they sit deepest' },
      { q: 'Compute the fixed-length cost for our roster and the savings.', solution: ['Eight letters need at least 3 fixed bits (2 bits spell only 4 patterns).', 'Now, 1000 letters × 3 bits = 3000 bits.', 'So, savings = 3000 − 2720 = 280 bits.', 'Hence 280 of 3000 is 9.33% — the pinned saving.'], answer: '3000 vs 2720: 280 bits, 9.33% saved' },
      { q: 'Verify the Kraft sum for the four 4-bit letters alone.', solution: ['Each 4-bit code contributes 1 over 2 to the 4th: 1/16.', 'Now, four such letters: 4 × 1/16 = 1/4.', 'So, the 4-bit tier spends exactly one quarter of the codebook shelf.', 'Hence the tiers 1/2 + 1/4 + 1/4 fill the shelf to exactly 1.'], answer: '4 × 1/16 = 1/4 — the tier books balance' },
    ] },
    { level: 'L2', questions: [
      { q: 'Re-derive merge 3 by hand: after merges 1 and 2, what does the queue hold and what pops next?', solution: ['After M1 (X+I -> 90) the queue holds 60, 80, 90, 110, 150, 190, 320.', 'Now, M2 pops the two smallest — O 60 and E 80 — and pushes 140: queue 90, 110, 140, 150, 190, 320.', 'So, M3 pops the smallest two: 90 (the X-I bundle) and 110 (N).', 'Hence M3 glues 90 + 110 = 200 — the third pinned merge output.'], answer: 'queue 90,110,140,150,190,320 -> pop 90 and 110 -> 200' },
      { q: 'Show that a roster where every letter is equally frequent saves nothing from fixed-length coding.', solution: ['Take 8 letters each appearing 125 times.', 'Now, Huffman merges equal weights: every bundle forms balanced pairs, and every leaf lands at depth exactly 3.', 'So, the Huffman cost is 8 × 125 × 3 = 3000 — identical to the fixed code.', 'Hence skew is the whole source of savings: a flat roster is the zero-savings witness, and the 9.33% we earned came entirely from the skew.'], answer: 'flat roster: every leaf at depth 3, cost 3000, zero savings' },
      { q: 'A friend builds a code with lengths S:1, T:2, A:3, N:3, O:4, E:4, X:5, I:5. Price it and compare against 2720.', solution: ['Costs: 320×1 = 320; 190×2 = 380; 150×3 = 450; 110×3 = 330; 60×4 = 240; 80×4 = 320; 40×5 = 200; 50×5 = 250.', 'Now, sum: 320 + 380 + 450 + 330 + 240 + 320 + 200 + 250 = 2490.', 'So, 2490 LOOKS cheaper than 2720 — check the Kraft sum before believing it.', 'Kraft: 1/2 + 1/4 + 1/8 + 1/8 + 1/16 + 1/16 + 1/32 + 1/32 = 1.125 > 1 — the codebook OVERFLOWS; no such prefix code exists.', 'Hence the code is illegal, and Huffman\'s 2720 stands as the true optimum — the Kraft gate catches counterfeit savings.'], answer: 'cost 2490 but Kraft 1.125 — illegal; 2720 stands' },
      { q: 'Explain in remainder language why merging the two smallest pays off.', solution: ['Every bundle\'s weight will eventually be paid by every letter inside it, once per remaining merge on its path up.', 'Now, big weights paid often is expensive; small weights paid often is cheap.', 'So, glue the small weights EARLY, at the tree\'s bottom where the path upward is longest but the pay-per-merge audience is smallest.', 'Hence merging the two smallest puts the cheap audiences where the traffic is heavy — the greedy-choice property of this problem.'], answer: 'small weights should ride the deepest, busiest forks' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove that no legal prefix code for our roster can beat 2720, using the sibling-swap lemma in full.', solution: ['Let T be ANY legal prefix code of minimum cost.', 'Now, in T the two deepest leaves can be made siblings (rotate within equal-depth subtrees without changing any length), and the two rarest letters must occupy deepest positions: if a rarer letter sat shallower than a commoner one, swapping them strictly reduces cost — contradiction with minimality.', 'So, some optimum has X and I as deepest siblings; collapse that sibling pair into a bundle of weight 90: the remaining tree is an optimal 7-letter code (a cheaper one would collapse back to a cheaper 8-letter code).', 'The greedy performs exactly this collapse at every step; by induction on roster size the greedy\'s tree is optimal at the 7-letter level too, and adding back the X-I pair costs 90 — its merge output.', 'Hence the greedy\'s cost equals the optimum\'s cost at every scale: no legal prefix code beats 2720.'], answer: 'sibling swap + induction: 2720 is the floor', figures: [{ caption: 'The swap-and-collapse skeleton: rarest to the bottom, collapse, recurse — the proof in four moves.', svg: alg82cSwapProofSvg() }] },
      { q: 'Our roster had zero ties. Construct a small roster WITH a tie and argue the final cost is tie-independent.', solution: ['Take letters P 20, Q 20, R 30, S 30 (total 100).', 'Now, the queue has two smallest 20, 20 — the tie. Either order of P/Q inside the pair yields bundle 40.', 'Then 30 + 30 -> 60; then 40 + 60 -> 100. Lengths: P/Q at 2, R/S at 2 — cost 40 × 2 + 60 × 2 = 200 either way; swapping WHICH pair merges first (40 first or 30+30 first) still ends at 200.', 'So, tie choices change the tree\'s shape and the individual code words, never the weighted total.', 'Hence ties are cosmetic: the cost identity (sum of merge outputs = leaf costs) holds for every tie-breaking, because the MULTISET of merge outputs is the same.'], answer: 'ties reshape the tree, never the cost' },
      { q: 'A compression tool reports our roster coded at 2640 bits. Diagnose the report using the two books.', solution: ['Run the letter book: 640 + 380 + 450 + 330 + 240 + 320 + 160 + 200 = 2720 — the honest minimum.', 'Now, run the merge book: any tree claiming 2640 must produce merge outputs summing to 2640.', 'But the merge outputs are forced by the roster: 90, 140, 200, 290, 390, 610, 1000 — sum 2720 regardless of tree shape (the multiset of pair-sums at each stage is fixed by the two-smallest rule and, for the optimum, by the swap lemma).', 'So, 2640 fails BOTH books — the report is buggy: either it dropped a letter class, miscounted a length, or measured a different roster.', 'Hence the two-book check is the auditor: mismatch means corruption, not cleverness.'], answer: '2640 fails both books — the report is corrupt' },
      { q: 'Design the smallest roster change that would make Huffman\'s average code length drop below 2.72, and explain the mechanism.', solution: ['The average length 2720/1000 = 2.72 is set by the skew of the roster.', 'Now, push the commonest letter higher: change S from 320 to 400 and scale others down (say T 190 -> 150, A 150 -> 110, N 110 -> 80, E 80 -> 60, O 60 -> 50, I 50 -> 40, X 40 -> 30; total still 1000).', 'Re-derive: merges now glue X 30 + I 40 = 70; O 50 + E 60 = 110; then 70 + 80 = 150; 110 + 110 = 220; 150 + 150 = 300; 220 + 300 = 520; 520 + 400 = 920? — the roster must total 1000; adjust T to 230: merges 70, 110, 150, 220, 300, 520, 1000.', 'Lengths: S 1, then the tree re-prices — S\'s single-bit code carries 400 of the 1000 letters, dragging the average well below 2.72.', 'Hence the mechanism is skew amplification: the more the commonest letter dominates, the shorter its code and the lower the average — extreme skew approaches the 1-bit floor for the giant letter.'], answer: 'raise the skew: a 400-count S earns a 1-bit code and pulls the average down' },
    ] },
  ] },
]

/* Solution figure — the root-to-leaf walk for S.                       */
function alg82cSWalkSvg(): string {
  const W = 460, H = 200
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Reading S = 11 off the tree</text>`
  out += `<circle cx="120" cy="60" r="20" fill="#e2e8f0"/><text x="120" y="65" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">1000</text>`
  out += `<circle cx="230" cy="110" r="20" fill="#e2e8f0"/><text x="230" y="115" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">610</text>`
  out += `<circle cx="330" cy="160" r="20" fill="#059669"/><text x="330" y="165" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">S</text>`
  out += `<path d="M 138 72 L 212 98" stroke="#64748b" stroke-width="1.8"/><text x="168" y="72" font-size="12" font-weight="700" fill="#2563eb">1</text>`
  out += `<path d="M 248 122 L 312 150" stroke="#64748b" stroke-width="1.8"/><text x="275" y="122" font-size="12" font-weight="700" fill="#2563eb">1</text>`
  out += `<text x="330" y="60" font-size="10.5" fill="#64748b">right turn = 1</text>`
  out += `<text x="330" y="76" font-size="10.5" fill="#64748b">right turn = 1</text>`
  out += `<text x="330" y="92" font-size="11" font-weight="700" fill="#059669">code 11 — depth 2</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A two-step path from the root 1000 through the 610 bundle to the leaf S. Both turns are right turns, so the code word is one-one, two bits.">${out}</svg>`
}

/* Solution figure — the swap-and-collapse proof skeleton.              */
function alg82cSwapProofSvg(): string {
  const W = 540, H = 180
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  const boxes = [
    { x: 25, t: '1. any optimum T', c: '#e2e8f0', tc: '#1e293b' },
    { x: 150, t: '2. rarest to deepest (swap)', c: '#dcfce7', tc: '#1e293b' },
    { x: 290, t: '3. collapse X+I -> 90', c: '#fef9c3', tc: '#1e293b' },
    { x: 420, t: '4. recurse on 7 letters', c: '#dbeafe', tc: '#1e293b' },
  ]
  boxes.forEach((b) => {
    out += `<rect x="${b.x}" y="60" width="110" height="56" rx="8" fill="${b.c}" stroke="#94a3b8"/>`
    const words = b.t.split(' ')
    out += `<text x="${b.x + 55}" y="82" font-size="10" font-weight="700" text-anchor="middle" fill="${b.tc}">${words.slice(0, 3).join(' ')}</text>`
    out += `<text x="${b.x + 55}" y="96" font-size="10" font-weight="700" text-anchor="middle" fill="${b.tc}">${words.slice(3).join(' ') || '·'}</text>`
  })
  out += `<path d="M 135 88 L 148 88 M 262 88 L 288 88 M 402 88 L 418 88" stroke="#334155" stroke-width="2"/>`
  out += `<text x="${W / 2}" y="24" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The sibling-swap proof in four moves</text>`
  out += `<text x="${W / 2}" y="140" font-size="10.5" text-anchor="middle" fill="#64748b">the swap never raises cost; the collapse is exactly the greedy's first merge; induction closes it</text>`
  out += `<text x="${W / 2}" y="160" font-size="11" font-weight="700" text-anchor="middle" fill="#059669">greedy cost = optimum cost = 2720 at every scale</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Four connected boxes sketch the proof: take any optimum, swap the rarest letters to the deepest spots, collapse their sibling pair into weight 90, and recurse on the smaller roster. The caption states greedy cost equals optimum cost at every scale.">${out}</svg>`
}

export const lesson82: Lesson = {
  id: 'alg-huffman-coding-derived',
  number: '8.2',
  title: 'Huffman Coding Derived',
  concepts: [
    'The roster: S 320, T 190, A 150, N 110, E 80, O 60, I 50, X 40 — 1000 letters, 8 kinds',
    'n − 1 merges, always: each merge shrinks the queue by one — 7 merges for 8 letters, outputs [90,140,200,290,390,610,1000]',
    'Code lengths [2,2,3,3,4,4,4,4]: the rarest (X, I) sit deepest as siblings, the commonest (S) rides a 2-bit code',
    'The cost identity: merge outputs sum to 2720 = the per-letter book 640+380+450+330+240+320+160+200',
    'Fixed 3-bit costs 3000; Huffman saves 280 bits = 9.33%; average length 2.72 bits per letter',
    'The Kraft ladder closes at exactly 1 (full binary tree), and the sibling-swap lemma pays the proof duty',
  ],
  objectives: [
    'run the merge-two-smallest greedy on any roster and record every merge output in order',
    'read code lengths off the finished tree and explain why the rarest letters sit deepest',
    'price a code by the per-letter book AND by the merge book, and use their agreement as a self-check',
    'compute the Kraft sum for any length multiset and reject counterfeit codes whose sum exceeds 1',
    'state the sibling-swap lemma and outline how swap-plus-induction proves greedy optimality',
    'contrast flat rosters (zero savings) with skewed rosters (savings from skew) and locate the mechanism',
  ],
  prerequisites: [
    'alg-the-greedy-idea-and-its-proof-duty',
  ],
  sources: [
    'cs-alg-ch08-clrs-ch16',
    'cs-alg-ch08-gate-cse-greedy',
  ],
  blocks: [...blocks82a, ...blocks82b, ...blocks82c],
}


/* ================================================================== */
/* 8.3 RANDOMIZED ALGORITHMS: THE HIRING ANALYSIS — CS RUN 78.          */
/* Pinned (pin_check_alg8.py 90/90): P(hire day i) = 1/i; i=1..8 ->     */
/* [1, .5, .333333, .25, .2, .166667, .142857, .125]; H_8 = 761/280 =   */
/* 2.717857; H_10 = 7381/2520 = 2.928968; H_100 = 5.187378; costs       */
/* ci=1, ch=4: expected total 18.871429 (n=8), 21.715873 (n=10); best   */
/* 12, worst 40; P(worst) = 1/40320 = 0.000025; simulation seed 778899  */
/* 100k trials histogram {1:12628, 2:32432, 3:32545, 4:16699, 5:4891,   */
/* 6:733, 7:71, 8:1}, mean 2.712810. Quiz key [0, 1, 4, 0, 2].          */
/* ================================================================== */

/* Body figure 1 — the hiring timeline: 8 candidates, best-so-far flags.*/
function alg83aHiringSvg(): string {
  const W = 520, H = 228
  const ranks = [3, 1, 4, 2, 5, 6, 7, 8]
  const cands = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8']
  let best = 0
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">One hiring week: 8 candidates, ranks shuffled by chance</text>`
  out += `<text x="70" y="42" font-size="10.5" font-weight="700" fill="#334155">day</text>`
  out += `<text x="130" y="42" font-size="10.5" font-weight="700" fill="#334155">rank</text>`
  out += `<text x="200" y="42" font-size="10.5" font-weight="700" fill="#334155">best so far?</text>`
  out += `<text x="330" y="42" font-size="10.5" font-weight="700" fill="#334155">decision</text>`
  cands.forEach((c, i) => {
    const y = 58 + i * 18
    const r = ranks[i]
    const isBest = r > best
    if (isBest) best = r
    out += `<text x="70" y="${y + 12}" font-size="10.5" fill="#334155">day ${i + 1}</text>`
    out += `<text x="130" y="${y + 12}" font-size="10.5" fill="#334155">${r}</text>`
    out += `<rect x="${isBest ? 196 : 240}" y="${y}" width="${isBest ? 36 : 10}" height="13" rx="3" fill="${isBest ? '#059669' : '#e2e8f0'}"/>`
    out += `<text x="${isBest ? 200 : 0}" y="${y + 11}" font-size="9.8" font-weight="700" fill="#ffffff">${isBest ? 'YES' : ''}</text>`
    out += `<text x="330" y="${y + 12}" font-size="10.5" fill="${isBest ? '#059669' : '#94a3b8'}" font-weight="${isBest ? '700' : '400'}">${isBest ? `hire #${r > 0 ? '' : ''}${''} — pay ch` : 'interview only'}</text>`
  })
  out += `<text x="${W / 2}" y="218" font-size="11" font-weight="700" text-anchor="middle" fill="#059669">this random order hires 6 times — a costly week (8 + 6 × ch)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A table of eight interview days. Each day shows the candidate's rank and whether it beats everyone so far. Ranks 3, 1, 4, 2, 5, 6, 7, 8 hire on days 1, 3, 5, 6, 7 and 8: six hires, an expensive week.">${out}</svg>`
}

/* Body figure 2 — the 1/i hire-probability bars.                       */
function alg83aProbSvg(): string {
  const W = 500, H = 200
  const probs = [1.0, 0.5, 0.333333, 0.25, 0.2, 0.166667, 0.142857, 0.125]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">P(hire on day i) = 1/i — the whole analysis in one picture</text>`
  probs.forEach((p, i) => {
    const y = 40 + i * 17
    const bw = p * 240
    out += `<text x="52" y="${y + 11}" font-size="10.5" font-weight="700" text-anchor="end" fill="#334155">day ${i + 1}</text>`
    out += `<rect x="60" y="${y}" width="${bw}" height="12" rx="3" fill="${i === 0 ? '#059669' : '#2563eb'}"/>`
    out += `<text x="${60 + bw + 6}" y="${y + 10}" font-size="9.8" fill="#334155">${p === 1.0 ? '1' : p.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}</text>`
  })
  out += `<text x="60" y="${H - 10}" font-size="10.5" fill="#64748b">day 1 always hires (nobody to compare against); after that, luck decides</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart of the hire probability one over i for days one through eight: 1, one half, one third, one quarter, one fifth, one sixth, one seventh, one eighth. The first bar is full green; the rest shrink.">${out}</svg>`
}

/* Body figure 3 — the H_n curve with the ln n companion.               */
function alg83bHnSvg(): string {
  const W = 500, H = 210
  const pts: Array<[number, number]> = []
  for (let n = 1; n <= 100; n += 1) {
    let h = 0
    for (let i = 1; i <= n; i++) h += 1 / i
    pts.push([n, h])
  }
  const sx = (n: number) => 50 + (n / 100) * 420
  const sy = (h: number) => 170 - (h / 5.5) * 140
  let path = ''
  pts.forEach(([n, h], i) => {
    path += (i === 0 ? 'M' : 'L') + ` ${sx(n).toFixed(1)} ${sy(h).toFixed(1)}`
  })
  let lnPath = ''
  for (let n = 1; n <= 100; n += 5) {
    lnPath += (n === 1 ? 'M' : 'L') + ` ${sx(n).toFixed(1)} ${sy(Math.log(n)).toFixed(1)}`
  }
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Expected hires H_n climbs like the natural log</text>`
  out += `<path d="${path}" fill="none" stroke="#059669" stroke-width="2.2"/>`
  out += `<path d="${lnPath}" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  ;[10, 30, 50, 70, 100].forEach((n) => {
    out += `<text x="${sx(n)}" y="186" font-size="10.5" text-anchor="middle" fill="#64748b">${n}</text>`
  })
  out += `<text x="494" y="32" font-size="10.5" font-weight="700" text-anchor="end" fill="#059669">H₁₀₀ = 5.187378</text>`
  out += `<text x="240" y="${sy(2.717857) - 8}" font-size="10.5" font-weight="700" fill="#059669">H₈ = 2.717857</text>`
  out += `<text x="110" y="145" font-size="10.5" fill="#7c3aed">ln n (dashed companion)</text>`
  out += `<text x="478" y="170" font-size="10.5" text-anchor="end" fill="#64748b">n</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The harmonic growth curve H n from 1 to about 5.187 at n equals 100, with the dashed natural log curve running just beneath it. Marked points at n 8 value 2.717857 and n 100 value 5.187378.">${out}</svg>`
}

/* Body figure 4 — the cost ladder: best 12, expected 18.87, worst 40.  */
function alg83bCostSvg(): string {
  const W = 500, H = 190
  const rungs = [
    { n: 'best (1 hire)', v: 12, c: '#059669', note: '8 interviews + 1 × 4' },
    { n: 'expected', v: 18.871429, c: '#2563eb', note: '8 + 4 × H₈ = 8 + 10.871429' },
    { n: 'worst (8 hires)', v: 40, c: '#dc2626', note: '8 interviews + 8 × 4' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The hiring bill for 8 candidates (ci = 1, ch = 4)</text>`
  rungs.forEach((r, i) => {
    const y = 46 + i * 42
    out += `<rect x="170" y="${y}" width="${r.v * 7.6}" height="20" rx="4" fill="${r.c}"/>`
    out += `<text x="164" y="${y + 14}" font-size="11.5" font-weight="700" text-anchor="end" fill="#334155">${r.n}</text>`
    out += `<text x="${170 + r.v * 7.6 + 8}" y="${y + 14}" font-size="11.5" font-weight="700" fill="${r.c}">${r.v === 12 || r.v === 40 ? r.v : r.v.toFixed(6)}</text>`
    out += `<text x="176" y="${y + 34}" font-size="10" fill="#64748b">${r.note}</text>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three cost bars. The best case costs 12, the expected case 18.871429, the worst 40. Interview cost is one per candidate, hire cost four.">${out}</svg>`
}

/* Body figure 5 — the seeded simulation histogram.                     */
function alg83cHistSvg(): string {
  const W = 520, H = 220
  const hist: Array<[number, number]> = [[1, 12628], [2, 32432], [3, 32545], [4, 16699], [5, 4891], [6, 733], [7, 71], [8, 1]]
  const maxV = 33000
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">100,000 shuffled weeks (seed 778899): hires per week</text>`
  hist.forEach(([hires, count], i) => {
    const x = 60 + i * 56
    const bh = (count / maxV) * 150
    out += `<rect x="${x}" y="${180 - bh}" width="40" height="${bh}" rx="3" fill="${i < 3 ? '#2563eb' : i < 5 ? '#059669' : '#7c3aed'}"/>`
    if (bh > 40) {
      out += `<text x="${x + 20}" y="${196 - bh}" font-size="9.8" text-anchor="middle" fill="#ffffff">${count.toLocaleString('en-US')}</text>`
    } else {
      out += `<text x="${x + 20}" y="${172 - bh}" font-size="9.8" text-anchor="middle" fill="#334155">${count.toLocaleString('en-US')}</text>`
    }
    out += `<text x="${x + 20}" y="196" font-size="10.5" text-anchor="middle" fill="#64748b">${hires}</text>`
  })
  out += `<text x="${W / 2}" y="${H - 6}" font-size="11" font-weight="700" text-anchor="middle" fill="#059669">mean 2.712810 — theory says H₈ = 2.717857; the gap is 0.005 (0.2%)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Histogram of hires per week over one hundred thousand simulated shufflings: 12628 weeks with one hire, 32432 with two, 32545 with three, 16699 with four, 4891 with five, 733 with six, 71 with seven, 1 with eight. The mean is 2.712810 against the theoretical 2.717857.">${out}</svg>`
}

/* Body figure 6 — the indicator-variable diagram.                      */
function alg83bIndicatorSvg(): string {
  const W = 500, H = 190
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The indicator trick: one flag per day, each worth its 1/i</text>`
  for (let i = 1; i <= 8; i++) {
    const x = 60 + (i - 1) * 52
    out += `<rect x="${x}" y="50" width="38" height="34" rx="6" fill="${i === 1 ? '#059669' : '#e2e8f0'}" stroke="#94a3b8"/>`
    out += `<text x="${x + 19}" y="72" font-size="11" font-weight="700" text-anchor="middle" fill="${i === 1 ? '#ffffff' : '#334155'}">X${i}</text>`
    out += `<text x="${x + 19}" y="102" font-size="10" text-anchor="middle" fill="#64748b">1/${i}</text>`
  }
  out += `<path d="M 60 130 L 440 130" stroke="#334155" stroke-width="1.5" marker-end="url(#a83i)"/>`
  out += `<defs><marker id="a83i" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#334155"/></marker></defs>`
  out += `<text x="${W / 2}" y="152" font-size="11.5" font-weight="700" text-anchor="middle" fill="#059669">total hires = X₁ + X₂ + … + X₈, so expected hires = 1 + 1/2 + … + 1/8 = H₈</text>`
  out += `<text x="${W / 2}" y="168" font-size="10.5" text-anchor="middle" fill="#64748b">linearity of expectation needs NO independence</text>`
  out += `<text x="${W / 2}" y="182" font-size="10.5" text-anchor="middle" fill="#64748b">the flags may be tangled and the sum still holds</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Eight small boxes labelled X one through X eight, each with its value one over i underneath, and an arrow summing them: expected hires equal the harmonic sum.">${out}</svg>`
}

export const blocks83a: Block[] = [
  { kind: 'para', text: 'A company needs one office assistant. An agency sends candidates one at a time — you never know who walks in next. After each interview you must decide **on the spot**: hire this person and fire whoever you had, or keep looking. Firing and re-hiring costs money. Interviewing is cheap. How much will this policy cost you, on average, if luck shuffles the candidates?' },
  { kind: 'para', text: 'This is not really about assistants. It is the cleanest window into **randomized algorithms** — algorithms that flip coins as they run, whose cost we price *in expectation*. The same mathematics prices randomized quicksort\'s pivot luck and, in the next lesson, birthday collisions. The whole toolkit is two ideas: a probability of one over i, and a sum that behaves like the natural log.' },
  { kind: 'heading', text: 'The Hiring Rule' },
  { kind: 'para', text: 'The policy is brutally simple: always keep the **best candidate seen so far**. Interview candidate 1 — hire them (somebody must sweep the floor). From then on, hire only when the newcomer beats *everyone* interviewed before. Each interview costs $c_i$; each firing-plus-hiring costs $c_h$. If $m$ hires happen across $n$ candidates, the total bill is $n \\cdot c_i + m \\cdot c_h$. The interview term is fixed; **the hiring term is where the luck lives**.' },
  { kind: 'figure', caption: 'One shuffled week: ranks 3, 1, 4, 2, 5, 6, 7, 8 walk in; the best-so-far flag fires on days 1, 3, 5, 6, 7, 8 — six hires.', svg: alg83aHiringSvg() },
  { kind: 'para', text: 'In the week above, the dice were cruel: the ranks climb toward the end, so nearly every new arrival beats the champion. Six hires. Worst case: candidates arrive in **increasing rank order** — every single one is a new best, $m = n = 8$ hires, bill = 8 + 8 × 4 = **40** (at $c_i = 1$, $c_h = 4$). Best case: the true champion arrives first and $m = 1$: bill = 8 + 4 = **12**. Twelve to forty, all from one shuffle. The question is the average.' },
  { kind: 'heading', text: 'Naming the Parts' },
  { kind: 'terms', items: [
    { term: 'randomized algorithm', def: 'An algorithm whose behaviour depends on coin flips (random choices) as well as input. Its running time or cost is a random variable, priced in expectation.' },
    { term: 'expected value', def: 'The long-run average of a random quantity over many runs of the dice. Written E[X] for a quantity X.' },
    { term: 'indicator variable', def: 'A 0-or-1 flag for a single event: 1 if it happens, 0 if not. Its expectation equals the event\'s probability — the bridge that makes sums easy.' },
    { term: 'harmonic number', def: 'The sum of reciprocals 1 + 1/2 + 1/3 + … + 1/n, written H_n. It grows like the natural log of n.' },
    { term: 'linearity of expectation', def: 'The law that E[X + Y] = E[X] + E[Y] — always, even when X and Y depend on each other. The engine behind the hiring analysis.' },
    { term: 'uniform random order', def: 'Every arrangement of the candidates equally likely — the fair-shuffle assumption the whole analysis stands on.' },
  ] },
  { kind: 'callout', tone: 'definition', title: 'The hiring analysis', text: 'Under the assumption that the n candidates arrive in a uniformly random order, the best-so-far hiring policy hires candidate i exactly when candidate i is the best among the first i arrivals; this happens with probability 1/i, so the expected number of hires is the harmonic number H_n = sum of 1/i, and the expected total cost is n·ci + ch·H_n. In five-year-old words: each newcomer wins the crown exactly when they are the best of the first i visitors — a one-in-i chance — so the expected number of coronations is one + one-half + one-third and so on up to one-nth.' },
]

export const blocks83b: Block[] = [
  { kind: 'heading', text: 'The One-in-i Law' },
  { kind: 'para', text: 'Why does candidate i hire with probability exactly $1/i$? Because the shuffle is fair: among the first $i$ arrivals, **every one of them is equally likely to be the best**. The newcomer is the best of the first $i$ in exactly 1 of those $i$ equally likely worlds. So the hire flag on day $i$ fires with probability $1/i$. Day 1: probability 1 — the first candidate always sweeps the floor. Day 2: one half. Day 8: one eighth.' },
  { kind: 'figure', caption: 'The hire probabilities day by day: 1, 1/2, 1/3, 1/4, 1/5, 1/6, 1/7, 1/8.', svg: alg83aProbSvg() },
  { kind: 'heading', text: 'The Indicator Trick' },
  { kind: 'para', text: 'Expected hires feels hard because the days are tangled: whether day 5 hires depends on who arrived on days 1 through 4. The **indicator trick** cuts the knot. Put a flag $X_i$ on each day: 1 if day $i$ hires, 0 otherwise. Total hires = $X_1 + X_2 + \\cdots + X_8$. Now the magic: **linearity of expectation** says the expectation of a sum is the sum of expectations — *even when the pieces depend on each other*. No independence needed.' },
  { kind: 'figure', caption: 'Eight flags, each worth its 1/i in expectation; the sum of the flags is the total hires.', svg: alg83bIndicatorSvg() },
  { kind: 'derivation', title: 'Expected hires = the harmonic number H_n', statement: 'E[hires] $= \\sum_{i=1}^{n} E[X_i] = \\sum_{i=1}^{n} \\frac{1}{i}$', steps: [
    { label: 'Flag the days', explanation: 'Let $X_i = 1$ if day $i$ hires, else 0. Then total hires $m = X_1 + \\cdots + X_n$.' },
    { label: 'Price one flag', explanation: '$E[X_i] = 1 \\cdot P(\\text{hire on day } i) + 0 \\cdot (\\text{else}) = 1/i$ — the one-in-i law.' },
    { label: 'Sum the flags', explanation: 'By linearity of expectation, $E[m] = \\sum_{i=1}^{n} 1/i = H_n$, with no independence assumptions anywhere.' },
    { label: 'Hence', explanation: 'For $n = 8$: $H_8 = 761/280 = 2.717857$ expected hires. For $n = 10$: $7381/2520 = 2.928968$. For $n = 100$: 5.187378.' },
  ], result: '$H_8 = 761/280 = 2.717857$ expected hires for 8 candidates — fewer than three coronations; $H_{10} = 2.928968$; $H_{100} = 5.187378$.', },
  { kind: 'para', text: 'That last step deserves a stare. $H_8$ = 1 + 0.5 + 0.333333 + 0.25 + 0.2 + 0.166667 + 0.142857 + 0.125 = **2.717857** (exactly $761/280$). Out of EIGHT candidates, the fair-shuffle policy expects fewer than **three** coronations. Doubling to $n = 10$ lifts it only to 2.928968. The sum grows at a crawl — like the natural log, $\u0000\ln n$ — because each new term is a smaller and smaller slice.' },
  { kind: 'figure', caption: 'H_n climbs like ln n: 2.717857 at n = 8, 2.928968 at n = 10, 5.187378 at n = 100.', svg: alg83bHnSvg() },
  { kind: 'callout', tone: 'theorem', title: 'The hiring bill in expectation', text: 'With interview cost ci and hire cost ch, the expected total cost for n candidates is n·ci + ch·H_n. At ci = 1, ch = 4, n = 8: 8 + 4 × 2.717857 = 18.871429. At n = 10: 21.715873. The worst case (candidates arrive in increasing order) costs n·ci + n·ch — 40 at n = 8 — and the best case n·ci + ch — 12. Randomization bought the middle shelf. In five-year-old words: you pay the interview fee for everybody no matter what; the coronation fee you pay only for the record-breakers, and there are only about three of those in a fair-shuffled crowd of eight.' },
  { kind: 'figure', caption: 'The bill ladder at n = 8: best 12, expected 18.871429, worst 40.', svg: alg83bCostSvg() },
  { kind: 'para', text: 'How likely is the nasty 40-bill week? The worst order is one specific arrangement of 8 candidates — 1 of $8! = 40320$ equally likely orders. Probability $1/40320 = 0.000025$: once in forty thousand shuffles. The dice almost never deal the full disaster — that is the honest comfort of randomization.' },
]

export const blocks83c: Block[] = [
  { kind: 'heading', text: 'The Dice, Actually Rolled' },
  { kind: 'para', text: 'Theory says 2.717857 expected hires for $n = 8$. The engine rolled the dice — 100,000 shuffled weeks under a fixed seed (778899, so the run is exactly reproducible) — and counted. The histogram: 12,628 weeks with 1 hire, 32,432 with 2, 32,545 with 3, 16,699 with 4, 4,891 with 5, 733 with 6, 71 with 7, and exactly **1** unlucky week with all 8 hires. The mean: **2.712810** — within 0.005 (about 0.2%) of theory. The one-in-i law is not a bookkeeping trick; it is what the dice actually do at scale.' },
  { kind: 'figure', caption: 'The 100,000-week census: the hump sits at 2-3 hires; the all-8 week happened exactly once.', svg: alg83cHistSvg() },
  { kind: 'para', text: 'Read the shape too, not just the mean. The hump covers 2 and 3 hires (32,432 + 32,545 = 64,977 weeks — about 65%). The catastrophic tail is thin: 7-hire weeks happened 71 times in 100,000 (0.07%), and the 8-hire disaster exactly once (0.001%, against a theory of 0.0025% — one roll of 100,000 dice). The thin tail is the whole sales pitch of randomized algorithms: bad weeks are not impossible, they are **rare and priced**.' },
  { kind: 'callout', tone: 'insight', title: 'Where else this exact trick runs', text: 'Randomized quicksort prices its comparisons with the same flag-and-sum move: each pair of elements contributes when one becomes the pivot boundary — the sum behaves like 2n ln n. Skip lists, hash-table probes, and the next lesson\'s birthday collisions all price themselves by indicator sums. Learn the move once and you own a family of analyses.' },
  { kind: 'heading', text: 'The Craft: Honest Randomization' },
  { kind: 'list', items: [
    '(i) The analysis assumes a UNIFORM random order — a biased shuffle (adversary-sorted input, lazy random) breaks every number in this lesson. Randomize first, analyze second.',
    '(ii) Expectation is not a guarantee: 40-bill weeks exist (1 in 40,320). Systems that must not spike need bounds or fallbacks, not just good averages.',
    '(iii) Linearity of expectation never demands independence — that is its superpower. Correlated flags still sum honestly.',
    '(iv) H_n grows like ln n + 0.5772 (the Euler-Mascheroni constant as the correction) — the crawl, not the cliff: doubling candidates adds a fraction of a hire, not a doubling of hires.',
    '(v) Reproducible dice: pin the seed (ours is 778899). A simulation you cannot re-run is an anecdote, not a census.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'Expectation vs guarantee, again', text: 'A randomized algorithm with expected cost X can still run over X on some coin sequences. The hiring analysis prices the AVERAGE; it does not cap any single week. Engineering with randomized algorithms means asking BOTH questions: what is the expectation, and how fat is the tail? Here the tail is 1/40320-thin — acceptable for hiring, fatal for a medical device.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE CSE and app-exams drill four shapes here: (1) state P(hire on day i) = 1/i and justify it by symmetry among the first i arrivals; (2) compute E[hires] = H_n for small n (know H_8 = 761/280 ≈ 2.72); (3) apply linearity of expectation to indicator sums, including dependent flags; (4) contrast expected cost n·ci + ch·H_n with best/worst cases. The indicator trick is also the standard tool for randomized quicksort\'s expected Θ(n log n) comparisons — the exam\'s favourite follow-up.' },
  { kind: 'formula', name: 'The one-in-i law', latex: 'P(X_i = 1) = \\frac{1}{i}', note: 'Candidate i is the best of the first i arrivals in 1 of i equally likely worlds — day 1 always hires.' },
  { kind: 'formula', name: 'Expected hires', latex: 'E[m] = H_n = \\sum_{i=1}^{n} \\frac{1}{i}', note: 'H_8 = 761/280 = 2.717857; H_10 = 7381/2520 = 2.928968; H_100 = 5.187378 — the ln n crawl.' },
  { kind: 'formula', name: 'Expected total cost', latex: 'E[\\text{cost}] = n \\cdot c_i + c_h \\cdot H_n', note: 'At ci = 1, ch = 4, n = 8: 18.871429, bracketed by best 12 and worst 40.' },
  { kind: 'formula', name: 'Worst-case order probability', latex: 'P(\\text{all increasing}) = \\frac{1}{n!} = \\frac{1}{40320}', note: 'One of 40320 equally likely orders is the full disaster — probability 0.000025.' },
  { kind: 'heading', text: 'The Quiz' },
  { kind: 'quiz', items: [
    { q: 'Why does candidate i get hired with probability exactly 1/i?', options: ['Because among the first i arrivals, each is equally likely to be the best', 'Because i candidates remain after day i', 'Because hiring costs divide by i', 'Because the agency sends i candidates per day', 'Because the best-so-far rule resets every i days'], answer: 0, explain: 'The fair shuffle makes all i! orders of the first i arrivals equally likely, and the newcomer is the best of those i people in exactly 1/i of the worlds — pure symmetry. Nothing divides by i mechanically; the remaining-candidates and per-day-count options misread the setup, and the rule never resets.' },
    { q: 'The expected number of hires for 8 candidates is…', options: ['8', 'H₈ = 761/280 ≈ 2.717857', '4', 'ln 8 ≈ 2.079', '1'], answer: 1, explain: 'E[hires] = 1 + 1/2 + … + 1/8 = 761/280 = 2.717857 — the harmonic sum, slightly ABOVE ln 8 = 2.079 because the +1 seed and the Euler correction lift it. 8 is the worst case (all increasing), 1 the best case, and 4 is just the midpoint guess.' },
    { q: 'Which law lets us sum the day-flags even though the days depend on each other?', options: ['The birthday-paradox bound', 'The Central Limit Theorem', 'Bayes\' rule', 'The law of large numbers', 'Linearity of expectation'], answer: 4, explain: 'Linearity of expectation says E of a sum equals the sum of the E\'s with NO independence required — the tangled days still add honestly. Bayes and CLT answer different questions, and the birthday bound is the next lesson\'s tool.' },
    { q: 'At ci = 1 and ch = 4, the expected total bill for 8 candidates is…', options: ['18.871429', '40', '12', '21.715873', '10.871429'], answer: 0, explain: '8 interviews + 4 × H₈ = 8 + 10.871429 = 18.871429. The 12 is the best case, 40 the worst, 21.715873 belongs to n = 10, and 10.871429 is only the hire-fee half of the bill.' },
    { q: 'In the seeded 100,000-week census, how often did the full 8-hire disaster occur, and what does theory predict?', options: ['Never — and theory agrees it cannot happen', 'About 4,000 times — disasters are common', 'Exactly once, against a predicted 1/40320 rate', 'Exactly 100 times', 'The census did not count disasters'], answer: 2, explain: 'The engine\'s histogram shows exactly one week with 8 hires out of 100,000, while theory prices the all-increasing order at 1/40320 ≈ 0.000025 — one in about 40,000 weeks. The observed single occurrence sits comfortably near that rate; 4,000 or 100 would contradict both the histogram and the analysis.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Compute H_4 and H_8 as exact fractions.', solution: ['Add the reciprocals: H_4 = 1 + 1/2 + 1/3 + 1/4.', 'Now, common denominator 12: 12/12 + 6/12 + 4/12 + 3/12 = 25/12.', 'So, H_4 = 25/12 ≈ 2.083333.', 'For H_8 the pinned exact value is 761/280 ≈ 2.717857 (denominator 840 reduced).', 'Hence each extra day adds a smaller and smaller slice — the crawl in action.'], answer: 'H_4 = 25/12; H_8 = 761/280' },
      { q: 'Why does day 1 ALWAYS hire?', solution: ['On day 1 there is no previous assistant to compare against.', 'Now, the best-so-far rule must staff the position — candidate 1 is trivially the best so far.', 'So, X_1 = 1 with probability 1.', 'Hence the first term of the harmonic sum is 1/1 = 1 — the seed every hiring week pays.'], answer: 'no predecessor exists — the seed hire is certain' },
      { q: 'List the hire days for the pinned week (ranks 3, 1, 4, 2, 5, 6, 7, 8).', solution: ['Walk the ranks keeping the running best: 3 (best 3), 1 (no), 4 (best 4), 2 (no), 5 (best 5), 6 (best 6), 7 (best 7), 8 (best 8).', 'Now, the flag fires where the rank beats the running best.', 'So, hires happen on days 1, 3, 5, 6, 7, 8 — six hires.', 'Hence this unlucky order costs 8 + 6 × 4 = 32 at ci = 1, ch = 4.'], answer: 'days 1, 3, 5, 6, 7, 8 — six hires, bill 32' },
      { q: 'What is 8! and what is the probability of the worst-case order?', solution: ['8! = 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1 = 40320 equally likely orders.', 'Now, the worst case is ONE specific order (strictly increasing rank).', 'So, its probability is 1/40320 ≈ 0.000025.', 'Hence the full-disaster week arrives about once per forty thousand shuffles.'], answer: '8! = 40320; P = 1/40320 = 0.000025' },
    ] },
    { level: 'L2', questions: [
      { q: 'Show that E[hires] for 8 candidates is 2.717857, step by step.', solution: ['Write the flag sum: E[m] = E[X_1] + … + E[X_8].', 'Now, price each flag by the one-in-i law: 1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6 + 1/7 + 1/8.', 'So, with denominator 840: (840 + 420 + 280 + 210 + 168 + 140 + 120 + 105)/840 = 2283/840.', 'Reduce: 2283/840 = 761/280 = 2.717857142857…', 'Hence fewer than three coronations on average — the pinned H_8.'], answer: '761/280 = 2.717857', figures: [{ caption: 'The eight flag contributions stacking to 761/280.', svg: alg83cStackSvg() }] },
      { q: 'A rival policy hires every candidate who scores ABOVE the average of those seen so far. Does the 1/i law still apply to it? Argue honestly.', solution: ['The 1/i law leaned on ONE fact: candidate i is best-of-first-i with probability 1/i, by symmetry.', 'Now, an average-based rule fires on a DIFFERENT event — above-average-so-far — whose probability depends on the actual score distribution, not just ranks.', 'So, the event is not a pure rank-symmetry event; P(flag i = 1) is no longer forced to 1/i and varies with the score model.', 'Hence the honest answer: the harmonic pricing does NOT transfer; the rival needs its own analysis, and without a score model it cannot be priced at all.'], answer: 'no — the law prices rank-events only; other rules need their own analysis' },
      { q: 'The expected bill at n = 8 is 18.871429 and the worst is 40. How much of the worst-case gap is interview cost versus hire cost?', solution: ['Split the bill: interview part = n·ci = 8 in every scenario.', 'Now, the hire part varies: best 4 (1 hire), expected 10.871429 (2.717857 hires), worst 32 (8 hires).', 'So, the best-to-worst gap is 40 − 12 = 28, ALL of it in the hire column (32 − 4).', 'Hence randomization does not touch the fixed interview floor; it prices and thins the coronation tail.'], answer: 'the entire 28 of gap lives in the hire column' },
      { q: 'Explain why H_n grows like ln n rather than like n.', solution: ['Each term 1/i shrinks as i grows: the k-th new candidate adds only 1/k of a hire in expectation.', 'Now, compare the partial sums with the integral of 1/x: H_n sits between ln(n+1) and 1 + ln n.', 'So, doubling n adds roughly ln 2 ≈ 0.693 of a hire — not another n worth.', 'Hence the crawl: H_8 = 2.72, H_10 = 2.93, H_100 = 5.19 — the pinned ladder.'], answer: 'the terms shrink; the sum trails the natural log' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove the one-in-i law from the uniform-shuffle assumption, and say exactly where symmetry is used.', solution: ['The uniform shuffle makes all i! relative orders of the first i candidates equally likely.', 'Now, relabeling candidates maps orders to orders bijectively — no arrangement is privileged.', 'So, the event "candidate i is the maximum of the first i" covers exactly 1/i of the worlds: fix the other i − 1 in any order and slide candidate i through the i positions — exactly one position makes it the maximum.', 'Hence P(X_i = 1) = 1/i; the bijection (symmetry) is the entire proof, and it uses NOTHING about days j > i.', 'The independence question never arises because linearity of expectation never asked for it.'], answer: 'a bijection slides candidate i through i positions; exactly one wins', figures: [{ caption: 'The symmetry argument: i positions for the newcomer, one is the crown.', svg: alg83cSymSvg() }] },
      { q: 'Design the cost parameters (ci, ch) that make the hiring policy WORSE than interviewing everyone and then re-interviewing the best candidate afterwards. What does the boundary tell you?', solution: ['The alternative policy: interview all n once (cost n·ci total, no hires), then re-interview the recorded best (cost ci + ch once).', 'Now, alternative total = (n + 1)·ci + ch; best-so-far expected total = n·ci + ch·H_n.', 'So, the alternative wins when ch·H_n > (n + 1)·ci, i.e. when ch > (n + 1)·ci / H_n.', 'At n = 8, ci = 1: boundary ch > 9/2.717857 = 3.31 — our ch = 4 sits PAST it, meaning the record-then-reinterview alternative is cheaper in expectation at these parameters.', 'Hence the boundary says the honest engineering question is never "is the policy elegant" but "what do the parameters say" — the analysis hands you the switching price.'], answer: 'the switch price is ch > (n+1)·ci/H_n ≈ 3.31 at n = 8, ci = 1' },
      { q: 'The census counted one 8-hire week in 100,000 while theory says 1/40320 ≈ 2.48 per 100,000. Reconcile the observation with the prediction.', solution: ['Theory: each week independently hits the all-increasing order with probability 1/40320.', 'Now, the expected count over 100,000 weeks is 100000/40320 ≈ 2.48.', 'So, the DISCRETE Poisson spread around that mean is wide: P(zero hits) ≈ $e^{-2.48}$ ≈ 0.084 — seeing exactly 0, 1, or 2 hits is entirely unremarkable.', 'The engine\'s single observed disaster sits inside the natural noise band.', 'Hence one observation neither confirms nor refutes the law — the census\'s power lives in its MEAN (2.712810 vs 2.717857), not in its rarest tail.'], answer: 'a mean of 2.48 carries Poisson noise; one hit is ordinary' },
      { q: 'Carry the indicator trick to a new setting: candidates arrive in fair-shuffled order, but you may "freeze" once — refuse all later candidates after a hire you like. Does E[hires] still equal H_n? Argue with flags.', solution: ['The flags X_i were defined as "day i hires under the best-so-far rule".', 'Now, the freeze variant CHANGES the rule: once frozen, later days hire with probability 0, so the flags themselves change definition — the sum is no longer over the same events.', 'So, the honest accounting: define Y_i = 1 if day i fires under the freeze rule; Y_i = X_i for days before the freeze and 0 after; E[sum Y] < E[sum X] = H_n always, with equality only when freezing never triggers.', 'Hence H_n is the ceiling of the frozen family — the trick transfers, but the flags must be redefined per rule; indicators are a grammar, not a constant.'], answer: 'redefine the flags per rule; H_n is the unfrozen ceiling' },
    ] },
  ] },
]

/* Solution figure — the flag contributions stacking to H_8.            */
function alg83cStackSvg(): string {
  const W = 500, H = 180
  const parts = [1, 0.5, 0.333333, 0.25, 0.2, 0.166667, 0.142857, 0.125]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Eight flags stack to H₈ = 761/280 ≈ 2.717857</text>`
  let x = 50
  const colors = ['#059669', '#2563eb', '#2563eb', '#2563eb', '#7c3aed', '#7c3aed', '#7c3aed', '#7c3aed']
  parts.forEach((p, i) => {
    const w = p * 120
    out += `<rect x="${x}" y="46" width="${Math.max(w, 12)}" height="36" fill="${colors[i]}" opacity="0.92"/>`
    x += Math.max(w, 12) + 3
  })
  out += `<text x="50" y="110" font-size="10.5" fill="#64748b">bar widths proportional to 1/i — the seed flag alone is half the total</text>`
  out += `<text x="${W / 2}" y="140" font-size="12" font-weight="700" text-anchor="middle" fill="#059669">2283/840 = 761/280 = 2.717857</text>`
  out += `<text x="${W / 2}" y="162" font-size="10.5" text-anchor="middle" fill="#64748b">day-1 flag 1.0 · day-2 0.5 · day-3 0.333 · … · day-8 0.125</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Eight bars of width proportional to one over i, stacking from 1 down to 0.125, totalling 2.717857. The caption notes the seed flag alone is half the total.">${out}</svg>`
}

/* Solution figure — the symmetry argument.                             */
function alg83cSymSvg(): string {
  const W = 500, H = 190
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The symmetry slide: i spots, one crown</text>`
  for (let i = 1; i <= 8; i++) {
    const x = 60 + (i - 1) * 52
    out += `<rect x="${x}" y="48" width="38" height="30" rx="5" fill="${i === 8 ? '#dcfce7' : '#e2e8f0'}" stroke="#94a3b8"/>`
    out += `<text x="${x + 19}" y="68" font-size="10" text-anchor="middle" fill="#334155">p${i}</text>`
  }
  out += `<circle cx="${60 + 7 * 52 + 19}" cy="40" r="12" fill="#059669"/>`
  out += `<text x="${60 + 7 * 52 + 19}" y="44" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">★</text>`
  out += `<text x="${W / 2}" y="112" font-size="11" fill="#334155" text-anchor="middle">fix the other i − 1 people in any order</text>`
  out += `<text x="${W / 2}" y="132" font-size="11" fill="#334155" text-anchor="middle">slide the newcomer through the i positions — exactly one is the crown</text>`
  out += `<text x="${W / 2}" y="158" font-size="11.5" font-weight="700" text-anchor="middle" fill="#059669">P(crown) = 1/i — pure symmetry, no dice needed per day</text>`
  out += `<text x="${W / 2}" y="178" font-size="10.5" text-anchor="middle" fill="#64748b">the star marks the winning slot for the newest candidate among the first i</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Eight slots in a row with a star over the last one. The text explains that fixing the other people and sliding the newcomer through the eight positions gives exactly one winning slot, so the crown probability is one over eight.">${out}</svg>`
}

export const lesson83: Lesson = {
  id: 'alg-randomized-algorithms-the-hiring-analysis',
  number: '8.3',
  title: 'Randomized Algorithms: the Hiring Analysis',
  concepts: [
    'The best-so-far hiring policy hires candidate i exactly when i is the best of the first i arrivals — probability 1/i by pure symmetry',
    'The indicator trick: flags X_i per day, summed by linearity of expectation with NO independence needed',
    'E[hires] = H_n: H_8 = 761/280 = 2.717857, H_10 = 7381/2520 = 2.928968, H_100 = 5.187378 — the ln n crawl',
    'The bill ladder at ci=1, ch=4, n=8: best 12, expected 18.871429, worst 40 — all 28 of the gap lives in the hire column',
    'The worst order is 1 of 40320 equally likely shuffles — probability 0.000025, a 1-in-40,320 tail',
    'The seeded census (778899, 100k weeks): mean 2.712810 vs theory 2.717857; the hump sits at 2-3 hires',
  ],
  objectives: [
    'justify P(hire on day i) = 1/i from the uniform-shuffle symmetry and identify exactly where symmetry is used',
    'deploy indicator variables and linearity of expectation on dependent events without flinching',
    'compute H_n for small n exactly and price expected costs n·ci + ch·H_n against best and worst brackets',
    'read a seeded simulation census against its theoretical mean and reason about which discrepancies matter',
    'locate the parameter boundary where a rival policy beats the analyzed one and explain the switch price',
    'carry the flag-and-sum grammar to a new rule honestly — redefining flags rather than transplanting constants',
  ],
  prerequisites: [
    'alg-the-greedy-idea-and-its-proof-duty',
  ],
  sources: [
    'cs-alg-ch08-clrs-ch05',
    'cs-alg-ch08-gate-cse-greedy',
  ],
  blocks: [...blocks83a, ...blocks83b, ...blocks83c],
}


/* ================================================================== */
/* 8.4 BLOOM FILTERS AND THE BIRTHDAY PARADOX — CS RUN 78.              */
/* Pinned (pin_check_alg8.py 90/90): birthday d=365: n=5 0.027136,      */
/* n=10 0.116948, n=20 0.411438, n=23 0.507297 (crossover), n=30        */
/* 0.706316, n=50 0.970374, n=70 0.999160, n=100 0.9999997; n=22 < 1/2  */
/* < n=23. Bloom m=100, k=3, n=10: P(bit stays 0) = 0.99^30 = 0.739700; */
/* one bit set 0.260300; expected set bits 26.03; exact FP = 0.017637;  */
/* approx FP = (1-e^(-0.3))^3 = 0.017411; k* = (m/n)ln2 = 6.931472; FP  */
/* sweep k=3 0.017411, k=5 0.009431, k=6 0.008436, k=7 0.008194 (min),  */
/* k=8 0.008455, k=10 0.010186; k=3 is 2.12x worse than k=7; sim        */
/* (seed 424242) set bits 27/100. Quiz key [0, 1, 4, 3, 3].             */
/* ================================================================== */

/* Body figure 1 — the birthday curve with the 23 crossover.            */
function alg84aBirthdaySvg(): string {
  const W = 500, H = 220
  const pts: Array<[number, number]> = []
  for (let n = 1; n <= 60; n++) {
    let pNo = 1
    for (let i = 0; i < n; i++) pNo *= (365 - i) / 365
    pts.push([n, 1 - pNo])
  }
  const sx = (n: number) => 40 + (n / 60) * 430
  const sy = (p: number) => 185 - p * 160
  let path = ''
  pts.forEach(([n, p], i) => {
    path += (i === 0 ? 'M' : 'L') + ` ${sx(n).toFixed(1)} ${sy(p).toFixed(1)}`
  })
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">P(at least one shared birthday) climbs absurdly fast</text>`
  out += `<path d="${path}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`
  out += `<line x1="40" y1="${sy(0.5)}" x2="470" y2="${sy(0.5)}" stroke="#dc2626" stroke-width="1" stroke-dasharray="4 4"/>`
  out += `<text x="474" y="${sy(0.5) + 4}" font-size="10" fill="#dc2626">1/2</text>`
  out += `<line x1="${sx(23)}" y1="30" x2="${sx(23)}" y2="185" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 3"/>`
  out += `<circle cx="${sx(23)}" cy="${sy(0.507297)}" r="4" fill="#059669"/>`
  out += `<text x="222" y="130" font-size="10.5" font-weight="700" fill="#059669">n=23 → 0.507297</text>`
  ;[10, 20, 30, 40, 50, 60].forEach((n) => {
    out += `<text x="${sx(n)}" y="198" font-size="10.5" text-anchor="middle" fill="#64748b">${n}</text>`
  })
  out += `<text x="10" y="${sy(0.411438)}" font-size="10" fill="#64748b">20: 0.411</text>`
  out += `<text x="10" y="${sy(0.706316)}" font-size="10" fill="#64748b">30: 0.706</text>`
  out += `<text x="494" y="212" font-size="10.5" text-anchor="end" fill="#64748b">n people</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The birthday collision probability curve rising from near zero to about 0.97 by sixty people, with the half line crossed at 23 people where the probability is 0.507297.">${out}</svg>`
}

/* Body figure 2 — the P table as bars.                                 */
function alg84aTableSvg(): string {
  const W = 500, H = 210
  const rows: Array<[number, number]> = [[5, 0.027136], [10, 0.116948], [20, 0.411438], [23, 0.507297], [30, 0.706316], [50, 0.970374], [70, 0.999160], [100, 0.9999997]]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The pinned table: P(collision) for d = 365</text>`
  rows.forEach(([n, p], i) => {
    const y = 38 + i * 20
    const bw = Math.max(p * 330, 2)
    out += `<text x="48" y="${y + 12}" font-size="10.5" font-weight="700" text-anchor="end" fill="#334155">n = ${n}</text>`
    out += `<rect x="56" y="${y}" width="${bw}" height="13" rx="3" fill="${n === 23 ? '#059669' : p > 0.5 ? '#2563eb' : '#94a3b8'}"/>`
    out += `<text x="${56 + bw + 6}" y="${y + 11}" font-size="10" fill="#334155">${p < 0.5 ? p.toFixed(6) : p >= 0.9999 ? '0.9999997' : p.toFixed(6)}</text>`
  })
  out += `<text x="${W / 2}" y="${H - 6}" font-size="10.5" text-anchor="middle" fill="#059669">the green bar is the crossover: n = 22 still under 1/2, n = 23 over</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bars of the collision probability for 5, 10, 20, 23, 30, 50, 70 and 100 people: 0.027136, 0.116948, 0.411438, 0.507297, 0.706316, 0.970374, 0.999160 and 0.9999997. The 23-person bar is green.">${out}</svg>`
}

/* Body figure 3 — the Bloom bit array with hash arrows.                */
function alg84bBitArraySvg(): string {
  const W = 520, H = 200
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">m = 100 bits, k = 3 hashes, n = 10 keys: ~26 bits set</text>`
  // deterministic-ish pattern of 26 set bits across 2 rows of 50
  const setBits = new Set([3, 7, 8, 11, 14, 18, 21, 24, 27, 30, 33, 37, 41, 44, 47, 52, 56, 59, 63, 66, 70, 74, 79, 83, 88, 92])
  for (let i = 0; i < 100; i++) {
    const row = Math.floor(i / 50)
    const col = i % 50
    const x = 30 + col * 9.2
    const y = 60 + row * 22
    const set = setBits.has(i)
    out += `<rect x="${x}" y="${y}" width="7.4" height="14" rx="1.5" fill="${set ? '#059669' : '#e2e8f0'}" stroke="#cbd5e1" stroke-width="0.4"/>`
  }
  out += `<rect x="30" y="118" width="220" height="14" rx="3" fill="#059669" opacity="0.25"/>`
  out += `<text x="40" y="129" font-size="9.8" fill="#1e293b">26 set (engine expectation 26.03)</text>`
  out += `<rect x="270" y="118" width="220" height="14" rx="3" fill="#e2e8f0"/>`
  out += `<text x="280" y="129" font-size="9.8" fill="#334155">74 zero bits — each a false-positive slot</text>`
  // one key with 3 hash arrows
  out += `<rect x="60" y="150" width="90" height="20" rx="10" fill="#7c3aed"/>`
  out += `<text x="105" y="164" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">key "cat"</text>`
  out += `<path d="M 150 160 L 220 160 L 220 108" stroke="#7c3aed" stroke-width="1.5" fill="none" marker-end="url(#a84h)"/>`
  out += `<path d="M 150 164 L 280 178 L 300 178" stroke="#7c3aed" stroke-width="1.5" fill="none" marker-end="url(#a84h)"/>`
  out += `<text x="320" y="172" font-size="9.8" fill="#7c3aed">hash1, hash2, hash3 — three bits asked</text>`
  out += `<defs><marker id="a84h" markerWidth="7" markerHeight="7" refX="5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="60" y="192" font-size="10" fill="#64748b">lookup: ALL three bits set → report "maybe present" (or lie)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A Bloom filter picture: two rows of 50 small cells, 26 of them green, with a key cat sending three hash arrows to the array and the lookup rule written underneath.">${out}</svg>`
}

/* Body figure 4 — the k-sweep FP curve with minimum at k = 7.          */
function alg84bKSweepSvg(): string {
  const W = 500, H = 210
  const pts: Array<[number, number]> = []
  for (let kk = 1; kk <= 14; kk++) {
    pts.push([kk, Math.pow(1 - Math.exp((-kk * 10) / 100), kk)])
  }
  const sx = (k: number) => 40 + ((k - 1) / 13) * 420
  const sy = (p: number) => 180 - Math.min(p / 0.26, 1) * 140
  let path = ''
  pts.forEach(([k, p], i) => {
    path += (i === 0 ? 'M' : 'L') + ` ${sx(k).toFixed(1)} ${sy(p).toFixed(1)}`
  })
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">False-positive rate vs the number of hashes k (m/n = 10)</text>`
  out += `<path d="${path}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`
  const marks: Array<[number, number, string]> = [[3, 0.017411, 'k=3: 0.0174'], [6, 0.008436, 'k=6: 0.0084'], [7, 0.008194, 'k=7: 0.0082 (min)'], [10, 0.010186, 'k=10: 0.0102']]
  marks.forEach(([k, p, label]) => {
    out += `<circle cx="${sx(k)}" cy="${sy(p)}" r="4" fill="${k === 7 ? '#059669' : '#dc2626'}"/>`
    const dy = k === 6 || k === 10 ? -28 : k === 7 ? -12 : -8
    out += `<text x="${sx(k) + 6}" y="${sy(p) + dy}" font-size="10" font-weight="700" fill="${k === 7 ? '#059669' : '#dc2626'}">${label}</text>`
  })
  ;[1, 3, 5, 7, 9, 11, 13, 14].forEach((k) => {
    out += `<text x="${sx(k)}" y="194" font-size="10.5" text-anchor="middle" fill="#64748b">${k}</text>`
  })
  out += `<text x="478" y="30" font-size="10.5" fill="#64748b">k*</text>`
  out += `<text x="${W / 2}" y="${H - 4}" font-size="10.5" text-anchor="middle" fill="#64748b">too few hashes wastes zeros; too many floods the array — the optimum k* = (m/n)ln2 ≈ 6.93</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The false positive curve against k: high near k 1 and 2, dipping to its minimum 0.0082 at k 7, then rising again by k 14. Marked points at k 3, 6, 7 and 10.">${out}</svg>`
}

/* Body figure 5 — the no-false-negatives diagram.                      */
function alg84bNoFnSvg(): string {
  const W = 520, H = 180
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The honesty law: present keys are NEVER reported absent</text>`
  // present key: all bits set (green path)
  out += `<rect x="40" y="44" width="100" height="22" rx="11" fill="#059669"/>`
  out += `<text x="90" y="59" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">key added ✓</text>`
  out += `<path d="M 140 55 L 230 55" stroke="#059669" stroke-width="2" marker-end="url(#a84g)"/>`
  out += `<rect x="232" y="40" width="146" height="30" rx="6" fill="#dcfce7" stroke="#059669"/>`
  out += `<text x="305" y="59" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">3 bits SET — all found</text>`
  out += `<text x="384" y="59" font-size="10.5" fill="#059669" font-weight="700">present — always true</text>`
  // absent key: maybe path
  out += `<rect x="40" y="100" width="100" height="22" rx="11" fill="#e2e8f0"/>`
  out += `<text x="90" y="115" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">never added</text>`
  out += `<path d="M 140 111 L 240 111" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#a84r)"/>`
  out += `<rect x="226" y="96" width="158" height="30" rx="6" fill="#fee2e2" stroke="#dc2626"/>`
  out += `<text x="305" y="115" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">maybe set by others</text>`
  out += `<text x="390" y="111" font-size="10.5" fill="#dc2626" font-weight="700">may lie "present"</text>`
  out += `<defs><marker id="a84g" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker><marker id="a84r" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker></defs>`
  out += `<text x="${W / 2}" y="152" font-size="10.5" text-anchor="middle" fill="#64748b">adding a key only SETS bits — it can never unset another key's bits</text>`
  out += `<text x="${W / 2}" y="170" font-size="10.5" text-anchor="middle" fill="#64748b">so the answer "absent" is always correct; only "present" can be a lie</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two rows. A key that was added always finds its three bits set, so the present answer is always true. A key never added may still find its three bits set by other keys, so the present answer can lie. Absent answers are always honest.">${out}</svg>`
}

/* Body figure 6 — the birthday-Bloom cousinhood map.                   */
function alg84cCousinsSvg(): string {
  const W = 520, H = 200
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Cousins under randomness: both price collisions</text>`
  out += `<rect x="30" y="44" width="220" height="110" rx="10" fill="#e2e8f0"/>`
  out += `<text x="140" y="68" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">the birthday paradox</text>`
  out += `<text x="140" y="88" font-size="10.5" text-anchor="middle" fill="#334155">n people, d = 365 days</text>`
  out += `<text x="140" y="106" font-size="10.5" text-anchor="middle" fill="#334155">P(collision) crosses 1/2 at n = 23</text>`
  out += `<text x="140" y="126" font-size="10.5" text-anchor="middle" fill="#334155">the pair census: n(n−1)/2 pairs</text>`
  out += `<text x="140" y="144" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563eb">10 bits/key ← 23 people</text>`
  out += `<rect x="270" y="44" width="220" height="110" rx="10" fill="#dcfce7"/>`
  out += `<text x="380" y="68" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">the Bloom filter</text>`
  out += `<text x="380" y="88" font-size="10.5" text-anchor="middle" fill="#334155">n keys, m bits, k hashes</text>`
  out += `<text x="380" y="106" font-size="10.5" text-anchor="middle" fill="#334155">FP = (1 − exp(−kn/m))ᵏ</text>`
  out += `<text x="380" y="126" font-size="10.5" text-anchor="middle" fill="#334155">ours: 0.017637 exact at m/n = 10</text>`
  out += `<text x="380" y="144" font-size="10.5" font-weight="700" text-anchor="middle" fill="#059669">the birthday table prices the 1% FP</text>`
  out += `<path d="M 250 99 L 270 99" stroke="#334155" stroke-width="2"/>`
  out += `<text x="${W / 2}" y="176" font-size="10.5" text-anchor="middle" fill="#64748b">same engine room: many chances for one coincidence, priced by counting</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two connected panels: the birthday paradox with its 23 crossover, and the Bloom filter with its false positive formula and 0.0176 rate, linked by the shared collision-counting logic.">${out}</svg>`
}

export const blocks84a: Block[] = [
  { kind: 'para', text: 'Ask a strange question: how many people must be in one room before it is LIKELY that two of them share a birthday? Most people guess in the hundreds. The true answer is **23**. Not a typo. Twenty-three people, and the odds tip past even. This is the **birthday paradox** — not a paradox at all, just arithmetic that outpaces intuition.' },
  { kind: 'para', text: 'Why does a data-structures chapter care about birthday parties? Because the same arithmetic prices one of computing\'s cleverest membership testers — the **Bloom filter** — and because both live on one idea: when many chances for one coincidence pile up, coincidences stop being rare. That idea is the last stop of our greedy-and-randomized tour.' },
  { kind: 'heading', text: 'The Birthday Counting' },
  { kind: 'para', text: 'Forget collisions for a second and count the *opposite*: everybody on a DIFFERENT birthday. Seat people one at a time. Person 1 has 365 free days. Person 2 must dodge one day: 364 choices, fraction 364/365. Person 3 dodges two: 363/365. The no-collision probability multiplies those shrinking fractions — and it collapses fast, because the fractions fall as 365 minus i over 365, not as something gentle.' },
  { kind: 'figure', caption: 'The collision probability against room size: it crosses 1/2 at n = 23 and is nearly certain by 60.', svg: alg84aBirthdaySvg() },
  { kind: 'table', head: ['people in the room n', 'P(at least one shared birthday)', 'how it feels'], rows: [
    ['5', '0.027136', 'still a 97% "all different" world'],
    ['10', '0.116948', 'one chance in nine — most people still feel safe'],
    ['20', '0.411438', 'almost a coin flip already'],
    ['23', '0.507297', 'the crossover: 22 stays under 1/2, 23 tips over'],
    ['30', '0.706316', 'two chances in three'],
    ['50', '0.970374', 'virtually certain'],
    ['70', '0.999160', 'six nines of certainty'],
    ['100', '0.9999997', 'effectively guaranteed'],
  ] },
  { kind: 'para', text: 'Why so fast? Count the pairs. With n people there are $n(n-1)/2$ pairs, and EACH pair is a tiny collision chance of 1/365. At n = 23: 253 pairs. Twenty-five tiny tickets add up to a better-than-even chance that ONE of them hits. The paradox is really a census of pairs — hundreds of small chances beating one big intuition.' },
  { kind: 'callout', tone: 'theorem', title: 'The birthday crossover', text: 'With d equally likely days, P(collision) = 1 minus the product of (d − i)/d for i = 0..n−1; for d = 365 this crosses 1/2 at n = 23 (0.507297), with 22 people still under (0.411438 at 20; the 22-value sits between 0.411 and 0.507). The pair count n(n−1)/2 explains the speed: collisions are a MANY-CHANCES event, so the threshold scales like √d, not d. In five-year-old words: it is not about you finding a twin; it is about ANY two of the whole crowd finding each other — and crowds have thousands of pairs.' },
  { kind: 'figure', caption: 'The pinned table as bars: the green 23-bar is the famous crossover.', svg: alg84aTableSvg() },
  { kind: 'heading', text: 'Naming the Parts' },
  { kind: 'terms', items: [
    { term: 'birthday paradox', def: 'The fact that a shared birthday becomes likely at a surprisingly small crowd size — 23 for 365 days — because n(n−1)/2 pairs of people each carry a small collision chance.' },
    { term: 'Bloom filter', def: 'A space-efficient set-membership structure: an array of m bits plus k hash functions; a key\'s k bits are set on insert and checked on lookup. It can say "maybe present" (a lie) or "absent" (never a lie).' },
    { term: 'false positive', def: 'A wrong "present" answer: an absent key whose k bits were all set by other keys. Priced at about $(1 - e^{-kn/m})^k$.' },
    { term: 'false negative', def: 'A wrong "absent" answer. Bloom filters have NONE — insertion only sets bits, never unsets them.' },
    { term: 'load factor (m/n)', def: 'Bits available per stored key. It is the dial that sets everything: our witness runs m/n = 10 bits per key.' },
    { term: 'optimal hash count k*', def: 'The k that minimizes the false-positive rate for a given m/n: k* = (m/n)·ln 2 — about 6.93 at our 10 bits per key.' },
  ] },
  { kind: 'callout', tone: 'definition', title: 'Bloom filter', text: 'A Bloom filter represents a set of n keys in an array of m bits with k independent hash functions: inserting a key sets the k bits its hashes name; querying a key reports present when all k of its bits are set and absent otherwise. The structure has zero false negatives and a false-positive rate of approximately $(1 - e^{-kn/m})^k$, minimized over k at (m/n)·ln 2. In five-year-old words: a giant row of light switches; each visitor flips a few switches on; to check if someone visited, look at their switches — if ANY is off, they never came; if ALL are on, they probably came (or other visitors accidentally flipped the very same ones).' },
]

export const blocks84b: Block[] = [
  { kind: 'heading', text: 'The Bloom Witness, Bit by Bit' },
  { kind: 'para', text: 'Our witness: **m = 100 bits**, **k = 3 hashes**, **n = 10 keys**. Insert one key: its 3 hash functions point at 3 of the 100 bits, and all get switched on. Insert ten keys: up to 30 bits could light, but hashes COLLIDE — two keys may share a bit, just like two people may share a birthday. The exact chance any single bit survives all 30 hash-rolls untouched: each roll misses it with probability 99/100, and 30 rolls give $0.99^{30} = 0.739700$. So a bit is lit with probability **0.260300**, and the expected number of lit bits is 100 × 0.260300 = **26.03**.' },
  { kind: 'figure', caption: 'The bit array at m = 100, k = 3, n = 10: about 26 of 100 cells lit; a lookup asks 3 bits and reads them all.', svg: alg84bBitArraySvg() },
  { kind: 'para', text: 'Now the false positive. A never-seen key rolls the same 3 hashes and asks about 3 bits. Each asked bit is dark with probability 0.739700. All three dark — an honest "absent" — happens with probability $0.7397^3$... precisely: $(0.99^{30})^3 = 0.7397^3 = 0.405194$. So the probability of at least one lit bit — the filter lying "present" — is $1 - 0.7397^3$... and the standard compact form gives $(1 - 0.99^{30})^3 = 0.2603^3 = \\mathbf{0.017637}$: about **1.76%**. The textbook approximation swaps $0.99^{30}$ for $e^{-0.3}$: $(1 - e^{-0.3})^3 = 0.017411$ — within 2% of exact. Ten keys, one hundred bits, three hashes: one lie in fifty-seven queries.' },
  { kind: 'callout', tone: 'insight', title: 'The birthday cousin, visible', text: 'Why does $e^{-0.3}$ stand in for $0.99^{30}$? Because $0.99^{30}$ is EXACTLY the birthday computation: thirty independent misses of one bit, 365-days style. The Bloom filter\'s whole pricing is the birthday paradox wearing a hash costume — m plays the 365 days, the 30 hash-rolls play the people. That is why m/n ≈ 10 buys a ~1% lie rate: the birthday engine says so.' },
  { kind: 'heading', text: 'Choosing k: the Goldilocks Dial' },
  { kind: 'para', text: 'How many hashes should a filter use? Too FEW, and each absent key has too few chances to hit a lit bit... wait, too few chances means fewer lies — but also the bits are crowded differently. The honest story: k trades two failure modes. Too few hashes: the lit fraction is smaller, but each lookup tests few bits. Too many hashes: the array floods with lit bits, and almost every triplet is lit. The false-positive rate is a bowl-shaped function of k, and calculus finds its floor: $k^* = (m/n) \\ln 2$.' },
  { kind: 'figure', caption: 'The FP bowl against k: the floor sits at k = 7 (0.008194), with k = 3 paying 2.12× more.', svg: alg84bKSweepSvg() },
  { kind: 'table', head: ['k (hashes)', 'FP rate (approx formula)', 'verdict'], rows: [
    ['3', '0.017411', 'our witness setting — 2.12× the optimum'],
    ['5', '0.009431', 'closing in'],
    ['6', '0.008436', 'near the floor'],
    ['7', '0.008194', 'the practical optimum (k* = 6.931472)'],
    ['8', '0.008455', 'past the floor, climbing'],
    ['10', '0.010186', 'the flood begins'],
  ] },
  { kind: 'para', text: 'At our $m/n = 10$: $k^* = 10 \\times 0.693147 = 6.931472$, so **7 hashes** is the practical choice — and the sweep confirms it: 0.008194 at k = 7, beaten by nobody in the table, with k = 8 already worse (0.008455) and k = 3 paying 2.12 times the floor (0.017411 vs 0.008194). The engine pinned the whole bowl.' },
  { kind: 'callout', tone: 'theorem', title: 'The Bloom pricing kit', text: 'For n keys in m bits with k hashes: the probability one bit stays dark is $(1 - 1/m)^{kn} \approx e^{-kn/m}$; the false-positive rate is $(1 - e^{-kn/m})^k$; the optimal hash count is k* = (m/n) ln 2 ≈ 0.693(m/n); and the memory rule of thumb is m/n = 10 bits per key, buying roughly 0.85% at the optimal k. In five-year-old words: give every visitor ten switches of their own and let them flip seven — lies drop below one percent, and the whole guest list still fits in a hallway.' },
  { kind: 'heading', text: 'The Honesty Law' },
  { kind: 'para', text: 'Here is the feature that makes Bloom filters worth building at all: they can lie in exactly ONE direction. Inserting a key only ever SETS bits. It never unsets one. So a key that WAS added will always find its 3 bits lit — the "absent" answer is impossible for present keys. The only possible wrong answer is "present" for a key that never came — the 1.76% lie. One-directional error is a luxury: databases use Bloom filters to skip disk reads for absent rows (a lie costs one wasted read, never a lost row), and caches use them to skip lookups for never-stored keys.' },
  { kind: 'figure', caption: 'Why "absent" is always honest: insertion only sets bits, so present keys always pass; only absent keys can be lied about.', svg: alg84bNoFnSvg() },
  { kind: 'callout', tone: 'warn', title: 'Bloom filters cannot delete (plainly)', text: 'The no-false-negative law is also a straitjacket: you cannot unset a bit on removal, because OTHER keys may depend on it. Deletions need cousins (counting Bloom filters with counters instead of bits) — or the honesty law breaks. Every "Bloom filter with delete" you meet is either a counting cousin or a lie.' },
]

export const blocks84c: Block[] = [
  { kind: 'heading', text: 'The Dice, Actually Rolled' },
  { kind: 'para', text: 'The engine simulated the witness (seed 424242, so the run reproduces exactly): ten keys inserted with three hashes each into 100 bits lit **27 of the 100** — right beside the theoretical 26.03. The day-to-day wobble between 24 and 29 lit bits is ordinary sampling noise; the LAW is the expectation, and the simulation confirms the law, not any single roll. The same seed-discipline as the hiring census: reproducible dice, honest books.' },
  { kind: 'heading', text: 'The Cousinhood, Formalized' },
  { kind: 'para', text: 'Put the two halves of the lesson side by side. The birthday paradox: n people, d days, the collision chance is a many-pairs product, crossing 1/2 at n ≈ 23 for d = 365. The Bloom filter: n keys, m bits, kn hash-rolls, the false-positive chance is $(1 - e^{-kn/m})^k$, hitting ~0.85% at 10 bits per key with tuned k. Both are the same engine — MANY independent chances for ONE coincidence — priced by multiplication of misses. The birthday table literally prices the Bloom filter: "how likely is a crowd of hash-rolls to step on the same bit" is "how likely is a crowd of people to share a day."' },
  { kind: 'figure', caption: 'The cousinhood map: one collision-counting engine, two famous applications.', svg: alg84cCousinsSvg() },
  { kind: 'list', items: [
    '(i) The √d law: the birthday threshold scales like the SQUARE ROOT of the day count — 23 people for 365 days, about 75 for 10,000 days. Square the space and you only need twice the crowd.',
    '(ii) Bloom memory rule: 10 bits per key is the classic budget; the FP bowl floor there is about 0.0082 (0.82%).',
    '(iii) k* is a dial, not a law of nature: fewer hashes are cheaper to compute; k = 3 pays 2.12× the FP floor for that cheapness — a real engineering trade, priced exactly.',
    '(iv) The one-directional lie is the product: absent answers are FREE of error; present answers carry the whole FP budget.',
    '(v) Seeds make dice honest: both simulations in this chapter pin their seeds (778899, 424242) so every number can be re-rolled identically.',
  ] },
  { kind: 'callout', tone: 'historical', title: 'A 1970 memo that outlived its hardware', text: 'Burton Howard Bloom proposed the filter in 1970, in a two-page technical memo, to spell-check on machines with less memory than a modern keychain. Fifty years later the same bit-array trick guards database queries, cryptocurrency light clients and network routers — because the trade it sells (tiny memory, one-directional lies) never stopped being a bargain. In five-year-old words: a tip jar made of light switches, invented when computers were the size of refrigerators, still working inside phones.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE CSE and app-exams drill: (1) compute the birthday crossover logic (P(no collision) as a product, threshold ≈ √d — 23 for 365); (2) price a Bloom filter\'s FP from m, k, n via $(1 - e^{-kn/m})^k$; (3) compute k* = (m/n)ln2 and pick the integer k; (4) state the zero-false-negative property and explain WHY insertion cannot cause one; (5) explain why deletion is not allowed in the plain filter. The $0.99^{30}$-versus-$e^{-0.3}$ pair is a favourite discriminator: exact vs approximate, within 2%.' },
  { kind: 'formula', name: 'Birthday no-collision product', latex: 'P(\\text{no collision}) = \\prod_{i=0}^{n-1} \\frac{d-i}{d}', note: 'The engine\'s table: crosses 1/2 at n = 23 for d = 365 (0.507297); 0.411438 at 20; 0.9999997 at 100.' },
  { kind: 'formula', name: 'Bloom false-positive rate', latex: 'p \\approx \\left(1 - e^{-kn/m}\\right)^{k}', note: 'Exact form $(1 - (1-1/m)^{kn})^k = 0.017637$ for m=100, k=3, n=10; the e-form gives 0.017411 — within 2%.' },
  { kind: 'formula', name: 'Optimal hash count', latex: 'k^{*} = \\frac{m}{n} \\ln 2', note: 'At m/n = 10: k* = 6.931472 → 7 hashes; the sweep floor is 0.008194 at k = 7.' },
  { kind: 'formula', name: 'The honesty law', latex: 'P(\\text{false negative}) = 0', note: 'Insertion only sets bits; a present key always finds its k bits lit — only "present" answers can lie.' },
  { kind: 'heading', text: 'The Quiz' },
  { kind: 'quiz', items: [
    { q: 'How many people tip the shared-birthday odds past even (d = 365), and what is the exact probability there?', options: ['23 people, P = 0.507297', '50 people, P = 0.507297', '23 people, P = 0.970374', '100 people, P = 0.9999997', '12 people, P = 0.5'], answer: 0, explain: 'The engine\'s table crosses 1/2 exactly at n = 23 with P = 0.507297; 22 people stay under. The other pairings attach wrong probabilities (0.970374 belongs to n = 50, 0.9999997 to n = 100), and 12 people sit far below the crossover.' },
    { q: 'Why does the birthday threshold scale like √d rather than d?', options: ['Because birthdays repeat every √d days', 'Because the number of PAIRS grows like n², so n ~ √d chances suffice', 'Because hash functions use √d bits', 'Because people\'s ages grow like √d', 'It does not — the threshold is linear in d'], answer: 1, explain: 'n people carry n(n−1)/2 ≈ n²/2 pairs, each with a 1/d collision chance; the total chance hits ~1/2 when n²/2d ~ 0.69, so n ~ √d. The pair census is the whole mechanism; days do not repeat, hashes do not set the threshold here, and linear scaling is exactly the intuition the paradox breaks.' },
    { q: 'In the Bloom witness (m = 100, k = 3, n = 10), the probability one bit stays dark is…', options: ['e⁻³⁰ — essentially zero', '0.017637', '0.5', '0.260300', '0.99³⁰ = 0.739700'], answer: 4, explain: 'Each of the 30 hash-rolls (3 hashes × 10 keys) misses a given bit with probability 99/100, and $0.99^{30} = 0.739700$. The 0.260300 is the complement (the bit being LIT), 0.017637 is the final false-positive rate, and $e^{-30}$ is a magnitude error — the exponent is kn/m = 0.3, not 30.' },
    { q: 'The optimal number of hash functions at m/n = 10 is…', options: ['3 — the fewest is best', '10 — one per bit of load', '2 — one per word', 'k* = 10·ln2 ≈ 6.93, so k = 7', 'Any k — the FP rate does not depend on k'], answer: 3, explain: 'k* = (m/n)·ln2 = 10 × 0.693147 = 6.931472, and the engine\'s sweep floors at k = 7 (FP 0.008194), with k = 8 already worse (0.008455). k = 3 pays 2.12× the floor, and the FP rate most certainly depends on k — the bowl shape is the lesson\'s central picture.' },
    { q: 'Which error can a Bloom filter NEVER make?', options: ['Reporting "present" for an absent key', 'Using too many hashes', 'Running out of bits', 'Reporting "absent" for a present key', 'Reporting "maybe" for everything'], answer: 3, explain: 'Insertion only SETS bits and never unsets them, so a present key always finds all k of its bits lit — a false negative is structurally impossible. False positives (0.0176 here) are the only lie; bit exhaustion and hash-count choice are engineering parameters, and the filter is decisive, never vague.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Compute P(no shared birthday) for n = 3, to six decimal places.', solution: ['Multiply the dodge fractions: 365/365 × 364/365 × 363/365.', 'Now, 364/365 = 0.997260…; 363/365 = 0.994521…', 'So, the product is 0.997260 × 0.994521 ≈ 0.991796.', 'Hence P(no collision) ≈ 0.991796 and P(collision) ≈ 0.008204 — a fraction of a percent for three people.'], answer: '≈ 0.991796; collision ≈ 0.008204' },
      { q: 'How many pairs of people are in a 23-person room? And in a 100-person room?', solution: ['Pairs = n(n−1)/2.', 'Now, n = 23: 23 × 22 / 2 = 253 pairs.', 'So, n = 100: 100 × 99 / 2 = 4,950 pairs.', 'Hence a 100-person room carries nearly twenty times the pair pressure — which is why its collision probability hits 0.9999997.'], answer: '253 pairs at 23; 4,950 pairs at 100' },
      { q: 'In the Bloom witness, what do the numbers 30, 0.739700 and 0.260300 each count?', solution: ['30 = kn, the total hash-rolls (3 hashes × 10 keys).', 'Now, $0.739700 = 0.99^{30}$ — the chance one given bit survives all rolls dark.', 'So, 0.260300 = 1 − 0.739700 — the chance the bit is lit.', 'Hence expected lit bits = 100 × 0.260300 = 26.03 — the array\'s crowdedness.'], answer: '30 rolls; 0.7397 dark; 0.2603 lit' },
      { q: 'Why can a Bloom filter never lie with "absent"?', solution: ['Inserting a key sets its k bits and touches nothing else.', 'Now, those bits stay set forever afterwards — nothing in the structure unsets them.', 'So, when the key is queried, all its bits are still lit, and the filter answers present.', 'Hence "absent" is impossible for present keys — the false-negative rate is exactly 0 by construction.'], answer: 'bits, once set, stay set — present keys always pass' },
    ] },
    { level: 'L2', questions: [
      { q: 'Price the exact FP for the witness and compare with the e-approximation.', solution: ['Exact: $FP = (1 - (1-1/m)^{kn})^k = (1 - 0.99^{30})^3 = 0.2603^3 = 0.017637$.', 'Now, approximate: $(1 - e^{-kn/m})^k = (1 - e^{-0.3})^3 = 0.259182^3 = 0.017411$.', 'So, the gap is 0.000226 — about 2.2% of the exact value (the e-form slightly UNDERshoots).', 'Hence the approximation is exam-acceptable and engineering-honest, with the exact form as the auditor.'], answer: 'exact 0.017637 vs approx 0.017411 — within 2.2%' },
      { q: 'A filter runs m/n = 10 with k = 3 and another with k = 7. Price both and state the trade.', solution: ['k = 3: $FP = (1 - e^{-0.3})^3 = 0.017411$ — about 1 in 57 queries lies.', 'Now, k = 7: $FP = (1 - e^{-0.7})^7 = 0.503415^7 = 0.008194$ — about 1 in 122.', 'So, the k = 7 filter lies less than half as often (0.017411 / 0.008194 = 2.12× better).', 'Hence the trade: 7 hash computations per query instead of 3 — CPU bought for lie-rate, priced exactly.'], answer: '0.017411 vs 0.008194: 2.12× fewer lies for 2.3× more hashing', figures: [{ caption: 'The two filters side by side: k = 3\'s lie rate against k = 7\'s floor.', svg: alg84cTradeSvg() }] },
      { q: 'Compute the birthday crossover for d = 10,000 days (a 100-year calendar of days).', solution: ['The √d law: the threshold sits near √d × (a constant close to the 23/√365 ratio).', 'Now, 23 ≈ 1.204 × √365 (since √365 ≈ 19.105).', 'So, for d = 10,000: √d = 100, threshold ≈ 1.204 × 100 ≈ 120 people.', 'Hence quadrupling the day count (365 → 10,000 is ~27×, and the threshold scales as √d: 27× the days needs ~5.2× the people: 23 × 5.2 ≈ 120).'], answer: '≈ 120 people — the √d law at work' },
      { q: 'Explain why k = 10 makes the filter WORSE at m/n = 10, even though more hashes "test more bits".', solution: ['With k = 10, each of the 10 keys sets up to 10 bits: kn = 100 rolls on 100 bits.', 'Now, the expected lit fraction is $1 - e^{-1.0} \approx 0.632$ — nearly two-thirds of the array glows.', 'So, an absent key\'s 10 asked bits find dark cells with probability $e^{-1} \approx 0.368$ each; the honest books read $FP = 0.632^{10} \approx 0.0100$ — worse than the k = 7 floor of 0.008194.', 'Hence flooding beats testing: past the floor, every extra hash sets more crowd-bits than it gains in test coverage — the bowl\'s right wall.'], answer: 'the array floods: 0.632 lit beats the coverage gain — FP climbs to 0.010186' },
    ] },
    { level: 'L3', questions: [
      { q: 'Derive the FP bowl\'s optimum: minimize $(1 - e^{-kn/m})^k$ over k and confirm k* = (m/n)ln2.', solution: ['Write $p(k) = (1 - e^{-kn/m})^k$; take logs: $\ln p = k \cdot \ln(1 - e^{-kn/m})$.', 'Now, set x = kn/m; the classic derivation substitutes and differentiates: $d(\ln p)/dk = \ln(1 - e^{-x}) + x/(e^x - 1)$.', 'Setting the derivative to zero and solving gives x = ln 2 exactly (the transcendental root of the bowl).', 'So, k* = (m/n) ln 2 = 10 × 0.693147 = 6.931472 — the integer 7 is the practical pick, and the sweep table confirms the floor there (0.008194).', 'Hence the Goldilocks dial has an exact address: 69.3% of the bits-per-key budget.'], answer: 'k* = (m/n)ln2 = 6.931472; integer 7', figures: [{ caption: 'The bowl and its calculus: the derivative root sits at k = (m/n)ln2.', svg: alg84cBowlSvg() }] },
      { q: 'A database uses a Bloom filter (m/n = 10, k = 7) to skip disk reads for absent rows. A row is absent in 90% of queries. Price the per-query disk savings.', solution: ['FP = 0.008194: absent rows wrongly pass the filter 0.82% of the time.', 'Now, absent rows: 90% of queries; the filter says "absent" for 90% × (1 − 0.008194) = 89.26% — these skip the disk entirely.', 'So, wasted disk reads = 90% × 0.008194 = 0.7375% of all queries.', 'Present rows (10%) always pass (no false negatives) and read the disk: 10% + 0.74% ≈ 10.74% of queries touch the disk, versus 100% without the filter — the filter deletes ~89% of disk traffic at a 0.74% lie cost.'], answer: 'disk traffic drops from 100% to ≈ 10.74% of queries' },
      { q: 'Prove the √d scaling law for the birthday threshold and verify it against the pinned table.', solution: ['P(no collision) = Π (1 − i/d) for i = 0..n−1; log it: Σ ln(1 − i/d) ≈ −Σ i/d = −n(n−1)/2d for n << d.', 'Now, the collision probability hits 1/2 when the log-sum ≈ ln(1/2) ≈ −0.693, i.e. n(n−1)/2d ≈ 0.693.', 'So, n ≈ √(2 × 0.693 × d) = 1.178√d — scaling as √d.', 'Verify: d = 365 gives 1.178 × 19.105 ≈ 22.5 — the table\'s crossover sits at 23 (the approximation is half a person shy, honest for n << d). Hence the law and the table agree to within a rounding of the crowd.'], answer: 'n ≈ 1.178√d; 22.5 predicted vs 23 actual' },
      { q: 'Design the honest deletion cousin: explain the counting Bloom filter and what breaks if you just decrement bits.', solution: ['A counting filter replaces each bit with a small counter (typically 3-4 bits).', 'Now, insertion increments k counters; deletion decrements them — a key may leave without harming co-tenants, as long as no counter underflows.', 'So, the danger: plain 1-bit storage cannot decrement (bit 0 might be shared); naive bit-decrement corrupts co-tenant keys and destroys the zero-false-negative law.', 'Counters cost memory (×3-4) and can overflow; but they buy true deletion while keeping the honesty law — the honest cousin, priced.'], answer: 'counters, not bits: delete safely, pay 3-4× memory' },
    ] },
  ] },
]

/* Solution figure — the k=3 vs k=7 trade.                              */
function alg84cTradeSvg(): string {
  const W = 500, H = 170
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The k-trade at m/n = 10: lies bought with CPU</text>`
  out += `<text x="150" y="52" font-size="11" font-weight="700" text-anchor="end" fill="#334155">k = 3</text>`
  out += `<rect x="160" y="38" width="310" height="20" rx="4" fill="#dc2626"/>`
  out += `<text x="494" y="32" font-size="11" font-weight="700" text-anchor="end" fill="#dc2626">0.0174</text>`
  out += `<text x="150" y="86" font-size="11" font-weight="700" text-anchor="end" fill="#334155">k = 7</text>`
  out += `<rect x="160" y="72" width="146" height="20" rx="4" fill="#059669"/>`
  out += `<text x="312" y="86" font-size="11" font-weight="700" fill="#059669">0.0082</text>`
  out += `<text x="160" y="112" font-size="10.5" fill="#64748b">2.12× fewer lies; 7 hash computations per query instead of 3</text>`
  out += `<text x="160" y="132" font-size="10.5" fill="#64748b">same memory budget — the dial is k, the price is CPU</text>`
  out += `<text x="${W / 2}" y="148" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563eb">hashes are cheap; lies are not — unless queries are hot</text>`
  out += `<text x="${W / 2}" y="162" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563eb">then k = 3 is honest engineering</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two bars comparing false positive rates: k 3 at 0.0174 in red, k 7 at 0.0082 in green. The trade note says the same memory budget is split by the hash-count dial.">${out}</svg>`
}

/* Solution figure — the FP bowl and its calculus.                      */
function alg84cBowlSvg(): string {
  const W = 500, H = 180
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The bowl\'s calculus: the derivative root at k* = (m/n)ln2</text>`
  const pts: Array<[number, number]> = []
  for (let kk = 1; kk <= 14; kk++) pts.push([kk, Math.pow(1 - Math.exp((-kk * 10) / 100), kk)])
  const sx = (k: number) => 50 + ((k - 1) / 13) * 400
  const sy = (p: number) => 140 - Math.min(p / 0.26, 1) * 100
  let path = ''
  pts.forEach(([k, p], i) => {
    path += (i === 0 ? 'M' : 'L') + ` ${sx(k).toFixed(1)} ${sy(p).toFixed(1)}`
  })
  out += `<path d="${path}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`
  out += `<circle cx="${sx(7)}" cy="${sy(0.008194)}" r="5" fill="#059669"/>`
  out += `<text x="${sx(7)}" y="${sy(0.008194) - 12}" font-size="10.5" font-weight="700" fill="#059669">k* → 7</text>`
  out += `<text x="70" y="60" font-size="10.5" fill="#dc2626">left wall: too few tests</text>`
  out += `<text x="330" y="60" font-size="10.5" fill="#dc2626">right wall: too much flood</text>`
  out += `<text x="${W / 2}" y="165" font-size="10.5" text-anchor="middle" fill="#64748b">d/dk [k·ln(1 − exp(−kn/m))] = 0 ⟺ kn/m = ln 2 — the exact address of the floor</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The false positive bowl from k 1 to 14 with its minimum marked at k 7, flanked by the too-few-tests wall and the too-much-flood wall, and the derivative equation underneath.">${out}</svg>`
}

export const lesson84: Lesson = {
  id: 'alg-bloom-filters-and-the-birthday-paradox',
  number: '8.4',
  title: 'Bloom Filters and the Birthday Paradox',
  concepts: [
    'The birthday crossover: P(collision) crosses 1/2 at n = 23 (0.507297) for d = 365; 22 stays under; 100 people give 0.9999997',
    'The pair census explains the speed: n(n−1)/2 pairs each carry a 1/365 chance — the threshold scales like √d (1.178√d ≈ 22.5, table says 23)',
    'The Bloom witness m=100, k=3, n=10: 0.99³⁰ = 0.739700 dark, 0.260300 lit, expected 26.03 set bits',
    'FP pricing: exact (1 − 0.99³⁰)³ = 0.017637; the e-approximation 0.017411 sits within 2.2%',
    'The Goldilocks dial k* = (m/n)ln2 = 6.931472 → 7 hashes; the sweep floors at 0.008194; k = 3 pays 2.12× the floor',
    'The honesty law: zero false negatives (insertion only sets bits); plain filters cannot delete; counting counters are the honest cousin',
  ],
  objectives: [
    'compute birthday no-collision products for small n and locate the crossover with the pair-census explanation',
    'state and verify the √d threshold law against the pinned table (1.178√d ≈ 22.5 vs the actual 23)',
    'price a Bloom filter\'s dark-bit, lit-bit and FP quantities from m, k, n — exact and e-approximated forms side by side',
    'derive or verify k* = (m/n)ln2 and read the FP bowl\'s two failure walls',
    'prove the zero-false-negative law from insertion\'s set-only behaviour and explain the deletion straitjacket',
    'connect the two halves formally: both price one coincidence among many chances by multiplying misses',
  ],
  prerequisites: [
    'alg-randomized-algorithms-the-hiring-analysis',
  ],
  sources: [
    'cs-alg-ch08-clrs-ch05',
    'cs-alg-ch08-bloom-wikipedia',
  ],
  blocks: [...blocks84a, ...blocks84b, ...blocks84c],
}

export const chapter8: Chapter = {
  number: 8,
  slug: 'greedy-and-randomized',
  title: 'Greedy and Randomized',
  summary:
    'The greedy idea and its proof duty (the exchange argument — when local choice is globally right, priced on two trap rosters and the fractional bag), Huffman coding derived (the merge census, the cost identity, the Kraft ladder, the sibling-swap proof), the randomized family (the hiring analysis priced by the 1/i law and the indicator trick, the seeded 100,000-week census) and the birthday paradox with Bloom filters (the 23 crossover, the FP bowl, the honesty law) as the honest census of what randomness can promise.',
  status: 'complete',
  lessons: [lesson81, lesson82, lesson83, lesson84],
}

