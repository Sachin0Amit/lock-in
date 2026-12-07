import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 6.R — part B (sections 3-4): the self-test ladder; the spaced-repetition
// schedule. CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The conversion-census wheel: SR, D, JK and T as four nodes on a hub, the
// eight engine-verified conversion routes as directed edges — six rim arcs
// between neighbouring types and two crossed spokes for the long routes —
// every edge labelled with its wiring law.
export function dld6RConversionWheelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const cx = 340
  const cy = 310
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const rad = (deg: number) => (deg * Math.PI) / 180
  const pt = (r: number, deg: number) => ({
    x: cx + r * Math.cos(rad(deg)),
    y: cy + r * Math.sin(rad(deg)),
  })

  // A directed arc of radius r centred on the hub, from screen angle a1 to a2
  // (0 = east, 90 = south). a2 > a1 travels clockwise (sweep 1). The
  // arrowhead sits at a2, pointing along the direction of travel.
  const arc = (r: number, a1: number, a2: number, color: string) => {
    const p1 = pt(r, a1)
    const p2 = pt(r, a2)
    const sweep = a2 > a1 ? 1 : 0
    const t =
      a2 > a1
        ? { x: -Math.sin(rad(a2)), y: Math.cos(rad(a2)) }
        : { x: Math.sin(rad(a2)), y: -Math.cos(rad(a2)) }
    const back = { x: p2.x - t.x * 8, y: p2.y - t.y * 8 }
    const n = { x: -t.y, y: t.x }
    return (
      `<path d="M ${f(p1.x)} ${f(p1.y)} A ${r} ${r} 0 0 ${sweep} ${f(p2.x)} ${f(p2.y)}" fill="none" stroke="${color}" stroke-width="1.6"></path>` +
      `<polygon points="${f(p2.x)},${f(p2.y)} ${f(back.x + n.x * 4)},${f(back.y + n.y * 4)} ${f(back.x - n.x * 4)},${f(back.y - n.y * 4)}" fill="${color}"></polygon>`
    )
  }

  // A straight directed spoke, arrowhead at the (x2, y2) end.
  const spoke = (x1: number, y1: number, x2: number, y2: number, color: string) => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    const u = { x: dx / len, y: dy / len }
    const back = { x: x2 - u.x * 9, y: y2 - u.y * 9 }
    const n = { x: -u.y, y: u.x }
    return (
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(back.x)}" y2="${f(back.y)}" stroke="${color}" stroke-width="1.6"></line>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(back.x + n.x * 4.5)},${f(back.y + n.y * 4.5)} ${f(back.x - n.x * 4.5)},${f(back.y - n.y * 4.5)}" fill="${color}"></polygon>`
    )
  }

  // A two-line route label: route name above, wiring law below. Each label
  // sits near the arrowhead end of its own edge.
  const route = (x: number, y: number, name: string, law: string, anchor: string, nameColor: string) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" ${font} font-size="12.5" font-weight="600" fill="${nameColor}" ${halo}>${name}</text>` +
    `<text x="${f(x)}" y="${f(y + 16)}" text-anchor="${anchor}" ${font} font-size="12" fill="${ink}" ${halo}>${law}</text>`

  let s = ''
  s += `<svg viewBox="0 0 680 552" role="img" aria-label="The conversion-census wheel: the flip-flop types SR, D, JK and T as four nodes, with the eight engine-verified conversion routes as directed edges, each labelled with its wiring law">`
  s += `<text x="340" y="30" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>The conversion-census wheel — four types, eight engine-verified routes</text>`

  // six rim arcs: conversions between neighbouring types (accent)
  s += arc(150, -72, -18, accent) // SR -> D, arrow at the D end
  s += arc(150, -108, -162, accent) // SR -> T, arrow at the T end
  s += arc(140, 15, 75, accent) // D -> JK, inner arc, arrow at the JK end
  s += arc(165, 75, 15, accent) // JK -> D, outer arc, arrow at the D end
  s += arc(140, 105, 165, accent) // JK -> T, inner arc, arrow at the T end
  s += arc(165, 165, 105, accent) // T -> JK, outer arc, arrow at the JK end

  // the two crossed spokes: the long routes (accent2)
  s += spoke(340, 192, 340, 426, accent2) // SR -> JK
  s += spoke(458, 310, 224, 310, accent2) // D -> T

  // the four type nodes
  const nodes = [
    { x: 340, y: 160, label: 'SR', tone: accent },
    { x: 490, y: 310, label: 'D', tone: success },
    { x: 340, y: 460, label: 'JK', tone: accent2 },
    { x: 190, y: 310, label: 'T', tone: warn },
  ]
  for (const nd of nodes) {
    s += `<circle cx="${nd.x}" cy="${nd.y}" r="26" fill="${nd.tone}" fill-opacity="0.12" stroke="${nd.tone}" stroke-width="2"></circle>`
    s += `<text x="${nd.x}" y="${nd.y + 5}" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>${nd.label}</text>`
  }

  // rim labels — each beside the arrowhead end of its arc
  s += route(514, 198, 'SR → D', 'S = D, R = D′', 'middle', accent)
  s += route(166, 198, 'SR → T', 'S = TQ′, R = TQ', 'middle', accent)
  s += route(540, 414, 'JK → D', 'J = D, K = D′', 'middle', accent)
  s += route(440, 496, 'D → JK', 'D = JQ′ + K′Q', 'middle', accent)
  s += route(148, 414, 'JK → T', 'J = K = T', 'middle', accent)
  s += route(240, 496, 'T → JK', 'T = JQ′ + KQ', 'middle', accent)
  // spoke labels — beside the hub, clear of both spoke lines
  s += route(350, 280, 'SR → JK', 'S = JQ′, R = KQ', 'start', accent2)
  s += route(328, 330, 'D → T', 'D = T ⊕ Q', 'end', accent2)

  s += `<text x="340" y="538" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>every edge label: route name above, wiring law below · the two spokes are the long routes</text>`
  s += `</svg>`
  return s
}

export const blocks6Rb: Block[] = [
  { kind: 'heading', text: 'The self-test ladder' },
  { kind: 'para', text: "A review can go two ways. It can be a slideshow of what you have already read — pleasant, passive, and gone by Friday — or it can be a paper you sit, honestly, under the conditions where knowledge has to perform. This lesson chooses the second way: the census and the concept map above told you what the unit contains; the ladder below tests what you can do with it. Close the rest of the chapter, take a blank sheet, and climb one rung at a time. The rungs are levels of ownership: **recall** (can you reproduce the unit’s fixed points from memory?), **combine** (can you weld two of them into one working move?), and **synthesize** (can you take a sentence of plain English all the way to a logic diagram?). The ladder is deliberately steep in that order — each rung assumes everything below it and adds one degree of freedom." },
  { kind: 'para', text: "The ten questions below are pinned across the three rungs — four at recall, four at combine, two at synthesize — and every number in every marking scheme is one the engine behind this chapter verified before a word of this book was typeset. They are our own exam-style items, composed for this review and labelled with the rung each serves; none is a lifted past-paper question. Work each one in writing, not in your head: the paper’s purpose is to locate the exact rung where your grip fails, and an answer rehearsed mentally hides that rung from you. Grade yourself with the schemes printed in full beneath each question — an answer that is “almost right” is a rung missed, and a missed rung is a lesson to reopen (6.1 for equations and conversions, 6.2 for the detector, 6.3 for reduction and pricing, 6.4 for the counter pipeline), not a paragraph to memorise here." },
  { kind: 'callout', tone: 'exam', title: 'How to sit this paper honestly', text: "Closed book, written answers, about sixty minutes for all ten. The GATE examination’s Digital Logic section returns to flip-flop conversions, state reduction and counter design as repeat marks — rungs L1 and L2 are exactly that market, and rung L3 is the one the project bench and the design laboratory ask. Record three scores: recall (Q1–Q4), combine (Q5–Q8), synthesize (Q9–Q10). The lowest of the three names the lesson to reopen, and section 4 below turns your misses into next week’s drill schedule." },
  { kind: 'table', caption: 'The ten questions at a glance — the paper, before the marking schemes', head: ['No.', 'Rung', 'The task, in one line'], rows: [
    ['Q1', 'L1 · recall', 'Write the four characteristic equations, each with its engine verdict in rows.'],
    ['Q2', 'L1 · recall', 'Derive the excitation rows for the four transitions of one flip-flop.'],
    ['Q3', 'L1 · recall', 'State the assignment-census formula and evaluate it for 4, 5, 6 and 7 states.'],
    ['Q4', 'L1 · recall', 'Write the four T inputs of a 4-bit binary up-counter and the general law.'],
    ['Q5', 'L2 · combine', 'Derive the SR → JK and JK → D routes — the gate-by-Q family.'],
    ['Q6', 'L2 · combine', 'Derive the D → T and T → JK routes — the feed-the-XOR family.'],
    ['Q7', 'L2 · combine', 'Explain the 15/10/13 pricing verdict and the lesson it teaches.'],
    ['Q8', 'L2 · combine', 'Rebuild the double-1 detector: full table, unreachable state, run law.'],
    ['Q9', 'L3 · synthesize', 'Word specification to logic diagram: the run-of-1s detector, end to end.'],
    ['Q10', 'L3 · synthesize', 'Word specification to logic diagram: the reflected-Gray counter, end to end.'],
  ] },
  { kind: 'para', text: "**Rung L1 — recall.** Recall is the floor: the unit’s fixed points, reproducible cold. The four characteristic equations, the excitation rows read backwards from them, the assignment-census formula, the binary counter’s T law — these are the multiplication tables of chapter 6, and every rung above leans on all of them. Recall items are also the fairest examination currency, which is why each marking scheme below restates the row count the engine verified: that count is the difference between a law you own and a formula you half-remember. Here is the card to reproduce; Q1 checks that you can." },
  { kind: 'formula', name: 'The four characteristic equations', latex: "RS:\\; S + R'Q \\;\\;(SR = 0) \\qquad JK:\\; JQ' + K'Q \\qquad D:\\; D \\qquad T:\\; T \\oplus Q", note: "Engine verdicts, row by row: the RS law holds on all 6/6 legal rows (the pair $SR = 11$ is the indeterminate pair), the JK law on all 8/8 rows, the D and T laws on 4/4 rows each." },
  { kind: 'example', title: "Self-test Q1 (L1 · recall). From memory: the four characteristic equations, the constraint on the RS pair, and what becomes of that constraint in the JK refinement.", steps: [
    "Take the skeleton first: the SR pair obeys $Q(t+1) = S + R'Q$, and the law holds on all 6/6 legal rows — legal because exactly 2 of the 8 input combinations carry $S = R = 1$, the indeterminate pair the equation does not describe.",
    "So, state the refinement: gate the skeleton by the present state, wiring $S = JQ'$ and $R = KQ$. Now $S = R = 1$ would need $Q$ and $Q'$ high at once, which is impossible — the illegal pair is structurally removed, all 8/8 rows become legal, and the law reads $Q(t+1) = JQ' + K'Q$.",
    "Now the two clean bodies: the D flip-flop is the pure delay $Q(t+1) = D$, verified on 4/4 $(Q, D)$ rows and independent of the present state; the T flip-flop is the pure toggle $Q(t+1) = T \\oplus Q$, also on 4/4 rows.",
    "Check the family resemblance: the T law is the JK law with $J = K = T$ folded into a single XOR, and the D law is the JK law with $J = D$, $K = D'$ — the conversions of rung L2, glimpsed early as a bloodline.",
    "Hence the family tree in one breath: SR the skeleton, JK the skeleton refined, D the delay, T the toggle — four laws, one bloodline, each one engine-checked row by row.",
  ], answer: "$Q(t+1) = S + R'Q$ with $SR = 0$ (6/6 legal rows), $Q(t+1) = JQ' + K'Q$ (8/8 rows), $Q(t+1) = D$ (4/4 rows), $Q(t+1) = T \\oplus Q$ (4/4 rows)." },
  { kind: 'example', title: "Self-test Q2 (L1 · recall). For each transition of one flip-flop — $0 \\to 0$, $0 \\to 1$, $1 \\to 0$, $1 \\to 1$ — write the inputs each type demands, and say where the X’s come from.", steps: [
    "Take the flip up, $0 \\to 1$: the SR pair must set, so $S = 1$, $R = 0$; the JK pair sets with a free clear, $J = 1$, $K = X$; the D input must carry the whole answer, $D = 1$; and the T input must toggle, $T = 1$.",
    "So, the flip down, $1 \\to 0$: $S = 0$, $R = 1$; $J = X$, $K = 1$; $D = 0$; and again $T = 1$ — the toggle demand is the same whether the bit rises or falls.",
    "Now the holds: $0 \\to 0$ gives $S = 0$, $R = X$, $J = 0$, $K = X$, $D = 0$, $T = 0$; and $1 \\to 1$ gives $S = X$, $R = 0$, $J = X$, $K = 0$, $D = 1$, $T = 0$.",
    "Check the pattern in the X’s: each X sits exactly where the input could not change the outcome — a hold never listens to the input that would drive it the other way. That is why a JK excitation row always carries one forced input and one X, the census the engine confirmed over all 18 (state, bit) pairs of the Gray counter.",
    "Hence the excitation card is the characteristic table read backwards — the twin that analysis and design share — and it is the fuel for every map in the design pipeline.",
  ], answer: "The full card is tabulated just below: four transitions, one column pair per type, X exactly where the input is free." },
  { kind: 'table', caption: 'The excitation card — what each flip-flop type demands to force each transition (the characteristic tables read backwards)', head: ['Transition $Q \\to Q(t+1)$', '$S$ $R$', '$J$ $K$', '$D$', '$T$'], rows: [
    ['$0 \\to 0$', '0 X', '0 X', '0', '0'],
    ['$0 \\to 1$', '1 0', '1 X', '1', '1'],
    ['$1 \\to 0$', '0 1', 'X 1', '0', '1'],
    ['$1 \\to 1$', 'X 0', 'X 0', '1', '0'],
  ] },
  { kind: 'example', title: "Self-test Q3 (L1 · recall). State the assignment-census formula, evaluate it for 4 states in 2 flip-flops, 5 states in 3, 6 in 3 and 7 in 3, and name the two symmetries the formula divides out.", steps: [
    "Take the formula: $\\frac{N!}{(N-S)!\\,2^m\\,m!}$, where $m$ flip-flops offer $N = 2^m$ codes and $S$ states must be seated.",
    "So, 4 states in 2 flip-flops: $N = 2^2 = 4$, and $\\frac{4!}{0!\\,2^2\\,2!} = \\frac{24}{8} = 3$ distinct assignments.",
    "Now, 5 states in 3 flip-flops: $N = 2^3 = 8$, and $\\frac{8!}{3!\\,2^3\\,3!} = \\frac{40320}{288} = 140$ — the classic census number.",
    "Check the last two rungs of the ladder: 6 states in 3 flip-flops gives $\\frac{8!}{2!\\,2^3\\,3!} = \\frac{40320}{96} = 420$, and 7 states in 3 gives $\\frac{8!}{1!\\,2^3\\,3!} = \\frac{40320}{48} = 840$.",
    "Hence the two divisions: $m!$ quotients out permuting the flip-flops (which physical chip gets called $A$), and $2^m$ quotients out complementing (reading the $\\bar{Q}$ pin instead of the $Q$ pin on any subset). Both relabellings leave every gate, wire and literal untouched, so neither is a new assignment.",
  ], answer: "3, 140, 420, 840 — exhaustive pricing dies almost immediately, which is why assignment is a genuine optimisation problem, not bookkeeping." },
  { kind: 'example', title: "Self-test Q4 (L1 · recall). A 4-bit binary up-counter is built from T flip-flops. Write all four T inputs from memory and state the law that generates them.", steps: [
    "Take bit 0: it flips on every count pulse, so $T_{A0} = 1$ — the toggle input is simply tied high.",
    "So, bit 1: it flips only when bit 0 is about to roll over from 1 to 0, so $T_{A1} = A_0$.",
    "Now, bit 2: it flips only when both lower bits are 1, so $T_{A2} = A_1A_0$; and bit 3 likewise: $T_{A3} = A_2A_1A_0$.",
    "Check the general law: bit $k$ toggles if and only if every lower bit is 1 — $T_{Ak} = A_{k-1} \\cdots A_1A_0$ — verified by the engine on all 16/16 transitions of the 4-bit count.",
    "Hence the shape: each T input is the AND of all lower outputs, the binary carry chain reborn as wiring. Chapter 7 will show this exact chain rippling through a register of flip-flops, and the package census of 5.5 already tells you how many AND gates to order.",
  ], answer: "$T_{A0} = 1$, $T_{A1} = A_0$, $T_{A2} = A_1A_0$, $T_{A3} = A_2A_1A_0$ — bit $k$ toggles iff all lower bits are 1 (16/16 transitions)." },
  { kind: 'para', text: "**Rung L2 — combine.** Recall gives you fixed points; combination welds two of them into one working move. The unit’s combinable pairs concentrate in two places. The conversion census — all eight routes among SR, D, JK and T — collapses into one idea once you see the two families of answer, and the pricing table’s 15/10/13 spread collapses into one lesson: the coding IS the logic. Both collapses are what this rung tests — not whether you can recite eight wirings, but whether you could regenerate any one of them in thirty seconds at a bench, and whether you can say in one sentence why the same machine cost 15 literals under one coding and 10 under another." },
  { kind: 'figure', caption: "The conversion-census wheel: SR, D, JK and T as four nodes, with the eight engine-verified routes as directed edges — six rim arcs between neighbours and the two crossed spokes for the long routes SR → JK and D → T — every edge labelled with its wiring law.", svg: dld6RConversionWheelSvg() },
  { kind: 'para', text: "Read the wheel by families, not by routes. When the body you own is an SR or JK skeleton, you gate its inputs using the present state: the SR → JK route wires $S = JQ'$, $R = KQ$ (the refinement law itself, run as a conversion); the SR → T route gates by the opposite half, $S = TQ'$, $R = TQ$; the SR → D and JK → D routes drive the skeleton with a complementary pair, $S = D$, $R = D'$ and $J = D$, $K = D'$; and JK → T is the free one, $J = K = T$. When the body you own is a D or T — a body that must look one move ahead — you feed it the XOR: D → T wires $D = T \\oplus Q$, D → JK wires $D = JQ' + K'Q$, and T → JK wires $T = JQ' + KQ$, toggling exactly when the target would change. Two families, eight routes, zero mystery — and the wheel is the whole census on one face." },
  { kind: 'example', title: "Self-test Q5 (L2 · combine). Derive, without notes, the SR → JK and the JK → D routes, and name the family each belongs to.", steps: [
    "Take the skeleton’s law $Q(t+1) = S + R'Q$ and demand the JK law $JQ' + K'Q$ for every $(J, K, Q)$ combination.",
    "So, split the target by present state: when $Q = 0$ the JK law reduces to $J$, so the set term must be $JQ'$ — inert whenever $Q = 1$; when $Q = 1$ it reduces to $K'$, so the hold term must be $K'Q$ — inert whenever $Q = 0$.",
    "Now match terms: $S = JQ'$ supplies exactly the set term, and $R = KQ$ makes $R'Q = K'Q$ exactly. Hence the route: $S = JQ'$, $R = KQ$, engine-verified on 8/8 rows.",
    "Check the forbidden pair: $S = R = 1$ would require $JQ' = KQ = 1$ simultaneously, impossible since $Q$ and $Q'$ cannot both be 1 — the illegal pair cannot be asked for, which is the JK refinement law read as a wiring.",
    "Hence the second route in the same spirit: JK → D wants $Q(t+1) = D$, and the complementary pair $J = D$, $K = D'$ delivers $DQ' + DQ = D$ on 4/4 rows. Family: gate by $Q$ — or drive with the complement — so the skeleton is never asked to set and clear at once.",
  ], answer: "SR → JK: $S = JQ'$, $R = KQ$ (8/8 rows). JK → D: $J = D$, $K = D'$ (4/4 rows)." },
  { kind: 'example', title: "Self-test Q6 (L2 · combine). Derive the D → T and T → JK routes, and explain why both wirings must “look one move ahead”.", steps: [
    "Take the D body: its law is the pure delay $Q(t+1) = D$, but the target must obey the toggle law $Q(t+1) = T \\oplus Q$.",
    "So, solve for the wiring: choose $D = T \\oplus Q$; then $Q(t+1) = T \\oplus Q$ on 4/4 rows. The D input must hold the future — when $T = 1$ it must already carry the opposite of the present state, one move ahead of the flip it is about to cause.",
    "Now the reverse direction: the T body obeys $Q(t+1) = T \\oplus Q$, but the target must obey the JK law $JQ' + K'Q$. A toggle fires exactly on a change of state, and the JK law changes state in exactly two cases: set from 0 ($JQ'$) or reset from 1 ($KQ$).",
    "Check the wiring: $T = JQ' + KQ$ makes $Q(t+1) = (JQ' + KQ) \\oplus Q$, which reproduces the JK law on all 8/8 rows. Sanity-check the corners: $J = K = 1$ gives $T = Q' + Q = 1$, the pure toggle; $J = K = 0$ gives $T = 0$, the pure hold.",
    "Hence the family name: feed the XOR — the owned body computes the target’s next state, or its change, through the present state. The same bloodline ran through 6.2’s checkerboard machine, $A(t+1) = x \\oplus A$, and returns in 6.4’s Gray cycle.",
  ], answer: "D → T: $D = T \\oplus Q$ (4/4 rows). T → JK: $T = JQ' + KQ$ (8/8 rows)." },
  { kind: 'example', title: "Self-test Q7 (L2 · combine). The reduced four-state machine $\\{p_0, p_1, p_3, p_5\\}$ of lesson 6.3 was built in D flip-flops and priced under every distinct assignment; the bills came to 15, 10 and 13 literals. Which assignment wins, what single accident produced the win, and what is the general lesson?", steps: [
    "Take the three bills in order. Assignment 1 ($p_0 = 00$, $p_1 = 01$, $p_3 = 10$, $p_5 = 11$): $D_A = A'B + AB' + Ax$ at 6 literals, $D_B = B' + Ax$ at 3, and $z = AB'x + ABx'$ at 6 — a total of 15.",
    "So, the winner: assignment 2, which swaps the two senior states to $p_3 = 11$, $p_5 = 10$. Now the $D_B$ map collapses to the single literal $A'$, $D_A$ drops to $B + Ax$ at 3, and with $z$ unchanged at 6 the total is 10.",
    "Now the third orbit for contrast: assignment 3 ($p_1 = 11$, $p_3 = 01$) bills $D_A = A' + B'x$ at 3, $D_B = A'B' + AB$ at 4, $z$ at 6 — a total of 13. Same machine, same behaviour, three different price tags.",
    "Check the accident behind the win: the coding placed every map cell that demands $B(t+1) = 1$ on codes sharing the code-half $A = 0$, so the whole requirement folded into one literal, $A'$. No gate could do that; only the adjacency of cells on the map could, and adjacency is decided by the coding alone.",
    "Hence the lesson: the coding IS the logic. Assignment is not bookkeeping after the design — it is part of the design, and the 10-versus-15 spread is a third of the logic saved on coding alone. And because 4 states in 2 flip-flops admit exactly 3 distinct assignments, the price of 10 is not the best we found; it is the best there is.",
  ], answer: "Assignment 2 wins at 10 literals against 13 and 15; the coding folded $D_B$’s whole requirement onto one code-half, giving $D_B = A'$ in a single literal." },
  { kind: 'example', title: "Self-test Q8 (L2 · combine). The double-1 detector is wired $D_A = xB$, $D_B = x$, $y = xB$. Rebuild its complete state table, name the unreachable state, and state the behavioural law.", steps: [
    "Take the mechanics one line at a time: $A(t+1) = xB$, $B(t+1) = x$, and the Mealy output $y = xB$ — the same product that drives $D_A$ also IS the output, one gate with two jobs.",
    "So, the $x = 0$ half of the table writes itself: $A(t+1) = 0$ and $B(t+1) = 0$ from every present state — four rows, next state $00$, output $0$. A single 0 resets everything.",
    "Now, the $x = 1$ half: from $00$, $D_A = 0$, $D_B = 1$, so next state $01$ with $y = 0$; from $01$, $D_A = D_B = 1$, so next state $11$ with $y = 1$; from $10$, $D_A = 0$, $D_B = 1$, so next state $01$ with $y = 0$; from $11$, next state $11$ again with $y = 1$.",
    "Check reachability from reset: $00$ reaches $01$ and $11$, and no row anywhere points into $10$ — the reachable set is $\\{00, 01, 11\\}$, so state $10$ is a synthesis don’t-care, the X-craft of 3.4 returning inside analysis.",
    "Hence the law, engine-checked on all 16 length-4 input sequences: $y = 1$ exactly when the current run of consecutive 1s has length at least 2. In 2.3’s minterm language: $A(t+1) = xB = \\Sigma m(3,7)$ over $(A, B, x)$, $B(t+1) = x = \\Sigma m(1,3,5,7)$ — a one-literal next-state function — and $y = \\Sigma m(3,7)$, the very same cells as $D_A$.",
  ], answer: "Eight rows: $x = 0$ sends every state to $00$ with $y = 0$; $x = 1$ sends $00 \\to 01/0$, $01 \\to 11/1$, $10 \\to 01/0$, $11 \\to 11/1$; state $10$ is unreachable; the run-of-1s law holds on 16/16 test inputs." },
  { kind: 'para', text: "**Rung L3 — synthesize.** Synthesis is the unit’s summit: a paragraph of English in, a logic diagram out. Chapter 4.1 taught the six-step combinational procedure; chapter 6 grew it into the sequential pipeline — word specification, state diagram, state table, then reduction and assignment (6.3), the excitation table, the maps (3.1 and 3.2’s reading craft), the equations, the diagram — closed by the audit that 6.2’s analysis performs on the machine the design just built. The two questions below each run that whole pipeline on one flagship, and neither can be passed by recall: each ends at a diagram that must work, and a diagram that works is one whose unused states you have audited." },
  { kind: 'example', title: "Self-test Q9 (L3 · synthesize). Word specification to logic diagram, end to end: “One input line x, one output y; y must be 1 during a pulse exactly when that pulse carries the second or a later 1 of a run of consecutive 1s; any 0 resets the run. Build it as a synchronous Mealy circuit in D flip-flops.”", steps: [
    "Take the specification and ask what the machine must remember: nothing useful seen (call it $S_0$), exactly one 1 just seen ($S_1$), two or more 1s seen ($S_2$). Three states, so two D flip-flops suffice — $2^2 = 4$ codes for 3 states, codes to spare.",
    "So, draw the transitions straight from the words: on a 1, $S_0 \\to S_1$ with output 0 (the first 1 is not the second); on a 1, $S_1 \\to S_2$ with output 1 (this pulse completes a pair); on a 1, $S_2 \\to S_2$ with output 1 (once detected, always detected); on a 0, every state returns to $S_0$ with output 0.",
    "Now assign the natural codes $S_0 = 00$, $S_1 = 01$, $S_2 = 11$, leaving code $10$ unused, and read the requirements off the table: $B$ must go to 1 exactly when $x = 1$ (all three 1-transitions agree), so $D_B = x$; $A$ must go to 1 exactly when $x = 1$ and the machine is already armed — states $01$ and $11$, that is $B = 1$ — so $D_A = xB$; and the output must fire on precisely that condition, $y = xB$.",
    "Check the landing in 2.3’s language: $D_A = xB$ reads as $\\Sigma m(3,7)$ over $(A, B, x)$ and $D_B = x$ as $\\Sigma m(1,3,5,7)$ — both minimal; the unused code $10$ costs nothing because it is unreachable from reset, exactly as in 6.2.",
    "Hence the diagram: two D flip-flops on one clock, one 2-input AND gate computing $xB$ wired to both $D_A$ and $y$, and one wire from $x$ to $D_B$ — one gate, two jobs. The honest Moore re-encoding (three states $S_0, S_1, S_2$ with the output read as $AB$ on $S_2$) fires the same pattern one clock later.",
    "Now verify as 6.2 taught: the witness input $0,1,1,0,1,1,1$ from reset walks the states $00, 00, 01, 11, 00, 01, 11, 11$ and emits $0,0,1,0,0,1,1$ — firing exactly on the second and later pulses of each run. Specification, table, equations and diagram all say the same thing.",
  ], answer: "$D_A = xB$, $D_B = x$, $y = xB$ — two D flip-flops, one AND gate, one wire; verified on the witness trace $0,1,1,0,1,1,1 \\to 0,0,1,0,0,1,1$." },
  { kind: 'example', title: "Self-test Q10 (L3 · synthesize). Word specification to logic diagram, end to end: “A synchronous counter walks the reflected-Gray code cycle 000 → 001 → 011 → 111 → 110 → 100 → 000, one step per count pulse, in JK flip-flops; from any state outside the cycle the machine must re-enter the cycle within one pulse.”", steps: [
    "Take the state count first: six states, so $m = \\lceil \\log_2 6 \\rceil = 3$ JK flip-flops (the mod-N census: 5 → 3, 6 → 3, 9 → 4, 16 → 4), leaving exactly two unused codes, $010$ and $101$, which enter the maps as synthesis don’t-cares — 3.4’s craft, one chapter later.",
    "So, build the excitation table on the cycle’s six transitions — 18 (state, bit) pairs, each demanding one forced input and gifting one X by the JK law — then add the two unused codes as full-X rows and read the six maps.",
    "Now the readings: $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$ — a bill of 10 literals ($2 + 2 + 1 + 2 + 1 + 2$), every input a raw flip-flop output or its complement, so the diagram needs zero external inverters: three JK flip-flops on one count rail, four 2-input AND gates, two wires.",
    "Check the cycle and the audit: the engine walked all six transitions — $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100 \\to 000$, 6/6 — and the specification’s demand gets paid here: unused state $010$ goes to $001$ and unused state $101$ goes to $111$, each re-entering the cycle in one pulse; the lockout census confirms all 8 states step into the cycle within one pulse, no closed invalid loop anywhere. A careless cover that resolved $010 \\to 101 \\to 010$ would have trapped the machine forever — spending a don’t-care is a design decision, and the audit is where it is audited.",
    "Hence the honest price comparison: the same cycle in D flip-flops bills 13 literals ($D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$, $D_1 = Q_0$, $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$) — the JK excitation don’t-cares earn a three-literal win, and that comparison, not either bare number, is the answer a bench engineer gives.",
  ], answer: "$J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$ — 10 literals, zero external inverters, self-correcting from both unused states in one pulse." },
  { kind: 'para', text: "Now convert the paper into a verdict. Count recall out of four (Q1–Q4), combine out of four (Q5–Q8), synthesize out of two (Q9–Q10). The pattern of the misses matters more than the total: a missed recall rung undermines everything above it, because you cannot combine what you cannot reproduce; a missed combine rung points straight at the two families and the pricing paragraph of this review; a missed synthesis rung points at the pipeline itself, and the doorstep to chapter 7 will feel exactly that much steeper. Whatever the verdict, one property of it is certain: a score, unlike an ability, decays within a week unless you schedule its upkeep — which is the whole subject of the next section." },
  { kind: 'heading', text: 'The spaced-repetition schedule' },
  { kind: 'para', text: "Honesty first: you will not keep this whole unit at full strength, and you should not want to. Memory research is blunt about unaided recall — it decays on the scale of days, and the only reliable maintenance is retrieval at increasing intervals: once tomorrow, once at three days, once at a week. Spacing works because each retrieval costs a little effort, and effort spent at the moment of near-forgetting buys the most retention. What the research does not decide for you is what to keep at full strength — that is an engineering judgement, and this unit happens to split its cargo into two sharply different kinds." },
  { kind: 'para', text: "The two forgettables are the 8-route conversion census and the 15/10/13 pricing table. They are dense, numeric and — the honest part — look-up-able. A working engineer who needs the SR → JK wiring does not recite it from a card; she re-derives it in thirty seconds from the two families (gate by $Q$, or feed the XOR), or she opens a reference. So drill them lightly, by re-derivation rather than recitation: tomorrow, re-derive two routes and one pricing row from the family idea alone; at three days, the same again with two different routes; at a week, two routes chosen at random plus the reason 10 beats 15 and 13. Three light passes, a few minutes each, and the census stops being a list that can be forgotten and becomes a skill that regenerates itself on demand." },
  { kind: 'para', text: "The two keepers are the double-1 detector table and the reflected-Gray cycle, and they earn different treatment: quiz yourself cold on them in a week — no drill before, one honest attempt, everything written from memory. For the detector: the eight rows from three input functions, the unreachable state, the run-of-1s law. For the cycle: the six JK equations, the 10-literal bill with zero inverters, and both one-pulse corrections $010 \\to 001$ and $101 \\to 111$. Keepers are few, so the cold quiz stays short. If it fails, the item demotes itself to a forgettable for one more round — drill it tomorrow and at three days, then face the week cold again." },
  { kind: 'callout', tone: 'insight', title: 'The honest reason for the split', text: "The census and the pricing are reference craft — dense, factual, legitimately look-up-able in professional life; no career has ever turned on reciting eight wirings, because one idea regenerates all eight. The detector and the cycle are structural thinking — the moves that took a paragraph of English to a working machine: choosing states, exploiting an unreachable code, spending don’t-cares and then auditing the spending. Reference craft regenerates from one idea; structural thinking does not regenerate, it must be owned — and that ownership is this unit’s real gain. Review accordingly: drill the craft lightly, keep the thinking cold, and spend your minutes where the payoff lives." },
  { kind: 'table', caption: "The unit’s upkeep card — two forgettables drilled by re-derivation, two keepers quizzed cold", head: ['Memory item', 'Kind', 'Tomorrow', 'Day 3', 'Day 7'], rows: [
    ['The 8-route conversion census', 'reference craft', 're-derive two routes', 're-derive two more routes', 'two random routes, cold'],
    ['The 15/10/13 pricing table', 'reference craft', 're-derive one pricing row', 're-derive another row', 'one row, plus why 10 wins'],
    ['The double-1 detector table', 'structural thinking', '—', '—', 'cold quiz: 8 rows + run law'],
    ['The reflected-Gray cycle', 'structural thinking', '—', '—', 'cold quiz: 6 equations + both corrections'],
  ] },
  { kind: 'para', text: "With the paper marked and the upkeep scheduled, this review has done its work. What remains of the lesson is the doorstep itself: chapter 7 scales the flip-flop into the register family — shift registers, ripple and synchronous counters, the memory unit — and hands the machine onward to Computer Organization and Architecture at register-transfer level. Circuits that remember are now yours, one flip-flop at a time; the next question is what to build with a bank of them." },
]
