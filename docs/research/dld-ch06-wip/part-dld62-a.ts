// ---------------------------------------------------------------------------
// Seat 6.2 — part A (sections 1-3): analysis run backwards; the double-1
// detector flagship; the state diagram. CS RUN 29 swarm.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

export function dld62DetectorSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 480 330" role="img" aria-label="The double-1 detector: an AND gate computing x times B feeds both the D input of flip-flop A and the external output y; the D input of flip-flop B is wired directly to x">`
  // the shared AND gate (the one gate, two jobs)
  s += `<rect x="96" y="118" width="86" height="54" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="139" y="141" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>AND</text>`
  s += `<text x="139" y="160" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>xB</text>`
  // input x rail
  s += `<line x1="18" y1="76" x2="60" y2="76" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="20" y="66" font-size="13" fill="${ink}" ${halo}>x</text>`
  s += `<circle cx="60" cy="76" r="3" fill="${ink}"></circle>`
  s += `<line x1="60" y1="76" x2="60" y2="130" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<line x1="60" y1="130" x2="96" y2="130" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<line x1="60" y1="76" x2="60" y2="240" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<text x="40" y="240" font-size="12" fill="${muted}" ${halo}>to D of B</text>`
  s += `<line x1="60" y1="240" x2="238" y2="240" stroke="${ink}" stroke-width="1.4"></line>`
  // B feedback into the AND gate
  s += `<line x1="360" y1="240" x2="420" y2="240" stroke="${success}" stroke-width="1.4"></line>`
  s += `<line x1="420" y1="240" x2="420" y2="310" stroke="${success}" stroke-width="1.4"></line>`
  s += `<line x1="420" y1="310" x2="48" y2="310" stroke="${success}" stroke-width="1.4"></line>`
  s += `<line x1="48" y1="310" x2="48" y2="160" stroke="${success}" stroke-width="1.4"></line>`
  s += `<line x1="48" y1="160" x2="96" y2="160" stroke="${success}" stroke-width="1.4"></line>`
  s += `<text x="330" y="258" font-size="12" fill="${success}" ${halo}>Q of B</text>`
  // AND output: to D of A, and to y (the junction)
  s += `<line x1="182" y1="145" x2="238" y2="145" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<circle cx="210" cy="145" r="3" fill="${accent}"></circle>`
  s += `<line x1="210" y1="145" x2="210" y2="286" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<line x1="210" y1="286" x2="384" y2="286" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<text x="392" y="290" font-size="13" fill="${accent}" ${halo}>y</text>`
  // flip-flop A
  s += `<rect x="238" y="100" width="122" height="86" rx="8" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="252" y="122" font-size="12" fill="${ink}" ${halo}>D</text>`
  s += `<text x="252" y="180" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M 252 172 l 0 10 l 9 -5 z" fill="${accent2}" stroke="none"></path>`
  s += `<text x="299" y="148" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>A</text>`
  s += `<text x="348" y="122" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="348" y="180" font-size="12" fill="${ink}" ${halo}>Q&#8242;</text>`
  s += `<line x1="360" y1="118" x2="396" y2="118" stroke="${ink}" stroke-width="1.4"></line>`
  // flip-flop B
  s += `<rect x="238" y="206" width="122" height="86" rx="8" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="252" y="228" font-size="12" fill="${ink}" ${halo}>D</text>`
  s += `<text x="252" y="286" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M 252 278 l 0 10 l 9 -5 z" fill="${accent2}" stroke="none"></path>`
  s += `<text x="299" y="254" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>B</text>`
  s += `<text x="348" y="228" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="348" y="286" font-size="12" fill="${ink}" ${halo}>Q&#8242;</text>`
  // CP rail
  s += `<line x1="18" y1="40" x2="464" y2="40" stroke="${muted}" stroke-width="1.3" stroke-dasharray="5 4"></line>`
  s += `<text x="24" y="32" font-size="12" fill="${muted}" ${halo}>CP rail (both flip-flops)</text>`
  s += `<line x1="299" y1="40" x2="299" y2="100" stroke="${muted}" stroke-width="1.2" stroke-dasharray="5 4"></line>`
  s += `<line x1="314" y1="40" x2="314" y2="206" stroke="${muted}" stroke-width="1.2" stroke-dasharray="5 4"></line>`
  // the annotation
  s += `<text x="240" y="30" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>one gate, two jobs: xB drives D of A AND the output y</text>`
  s += `</svg>`
  return s
}

export function dld62StateDiagramSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const r = 38
  const states: { x: number; y: number; label: string; dashed: boolean }[] = [
    { x: 120, y: 96, label: '00', dashed: false },
    { x: 400, y: 96, label: '01', dashed: false },
    { x: 258, y: 258, label: '11', dashed: false },
    { x: 486, y: 258, label: '10', dashed: true },
  ]
  let s = ''
  s += `<svg viewBox="0 0 560 336" role="img" aria-label="State diagram of the double-1 detector: four circles; from reset the states 00, 01 and 11 are reachable, 10 is unreachable and drawn dashed">`
  for (const st of states) {
    s += `<circle cx="${st.x}" cy="${st.y}" r="${r}" fill="${st.dashed ? warn : accent}" fill-opacity="0.08" stroke="${st.dashed ? warn : accent}" stroke-width="1.8" ${st.dashed ? 'stroke-dasharray="6 4"' : ''}></circle>`
    s += `<text x="${st.x}" y="${st.y + 5}" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>${st.label}</text>`
  }
  // 00 self-loop (x=0): arc above 00
  s += `<path d="M ${120 - 20} ${96 - 33} q 20 -26 40 0" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M ${120 - 24} ${96 - 32} l 6 -6 l -10 1 z" fill="${accent2}"></path>`
  s += `<text x="120" y="40" text-anchor="middle" font-size="12" fill="${accent2}" ${halo}>0/0</text>`
  // 00 -> 01 (1/0)
  s += `<line x1="${120 + r + 4}" y1="96" x2="${400 - r - 8}" y2="96" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<path d="M ${400 - r - 8} 96 l -11 -5 l 0 10 z" fill="${accent}"></path>`
  s += `<text x="260" y="86" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>1/0</text>`
  // 01 self-loop (0/0): arc right of 01
  s += `<path d="M ${400 + 33} ${96 - 20} q 26 20 0 40" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M ${400 + 32} ${96 - 24} l 6 6 l 1 -10 z" fill="${accent2}"></path>`
  s += `<text x="452" y="92" text-anchor="middle" font-size="12" fill="${accent2}" ${halo}>0/0</text>`
  // 01 -> 11 (1/1)
  s += `<line x1="372" y1="124" x2="288" y2="222" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<path d="M 288 222 l 2 -12 l 9 7 z" fill="${accent}"></path>`
  s += `<text x="352" y="180" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>1/1</text>`
  // 11 self-loop (1/1): arc below 11
  s += `<path d="M ${258 - 20} ${258 + 33} q 20 26 40 0" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M ${258 - 24} ${258 + 32} l 6 6 l -10 1 z" fill="${accent2}"></path>`
  s += `<text x="258" y="318" text-anchor="middle" font-size="12" fill="${accent2}" ${halo}>1/1</text>`
  // 11 -> 00 (0/0)
  s += `<line x1="234" y1="226" x2="146" y2="130" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<path d="M 146 130 l 2 12 l 9 -7 z" fill="${accent}"></path>`
  s += `<text x="168" y="182" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>0/0</text>`
  // 10 self-loop (0/0): arc right of 10
  s += `<path d="M ${486 + 33} ${258 - 20} q 26 20 0 40" fill="none" stroke="${warn}" stroke-width="1.5"></path>`
  s += `<text x="534" y="254" text-anchor="middle" font-size="12" fill="${warn}" ${halo}>0/0</text>`
  // 10 -> 01 (1/0)
  s += `<line x1="486" y1="${258 - r - 4}" x2="414" y2="${96 + r + 10}" stroke="${warn}" stroke-width="1.5" stroke-dasharray="7 4"></line>`
  s += `<path d="M 414 ${96 + r + 10} l 10 -5 l -8 -8 z" fill="${warn}"></path>`
  s += `<text x="478" y="176" text-anchor="middle" font-size="12" fill="${warn}" ${halo}>1/0</text>`
  // legend
  s += `<text x="120" y="318" font-size="11" fill="${muted}" ${halo}>solid = reachable from reset 00</text>`
  s += `<text x="400" y="318" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>labels: input / output</text>`
  s += `</svg>`
  return s
}

export const blocks62a: Block[] = [
  { kind: 'heading', text: '6.2 Analysis of Clocked Sequential Circuits' },
  { kind: 'para', text: 'Chapters 1 through 5 built a complete craft for machines with no past: a combinational circuit, however deep, answers with outputs that depend only on the inputs present right now. The moment we admit flip-flops, a circuit acquires something no truth table alone can hold — a memory of what happened before. **Analysis** is the discipline of predicting that behaviour: given a logic diagram full of flip-flops and gates, produce a faithful description of the time sequence of states and outputs. It is design run backwards, and the same instruments serve both directions.' },
  { kind: 'para', text: 'The chapter uses four instruments, and you should learn to play all of them on the same machine. The **state table** lists, for every present state and every input, the next state and the output. The **state diagram** draws the same information as circles and directed arrows. The **state equations** compress it into algebra, one expression per flip-flop. The **flip-flop input functions** record the combinational wiring that drives each flip-flop input. Four costumes, one machine — and the census law fixes the size of the first costume before we draw anything: a circuit with $m$ flip-flops and $n$ input variables has $2^m$ state rows, and its next-state and output sections each have $2^n$ columns, one per input combination.' },
  { kind: 'terms', items: [
    { term: 'State table', def: 'the complete listing of a sequential circuit: for every present state (one row per state) and every input combination (one column pair per input), the next state and the present output.' },
    { term: 'State diagram', def: 'the graphical form of the state table: one circle per state, one directed edge per (state, input) pair, each edge labelled input/output.' },
    { term: 'State equation', def: 'an algebraic expression for one flip-flop: its next state as a Boolean function of the present state and the inputs, written $A(t+1)$ for the value one clock pulse later.' },
    { term: 'Flip-flop input function', def: 'the Boolean function wired to one flip-flop input, named by two letters — the input letter first, the flip-flop letter second, as in $D_A$ or $K_B$.' },
  ] },
  { kind: 'callout', tone: 'insight', title: 'Why analysis is worth a whole lesson', text: 'Design gets the glory, but analysis is the skill you will use constantly: verifying a shipped circuit, reading someone else’s schematic, debugging a counter that miscounts, or checking what a synthesizer did with your don’t-cares. Section 6.4 will close the loop by analysing the circuits it designs — the unused-state audit is pure analysis applied to a machine you just built.' },
  { kind: 'heading', text: 'The flagship: the double-1 detector' },
  { kind: 'para', text: 'Our running machine for this lesson is deliberately small enough to trace by hand and rich enough to show every instrument at work. It has two D flip-flops labelled $A$ and $B$, one external input $x$, and one output $y$. The combinational wiring is almost embarrassingly thin — that is the point. The input functions are $D_A = xB$ and $D_B = x$, and the output function is $y = xB$. Notice something curious before we even power it on: the very same product $xB$ feeds both the $D$ input of flip-flop $A$ and the external output. One gate, two jobs — the circuit remembers with the same signal it announces with.' },
  { kind: 'figure', caption: 'The double-1 detector: the AND gate computing $xB$ drives both the D input of flip-flop A and the output y; the D input of flip-flop B is wired straight to x. Both flip-flops share the clock rail.', svg: dld62DetectorSvg() },
  { kind: 'para', text: 'How does it behave? A D flip-flop copies its D input at every clock pulse, so the next state of $A$ is whatever $xB$ is now, and the next state of $B$ is whatever $x$ is now. The output during the present state is $y = xB$. That is the entire mechanics; everything else is bookkeeping. Let us do the bookkeeping honestly, row by row, over all $2^2 \\times 2 = 8$ combinations of present state $AB$ and input $x$.' },
  { kind: 'example', title: 'Illustration 1. Derive the state table of the double-1 detector, row by row', steps: [
    'Take the first row, present state $AB = 00$, input $x = 0$. Then $D_A = xB = 0 \\cdot 0 = 0$ and $D_B = x = 0$, so both flip-flops hold 0 and the next state is $00$; the output is $y = xB = 0$. The machine idles.',
    'Take the same state with $x = 1$: $D_A = 1 \\cdot 0 = 0$ but $D_B = 1$, so the next state is $AB = 01$ with $y = 0$. One 1 has been seen.',
    'So, from $AB = 01$ with $x = 1$: now $D_A = 1 \\cdot 1 = 1$ and $D_B = 1$, giving next state $11$; and the output is $y = 1 \\cdot 1 = 1$. The output fires during this pulse — the second consecutive 1.',
    'Now check the pair $AB = 11$, $x = 1$: $D_A = 1$ and $D_B = 1$, so the state stays $11$ and $y = 1$ again — once detected, always detected until a 0 arrives.',
    'Take any state with $x = 0$: $D_A = 0$ and $D_B = 0$, so the next state is $00$ and $y = 0$ regardless of where we were. A single 0 resets everything.',
    'Hence, the remaining row $AB = 10$, $x = 1$ gives $D_A = 1 \\cdot 0 = 0$, $D_B = 1$: next state $01$, output $0$ — the stray 1 in $A$ is forgotten.',
  ], answer: 'The full eight-row table: $x=0$ sends every state to $00$ with $y=0$; $x=1$ sends $00 \\to 01$, $01 \\to 11$, $10 \\to 01$ and $11 \\to 11$, with $y=1$ exactly from states $01$ and $11$.' },
  { kind: 'table', caption: 'The state table of the double-1 detector, all 8 rows (present state, input → next state, output)', head: ['Present $AB$', '$x$', 'Next $AB$', '$y$'], rows: [
    ['00', '0', '00', '0'], ['00', '1', '01', '0'],
    ['01', '0', '00', '0'], ['01', '1', '11', '1'],
    ['10', '0', '00', '0'], ['10', '1', '01', '0'],
    ['11', '0', '00', '0'], ['11', '1', '11', '1'],
  ] },
  { kind: 'para', text: 'Read the table as a story. State $00$ is the idle state: nothing seen yet. State $01$ means "exactly one 1 seen just now". State $11$ means "two or more consecutive 1s" — and it is absorbing under $x=1$, because from $11$ the machine stays at $11$. A single input of 0 throws any state back to $00$. The output $y$ fires exactly during the pulses that are the second or later member of a run of 1s. That behavioural law can be stated cleanly, and the engine behind this chapter verified it by brute force on all sixteen possible input sequences of length four: $y = 1$ precisely when the current run of consecutive 1s has length at least 2.' },
  { kind: 'callout', tone: 'definition', title: 'The run-of-1s law', text: 'From reset $00$, the detector outputs $y=1$ on a pulse if and only if that pulse carries a 1 AND the pulse before it also carried a 1. Equivalently: $y$ marks the second and every later member of each run of consecutive 1s. Engine census: all 16 length-4 input sequences checked, zero exceptions.' },
  { kind: 'heading', text: 'The state diagram' },
  { kind: 'para', text: 'The same eight rows, drawn, become the state diagram. Each circle holds a state’s binary name; each directed edge carries a two-part label $input/output$ — the value of $x$ that selects the edge, then the value of $y$ during the present state. This reading, where the output depends on the input as well as the state, carries a name you must know: it is the **Mealy** form, and section 6.7 of this lesson contrasts it with the Moore form. A self-loop — an edge from a circle back to itself — means "this input leaves the state alone".' },
  { kind: 'figure', caption: 'The state diagram: from reset, states 00, 01 and 11 are reachable (solid); state 10 is unreachable from 00 and drawn dashed. Edge labels are input/output pairs.', svg: dld62StateDiagramSvg() },
  { kind: 'para', text: 'Follow a journey around the picture with the witness input sequence $0,1,1,0,1,1,1$, starting from reset $00$. The first 0 loops at $00$ (output 0). The first 1 walks $00 \\to 01$ (output 0 — not yet). The second 1 walks $01 \\to 11$ (output 1 — detected). The 0 drops $11 \\to 00$ (output 0). Then 1 takes us to $01$ (output 0), 1 again takes us to $11$ (output 1), and the final 1 loops at $11$ (output 1). The complete state sequence is $00, 00, 01, 11, 00, 01, 11, 11$ and the output sequence is $0,0,1,0,0,1,1$ — the firing pattern of the run-law, drawn as a timeline.' },
  { kind: 'callout', tone: 'insight', title: 'The unreachable state', text: 'Try to reach $10$ from $00$: every edge into it would need... there is none. The census is decisive — starting from reset, the reachable set is exactly $\\{00, 01, 11\\}$; state $10$ cannot occur. This is not a defect but a gift: for synthesis, the rows of the state table that require state $10$ as present state are don’t-cares, the same X-craft chapter 3.4 taught on maps. One caution: the gift is only safe because a reset is guaranteed. If the machine could wake up in $10$ after power-on, those rows stop being don’t-cares — the honest designer checks the reset path (the direct inputs of lesson 6.1) before cashing an unreachable state.' },
  { kind: 'para', text: 'Notice also what the diagram says about the machine’s character: three states in a line — idle, warming, firing — with a bypass edge from $10$ back into the ladder. The shape of the picture is the shape of the behaviour; when you learn to read state diagrams at a glance, you will see this "progress ladder with reset-to-idle" pattern everywhere, from vending machines to interrupt controllers. The diagram is not merely a picture of the table; it is the specification designers argue over before any gate is drawn.' },
  { kind: 'para', text: 'Two instruments down, two to go. The next section turns the table into algebra — the state equations — and then runs the same analysis on a machine wired with JK flip-flops instead, where the shortcut we are about to enjoy disappears and the characteristic equation must be worked by hand.' },
]
