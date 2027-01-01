import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 9.7 THE DOORSTEP: THE PROOF THEORY — CS RUN 79, seat alg07, part C.   */
/* The exercises block: L1 / L2 / L3 with 4 + 4 + 4 questions, every      */
/* solution a Sol. / Now, / So, / Hence staircase of full sentences with  */
/* a terminal Hence line and no step numbers. Every number re-derives     */
/* from the pinned registers (2^10 = 1024; 2^20 = 1,048,576;              */
/* 2^50 ~ 1.1259e15; 10! = 3,628,800; 2^30 ~ 1.074 s; 2^40 ~ 1099.5 s;    */
/* 2^64 ~ 584.5 years at 1 op/ns; 3 literals per clause; 8 assignments   */
/* per clause; 1024 total; 30 checks to verify; at most 10 auxiliary     */
/* variables per clause) or from the exercise-only witnesses checked     */
/* by hand: 1024 × 30 = 30,720 checks; 1099.5 × 1024 ≈ 1,125,900 s;       */
/* 10! between 2^21 = 2,097,152 and 2^22 = 4,194,304; 31,557,600 s/yr.    */
/* Two solution figures: the 2^n census walk and the assignment-        */
/* verification walk. SVG law as in parts A and B.                        */
/* ================================================================== */

/* Solution figure — the 2^n census walk: three stairs at n = 30, 40, 50, */
/* each stair ten switches taller and 1024 times longer, at 1 op/ns.      */
function censusWalkSvg(): string {
  const W = 640
  const H = 310
  const base = 252
  const scale = 26
  const stairs = [
    { x: 70, lg: Math.log10(1.074), top: '2³⁰ ~ 1.074 s', n: 'n = 30', fill: '#2563eb' },
    { x: 250, lg: Math.log10(1099.5), top: '2⁴⁰ ~ 1099.5 s', n: 'n = 40', fill: '#7c3aed' },
    { x: 430, lg: Math.log10(1125900), top: '2⁵⁰ ~ 1,125,900 s', n: 'n = 50', fill: '#dc2626' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07c-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#64748b"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The census walk: every stair is ten switches taller — and 1024 times longer</text>`
  stairs.forEach((s) => {
    const h = Math.max(s.lg * scale, 14)
    const y = base - h
    out += `<rect x="${s.x}" y="${y.toFixed(1)}" width="140" height="${h.toFixed(1)}" rx="5" fill="${s.fill}"/>`
    out += `<text x="${s.x + 70}" y="${(y - 10).toFixed(1)}" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">${s.top}</text>`
    out += `<text x="${s.x + 70}" y="272" font-size="10.5" text-anchor="middle" fill="#64748b">${s.n}</text>`
  })
  out += `<line x1="214" y1="230" x2="246" y2="184" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#a07c-grey)"/>`
  out += `<line x1="394" y1="164" x2="426" y2="112" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#a07c-grey)"/>`
  out += `<rect x="196" y="148" width="62" height="21" rx="10.5" fill="#dbeafe"/><text x="227" y="162.5" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">× 1024</text>`
  out += `<rect x="376" y="66" width="62" height="21" rx="10.5" fill="#dbeafe"/><text x="407" y="80.5" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">× 1024</text>`
  out += `<text x="${W / 2}" y="294" font-size="10.5" text-anchor="middle" fill="#64748b">each stair multiplies the wait by 2¹⁰ = 1024 — the ladder rhythm at one operation per nanosecond</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three stairs of a walk at one operation per nanosecond. The first stair, 2 to the thirtieth, waits about 1.074 seconds. The second, 2 to the fortieth, waits about 1099.5 seconds, which is 1024 times the first. The third, 2 to the fiftieth, waits about 1,125,900 seconds, near thirteen days, which is 1024 times the second.">${out}</svg>`
}

/* Solution figure — the assignment-verification walk: the handed list of */
/* ten switch settings, the ten clause rows of three ticks, and the       */
/* arithmetic 10 × 3 = 30 checks that earns the stamp.                    */
function verifyGridSvg(): string {
  const W = 640
  const H = 306
  const settings = ['up', 'down', 'up', 'up', 'down', 'up', 'down', 'down', 'up', 'down']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07c-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#2563eb"/></marker><marker id="a07c-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The assignment-verification walk: ten clause rows, three ticks each, thirty checks</text>`
  out += `<rect x="20" y="76" width="170" height="170" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`
  out += `<text x="105" y="96" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">the handed assignment</text>`
  settings.forEach((s, i) => {
    const y = 108 + i * 13
    const up = s === 'up'
    const w = Math.round(s.length * 6.3 + 14)
    out += `<text x="36" y="${y + 10}" font-size="10.5" fill="#334155">x${['₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉', '₁₀'][i]}</text>`
    out += `<rect x="58" y="${y}" width="${w}" height="14" rx="7" fill="${up ? '#dcfce7' : '#fee2e2'}"/>`
    out += `<text x="${58 + w / 2}" y="${y + 10.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${up ? '#047857' : '#dc2626'}">${s}</text>`
  })
  out += `<line x1="190" y1="160" x2="230" y2="160" stroke="#2563eb" stroke-width="2.5" marker-end="url(#a07c-blue)"/>`
  out += `<line x1="242" y1="72" x2="242" y2="237" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="236" y1="72" x2="248" y2="72" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="236" y1="237" x2="248" y2="237" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="232" y="158" font-size="10.5" text-anchor="end" fill="#64748b">10 clauses</text>`
  out += `<text x="294" y="64" font-size="10.5" text-anchor="middle" fill="#64748b">3 checks per clause</text>`
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 3; c++) {
      const cx = 260 + c * 34
      const cy = 78 + r * 17
      out += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>`
      out += `<path d="M${cx - 3.5} ${cy} L${cx - 0.5} ${cy + 3} L${cx + 4.5} ${cy - 3.5}" stroke="#059669" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    }
  }
  out += `<line x1="344" y1="155" x2="390" y2="155" stroke="#059669" stroke-width="2.5" marker-end="url(#a07c-green)"/>`
  out += `<rect x="398" y="112" width="170" height="86" rx="12" fill="#dcfce7" stroke="#047857" stroke-width="2.5"/>`
  out += `<text x="483" y="146" font-size="12" font-weight="700" text-anchor="middle" fill="#047857">30 of 30 ticks</text>`
  out += `<text x="483" y="168" font-size="10.5" text-anchor="middle" fill="#047857">the assignment is verified</text>`
  out += `<text x="${W / 2}" y="266" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">10 clauses × 3 literals = 30 checks to verify one handed assignment</text>`
  out += `<text x="${W / 2}" y="286" font-size="10.5" text-anchor="middle" fill="#64748b">the checker never searches — it ticks the handed list thirty times, then stamps</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The assignment-verification walk. On the left, a card lists the ten handed switch settings, some up and some down. In the middle, ten clause rows carry three ticked checks each, thirty ticks in all, under the label 3 checks per clause. A green arrow leads to a stamp reading 30 of 30 ticks, the assignment is verified.">${out}</svg>`
}

export const blocks07c: Block[] = [
  { kind: 'exercises', title: 'Doorstep exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Our witness has ten true-false switches. How many settings are there in total? Write the count two ways: as a power and as a plain number.', solution: [
        'Sol. Every switch doubles the count of settings: one switch gives 2, two switches give 4, and the pattern continues without surprises.',
        'Now, ten switches give the product of ten twos, which is the power $2^{10}$.',
        'So, multiply it out: $2^{10} = 1024$.',
        'Hence there are 2^10 = 1024 total settings — the pinned headcount of this lesson.',
      ], answer: '2^10 = 1024 total settings' },
      { q: 'The clock ticks once per nanosecond. Roughly how long does a brute-force run of 2^30 operations take?', solution: [
        'Sol. One operation per nanosecond means one billion operations fill a single second.',
        'Now, divide the count by one billion: $2^{30} / 10^{9}$.',
        'So, $2^{30} = 1{,}073{,}741{,}824$, and the division gives about 1.074 seconds.',
        'Hence the run takes 2^30 ~ 1.074 s — one noisy second, the first marker on the race curve.',
      ], answer: '2^30 ~ 1.074 s at one operation per nanosecond' },
      { q: 'The three literals of one 3-SAT clause rest on at most three switches. How many assignments do those switches carry per clause?', solution: [
        'Sol. Each switch has two settings, up or down, and the three literals rest on at most three switches.',
        'Now, two choices repeated three times give $2 \\times 2 \\times 2 = 2^3$ assignments.',
        'So, the engine counts 8 assignments per clause — the pinned register.',
        'Hence one clause carries 8 assignments per clause, and only the single all-false row leaves an or-clause unhappy.',
      ], answer: '8 assignments per clause (2³ = 8)' },
      { q: 'A handed assignment must be checked against a 10-clause 3-CNF formula, and each clause holds 3 literals. How many single-literal checks does the full verification cost?', solution: [
        'Sol. The checker walks clause by clause and spends one look-up per literal.',
        'Now, one clause costs 3 checks, and ten clauses wait in line.',
        'So, the ledger fills to $10 \\times 3 = 30$ checks.',
        'Hence the assignment verifies in 30 checks to verify — the gentle side of the doorstep, shown tick by tick in the figure.',
      ], answer: '30 checks to verify (10 clauses × 3 literals)', figures: [
        { caption: 'The assignment-verification walk for this solution: ten handed settings, ten clause rows of three ticks, and the stamp after 30 checks.', svg: verifyGridSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'At one operation per nanosecond, about how long does a run of 2^40 operations take? Give the answer in seconds and then in minutes.', solution: [
        'Sol. As before, one second holds $10^9$ operations at this clock speed.',
        'Now, $2^{40} = 1{,}099{,}511{,}627{,}776$, and dividing by $10^{9}$ gives about 1099.5 seconds.',
        'So, convert to minutes: $1099.5 / 60 \\approx 18.3$ minutes.',
        'Hence the run takes 2^40 ~ 1099.5 s, about eighteen minutes — a coffee break, not a lifetime.',
      ], answer: '2^40 ~ 1099.5 s, about 18.3 minutes' },
      { q: 'Put the three counts in order at n = 10, smallest first: 10^2, 2^10, and n^10 evaluated at n = 10.', solution: [
        'Sol. Compute each racer at n = 10: the tidy square is $10^2 = 100$.',
        'Now, the doubling family gives $2^{10} = 1024$.',
        'So, the fat polynomial gives $10^{10} = 10{,}000{,}000{,}000$.',
        'Hence the order is 10^2 = 100 < 2^10 = 1024 < 10^10 — the small power wins and the big power loses at the very same n.',
      ], answer: '100 < 1024 < 10,000,000,000 at n = 10' },
      { q: 'A year holds about 31,557,600 seconds. At one operation per nanosecond, show that a run of 2^64 operations takes about 584.5 years.', solution: [
        'Sol. One year of ticks holds $31{,}557{,}600 \\times 10^{9}$ operations — about $3.16 \\times 10^{16}$ of them.',
        'Now, divide the total by the yearly budget: $2^{64} / (3.156 \\times 10^{16})$.',
        'So, $2^{64} \\approx 1.845 \\times 10^{19}$, and the quotient is about 584.5.',
        'Hence the run takes 2^64 ~ 584.5 years at 1 op/ns — more than five centuries of waiting.',
      ], answer: '2^64 ~ 584.5 years at 1 op/ns' },
      { q: 'Brute force checks every assignment of the 10-variable witness, and each assignment costs 30 checks. How many checks does the worst case spend in total?', solution: [
        'Sol. The witness has 2^10 = 1024 total assignments.',
        'Now, each assignment verifies in 30 checks.',
        'So, multiply the two registers: $1024 \\times 30 = 30{,}720$ checks.',
        'Hence the worst case spends 30,720 checks — checking is gentle, but repeating it a thousand times is the brute-force tax.',
      ], answer: '30,720 checks in the worst case (1024 × 30)' },
    ] },
    { level: 'L3', questions: [
      { q: 'A clause has 13 literals. In the SAT-to-3-SAT gadget of this lesson, how many 3-literal clauses and how many auxiliary variables replace it?', solution: [
        'Sol. A clause with k literals becomes k − 2 clauses of 3 literals, using k − 3 auxiliary variables.',
        'Now, set k = 13: the clause count is $13 - 2 = 11$.',
        'So, the helper count is $13 - 3 = 10$.',
        'Hence the wide clause becomes 11 clauses of 3 literals with 10 auxiliary variables — exactly the engine budget of at most 10 auxiliary variables per clause.',
      ], answer: '11 clauses of 3 literals with 10 auxiliary variables' },
      { q: 'The race curve multiplies the waiting by a fixed factor whenever n grows by 10. Using the pinned markers, find that factor, then predict the waiting time of 2^50 at one operation per nanosecond.', solution: [
        'Sol. From n = 30 to n = 40 the markers read 2^30 ~ 1.074 s and 2^40 ~ 1099.5 s.',
        'Now, the ratio is $1099.5 / 1.074 \\approx 1024$ — ten more switches multiply the wait by $2^{10}$.',
        'So, apply the same factor once more: $1099.5 \\times 1024 \\approx 1{,}125{,}900$ seconds.',
        'Hence 2^50 waits about 1,125,900 s — near thirteen days at one operation per nanosecond, one stair up the walk in the figure.',
      ], answer: 'factor 1024; 2^50 waits about 1,125,900 s (near 13 days)', figures: [
        { caption: 'The 2^n census walk for this solution: the stairs at n = 30, n = 40 and n = 50, each 1024 times longer than the last.', svg: censusWalkSvg() },
      ] },
      { q: 'Show that 10! = 3,628,800 sits between 2^21 = 2,097,152 and 2^22 = 4,194,304, and explain what that says about factorials.', solution: [
        'Sol. The engine gives the factorial headcount: $10! = 3{,}628{,}800$.',
        'Now, list the neighbouring powers of two: $2^{21} = 2{,}097{,}152$ and $2^{22} = 4{,}194{,}304$.',
        'So, compare all three: $2{,}097{,}152 < 3{,}628{,}800 < 4{,}194{,}304$.',
        'Hence 10! lands between 2^21 and 2^22 — factorials grow exponential-grade fast, which is why trying every ordering is brute-force poison.',
      ], answer: '2,097,152 < 3,628,800 < 4,194,304: 10! is exponential-grade' },
      { q: 'Argue why P is a subset of NP: every problem solvable in polynomial time is also checkable in polynomial time.', solution: [
        'Sol. Take any problem L in P: some algorithm decides every instance of L in polynomial time.',
        'Now, build the checker that NP demands: on a claimed yes-answer, ignore the certificate entirely and simply run the decider.',
        'So, the decider settles the claim in polynomial time, and that is precisely what a polynomial-time checker must do.',
        'Hence every member of P is a member of NP — P sits inside NP — while whether the converse holds is the open question nobody has answered.',
      ], answer: 'P ⊆ NP: a fast finder is automatically a fast checker' },
    ] },
  ] },
]
