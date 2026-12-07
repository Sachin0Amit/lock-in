// ---------------------------------------------------------------------------
// Seat 6.3 — part A (sections 1-4): the two cost levers; the equivalence law;
// the 6-to-4 reduction flagship; the equivalence witness. CS RUN 29 swarm.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'Every sequential circuit leaves the drawing board in stages, and the cheapest repairs happen in the earliest one. A verbal specification becomes a state diagram; the diagram becomes a state table whose rows are lettered states — $p_0$, $p_1$, $p_2$, … — long before any flip-flop is bought. At that lettered stage the designer holds two independent levers, and this lesson pulls both. **State reduction** asks whether the table carries more states than the behaviour needs: if nothing the machine outputs can ever tell two states apart, one of them is dead weight, and deleting it can — can, not must — remove a flip-flop from the circuit. **State assignment** asks a different question entirely: once the state count is settled, which binary code should each letter receive? The flip-flops stay put, but the codes decide how tangled the combinational logic between them grows — the difference between a next-state function of one literal and one of six.' },
  { kind: 'para', text: 'Keep the levers apart, because they pull on different hardware. Reduction pulls on the **flip-flops themselves**: a machine with $S$ states needs $m = \\lceil \\log_2 S \\rceil$ of them, so a shrink that crosses a power of two removes a flip-flop outright — by the package census of section 5.5 the most expensive component on the board, and the very device section 1.6 first met as the storage register. Assignment pulls only on the **combinational logic**: the flip-flop count is fixed, but every code choice rewrites the truth tables feeding the flip-flop inputs, and the gate census of section 2.4 prices those tables literal by literal. Confuse the levers and you optimize the wrong thing: later in this lesson a pure change of codes — not one flip-flop touched — will cut a machine’s logic by a third.' },
  { kind: 'callout', tone: 'warn', title: 'The honest scope law: reduction preserves only the external contract', text: 'Reduction sacrifices everything internal — the states visited, their names, their number — to preserve exactly one thing: the input-output behaviour observed at the terminals, from the designated start state. So ask before merging: is this machine judged by its output wire, or by its state sequence? A sequence detector is judged at the wire: reducible. A binary counter’s whole product IS its state sequence — the codes 000, 001, 010, … it walks are the outputs — so merging two counter states to save a row destroys the count the machine exists to perform. The GATE exam’s Digital Logic section probes exactly this boundary: reduction applies when behaviour is read at the terminals, never when the flip-flop contents are the deliverable.' },
  { kind: 'terms', items: [
    { term: 'State reduction', def: 'deleting states that are equivalent to other states, without altering the machine’s external input-output behaviour; the first cost lever of sequential synthesis.' },
    { term: 'State assignment', def: 'choosing which binary code each lettered state receives in the flip-flops (also called state encoding); the second cost lever — it changes the combinational logic, never the flip-flop count.' },
    { term: 'Equivalent states', def: 'two states that produce the same output and equivalent successors for every input; formalized in the law below and decided in practice by partition refinement.' },
    { term: 'External behaviour', def: 'the mapping from input sequences to output sequences seen at the terminals from the designated start state — the only thing reduction promises to preserve.' },
  ] },
  { kind: 'heading', text: 'The equivalence law' },
  { kind: 'para', text: 'The merging lever runs on a single law. Call two states $p$ and $q$ **equivalent**, written $p \\equiv q$, exactly when: for every input, both states produce the same output, and both states move to the same state or to equivalent states. When two states are equivalent, one may be removed without altering the input-output relationship — every experiment the terminals can run is answered identically from either. Write $\\delta(s, x)$ for the next state from $s$ on input $x$, and $z(s, x)$ for the output emitted; the law then reads:' },
  { kind: 'equation', latex: 'p \\equiv q \\iff \\big(\\, z(p, x) = z(q, x) \\;\\text{ and }\\; \\delta(p, x) \\equiv \\delta(q, x) \\;\\text{ for every input } x \\,\\big)', note: 'The equivalence law: same outputs now, and successors equivalent under this very same law. The self-reference is what forces a procedure instead of a one-shot test.' },
  { kind: 'para', text: 'Notice what the law demands: to certify $p \\equiv q$ you must already know whether their successors are equivalent — the definition swallows its own tail. A direct test is therefore impossible; a process is not. Run the definition as a refinement instead: begin by guessing optimistically that all states are equivalent — a single block — and destroy the guess wherever it fails. A block whose states disagree on outputs can never be merged, so split it. A block whose states agree on outputs may still hide a failure one step ahead: if two of its states send some input into different blocks, the law’s second clause fails, so split again. Each round consults the previous round’s blocks, so a split anywhere can force splits somewhere else on the next pass — the cascade — which is why the loop must run until a full round changes nothing.' },
  { kind: 'algorithm', title: 'Partition refinement — the state-minimization procedure', lines: [
    { code: 'P ← one block holding every state', note: 'round 0: the maximally optimistic guess — all states equivalent' },
    { code: 'split every block by output signature', note: 'states stay together only if their outputs agree for every input' },
    { code: 'split every block by successor blocks', note: 'using the previous round’s blocks: for every input, the next states must land in the same block' },
    { code: 'repeat until a round changes nothing', note: 'the partition is stable' },
    { code: 'keep one state per block; redirect every arrow', note: 'each block becomes one state of the reduced machine' },
  ], note: 'Each round either splits at least one block or stops; a partition of $n$ states can grow to at most $n$ blocks, so the procedure always terminates.' },
  { kind: 'para', text: 'Two honest questions about the procedure. Does it stop? Every round either splits at least one block or changes nothing, and a partition of $n$ states can grow to at most $n$ blocks, so the splitting cannot continue forever — the loop terminates. Is its answer right? If the law holds between two states, no round ever separates them: their output signatures agree, and their successors land in the same block inductively, round after round. If the law fails, some round catches it — an output disagreement immediately, a successor disagreement one round after the blocks holding those successors part company. Stability, in other words, is exactly the equivalence law holding everywhere at once: the classes of the stable partition are the equivalence classes of the machine, and the reduced machine keeps one state per class.' },
  { kind: 'callout', tone: 'theorem', title: 'Equivalence is an equivalence relation', text: 'The relation $\\equiv$ on states is reflexive ($p \\equiv p$), symmetric (from $p \\equiv q$ follows $q \\equiv p$) and transitive (from $p \\equiv q$ and $q \\equiv r$ follows $p \\equiv r$). Transitivity is the workhorse: it guarantees the states fall into complete classes rather than a pairwise tangle of merges, so the reduced machine needs exactly one state per class. The stable partition of the refinement procedure IS that class list.' },
  { kind: 'heading', text: 'The reduction flagship: six states to four' },
  { kind: 'para', text: 'Here is the machine this lesson was built around — ours, not the classic textbook specimen — engineered so that the reduction pays in real hardware. It has one input $x$, one output $z$ and six states $p_0$ through $p_5$, with the output listed per input in the Mealy style of section 6.2. Its full state table is pinned below; every later claim — the merges, the census, the witness — is checked against exactly these entries.' },
  { kind: 'table', caption: 'The pinned six-state machine: one input $x$, one output $z$. Read row $p_0$ as: on $x=0$ go to $p_1$ and emit $z=0$; on $x=1$ go to $p_2$ and emit $z=0$. Two pairs of rows are identical — the redundancy that reduction removes.', head: ['Present state', 'Next state, $x=0$', 'Next state, $x=1$', '$z$ at $x=0$', '$z$ at $x=1$'], rows: [
    ['$p_0$', '$p_1$', '$p_2$', '0', '0'],
    ['$p_1$', '$p_3$', '$p_4$', '0', '0'],
    ['$p_2$', '$p_3$', '$p_4$', '0', '0'],
    ['$p_3$', '$p_5$', '$p_5$', '0', '1'],
    ['$p_4$', '$p_5$', '$p_5$', '0', '1'],
    ['$p_5$', '$p_0$', '$p_5$', '1', '0'],
  ] },
  { kind: 'para', text: 'Read the table as a journey with two lanes. From $p_0$ the input picks a lane: $x = 0$ walks to $p_1$, $x = 1$ walks to $p_2$. One step on, the lanes behave identically: $p_1$ and $p_2$ both send $x = 0$ to $p_3$ and $x = 1$ to $p_4$, both emitting $z = 0$ as they go. A step later the lanes reconverge: $p_3$ and $p_4$ both drop into $p_5$ on either input, emitting $z = 1$ only when the input is 1. And $p_5$ is the exit door: on $x = 0$ it shouts $z = 1$ and returns to $p_0$; on $x = 1$ it sits quiet, $z = 0$, and stays put. The output signatures group the states at a glance: $p_0$, $p_1$, $p_2$ all read $(0, 0)$; $p_3$, $p_4$ read $(0, 1)$; $p_5$ alone reads $(1, 0)$.' },
  { kind: 'example', title: 'Illustration 1. Walk both merges on the state table', steps: [
    'Take the table and scan row pairs for identical rows — the easy case of the equivalence law, where the successors are not merely equivalent but literally equal. Rows $p_1$ and $p_2$ both read: on $x = 0$ go to $p_3$ emitting $z = 0$; on $x = 1$ go to $p_4$ emitting $z = 0$. Same outputs, same successors — the law certifies $p_1 \\equiv p_2$: the direct merge.',
    'So, delete the $p_2$ row and rewrite every $p_2$ in the next-state columns as $p_1$. Exactly one entry changes: $p_0$’s $x = 1$ successor becomes $p_1$. Five rows remain.',
    'Now re-scan the rewritten table — the cascade: each merge rewrites other rows, so the scan must run again before the table settles. Rows $p_3$ and $p_4$ both read: on $x = 0$ go to $p_5$ emitting $z = 0$; on $x = 1$ go to $p_5$ emitting $z = 1$. Same outputs, and their common successor $p_5$ is a single state, so the law certifies $p_3 \\equiv p_4$ with no circularity at all.',
    'Delete the $p_4$ row and rewrite $p_4$ as $p_3$ wherever it appears: only $p_1$’s $x = 1$ successor changes, now landing on $p_3$. Four rows remain — the rewrite cascaded one lane over.',
    'Check the survivors: from $p_0$ both inputs now go to $p_1$ with $z = 0$; from $p_1$ both go to $p_3$ with $z = 0$; from $p_3$ both go to $p_5$, with $z = 0$ on $x = 0$ and $z = 1$ on $x = 1$; from $p_5$, $x = 0$ returns to $p_0$ with $z = 1$ while $x = 1$ self-loops with $z = 0$. No two rows are identical — and the refinement census below confirms that no two are equivalent in the deeper, recursive sense: the reduction is complete at four states.',
    'Hence the reduced machine keeps the states $\\{p_0, p_1, p_3, p_5\\}$ with the redirect map $p_2 \\to p_1$ and $p_4 \\to p_3$ — six states in, four states out, and a flip-flop saved, as the counting below shows.',
  ], answer: 'The reduced table keeps only $p_0$, $p_1$, $p_3$, $p_5$; the merges are $p_2 \\to p_1$ (direct — identical rows) and $p_4 \\to p_3$ (confirmed on the rewritten table — the cascade).' },
  { kind: 'figure', caption: 'The reduction panel: the six-state machine of the table. The dashed lanes are the doomed duplicates — $p_2$ folding into $p_1$ and $p_4$ into $p_3$, along the violet merge arrows — while the bold four-state cycle $p_0 \\to p_1 \\to p_3 \\to p_5 \\to p_0$ is the survivor that ships. Edge labels are input/output pairs; the bold 0/0 · 1/0 marks an edge both inputs now traverse with the same output.', svg: dld63ReductionSvg() },
  { kind: 'table', caption: 'The reduced machine: four states, one flip-flop fewer. Both lanes out of $p_0$ now land on $p_1$, and both lanes out of $p_1$ land on $p_3$ — the duplicate lanes have fused.', head: ['Present state', 'Next state, $x=0$', 'Next state, $x=1$', '$z$ at $x=0$', '$z$ at $x=1$'], rows: [
    ['$p_0$', '$p_1$', '$p_1$', '0', '0'],
    ['$p_1$', '$p_3$', '$p_3$', '0', '0'],
    ['$p_3$', '$p_5$', '$p_5$', '0', '1'],
    ['$p_5$', '$p_0$', '$p_5$', '1', '0'],
  ] },
  { kind: 'para', text: 'The row-scan worked because both merges happened to be identical-row pairs; the refinement procedure is the general instrument, and running it on the same machine both reproduces the merges and proves that no third one hides. Round 0 is the optimistic guess: one block holding all six states. Round 1 splits by output signature: the $(0, 0)$ states $p_0$, $p_1$, $p_2$ hold together, the $(0, 1)$ states $p_3$, $p_4$ hold together, and $p_5$’s $(1, 0)$ stands alone — three blocks. Round 2 splits by successor blocks, consulting round 1’s partition: $p_0$ sends both inputs into the first block, while $p_1$ and $p_2$ send both inputs into the second — so $\\{p_0, p_1, p_2\\}$ tears into $\\{p_0\\}$ and $\\{p_1, p_2\\}$. The block $\\{p_3, p_4\\}$ holds — both of its states send every input to $p_5$’s block — and $\\{p_5\\}$ has nothing to split. Four blocks. Round 3 applies the same test and finds no block whose states disagree: the partition is stable at four classes, and the classes are exactly the reduced machine’s states.' },
  { kind: 'table', caption: 'The refinement census: each round either splits a block or confirms stability. Round 3 equals round 2, so the partition is stable at four classes — the equivalence classes of the machine.', head: ['Round', 'Partition', 'Classes'], rows: [
    ['0 — start', '$\\{p_0, p_1, p_2, p_3, p_4, p_5\\}$', '1'],
    ['1 — by output signature', '$\\{p_0, p_1, p_2\\}$  $\\{p_3, p_4\\}$  $\\{p_5\\}$', '3'],
    ['2 — by successor blocks', '$\\{p_0\\}$  $\\{p_1, p_2\\}$  $\\{p_3, p_4\\}$  $\\{p_5\\}$', '4'],
    ['3 — unchanged', '$\\{p_0\\}$  $\\{p_1, p_2\\}$  $\\{p_3, p_4\\}$  $\\{p_5\\}$', '4 (stable)'],
  ] },
  { kind: 'figure', caption: 'The partition-refinement census: round 0’s single block splits by output signature in round 1, by successor blocks in round 2 ($p_0$ leaves $\\{p_1, p_2\\}$), and round 3 finds nothing left to split — stable at four classes, hence four states, hence two flip-flops.', svg: dld63RefinementSvg() },
  { kind: 'para', text: 'Now price the saving in hardware. Six states need $\\lceil \\log_2 6 \\rceil = 3$ flip-flops — $2^3 = 8$ codes with two spare. Four states need $\\lceil \\log_2 4 \\rceil = 2$ — $2^2 = 4$ codes with none to spare. The reduction did not merely tidy the state list: it removed a flip-flop from the circuit. Here is the honest contrast the classics skate over. The famous textbook reduction takes a seven-state machine down to five states and saves no hardware at all, because seven states need three flip-flops ($2^2 = 4$ codes cannot hold seven) and five states still need three ($2^2 = 4$ cannot hold five either). States vanish; silicon stays. Our machine was engineered to sit astride the boundary: it enters with six states inside $2^3 = 8$ and leaves with four inside $2^2 = 4$ — and the excitation maps shrink from three state variables to two besides, so every function that had to span eight codes now spans four. That is the don’t-care room section 3.4 taught us to spend, arriving as a dividend.' },
  { kind: 'callout', tone: 'insight', title: 'Why crossing the boundary matters', text: 'A reduction removes a flip-flop only when the state count crosses a power of two. Ours crosses $8 \\to 4$: six states in (three flip-flops), four states out (two). The classic $7 \\to 5$ reduction crosses nothing — three flip-flops before and after. This is why the flagship was built at six states: the merges $p_2 \\to p_1$ and $p_4 \\to p_3$ delete real silicon — the flip-flop itself, its wiring, its clock load, and in the ROM and PLA implementations of section 5.4 a whole address bit of the logic-as-memory array.' },
  { kind: 'formula', name: 'Flip-flops needed for S states', latex: 'm = \\lceil \\log_2 S \\rceil', note: 'The census behind the saving: 6 states force 3 flip-flops ($2^3 = 8$), 4 states force 2 ($2^2 = 4$). A reduction removes hardware exactly when it crosses one of these power-of-two boundaries.' },
  { kind: 'heading', text: 'The equivalence witness' },
  { kind: 'para', text: 'A merge is a claim: that no input sequence, applied from the start state $p_0$, will ever let the terminals tell the six-state original from the four-state reduction. Claims about every sequence deserve a witness, so watch one sequence make the trip through both machines at once. The input is $0, 1, 0, 0, 1, 1, 0, 1$ — eight bits chosen to exercise every merge: the walk passes through $p_2$’s lane and $p_4$’s, exactly where the two machines must disagree internally.' },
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
  { kind: 'para', text: 'Follow the two state columns side by side. The machines run in lockstep through step 1 — both leave $p_0$ for $p_1$ — and then part ways internally: step 2 finds the original stepping $p_1 \\to p_4$ while the reduction steps $p_1 \\to p_3$ (the $p_3 \\equiv p_4$ merge), step 5 finds $p_0 \\to p_2$ against $p_0 \\to p_1$ (the $p_1 \\equiv p_2$ merge), and step 6 finds $p_2 \\to p_4$ against $p_1 \\to p_3$ — both merges at once. The original’s full state sequence is $p_0, p_1, p_4, p_5, p_0, p_2, p_4, p_5, p_5$; the reduction’s is $p_0, p_1, p_3, p_5, p_0, p_1, p_3, p_5, p_5$. They differ at three of the nine positions — wherever the original lingers in a doomed state — and the output columns never notice: both machines emit $0, 0, 0, 1, 0, 0, 0, 0$. The lone 1 is step 4, where both sit at $p_5$ reading $x = 0$ — the reset shout, identical in both machines because $p_5$ was never merged.' },
  { kind: 'para', text: 'One witness is a sanity check, not a proof, so the engine behind this chapter ran the brute-force census: every one of the $2^8 = 256$ input sequences of length eight, applied from $p_0$ to both machines, produces identical output strings — all 256 agree, no exceptions. Even that is evidence rather than guarantee, since it fixes the length at eight; the guarantee is the refinement argument, which covers sequences of every length at once, because stability of the partition means the equivalence law holds at every state, and the law composes step after step for as long as inputs keep arriving. Had any one of the 256 disagreed, the merge would have been falsified on the spot — a single disagreeing sequence is a complete refutation, which is what makes the census worth running. Together they close the case: the state sequences differ, the input-output contract does not.' },
  { kind: 'callout', tone: 'theorem', title: 'Equivalent, not identical', text: 'The reduction preserves the contract, not the circuit. On the witness walk the two machines are internally different at three of the nine positions of the state sequence, yet no terminal experiment can expose the difference — that is precisely what $p_1 \\equiv p_2$ and $p_3 \\equiv p_4$ mean. Keep the boundary in mind when a question asks whether two circuits are ‘the same’: same contract, yes; same machine, no.' },
  { kind: 'para', text: 'The first lever is now pulled as far as it goes for this machine: six states became four, and a flip-flop left the board with the contract intact. The second lever waits. Which two-bit codes should $p_0$, $p_1$, $p_3$ and $p_5$ receive? To answer we first need the designer’s reverse gear — the excitation tables that run from a desired transition back to the inputs that cause it — and then a counting argument for how many distinct codings exist, ending in a pricing contest among them where one assignment turns a six-literal function into a single literal and cuts the whole machine’s logic by a third.' },
]
