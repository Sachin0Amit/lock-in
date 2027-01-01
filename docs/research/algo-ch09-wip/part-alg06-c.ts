import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.6 APPROXIMATION: COPING WITH NP — CS RUN 79, seat alg06, part C.     */
/* The exercises block: L1 / L2 / L3 with 4 + 4 + 4 questions, every       */
/* solution a Sol. / Now, / So, / Hence staircase of full sentences with  */
/* a terminal Hence line and no step numbers. Every number re-derives     */
/* from the pinned registers (C5: matching 2, cover 4, optimum 3; square:  */
/* MST 12, walk 24, tour 16; set cover picks 2 sets; H_6 = 49/20 = 2.45;  */
/* ln 6 = 1.791759; knapsack densities [2.0,2.0,2.0,1.0], optimum 20) or   */
/* from the two exercise-only witnesses checked by hand: the feather bag   */
/* (greedy 2, optimum 10) and the big-M construction (M = ρn + 1).         */
/* Three solution figures: the matching-to-cover construction, the         */
/* double-tree walk, and the two knapsack fills.                           */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill06c(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Five points of a regular pentagon, first point at the top. */
function ringPoints(cx: number, cy: number, r: number): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = []
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) })
  }
  return pts
}

/* Solution figure — the matching-to-cover construction on the five-ring,    */
/* in three snapshots: grab (0,1), grab (2,3), done with the optimum marked. */
function matchingToCoverSvg(): string {
  const W = 640, H = 230
  const r = 38
  const cx = [105, 320, 535]
  const cy = 122
  const edges: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]
  const panels = [
    { title: 'grab rope (0,1): keep pins 0 and 1', dropped: new Set([1, 4]), cover: [true, true, false, false, false], optimum: false },
    { title: 'grab rope (2,3): keep pins 2 and 3', dropped: new Set([1, 2, 4]), cover: [true, true, true, true, false], optimum: false },
    { title: 'done: cover {0,1,2,3}; optimum {0,2,4}', dropped: new Set([1, 2, 4]), cover: [true, true, true, true, false], optimum: true },
  ]
  const optimum = [true, false, true, false, true]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  panels.forEach((p, k) => {
    const P = ringPoints(cx[k], cy, r)
    out += `<text x="${cx[k]}" y="24" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${p.title}</text>`
    edges.forEach(([u, v], i) => {
      const grabbed = i === 0 || i === 2
      if (grabbed && (i === 0 || k >= 1)) {
        out += `<line x1="${P[u].x.toFixed(1)}" y1="${P[u].y.toFixed(1)}" x2="${P[v].x.toFixed(1)}" y2="${P[v].y.toFixed(1)}" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>`
      } else if (p.dropped.has(i)) {
        out += `<line x1="${P[u].x.toFixed(1)}" y1="${P[u].y.toFixed(1)}" x2="${P[v].x.toFixed(1)}" y2="${P[v].y.toFixed(1)}" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>`
      } else {
        out += `<line x1="${P[u].x.toFixed(1)}" y1="${P[u].y.toFixed(1)}" x2="${P[v].x.toFixed(1)}" y2="${P[v].y.toFixed(1)}" stroke="#94a3b8" stroke-width="2"/>`
      }
    })
    P.forEach((pt, i) => {
      const kept = p.cover[i]
      out += `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="12" fill="${kept ? '#059669' : '#ffffff'}" stroke="${kept ? '#047857' : '#334155'}" stroke-width="2"/>`
      out += `<text x="${pt.x.toFixed(1)}" y="${(pt.y + 4.5).toFixed(1)}" font-size="12" font-weight="700" text-anchor="middle" fill="${kept ? '#ffffff' : '#334155'}">${i}</text>`
      if (p.optimum && optimum[i]) {
        out += `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="18" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4 3"/>`
      }
    })
    if (k === 0) out += `<text x="${cx[k]}" y="${cy + r + 26}" font-size="10.5" text-anchor="middle" fill="#64748b">ropes (1,2) and (4,0) drop</text>`
    if (k === 1) out += `<text x="${cx[k]}" y="${cy + r + 26}" font-size="10.5" text-anchor="middle" fill="#64748b">rope (3,4) drops; nothing is left</text>`
    if (k === 2) out += `<text x="${cx[k]}" y="${cy + r + 26}" font-size="10.5" text-anchor="middle" fill="#64748b">violet rings: the optimum {0,2,4}</text>`
  })
  out += `<line x1="20" y1="206" x2="52" y2="206" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/><text x="60" y="210" font-size="10.5" fill="#334155">grabbed rope (matching)</text>`
  out += `<circle cx="212" cy="206" r="7" fill="#059669"/><text x="224" y="210" font-size="10.5" fill="#334155">pin kept by the recipe</text>`
  out += pill06c(390, 196, 'matching 2', '#dbeafe', '#1e293b')
  out += pill06c(486, 196, 'cover 4', '#dcfce7', '#047857')
  out += pill06c(566, 196, 'optimum 3', '#e2e8f0', '#1e293b')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three snapshots of the five-ring. First: the rope between pins 0 and 1 is grabbed and both pins turn green. Second: the rope between pins 2 and 3 is grabbed and pins 2 and 3 turn green, so the cover has four pins. Third: the same cover, with violet rings marking the pins 0, 2 and 4 of the optimal cover of size 3.">${out}</svg>`
}

/* Solution figure — the double-tree walk on the square: each tree edge is    */
/* walked out (blue) and back (violet), then the shortcut skips the revisits. */
function doubleTreeWalkSvg(): string {
  const W = 640, H = 240
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs>`
  out += `<marker id="a06c-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#2563eb"/></marker>`
  out += `<marker id="a06c-violet" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker>`
  out += `<marker id="a06c-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker>`
  out += `</defs>`
  const panels = [
    { title: 'The doubled walk: A → B → C → D → C → B → A = 24', sub: 'each tree edge twice: blue out, violet back', kind: 'walk' },
    { title: 'The shortcut tour: A → B → C → D → A = 16', sub: 'skip the revisits; straight home costs 4, not 12', kind: 'tour' },
  ]
  panels.forEach((p, i) => {
    const x0 = 120 + i * 300
    const L = x0 + 40, R = x0 + 150, T = 74, B = 184
    out += `<text x="${x0 + 95}" y="22" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${p.title}</text>`
    out += `<text x="${x0 + 95}" y="40" font-size="10.5" text-anchor="middle" fill="#64748b">${p.sub}</text>`
    if (p.kind === 'walk') {
      out += `<line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>`
      out += `<line x1="${L}" y1="${B - 3}" x2="${R}" y2="${B - 3}" stroke="#2563eb" stroke-width="2.5"/>`
      out += `<line x1="${R + 3}" y1="${B}" x2="${R + 3}" y2="${T}" stroke="#2563eb" stroke-width="2.5"/>`
      out += `<line x1="${R}" y1="${T - 3}" x2="${L + 10}" y2="${T - 3}" stroke="#2563eb" stroke-width="2.5" marker-end="url(#a06c-blue)"/>`
      out += `<line x1="${L}" y1="${T + 3}" x2="${R}" y2="${T + 3}" stroke="#7c3aed" stroke-width="2.5"/>`
      out += `<line x1="${R - 3}" y1="${T}" x2="${R - 3}" y2="${B}" stroke="#7c3aed" stroke-width="2.5"/>`
      out += `<line x1="${R}" y1="${B + 3}" x2="${L + 10}" y2="${B + 3}" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#a06c-violet)"/>`
      // revisit markers: hollow at C and B, solid at D and A
      out += `<circle cx="${R}" cy="${T}" r="6" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><text x="${R + 14}" y="${T - 4}" font-size="10.5" fill="#7c3aed">C again</text>`
      out += `<circle cx="${R}" cy="${B}" r="6" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><text x="${R + 14}" y="${B + 4}" font-size="10.5" fill="#7c3aed">B again</text>`
      out += `<circle cx="${L}" cy="${T}" r="6" fill="#1e293b"/><text x="${L - 12}" y="${T - 6}" font-size="10.5" text-anchor="end" fill="#334155">D, first visit</text>`
      out += `<circle cx="${L}" cy="${B}" r="6" fill="#1e293b"/><text x="${L - 12}" y="${B + 4}" font-size="10.5" text-anchor="end" fill="#334155">A, start and end</text>`
    } else {
      out += `<line x1="${L}" y1="${B}" x2="${R - 14}" y2="${B}" stroke="#059669" stroke-width="4" stroke-linecap="round" marker-end="url(#a06c-green)"/>`
      out += `<line x1="${R}" y1="${B}" x2="${R}" y2="${T + 14}" stroke="#059669" stroke-width="4" stroke-linecap="round" marker-end="url(#a06c-green)"/>`
      out += `<line x1="${R}" y1="${T}" x2="${L + 14}" y2="${T}" stroke="#059669" stroke-width="4" stroke-linecap="round" marker-end="url(#a06c-green)"/>`
      out += `<line x1="${L}" y1="${T}" x2="${L}" y2="${B - 14}" stroke="#059669" stroke-width="4" stroke-linecap="round" marker-end="url(#a06c-green)"/>`
      out += `<text x="${L + 12}" y="${(T + B) / 2 + 4}" font-size="10.5" font-weight="700" fill="#047857">4</text>`
      const corners: [number, number, string][] = [[L, B, 'A'], [R, B, 'B'], [R, T, 'C'], [L, T, 'D']]
      corners.forEach(([x, y, n]) => {
        out += `<circle cx="${x}" cy="${y}" r="6" fill="#1e293b"/>`
        const lx = x === L ? x - 14 : x + 14
        const ly = y === B ? y + 20 : y - 10
        out += `<text x="${lx}" y="${ly}" font-size="10.5" font-weight="700" text-anchor="${x === L ? 'end' : 'start'}" fill="#334155">${n}</text>`
      })
    }
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two panels of the square. Left: the doubled walk goes blue from A to B to C to D and violet back through C and B to A, each tree edge twice, for a length of 24; hollow dots mark C and B revisited. Right: the shortcut tour visits A, B, C and D once and returns straight home along the fourth side for a length of 16.">${out}</svg>`
}

/* Solution figure — the two knapsack fills: the density greedy's 18 against  */
/* the optimal 20, each as a ten-unit strip of weight.                         */
function knapsackFillSvg(): string {
  const W = 560, H = 160
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  const strip = (y: number, cells: { n: string; c: string; empty?: boolean }[], title: string, total: string, ink: string) => {
    let s = `<text x="20" y="${y - 6}" font-size="11" font-weight="700" fill="#1e293b">${title}</text>`
    cells.forEach((c, k) => {
      const x = 20 + k * 24
      s += `<rect x="${x}" y="${y}" width="22" height="22" rx="3" fill="${c.c}" stroke="${c.empty ? '#94a3b8' : 'none'}" stroke-width="1" stroke-dasharray="${c.empty ? '3 2' : '0'}"/>`
      if (!c.empty) s += `<text x="${x + 11}" y="${y + 15}" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">${c.n}</text>`
    })
    s += `<text x="290" y="${y + 15}" font-size="11" font-weight="700" fill="${ink}">${total}</text>`
    return s
  }
  const greedy: { n: string; c: string; empty?: boolean }[] = []
  for (let k = 0; k < 5; k++) greedy.push({ n: 'A', c: '#2563eb' })
  for (let k = 0; k < 4; k++) greedy.push({ n: 'B', c: '#059669' })
  greedy.push({ n: '', c: '#e2e8f0', empty: true })
  const best: { n: string; c: string; empty?: boolean }[] = []
  for (let k = 0; k < 4; k++) best.push({ n: 'B', c: '#059669' })
  for (let k = 0; k < 6; k++) best.push({ n: 'C', c: '#7c3aed' })
  out += strip(50, greedy, 'density greedy: A then B, one unit spare', 'weight 9, joy 18', '#2563eb')
  out += `<text x="290" y="${50 + 34}" font-size="10.5" fill="#dc2626">C (6) and D (3) do not fit</text>`
  out += strip(108, best, '0/1 optimum: B together with C', 'weight 10, joy 20', '#047857')
  out += `<text x="20" y="148" font-size="10.5" fill="#64748b">each square is one unit of bag capacity; the bag holds ten</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two strips of ten unit squares. The density greedy fills five squares with box A and four with box B, leaving one empty square: weight 9 and joy 18, because boxes C and D do not fit. The optimal pack fills four squares with box B and six with box C: weight 10 and joy 20.">${out}</svg>`
}

export const blocks06c: Block[] = [
  { kind: 'exercises', title: 'Exercises: Approximation', sets: [
    { level: 'L1', questions: [
      { q: 'Run the cover-by-matching recipe on the five-ring C5 with ropes (0,1), (1,2), (2,3), (3,4), (4,0), grabbing the first rope still standing each time. Give the matching, the cover, the optimum and the ratio.',
        solution: [
          'Sol. Grab the first rope still standing, (0,1): pins 0 and 1 join the cover, and ropes (1,2) and (4,0) drop because they touch those pins.',
          'Now, the next rope still standing is (2,3): pins 2 and 3 join, and rope (3,4) drops. No rope remains, so the matching has 2 edges and the cover is {0,1,2,3} with 4 pins.',
          'So, find the optimum by hand: pins {0, 2, 4} touch all five ropes, while two pins can touch at most four ropes, so the optimum is 3.',
          'Hence the ratio is $4 / 3$, under the promise of 2: matching 2, cover 4, optimum 3, ratio 4/3 < 2.',
        ], answer: 'matching 2, cover 4, optimum 3, ratio 4/3 < 2', figures: [
          { caption: 'The matching-to-cover construction on the five-ring: each grabbed rope (blue) hands its two pins to the cover (green); the violet rings mark the optimal cover {0,2,4} of size 3.', svg: matchingToCoverSvg() },
        ] },
      { q: 'Run the cover-by-matching recipe on the triangle with ropes (0,1), (1,2), (2,0). Give the matching size, the cover and the optimum. Is the ratio within the promise?',
        solution: [
          'Sol. Grab rope (0,1): pins 0 and 1 join the cover, and both other ropes drop, because (1,2) touches pin 1 and (2,0) touches pin 0.',
          'Now, the matching has 1 edge and the cover {0,1} has 2 pins.',
          'So, check the optimum: no single pin touches all three ropes, so the perfect cover needs 2 pins, and 2 is enough.',
          'Hence cover 2 = optimum 2 and the ratio is 1, which is under the promise of 2: on the triangle the recipe is exactly optimal.',
        ], answer: 'matching 1, cover 2 = optimum 2, ratio 1, within the promise' },
      { q: 'The square witness has houses at (0,0), (4,0), (4,4), (0,4) and a minimum spanning tree of weight 12. Compute the doubled walk, the shortcut tour and the general ceiling $2 \\times \\mathrm{OPT}$. Which number does the recipe actually return?',
        solution: [
          'Sol. The doubled walk uses each of the three tree edges exactly twice, so it costs $2 \\times 12 = 24$.',
          'Now, list the houses in first-visit order, A, B, C, D, and walk home along the fourth side: the shortcut tour costs $4 + 4 + 4 + 4 = 16$.',
          'So, the optimal tour is 16, because every tour has four edges of length at least 4, and the promised ceiling is $2 \\times 16 = 32$.',
          'Hence the recipe returns the tour of 16, which equals the optimum; the raw walk of 24 already sat under the ceiling, at $24 / 16 = 1.5$ times the optimum.',
        ], answer: 'doubled walk 24, shortcut tour 16 (the returned tour), ceiling 32', figures: [
          { caption: 'The double-tree walk: blue out along A, B, C, D and violet back through C and B to A, so each tree edge is walked twice for 24. The shortcut tour skips the hollow revisits and returns straight home for 16.', svg: doubleTreeWalkSvg() },
        ] },
      { q: 'Run greedy set cover on the universe {1,2,3,4,5,6} with the sets {1,2,3,4}, {3,4,5,6}, {5,6} and {1,2}. Which set is chosen first, which second, and how many sets are in the final cover?',
        solution: [
          'Sol. In round one the four sets would add 4, 4, 2 and 2 uncovered chores, so the first set in the list, {1,2,3,4}, is chosen and chores 5 and 6 remain.',
          'Now, in round two the sets would add 0, 2, 2 and 0, so the first to reach 2, {3,4,5,6}, is chosen and every chore is covered.',
          'So, the cover is [{1,2,3,4},{3,4,5,6}] with 2 sets.',
          'Hence greedy stops after two choices, and since no single set covers all six chores, 2 is also the optimum.',
        ], answer: 'first {1,2,3,4}, second {3,4,5,6}; the cover has 2 sets, equal to the optimum' },
    ] },
    { level: 'L2', questions: [
      { q: 'A bag holds 10 units. Boxes: A weighs 5 and brings joy 10, B weighs 4 and brings 8, C weighs 6 and brings 12, D weighs 3 and brings 3. Compute the four densities, run the density greedy, and find the 0/1 optimum.',
        solution: [
          'Sol. The densities are joy divided by weight: A $10 / 5 = 2.0$, B $8 / 4 = 2.0$, C $12 / 6 = 2.0$ and D $3 / 3 = 1.0$.',
          'Now, pack in density order: A uses 5 units for joy 10, then B uses 4 more for joy 18 and weight 9. C needs 6 units and D needs 3, and only 1 unit remains, so neither fits.',
          'So, check packs by hand: B with C weighs $4 + 6 = 10$ and earns $8 + 12 = 20$, and no other legal pack reaches 20, so the 0/1 optimum is 20.',
          'Hence the density greedy earns 18 while the optimum is 20: nine tenths on this bag, with no promise in general.',
        ], answer: 'densities [2.0, 2.0, 2.0, 1.0]; density greedy 18; 0/1 optimum 20', figures: [
          { caption: 'The two fills of the ten-unit bag: the density greedy packs A then B for joy 18 and leaves one unit unused; the optimal pack fills the bag with B and C for joy 20.', svg: knapsackFillSvg() },
        ] },
      { q: 'A bag holds 10 units. A feather weighs 1 and brings joy 2; a big box weighs 10 and brings joy 10. What does the density greedy earn, what is the optimum, and what happens to the ratio if the bag and the box both grow to weight $W$?',
        solution: [
          'Sol. The feather has density $2 / 1 = 2.0$ and the box has density $10 / 10 = 1.0$, so the greedy packs the feather first and earns 2.',
          'Now, the box needs 10 units and only 9 remain, so it stays out. The optimum takes the box alone and earns 10.',
          'So, the ratio of optimum to greedy is $10 / 2 = 5$: the greedy earned one fifth of what was possible.',
          'Hence if the bag and the box both have weight $W$, the greedy still earns 2 while the optimum is $W$, so the ratio $W / 2$ grows without limit and no constant promise exists.',
        ], answer: 'greedy 2, optimum 10, ratio 5; in general the ratio is W/2, which is unbounded' },
      { q: 'The harmonic bound for greedy set cover on a universe of 6 elements is $H_6$. Compute $H_6$ as a fraction and as a decimal, compute $\\ln 6$, and state the largest number of sets the greedy may pick when the optimum uses 2 sets.',
        solution: [
          'Sol. Add the six blocks: $H_6 = 1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6 = 49/20 = 2.45$.',
          'Now, the natural logarithm is $\\ln 6 = 1.791759$, which sits under $H_6$, just as the approximation $H_6 \\approx \\ln 6 + 0.5772$ predicts.',
          'So, multiply the promise by the optimum: $2.45 \\times 2 = 4.9$, and a count of sets is a whole number.',
          'Hence the greedy may pick at most 4 sets on such an instance, while on our six chores it picked only 2.',
        ], answer: 'H₆ = 49/20 = 2.45, ln 6 = 1.791759; at most 4 sets when the optimum is 2' },
      { q: 'On some graph the cover-by-matching recipe grabs a maximal matching of 3 edges. How many vertices does its cover have? If the true optimum has 4 vertices, what is the ratio, and is it within the promise?',
        solution: [
          'Sol. Every grabbed edge contributes its two endpoints, so the cover has $2 \\times 3 = 6$ vertices.',
          'Now, the matching is the sizing stick: every vertex cover needs at least 3 vertices, and this graph\'s optimum has 4, which respects the stick.',
          'So, the ratio of the recipe to the optimum is $6 / 4 = 3 / 2$.',
          'Hence the ratio 1.5 is under the promise of 2, and the recipe kept 2 more vertices than necessary.',
        ], answer: 'cover 6 vertices; ratio 6/4 = 1.5, within the promise of 2' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove that the cover-by-matching recipe is a 2-approximation: show that the grabbed edges form a matching, that the returned cover has twice as many vertices as the matching has edges, and that every vertex cover has at least one vertex per grabbed edge.',
        solution: [
          'Sol. When an edge $(u, v)$ is grabbed, every edge touching $u$ or $v$ is deleted at once, so no later grab can use $u$ or $v$; hence the grabbed edges share no endpoint and form a matching $M$.',
          'Now, each grabbed edge adds exactly its two endpoints to $C$, and no vertex is added twice, so $|C| = 2\\,|M|$.',
          'So, take any vertex cover, in particular an optimal one: each grabbed edge must be covered, so the cover contains at least one endpoint of every edge of $M$, and because those edges are disjoint the chosen endpoints are all different.',
          'Hence the optimum has at least $|M|$ vertices, and $|C| = 2\\,|M| \\le 2 \\times \\mathrm{OPT}$, so the recipe is a 2-approximation.',
        ], answer: '|C| = 2|M| and the optimum has at least |M| vertices, hence |C| is at most twice the optimum: a 2-approximation' },
      { q: 'Prove that the double-tree tour is a 2-approximation for TSP whenever the costs satisfy the triangle inequality.',
        solution: [
          'Sol. Delete any one edge from an optimal tour; what remains is a spanning tree, so it costs at least as much as a minimum spanning tree, and $c(T) \\le \\mathrm{OPT}$.',
          'Now, the doubled walk traverses each tree edge exactly twice, so it costs $2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}$.',
          'So, the shortcut tour replaces each detour through an already-visited vertex by a direct edge, and the triangle inequality says the direct edge costs no more than the detour; hence the tour costs at most the walk.',
          'Hence tour $\\le$ walk $= 2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}$, and the recipe runs in polynomial time, so it is a 2-approximation.',
        ], answer: 'tour is at most 2 times the tree weight, which is at most 2 times the optimum: a 2-approximation' },
      { q: 'Show that if TSP without the triangle inequality had a polynomial-time $\\rho$-approximation for some constant $\\rho$, then P = NP. Use this construction: give every edge of a graph $G$ with $n$ vertices the cost 1, and every pair that is not an edge the cost $M = \\rho n + 1$.',
        solution: [
          'Sol. Suppose a fast recipe promised the constant ratio $\\rho$. Build the complete graph on the vertices of $G$ with cost 1 on every edge of $G$ and cost $M = \\rho n + 1$ on every pair that is not an edge.',
          'Now, if $G$ has a Hamiltonian cycle, that cycle is a tour of cost $n$, so the optimum is $n$ and the recipe returns a tour of cost at most $\\rho \\times n$.',
          'So, a tour that uses even one non-edge costs at least $M + (n - 1) = \\rho n + n$, which is more than $\\rho \\times n$; therefore the returned tour uses only edges of $G$ and is a Hamiltonian cycle of $G$.',
          'Hence the returned tour costs at most $\\rho n$ exactly when $G$ has a Hamiltonian cycle, so the recipe would decide that NP-complete question in polynomial time, and P = NP.',
        ], answer: 'a tour within the ratio can only use edges of G, so the recipe would decide Hamiltonian cycle fast; no constant ratio exists unless P = NP' },
      { q: 'On the bag of capacity 10 with boxes A (5,10), B (4,8), C (6,12), D (3,3), show that the fractional optimum, where boxes may be cut, is 20, the same as the 0/1 optimum, while the density greedy earns 18. Explain why this does not contradict the feather-and-box failure.',
        solution: [
          'Sol. In the fractional bag, take all of A and all of B for weight 9 and joy 18, then cut 1 unit from the densest remaining box C, whose density is 2.0, for 2 more joy: the fractional total is 20.',
          'Now, a fractional pack can never earn less than any whole-box pack, and the whole-box pack B with C already earns 20, so the fractional optimum is exactly 20.',
          'So, the density greedy, forced to keep boxes whole, stops at 18 and cannot take the 1-unit slice of C that would complete the fractional pack.',
          'Hence the 18 is nine tenths of the optimum on this bag by luck: in the feather-and-box bag the same rule earns 2 against an optimum of 10, so one good instance does not make a promise.',
        ], answer: 'fractional optimum 20 = 0/1 optimum 20; the whole-box greedy earns 18 here, which is luck rather than a guarantee' },
    ] },
  ] },
]
