
// ==================== seat 63 — part-dld63-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.3 — part A (sections 1-4): the two cost levers; the equivalence law;
// the 6-to-4 reduction flagship; the equivalence witness. CS RUN 29 swarm.
// ---------------------------------------------------------------------------

export function dld63ReductionSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const r = 34
  const p0 = { x: 100, y: 210 }
  const p1 = { x: 300, y: 120 }
  const p2 = { x: 300, y: 330 }
  const p3 = { x: 540, y: 120 }
  const p4 = { x: 540, y: 330 }
  const p5 = { x: 720, y: 210 }
  const faded = ' stroke-dasharray="7 4"'

  // straight arrow from a toward b, trimmed by trimA at the tail and trimB at the head
  const arrow = (
    a: { x: number; y: number },
    b: { x: number; y: number },
    trimA: number,
    trimB: number,
    color: string,
    w: number,
    dash: string,
  ): string => {
    const dx = b.x - a.x
    const dy = b.y - a.y
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const x1 = (a.x + ux * trimA).toFixed(1)
    const y1 = (a.y + uy * trimA).toFixed(1)
    const x2 = (b.x - ux * trimB).toFixed(1)
    const y2 = (b.y - uy * trimB).toFixed(1)
    const bx = b.x - ux * (trimB + 11)
    const by = b.y - uy * (trimB + 11)
    const nx = -uy
    const ny = ux
    return (
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash}></line>` +
      `<path d="M ${x2} ${y2} L ${(bx + nx * 4.5).toFixed(1)} ${(by + ny * 4.5).toFixed(1)} L ${(bx - nx * 4.5).toFixed(1)} ${(by - ny * 4.5).toFixed(1)} Z" fill="${color}"></path>`
    )
  }

  let s = ''
  s += `<svg viewBox="0 0 820 500" role="img" aria-label="State diagram of the six-state machine p0 to p5. p0 branches to p1 on input 0 and to p2 on input 1; p2 folds into p1 and p4 folds into p3 along violet merge arrows; the surviving four-state machine p0, p1, p3, p5 is drawn bold; p5 returns to p0 on input 0 with output 1 and loops on input 1 with output 0.">`

  // ---- the doomed duplicate lanes first (dashed, faded) ----
  s += arrow(p0, p2, 38, 40, warn, 1.5, faded) // p0, x=1: into the doomed p2
  s += arrow(p2, p3, 38, 40, warn, 1.5, faded) // p2, x=0 lane (identical to p1's)
  s += arrow(p2, p4, 38, 40, warn, 1.5, faded) // p2, x=1 lane (identical to p1's)
  s += arrow(p4, p5, 38, 40, warn, 1.5, faded) // p4, both lanes (identical to p3's)
  // the crossing of p1->p4 over p2->p3 at (420, 225) is broken by a white hop
  s += `<line x1="410.2" y1="216.4" x2="429.8" y2="233.6" stroke="#ffffff" stroke-width="7"></line>`
  s += arrow(p1, p4, 38, 40, warn, 1.5, faded) // p1's original x=1 lane into p4

  // ---- the reduced machine (bold) ----
  s += arrow(p0, p1, 38, 40, accent, 2.2, '') // reduced: both inputs, z=0
  s += arrow(p1, p3, 38, 40, accent, 2.2, '') // reduced: both inputs, z=0
  s += arrow({ x: 574, y: 130 }, { x: 688, y: 187 }, 0, 0, accent, 2.2, '') // p3, x=0 road
  s += arrow({ x: 566, y: 146 }, { x: 682, y: 199 }, 0, 0, accent, 2.2, '') // p3, x=1 road
  // the return arc p5 -> p0 (x=0, z=1)
  s += `<path d="M 718 243 C 680 450, 140 450, 100 244" fill="none" stroke="${accent}" stroke-width="2.2"></path>`
  s += `<path d="M 100 244 L 106.5 253.9 L 97.7 255.7 Z" fill="${accent}"></path>`
  // p5 self-loop (x=1, z=0)
  s += `<path d="M 750 236 Q 788 210, 750 184" fill="none" stroke="${accent}" stroke-width="2.2"></path>`
  s += `<path d="M 750 184 L 761.6 186.5 L 756.6 193.9 Z" fill="${accent}"></path>`

  // ---- the merge arrows (violet) ----
  s += `<line x1="300" y1="292" x2="300" y2="162" stroke="${accent2}" stroke-width="2"></line>`
  s += `<path d="M 300 158 L 304.5 169 L 295.5 169 Z" fill="${accent2}"></path>`
  s += `<line x1="540" y1="292" x2="540" y2="162" stroke="${accent2}" stroke-width="2"></line>`
  s += `<path d="M 540 158 L 544.5 169 L 535.5 169 Z" fill="${accent2}"></path>`

  // ---- states ----
  const state = (c: { x: number; y: number }, label: string, color: string, doomed: boolean): string =>
    `<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${color}" fill-opacity="${doomed ? 0.07 : 0.1}" stroke="${color}" stroke-width="${doomed ? 1.6 : 2.4}"${doomed ? ' stroke-dasharray="6 4"' : ''}></circle>` +
    `<text x="${c.x}" y="${c.y + 5}" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>${label}</text>`
  s += state(p0, 'p0', accent, false)
  s += state(p1, 'p1', accent, false)
  s += state(p2, 'p2', warn, true)
  s += state(p3, 'p3', accent, false)
  s += state(p4, 'p4', warn, true)
  s += state(p5, 'p5', accent, false)

  // ---- edge labels ----
  const lbl = (x: number, y: number, t: string, color: string, size = 12): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${color}" ${halo}>${t}</text>`
  s += lbl(184, 146, '0/0 · 1/0', accent) // p0 -> p1 (reduced: both inputs, z=0)
  s += lbl(419, 104, '0/0 · 1/0', accent) // p1 -> p3 (reduced: both inputs, z=0)
  s += lbl(636, 140, '0/0', accent) // p3 -> p5, x=0 road
  s += lbl(630, 200, '1/1', accent) // p3 -> p5, x=1 road
  s += lbl(410, 412, '0/1', accent) // p5 -> p0 return arc
  s += lbl(772, 174, '1/0', accent) // p5 self-loop
  s += lbl(191, 286, '1/0', warn) // p0 -> p2 (original x=1 lane)
  s += lbl(385, 222, '1/0', warn) // p1 -> p4 (original x=1 lane)
  s += lbl(446, 179, '0/0', warn) // p2 -> p3
  s += lbl(420, 352, '1/0', warn) // p2 -> p4
  s += lbl(648, 300, '0/0 · 1/1', warn) // p4 -> p5 (both lanes)
  s += lbl(250, 224, '≡', accent2, 15)
  s += lbl(250, 242, 'same row', accent2, 10.5)
  s += lbl(590, 224, '≡', accent2, 15)
  s += lbl(590, 242, 'same row', accent2, 10.5)
  s += lbl(54, 176, 'start', muted, 11)

  // ---- legend ----
  const lstart = (x: number, y: number, t: string, color: string): string =>
    `<text x="${x}" y="${y}" font-size="11" fill="${color}" ${halo}>${t}</text>`
  s += lstart(60, 442, 'bold — the reduced four-state machine', accent)
  s += lstart(60, 460, 'dashed — the original’s doomed lanes', warn)
  s += lstart(60, 478, 'violet — the merges p2 → p1 and p4 → p3', accent2)

  s += `</svg>`
  return s
}

export function dld63RefinementSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'

  // one block: rounded rect + a chip per state
  const block = (x: number, cy: number, states: string[], color: string, strong = false): string => {
    const width = 54 + 42 * (states.length - 1)
    let b = ''
    b += `<rect x="${x}" y="${cy - 26}" width="${width}" height="52" rx="10" fill="${color}" fill-opacity="0.06" stroke="${color}" stroke-width="${strong ? 2 : 1.6}"></rect>`
    states.forEach((st, i) => {
      const cx = x + 27 + 42 * i
      b += `<circle cx="${cx}" cy="${cy}" r="17" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="1.4"></circle>`
      b += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${st}</text>`
    })
    return b
  }

  // small dashed connector between a parent block and its child
  const conn = (x1: number, y1: number, x2: number, y2: number): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const bx = x2 - ux * 8
    const by = y2 - uy * 8
    return (
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 3"></line>` +
      `<path d="M ${x2} ${y2} L ${(bx - uy * 3.5).toFixed(1)} ${(by + ux * 3.5).toFixed(1)} L ${(bx + uy * 3.5).toFixed(1)} ${(by - ux * 3.5).toFixed(1)} Z" fill="${muted}"></path>`
    )
  }

  let s = ''
  s += `<svg viewBox="0 0 700 512" role="img" aria-label="Partition refinement of the six states: round 0 holds all six states in one block; round 1 splits by output signature into three blocks; round 2 splits by successor blocks into four blocks; round 3 is unchanged, so the partition is stable at four classes.">`

  // round 0 — one block, all six states
  s += block(120, 84, ['p0', 'p1', 'p2', 'p3', 'p4', 'p5'], muted)
  // round 1 — split by output signature
  s += block(120, 188, ['p0', 'p1', 'p2'], accent)
  s += block(278, 188, ['p3', 'p4'], accent2)
  s += block(394, 188, ['p5'], warn)
  // round 2 — split by successor blocks
  s += block(120, 292, ['p0'], accent)
  s += block(192, 292, ['p1', 'p2'], accent)
  s += block(306, 292, ['p3', 'p4'], accent2)
  s += block(420, 292, ['p5'], warn)
  // round 3 — identical partition, drawn strong
  s += block(120, 396, ['p0'], accent, true)
  s += block(192, 396, ['p1', 'p2'], accent, true)
  s += block(306, 396, ['p3', 'p4'], accent2, true)
  s += block(420, 396, ['p5'], warn, true)

  // connectors parent -> child
  s += conn(252, 110, 189, 162) + conn(252, 110, 326, 162) + conn(252, 110, 421, 162)
  s += conn(189, 214, 147, 266) + conn(189, 214, 240, 266)
  s += conn(326, 214, 354, 266) + conn(421, 214, 447, 266)
  s += conn(147, 318, 147, 370) + conn(240, 318, 240, 370) + conn(354, 318, 354, 370) + conn(447, 318, 447, 370)

  // row labels
  const rowlab = (y1: number, name: string, y2: number, sub: string): string =>
    `<text x="16" y="${y1}" font-size="13" fill="${ink}" ${halo}>${name}</text>` +
    `<text x="16" y="${y2}" font-size="10.5" fill="${muted}" ${halo}>${sub}</text>`
  s += rowlab(82, 'Round 0', 100, 'one block')
  s += rowlab(186, 'Round 1', 204, 'by outputs')
  s += rowlab(290, 'Round 2', 308, 'by successors')
  s += rowlab(394, 'Round 3', 412, 'stable')

  // right-hand annotations
  const note = (x: number, y: number, t: string): string =>
    `<text x="${x}" y="${y}" font-size="11" fill="${muted}" ${halo}>${t}</text>`
  s += note(402, 78, 'the optimistic start —')
  s += note(402, 94, 'all six states guessed equivalent')
  s += note(466, 182, 'states stay together only if')
  s += note(466, 198, 'outputs match: (0,0) (0,1) (1,0)')
  s += note(492, 278, 'p0 splits from {p1, p2} —')
  s += note(492, 294, 'successors in different blocks')

  // the stability pill
  s += `<rect x="492" y="372" width="192" height="32" rx="16" fill="${success}" fill-opacity="0.08" stroke="${success}" stroke-width="1.6"></rect>`
  s += `<text x="588" y="393" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>stable — no further splits</text>`

  // the takeaway strip
  s += `<rect x="120" y="442" width="544" height="48" rx="10" fill="${success}" fill-opacity="0.07" stroke="${success}" stroke-width="1.4"></rect>`
  s += `<text x="392" y="471" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>4 classes → 4 states → 2 flip-flops — the reduction 6 → 4 saves a flip-flop</text>`

  s += `</svg>`
  return s
}

export const blocks63a: Block[] = [
  { kind: 'heading', text: '6.3 State Reduction and State Assignment' },
  { kind: 'para', text: 'A big machine is designed in stages, like a toy built from a box. First come words. Then the words become a state diagram — little circles and arrows. Then the diagram becomes a state table: a list whose rows are lettered states — $p_0$, $p_1$, $p_2$, … — still made of nothing but paper. Paper is cheap. Flip-flops are not. (A flip-flop is the tiny one-bit memory box inside the computer, and a state is one setting the machine can sit in.) At this lettered stage the designer holds two independent levers, and this lesson pulls both. Lever one, **state reduction**, asks whether the table carries more states than the behaviour needs. If nothing the machine outputs can ever tell two states apart, one of them is dead weight. Delete it. That can — can, not must — remove a flip-flop from the circuit. Lever two, **state assignment**, asks a different question entirely: once the state count is settled, which binary code should each letter receive? The flip-flops stay put. But the codes decide how tangled the combinational logic between them grows — the difference between a next-state function of one literal and one of six. (A literal is one named piece of a logic sum, like the $x$ in $Ax$.)' },
  { kind: 'para', text: 'Keep the levers in separate hands, because they pull on different toys. Reduction pulls on the **flip-flops themselves** — the memory boxes. A machine with $S$ states needs $m = \\lceil \\log_2 S \\rceil$ of them. So a shrink that crosses a power of two removes a flip-flop outright. That box is precious: by the package census of section 5.5 it is the most expensive component on the board, and it is the very device section 1.6 first met as the storage register. Assignment pulls only on the **combinational logic** — the wiring between the boxes. The flip-flop count is fixed. But every code choice rewrites the truth tables feeding the flip-flop inputs, and the gate census of section 2.4 prices those tables literal by literal. Confuse the levers and you fix the wrong thing. Later in this lesson, a pure change of codes — not one flip-flop touched — will cut a machine’s logic by a third.' },
  { kind: 'callout', tone: 'warn', title: 'The honest scope law: reduction preserves only the external contract', text: 'Reduction throws away everything inside — the states visited, their names, even their number. It saves exactly one thing: the input-output behaviour observed at the terminals, from the designated start state. So ask one question before any merge. Is this machine judged by its output wire? Or is it judged by its state sequence? A sequence detector is judged at the wire: reducible. A binary counter is the opposite. Its whole product IS its state sequence — the codes 000, 001, 010, … it walks are the outputs. So merging two counter states to save a row destroys the count the machine exists to perform. The GATE exam’s Digital Logic section probes exactly this boundary: reduction applies when behaviour is read at the terminals, never when the flip-flop contents are the deliverable.' },
  { kind: 'terms', items: [
    { term: 'State reduction', def: 'deleting states that are equivalent to other states, without altering the machine’s external input-output behaviour — the first cost lever of sequential synthesis. Two states behave like twins; one twin goes home.' },
    { term: 'State assignment', def: 'choosing which binary code each lettered state receives in the flip-flops (also called state encoding); the second cost lever — it changes the combinational logic, never the flip-flop count.' },
    { term: 'Equivalent states', def: 'two states that produce the same output and equivalent successors for every input — twins no experiment can tell apart; formalized in the law below and found in practice by partition refinement.' },
    { term: 'External behaviour', def: 'what a watcher at the terminals sees: the mapping from input sequences to output sequences, measured from the designated start state — the only thing reduction promises to preserve.' },
  ] },
  { kind: 'heading', text: 'The equivalence law' },
  { kind: 'para', text: 'The merging lever runs on one law. Take two states $p$ and $q$. Call them **equivalent** — written $p \\equiv q$ — exactly when two things hold at once: for every input, both states produce the same output, and both states move to the same state or to equivalent states. When two states are equivalent, one may be removed without altering the input-output relationship. Why? Every experiment the terminals can run is answered identically from either. Write $\\delta(s, x)$ for the next state from $s$ on input $x$, and $z(s, x)$ for the output emitted. The law then reads:' },
  { kind: 'equation', latex: 'p \\equiv q \\iff \\big(\\, z(p, x) = z(q, x) \\;\\text{ and }\\; \\delta(p, x) \\equiv \\delta(q, x) \\;\\text{ for every input } x \\,\\big)', note: 'The equivalence law: same outputs now, and successors equivalent under this very same law. The rule points at itself. That self-reference is why we need a patient procedure, not a one-shot test.' },
  { kind: 'para', text: 'Notice what the law demands. To certify $p \\equiv q$, you must already know whether their successors are equivalent. The definition chases its own tail. A direct test is therefore impossible. A patient process is not. So run the definition as a sorting game instead. Begin by guessing optimistically that all states are equivalent — one single block — and destroy the guess wherever it fails. Does a block hold states that disagree on outputs? It can never be merged, so split it. Does a block agree on outputs but hide a failure one step ahead — two states sending some input into different blocks? Then the law’s second clause fails, so split again. Each round consults the previous round’s blocks. So a split anywhere can force more splits somewhere else on the next pass — the cascade. That is why the loop must run until a full round changes nothing.' },
  { kind: 'algorithm', title: 'Partition refinement — the state-minimization procedure', lines: [
    { code: 'P ← one block holding every state', note: 'round 0: the happiest possible guess — all states equivalent' },
    { code: 'split every block by output signature', note: 'states may stay together only if their outputs agree for every input' },
    { code: 'split every block by successor blocks', note: 'using the previous round’s blocks: for every input, the next states must land in the same block' },
    { code: 'repeat until a round changes nothing', note: 'the partition is stable — nothing left to split' },
    { code: 'keep one state per block; redirect every arrow', note: 'each block becomes one state of the reduced machine' },
  ], note: 'Each round either splits at least one block or stops. A partition of $n$ states can grow to at most $n$ blocks, so the procedure always ends.' },
  { kind: 'para', text: 'Two honest questions about the procedure. Does it stop? Every round either splits at least one block or changes nothing. And a partition of $n$ states can grow to at most $n$ blocks. So the splitting cannot continue forever — the loop terminates. Is its answer right? If the law holds between two states, no round ever separates them. Their output signatures agree. And their successors land in the same block inductively, round after round. If the law fails, some round catches it: an output disagreement immediately, a successor disagreement one round after the blocks holding those successors part company. Stability, in other words, is exactly the equivalence law holding everywhere at once. The classes of the stable partition are the equivalence classes of the machine, and the reduced machine keeps one state per class.' },
  { kind: 'callout', tone: 'theorem', title: 'Equivalence is an equivalence relation', text: 'The relation $\\equiv$ on states is reflexive ($p \\equiv p$), symmetric (from $p \\equiv q$ follows $q \\equiv p$) and transitive (from $p \\equiv q$ and $q \\equiv r$ follows $p \\equiv r$). Why care? Transitivity is the workhorse. It makes the states fall into complete classes instead of a pairwise tangle of merges, so the reduced machine needs exactly one state per class. And the stable partition of the refinement procedure IS that class list.' },
  { kind: 'heading', text: 'The reduction flagship: six states to four' },
  { kind: 'para', text: 'Here is the machine this lesson was built around. It is ours — not the classic textbook specimen — engineered so that the reduction pays in real hardware. It has one input $x$, one output $z$ and six states $p_0$ through $p_5$, with the output listed per input in the Mealy style of section 6.2. Its full state table is pinned below. Every later claim — the merges, the census, the witness — is checked against exactly these entries. Can you spot the twin rows before we name them?' },
  { kind: 'table', caption: 'The pinned six-state machine: one input $x$, one output $z$. Read row $p_0$ as: on $x=0$ go to $p_1$ and emit $z=0$; on $x=1$ go to $p_2$ and emit $z=0$. Two pairs of rows are identical — that is the redundancy reduction removes.', head: ['Present state', 'Next state, $x=0$', 'Next state, $x=1$', '$z$ at $x=0$', '$z$ at $x=1$'], rows: [
    ['$p_0$', '$p_1$', '$p_2$', '0', '0'],
    ['$p_1$', '$p_3$', '$p_4$', '0', '0'],
    ['$p_2$', '$p_3$', '$p_4$', '0', '0'],
    ['$p_3$', '$p_5$', '$p_5$', '0', '1'],
    ['$p_4$', '$p_5$', '$p_5$', '0', '1'],
    ['$p_5$', '$p_0$', '$p_5$', '1', '0'],
  ] },
  { kind: 'para', text: 'Read the table as a journey with two lanes. From $p_0$ the input picks a lane: $x = 0$ walks to $p_1$, and $x = 1$ walks to $p_2$. One step on, the lanes act like identical twins: $p_1$ and $p_2$ both send $x = 0$ to $p_3$ and $x = 1$ to $p_4$, both humming $z = 0$ as they go. A step later the lanes meet again: $p_3$ and $p_4$ both drop into $p_5$ on either input, and they say $z = 1$ only when the input is 1. And $p_5$ is the exit door. On $x = 0$ it shouts $z = 1$ and goes home to $p_0$. On $x = 1$ it sits quiet at $z = 0$ and stays put. The output signatures sort the states at a glance: $p_0$, $p_1$, $p_2$ all read $(0, 0)$; $p_3$, $p_4$ read $(0, 1)$; $p_5$ alone reads $(1, 0)$.' },
  { kind: 'example', title: 'Illustration 1. Walk both merges on the state table', steps: [
    'Take the table and scan row pairs for identical rows — the easy case of the equivalence law, where the successors are not merely equivalent but literally equal. Rows $p_1$ and $p_2$ both read: on $x = 0$ go to $p_3$ emitting $z = 0$; on $x = 1$ go to $p_4$ emitting $z = 0$. Same outputs, same successors. So the law certifies $p_1 \\equiv p_2$ — the direct merge.',
    'So, delete the $p_2$ row and rewrite every $p_2$ in the next-state columns as $p_1$. Exactly one entry changes: $p_0$’s $x = 1$ successor becomes $p_1$. Five rows remain.',
    'Now re-scan the rewritten table — the cascade: each merge rewrites other rows, so the scan must run again before the table settles. Rows $p_3$ and $p_4$ both read: on $x = 0$ go to $p_5$ emitting $z = 0$; on $x = 1$ go to $p_5$ emitting $z = 1$. Same outputs, and their common successor $p_5$ is a single state. So the law certifies $p_3 \\equiv p_4$ with no circularity at all.',
    'Delete the $p_4$ row and rewrite $p_4$ as $p_3$ wherever it appears: only $p_1$’s $x = 1$ successor changes, now landing on $p_3$. Four rows remain — the rewrite cascaded one lane over.',
    'Check the survivors. From $p_0$ both inputs now go to $p_1$ with $z = 0$. From $p_1$ both go to $p_3$ with $z = 0$. From $p_3$ both go to $p_5$, with $z = 0$ on $x = 0$ and $z = 1$ on $x = 1$. From $p_5$, $x = 0$ returns to $p_0$ with $z = 1$, while $x = 1$ self-loops with $z = 0$. No two rows are identical. And the refinement census below confirms that no two are equivalent in the deeper, recursive sense: the reduction is complete at four states.',
    'Hence the reduced machine keeps the states $\\{p_0, p_1, p_3, p_5\\}$ with the redirect map $p_2 \\to p_1$ and $p_4 \\to p_3$. Six states in, four states out — and a flip-flop saved, as the counting below shows.',
  ], answer: 'The reduced table keeps only $p_0$, $p_1$, $p_3$, $p_5$; the merges are $p_2 \\to p_1$ (direct — identical rows) and $p_4 \\to p_3$ (confirmed on the rewritten table — the cascade).' },
  { kind: 'figure', caption: 'The reduction panel: the six-state machine of the table. The dashed lanes are the doomed duplicates — $p_2$ folding into $p_1$ and $p_4$ into $p_3$, along the violet merge arrows. The bold four-state cycle $p_0 \\to p_1 \\to p_3 \\to p_5 \\to p_0$ is the survivor that ships. Edge labels are input/output pairs; the bold 0/0 · 1/0 marks an edge both inputs now traverse with the same output.', svg: dld63ReductionSvg() },
  { kind: 'table', caption: 'The reduced machine: four states, one flip-flop fewer. Both lanes out of $p_0$ now land on $p_1$, and both lanes out of $p_1$ land on $p_3$ — the duplicate lanes have fused.', head: ['Present state', 'Next state, $x=0$', 'Next state, $x=1$', '$z$ at $x=0$', '$z$ at $x=1$'], rows: [
    ['$p_0$', '$p_1$', '$p_1$', '0', '0'],
    ['$p_1$', '$p_3$', '$p_3$', '0', '0'],
    ['$p_3$', '$p_5$', '$p_5$', '0', '1'],
    ['$p_5$', '$p_0$', '$p_5$', '1', '0'],
  ] },
  { kind: 'para', text: 'The row-scan worked because both merges happened to be identical-row pairs. The refinement procedure is the general instrument. Run it on the same machine, and it both reproduces the merges and proves that no third one hides. Round 0 is the optimistic guess: one block holding all six states. Round 1 splits by output signature. The $(0, 0)$ states $p_0$, $p_1$, $p_2$ hold together, the $(0, 1)$ states $p_3$, $p_4$ hold together, and $p_5$’s $(1, 0)$ stands alone — three blocks. Round 2 splits by successor blocks, consulting round 1’s partition. $p_0$ sends both inputs into the first block, while $p_1$ and $p_2$ send both inputs into the second. So $\\{p_0, p_1, p_2\\}$ tears into $\\{p_0\\}$ and $\\{p_1, p_2\\}$. The block $\\{p_3, p_4\\}$ holds — both of its states send every input to $p_5$’s block. And $\\{p_5\\}$ has nothing to split. Four blocks. Round 3 applies the same test and finds no block whose states disagree. The partition is stable at four classes, and the classes are exactly the reduced machine’s states.' },
  { kind: 'table', caption: 'The refinement census: each round either splits a block or confirms stability. Round 3 equals round 2, so the partition is stable at four classes — the equivalence classes of the machine.', head: ['Round', 'Partition', 'Classes'], rows: [
    ['0 — start', '$\\{p_0, p_1, p_2, p_3, p_4, p_5\\}$', '1'],
    ['1 — by output signature', '$\\{p_0, p_1, p_2\\}$  $\\{p_3, p_4\\}$  $\\{p_5\\}$', '3'],
    ['2 — by successor blocks', '$\\{p_0\\}$  $\\{p_1, p_2\\}$  $\\{p_3, p_4\\}$  $\\{p_5\\}$', '4'],
    ['3 — unchanged', '$\\{p_0\\}$  $\\{p_1, p_2\\}$  $\\{p_3, p_4\\}$  $\\{p_5\\}$', '4 (stable)'],
  ] },
  { kind: 'figure', caption: 'The partition-refinement census: round 0’s single block splits by output signature in round 1, by successor blocks in round 2 ($p_0$ leaves $\\{p_1, p_2\\}$), and round 3 finds nothing left to split — stable at four classes, hence four states, hence two flip-flops.', svg: dld63RefinementSvg() },
  { kind: 'para', text: 'Now price the saving in hardware, like counting candles on a cake. Six states need $\\lceil \\log_2 6 \\rceil = 3$ flip-flops — $2^3 = 8$ codes, with two spare. Four states need $\\lceil \\log_2 4 \\rceil = 2$ — $2^2 = 4$ codes, with none to spare. So the reduction did not merely tidy the state list: it removed a flip-flop from the circuit. Here is the honest contrast the classics skate over. The famous textbook reduction takes a seven-state machine down to five states and saves no hardware at all. Why not? Seven states need three flip-flops ($2^2 = 4$ codes cannot hold seven), and five states still need three ($2^2 = 4$ cannot hold five either). States vanish; silicon stays. Our machine was engineered to sit astride the boundary. It enters with six states inside $2^3 = 8$ and leaves with four inside $2^2 = 4$. The excitation maps shrink from three state variables to two besides, so every function that had to span eight codes now spans four. That is the don’t-care room section 3.4 taught us to spend, arriving here as a dividend.' },
  { kind: 'callout', tone: 'insight', title: 'Why crossing the boundary matters', text: 'A reduction removes a flip-flop only when the state count crosses a power of two. Ours crosses $8 \\to 4$: six states in (three flip-flops), four states out (two). The classic $7 \\to 5$ reduction crosses nothing — three flip-flops before and after. That is why the flagship was built at six states. The merges $p_2 \\to p_1$ and $p_4 \\to p_3$ delete real silicon: the flip-flop itself, its wiring, its clock load, and — in the ROM and PLA implementations of section 5.4 — a whole address bit of the logic-as-memory array.' },
  { kind: 'formula', name: 'Flip-flops needed for S states', latex: 'm = \\lceil \\log_2 S \\rceil', note: 'The census behind the saving: 6 states force 3 flip-flops ($2^3 = 8$), 4 states force 2 ($2^2 = 4$). A reduction removes hardware exactly when it crosses one of these power-of-two boundaries.' },
  { kind: 'heading', text: 'The equivalence witness' },
  { kind: 'para', text: 'A merge is a claim: that no input sequence, applied from the start state $p_0$, will ever let the terminals tell the six-state original from the four-state reduction. Claims about every sequence deserve a witness. So watch one sequence make the trip through both machines at once. The input is $0, 1, 0, 0, 1, 1, 0, 1$ — eight bits chosen to exercise every merge. The walk passes through $p_2$’s lane and $p_4$’s, exactly where the two machines must disagree internally.' },
  { kind: 'table', caption: 'The witness input $0, 1, 0, 0, 1, 1, 0, 1$ from $p_0$, walked through both machines. The transition columns disagree at steps 2, 5 and 6 — exactly the merged states — while both output columns read $0, 0, 0, 1, 0, 0, 0, 0$.', head: ['Step', 'Input $x$', 'Original: state → next', '$z$', 'Reduced: state → next', '$z$'], rows: [
    ['1', '0', '$p_0 \\to p_1$', '0', '$p_0 \\to p_1$', '0'],
    ['2', '1', '$p_1 \\to p_4$', '0', '$p_1 \\to p_3$', '0'],
    ['3', '0', '$p_4 \\to p_5$', '0', '$p_3 \\to p_5$', '0'],
    ['4', '0', '$p_5 \\to p_0$', '1', '$p_5 \\to p_0$', '1'],
    ['5', '1', '$p_0 \\to p_2$', '0', '$p_0 \\to p_1$', '0'],
    ['6', '1', '$p_2 \\to p_4$', '0', '$p_1 \\to p_3$', '0'],
    ['7', '0', '$p_4 \\to p_5$', '0', '$p_3 \\to p_5$', '0'],
    ['8', '1', '$p_5 \\to p_5$', '0', '$p_5 \\to p_5$', '0'],
  ] },
  { kind: 'para', text: 'Follow the two state columns side by side. The machines run in lockstep through step 1 — both leave $p_0$ for $p_1$ — and then part ways inside. Step 2 finds the original stepping $p_1 \\to p_4$ while the reduction steps $p_1 \\to p_3$ (the $p_3 \\equiv p_4$ merge). Step 5 finds $p_0 \\to p_2$ against $p_0 \\to p_1$ (the $p_1 \\equiv p_2$ merge). Step 6 finds $p_2 \\to p_4$ against $p_1 \\to p_3$ — both merges at once. The original’s full state sequence is $p_0, p_1, p_4, p_5, p_0, p_2, p_4, p_5, p_5$. The reduction’s is $p_0, p_1, p_3, p_5, p_0, p_1, p_3, p_5, p_5$. They differ at three of the nine positions — wherever the original lingers in a doomed state. But the output columns never notice: both machines emit $0, 0, 0, 1, 0, 0, 0, 0$. The lone 1 is step 4, where both sit at $p_5$ reading $x = 0$ — the reset shout, identical in both machines because $p_5$ was never merged.' },
  { kind: 'para', text: 'One witness is a sanity check, not a proof. So the engine behind this chapter ran the brute-force census: every one of the $2^8 = 256$ input sequences of length eight, applied from $p_0$ to both machines, produces identical output strings — all 256 agree, no exceptions. Even that is evidence rather than a guarantee, since it fixes the length at eight. The guarantee is the refinement argument, which covers sequences of every length at once. Stability of the partition means the equivalence law holds at every state, and the law composes step after step for as long as inputs keep arriving. Had any one of the 256 disagreed, the merge would have been falsified on the spot. A single disagreeing sequence is a complete refutation — that is what makes the census worth running. Together they close the case: the state sequences differ, the input-output contract does not.' },
  { kind: 'callout', tone: 'theorem', title: 'Equivalent, not identical', text: 'The reduction preserves the contract, not the circuit. On the witness walk the two machines are internally different at three of the nine positions of the state sequence. Yet no terminal experiment can expose the difference — that is precisely what $p_1 \\equiv p_2$ and $p_3 \\equiv p_4$ mean. Keep that boundary in mind when a question asks whether two circuits are ‘the same’. Same contract, yes. Same machine, no.' },
  { kind: 'para', text: 'The first lever is now pulled as far as it goes for this machine. Six states became four, and a flip-flop left the board with the contract intact. The second lever waits. Which two-bit codes should $p_0$, $p_1$, $p_3$ and $p_5$ receive? To answer, we first need the designer’s reverse gear — the excitation tables that run from a desired transition back to the inputs that cause it. Then we need a counting argument for how many distinct codings exist. And then a pricing contest among them, where one assignment turns a six-literal function into a single literal and cuts the whole machine’s logic by a third.' },
]

// ==================== seat 63 — part-dld63-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.3 — part B (sections 5-6): excitation tables; state assignment.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The pricing triptych: the reduced four-state machine built with D flip-flops
// under all three distinct assignments — 15 / 10 / 13 literal verdicts, the
// one-literal winner highlighted.
export function dld63PricingSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const warn = '#d97706'
  const neutral = '#64748b'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'

  const panels = [
    {
      x: 12,
      title: 'Assignment 1',
      winner: false,
      tone: warn,
      codes: [['p0', '00'], ['p1', '01'], ['p3', '10'], ['p5', '11']],
      rows: [
        { f: 'A', expr: 'A′B + AB′ + Ax', n: '6', hot: false },
        { f: 'B', expr: 'B′ + Ax', n: '3', hot: false },
        { f: 'z', expr: 'AB′x + ABx′', n: '6', hot: false },
      ],
      total: 'total 15 literals',
    },
    {
      x: 260,
      title: 'Assignment 2',
      winner: true,
      tone: success,
      codes: [['p0', '00'], ['p1', '01'], ['p3', '11'], ['p5', '10']],
      rows: [
        { f: 'A', expr: 'B + Ax', n: '3', hot: false },
        { f: 'B', expr: 'A′', n: '1', hot: true },
        { f: 'z', expr: 'AB′x′ + ABx', n: '6', hot: false },
      ],
      total: 'total 10 — the winner',
    },
    {
      x: 508,
      title: 'Assignment 3',
      winner: false,
      tone: neutral,
      codes: [['p0', '00'], ['p1', '11'], ['p3', '01'], ['p5', '10']],
      rows: [
        { f: 'A', expr: 'A′ + B′x', n: '3', hot: false },
        { f: 'B', expr: 'A′B′ + AB', n: '4', hot: false },
        { f: 'z', expr: 'A′Bx + AB′x′', n: '6', hot: false },
      ],
      total: 'total 13 literals',
    },
  ]

  let s = ''
  s += `<svg viewBox="0 0 760 330" role="img" aria-label="The pricing triptych: three state assignments of the same four-state machine priced in D flip-flop literals, with totals 15, 10 (the winner) and 13">`
  for (const p of panels) {
    // the panel card
    s += `<rect x="${p.x}" y="16" width="232" height="300" rx="10" fill="${p.winner ? success : muted}" fill-opacity="${p.winner ? 0.06 : 0.04}" stroke="${p.winner ? success : '#94a3b8'}" stroke-width="${p.winner ? 2 : 1.2}"></rect>`
    s += `<text x="${p.x + 24}" y="44" font-size="14" font-weight="700" fill="${ink}" ${halo}>${p.title}</text>`
    if (p.winner) {
      s += `<rect x="${p.x + 148}" y="29" width="72" height="17" rx="8.5" fill="${success}"></rect>`
      s += `<text x="${p.x + 184}" y="41" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff" letter-spacing="1">WINNER</text>`
    }
    // the assignment table (state → code)
    s += `<rect x="${p.x + 52}" y="58" width="128" height="76" rx="4" fill="${muted}" fill-opacity="0.05" stroke="#94a3b8" stroke-width="1"></rect>`
    s += `<line x1="${p.x + 112}" y1="58" x2="${p.x + 112}" y2="134" stroke="#94a3b8" stroke-width="0.8"></line>`
    for (let i = 1; i < 4; i++) {
      s += `<line x1="${p.x + 52}" y1="${58 + 19 * i}" x2="${p.x + 180}" y2="${58 + 19 * i}" stroke="#94a3b8" stroke-width="0.6"></line>`
    }
    p.codes.forEach(([st, code], i) => {
      const by = 58 + 19 * i + 13.5
      s += `<text x="${p.x + 82}" y="${by}" text-anchor="middle" font-size="11" font-weight="600" fill="#334155" ${halo}>p<tspan font-size="8" dy="2">${st[1]}</tspan></text>`
      s += `<text x="${p.x + 142}" y="${by}" text-anchor="middle" font-size="11" font-weight="700" fill="${accent}" ${halo}>${code}</text>`
    })
    // the literal-cost ledger
    s += `<text x="${p.x + 24}" y="158" font-size="9" font-weight="600" fill="#94a3b8" letter-spacing="0.5">LITERAL COST · D FLIP-FLOPS</text>`
    p.rows.forEach((r, i) => {
      const y = 182 + 22 * i
      if (r.f === 'z') {
        s += `<text x="${p.x + 24}" y="${y}" font-size="11.5" font-weight="600" fill="${muted}" ${halo}>z</text>`
      } else {
        s += `<text x="${p.x + 24}" y="${y}" font-size="11.5" font-weight="600" fill="${muted}" ${halo}>D<tspan font-size="8" dy="2">${r.f}</tspan></text>`
      }
      s += `<text x="${p.x + 54}" y="${y}" font-size="11.5" font-weight="${r.hot ? '800' : '500'}" fill="${r.hot ? success : ink}" ${halo}>${r.expr}</text>`
      s += `<text x="${p.x + 208}" y="${y}" text-anchor="end" font-size="13" font-weight="700" fill="${r.hot ? success : ink}" ${halo}>${r.n}</text>`
    })
    // the verdict bar
    s += `<rect x="${p.x + 20}" y="240" width="192" height="28" rx="6" fill="${p.tone}" fill-opacity="${p.winner ? 0.14 : 0.12}" stroke="${p.tone}" stroke-width="${p.winner ? 1.5 : 1.1}"></rect>`
    s += `<text x="${p.x + 116}" y="259" text-anchor="middle" font-size="12.5" font-weight="700" fill="${p.tone}" ${halo}>${p.total}</text>`
    // the footnote
    if (p.winner) {
      s += `<text x="${p.x + 116}" y="290" text-anchor="middle" font-size="10" font-weight="600" fill="${success}" ${halo}>D<tspan font-size="7.5" dy="2">B</tspan><tspan dy="-2"> is the single literal A′</tspan></text>`
    } else if (p.title === 'Assignment 3') {
      s += `<text x="${p.x + 116}" y="290" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>D<tspan font-size="7.5" dy="2">B</tspan><tspan dy="-2"> pays for the swap</tspan></text>`
    } else {
      s += `<text x="${p.x + 116}" y="290" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>the plain binary-order code</text>`
    }
  }
  s += `</svg>`
  return s
}

// The assignment-count ladder: 4 states / 2 FFs → 3 distinct assignments;
// 5 states / 3 FFs → 140; 6 → 420; 7 → 840 — with the counting formula.
export function dld63OrbitsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'

  const rungs = [
    { line1: '4 states · 2 flip-flops · N = 4', line2: '4! / (0! · 2² · 2!) = 24 / 8', count: '3', w: 20, cw: 9, ours: true },
    { line1: '5 states · 3 flip-flops · N = 8', line2: '8! / (3! · 2³ · 3!) = 40320 / 288', count: '140', w: 139, cw: 26, ours: false },
    { line1: '6 states · 3 flip-flops · N = 8', line2: '8! / (2! · 2³ · 3!) = 40320 / 96', count: '420', w: 240, cw: 26, ours: false },
    { line1: '7 states · 3 flip-flops · N = 8', line2: '8! / (1! · 2³ · 3!) = 40320 / 48', count: '840', w: 340, cw: 26, ours: false },
  ]

  let s = ''
  s += `<svg viewBox="0 0 760 300" role="img" aria-label="The assignment-count ladder: 3 distinct assignments for 4 states in 2 flip-flops, then 140 for 5 states, 420 for 6 and 840 for 7, with the counting formula">`
  // the formula band
  s += `<rect x="16" y="14" width="728" height="46" rx="10" fill="${accent}" fill-opacity="0.06" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"></rect>`
  s += `<text x="380" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="${ink}" ${halo}>N! / ( (N − S)! · 2<tspan font-size="9" dy="-4">m</tspan><tspan dy="4"> · m! ) with N = 2</tspan><tspan font-size="9" dy="-4">m</tspan></text>`
  s += `<text x="380" y="51" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>N = 2<tspan font-size="7.5" dy="-3">m</tspan><tspan dy="3"> codes available · S lettered states to seat · m flip-flops</tspan></text>`
  // the ladder rungs
  for (let i = 0; i < rungs.length; i++) {
    const r = rungs[i]
    const y0 = 74 + 50 * i
    s += `<text x="28" y="${y0 + 15}" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>${r.line1}</text>`
    s += `<text x="28" y="${y0 + 31}" font-size="10" fill="${muted}" ${halo}>${r.line2}</text>`
    s += `<rect x="300" y="${y0 + 4}" width="${r.w}" height="22" rx="5" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.2"></rect>`
    const cx = 300 + r.w + 10
    s += `<text x="${cx}" y="${y0 + 20}" font-size="15" font-weight="800" fill="${accent}" ${halo}>${r.count}</text>`
    s += `<text x="${cx + r.cw + 5}" y="${y0 + 20}" font-size="9.5" fill="${muted}" ${halo}>distinct</text>`
    if (r.ours) {
      s += `<text x="${cx + r.cw + 50}" y="${y0 + 20}" font-size="9.5" font-weight="600" fill="${success}" ${halo}>— our machine</text>`
    }
  }
  s += `<text x="380" y="278" text-anchor="middle" font-size="9.5" fill="#94a3b8" ${halo}>bar lengths on a square-root scale — the count 3 would vanish on a linear scale</text>`
  s += `</svg>`
  return s
}

export const blocks63b: Block[] = [
  { kind: 'heading', text: 'Excitation tables: the designer’s reverse gear' },
  { kind: 'para', text: "Every flip-flop we have met in this chapter arrived with a characteristic table — a forward lookup. Hand it the present state and the inputs, and it answers “what will the next state be?” The D flip-flop owns the shortest law in the book, $Q(t+1) = D$. The RS answers with $Q(t+1) = S + R'Q$. The JK answers with $Q(t+1) = JQ' + K'Q$. The toggle answers with $Q(t+1) = T \\oplus Q$. All four read the same way — inputs in, next state out. That is the **analysis** direction: the exact direction 6.2 used when it took wired circuits apart and predicted them row by row." },
  { kind: 'para', text: "Design runs the film backwards. By synthesis time the state table has already settled every transition. When the machine sits in $p_0$ and the input reads $x = 0$, the next state shall be $p_1$ — decided, not asked. So the designer’s question flips. It is no longer “what happens if I apply these inputs?” It is now “which inputs must I apply to make exactly this transition happen?” Reverse the characteristic table and you hold the answer key: an **excitation table**, one row per possible transition $Q \\to Q(t+1)$, and in the columns the input values that license it. This little table is the hinge of the whole design procedure. The state table hands its transitions to the excitation table. The excitation table hands its X-rich columns to the K-maps of 3.1 and 3.2. And 4.1’s six-step combinational recipe takes over from there." },
  { kind: 'callout', tone: 'definition', title: 'Excitation table', text: "The design-time lookup of a flip-flop: for each of the four transitions $0 \\to 0$, $0 \\to 1$, $1 \\to 0$ and $1 \\to 1$, the input values that produce it, with a don’t-care X wherever an input has no influence on the outcome. The characteristic table maps inputs to next state; the excitation table maps the transition to the required inputs. In five-year-old words: it is the recipe card read backwards — you point at the cake you want, and the card tells you which knobs to turn. And where a knob cannot spoil anything, the card just says X: turn it however you like." },
  { kind: 'para', text: "The RS flip-flop shows where the don’t-cares come from. Its law is $Q(t+1) = S + R'Q$, and the pair $S = R = 1$ is the one forbidden combination — the one switch setting nobody may ever touch. Take the four transitions one at a time, and let the algebra volunteer its own freedom." },
  { kind: 'derivation', title: 'Deriving the RS excitation table row by row', statement: "For each transition $Q \\to Q(t+1)$, find every input pair $(S, R)$ that the law $Q(t+1) = S + R'Q$ permits, then compress the answer to its shortest form.", steps: [
    { label: 'Row 0 → 0', formula: "Q(t+1) = 0", explanation: "With $Q = 0$ the law collapses to $Q(t+1) = S$. The flip-flop is empty, so $R$ has nothing to release and cannot matter. Setting $S = 0$ holds the 0; $S = 1$ would set it, which this row forbids. So $S = 0$ while $R$ floats free — the entry is $0\\,X$." },
    { label: 'Row 0 → 1', formula: "Q(t+1) = 1", explanation: "With $Q = 0$ the law is still $Q(t+1) = S$, so $S = 1$ is forced. And since $S$ and $R$ may not both be 1, $R = 0$ is forced too. Setting is the only route — the entry is $1\\,0$." },
    { label: 'Row 1 → 0', formula: "Q(t+1) = 0", explanation: "With $Q = 1$ the law reads $Q(t+1) = S + R'$. To drive it to 0, both products must die: $S = 0$ and $R' = 0$, that is $R = 1$. Clearing is the only route — the entry is $0\\,1$." },
    { label: 'Row 1 → 1', formula: "Q(t+1) = 1", explanation: "With $Q = 1$ we need $S + R' = 1$, with $S$ and $R$ never both 1. Either $S = 1$, $R = 0$ (set a flip-flop that is already set) or $S = 0$, $R = 0$ (hold). Both keep $R = 0$, and $S$ floats — the entry is $X\\,0$." },
  ], result: "The RS excitation table: $0 \\to 0$ needs $S\\,R = 0\\,X$; $0 \\to 1$ needs $1\\,0$; $1 \\to 0$ needs $0\\,1$; $1 \\to 1$ needs $X\\,0$. Two of the eight entries are don’t-cares — one on each holding row." },
  { kind: 'table', caption: 'The excitation-table family: what each flip-flop type needs to make each transition happen (X = don’t-care — an input the transition does not constrain)', head: ['Transition', 'S', 'R', 'J', 'K', 'D', 'T'], rows: [
    ['$0 \\to 0$', '0', 'X', '0', 'X', '0', '0'],
    ['$0 \\to 1$', '1', '0', '1', 'X', '1', '1'],
    ['$1 \\to 0$', '0', '1', 'X', '1', '0', '1'],
    ['$1 \\to 1$', 'X', '0', 'X', '0', '1', '0'],
  ] },
  { kind: 'para', text: "Now ask the same four questions of the JK law $Q(t+1) = JQ' + K'Q$, and watch the don’t-cares multiply. With $Q = 0$, the term $K'Q$ is dead no matter what $K$ reads. So $K$ floats on both rows that leave 0, and $J$ alone chooses between holding and setting. With $Q = 1$, the term $JQ'$ is dead. So $J$ floats on both rows that leave 1, and $K$ alone chooses between holding and clearing. Every JK row frees exactly one input: $0\\,X$, $1\\,X$, $X\\,1$, $X\\,0$. Four don’t-cares in eight entries — half of every JK-driven map is unconstrained before the first cover is drawn. A whole half-map, free. Really." },
  { kind: 'para', text: "This is the chapter-3 craft coming home. In 3.4 a don’t-care was a cell the specification never visits — free to join whichever cover made the bigger block. Here an excitation don’t-care is a cell the flip-flop itself does not care about — free in exactly the same way. When a design fills its $J$ and $K$ maps, every X in this table lands on the map as an X, and the covers grow fat on it. In 6.4, the JK route through a six-state counter will beat the D route by three literals (10 against 13) on precisely this account. A flip-flop that doesn’t care is a discount coupon. It whispers: “draw me into your biggest group.”" },
  { kind: 'para', text: "The D and T columns are X-free, and each buys a different simplicity instead. D’s excitation table is its characteristic equation standing still — $D = Q(t+1)$. So designing a D input is pure transcription: copy the next-state column of the state table straight into the map. No translation layer at all. That is exactly why the pricing experiment below runs on D flip-flops. With D, whatever the maps cost is charged purely to the assignment, not to excitation cleverness. T’s table is the XOR lens, $T = Q \\oplus Q(t+1)$. T is 1 exactly on the two rows where the bit must change, and 0 on the two rows where it rests. Toggle when you change. Rest when you don’t." },
  { kind: 'para', text: "A quick visit to the machine this lesson has been carrying since the reduction. The survivor’s first row sends $p_0$ to $p_1$ under both inputs, and one of the codes we price below writes $p_0 = 00$ and $p_1 = 01$. On that row, the A bit holds 0 while the B bit climbs $0 \\to 1$. The excitation table reads off the wiring demands instantly: for A, the row $0 \\to 0$ demands $J\\,K = 0\\,X$ (or $S\\,R = 0\\,X$); for B, the row $0 \\to 1$ demands $J\\,K = 1\\,X$. The row leaving $p_5$ under $x = 0$ is a $11 \\to 00$ plunge in that code — both bits take the $1 \\to 0$ row, $X\\,1$ on each. Nothing was re-derived from a characteristic law. The designer simply looks it up. In 6.4 this lookup becomes a production step: an 18-entry excitation census turns a six-state counter’s table straight into JK covers." },
  { kind: 'callout', tone: 'warn', title: 'Do not design from the characteristic table', text: "The classic slip is reading the characteristic table at synthesis time. It answers “what happens if I apply these inputs?” — but the state table has already fixed what must happen. The unknown is the inputs, not the outcome. Design reads the excitation table, transition first. If you catch yourself scanning a characteristic table for a row with your chosen inputs, you are solving the wrong problem in the right table." },
  { kind: 'heading', text: 'State assignment: counting the orbits' },
  { kind: 'para', text: "Reduction left us a four-state machine with lettered names — $p_0$, $p_1$, $p_3$, $p_5$ — and a promise kept: two flip-flops now suffice, because $2^2 = 4$ codes seat four states exactly. But flip-flops hold bits, not letters. They are 1.6’s storage-register idea, now asked to carry a state’s name instead of a data value. So someone must still decide which letter gets which bits. That decision is the **state assignment** (giving each lettered state its own binary code): the one-to-one map from the lettered states onto the binary codes carried by the flip-flops we keep. The map cannot touch the machine’s contract — build the next-state logic honestly, and the input-output behaviour is the lettered machine’s behaviour, whatever codes ride underneath. But it touches the bill. Which states land adjacent on the next-state maps decides which ones can be covered together. And adjacency, as 3.1 and 3.2 taught, is money." },
  { kind: 'para', text: "How many ways can the assignment even go? With $m$ flip-flops there are $N = 2^m$ codes, and seating $S$ states in order gives $\\frac{N!}{(N-S)!}$ injections. But most of those are one circuit wearing different hats — two twins in different coats. Two relabelings leave every gate, every wire and every literal untouched. Permuting the flip-flops — which physical chip’s output we happen to call $A$ — folds $m!$ injections into one. And complementing — reading the $\\bar{Q}$ pin instead of the $Q$ pin on any subset of the flip-flops — folds $2^m$ more into one. Divide both out, and only the genuinely distinct assignments remain." },
  { kind: 'derivation', title: 'Counting the distinct assignments', statement: "Seat $S$ lettered states into the $N = 2^m$ codes of $m$ flip-flops, then quotient out the two relabelings that leave the circuit and its cost untouched.", steps: [
    { label: 'Seat the states in order', formula: "\\frac{N!}{(N-S)!}", explanation: "An injection from states to codes. The first state picks any of the $N$ codes. The next picks any of the remaining. And so on for all $S$ states." },
    { label: 'Divide out flip-flop permutations', formula: "\\div\\, m!", explanation: "Relabeling which flip-flop is called A, B, and so on merely renames variables and permutes the functions. The gate structure and its literal count never notice. All $m!$ relabelings of one assignment are one circuit." },
    { label: 'Divide out complementations', formula: "\\div\\, 2^m", explanation: "Reading the complementary pin of any subset of the flip-flops also just renames literals. Every expression survives with the same count. Each of the $m$ bits can be complemented or not: $2^m$ choices." },
    { label: 'Apply it to our survivor', formula: "\\frac{4!}{0! \\cdot 2^2 \\cdot 2!} = \\frac{24}{8} = 3", explanation: "Four states, two flip-flops, $N = 4$: exactly 3 distinct assignments — the three the pricing audit below will exhaust, one by one." },
  ], result: "Distinct assignments: $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$ — for our four-state machine, exactly 3." },
  { kind: 'formula', name: 'The state-assignment census', latex: "\\frac{N!}{(N-S)!\\;2^{m}\\,m!}\\,,\\quad N = 2^{m}", note: "$N = 2^m$ codes available in $m$ flip-flops, $S$ states to seat; the divisions by $m!$ and $2^m$ quotient out flip-flop permutations and complementations." },
  { kind: 'table', caption: 'The assignment census: distinct assignments as the state count grows, with $N = 2^m$ codes available and both symmetries divided out. Five states is the classic 140.', head: ['States $S$', 'Flip-flops $m$', 'Codes $N$', 'Distinct assignments'], rows: [
    ['4', '2', '4', '3'],
    ['5', '3', '8', '140'],
    ['6', '3', '8', '420'],
    ['7', '3', '8', '840'],
  ] },
  { kind: 'figure', caption: "The assignment-count ladder: the distinct assignments for 4, 5, 6 and 7 states, with the flip-flop count each needs and the arithmetic of $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$. Bar lengths are drawn on a square-root scale — a linear scale would shrink the count 3 to an invisible sliver.", svg: dld63OrbitsSvg() },
  { kind: 'para', text: "Our survivor sits at the polite end of the ladder: exactly 3 distinct assignments — few enough to price exhaustively by hand. And because the three exhaust every orbit, the best of them is not merely the best we found. It is the best there is. The ladder also explains a professional habit. Five states in three flip-flops already means 140 distinct assignments. Six means 420. Seven means 840. Exhaustive pricing dies almost immediately. So state assignment turns out to be a genuine optimization problem hiding inside a bookkeeping step." },
  { kind: 'callout', tone: 'exam', title: 'The census is a thirty-second mark', text: "Examination papers love this formula. Read off $m$. Compute $N = 2^m$. Substitute. Divide. Six states in three flip-flops: $\\frac{8!}{2!\\,2^3\\,3!} = \\frac{40320}{96} = 420$ — done in half a minute. The trap options are the un-quotiented $\\frac{8!}{2!} = 20160$, and the half-quotiented 2520 (only $2^m$ divided out) or 3360 (only $m!$ divided out). Both halves of the symmetry division must appear, every time." },
  { kind: 'heading', text: 'The pricing table: the same machine, three bills' },
  { kind: 'para', text: "Here is the experiment. Take the reduced machine — the survivor whose table the first half of this lesson earned — and build it three times over with D flip-flops, once per distinct assignment. D is the honest baseline: its excitation table is bare transcription, so nothing but the coding can influence the cost. For each build, read three maps over the variables $(A, B, x)$ — $A$ the high code bit, $B$ the low, $x$ the input — and count the literals in minimal sums of products for $D_A$, for $D_B$, and for the output $z$. In 5.4’s vocabulary the three functions would live together in one PLA, and the assignment chooses how that PLA’s input wires are strung: recoding the states is re-routing its AND plane. The machine is fixed. The behaviour is fixed. Only the code moves — watch the bill move with it. The gate census of 2.4 taught us to count literals as the price of wiring; this table is that census applied to memory." },
  { kind: 'table', caption: 'The machine being priced: the four-state survivor of the 6 → 4 reduction, with next state and output $z$ under each input value.', head: ['Present state', 'Next, $x=0$', 'Next, $x=1$', 'Output $z$, $x=0$', 'Output $z$, $x=1$'], rows: [
    ['$p_0$', '$p_1$', '$p_1$', '0', '0'],
    ['$p_1$', '$p_3$', '$p_3$', '0', '0'],
    ['$p_3$', '$p_5$', '$p_5$', '0', '1'],
    ['$p_5$', '$p_0$', '$p_5$', '1', '0'],
  ] },
  { kind: 'para', text: "Assignment 1 is the code you would type first — the states in binary order: $p_0 = 00$, $p_1 = 01$, $p_3 = 10$, $p_5 = 11$. Recoded, the table reads $00 \\to 01$ (either input), $01 \\to 10$, $10 \\to 11$, and $11 \\to 00$ when $x = 0$ but $11 \\to 11$ when $x = 1$. The output still fires on the pair ($p_3$, $x = 1$) and the pair ($p_5$, $x = 0$). Now the maps. $D_A$ carries ones at $\\Sigma m(2,3,4,5,7)$: the $A'B$ pair from the $p_1$ row, the $AB'$ pair from the $p_3$ row, and the lone cell 111, which hitches to its neighbour 101 as $Ax$. Three terms, six literals: $D_A = A'B + AB' + Ax$. $D_B$ carries ones at $\\Sigma m(0,1,4,5,7)$. The $B'$ block swallows four of them, and the stray 111 again rides $Ax$: $D_B = B' + Ax$, three literals. The output’s two ones — cells 101 and 110 — are adjacent to nothing, so each stands alone: $z = AB'x + ABx'$, six literals. Assignment 1’s bill: $6 + 3 + 6 = 15$." },
  { kind: 'para', text: "Assignment 2 is assignment 1 with a single swap — $p_3$ takes 11 and $p_5$ takes 10 — and it wins by a mile. Walk its three maps, and you can see the anatomy of the win." },
  { kind: 'example', title: 'Illustration 2. Walk assignment 2’s three maps to the 3/1/6 covers', steps: [
    "Take the recoded table: $00 \\to 01$ (either input), $01 \\to 11$, $11 \\to 10$, and $10 \\to 00$ when $x = 0$ but $10 \\to 10$ when $x = 1$; the output still fires on ($p_3$, $x = 1$) and ($p_5$, $x = 0$), now cells 111 and 100.",
    "Now the $D_B$ map. The B bit climbs to 1 exactly on the rows leaving $p_0$ and $p_1$ — cells 000, 001, 010 and 011, which is $\\Sigma m(0,1,2,3)$. That is one clean block: the whole $A = 0$ half of the map. So $D_B = A'$ — ONE literal, a single wire.",
    "So, for $D_A$: its ones land at $\\Sigma m(2,3,5,6,7)$. The four $B = 1$ cells (010, 011, 110, 111) fold into the single literal $B$, and the leftover cell 101 joins 111 in the pair $Ax$. Hence $D_A = B + Ax$, three literals.",
    "Check $z$: its ones sit at cells 100 and 111, which differ in two positions — too far apart to pair with each other. Each of their map neighbours is a 0, so both stand alone: $z = AB'x' + ABx$, six literals — the same bill the output charged in assignment 1.",
    "Hence assignment 2 costs $3 + 1 + 6 = 10$ literals. The input-output behaviour is indistinguishable from assignment 1’s. A third of its next-state logic has simply vanished into the coding.",
  ], answer: "$D_A = B + Ax$ (3 literals), $D_B = A'$ (1 literal), $z = AB'x' + ABx$ (6 literals) — total 10, the winner." },
  { kind: 'para', text: "The third orbit swaps the other way: $p_1$ takes 11 while $p_3$ takes 01 (and $p_5$ slides to 10). The recoded table now reads $00 \\to 11$, $11 \\to 01$, $01 \\to 10$, and $10 \\to 00$ or $10 \\to 10$ by the input. The $D_A$ map gets lucky — its ones at $\\Sigma m(0,1,2,3,5)$ give the $A'$ block four cells and let the stray 101 pair with 001 as $B'x$: $D_A = A' + B'x$, three literals. But $D_B$ pays for the swap. Its ones at $\\Sigma m(0,1,6,7)$ are two separated pairs, $A'B'$ and $AB$ — four literals. The output’s two ones — cells 011 and 100 — are maximally separated and stand alone again: $z = A'Bx + AB'x'$, six. Assignment 3’s bill: $3 + 4 + 6 = 13$." },
  { kind: 'table', caption: 'The pricing table: literal counts for the reduced machine under D flip-flops, all three distinct assignments audited (totals in bold).', head: ['Assignment', 'Codes for $p_0, p_1, p_3, p_5$', '$D_A$', '$D_B$', '$z$', 'Total'], rows: [
    ["1 — binary order", '00 · 01 · 10 · 11', "$A'B + AB' + Ax$ (6)", "$B' + Ax$ (3)", "$AB'x + ABx'$ (6)", '**15**'],
    ['2 — the swap', '00 · 01 · 11 · 10', "$B + Ax$ (3)", "$A'$ (1)", "$AB'x' + ABx$ (6)", '**10**'],
    ['3 — the other swap', '00 · 11 · 01 · 10', "$A' + B'x$ (3)", "$A'B' + AB$ (4)", "$A'Bx + AB'x'$ (6)", '**13**'],
  ] },
  { kind: 'para', text: "The three totals differ — and that difference is itself evidence. Two codes drawn from the same orbit would bill identically. So 15, 10 and 13 certify that these really are the three distinct assignments the census promised. Same machine. Same behaviour. Same flip-flops. A third of the logic saved or wasted on the coding alone." },
  { kind: 'figure', caption: "The pricing triptych: the same four-state machine built three times over with D flip-flops, one panel per distinct assignment. The literal bills read 15, 10 and 13; the middle panel’s swap of codes between $p_3$ and $p_5$ collapses $D_B$ to the single literal $A'$ — and wins.", svg: dld63PricingSvg() },
  { kind: 'para', text: "Look closely at what the winner did. Under assignment 2, the B bit of the code answers one question: “is the machine still in the front half of its chain?” $p_0$ and $p_1$ are exactly the states with $A = 0$. Every transition out of that half lands on a state with $B = 1$. And no transition out of the back half ever does. So “B will be 1 next” condenses to “A is 0 now”: $D_B = A'$ — one literal, one wire. The next-state function was not simplified. It was encoded away. Even $D_A$’s three literals have a plain reading: $B + Ax$ says “A is 1 next when the machine is leaving a middle state ($B = 1$ — the $p_1$ and $p_3$ rows), or when $p_5$ holds its ground under $x = 1$.” The coding is the logic." },
  { kind: 'callout', tone: 'insight', title: 'The coding is the logic', text: "A state assignment is not a nameplate; it is a layer of combinational design. Assignment 2 placed the chain’s first two states in the $A = 0$ half of the code space, and the next-state map paid for that structure with a one-literal function, $D_B = A'$. The cheapest gate is the one the encoding makes unnecessary: the flip-flop’s next-state logic was designed by the choice of codes, before a single K-map was read. Think of it as tidying a playroom before the guests arrive — the right shelving means nobody has to run around later." },
  { kind: 'para', text: "Two honest footnotes close the audit. First, the output never moved. In all three orbits the two cells carrying $z = 1$ — the pair ($p_3$, $x = 1$) and the pair ($p_5$, $x = 0$) — stayed mutually isolated on the map, so the z bill held at six literals every time. In this machine the coding buys next-state logic, not output logic. Second, the exhaustiveness itself is the lesson. Four states in two flip-flops admit exactly three distinct assignments, so pricing the three is a complete search. And 10 is the proven minimum among D-flip-flop implementations of this machine in minimal two-level form — not the best we found, the best there is. That luxury dies fast. Five states already means 140 assignments, seven means 840, and no procedure known to the trade guarantees the minimum. The working engineer reaches for heuristics — give states that share a next state adjacent codes, give states with a common predecessor adjacent codes — and then verifies the result with 6.2’s analysis procedure. State assignment is a genuine optimization problem wearing a flip-flop costume, and nobody has a general shortcut." },
  { kind: 'para', text: "One last bookkeeping note. Our survivor seats all four of its flip-flop codes — four states, four codes, nothing spare — so this particular machine has no unused states to worry about. The moment $S$ falls below $2^m$, spare codes appear. What the built circuit does if it ever lands in one becomes a live question: self-correction or lockout. That audit belongs to the final third of this lesson, and 6.4’s counters will live entirely inside it." },
  { kind: 'terms', items: [
    { term: 'Excitation table', def: "the design-time lookup of a flip-flop: for each transition $Q \\to Q(t+1)$, the input values that produce it, with X wherever an input has no influence." },
    { term: 'State assignment', def: "the one-to-one mapping of a machine’s $S$ lettered states onto distinct binary codes carried by its $m$ flip-flops, where $2^m \\ge S$ — each state gets its own room." },
    { term: 'Distinct assignments', def: "assignments counted up to flip-flop permutation and complementation: $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$ — 3 for four states in two flip-flops, 140 for five in three." },
    { term: 'Literal cost', def: "the bill of an implementation: the total count of literals in the minimal sum-of-products forms of the flip-flop input functions and the output function — fewer literals, less wiring." },
  ] },
]

// ==================== seat 63 — part-dld63-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.3 — part C (sections 7-9): unused states; the close. CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The equivalence witness: one input stream, two machines, one output stream.
// Columns show the state entering each pulse; tinted cells mark where the
// merged pairs make the state NAMES differ; the z rows never differ.
export function dld63WitnessTraceSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const xIn = [0, 1, 0, 0, 1, 1, 0, 1]
  const origState = ['p0', 'p1', 'p4', 'p5', 'p0', 'p2', 'p4', 'p5']
  const redState = ['p0', 'p1', 'p3', 'p5', 'p0', 'p1', 'p3', 'p5']
  const z = [0, 0, 0, 1, 0, 0, 0, 0]
  const cx: number[] = []
  for (let i = 0; i < 8; i++) cx.push(121 + 62 * i)
  let s = ''
  s += `<svg viewBox="0 0 600 350" role="img" aria-label="The equivalence witness: the input sequence 0,1,0,0,1,1,0,1 applied from state p0 drives the original six-state machine through the states p0 p1 p4 p5 p0 p2 p4 p5 and the reduced four-state machine through p0 p1 p3 p5 p0 p1 p3 p5; both machines output the identical sequence 0,0,0,1,0,0,0,0.">`
  s += `<text x="300" y="22" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>the equivalence witness — input 0,1,0,0,1,1,0,1 from p0, both machines</text>`
  // column grid
  for (let i = 0; i <= 8; i++) {
    s += `<line x1="${90 + 62 * i}" y1="44" x2="${90 + 62 * i}" y2="256" stroke="${muted}" stroke-width="1" stroke-opacity="0.35"></line>`
  }
  // pulse header
  s += `<text x="16" y="54" font-size="11" fill="${muted}" ${halo}>pulse</text>`
  for (let i = 0; i < 8; i++) s += `<text x="${cx[i]}" y="54" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>${i + 1}</text>`
  // input row
  s += `<text x="16" y="84" font-size="12" fill="${ink}" ${halo}>input x</text>`
  for (let i = 0; i < 8; i++) s += `<text x="${cx[i]}" y="84" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>${xIn[i]}</text>`
  // band labels
  s += `<text x="94" y="104" font-size="11" fill="${accent}" ${halo}>original — six states, three flip-flops</text>`
  s += `<text x="94" y="184" font-size="11" fill="${success}" ${halo}>reduced — four states, two flip-flops</text>`
  // band rects
  s += `<rect x="90" y="108" width="496" height="64" rx="8" fill="${accent}" fill-opacity="0.05" stroke="${accent}" stroke-width="1.2" stroke-opacity="0.5"></rect>`
  s += `<rect x="90" y="188" width="496" height="64" rx="8" fill="${success}" fill-opacity="0.05" stroke="${success}" stroke-width="1.2" stroke-opacity="0.5"></rect>`
  // row labels
  s += `<text x="16" y="132" font-size="11" fill="${muted}" ${halo}>state</text>`
  s += `<text x="16" y="160" font-size="11" fill="${muted}" ${halo}>z</text>`
  s += `<text x="16" y="212" font-size="11" fill="${muted}" ${halo}>state</text>`
  s += `<text x="16" y="240" font-size="11" fill="${muted}" ${halo}>z</text>`
  // state cells (tint where the merged pairs make the names differ)
  for (let i = 0; i < 8; i++) {
    if (origState[i] !== redState[i]) {
      s += `<rect x="${cx[i] - 16}" y="118" width="32" height="26" rx="5" fill="${accent2}" fill-opacity="0.09"></rect>`
      s += `<rect x="${cx[i] - 16}" y="198" width="32" height="26" rx="5" fill="${accent2}" fill-opacity="0.09"></rect>`
    }
  }
  for (let i = 0; i < 8; i++) {
    const diff = origState[i] !== redState[i]
    s += `<text x="${cx[i]}" y="132" text-anchor="middle" font-size="13" fill="${diff ? accent2 : ink}" ${halo}>${origState[i]}</text>`
    s += `<text x="${cx[i]}" y="212" text-anchor="middle" font-size="13" fill="${diff ? accent2 : ink}" ${halo}>${redState[i]}</text>`
  }
  // output rows, the lone 1 ringed
  s += `<rect x="292" y="146" width="30" height="20" rx="6" fill="${warn}" fill-opacity="0.14" stroke="${warn}" stroke-width="1.5"></rect>`
  s += `<rect x="292" y="226" width="30" height="20" rx="6" fill="${warn}" fill-opacity="0.14" stroke="${warn}" stroke-width="1.5"></rect>`
  for (let i = 0; i < 8; i++) {
    s += `<text x="${cx[i]}" y="160" text-anchor="middle" font-size="13" fill="${z[i] ? warn : ink}" ${halo}>${z[i]}</text>`
    s += `<text x="${cx[i]}" y="240" text-anchor="middle" font-size="13" fill="${z[i] ? warn : ink}" ${halo}>${z[i]}</text>`
  }
  // verdict strip
  s += `<rect x="90" y="266" width="496" height="34" rx="8" fill="${success}" fill-opacity="0.08" stroke="${success}" stroke-width="1.2"></rect>`
  s += `<text x="338" y="287" text-anchor="middle" font-size="12" fill="${success}" ${halo}>both z rows read 0 0 0 1 0 0 0 0 — the output contract is identical</text>`
  s += `<text x="338" y="318" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>tinted cells: state names differ there — p2 walks as p1, p4 walks as p3</text>`
  s += `<text x="338" y="334" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>engine census: all 256 length-8 input streams from p0 — identical outputs everywhere</text>`
  s += `</svg>`
  return s
}

// The excitation family: RS, JK, D and T side by side over the four
// transitions, the X cells tinted — the JK is the X-richest of the four.
export function dld63ExcitationFamilySvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const rows = ['0→0', '0→1', '1→0', '1→1']
  const fams = [
    { px: 14, w: 104, name: 'RS', cols: ['S', 'R'], vals: [['0', 'X'], ['1', '0'], ['0', '1'], ['X', '0']] },
    { px: 130, w: 104, name: 'JK', cols: ['J', 'K'], vals: [['0', 'X'], ['1', 'X'], ['X', '1'], ['X', '0']] },
    { px: 246, w: 76, name: 'D', cols: ['D'], vals: [['0'], ['1'], ['0'], ['1']] },
    { px: 334, w: 76, name: 'T', cols: ['T'], vals: [['0'], ['1'], ['1'], ['0']] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 424 240" role="img" aria-label="The four excitation tables side by side: for the transitions 0→0, 0→1, 1→0 and 1→1 the RS table reads 0/X, 1/0, 0/1 and X/0; the JK reads 0/X, 1/X, X/1 and X/0; the D column reads 0, 1, 0, 1; the T column reads 0, 1, 1, 0; the X cells are tinted.">`
  s += `<text x="212" y="20" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>what each flip-flop family demands for each transition</text>`
  for (const f of fams) {
    const ccx = f.cols.length === 2 ? [f.px + 62, f.px + 90] : [f.px + 62]
    s += `<text x="${f.px + f.w / 2}" y="50" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${f.name}</text>`
    s += `<rect x="${f.px}" y="60" width="${f.w}" height="128" fill="${accent}" fill-opacity="0.03" stroke="${muted}" stroke-width="1.2"></rect>`
    s += `<line x1="${f.px + 48}" y1="60" x2="${f.px + 48}" y2="188" stroke="${muted}" stroke-width="1"></line>`
    if (f.cols.length === 2) s += `<line x1="${f.px + 76}" y1="60" x2="${f.px + 76}" y2="188" stroke="${muted}" stroke-width="1"></line>`
    for (const hy of [84, 110, 136, 162]) s += `<line x1="${f.px}" y1="${hy}" x2="${f.px + f.w}" y2="${hy}" stroke="${muted}" stroke-width="1"></line>`
    s += `<text x="${f.px + 24}" y="77" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>Q → Q+</text>`
    for (let c = 0; c < f.cols.length; c++) s += `<text x="${ccx[c]}" y="77" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${f.cols[c]}</text>`
    for (let r = 0; r < 4; r++) {
      const top = 84 + 26 * r
      const base = top + 17
      s += `<text x="${f.px + 24}" y="${base}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${rows[r]}</text>`
      for (let c = 0; c < f.cols.length; c++) {
        const v = f.vals[r][c]
        if (v === 'X') {
          s += `<rect x="${ccx[c] - 14}" y="${top + 3}" width="28" height="20" rx="5" fill="${accent2}" fill-opacity="0.13"></rect>`
          s += `<text x="${ccx[c]}" y="${base}" text-anchor="middle" font-size="13" fill="${accent2}" ${halo}>X</text>`
        } else {
          s += `<text x="${ccx[c]}" y="${base}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${v}</text>`
        }
      }
    }
  }
  s += `<text x="66" y="206" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>2 X-cells of 8</text>`
  s += `<text x="182" y="206" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>4 X-cells of 8</text>`
  s += `<text x="284" y="206" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>no X-cells</text>`
  s += `<text x="372" y="206" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>no X-cells</text>`
  s += `<text x="212" y="228" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>X = don't care — the JK offers 4 free cells of 8; D and T none</text>`
  s += `</svg>`
  return s
}

// Assignment 2's three maps over (A, B, x), rows in Gray order 00, 01, 11, 10,
// walked to the covers: D_A = B + Ax (blue block + violet pair, overlapping at
// m7), D_B = A′ (one green block), z = ABx + AB′x′ (two isolated cells).
export function dld63AssignMapsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const gray = ['00', '01', '11', '10']
  const panels = [
    { px: 14, name: 'D_A', vals: [[0, 0], [1, 1], [1, 1], [0, 1]] },
    { px: 150, name: 'D_B', vals: [[1, 1], [1, 1], [0, 0], [0, 0]] },
    { px: 286, name: 'z', vals: [[0, 0], [0, 0], [0, 1], [1, 0]] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 424 258" role="img" aria-label="Assignment 2's three K-maps over A, B and x with rows in Gray order 00, 01, 11, 10: D_A has ones in rows 01 and 11 plus the cell 101, covered as B plus Ax; D_B has ones exactly in the A=0 half, one group A′; z fires only in the cells 100 and 111, two isolated terms.">`
  for (const p of panels) {
    s += `<text x="${p.px + 62}" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${p.name}</text>`
    s += `<text x="${p.px + 18}" y="46" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>AB</text>`
    s += `<text x="${p.px + 58}" y="46" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>x=0</text>`
    s += `<text x="${p.px + 102}" y="46" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>x=1</text>`
    s += `<rect x="${p.px}" y="52" width="124" height="136" fill="${accent}" fill-opacity="0.03" stroke="${muted}" stroke-width="1.2"></rect>`
    s += `<line x1="${p.px + 36}" y1="52" x2="${p.px + 36}" y2="188" stroke="${muted}" stroke-width="1"></line>`
    s += `<line x1="${p.px + 80}" y1="52" x2="${p.px + 80}" y2="188" stroke="${muted}" stroke-width="1"></line>`
    for (const hy of [86, 120, 154]) s += `<line x1="${p.px}" y1="${hy}" x2="${p.px + 124}" y2="${hy}" stroke="${muted}" stroke-width="1"></line>`
    for (let r = 0; r < 4; r++) {
      const top = 52 + 34 * r
      const base = top + 21
      const A = gray[r].charCodeAt(0) - 48
      const B = gray[r].charCodeAt(1) - 48
      s += `<text x="${p.px + 18}" y="${base}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${gray[r]}</text>`
      for (let c = 0; c < 2; c++) {
        const m = 4 * A + 2 * B + c
        const cellRight = c === 0 ? p.px + 80 : p.px + 124
        s += `<text x="${cellRight - 3}" y="${top + 11}" text-anchor="end" font-size="9" fill="${muted}" ${halo}>m${m}</text>`
        s += `<text x="${p.px + 58 + 44 * c}" y="${base}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${p.vals[r][c]}</text>`
      }
    }
  }
  // group overlays: D_A = B (blue) + Ax (violet, overlapping at m7)
  s += `<rect x="52" y="88" width="84" height="64" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"></rect>`
  s += `<rect x="96" y="122" width="40" height="64" rx="6" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.8"></rect>`
  // D_B = A′ (green, the A=0 half)
  s += `<rect x="188" y="54" width="84" height="64" rx="6" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.8"></rect>`
  // z: the two isolated cells m4 (violet) and m7 (blue)
  s += `<rect x="368" y="122" width="40" height="30" rx="5" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<rect x="324" y="156" width="40" height="30" rx="5" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.6"></rect>`
  // cover lines (term colours match their group rects)
  s += `<text x="34" y="208" font-size="13" fill="${ink}" ${halo}>D_A =</text>`
  s += `<text x="82" y="208" font-size="13" fill="${accent}" ${halo}>B</text>`
  s += `<text x="97" y="208" font-size="13" fill="${ink}" ${halo}>+</text>`
  s += `<text x="112" y="208" font-size="13" fill="${accent2}" ${halo}>Ax</text>`
  s += `<text x="176" y="208" font-size="13" fill="${ink}" ${halo}>D_B =</text>`
  s += `<text x="220" y="208" font-size="13" fill="${success}" ${halo}>A′</text>`
  s += `<text x="294" y="208" font-size="13" fill="${ink}" ${halo}>z =</text>`
  s += `<text x="326" y="208" font-size="13" fill="${accent}" ${halo}>ABx</text>`
  s += `<text x="362" y="208" font-size="13" fill="${ink}" ${halo}>+</text>`
  s += `<text x="380" y="208" font-size="13" fill="${accent2}" ${halo}>AB′x′</text>`
  s += `<text x="76" y="224" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>3 literals</text>`
  s += `<text x="212" y="224" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>1 literal</text>`
  s += `<text x="348" y="224" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>6 literals</text>`
  s += `<text x="212" y="246" text-anchor="middle" font-size="11" fill="${success}" ${halo}>3 + 1 + 6 = 10 literals — the rival codings cost 15 and 13</text>`
  s += `</svg>`
  return s
}

export const blocks63c: Block[] = [
  { kind: 'heading', text: 'Unused states: the codes the table never mentions' },
  { kind: 'para', text: 'Reduction and assignment both end in codes. The surviving states receive binary names — $m$ bits apiece, $2^m$ possible names — and the register can spell every one of them, whether we designed a state to sit there or not. When the state count $S$ fills the code space exactly, as our reduced machine does with 4 states on $2^2 = 4$ codes, every name is a working state and nothing is left over. The general case is looser. Had we built the original six-state machine on three flip-flops, the $2^3 = 8$ codes would carry six states and leave 2 spare. Under the natural coding $p_0..p_5 = 000..101$, the codes 110 and 111 would belong to no state at all. This section is about the spare codes, because they are worthless and dangerous at the same time.' },
  { kind: 'para', text: 'Worthless first. A spare code never appears as a present state in the state table. The machine, as designed, is never there, so the map rows for those codes specify nothing. For the combinational synthesis that makes them **don’t-cares**: the covers may absorb those cells, ignore them, or resolve them any way the groupings please — and the price only improves. This is the same X-craft chapter 3.4 taught on maps, and the same licence lesson 6.2 cashed when the unreachable state 10 of the double-1 detector handed its rows to the covers for free. The binary coding pays a quiet dividend here: states you do not use are free simplification.' },
  { kind: 'para', text: 'Dangerous next. The physical register has not read our state table. It really does own $2^m$ states, and any of them can hold the machine after a power-up, a marginal timing violation, or a single flipped bit — the same uninvited guests every analysis in 6.2 had to entertain. And the shipped circuit — the covers we actually chose — has already decided what the spare codes do. The don’t-care cells were resolved to 0s and 1s during synthesis like any other cells, and those values now define transitions out of states nobody designed. Two outcomes are possible, and they are opposites.' },
  { kind: 'para', text: 'Self-correction: every spare code steps back into the designed set within a pulse or two — the machine hiccups and recovers on its own. Lockout: the spare codes resolve into one another, closing an invalid cycle that no input sequence can leave. The machine is alive, drawing current, and permanently wrong; only the direct clear of lesson 6.1 can rescue it. Lesson 6.4 makes this audit a formal design step, and the engine pinned both outcomes on its six-state counter. The shipped design self-corrects: its two unused codes 010 and 101 re-enter the main cycle in one pulse each (010 → 001, 101 → 111). But a careless cover that resolves those same two don’t-cares into each other (010 → 101 → 010) traps the machine in a closed invalid 2-cycle forever.' },
  { kind: 'terms', items: [
    { term: 'Self-correction', def: 'the property of a shipped sequential circuit that every unused (spare) code state reaches a designed state within a few clock pulses — a stray landing recovers on its own.' },
    { term: 'Lockout', def: 'the failure mode in which unused code states form a closed cycle among themselves — no input sequence re-enters the designed state set, and only a direct reset can recover the machine.' },
  ] },
  { kind: 'callout', tone: 'warn', title: 'The don\'t-care is a promise about the table, not the circuit', text: 'Writing X in a map cell says only "the state table does not care what happens here". The circuit still does something. The covers you chose wired real 0s and 1s into those positions, and whatever behaviour they create will happen in the field. A don’t-care is a synthesis licence, never an audit exemption. After pricing the covers, you must analyse the shipped machine over every code the register can spell — the 6.2 skill — before calling the design done.' },
  { kind: 'algorithm', title: 'The unused-state audit — run it after the covers are chosen', lines: [
    { code: 'resolve every X: the don\'t-care cells now hold the 0s and 1s the covers picked', note: 'the maps stop being X-tables; they are the shipped wiring' },
    { code: 'extend the state table with one new row per unused code', note: 'pure analysis (lesson 6.2): the circuit, not the intent, speaks here' },
    { code: 'for each unused code, compute the next code under every input', note: 'the covers define real transitions out of states nobody designed' },
    { code: 'chase each unused code: does it reach a designed state within a few pulses?', note: 'all yes → self-correcting; any closed invalid loop → lockout' },
    { code: 'if lockout: reprice the covers, or wire the direct clear into the reset ritual', note: 'lesson 6.1\'s direct inputs are the last line of defence' },
  ], note: 'A machine that can lock out is not finished — it is a time bomb with a clock attached.' },
  { kind: 'para', text: 'Our reduced machine, look closely, owes no audit at all: 4 states on $2^2 = 4$ codes — fully packed, nothing left over. That is no accident. It is a dividend of the reduction: the flip-flop we removed carried its spare codes with it. The honest contrast is instructive. The classic 7 → 5 textbook reduction saves no flip-flop — three flip-flops before and after, two spare codes both times — so that machine ships with an audit obligation ours simply does not have. Fewer states is not merely cheaper logic. When the count crosses a power of two, it is also a smaller space of things that can go wrong.' },
  { kind: 'heading', text: 'Two levers, one order' },
  { kind: 'para', text: 'Set the two levers side by side before the procedure hardens. The first is **state reduction**: merging equivalent states — $p_2$ into $p_1$, $p_4$ into $p_3$ — took this machine from 6 states to 4 and, because 4 crosses the power-of-two boundary, from three flip-flops to two. Hardware removed; a whole map variable deleted. The second is **state assignment**: the same reduced machine, the same behaviour, priced under its three canonical codings at 15, 10 and 13 literals — a third of the combinational wiring gone, with the flip-flop count untouched. Reduction attacks the register. Assignment attacks the cloud of gates that feeds it. The levers are independent in mechanism, but they are not equal in order.' },
  { kind: 'para', text: 'Reduce first, then assign — for three structural reasons. First, reduction can change the flip-flop count, and the flip-flop count fixes the maps’ variable set. The winner’s one-literal miracle $D_B = A\'$ is literally unwritable before the merge, because every map of the unreduced machine drags a third state variable along. A coding optimized there would spend its cleverness on maps the saved flip-flop is about to delete. Second, the assignment census itself moves. 6 states on 3 flip-flops offer 420 distinct assignments; the reduced machine offers exactly 3. So reducing first collapses the search 140-fold — small enough, here, to price exhaustively by hand. Third, reduction preserves only the terminal contract, certified by the 256-sequence census. So any coding of the reduced machine is a coding of the whole original behaviour, not of a fragment of it. Assign first, and you are optimizing a machine you are about to abandon.' },
  { kind: 'para', text: 'The winning price deserves to be seen from inside, not just announced. Assignment 2 differs from assignment 1 by a single trade — $p_3$ and $p_5$ exchange the codes 10 and 11 — and that one swap rewrites all three maps. Here is the derivation, walked cell by cell.' },
  { kind: 'example', title: 'Illustration 2. Price assignment 2: walk the three maps to the covers', steps: [
    'Take the coding: $p_0 = 00$, $p_1 = 01$, $p_3 = 11$, $p_5 = 10$, with $A$ the left bit, $B$ the right bit, and the input $x$ as the column variable — the swap against assignment 1 is exactly $p_3$ and $p_5$ trading the codes 10 and 11.',
    'So, translate the reduced table into code pairs: from 00 the next state is 01 on both inputs; from 01 it is 11 on both; from 11 it is 10 on both; from 10 it is 00 on $x = 0$ and 10 on $x = 1$. The output fires only from 11 with $x = 1$ and from 10 with $x = 0$.',
    'Now walk the $D_A$ map over $(A, B, x)$: the ones fill rows 01 and 11 completely plus the lone cell $(A, B, x) = 101$, so $D_A = \\Sigma m(2,3,5,6,7)$. Rows 01 and 11 pair into one four-cell block reading $B$; the leftover cell $m_5$ then joins the already-covered $m_7$ — overlapping groups are legal on maps — as the column pair $Ax$. Hence $D_A = B + Ax$: three literals.',
    'Now the $D_B$ map: the ones are exactly the $A = 0$ half — rows 00 and 01, both columns, $\\Sigma m(0,1,2,3)$ — and a single four-cell group covers the whole lot: $D_B = A\'$, one literal. The code structure does the entire job.',
    'Check the output map: $z = \\Sigma m(4,7)$, the cells 100 and 111. The two cells differ in both $B$ and $x$, so they are not adjacent — no pair exists, and each 1 stands alone: $z = ABx + AB\'x\'$, six literals.',
    'Hence the ledger: $3 + 1 + 6 = 10$ literals, against 15 for assignment 1 and 13 for assignment 3 — the same behaviour, a third of the wiring, bought by trading two codes.',
  ], answer: 'Assignment 2 prices at $D_A = B + Ax$ (3 literals), $D_B = A\'$ (1 literal) and $z = ABx + AB\'x\'$ (6 literals): 10 in total — the pinned winner.' },
  { kind: 'figure', caption: 'Assignment 2\'s three maps over $(A, B, x)$, rows in Gray order 00, 01, 11, 10, tiny marks naming each cell\'s minterm. The blue block $B$ and the violet pair $Ax$ — overlapping at $m_7$, which is legal — cover $D_A$; the single green block $A\'$ covers $D_B$; the output $z$ fires only in the two isolated cells $m_4$ and $m_7$. Price: 3 + 1 + 6 = 10 literals.', svg: dld63AssignMapsSvg() },
  { kind: 'callout', tone: 'insight', title: 'The coding is logic', text: 'Under assignment 1 the same next-state function $D_B$ costs $B\' + Ax$ — three literals; under assignment 2 it costs $A\'$ — one. Nothing about the machine’s behaviour changed: both codings realize the same state table, the same external contract the 256-sequence census certifies. What changed is the NAME of each state — and the names are what the gates see. State assignment is not labelling. It is the last act of logic design.' },
  { kind: 'para', text: 'Now the honest part: no procedure is known that always finds the cheapest coding. For 4 states we exhausted the census — all 3 assignments priced, the 15/10/13 table on record. For 7 states on three flip-flops the census is 840 distinct assignments. Pricing them all is impractical, and for real controllers with dozens of states it is unimaginable. Practice falls back on guidelines — give states that share a next state adjacent codes; keep transition columns constant where you can — and then prices a shortlist on real maps. The guidelines carry good stories, not guarantees: the state-assignment problem has been studied since the early days of switching theory and remains heuristic in practice. What is guaranteed, and exam-grade, is the spread itself: same behaviour, wildly different bills.' },
  { kind: 'heading', text: 'The honest ledger' },
  { kind: 'para', text: 'State reduction makes exactly one promise and keeps it exactly: the reduced machine reproduces the original’s external input-output behaviour — every input stream, verified here by the 256-sequence brute force from $p_0$. From that promise the gains follow honestly: a smaller state table, fewer states to assign, and — when the class count crosses a power of two, as our 6 → 4 did — one flip-flop genuinely removed. It makes no other promises. It cannot remove a flip-flop when the count stays inside the same power of two: the classic 7 → 5 reduction still needs three flip-flops, before and after. And it cannot apply at all when the outputs are read straight off the register. A counter’s binary sequence is its output, so merging its states would merge away the very thing it sells. That is the scope law of the opening, now earned.' },
  { kind: 'para', text: 'State assignment promises nothing so clean. It changes no behaviour — every coding realizes one and the same state table — and it guarantees no price. No efficient algorithm is known that always finds the minimal coding, and the census grows brutally: 3 assignments at 4 states, 140 at 5, 420 at 6, 840 at 7. What assignment offers is opportunity: the 15 → 10 collapse of this lesson, bought by trading two codes. A literal saved is a gate input saved — the census currency of chapter 2.4 and the crosspoint bill of the PLA fabric in 5.4 — and opportunity is not a promise. The engineer’s posture is neither despair nor faith: generate a shortlist, price it honestly, and ship the winner with eyes open.' },
  { kind: 'para', text: 'The whole lesson compresses into one working ritual, which lesson 6.4 will run end to end on counters:' },
  { kind: 'list', marker: 'decimal', items: [
    'Find the equivalent states — identical rows first, then partition refinement until a round repeats; merge each class to a single state.',
    'Recount the register: the smallest $m$ with $2^m \\ge S$ — our 4 states fit 2 flip-flops.',
    'Choose codes: guidelines for the shortlist, then price the candidates on real maps — all 3 of them, when the census allows.',
    'Read the covers off the maps with the excitation family — and cash the don\'t-cares the spare codes offer.',
    'Audit the unused codes: extend the analysis to every row the register can spell and chase each spare code home — self-correcting, or not shipped.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: quick marks in this lesson', text: 'State reduction and state assignment are repeat visitors in the exam’s Digital Logic section. The fastest marks: (1) the assignment-count formula $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$ — memorize the census: 4 states on 2 flip-flops → 3, 5 states on 3 flip-flops → 140; (2) spotting equivalent states — scan for identical rows (our $p_1, p_2$) or rows equivalent given an earlier merge ($p_3, p_4$); (3) the fact that reduction preserves only input-output behaviour — the favourite trap is a machine whose outputs ARE the flip-flop contents, where the answer is "reduction does not apply". And know the excitation tables cold, X-cells included — flip-flop conversion and excitation questions are one-mark material.' },
  { kind: 'para', text: 'The chapter’s loop closes next. Lesson 6.1 built the flip-flop and its direct inputs. 6.2 taught analysis, including the audit we just formalized. This lesson taught the two cost levers. Lesson 6.4 assembles everything into the full design procedure and runs it on counters — from state diagram to excitation maps to a shipped, self-correcting circuit — and the unit review collects the census. Beyond the chapter the levers scale unchanged: the registers and the memory unit of chapter 7, the register-transfer machines of Computer Organization, and every controller ever synthesized has had its states reduced and its codes fought over. Two levers, one order, and the discipline to audit what the don’t-cares did — that is the whole cost craft of sequential design in one lesson.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The 6-state machine of this lesson reduces to 4 states. What happens to the flip-flop count?',
      options: [
        'Unchanged at 3 — removing states never removes hardware',
        'It falls to 1 — halving the states halves the flip-flops',
        'It stays at 3 — exactly as the classic 7 → 5 textbook reduction saves none',
        'It falls from 3 to 2 — six states needed $2^3 = 8$ codes, and four states fit in $2^2 = 4$',
        'It rises to 4 — each surviving state needs its own flip-flop',
      ],
      answer: 3,
      explain: 'Correct: 6 states need 3 flip-flops ($2^3 = 8 \\ge 6$) but 4 states fit on 2 ($2^2 = 4$). The reduction crosses a power of two, so a flip-flop is genuinely removed (the engine census: 3 → 2). Option 0 is wrong because flip-flops code states in powers of two — cross a boundary and hardware goes with it. Option 1 confuses states with codes: one flip-flop holds only 2 states, so 4 states cannot live on 1. Option 2 misapplies a true fact — the 7 → 5 classic does save none, because five states still need three flip-flops ($2^2 = 4 < 5$) — but our 6 → 4 crosses exactly the boundary $4 = 2^2$, so it saves one. Option 4 invents a one-flip-flop-per-state rule: binary coding shares flip-flops — 2 flip-flops name all 4 states.',
    },
    {
      q: 'How many essentially different state assignments exist for a 5-state machine on 3 flip-flops (codings that differ only by flip-flop relabelling or complementation counted once)?',
      options: [
        '$5 \\times 4 \\times 3 = 60$ — the states handed out in any order',
        '$8 \\times 7 \\times 6 \\times 5 \\times 4 = 6720$ — every injective placement of states on codes',
        '$140$ — the 6720 placements divided by the $2^3 \\cdot 3! = 48$ symmetries of complementing and relabelling',
        '$3$ — the same census as this lesson\'s 4-state machine',
        '$1$ — once the flip-flop count is fixed, the coding is forced',
      ],
      answer: 2,
      explain: 'Correct: $8!/(8-5)! = 6720$ ordered placements of 5 states on 8 codes. Each equivalence class holds $2^m \\cdot m! = 8 \\cdot 6 = 48$ members (complement any flip-flop’s output, or permute the flip-flops, and the machine realizes the same behaviour at the same cost), and $6720/48 = 140$ — the classic census, engine-pinned. Option 0 counts permutations of the states, not placements on the 8 codes, and forgets the symmetry division. Option 1 is the raw placement count — every member of every class counted separately, which is exactly what "essentially different" forbids. Option 3 borrows the 4-state/2-flip-flop answer (exactly 3); the census depends on both $S$ and $m$. Option 4 denies the very freedom that made this lesson’s pricing table possible — codings are choices, and their prices differ (15/10/13).',
    },
    {
      q: 'Under the winning assignment 2, the next-state function $D_B$ costs a single literal, $A\'$. What does that demonstrate?',
      options: [
        'Flip-flop B is barely used and could be deleted',
        'The D-flip-flop law $Q(t+1) = D$ must be wrong for this circuit',
        'Boolean algebra can always crush a next-state function to one literal',
        'Assignment 1\'s count of three literals for the same job was a miscount',
        'The coding itself is logic — trading the codes of $p_3$ and $p_5$ rewrote $D_B$ from $B\' + Ax$ to $A\'$ with the behaviour untouched',
      ],
      answer: 4,
      explain: 'Correct: assignment 1 prices the same next-state function at $D_B = B\' + Ax$ (three literals); swapping the codes 10 and 11 between $p_3$ and $p_5$ moves the ones into one four-cell half-map that covers as the single literal $A\'$. Same state table, same 256-sequence behaviour, and the total wiring drops from 15 literals to 10. The coding is a design act, not labelling. Option 0: flip-flop B is fully employed — its next-state map is simply structured, not redundant. Option 1: the D law is precisely why $D_B$ can be read straight off the next-state column — it is the pricing’s licence, not its victim. Option 2: no — the output $z$ still costs 6 literals and assignment 1’s $D_A$ costs 6; the one-literal gift is structure the right coding exposes, not a general law of algebra. Option 3: the 3-literal count is engine-pinned; nothing was miscounted — the same behaviour prices differently under different names.',
    },
    {
      q: 'A state bit must change from 1 to 0 at the next clock pulse. What does the T excitation table demand for that bit?',
      options: [
        '$T = 1$ — the bit must toggle',
        '$T = 0$ — hold, and let the clock do the clearing',
        '$T = X$ — the transition is forced, so any excitation works',
        '$T = 1$, but only if the other flip-flop toggles too',
        '$T = 0$ — a low excitation clears a T flip-flop',
      ],
      answer: 0,
      explain: 'Correct: the T law is $Q(t+1) = T \\oplus Q$, so a 1 becomes 0 only when $T = 1$ ($1 \\oplus 1 = 0$) — the excitation row for $1 \\to 0$ reads T = 1. Option 1: $T = 0$ holds — $1 \\oplus 0 = 1$, the bit stays set; the clock alone clears nothing. Option 2 confuses T with RS and JK, the families whose tables carry X-cells (RS X/0 on $1 \\to 1$, JK X/1 on $1 \\to 0$). The T table has no X anywhere — every transition demands a definite excitation, which is exactly why the JK’s don’t-cares are called the designer’s friend. Option 3 invents a coupling rule: excitations are decided bit by bit, independently — no flip-flop consults another. Option 4 misstates the element: a T flip-flop has no clearing excitation; T = 1 toggles in whichever direction the present bit points.',
    },
    {
      q: 'A machine has $S$ states assigned among $2^m$ codes with $S < 2^m$. What is the honest status of the spare codes?',
      options: [
        'Impossible — every code of the register must be a designed state',
        'Don\'t-cares for the synthesis, but the shipped circuit must still be audited for what the spare codes actually do',
        'Don\'t-cares, and the hardware guarantees they can never occur',
        'Wired to reset automatically by standard packages, so no audit is needed',
        'Illegal — the state table must be padded with duplicate states first',
      ],
      answer: 1,
      explain: 'Correct: rows the table never reaches are X for cover-finding — the ch. 3.4 craft, the same status 6.2 gave the unreachable state 10. But the register physically owns all $2^m$ states, and power-on or a glitch can land it in a spare. The covers we chose silently decide self-correction versus lockout, which is why 6.4 makes the audit a formal step (its counter: both unused codes re-enter the main cycle in one pulse; a careless cover closes them into each other forever). Option 0: spares are the norm, not an anomaly — 6 states on 3 flip-flops leave exactly 2. Option 2: hardware guarantees nothing of the sort — that certainty is precisely what the audit exists to earn. Option 3: no package wires don’t-cares for you — their resolution is your cover choice, unchecked until you analyse it. Option 4: padding is legal but spends real logic to forbid what don’t-cares give free; the audit, not duplication, is the honest fix.',
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'The reduced machine under assignment 2 sits in $p_1 = 01$; on BOTH input values its next state is $p_3 = 11$. Write the excitation each family demands for the state bit $A$ (present 0, next 1) and the state bit $B$ (present 1, next 1), and name the friendliest family.',
        figures: [{ caption: 'The excitation family strip: RS, JK, D and T over the four transitions, X-cells tinted — the JK is the X-richest at 4 of 8 cells; D and T have none.', svg: dld63ExcitationFamilySvg() }],
        solution: [
          'Take the bit $A$ transition $0 \\to 1$: the family strip reads RS $1/0$, JK $1/X$, D $1$, T $1$ — set it, load it, or toggle it, but do not leave it alone.',
          'So, for the bit $B$ transition $1 \\to 1$: RS $X/0$, JK $X/0$, D $1$, T $0$ — hold.',
          'Now count the freedom: the JK carries an X in each case ($K$ free for $0 \\to 1$, $J$ free for $1 \\to 1$); RS has one X only in the hold row; D and T have none.',
          'Check the strip\'s census: JK is the X-richest family at 4 of 8 cells, RS holds 2 of 8, D and T none at all.',
          'Hence the JK is the friendliest here — one free input per row — while D demands both bits\' full next values and T demands a toggle exactly where a change occurs.',
        ],
        answer: 'Bit A (0→1): RS 1/0, JK 1/X, D 1, T 1. Bit B (1→1): RS X/0, JK X/0, D 1, T 0. Friendliest family: JK.',
      },
      {
        q: 'A colleague sees our reduction remove two states (6 → 4) and concludes two flip-flops were saved. Give the flip-flop census for 16, 9, 6, 5 and 4 states, and state exactly when a reduction removes a flip-flop.',
        solution: [
          'Take the law: $m$ flip-flops code $2^m$ states, so the register needs the smallest $m$ with $2^m \\ge S$.',
          'So, the census: 16 states → 4 ($2^4 = 16$); 9 → 4 ($2^3 = 8 < 9$); 6 → 3; 5 → 3 ($4 < 5$); 4 → 2.',
          'Now the removal law: a flip-flop disappears exactly when the state count crosses a power of two downward — the reduced count must reach $2^{m-1}$ or below.',
          'Check the honest contrast: our 6 → 4 crosses the boundary $4 = 2^2$ and saves one flip-flop (3 → 2); the classic 7 → 5 does not (both counts sit between 4 and 8), so it saves none — three flip-flops before and after.',
          'Hence the colleague\'s arithmetic is a category error: states map to codes, not to flip-flops, and codes come only in powers of two.',
        ],
        answer: '16→4, 9→4, 6→3, 5→3, 4→2 flip-flops; a flip-flop is saved exactly when the reduced count crosses a power of two downward.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Run partition refinement on the six-state table and show the stable partition has 4 classes — hence exactly two merges and one flip-flop saved.',
        figures: [{ caption: 'The refinement rounds: round 1 splits by output signature into 3 blocks; round 2 splits by next-state classes into 4; round 3 repeats round 2 — stable, and the two non-singleton blocks are the two merges.', svg: dld63RefinementSvg() }],
        solution: [
          'Take the start — one block of all six states — and split by output signature: $\\{p_0,p_1,p_2\\}$ (outputs 0,0), $\\{p_3,p_4\\}$ (outputs 0,1) and $\\{p_5\\}$ (outputs 1,0): three blocks after round 1.',
          'So, round 2 splits by next-state classes: $p_0$ targets $p_1$ and $p_2$ (first block) while $p_1$ and $p_2$ both target $p_3$ and $p_4$ (second block), so the first block splits into $\\{p_0\\}$ and $\\{p_1,p_2\\}$; $p_3$ and $p_4$ both target $p_5$ twice, so their block holds; $p_5$ stays alone. Four classes: $\\{p_0\\}$, $\\{p_1,p_2\\}$, $\\{p_3,p_4\\}$, $\\{p_5\\}$.',
          'Now round 3: $p_1$ and $p_2$ agree on their class targets, and so do $p_3$ and $p_4$ — no block can split, so round 3 repeats round 2 and the partition is stable at 4 classes.',
          'Check the merges: each non-singleton block is one equivalence class — $p_2$ folds into $p_1$, $p_4$ into $p_3$ — leaving the survivors $\\{p_0, p_1, p_3, p_5\\}$.',
          'Hence 6 states become 4, and because $4 = 2^2$, the register shrinks from 3 flip-flops to 2 — the flip-flop actually saved.',
        ],
        answer: 'Stable at 4 classes {p0}, {p1,p2}, {p3,p4}, {p5}; two merges (p2→p1, p4→p3); 3 flip-flops → 2.',
      },
      {
        q: 'Verify the equivalence witness by hand: drive both the original six-state machine and the reduced four-state machine from $p_0$ with the input stream $0,1,0,0,1,1,0,1$ and confirm the two output streams.',
        figures: [{ caption: 'The witness trace aligned: over the input 0,1,0,0,1,1,0,1 both machines output 0,0,0,1,0,0,0,0; the state names differ only where the merged pairs walk (p2 → p1, p4 → p3).', svg: dld63WitnessTraceSvg() }],
        solution: [
          'Take the original machine row by row: the stream walks $p_0 \\to p_1 \\to p_4 \\to p_5 \\to p_0 \\to p_2 \\to p_4 \\to p_5 \\to p_5$, emitting $0,0,0,1,0,0,0,0$ — the lone 1 fires at pulse 4, leaving $p_5$ on $x = 0$.',
          'So, write the original’s entering-state row: $p_0, p_1, p_4, p_5, p_0, p_2, p_4, p_5$ — one state per pulse column.',
          'Now the reduced machine, with $p_2$ folded into $p_1$ and $p_4$ into $p_3$: the same inputs walk $p_0 \\to p_1 \\to p_3 \\to p_5 \\to p_0 \\to p_1 \\to p_3 \\to p_5 \\to p_5$, entering states $p_0, p_1, p_3, p_5, p_0, p_1, p_3, p_5$.',
          'Check the names against the behaviour: the state rows differ at pulses 3, 6 and 7 — $p_4$ versus $p_3$, $p_2$ versus $p_1$, $p_4$ versus $p_3$, exactly where the merged pairs walk — yet the output row reads $0,0,0,1,0,0,0,0$ again, pulse for pulse.',
          'Hence the terminals cannot tell the machines apart on this witness; the engine\'s brute force extends the agreement to all 256 length-8 input sequences from $p_0$ — the equivalence law\'s promise, delivered.',
        ],
        answer: 'Original outputs 0,0,0,1,0,0,0,0; reduced outputs 0,0,0,1,0,0,0,0 — identical (state names differ at pulses 3, 6, 7 only).',
      },
      {
        q: 'Assignment 2 codes $p_0 = 00$, $p_1 = 01$, $p_3 = 11$, $p_5 = 10$. Re-derive the three covers from the coded state table and confirm the 10-literal price.',
        solution: [
          'Take the coded table: row 00 carries next states (01, 01); row 01 carries (11, 11); row 11 carries (10, 10); row 10 carries (00, 10) for $x = 0, 1$; and $z = 1$ only from row 11 with $x = 1$ and row 10 with $x = 0$.',
          'So, $D_A$ collects ones at $\\Sigma m(2,3,5,6,7)$: rows 01 and 11 pair into the four-cell group $B$, and the leftover cell $m_5$ pairs with $m_7$ into $Ax$ — $D_A = B + Ax$, three literals.',
          'Now $D_B$: the ones are exactly the $A = 0$ half — $\\Sigma m(0,1,2,3)$ — one four-cell group, $D_B = A\'$, a single literal.',
          'Check $z$: $\\Sigma m(4,7)$; the cells 100 and 111 differ in both $B$ and $x$, so neither is adjacent to the other — two isolated terms, $z = ABx + AB\'x\'$, six literals.',
          'Hence $3 + 1 + 6 = 10$ literals — the engine-pinned verdict, against 15 for assignment 1 and 13 for assignment 3 on the same behaviour.',
        ],
        answer: 'D_A = B + Ax (3), D_B = A′ (1), z = ABx + AB′x′ (6) — total 10 literals, the pinned winner.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Suppose the ORIGINAL six-state machine were built on 3 flip-flops with the natural coding $p_0..p_5 = 000..101$. Which codes are unused, what is their status during synthesis, and what are the two possible fates the shipped covers can give them? Illustrate each fate with lesson 6.4\'s pinned counter witnesses.',
        solution: [
          'Take the census: 3 flip-flops spell $2^3 = 8$ codes; six are spent on $p_0..p_5$, leaving exactly 2 unused — the codes 110 and 111.',
          'So, during synthesis those two rows never occur as present states: their map cells are don\'t-cares, free for the covers to absorb — the ch. 3.4 craft, the same licence 6.2 gave the unreachable state 10.',
          'Now fate 1, self-correction: if the chosen covers point the spare codes back into the designed set, a stray landing recovers on its own. Lesson 6.4’s shipped counter does exactly this, its unused codes 010 and 101 re-entering the main cycle in one pulse each (010 → 001, 101 → 111).',
          'Check fate 2, lockout: a cover that resolves the two don’t-cares into each other closes an invalid cycle. 6.4’s census pins the trap 010 → 101 → 010 — a closed invalid 2-cycle no input sequence can leave; only the direct clear rescues it.',
          'Hence the audit rule: after pricing the covers, extend the analysis to all 8 codes and chase every spare code home — and note that our REDUCED machine (4 states on $2^2 = 4$ codes) owes no such audit: the reduction removed the flip-flop together with its spare codes.',
        ],
        answer: 'Unused: 110 and 111 — don\'t-cares for synthesis; shipped fate: self-correction (spares walk home, as 010 → 001 in 6.4) or lockout (spares close on each other, as the 010 → 101 → 010 trap) — audit before shipping.',
      },
      {
        q: 'A designer plans to code the original six-state machine FIRST (three flip-flops), then reduce. Argue the pipeline should run the other way round, using this lesson\'s pinned numbers.',
        solution: [
          'Take the register census: 6 states need 3 flip-flops, but the reduction to 4 states needs only 2 — coding first means pricing maps in a variable set the merge is about to shrink, and every literal written on the third state variable dies with the saved flip-flop.',
          'So, count the search: 6 states on 3 flip-flops offer 420 distinct assignments; the reduced machine offers exactly 3 — reducing first collapses the race 140-fold, small enough to price exhaustively (the 15/10/13 table).',
          'Now the pricing anatomy: the winner\'s one-literal $D_B = A\'$ is a statement about a two-variable map — before the merge there is no two-variable map, so the best coding of the unreduced machine cannot even express the structure that wins.',
          'Check the scope caveat: reduction preserves only the terminal contract — the 256-sequence census — so it applies here because the outputs are judged at $z$; were the outputs read straight off the register (a counter), reduction would not apply at all, and coding first would be the only lever.',
          'Hence the order law: find the equivalent states, merge, recount the flip-flops, then code and price — exactly the procedure lesson 6.4 formalizes on counters.',
        ],
        answer: 'Reduce first: it deletes a map variable (3 FFs → 2), shrinks the assignment race 420 → 3, and lets the winning two-variable structure exist; code only after the merge.',
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 6.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson63: Lesson = {
  id: 'dld-state-reduction-assignment',
  number: '6.3',
  title: 'State Reduction and Assignment',
  concepts: ['the two independent cost levers: fewer states and smarter codes', 'the equivalence law and the partition-refinement procedure', 'the 6-to-4 reduction flagship that actually removes a flip-flop', 'the excitation tables of the RS, JK, D and T families (the designer’s reverse gear)', 'the assignment-orbit census: 3, 140, 420, 840 distinct assignments', 'the 15/10/13 pricing table: the coding IS logic', 'unused codes after assignment as don’t-cares with an audit duty'],
  objectives: ['state the equivalence law and refine a partition until it is stable', 'merge equivalent states and verify the reduction on a witness input sequence', 'count the distinct assignments with N!/((N-S)!*2^m*m!)', 'price a reduced machine under D flip-flops for all canonical assignments and pick the winner', 'derive all four excitation tables from the characteristic tables', 'explain when unused codes are don’t-cares and what the audit must check'],
  prerequisites: ['dld-analysis-sequential-circuits', 'dld-map-method-two-three-vars', 'dld-dont-cares-tabulation-method'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-nptel-seq'],
  blocks: [...blocks63a, ...blocks63b, ...blocks63c],
}
