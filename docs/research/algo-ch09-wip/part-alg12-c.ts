import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 10.2 THE CATALOG CRAFT: RECOGNISING THE FAMILY — CS RUN 80, seat    */
/* alg12, part C: the exercises block (4/4/4, Cengage Sol./Now,/So,/   */
/* Hence staircase, no step numbers, >= 2 solution figures). Every     */
/* number is pre-flight verified from the book's own pins: fresh roster */
/* F[0,3), G[2,4), H[4,6), I[5,7), J[6,8) -> greedy {F,H,J} = 3 =      */
/* brute-forced optimum; the bag split 51 vs 57; subsets 32; 1024 keys */
/* -> 10 probes; C5 matching 2 -> cover 4 vs optimum 3 (4/3 < 2);      */
/* Bloom FP 0.017637 (m=100 k=3 n=10); sweep: 2 crossings + 1 touch;   */
/* gcd(89,55) = 1 in 9 steps; tour book 12! = 479,001,600; amortized 3 */
/* (31 true for 16 inserts); set cover 2 of 4 on {1..6}; square TSP    */
/* MST 12, doubled 24, shortcut 16 = optimal, ratio 1.5.               */
/* ================================================================== */

/* Solution figure 1 — the recognition walk on problem one (fresh roster). */
function walkRoster12c(): string {
  const W = 640
  const H = 248
  const x0 = 120
  const unit = (590 - x0) / 8
  const X = (t: number) => x0 + t * unit
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">the recognition walk, problem one: the fresh roster</text>`
  /* flow strip */
  const chips = [
    { x: 24, t: 'shape: pairs over one room', f: '#dbeafe', s: '#2563eb' },
    { x: 186, t: 'family: greedy with proofs', f: '#fef9c3', s: '#7c3aed' },
    { x: 352, t: 'technique: earliest finish', f: '#dcfce7', s: '#059669' },
    { x: 512, t: 'verdict: 3 = optimum', f: '#dcfce7', s: '#047857' },
  ]
  chips.forEach((c) => {
    const w = Math.round(c.t.length * 5.6 + 14)
    out += `<rect x="${c.x}" y="40" width="${w}" height="24" rx="12" fill="${c.f}" stroke="${c.s}" stroke-width="1.6"/>`
    out += `<text x="${c.x + w / 2}" y="56.5" font-size="10" font-weight="700" text-anchor="middle" fill="#1e293b">${c.t}</text>`
  })
  out += `<line x1="168" y1="52" x2="182" y2="52" stroke="#334155" stroke-width="1.8"/><line x1="340" y1="52" x2="348" y2="52" stroke="#334155" stroke-width="1.8"/><line x1="502" y1="52" x2="508" y2="52" stroke="#334155" stroke-width="1.8"/>`
  /* mini timeline 0..8 */
  out += `<line x1="${x0}" y1="190" x2="590" y2="190" stroke="#94a3b8" stroke-width="1.4"/>`
  for (let t = 0; t <= 8; t += 2) {
    out += `<line x1="${X(t)}" y1="186" x2="${X(t)}" y2="194" stroke="#94a3b8" stroke-width="1.4"/>`
    out += `<text x="${X(t)}" y="208" font-size="9.8" text-anchor="middle" fill="#64748b">${t}</text>`
  }
  const acts = [
    { n: 'F', s: 0, f: 3, on: true }, { n: 'G', s: 2, f: 4, on: false },
    { n: 'H', s: 4, f: 6, on: true }, { n: 'I', s: 5, f: 7, on: false }, { n: 'J', s: 6, f: 8, on: true },
  ]
  acts.forEach((a, i) => {
    const y = 84 + i * 20
    out += `<text x="${x0 - 10}" y="${y + 12}" font-size="10.5" font-weight="700" text-anchor="end" fill="#334155">${a.n}</text>`
    out += `<rect x="${X(a.s)}" y="${y}" width="${((a.f - a.s) * unit).toFixed(1)}" height="15" rx="4" fill="${a.on ? '#dcfce7' : '#e2e8f0'}" stroke="${a.on ? '#059669' : '#94a3b8'}" stroke-width="1.4"/>`
    out += `<text x="${X(a.f) + 8}" y="${y + 12}" font-size="9.5" fill="${a.on ? '#047857' : '#64748b'}">${a.on ? 'picked' : 'skipped'}</text>`
  })
  out += `<text x="${W / 2}" y="232" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">the walk ends at {F, H, J} — and brute force over the 32 pick-sets says 3 is the optimum</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The recognition walk on the fresh roster. A chip strip leads from shape, pairs over one room, to family, greedy with proofs, to technique, earliest finish, to verdict, 3 equals optimum. Below, a mini timeline from 0 to 8 shows acts F from 0 to 3, H from 4 to 6 and J from 6 to 8 picked in green, and acts G from 2 to 4 and I from 5 to 7 skipped in grey. The footer says the walk ends at F, H and J, and brute force over the 32 pick-sets says 3 is the optimum.">${out}</svg>`
}

/* Solution figure 2 — the sweep census strip for the street map. */
function sweepStrip12c(): string {
  const W = 640
  const H = 252
  const X = (x: number) => 90 + x * 100
  const Y = (y: number) => 195 - y * 36
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">the sweep census: two proper crossings, one refused touch</text>`
  /* axes */
  out += `<line x1="70" y1="${Y(0)}" x2="560" y2="${Y(0)}" stroke="#94a3b8" stroke-width="1.4"/>`
  out += `<line x1="80" y1="${Y(-0.2)}" x2="80" y2="30" stroke="#94a3b8" stroke-width="1.4"/>`
  for (let i = 0; i <= 4; i++) {
    out += `<text x="${X(i)}" y="${Y(0) + 16}" font-size="9.8" text-anchor="middle" fill="#64748b">${i}</text>`
    out += `<text x="66" y="${Y(i) + 4}" font-size="9.8" text-anchor="end" fill="#64748b">${i}</text>`
  }
  /* segments */
  out += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(4)}" y2="${Y(4)}" stroke="#2563eb" stroke-width="4"/>`
  out += `<line x1="${X(0)}" y1="${Y(4)}" x2="${X(4)}" y2="${Y(0)}" stroke="#059669" stroke-width="4"/>`
  out += `<line x1="${X(1)}" y1="${Y(0)}" x2="${X(1)}" y2="${Y(3)}" stroke="#7c3aed" stroke-width="4"/>`
  out += `<text x="${X(0) - 4}" y="${Y(0) - 8}" font-size="10" font-weight="700" fill="#2563eb">s0</text>`
  out += `<text x="${X(0) - 4}" y="${Y(4) - 8}" font-size="10" font-weight="700" fill="#047857">s1</text>`
  out += `<text x="${X(1) + 8}" y="${Y(0) - 8}" font-size="10" font-weight="700" fill="#7c3aed">s2</text>`
  /* rings: two proper, one touch */
  out += `<circle cx="${X(2)}" cy="${Y(2)}" r="11" fill="none" stroke="#059669" stroke-width="2.6"/>`
  out += `<circle cx="${X(1)}" cy="${Y(1)}" r="11" fill="none" stroke="#059669" stroke-width="2.6"/>`
  out += `<circle cx="${X(1)}" cy="${Y(3)}" r="11" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4 3"/>`
  out += `<text x="${X(2) + 15}" y="${Y(2) - 6}" font-size="9.8" font-weight="700" fill="#047857">(2,2) proper</text>`
  out += `<text x="${X(1) + 15}" y="${Y(1) - 6}" font-size="9.8" font-weight="700" fill="#047857">(1,1) proper</text>`
  out += `<text x="${X(1) + 15}" y="${Y(3) - 8}" font-size="9.8" font-weight="700" fill="#dc2626">(1,3) touch — not counted</text>`
  out += `<text x="${W / 2}" y="236" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">3 segments -> 2 crossings + 1 endpoint touch: the strict test refuses the touch, honestly</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A small coordinate plot from 0 to 4 with three segments. The blue segment s0 runs from the origin to (4,4), the green segment s1 runs from (0,4) to (4,0), and the violet upright s2 runs from (1,0) to (1,3). Green rings mark the proper crossings at (2,2) and (1,1), and a red dashed ring marks the endpoint touch at (1,3), labelled not counted. The footer states the census: three segments give two crossings plus one endpoint touch.">${out}</svg>`
}

/* Solution figure 3 — the flowchart traced on the tour-book problem. */
function traced12c(): string {
  const W = 640
  const H = 286
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a12c-g" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#334155"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">the flowchart traced: the tour-book question, walked to its promise</text>`
  const boxes = [
    { x: 24, t: 'the SHAPE', c: '#2563eb' }, { x: 186, t: 'the FAMILY', c: '#7c3aed' },
    { x: 348, t: 'the TECHNIQUE', c: '#059669' }, { x: 510, t: 'the COST', c: '#dc2626' },
  ]
  boxes.forEach((b) => {
    const hot = b.t === 'the FAMILY'
    out += `<rect x="${b.x}" y="40" width="118" height="62" rx="10" fill="#ffffff" stroke="${b.c}" stroke-width="${hot ? 4 : 2.2}"/>`
    out += `<text x="${b.x + 59}" y="76" font-size="11.5" font-weight="700" text-anchor="middle" fill="${b.c}">${b.t}</text>`
  })
  for (const ax of [142, 304, 466]) {
    out += `<line x1="${ax}" y1="71" x2="${ax + 40}" y2="71" stroke="#334155" stroke-width="2" marker-end="url(#a12c-g)"/>`
  }
  out += chip12c(28, 124, 'a tour through 12 cities', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12c(190, 124, 'two shelves beckon', '#fef9c3', '#334155', '#7c3aed')
  out += chip12c(352, 124, 'MST walk, then shortcut', '#dcfce7', '#1e293b', '#059669')
  out += chip12c(514, 124, 'promise: ratio 1.5', '#fee2e2', '#334155', '#dc2626')
  out += `<rect x="190" y="162" width="200" height="26" rx="13" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>`
  out += `<text x="290" y="180" font-size="10.5" font-weight="700" text-anchor="middle" fill="#dc2626">exhaustive shelf: 12! = 479,001,600 — poison</text>`
  out += `<rect x="190" y="196" width="200" height="26" rx="13" fill="#dcfce7" stroke="#047857" stroke-width="1.8"/>`
  out += `<text x="290" y="214" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">approximation shelf: square TSP ratio 1.5</text>`
  out += `<line x1="290" y1="150" x2="290" y2="158" stroke="#334155" stroke-width="1.8"/><line x1="290" y1="162" x2="290" y2="192" stroke="#334155" stroke-width="1.8" stroke-dasharray="4 3"/>`
  out += `<text x="${W / 2}" y="252" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">the trace refuses the poisoned shelf, names the approximation family, and exits with a promise</text>`
  out += `<text x="${W / 2}" y="270" font-size="9.8" text-anchor="middle" fill="#64748b">on the corner square: MST 12, doubled 24, shortcut 16 = optimal — the promise kept with room to spare</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The recognition flowchart traced on the tour-book question. Four stage boxes, with the family box highlighted by a thick violet ring. Chips read: a tour through 12 cities; two shelves beckon; MST walk then shortcut; promise ratio 1.5. Below, a red chip says the exhaustive shelf gives 12 factorial, 479,001,600, poison, and a green chip says the approximation shelf gives the square TSP ratio 1.5. The footer says the trace refuses the poisoned shelf, names the approximation family, and exits with a promise, noting the corner square gives MST 12, doubled 24 and shortcut 16 equals the optimum.">${out}</svg>`
}

function chip12c(x: number, y: number, label: string, fill: string, ink: string, stroke: string): string {
  const w = Math.round(label.length * 5.6 + 14)
  return `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/><text x="${x + w / 2}" y="${y + 16.5}" font-size="10" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

export const blocks12c: Block[] = [
  { kind: 'exercises', title: 'Exercises: walk the craft yourself', sets: [
    { level: 'L1', questions: [
      { q: 'A fresh roster lands: F runs from 0 to 3, G from 2 to 4, H from 4 to 6, I from 5 to 7, J from 6 to 8. Trace the earliest-finish greedy, count its picks, and check the count against brute force.',
        solution: [
          'Sol. Sort the roster by finish time: F ends at 3, then G at 4, H at 6, I at 7, and J last at 8.',
          'Now, the greedy takes F first, and the room frees at minute 3.',
          'So, G starts at 2 and is skipped, while H starts at 4 and is taken, freeing the room at 6.',
          'Now, I starts at 5 and is skipped, and J starts at 6 and is taken — the picks are {F, H, J}, three shows.',
          'Hence the greedy books 3, and the engine\'s brute force over all 2⁵ = 32 pick-sets agrees: 3 is the optimum, with {G, H, J} the only other best set.',
        ], answer: '3 shows — {F, H, J}; 3 = optimum', figures: [
          { caption: 'The recognition walk on the fresh roster: shape to family to technique to verdict, with the picked bars F, H, J in green and the skipped bars G, I in grey.', svg: walkRoster12c() },
        ] },
      { q: 'On the bag of capacity 10 with treasures A (w5, v30), B (w3, v21), C (w8, v24), price BOTH families and name the split.',
        solution: [
          'Sol. Compute densities first: B earns 7.0 per kilogram, A earns 6.0, and C earns 3.0.',
          'Now, the fractional family fills B (21), then A (30), then cuts 2 of C\'s 8 kilograms for 6 joy: the provable fractional optimum is 57.',
          'So, the whole-item family fills B then A for 51 and stops, because the leftover 2 kilograms hold no whole treasure.',
          'Now, the subset check confirms it: {A, C} would earn 54 but weighs 13, and {B, C} earns 45 at 11 — both burst the bag.',
          'Hence the register reads 51 vs 57 — the family split: 6 joy priced by one cutting rule, and the 0/1 optimum belongs to the dynamic-programming shelf.',
        ], answer: 'fractional 57, whole-item 51 — the family split is 6' },
      { q: 'A drawer holds five keepsakes. State the subset census, and say which family counts it cheaply and which family lists it fully.',
        solution: [
          'Sol. Each keepsake has two futures, taken or left, so the census is 2 × 2 × 2 × 2 × 2.',
          'Now, the engine writes it plainly: subsets 32.',
          'So, the counting job belongs to dynamic programming, which keeps a table of best values and never writes one subset down.',
          'Now, the listing job belongs to backtracking, whose take-or-skip tree writes out every one of the 32 leaves.',
          'Hence the drawer\'s census is subsets 32 — counted cheaply by DP, enumerated honestly by backtracking, and the recognition question is always: do you need the count, or the list?',
        ], answer: 'subsets 32 — DP counts, backtracking enumerates' },
      { q: 'A sorted shelf holds 1024 keys and you hunt one by binary search. Price the worst case, and name the family that owns the trick.',
        solution: [
          'Sol. Binary search probes one middle key per step and halves the window each time.',
          'Now, the ladder runs 1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1 — ten halvings from start to single candidate.',
          'So, the worst case costs ten probes, and the register reads 1024 keys -> 10 probes.',
          'Hence the family is divide and conquer: the cost is priced in halvings, not in looks, and no linear scan can argue with that ladder.',
        ], answer: '1024 keys -> 10 probes — the divide-and-conquer shelf' },
    ] },
    { level: 'L2', questions: [
      { q: 'On the five-ring C5, take the maximal matching {(1,2), (3,4)}. Build the cover it buys, find the true optimum, and check the promise.',
        solution: [
          'Sol. The recipe rings both endpoints of every matched edge: the cover is {1, 2, 3, 4}, four guards.',
          'Now, it always covers: if some edge joined two unringed corners, that edge would join two unmatched vertices and the matching could swallow it — but a maximal matching cannot be swallowed.',
          'So, the bought cover is 4, and the engine\'s trial over corner sets finds the true best cover {1, 3, 5} of 3.',
          'Now, the ratio is 4/3, and the family\'s promise says the bought cover never exceeds twice the optimum: 4 ≤ 2 × 3 holds with room to spare.',
          'Hence the register stands — matching 2 -> cover 4 vs optimum 3 — and the approximation shelf keeps its promise on an unlucky day.',
        ], answer: 'matching 2 -> cover 4 vs optimum 3; ratio 4/3 under the promise 2' },
      { q: 'In the Bloom witness m=100, k=3, n=10, compute the false-positive rate exactly and say which lie the filter can never tell.',
        solution: [
          'Sol. Count the hash-rolls at one bit: 3 hashes × 10 guests = 30 flips, each missing the bit with probability 0.99.',
          'Now, the bit stays dark with probability 0.99³⁰ = 0.739700, so it is lit with probability 0.260300.',
          'So, the filter lies only when all 3 of a newcomer\'s bits are lit: 0.2603³ = 0.017637.',
          'Hence the register reads Bloom FP 0.017637 (m=100 k=3 n=10) — about one lie in fifty-seven lookups — and the impossible lie is the false "absent," because inserting only ever flips bits ON.',
        ], answer: 'Bloom FP 0.017637 (m=100 k=3 n=10); zero false negatives' },
      { q: 'The street map carries s0 from (0,0) to (4,4), s1 from (0,4) to (4,0), and the upright s2 from (1,0) to (1,3). Run the sweep line and give the honest census.',
        solution: [
          'Sol. The curtain stops where something happens: x = 0, 1, 2 and 4.',
          'Now, at x = 0 the pair s0, s1 becomes neighbours and schedules its crossing at (2,2); at x = 1 the upright s2 crosses s0 properly at (1,1).',
          'So, s2 meets s1 only at the endpoint (1,3) of s2 — one orientation value is 0 — and the strict test refuses to count a touch.',
          'Hence the census reads 3 segments -> 2 crossings + 1 endpoint touch: two proper rings at (2,2) and (1,1), and one honest touch left out.',
        ], answer: '2 proper crossings at (2,2) and (1,1); the touch at (1,3) is not counted', figures: [
          { caption: 'The sweep census strip: the three segments with green rings on the proper crossings at (2,2) and (1,1), and a red dashed ring on the refused touch at (1,3).', svg: sweepStrip12c() },
        ] },
      { q: 'Run Euclid on the pair (89, 55). Count the division steps, name the answer, and say which family the witness belongs to.',
        solution: [
          'Sol. Divide and keep the remainders: 89 leaves 34 over 55; 55 leaves 21 over 34; 34 leaves 13 over 21.',
          'Now, the chain continues: 21 leaves 8 over 13; 13 leaves 5 over 8; 8 leaves 3 over 5; 5 leaves 2 over 3; 3 leaves 1 over 2.',
          'So, the last division 2 = 2 × 1 + 0 stops the shop, and the remainders 34, 21, 13, 8, 5, 3, 2, 1, 0 took nine division steps.',
          'Hence gcd(89,55) = 1 in 9 steps — and 89 and 55 are neighbouring Fibonacci numbers, Euclid\'s slowest family, so the witness names the number-theory shelf.',
        ], answer: 'gcd(89,55) = 1 in 9 steps — the number-theory family' },
    ] },
    { level: 'L3', questions: [
      { q: 'A client asks for the best round trip through 12 cities. Trace the recognition flowchart: name the shape, weigh both shelves, and exit with an honest promise.',
        solution: [
          'Sol. The shape is a tour: every city visited once, returning home, total distance to be as small as possible.',
          'Now, the exhaustive shelf beckons first, and its price is the tour book: 12! = 479,001,600 orderings — brute-force poison, so the trace refuses it.',
          'So, the flowchart walks on to the approximation shelf, where square-distance maps carry a real promise: the square TSP ratio 1.5, from an MST walk of 24 against the corner-square optimum of 16.',
          'Now, the technique is named — build the MST, walk it doubled, shortcut repeated corners — and on the corner square the shortcut lands exactly on the optimum, 16 = optimal.',
          'Hence the trace ends honestly: family approximation, technique MST-based tour, cost promise ratio 1.5 on square maps — naming the family is half the proof, and the shelf\'s old proof does the rest.',
        ], answer: 'family: approximation; technique: MST walk + shortcut; promise: ratio 1.5 on square maps', figures: [
          { caption: 'The flowchart traced: the tour-book question refuses the poisoned exhaustive shelf (12! = 479,001,600) and exits through the approximation shelf with the ratio 1.5 promise.', svg: traced12c() },
        ] },
      { q: 'A doubling table receives 16 arrivals, doubling at sizes 1, 2, 4 and 8. Reconstruct the true bill, show the piggy bank covers it, and read the amortized cost.',
        solution: [
          'Sol. Seat every arrival for one coin: 16 coins of seating.',
          'Now, the doublings copy the whole shelf, copying 1, then 2, then 4, then 8 toys: 15 copied toys in all.',
          'So, the true bill is 16 + 15 = 31 coins for the 16 inserts.',
          'Now, charge each arrival 3 coins — one to seat, two to the jar: the jar collects 3 × 16 = 48 and never dips below zero, ending at 48 − 31 = 17.',
          'Hence the rare big bills ride on the many small charges, and the register reads amortized 3 per arrival — judge the structure by its average day, never by its worst single day.',
        ], answer: 'true bill 31; charge 3 × 16 = 48; jar ends at 17 — amortized 3' },
      { q: 'The stamp album needs stamps 1 to 6; four pages offer {1,2,3,4}, {3,4,5,6}, {5,6} and {1,2}. Trace greedy set cover, prove the pick count optimal HERE, and name the families that claim this problem.',
        solution: [
          'Sol. The greedy rule grabs the biggest page first: {1,2,3,4} covers four stamps.',
          'Now, stamps 5 and 6 remain, and the best leftover page is {3,4,5,6}, grabbing both at once.',
          'So, greedy set cover picks 2 of 4 sets, and no single page holds all six stamps — the largest page covers only 4 — so 2 is also the true optimum on this album.',
          'Hence the album closes in two pages: the greedy-with-proofs shelf owns the pick rule, the approximation shelf owns the promise family for unlucky albums, and this small album happens to keep both promises perfectly.',
        ], answer: 'set cover 2 of 4 — {1,2,3,4} then {3,4,5,6}; 2 is optimal here' },
      { q: 'A client asks for the LONGEST route that visits each depot exactly once, on a map that contains loops. Walk the two-fate archetype and give the craft\'s honest answer.',
        solution: [
          'Sol. Recognise the shape first: this is the longest simple path problem — one walk, no depot twice — the path pair\'s dark twin.',
          'Now, the graphs shelf\'s verdict is hard: longest simple path is NP-hard on graphs with loops, even with all weights equal, so no polynomial trick can be honestly promised.',
          'So, ask the sharpening question the archetype teaches: does the map have loops? Here yes — the DAG flip (swap min for max on a loop-free map) is off the table.',
          'Hence the craft refuses the doomed hunt, names the family aloud, and offers honest shelves instead: exhaustive search for tiny maps, or approximation-style nearness promises for big ones — naming the family is half the proof.',
        ], answer: 'with loops: NP-hard — refuse the polytime hunt; offer exhaustive or approximation honestly' },
    ] },
  ] },
]
