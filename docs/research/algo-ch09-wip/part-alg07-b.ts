import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.7 THE DOORSTEP: THE PROOF THEORY — CS RUN 79, seat alg07, part B.   */
/* Part two: the crossover witness (10^2 = 100 < 2^10 = 1024, yet        */
/* n^10 = 10^10 at n = 10), the witness reduction SAT -> 3-SAT           */
/* (3 literals per clause, 8 assignments per clause, 1024 total,        */
/* 30 checks to verify, at most 10 auxiliary variables per clause),      */
/* the historical pins Cook-Levin 1971 and Karp 1972 (21 problems),      */
/* the doorstep hand-off, the 5x5 quiz pinned [0,3,4,2,2] and the       */
/* formula cards. All numbers are our engine's (pin_check_alg9.py       */
/* section 9.7). SVG law as in part A: sanctioned palette, aria-label   */
/* on every svg, Unicode superscripts only inside SVG text.              */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill07b(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 5 — the crossover witness: three bars at n = 10 on a      */
/* logarithmic height scale. n² = 100 dips under the dashed 1024 line,  */
/* 2¹⁰ = 1024 sits on it, and n¹⁰ = 10,000,000,000 towers above.         */
function crossOverSvg(): string {
  const W = 640
  const H = 336
  const base = 252
  const top = 72
  const scale = (base - top) / 10.5
  const bars = [
    { cx: 150, lg: Math.log10(100), value: '100', name: 'n² at n = 10', sub: 'the tidy square', fill: '#2563eb' },
    { cx: 320, lg: Math.log10(1024), value: '1024', name: '2ⁿ at n = 10', sub: 'the doubling family', fill: '#dc2626' },
    { cx: 490, lg: 10, value: '10,000,000,000', name: 'n¹⁰ at n = 10', sub: 'the fat polynomial', fill: '#7c3aed' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Same playground, three racers: the crossover witness at n = 10</text>`
  out += `<text x="${W / 2}" y="44" font-size="10.5" text-anchor="middle" fill="#64748b">bar heights on a logarithmic scale — one band is a tenfold jump</text>`
  const lineY = base - Math.log10(1024) * scale
  out += `<line x1="56" y1="${lineY.toFixed(1)}" x2="622" y2="${lineY.toFixed(1)}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4"/>`
  out += `<text x="546" y="${(lineY - 6).toFixed(1)}" font-size="10.5" fill="#dc2626">the 2¹⁰ = 1024 line</text>`
  bars.forEach((b) => {
    const h = b.lg * scale
    const y = base - h
    out += `<rect x="${b.cx - 48}" y="${y.toFixed(1)}" width="96" height="${h.toFixed(1)}" rx="5" fill="${b.fill}"/>`
    out += `<text x="${b.cx}" y="${(y - 7).toFixed(1)}" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${b.value}</text>`
    out += `<text x="${b.cx}" y="274" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">${b.name}</text>`
    out += `<text x="${b.cx}" y="290" font-size="10.5" text-anchor="middle" fill="#64748b">${b.sub}</text>`
  })
  out += `<line x1="56" y1="${base}" x2="622" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="${W / 2}" y="316" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">at the same n = 10 the small power wins the race and the big power loses it</text>`
  out += `<text x="${W / 2}" y="330" font-size="10.5" text-anchor="middle" fill="#64748b">that is why constants and exponents both matter — count, never guess</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three bars measured at n equals ten on a logarithmic height scale. The blue bar, n squared, is 100 and dips below the dashed 1024 line. The red bar, 2 to the n, is exactly 1024 and sits on the line. The violet bar, n to the tenth, is ten billion and towers far above it. The small power beats the exponential at n equals ten, and the big power loses to it.">${out}</svg>`
}

/* Body figure 6 — the clause-to-gadget reduction sketch. A five-literal */
/* clause splits into three 3-literal clauses chained by two helper      */
/* switches y₁ and y₂: the shape of the SAT-to-3-SAT translation.        */
function gadgetSvg(): string {
  const W = 640
  const H = 312
  const chip = (x: number, y: number, label: string, helper: boolean): number => {
    const w = Math.round(label.length * 6.3 + 14)
    out += `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${helper ? '#fef9c3' : '#ffffff'}" stroke="${helper ? '#7c3aed' : '#2563eb'}" stroke-width="1.5"/>`
    out += `<text x="${x + w / 2}" y="${y + 15}" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">${label}</text>`
    return w
  }
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07b-violet" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The clause-to-gadget reduction: one wide clause becomes a chain of small ones</text>`
  out += `<rect x="70" y="50" width="500" height="38" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>`
  out += `<text x="320" y="74" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">a wide clause: l₁ ∨ l₂ ∨ l₃ ∨ l₄ ∨ l₅ — five literals</text>`
  out += `<line x1="320" y1="88" x2="320" y2="116" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#a07b-violet)"/>`
  out += `<text x="334" y="108" font-size="10.5" fill="#7c3aed">split with helper switches y₁ and y₂</text>`
  const boxes = [
    { x: 25, chips: ['l₁', 'l₂', 'y₁'] },
    { x: 227, chips: ['¬y₁', 'l₃', 'y₂'] },
    { x: 429, chips: ['¬y₂', 'l₄', 'l₅'] },
  ]
  boxes.forEach((b) => {
    out += `<rect x="${b.x}" y="122" width="186" height="66" rx="8" fill="#dbeafe" stroke="#94a3b8" stroke-width="1"/>`
    let cx = b.x + 14
    b.chips.forEach((label, i) => {
      const helper = label.startsWith('y') || label.startsWith('¬')
      const w = chip(cx, 136, label, helper)
      cx += w
      if (i < 2) {
        out += `<text x="${cx + 9}" y="151" font-size="11" fill="#64748b">∨</text>`
        cx += 26
      }
    })
    out += `<text x="${b.x + 93}" y="176" font-size="10.5" text-anchor="middle" fill="#64748b">a clause of exactly 3 literals</text>`
  })
  out += `<text x="${W / 2}" y="216" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">a k-literal clause becomes k − 2 clauses of 3 literals, using k − 3 auxiliary variables</text>`
  out += `<text x="${W / 2}" y="236" font-size="10.5" text-anchor="middle" fill="#64748b">our engine budgets at most 10 auxiliary variables per clause — any clause up to 13 literals tames</text>`
  out += pill07b(141, 256, 'yes stays yes — no stays no: the promise of a reduction', '#dcfce7', '#047857')
  out += `<text x="${W / 2}" y="300" font-size="10.5" text-anchor="middle" fill="#64748b">the helper switches are fresh: they appear in no other clause, so they cannot disturb the rest</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The reduction gadget. A wide clause with five literals becomes three clauses of three literals. The first holds l one, l two and the helper y one. The second holds not y one, l three and the helper y two. The third holds not y two, l four and l five. Two helper switches are used, and the yes-or-no answer is preserved.">${out}</svg>`
}

/* Body figure 7 — the verify-in-30-checks flow. A handed assignment of  */
/* ten settings walks ten clause rows of three ticks each and earns the  */
/* green stamp: 10 clauses × 3 literals = 30 checks.                     */
function verifyFlowSvg(): string {
  const W = 640
  const H = 312
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07b-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#2563eb"/></marker><marker id="a07b-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Verify one handed assignment: 10 clauses × 3 literals = 30 checks</text>`
  out += `<rect x="24" y="88" width="128" height="104" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`
  out += `<text x="88" y="112" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">a handed</text>`
  out += `<text x="88" y="128" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">assignment</text>`
  out += `<text x="88" y="152" font-size="10.5" text-anchor="middle" fill="#64748b">10 settings,</text>`
  out += `<text x="88" y="168" font-size="10.5" text-anchor="middle" fill="#64748b">one per switch</text>`
  out += `<line x1="152" y1="140" x2="220" y2="140" stroke="#2563eb" stroke-width="2.5" marker-end="url(#a07b-blue)"/>`
  out += `<line x1="228" y1="76" x2="228" y2="229" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="222" y1="76" x2="234" y2="76" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="222" y1="229" x2="234" y2="229" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="216" y="156" font-size="10.5" text-anchor="end" fill="#64748b">10 clauses</text>`
  out += `<text x="284" y="66" font-size="10.5" text-anchor="middle" fill="#64748b">3 checks per clause</text>`
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 3; c++) {
      const cx = 246 + c * 34
      const cy = 82 + r * 17
      out += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>`
      out += `<path d="M${cx - 3.5} ${cy} L${cx - 0.5} ${cy + 3} L${cx + 4.5} ${cy - 3.5}" stroke="#059669" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    }
  }
  out += `<line x1="326" y1="155" x2="384" y2="155" stroke="#059669" stroke-width="2.5" marker-end="url(#a07b-green)"/>`
  out += `<rect x="392" y="112" width="170" height="86" rx="12" fill="#dcfce7" stroke="#047857" stroke-width="2.5"/>`
  out += `<text x="477" y="146" font-size="12" font-weight="700" text-anchor="middle" fill="#047857">all 30 checks pass</text>`
  out += `<text x="477" y="168" font-size="10.5" text-anchor="middle" fill="#047857">the assignment is verified</text>`
  out += `<text x="392" y="222" font-size="10.5" fill="#dc2626">one failing check ends the walk:</text>`
  out += `<text x="392" y="236" font-size="10.5" fill="#dc2626">stop early — the answer is no</text>`
  out += `<text x="${W / 2}" y="266" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">10 clauses × 3 literals = 30 checks to verify one assignment</text>`
  out += `<text x="${W / 2}" y="286" font-size="10.5" text-anchor="middle" fill="#64748b">checking is a stroll; finding may be the expedition — the checker never searches, it only ticks</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The checking flow. A handed assignment of ten settings enters a grid of ten clause rows, each with three ticked literal checks, thirty checks in all, and comes out through a green arrow to a stamp reading all 30 checks pass. A note adds that one failing check ends the walk early with the answer no.">${out}</svg>`
}

/* Body figure 8 — the historical timeline: Cook-Levin 1971, Karp 1972   */
/* (21 problems), and the doorstep where this lesson hands over the map. */
function timelineSvg(): string {
  const W = 640
  const H = 292
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07b-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#64748b"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Two years that built the doorstep — then the hand-off</text>`
  out += `<line x1="60" y1="150" x2="580" y2="150" stroke="#94a3b8" stroke-width="2.5"/>`
  out += `<line x1="170" y1="150" x2="300" y2="150" stroke="#64748b" stroke-width="2" marker-end="url(#a07b-grey)"/>`
  out += `<line x1="350" y1="150" x2="494" y2="150" stroke="#64748b" stroke-width="2" marker-end="url(#a07b-grey)"/>`
  out += `<circle cx="150" cy="150" r="9" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>`
  out += `<text x="150" y="122" font-size="14" font-weight="700" text-anchor="middle" fill="#1e293b">1971</text>`
  out += `<text x="150" y="178" font-size="11" font-weight="700" text-anchor="middle" fill="#2563eb">Cook-Levin 1971</text>`
  out += `<text x="150" y="194" font-size="10.5" text-anchor="middle" fill="#334155">SAT is NP-complete —</text>`
  out += `<text x="150" y="208" font-size="10.5" text-anchor="middle" fill="#334155">the first anchor</text>`
  out += `<circle cx="330" cy="150" r="9" fill="#7c3aed" stroke="#ffffff" stroke-width="2"/>`
  out += `<text x="330" y="122" font-size="14" font-weight="700" text-anchor="middle" fill="#1e293b">1972</text>`
  out += `<text x="330" y="178" font-size="11" font-weight="700" text-anchor="middle" fill="#7c3aed">Karp 1972 (21 problems)</text>`
  out += `<text x="330" y="194" font-size="10.5" text-anchor="middle" fill="#334155">hardness becomes portable —</text>`
  out += `<text x="330" y="208" font-size="10.5" text-anchor="middle" fill="#334155">twenty-one reductions</text>`
  out += `<rect x="508" y="128" width="24" height="44" rx="3" fill="#334155"/>`
  out += `<circle cx="526" cy="152" r="2" fill="#e2e8f0"/>`
  out += `<rect x="502" y="172" width="36" height="6" rx="2" fill="#cbd5e1"/>`
  out += `<text x="520" y="122" font-size="14" font-weight="700" text-anchor="middle" fill="#dc2626">today</text>`
  out += `<text x="520" y="194" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">the doorstep</text>`
  out += `<text x="520" y="208" font-size="10.5" text-anchor="middle" fill="#334155">this book hands you the map;</text>`
  out += `<text x="520" y="222" font-size="10.5" text-anchor="middle" fill="#334155">the proof theory lives next door</text>`
  out += `<text x="${W / 2}" y="266" font-size="10.5" text-anchor="middle" fill="#64748b">the dates are exact pins: Cook-Levin 1971, Karp 1972 (21 problems) — the proofs live behind the door</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A timeline with three stations. In 1971, Cook and Levin prove satisfiability NP-complete, the first anchor. In 1972, Karp reduces it to 21 problems, and hardness becomes portable. A third station drawn as a small door marks today, the doorstep where this lesson hands over the map and the proof theory lives next door.">${out}</svg>`
}

export const blocks07b: Block[] = [
  { kind: 'heading', text: 'The Crossover Witness' },
  { kind: 'para', text: 'Return to the kitchen table. Last stretch, the tidy square won the race at n = 10. Say it once more, because the engine pins it: at n = 10, **10^2 = 100 < 2^10 = 1024**. One hundred against one thousand and twenty-four. The polynomial is the smaller pile of chores. Good. Remember the blue block in the grid.' },
  { kind: 'para', text: 'Now meet the other polynomial. Keep the same n = 10 and raise the power to ten: **n^10 = 10^10 at n = 10**. That is ten billion. Against the exponential\'s 1024, this polynomial loses by a factor of nearly ten million. The giant, this time, is the one wearing the polynomial badge.' },
  { kind: 'figure', caption: 'The crossover witness at n = 10, all three bars on one logarithmic scale. The blue bar n² = 100 dips under the dashed 1024 line. The red bar 2ⁿ = 1024 sits on it. The violet bar n¹⁰ = 10,000,000,000 towers above both. Small power wins, big power loses, same afternoon.', svg: crossOverSvg() },
  { kind: 'equation', latex: 'n = 10: \\quad 10^2 = 100 \\;<\\; 2^{10} = 1024, \\qquad \\text{yet} \\qquad n^{10} = 10^{10} \\;\\gg\\; 2^{10} = 1024', note: 'Both facts live at the same n = 10. A small power beats the exponential; a big power loses to it. Constants and exponents both matter.' },
  { kind: 'callout', tone: 'warn', title: 'Polynomial does not mean small', text: 'A common slip is reading *polynomial* as *small at every size*. At n = 10 the degree-two polynomial n² = 100 beats 2^10 = 1024, while the degree-ten polynomial n^10 = 10^10 loses to it. In five-year-old words: a big kid and a small kid can both wear the same team shirt — the shirt does not tell you who wins the race. The label is a promise about the distant future; the count is what you feel today.' },
  { kind: 'para', text: 'Which one wins in the end? The exponential. Always. Grow n far enough and $2^n$ swamps any fixed $n^k$ — that is the theorem the labels encode, and it is a real theorem. But *far enough* can be very far away, and at n = 10 the honest answer is: count, do not guess. That is the whole crossover witness. Two truths, one playground, no contradiction — only a lesson about trusting arithmetic over adjectives.' },
  { kind: 'heading', text: 'A Witness Reduction: from SAT to 3-SAT' },
  { kind: 'para', text: 'Now for the second witness — the one that shows how hardness gets *passed along* like a hot potato. Meet **SAT**, the satisfiability problem. Name-and-gloss: SAT is the puzzle of a story written with true-false switches. Each switch is a variable. The story is a bundle of clauses joined by *and*. A clause is a short list joined by *or*. The question is narrow: does one setting of the switches make every clause true at once? A setting that works is called a **satisfying assignment**.' },
  { kind: 'para', text: 'And meet **3-SAT**, the same game with one rule tightened: every clause must hold exactly **3 literals per clause**. A *literal* is a switch or its flip — the switch up, or the switch down. That is the whole difference. One rule, one line, and the problem becomes the most famous member of the hardest club.' },
  { kind: 'para', text: 'Count the small pieces first — the engine insists on it. The three literals of one clause rest on at most three switches, so a clause carries **8 assignments per clause**: $2^3 = 8$. But the whole formula is stricter than any single clause. With ten variables there are **2^10 = 1024 total** settings, and the clauses must all be happy *together*. That togetherness is exactly where the difficulty lives.' },
  { kind: 'figure', caption: 'The clause-to-gadget reduction sketch. A five-literal clause splits into three clauses of exactly 3 literals per clause, chained by two fresh helper switches. In general a k-literal clause becomes k − 2 clauses using k − 3 auxiliary variables — and our engine budgets at most 10 auxiliary variables per clause.', svg: gadgetSvg() },
  { kind: 'para', text: 'Here is the reduction sketch in slow motion — the toy machine that turns one problem into another. Take a long clause with k literals. It is too wide for 3-SAT. So build a gadget: introduce helper switches — **auxiliary variables** — and chain the literals into small 3-literal clauses joined by the helpers. A clause of k literals becomes k − 2 clauses of 3 literals, using k − 3 auxiliary variables. Our engine budgets **at most 10 auxiliary variables per clause** — enough to tame any clause of up to 13 literals.' },
  { kind: 'list', marker: 'roman', items: [
    'The translation runs in polynomial time — the gadget builder is quick, or the whole trick collapses.',
    'Yes stays yes — a satisfying assignment for the original formula turns into one for the gadget.',
    'No stays no — if the original formula is unsatisfiable, no assignment satisfies the gadget.',
  ] },
  { kind: 'para', text: 'Those three promises are the entire contract of a reduction. Keep them and you may carry hardness from an old problem to a new one, like carrying a flame from one candle to the next. Break any one of them and the flame dies in the wind. The theory course behind the door spends whole weeks on keeping such promises airtight.' },
  { kind: 'figure', caption: 'The verify-in-30-checks flow. A handed assignment of ten settings walks ten clause rows, three ticks per row, and earns the green stamp: 10 clauses × 3 literals = 30 checks. One failing check ends the walk early with a no.', svg: verifyFlowSvg() },
  { kind: 'para', text: 'Watch the checking side do its gentle work. Take a 10-variable 3-CNF with 10 clauses. Someone hands you an assignment — ten settings, written down. Verify it: **30 checks to verify** — 10 clauses × 3 literals = 30 look-ups, one per literal. Each check asks one small question: is this literal true under the setting? Thirty ticks, and the verdict is yours.' },
  { kind: 'example', title: 'Verify one assignment in 30 checks', steps: [
    'Sol. Take the handed assignment — ten written settings, one per variable — and walk the clauses one at a time.',
    'Now, open the first clause: it holds 3 literals, so spend 3 checks, one per literal, and the clause passes the moment any literal reads true.',
    'So, repeat for all 10 clauses: each costs at most 3 checks, and the ledger fills to 10 × 3 = 30 checks.',
    'Hence one full assignment verifies in 30 checks — polynomial, gentle, and completely independent of how hard the assignment was to find.',
  ], answer: 'one assignment of the 10-clause witness verifies in 30 checks' },
  { kind: 'para', text: 'Feel the asymmetry with your hands. Verifying one assignment: 30 checks. Finding one by brute force: up to 1024 assignments, 30 checks each — 30,720 checks on the worst afternoon, and the census tells you what happens when the variable count grows. Checking is a stroll in the park. Finding, maybe, is the expedition. Nobody has proven the expedition is necessary. Nobody has found a shortcut either.' },
  { kind: 'table', caption: 'The pinned registers of this lesson — every one computed by our engine before a word of prose was written.', head: ['register', 'value', 'what it counts'], rows: [
    ['exponent census', '2^10 = 1024', 'settings of ten switches'],
    ['exponent census', '2^20 = 1,048,576', 'settings of twenty switches'],
    ['exponent census', '2^50 ~ 1.1259e15', 'settings of fifty switches'],
    ['factorial census', '10! = 3,628,800', 'orders of ten toys in a row'],
    ['the clock at 1 op/ns', '2^30 ~ 1.074 s', 'one noisy second'],
    ['the clock at 1 op/ns', '2^40 ~ 1099.5 s', 'about eighteen minutes'],
    ['the clock at 1 op/ns', '2^64 ~ 584.5 years at 1 op/ns', 'more than five centuries'],
    ['the clause rule', '3 literals per clause', 'the tightening that makes 3-SAT'],
    ['the clause count', '8 assignments per clause', 'the 2³ settings of one clause'],
    ['the formula count', '1024 total', 'assignments of ten variables'],
    ['the checking cost', '30 checks to verify', '10 clauses × 3 literals'],
    ['the reduction budget', '10 auxiliary variables per clause', 'our SAT to 3-SAT gadget'],
  ] },
  { kind: 'heading', text: 'The Historical Pins' },
  { kind: 'callout', tone: 'historical', title: 'Two years that built the doorstep', text: 'In **Cook-Levin 1971**, Stephen Cook and Leonid Levin showed, independently, that satisfiability is NP-complete — the first problem proven to be as hard as everything in NP, the anchor for every reduction to come. In **Karp 1972 (21 problems)**, Richard Karp reduced that anchor to twenty-one famous problems in one paper, and the hardest club suddenly had a crowd. Keep the dates exact in your notes: 1971 for the first proof, 1972 for the twenty-one. The proofs themselves live behind the door this lesson stops at.' },
  { kind: 'figure', caption: 'The historical timeline. The two pins stand exact — Cook-Levin 1971 and Karp 1972 (21 problems) — and then the line reaches the doorstep: this book hands over the map, and the proof theory lives next door.', svg: timelineSvg() },
  { kind: 'para', text: 'Why should a baker care about two old years? Because they made hardness *portable*. Before 1971, calling a problem hard was an opinion, backed by a feeling. After 1972, you can prove your problem is at least as hard as a known anchor — using a reduction, the same gadget game we sketched from SAT to 3-SAT. A feeling became a certificate. That is the tool this lesson only points at; the theory course behind the door sharpens it until it cuts.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE-style papers lean on the NP and NP-hard pole: the definitions of P and NP, what a certificate must satisfy, the direction of a reduction, and small counting numericals like our 30-check verification or the 2^30 ~ 1.074 s clock reading. These are exam-style patterns written fresh for this lesson in the GATE manner — none of them is a question from a real past paper, and this book will never claim otherwise.' },
  { kind: 'heading', text: 'The Doorstep Hand-Off' },
  { kind: 'para', text: 'So here you stand, exactly on the doorstep. This book is a book of *recipes* — sorting, matching, hashing, dynamic programming, approximation. The proof theory behind P and NP — completeness, the Cook-Levin machinery, the fine print that keeps reductions airtight — belongs to another shelf altogether: the Theory of Computation course. This lesson does not pretend to open that door. It does something humbler and more useful: it hands you the map.' },
  { kind: 'para', text: 'And the map is honest. You now know what P means: the find-fast club. You know what NP means: the check-fast club. You know why checking beats finding on a brute-force afternoon — 30 checks against 1024 assignments. You know why the exponent census makes the stakes real: 2^30 ~ 1.074 s today, 2^64 ~ 584.5 years tomorrow. And you know the two dates that turned a fog into a science. That is a full pocket of map for one lesson.' },
  { kind: 'callout', tone: 'insight', title: 'The doorstep itself', text: 'The door did not open today, and that is not failure — it is honesty. You now know why *easy to check, hard to find* is a precise statement and not a shrug. When you meet NP-complete problems in an exam hall or a theory course, you will know exactly what the words cost: 1024 assignments here, 584.5 years there. The map is yours. The territory begins behind the door.' },
  { kind: 'para', text: 'One last picture to carry away. The green key sits in every pocket: checking is polynomial, warm, and ours. The red key is still missing: finding fast is a dream that nobody has proven impossible. Between the two, the doorstep — and the wisest sentence written on it: *nobody knows yet*. Say that sentence without embarrassment. It took Cook, Levin and Karp to earn it.' },
  { kind: 'formula', name: 'The class P', latex: 'P = \\{\\, L : \\text{an algorithm decides } L \\text{ in } O(n^k) \\text{ steps for some fixed } k \\,\\}', note: 'The find-fast club. Sorting, searching, multiplying — most of this book lives here.' },
  { kind: 'formula', name: 'The class NP', latex: '\\text{NP} = \\{\\, L : \\text{every yes-instance of } L \\text{ has a certificate checkable in } O(n^k) \\text{ steps} \\,\\}', note: 'The check-fast club. The honest nickname: the answers you can check fast.' },
  { kind: 'formula', name: 'The exponent census', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576, \\qquad 2^{50} \\approx 1.1259 \\times 10^{15}, \\qquad 10! = 3{,}628{,}800', note: 'Four headcounts from our engine. Ten more switches multiply the count by 1024.' },
  { kind: 'formula', name: 'The clock at one op per ns', latex: '2^{30} \\approx 1.074\\ \\text{s}, \\qquad 2^{40} \\approx 1099.5\\ \\text{s}, \\qquad 2^{64} \\approx 584.5\\ \\text{years}', note: 'At 1 op/ns. A machine 1024 times faster buys exactly ten more switches.' },
  { kind: 'formula', name: 'The verification cost', latex: 'm \\text{ clauses} \\times 3 \\text{ literals} = 3m \\text{ checks}, \\qquad 10 \\times 3 = 30', note: 'Checking one assignment of the 10-clause witness costs 30 checks; a brute-force sweep of all 1024 total assignments costs 30,720.' },
  { kind: 'formula', name: 'The reduction budget', latex: 'k \\text{ literals} \\;\\Longrightarrow\\; (k - 2) \\text{ clauses of 3 literals with } (k - 3) \\text{ auxiliary variables}', note: 'Our engine budgets at most 10 auxiliary variables per clause — any clause of up to 13 literals tames.' },
  { kind: 'quiz', title: 'Doorstep quiz', items: [
    { q: 'Which sentence describes the class NP exactly?', options: [
      'Decision problems whose yes-answers carry a certificate that a polynomial-time checker can verify',
      'Decision problems that an algorithm can always solve in polynomial time',
      'Problems that no computer will ever be able to solve',
      'Problems whose answers need exponential time just to be checked',
      'Only the problems that appear in the Karp 1972 list',
    ], answer: 0, explain: 'NP is the check-fast club: a yes-answer arrives with a certificate, and a polynomial-time checker confirms it. The second option describes P, the find-fast club. The fourth flips the promise backwards — checking is exactly what NP makes cheap. The third and fifth invent definitions the theory never wrote.' },
    { q: 'Our clock performs one operation per nanosecond. About how long does a brute-force run of 2^40 operations take?', options: [
      'About 1.074 seconds',
      'About 584.5 years',
      'About 30 microseconds',
      'About 1099.5 seconds',
      'About 3,628,800 seconds',
    ], answer: 3, explain: 'The engine pinned it: 2^40 ~ 1099.5 s at 1 op/ns — eighteen minutes and a half. The 1.074 s belongs to 2^30, the 584.5 years to 2^64, and 3,628,800 is the factorial 10!, a count of toy orders, not a clock reading. The microseconds figure was invented purely as a distractor.' },
    { q: 'A 10-variable 3-CNF formula has 10 clauses. Verifying one handed assignment costs how many single-literal checks?', options: [
      '8',
      '1024',
      '10',
      '3',
      '30',
    ], answer: 4, explain: 'Each clause holds 3 literals per clause and ten clauses wait in line, so the checker spends 10 × 3 = 30 checks — the pinned 30 checks to verify. The 8 counts the assignments per clause, the 1024 counts the total assignments, the 10 counts clauses, and the 3 counts literals in one clause: every smaller number is a true register answering a different question.' },
    { q: 'At n = 10, which comparison is true?', options: [
      '2^10 = 1024 < 10^2 = 100',
      'n^10 = 10^10 < 2^10 = 1024',
      '10^2 = 100 < 2^10 = 1024',
      '10^2 = 100 = 2^10 = 1024',
      '2^10 = 1024 < 10',
    ], answer: 2, explain: 'The pinned crossover reads 10^2 = 100 < 2^10 = 1024: at n = 10 the small polynomial wins the race. The first option reverses that inequality, the second reverses the other true fact (n^10 = 10^10 towers over 1024), the fourth denies the gap entirely, and the fifth is false by a mile.' },
    { q: 'In our SAT-to-3-SAT sketch, how many auxiliary variables does the engine budget per clause at most?', options: [
      '3, one per literal',
      '8, one per assignment of a clause',
      '10',
      '30, one per check',
      '1024, one per assignment',
    ], answer: 2, explain: 'The budget is at most 10 auxiliary variables per clause — enough for any clause of up to 13 literals, since a k-literal clause needs k − 3 helpers. The 3 counts literals per clause, the 8 counts assignments per clause, the 30 counts the checks to verify, and the 1024 counts the total assignments: all pinned registers, all answering other questions.' },
  ] },
]
