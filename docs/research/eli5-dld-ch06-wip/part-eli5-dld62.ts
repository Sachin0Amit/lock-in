
// ==================== seat 62 — part-dld62-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.2 — part A (sections 1-3): analysis run backwards; the double-1
// detector flagship; the state diagram. CS RUN 29 swarm.
// ---------------------------------------------------------------------------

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
  s += `<text x="32" y="60" font-size="12" fill="${muted}" ${halo}>CP rail (both flip-flops)</text>`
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
  s += `<text x="60" y="318" font-size="11" fill="${muted}" ${halo}>solid = reachable from reset 00</text>`
  s += `<text x="400" y="318" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>labels: input / output</text>`
  s += `</svg>`
  return s
}

export const blocks62a: Block[] = [
  { kind: 'heading', text: '6.2 Analysis of Clocked Sequential Circuits' },
  { kind: 'para', text: 'Chapters 1 through 5 gave you a complete craft for machines with no past. A combinational circuit answers with outputs that depend only on the inputs present right now. Ask it the same question twice. You get the same answer, every time. Now flip-flops arrive. A flip-flop is a tiny remember-it box: it holds one bit until the clock says otherwise. Give a circuit flip-flops, and it gains something no truth table alone can hold — a memory of what happened before. How can you describe that memory? **Analysis** is the discipline of predicting it: look at a logic diagram full of flip-flops and gates, and produce a faithful description of the time sequence of states and outputs. It is design run backwards. And the same instruments serve both directions.' },
  { kind: 'para', text: 'This chapter hands you four instruments. You will learn to play all of them on the same little machine. The **state table** is the list instrument: for every present state and every input, it writes the next state and the output. The **state diagram** is the drawing instrument: the same information, as circles and directed arrows. The **state equations** are the algebra instrument: one expression per flip-flop. The **flip-flop input functions** are the wiring instrument: they record the combinational wiring that drives each flip-flop input. Four costumes, one machine. And the census law fixes the size of the first costume before we draw anything: a circuit with $m$ flip-flops and $n$ input variables has $2^m$ state rows, and its next-state and output sections each have $2^n$ columns, one per input combination. Say it simply: the flip-flops give the rows, the inputs give the columns.' },
  { kind: 'terms', items: [
    { term: 'State table', def: 'the complete listing of a sequential circuit: for every present state (one row per state) and every input combination (one column pair per input), the next state and the present output. In five-year-old words: the machine’s whole diary — one line for every place it can stand, and on each line, where it goes next for every possible press of the button.' },
    { term: 'State diagram', def: 'the graphical form of the state table: one circle per state, one directed edge per (state, input) pair, each edge labelled input/output. In five-year-old words: the diary drawn as a treasure map — every state is a spot, and every arrow says which press takes you there and what the machine shouts on the way.' },
    { term: 'State equation', def: 'an algebraic expression for one flip-flop: its next state as a Boolean function of the present state and the inputs, written $A(t+1)$ for the value one clock pulse later. In five-year-old words: a little recipe that looks at today and says what one tick of the clock will bring.' },
    { term: 'Flip-flop input function', def: 'the Boolean function wired to one flip-flop input, named by two letters — the input letter first, the flip-flop letter second, as in $D_A$ or $K_B$. In five-year-old words: the note that says which wire feeds which memory box, with the pin’s letter written first and the box’s letter second.' },
  ] },
  { kind: 'callout', tone: 'insight', title: 'Why analysis is worth a whole lesson', text: 'Design gets the glory. But analysis is the skill you will use constantly. You will verify a shipped circuit before you trust it. You will read someone else’s schematic and ask, what does this really do? You will debug a counter that miscounts. You will check what a synthesizer did with your don’t-cares. Section 6.4 will close the loop by analysing the circuits it designs — the unused-state audit there is pure analysis applied to a machine you just built. Learn this lesson well. It is the mirror you will hold up to every machine you ever meet.' },
  { kind: 'heading', text: 'The flagship: the double-1 detector' },
  { kind: 'para', text: 'Now meet our running machine for this lesson. It is small enough to trace by hand, and rich enough to show every instrument at work. Picture a toy with two tiny memory boxes, one button and one bell. The memory boxes are two D flip-flops labelled $A$ and $B$. The button is the external input $x$. The bell is the output $y$. The wiring between them is almost embarrassingly thin — and that is the point. The input functions are $D_A = xB$ and $D_B = x$, and the output function is $y = xB$. Look closely before we even power it on. The very same product $xB$ feeds both the $D$ input of flip-flop $A$ and the external output. One gate, two jobs — the circuit remembers with the same signal it announces with.' },
  { kind: 'figure', caption: 'The double-1 detector: one AND gate computes $xB$ and drives both the D input of flip-flop A and the output y. The D input of flip-flop B is wired straight to x. Both flip-flops share the clock rail.', svg: dld62DetectorSvg() },
  { kind: 'para', text: 'How does it behave? A D flip-flop copies its D input at every clock pulse. Copy — that is the whole trick. So the next state of $A$ is whatever $xB$ is now, and the next state of $B$ is whatever $x$ is now. The output during the present state is $y = xB$. That is the entire mechanics. Everything else is bookkeeping. So let us do the bookkeeping honestly, row by row, over all $2^2 \\times 2 = 8$ combinations of present state $AB$ and input $x$.' },
  { kind: 'example', title: 'Illustration 1. Derive the state table of the double-1 detector, one row at a time', steps: [
    'Take the first row: present state $AB = 00$, input $x = 0$. Then $D_A = xB = 0 \\cdot 0 = 0$ and $D_B = x = 0$. Both flip-flops hold 0, so the next state is $00$; the output is $y = xB = 0$. The machine idles. Nothing happened, and it remembers that.',
    'Take the same state with $x = 1$: $D_A = 1 \\cdot 0 = 0$ but $D_B = 1$. So the next state is $AB = 01$ with $y = 0$. One 1 has been seen. The machine starts counting.',
    'So, from $AB = 01$ with $x = 1$: now $D_A = 1 \\cdot 1 = 1$ and $D_B = 1$. The next state is $11$, and the output is $y = 1 \\cdot 1 = 1$. The output fires during this pulse — the second consecutive 1. That is the bell ringing.',
    'Now check the pair $AB = 11$, $x = 1$: $D_A = 1$ and $D_B = 1$. The state stays $11$ and $y = 1$ again. Once detected, always detected — until a 0 arrives.',
    'Take any state with $x = 0$: $D_A = 0$ and $D_B = 0$. So the next state is $00$ and $y = 0$, wherever we were. A single 0 resets everything.',
    'Hence, the remaining row $AB = 10$, $x = 1$ gives $D_A = 1 \\cdot 0 = 0$, $D_B = 1$: next state $01$, output $0$. The stray 1 in $A$ is forgotten.',
  ], answer: 'The full eight-row table: $x=0$ sends every state to $00$ with $y=0$; $x=1$ sends $00 \\to 01$, $01 \\to 11$, $10 \\to 01$ and $11 \\to 11$, with $y=1$ exactly from states $01$ and $11$.' },
  { kind: 'table', caption: 'The state table of the double-1 detector, all 8 rows (present state, input → next state, output)', head: ['Present $AB$', '$x$', 'Next $AB$', '$y$'], rows: [
    ['00', '0', '00', '0'], ['00', '1', '01', '0'],
    ['01', '0', '00', '0'], ['01', '1', '11', '1'],
    ['10', '0', '00', '0'], ['10', '1', '01', '0'],
    ['11', '0', '00', '0'], ['11', '1', '11', '1'],
  ] },
  { kind: 'para', text: 'Read the table as a story. State $00$ is the idle state — nothing seen yet, the machine is waiting. State $01$ means "exactly one 1 seen just now". State $11$ means "two or more consecutive 1s". And $11$ is absorbing under $x=1$: from $11$, the machine stays at $11$. A single input of 0 throws any state back to $00$. Everything starts over. The output $y$ fires exactly during the pulses that are the second or later member of a run of 1s. Can you guess the law behind that? It can be stated cleanly, and the engine behind this chapter verified it by brute force on all sixteen possible input sequences of length four: $y = 1$ precisely when the current run of consecutive 1s has length at least 2.' },
  { kind: 'callout', tone: 'definition', title: 'The run-of-1s law', text: 'From reset $00$, the detector outputs $y=1$ on a pulse if and only if that pulse carries a 1 AND the pulse before it also carried a 1. Equivalently: $y$ marks the second and every later member of each run of consecutive 1s. In five-year-old words: this is a clap game — the bell rings on the second clap, and on every clap after it, until a 0 comes and the game starts over. Engine census: all 16 length-4 input sequences checked, zero exceptions.' },
  { kind: 'heading', text: 'The state diagram' },
  { kind: 'para', text: 'Now draw the same eight rows. The drawing is the state diagram. Picture a game map. Each circle is a spot, and it holds a state’s binary name. Each directed edge is a hop, and it carries a two-part label $input/output$ — the value of $x$ that selects the edge, then the value of $y$ during the present state. This reading — output depends on the input as well as the state — carries a name you must know. It is the **Mealy** form, and section 6.7 of this lesson contrasts it with the Moore form. One more word: a self-loop is an edge from a circle back to itself. It means "this input leaves the state alone".' },
  { kind: 'figure', caption: 'The state diagram: from reset, states 00, 01 and 11 are reachable (solid); state 10 is unreachable from 00 and drawn dashed. Edge labels are input/output pairs.', svg: dld62StateDiagramSvg() },
  { kind: 'para', text: 'Now follow a journey around the picture. The witness input sequence is $0,1,1,0,1,1,1$, and we start from reset $00$. The first 0 loops at $00$ (output 0). The first 1 walks $00 \\to 01$ (output 0 — not yet). The second 1 walks $01 \\to 11$ (output 1 — detected). Did you see it ring? The 0 drops $11 \\to 00$ (output 0). Then 1 takes us to $01$ (output 0), 1 again takes us to $11$ (output 1), and the final 1 loops at $11$ (output 1). The complete state sequence is $00, 00, 01, 11, 00, 01, 11, 11$ and the output sequence is $0,0,1,0,0,1,1$. That is the firing pattern of the run-law, drawn as a timeline.' },
  { kind: 'callout', tone: 'insight', title: 'The unreachable state', text: 'Try to reach $10$ from $00$. Every edge into it would need... there is none. The census is decisive. Starting from reset, the reachable set is exactly $\\{00, 01, 11\\}$; state $10$ cannot occur. That is not a defect. It is a gift. For synthesis, the rows of the state table that need state $10$ as present state are don’t-cares — the same X-craft chapter 3.4 taught on maps. But one caution. The gift is safe only because a reset is guaranteed. If the machine could wake up in $10$ after power-on, those rows stop being don’t-cares. So the honest designer checks the reset path (the direct inputs of lesson 6.1) before cashing an unreachable state.' },
  { kind: 'para', text: 'The diagram also tells you the machine’s character. Three states stand in a line — idle, warming, firing — with a bypass edge from $10$ back into the ladder. The shape of the picture is the shape of the behaviour. Once you can read state diagrams at a glance, you will see this "progress ladder with reset-to-idle" pattern everywhere, from vending machines to interrupt controllers. So the diagram is not merely a picture of the table. It is the specification designers argue over before any gate is drawn.' },
  { kind: 'para', text: 'Two instruments down, two to go. Can you feel your tools filling up? The next section turns the table into algebra — the state equations. Then it runs the same analysis on a machine wired with JK flip-flops instead. There the shortcut we are about to enjoy disappears, and the characteristic equation must be worked by hand.' },
]

// ==================== seat 62 — part-dld62-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.2 — part B (sections 4-6): state equations; the XOR machine; the
// two-letter convention. CS RUN 29 swarm. Carries Illustration 2 and the two
// part-B figures (the XOR 4-cycle panels; the two-letter wiring panel).
// ---------------------------------------------------------------------------

// The XOR machine in two panels: left, the x=1 closed 4-cycle 00→10→01→11→00
// drawn as a ring; right, the x=0 split — self-loops on 00 and 01, the
// 10↔11 exchange pair drawn as two short arcs.
export function dld62XorCycleSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const r = 30
  const arrow = (ex: number, ey: number, ux: number, uy: number, c: string): string => {
    const ax = ex + 7 * ux
    const ay = ey + 7 * uy
    const bx = ex - 2 * ux
    const by = ey - 2 * uy
    const p1x = bx - 4 * uy
    const p1y = by + 4 * ux
    const p2x = bx + 4 * uy
    const p2y = by - 4 * ux
    return `<polygon points="${ax.toFixed(1)},${ay.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${c}"></polygon>`
  }
  let s = ''
  s += `<svg viewBox="0 0 560 336" ${font} role="img" aria-label="Two panels: with x equal to 1 the XOR machine walks the closed four-state cycle 00 to 10 to 01 to 11 and back to 00; with x equal to 0 the graph splits, 00 and 01 sit on self-loops while 10 and 11 exchange places">`
  // divider between the two regimes
  s += `<line x1="300" y1="14" x2="300" y2="322" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 5"></line>`
  s += `<text x="150" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>x = 1 · one closed tour</text>`
  s += `<text x="452" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>x = 0 · the split</text>`
  // ---------------- LEFT: the x = 1 ring ----------------
  const st: { x: number; y: number; label: string }[] = [
    { x: 150, y: 90, label: '00' },
    { x: 232, y: 170, label: '10' },
    { x: 150, y: 250, label: '01' },
    { x: 68, y: 170, label: '11' },
  ]
  for (const c of st) {
    s += `<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.8"></circle>`
    s += `<text x="${c.x}" y="${c.y + 5}" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${halo}>${c.label}</text>`
  }
  // the four cycle edges, clockwise 00 -> 10 -> 01 -> 11 -> 00 (all x = 1)
  const u1: [number, number] = [0.716, 0.698]
  const u2: [number, number] = [-0.716, 0.698]
  const edges: { x1: number; y1: number; x2: number; y2: number; u: [number, number]; lx: number; ly: number }[] = [
    { x1: 172.9, y1: 112.3, x2: 206.2, y2: 144.9, u: u1, lx: 199, ly: 119 },
    { x1: 209.1, y1: 192.3, x2: 175.8, y2: 224.9, u: u2, lx: 202, ly: 217 },
    { x1: 127.1, y1: 227.7, x2: 93.8, y2: 195.1, u: [-u1[0], -u1[1]], lx: 102, ly: 221 },
    { x1: 90.9, y1: 147.7, x2: 124.2, y2: 115.1, u: [u1[0], -u1[1]], lx: 98, ly: 123 },
  ]
  for (const e of edges) {
    s += `<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" stroke="${accent}" stroke-width="1.7"></line>`
    s += arrow(e.x2, e.y2, e.u[0], e.u[1], accent)
    s += `<text x="${e.lx}" y="${e.ly}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent}" ${halo}>1</text>`
  }
  s += `<text x="150" y="312" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>00 → 10 → 01 → 11 → 00</text>`
  // ---------------- RIGHT: the x = 0 split ----------------
  const st0: { x: number; y: number; label: string }[] = [
    { x: 396, y: 100, label: '00' },
    { x: 508, y: 100, label: '10' },
    { x: 396, y: 240, label: '01' },
    { x: 508, y: 240, label: '11' },
  ]
  for (const c of st0) {
    s += `<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.8"></circle>`
    s += `<text x="${c.x}" y="${c.y + 5}" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${halo}>${c.label}</text>`
  }
  // self-loop on 00 (A = 0: parked)
  s += `<path d="M 381 74 q 15 -22 30 0" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M 372 68 l 6 -6 l -10 1 z" fill="${accent2}"></path>`
  s += `<text x="424" y="70" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent2}" ${halo}>0</text>`
  // self-loop on 01 (A = 0: parked)
  s += `<path d="M 381 266 q 15 22 30 0" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M 372 280 l 6 6 l -10 -1 z" fill="${accent2}"></path>`
  s += `<text x="424" y="278" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent2}" ${halo}>0</text>`
  // the 10 <-> 11 exchange pair (A = 1: swapping)
  s += `<path d="M 494 130 Q 480 168 492 202" fill="none" stroke="${accent2}" stroke-width="1.7"></path>`
  s += arrow(492, 202, 0.332, 0.943, accent2)
  s += `<path d="M 522 210 Q 536 172 524 138" fill="none" stroke="${accent2}" stroke-width="1.7"></path>`
  s += arrow(524, 138, -0.332, -0.943, accent2)
  s += `<text x="508" y="172" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent2}" ${halo}>0</text>`
  s += `<text x="452" y="304" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>00 and 01 park</text>`
  s += `<text x="452" y="319" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>10 and 11 swap</text>`
  s += `</svg>`
  return s
}

// The two-letter convention on the XOR machine's wiring: the driver box
// delivers JA = KA = x to flip-flop A; the state variable A fans back to the
// second driver, which delivers JB = KB = A to flip-flop B.
export function dld62TwoLetterSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  let s = ''
  s += `<svg viewBox="0 0 560 380" ${font} role="img" aria-label="The XOR machine drawn from its input functions: the input x feeds the driver box that delivers JA and KA to flip-flop A; the state variable A feeds the second driver, which delivers JB and KB to flip-flop B; both flip-flops share the CP rail">`
  // the convention note (top-centre, clear of the rail label at top-right)
  s += `<text x="243" y="20" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>two letters, one symbol:</text>`
  s += `<text x="243" y="34" text-anchor="middle" font-size="11.5" fill="${accent2}" ${halo}>JA — the signal wired to flip-flop A’s J pin</text>`
  // CP rail and drops
  s += `<line x1="20" y1="40" x2="540" y2="40" stroke="${muted}" stroke-width="1.3" stroke-dasharray="5 4"></line>`
  s += `<text x="536" y="32" text-anchor="end" font-size="11.5" fill="${muted}" ${halo}>CP rail (both flip-flops)</text>`
  s += `<line x1="345" y1="40" x2="345" y2="70" stroke="${muted}" stroke-width="1.2" stroke-dasharray="5 4"></line>`
  s += `<line x1="358" y1="40" x2="358" y2="218" stroke="${muted}" stroke-width="1.2" stroke-dasharray="5 4"></line>`
  // input x
  s += `<text x="40" y="117" font-size="13" font-weight="600" fill="${ink}" ${halo}>x</text>`
  s += `<line x1="52" y1="123" x2="96" y2="123" stroke="${ink}" stroke-width="1.6"></line>`
  // driver of A
  s += `<rect x="96" y="78" width="110" height="90" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="151" y="112" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>driver of A</text>`
  s += `<text x="151" y="148" text-anchor="middle" font-size="13" font-weight="600" fill="${accent2}" ${halo}>JA = KA = x</text>`
  // JA and KA wires
  s += `<line x1="206" y1="96" x2="280" y2="96" stroke="${ink}" stroke-width="1.5"></line>`
  s += `<text x="243" y="88" text-anchor="middle" font-size="12.5" font-weight="700" fill="${accent2}" ${halo}>JA</text>`
  s += `<line x1="206" y1="150" x2="280" y2="150" stroke="${ink}" stroke-width="1.5"></line>`
  s += `<text x="243" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="${accent2}" ${halo}>KA</text>`
  // flip-flop A
  s += `<rect x="280" y="70" width="132" height="112" rx="8" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="292" y="100" font-size="12" fill="${ink}" ${halo}>J</text>`
  s += `<text x="292" y="154" font-size="12" fill="${ink}" ${halo}>K</text>`
  s += `<text x="300" y="177" font-size="11.5" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M 286 167 l 0 12 l 10 -6 z" fill="${accent2}" stroke="none"></path>`
  s += `<text x="346" y="136" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${halo}>A</text>`
  s += `<text x="394" y="100" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="394" y="154" font-size="12" fill="${ink}" ${halo}>Q′</text>`
  // the A feedback rail: Q of A fans around to the driver of B
  s += `<path d="M 412 96 H 480 V 356 H 60 V 268 H 96" fill="none" stroke="${success}" stroke-width="1.5"></path>`
  s += `<text x="446" y="88" font-size="12.5" font-weight="700" fill="${success}" ${halo}>A</text>`
  s += `<text x="300" y="350" text-anchor="middle" font-size="11.5" fill="${success}" ${halo}>the state variable A fans back to drive flip-flop B</text>`
  // driver of B
  s += `<rect x="96" y="218" width="110" height="100" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="151" y="240" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>driver of B</text>`
  s += `<text x="151" y="292" text-anchor="middle" font-size="13" font-weight="600" fill="${accent2}" ${halo}>JB = KB = A</text>`
  // JB and KB wires
  s += `<line x1="206" y1="244" x2="280" y2="244" stroke="${ink}" stroke-width="1.5"></line>`
  s += `<text x="243" y="236" text-anchor="middle" font-size="12.5" font-weight="700" fill="${accent2}" ${halo}>JB</text>`
  s += `<line x1="206" y1="300" x2="280" y2="300" stroke="${ink}" stroke-width="1.5"></line>`
  s += `<text x="243" y="292" text-anchor="middle" font-size="12.5" font-weight="700" fill="${accent2}" ${halo}>KB</text>`
  // flip-flop B
  s += `<rect x="280" y="218" width="132" height="112" rx="8" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="292" y="248" font-size="12" fill="${ink}" ${halo}>J</text>`
  s += `<text x="292" y="304" font-size="12" fill="${ink}" ${halo}>K</text>`
  s += `<text x="300" y="325" font-size="11.5" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M 286 315 l 0 12 l 10 -6 z" fill="${accent2}" stroke="none"></path>`
  s += `<text x="346" y="282" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${halo}>B</text>`
  s += `<text x="394" y="248" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="394" y="304" font-size="12" fill="${ink}" ${halo}>Q′</text>`
  // Q of B output
  s += `<line x1="412" y1="244" x2="468" y2="244" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<text x="440" y="238" font-size="12.5" font-weight="700" fill="${ink}" ${halo}>B</text>`
  s += `</svg>`
  return s
}

export const blocks62b: Block[] = [
  // ------------------------------------------------------------------ section 4
  { kind: 'heading', text: 'State equations: the table as algebra' },
  { kind: 'para', text: 'The state table is complete but inert. To learn where the machine goes next, you look a row up. Algebra makes the table computable. The bridge is the **state equation** — the next state of one flip-flop, written as a Boolean function of the present state and the inputs. The clock lives inside the notation, like page numbers in an album: $A(t+1)$ means "the value $A$ will hold after the next pulse", while a bare $A$ (or $A(t)$, when we want to be explicit) means the value during the present one. Time here is measured in clock pulses, not seconds. The internals of lesson 6.1 are behind us, folded into the edge-triggered promise: whatever the inputs select at the edge is settled before the next edge arrives. So a state equation is a bridge between two snapshots. Evaluate its right-hand side with the values holding during pulse $t$, and you have predicted the state during pulse $t+1$.' },
  { kind: 'para', text: 'How do you read such an equation out of a table you already trust? With the minterm craft of chapter 2.3, one column at a time. First give every row its own address, like houses on a street. Fix the variable order — $(A, B, x)$, with $A$ the most significant — so every row of the detector table carries its minterm index $m = 4A + 2B + x$, from $m_0$ to $m_7$. Then scan one next-state column and list the rows in which it reads 1. That list IS the function. Why? One column of a state table is nothing but a truth table of one Boolean function of three variables. The detector conceals three such functions side by side. Each takes a minute to extract.' },
  { kind: 'derivation', title: 'Reading the detector’s three functions off the table', statement: 'Treat each output column of the 8-row state table as a standalone truth table over $(A, B, x)$ and read its 1s as a minterm list.', steps: [
    { label: 'Fix the addresses', formula: 'm = 4A + 2B + x', explanation: 'With the order $(A, B, x)$ pinned and weights 4, 2, 1, each row — present state $AB$ with input $x$ — owns one minterm index. It is a house address, exactly as in chapter 2’s truth tables.' },
    { label: 'Read the A column', formula: 'A(t+1) = \\Sigma m(3,7)', explanation: 'The next-state column of flip-flop $A$ holds 1 in only two rows, both with $B = 1$ and $x = 1$: rows $(0,1,1)$ and $(1,1,1)$, the minterms $m_3$ and $m_7$.' },
    { label: 'Read the B column', formula: 'B(t+1) = \\Sigma m(1,3,5,7)', explanation: 'Flip-flop $B$ steps to 1 in every row with $x = 1$, whatever $A$ and $B$ hold. All four odd-numbered minterms light up.' },
    { label: 'Read the output column', formula: 'y = \\Sigma m(3,7)', explanation: 'The output fires on exactly the two rows that promoted $A$ — the same pair $m_3, m_7$. That is the algebraic echo of the shared gate.' },
  ], result: 'Three columns, three functions over $(A, B, x)$: $A(t+1) = \\Sigma m(3,7)$, $B(t+1) = \\Sigma m(1,3,5,7)$ and $y = \\Sigma m(3,7)$.' },
  { kind: 'para', text: 'Minterm lists are the raw, honest form. Simplification is where the wiring reappears. Expand the pair for $A$: $A\'Bx + ABx = Bx(A\' + A) = xB$. The two minterms differ only in $A$, so $A$ drops away — the adjacent-pair law of chapter 3, seen in algebraic clothing. (The maps themselves are drawn when this machine is re-encoded later in the lesson.) The list for $B$ collapses much further: $B(t+1) = x$. A one-literal next-state function! An entire column of table compressed into a single wire — which is why the circuit panel needed no gate at all on that path. And the output list repeats the first pair: $y = xB$. Notice the census shape of the three lists — two, four and two minterms. The busiest function is the one answering to the input alone.' },
  { kind: 'equation', latex: "A(t+1) = \\Sigma m(3,7) = A'Bx + ABx = xB", note: 'Two minterms that differ only in $A$: the shared literals $x$ and $B$ survive, and the function is the wired $D_A$.' },
  { kind: 'equation', latex: 'B(t+1) = \\Sigma m(1,3,5,7) = x', note: 'A one-literal next-state function: the whole column is the input wire itself — no gate on this path.' },
  { kind: 'equation', latex: 'y = \\Sigma m(3,7) = xB = D_A', note: 'The same function that feeds the D input of A: one gate, two jobs, now written as an equation.' },
  { kind: 'callout', tone: 'insight', title: 'The D flip-flop shortcut', text: 'Substitute nothing, look up nothing. For a D machine, the state equation IS the input function, because the D law of lesson 6.1 says $Q(t+1) = D$ outright. So the next-state columns of the table are the D inputs themselves. No excitation table ever opens on this route, and the analysis of a D-flip-flop machine is one step long. Why so short? It is the D flip-flop’s transparency: D never consults the present state. The next machine withdraws the shortcut and walks the honest JK route — characteristic equation, substitution, simplification.' },
  { kind: 'formula', name: 'The D shortcut (state equation = input function)', latex: 'A(t+1) = D_A, \\quad B(t+1) = D_B', note: 'With D flip-flops the next-state columns ARE the excitation. On the detector: $A(t+1) = D_A = xB$ and $B(t+1) = D_B = x$, straight off the wiring.' },
  { kind: 'para', text: 'Two more readings of this algebra. First, the identity $y = D_A$ promotes the wiring economy to a theorem. The output function and flip-flop A’s next-state function are the same function. So the machine announces with the very gate it remembers by — the schematic showed one gate doing two jobs, and now the equations assert it. Second, the state equations are the meeting point of analysis and design. Chapter 4’s procedure ended at Boolean equations for memoryless machines. Lesson 6.4 will derive equations like these from a state table on purpose. Here we ran the route backwards — wiring to table to algebra — and arrived at the same three lines a designer would have started from: $A(t+1) = xB$, $B(t+1) = x$, $y = xB$. Three lines. The smallest complete description of the detector’s logic.' },
  { kind: 'callout', tone: 'warn', title: 'The clock is the unit of time', text: 'A common slip reads $A(t+1)$ as "one second later", or as arithmetic — "A plus 1". Neither! The variable $t$ counts clock pulses. $A(t+1)$ is the entire next-state value of the flip-flop named A, one pulse after the present snapshot. The clock may tick in nanoseconds or once an hour. The equation is the same either way. Behaviour is indexed by pulse number, not by wall time. And $A(t+2)$, should you ever meet it, simply means "apply the equation twice."' },
  // ------------------------------------------------------------------ section 5
  { kind: 'heading', text: 'The JK exercise: the XOR machine' },
  { kind: 'para', text: 'The D shortcut deserves an honest test on a machine that cannot use it. Our second machine keeps the frame of the first — two flip-flops $A$ and $B$, one input $x$ — but this pair are JK flip-flops, wired by $J_A = K_A = x$ and $J_B = K_B = A$. No output gate is attached this time. The machine’s whole business is its state walk, and that suits the exercise perfectly: the task is to predict that walk from the wiring alone. (The two-letter names $J_A$, $K_A$, $J_B$, $K_B$ get their full story in the next section. For now, read them as "the J and K inputs of flip-flop A" and "of flip-flop B".)' },
  { kind: 'para', text: 'Intuition before algebra. Picture a light that flips every time you clap. Whenever a JK flip-flop receives the same value on both pins, it behaves as a T flip-flop with $T$ set to that shared value — the $J = K = T$ conversion of lesson 6.1’s census, whose law is $Q(t+1) = T \\oplus Q$. Both of our flip-flops are wired exactly that way. So the toggle reading is immediate: flip-flop A toggles on every pulse with $x = 1$, and flip-flop B toggles on every pulse with $A = 1$. The machine is a toggle chain — $x$ commands A, and A commands B. If you now suspect that exclusive-OR is about to appear, you are reading ahead of the algebra. And correctly!' },
  { kind: 'formula', name: 'JK characteristic equation — the analysis engine', latex: "Q(t+1) = JQ' + K'Q", note: 'The engine-verified law of lesson 6.1, checked on all 8/8 rows of the JK characteristic table. Analysis of a JK machine is substitution into this equation: the input functions supply $J$ and $K$, and the state equation falls out.' },
  { kind: 'example', title: 'Illustration 2. Derive the state equations of the XOR machine from its input functions', steps: [
    'Take flip-flop A. Its inputs are $J = J_A = x$ and $K = K_A = x$, and its present state is $Q = A$. Substitute into the JK characteristic equation: $A(t+1) = J_A A\' + K_A\' A = xA\' + x\'A$.',
    'So, recognize the shape: $xA\' + x\'A$ is 1 exactly when $x$ and $A$ disagree. That is the exclusive-OR. The state equation is $A(t+1) = x \\oplus A$. As a minterm list over $(A, B, x)$, the 1s are the two cells with $x = 1, A = 0$ — $m_1, m_3$ — plus the two with $x = 0, A = 1$ — $m_4, m_6$ — giving $\\Sigma m(1,3,4,6)$, with $B$ absent from the function entirely.',
    'Now, flip-flop B: $J = J_B = A$ and $K = K_B = A$ with $Q = B$, so $B(t+1) = AB\' + A\'B = A \\oplus B$. The 1s are the four cells where $A$ and $B$ differ — $m_2, m_3$ with $A = 0, B = 1$, and $m_4, m_5$ with $A = 1, B = 0$ — giving $\\Sigma m(2,3,4,5)$, with $x$ absent.',
    'Check one row before trusting the algebra. Present state $AB = 10$ with $x = 0$: $A(t+1) = 0 \\oplus 1 = 1$ and $B(t+1) = 1 \\oplus 0 = 1$, so the next state is $11$. The toggle reading agrees: $x = 0$, so A holds; $A = 1$, so B flips.',
    'Hence the state equations of the machine are $A(t+1) = x \\oplus A$ and $B(t+1) = A \\oplus B$. Two difference detectors in a chain: A reports whether the input disagrees with A, and B reports whether A disagrees with B.',
  ], answer: '$A(t+1) = x \\oplus A = \\Sigma m(1,3,4,6)$ and $B(t+1) = A \\oplus B = \\Sigma m(2,3,4,5)$.' },
  { kind: 'table', caption: 'The XOR machine’s state table, all 8 rows: under $x = 1$ the four states run one closed tour; under $x = 0$ the graph splits into two parked states and one swapping pair.', head: ['Present $AB$', '$x$', 'Next $AB$'], rows: [
    ['00', '0', '00'], ['00', '1', '10'],
    ['01', '0', '01'], ['01', '1', '11'],
    ['10', '0', '11'], ['10', '1', '01'],
    ['11', '0', '10'], ['11', '1', '00'],
  ] },
  { kind: 'para', text: 'Hold $x = 1$ from reset $00$ and read the table as a walk: $00 \\to 10 \\to 01 \\to 11 \\to 00$. A closed tour through all four states, home again after exactly four pulses. The walk has a rhythm worth hearing aloud. With $x = 1$ the first equation collapses to $A(t+1) = A\'$ — flip-flop A becomes a mirror, complementing itself every pulse. The second, $B(t+1) = A \\oplus B$, flips B exactly when the present A is 1. So the four hops alternate between single and double flips: $00 \\to 10$ (A flips, B holds, because A was 0), $10 \\to 01$ (both flip, because A was 1), $01 \\to 11$ (A flips, B holds), $11 \\to 00$ (both flip). On the square of states — the Gray square of chapter 3 — the tour steps along an edge, cuts a diagonal, steps along an edge, cuts the other diagonal: a reflected walk that visits every vertex exactly once before closing. No state is absorbing here. And — unlike the detector — no state is unreachable either: the tour from 00 reaches all four, so there are no don’t-care rows to harvest here.' },
  { kind: 'para', text: 'Drop $x$ to 0 and the tour dissolves. The equations become $A(t+1) = 0 \\oplus A = A$ — a mirror with no command: A freezes. And $B(t+1) = A \\oplus B$ still flips B whenever A is 1. Read the consequences straight off the table. The states 00 and 01, with $A = 0$, sit on self-loops, parked. The pair 10 and 11, with $A = 1$, exchange — 10 to 11 on one pulse, straight back on the next. A two-state shuttle. So the $x = 0$ graph falls into three disconnected pieces: two parked states and one swapping pair, with no edge from any piece into another while $x$ stays 0. The census of the two regimes says it sharpest: $x = 1$ welds all four states into a single closed 4-cycle, while $x = 0$ splits them into loops and a shuttle. One input bit selects between one society and three hermitages — same wiring, opposite social lives.' },
  { kind: 'figure', caption: 'The XOR machine’s two regimes. Left: with $x = 1$ the states run one closed tour, $00 \\to 10 \\to 01 \\to 11 \\to 00$, period four. Right: with $x = 0$ the graph splits — 00 and 01 park on self-loops while 10 and 11 exchange. No output gate is wired on this machine, so the edges carry the input value alone.', svg: dld62XorCycleSvg() },
  { kind: 'para', text: 'Why does exclusive-OR keep surfacing? Lesson 4.5’s census of the primitives catalogued the gate’s character once and for all: a difference detector, 1 exactly when its inputs differ. This machine promotes that character to state. Each flip-flop stores the running difference between its commander and itself: A holds the verdict on whether $x$ has been disagreeing, and B holds the verdict on whether A has. Even the minterm lists wear the fingerprint. $\\Sigma m(1,3,4,6)$ is the checkerboard — 1 on every cell where $x$ and $A$ disagree, with B’s dimension untouched. And $\\Sigma m(2,3,4,5)$ is the same pattern woven from $A$ and $B$. Checkerboards refuse chapter 3’s pair-grouping craft, because no two adjacent cells share the pattern. So these state equations are already minimal — XOR is its own simplest form. The thread continues into lesson 6.4, whose reflected-Gray counter flips exactly one bit per step. And one-bit-flipping is precisely what $\\oplus$ does.' },
  { kind: 'callout', tone: 'exam', title: 'The substitution drill', text: 'GATE’s Digital Logic section leans on this exact move. Given a JK (or SR, or T) machine’s input functions, produce the state equation — or run the conversion backwards from a target behaviour, the family lesson 6.1 exercised. The drill never changes. Write the characteristic equation $Q(t+1) = JQ\' + K\'Q$. Substitute the input functions. Simplify. Recognize the shapes — $xA\' + x\'A$ is $x \\oplus A$, and $J = K$ always means toggling. Train your eye until the checkerboard $\\Sigma m(1,3,4,6)$ and its cousin $\\Sigma m(2,3,4,5)$ are names you know on sight, the way $\\Sigma m(3,7) = xB$ already is.' },
  // ------------------------------------------------------------------ section 6
  { kind: 'heading', text: 'Flip-flop input functions and the two-letter convention' },
  { kind: 'para', text: 'Every clocked sequential circuit divides into two parts. Think of a puppet and its strings. The puppet is the memory elements — the storage-register idea of chapter 1, now disciplined by a clock. The strings are the combinational wiring around them, the subject of chapters 2 through 5. The wiring does two jobs. The part that computes the external outputs we have already named and used: the output functions, like $y = xB$. The part that computes the signals delivered to the flip-flop pins has its own name: the **flip-flop input functions** (older texts say input equations). Our two machines have now exhibited all of them — the detector’s $D_A = xB$ and $D_B = x$, and the XOR machine’s $J_A = K_A = x$ and $J_B = K_B = A$. Taken together — the flip-flop types, the input functions and the output functions — they are a complete algebraic description of a logic diagram. Enough to draw a circuit you have never seen, gate for gate. Enough to check one you have.' },
  { kind: 'para', text: 'The naming convention deserves its own moment, because it is doing quiet structural work. A flip-flop input variable gets two letters, like a locker label: the first letter names the input, the second names the flip-flop. In $D_A$, the D is the pin — the data input of a D flip-flop — and the A is the chip: the flip-flop we have been calling A all along. In $J_A$ and $K_A$, the letters J and K pick out the two pins of flip-flop A’s pair; in $J_B$ and $K_B$, the same pins on flip-flop B. Read each pair as ONE symbol, never as a product: $J_A$ is not $J$ times $A$. When we mean a product we juxtapose the letters or write the dot, as in $xB$. And a name-set like $J_B = K_B = A$ then reads aloud as wiring: "the J and K pins of flip-flop B are wired to the state variable A."' },
  { kind: 'para', text: 'Why input first, flip-flop second? The surface reason is reading order. You ask of a wire "which pin? — J; of which flip-flop? — A". The name answers in the order you asked. The deeper reason is that the second letter already holds a full-time job: the Q output of flip-flop A IS the state variable $A$ that fills our tables, equations and diagrams. By naming each input after its flip-flop, the convention welds the wiring alphabet to the state alphabet. Every two-letter name tells you which memory cell the wire serves. Every state letter on a right-hand side tells you which memory cell the wire listens to. On the XOR machine, $J_B = K_B = A$ announces in one line that flip-flop B listens to A and to nothing else — no $x$, no $B$. The detector’s $D_A = xB$ says flip-flop A listens to the input and to B. The wiring documentation writes itself.' },
  { kind: 'figure', caption: 'The two-letter convention on the XOR machine’s wiring. The driver box delivers $J_A = K_A = x$ to flip-flop A; the state variable A (green) fans back to the second driver, which delivers $J_B = K_B = A$ to flip-flop B. Pin letter first, flip-flop letter second — each pair is one symbol.', svg: dld62TwoLetterSvg() },
  { kind: 'para', text: 'The input functions are the algebraic form of a logic diagram, and the translation runs both ways. From equations to diagram — the direction design will use in lesson 6.4 — you draw one box per flip-flop, labelled with its letter. You draw the gate each right-hand side describes. You wire each output to the pin named by the two-letter variable. $D_A = xB$ becomes one AND gate feeding A’s D pin. $D_B = x$ becomes a bare wire. From diagram to equations — the analysis direction — you trace every wire entering a flip-flop pin, name it by the convention, and read off the driving expression. The wiring panel above is the XOR machine rebuilt from its four input functions alone. The detector’s circuit panel earlier in this lesson is that machine rebuilt from its three. Neither drawing contains one symbol the equations did not already hold. That is the round-trip proof: the algebraic form loses nothing.' },
  { kind: 'list', marker: 'disc', items: [
    'From the input functions plus the characteristic equations, the state equations follow by substitution. Illustration 2 did it for the XOR machine.',
    'From the state equations, the state table follows by evaluating all $2^m$ state rows against all input columns — the census law of this lesson’s opening, run forwards.',
    'From the state table, the state diagram follows by drawing. The detector’s eight edges were drawn exactly that way.',
    'From any of the four forms, the others can be rebuilt: diagram, table, equations, input functions. Four costumes, one machine.',
  ] },
  { kind: 'para', text: 'So the algebraic form is complete. And complete has a precise meaning here: nothing about the circuit’s logical behaviour is missing from it. What it deliberately omits is everything physical: placement, wire lengths, propagation delays, the clock distribution. Those belong to implementation. Forgetting them is what makes the description checkable, portable and simulatable. One behavioural question the equations do answer — differently for different wirings — is where the output lives. Every machine in this lesson that has an output at all computes it from the present state AND the present input together. $y = xB$ consults both. That property has a name, the Mealy character. Its alternative — output from the state alone, the Moore character — trades a clock of latency for cleaner timing. Giving the pair their names, and watching what changes when our own detector is re-encoded from one to the other, is the work of the next section. Beyond it, chapter 7 assembles whole registers from flip-flops plus wiring described exactly this way.' },
]

// ==================== seat 62 — part-dld62-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.2 — part C (sections 7-9): Mealy vs Moore; the trace craft; the
// close. CS RUN 29 swarm. Carries Illustration 3, the three part-C figures,
// quiz V-DLD62 and the lesson exercises.
// ---------------------------------------------------------------------------

export function dld62MealyMooreSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  // column boundaries b0..b7: seven witness pulses, edges at b1..b7
  const b = [112, 166, 220, 274, 328, 382, 436, 490]
  let s = ''
  s += `<svg viewBox="0 0 548 240" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Two aligned timing timelines on the witness input 0,1,1,0,1,1,1: the Mealy output y equals x times B fires during each qualifying pulse, and the Moore output y equals A times B fires the same pattern one clock later">`
  // column guides
  for (let i = 0; i <= 7; i++) {
    s += `<line x1="${b[i]}" y1="32" x2="${b[i]}" y2="196" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  s += `<text x="90" y="26" text-anchor="end" font-size="10.5" fill="${muted}" ${halo}>reset</text>`
  // CP wave: low lead-in, seven rising edges at b1..b7
  let cp = `M 64 56 H ${b[1]}`
  for (let k = 1; k <= 7; k++) {
    cp += ` V 40 H ${Math.min(b[k] + 27, 512)}`
    if (k < 7) cp += ` V 56 H ${b[k + 1]}`
  }
  s += `<path d="${cp}" fill="none" stroke="${muted}" stroke-width="1.4"></path>`
  for (let k = 1; k <= 7; k++) {
    s += `<path d="M ${b[k] - 4} 54 L ${b[k] + 4} 54 L ${b[k]} 41 Z" fill="${accent2}"></path>`
  }
  s += `<text x="8" y="51" font-size="12" fill="${ink}" ${halo}>CP</text>`
  // pulse numbers
  for (let k = 1; k <= 7; k++) {
    s += `<text x="${b[k - 1] + 27}" y="75" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${k}</text>`
  }
  s += `<text x="8" y="75" font-size="10.5" fill="${muted}" ${halo}>pulse</text>`
  // input x: 0,1,1,0,1,1,1 (changes just after each edge)
  s += `<path d="M 64 104 H ${b[1]} V 88 H ${b[3]} V 104 H ${b[4]} V 88 H ${b[7]}" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<text x="8" y="101" font-size="12" fill="${ink}" ${halo}>x</text>`
  // Mealy y = 0,0,1,0,0,1,1 (fires during the pulse)
  s += `<path d="M 64 144 H ${b[2]} V 128 H ${b[3]} V 144 H ${b[5]} V 128 H ${b[7]}" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  s += `<text x="8" y="137" font-size="12" fill="${ink}" ${halo}>Mealy y</text>`
  s += `<text x="8" y="151" font-size="10.5" fill="${muted}" ${halo}>y = xB</text>`
  // Moore y = 0,0,0,1,0,0,1 (one clock later) + dotted echo stub
  s += `<path d="M 64 184 H ${b[3]} V 168 H ${b[4]} V 184 H ${b[6]} V 168 H ${b[7]}" fill="none" stroke="${success}" stroke-width="1.8"></path>`
  s += `<path d="M ${b[7]} 168 H 512" fill="none" stroke="${success}" stroke-width="1.8" stroke-dasharray="2 4"></path>`
  s += `<text x="517" y="173" font-size="12" fill="${muted}" ${halo}>…</text>`
  s += `<text x="8" y="177" font-size="12" fill="${ink}" ${halo}>Moore y</text>`
  s += `<text x="8" y="191" font-size="10.5" fill="${muted}" ${halo}>y = AB</text>`
  // the one-clock-later arrows
  s += `<path d="M 258 131 Q 280 150 297 164" fill="none" stroke="${warn}" stroke-width="1.6"></path>`
  s += `<path d="M 299 166 L 291 163 L 295 172 Z" fill="${warn}"></path>`
  s += `<path d="M 418 131 Q 440 150 457 164" fill="none" stroke="${warn}" stroke-width="1.6"></path>`
  s += `<path d="M 459 166 L 451 163 L 455 172 Z" fill="${warn}"></path>`
  s += `<text x="356" y="160" text-anchor="middle" font-size="11" fill="${warn}" ${halo}>one clock later</text>`
  // run brackets under the input
  s += `<path d="M ${b[1]} 192 L ${b[1]} 200 M ${b[1]} 196 H ${b[3]} M ${b[3]} 192 L ${b[3]} 200" fill="none" stroke="${muted}" stroke-width="1.2"></path>`
  s += `<text x="${(b[1] + b[3]) / 2}" y="212" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>run of two 1s</text>`
  s += `<path d="M ${b[4]} 192 L ${b[4]} 200 M ${b[4]} 196 H ${b[7]} M ${b[7]} 192 L ${b[7]} 200" fill="none" stroke="${muted}" stroke-width="1.2"></path>`
  s += `<text x="${(b[4] + b[7]) / 2}" y="212" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>run of three 1s</text>`
  s += `</svg>`
  return s
}

export function dld62TraceSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const b = [96, 148, 200, 252, 304, 356, 408, 460]
  const xv = ['0', '1', '1', '0', '1', '1', '1']
  const sv = ['00', '00', '01', '11', '00', '01', '11', '11']
  const yv = ['0', '0', '1', '0', '0', '1', '1']
  let s = ''
  s += `<svg viewBox="0 0 560 240" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The witness trace of the double-1 detector as a timeline: an input row with 0,1,1,0,1,1,1, a state row reading 00, 00, 01, 11, 00, 01, 11 with a final outcome cell of 11, and an output row reading 0,0,1,0,0,1,1">`
  // column-3 highlight band (the first fire), drawn under everything
  s += `<rect x="201.5" y="32" width="49" height="172" fill="${accent}" fill-opacity="0.06"></rect>`
  // guides at every boundary
  for (let i = 0; i <= 7; i++) {
    s += `<line x1="${b[i]}" y1="30" x2="${b[i]}" y2="208" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  s += `<text x="90" y="26" text-anchor="end" font-size="10.5" fill="${muted}" ${halo}>reset</text>`
  // CP wave with seven rising edges
  let cp = `M 40 50 H ${b[1]}`
  for (let k = 1; k <= 7; k++) {
    cp += ` V 36 H ${Math.min(b[k] + 27, 496)}`
    if (k < 7) cp += ` V 50 H ${b[k + 1]}`
  }
  s += `<path d="${cp}" fill="none" stroke="${muted}" stroke-width="1.4"></path>`
  for (let k = 1; k <= 7; k++) {
    s += `<path d="M ${b[k] - 4} 48 L ${b[k] + 4} 48 L ${b[k]} 37 Z" fill="${accent2}"></path>`
  }
  s += `<text x="8" y="47" font-size="12" fill="${ink}" ${halo}>CP</text>`
  // header: pulse numbers + the outcome-cell tag
  s += `<text x="8" y="68" font-size="10.5" fill="${muted}" ${halo}>pulse</text>`
  for (let k = 1; k <= 7; k++) {
    s += `<text x="${b[k - 1] + 26}" y="68" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${k}</text>`
  }
  s += `<text x="480" y="68" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>after pulse 7</text>`
  // input row
  s += `<text x="8" y="100" font-size="12" fill="${ink}" ${halo}>input x</text>`
  for (let k = 0; k < 7; k++) {
    s += `<rect x="${b[k] + 1.5}" y="80" width="49" height="32" rx="5" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.4"></rect>`
    s += `<text x="${b[k] + 26}" y="100" text-anchor="middle" font-size="13" fill="${xv[k] === '1' ? accent : muted}" ${xv[k] === '1' ? 'font-weight="bold"' : ''} ${halo}>${xv[k]}</text>`
  }
  // state row: 8 cells (7 present states + the outcome), cell 1 tagged reset
  s += `<text x="8" y="146" font-size="12" fill="${ink}" ${halo}>state AB</text>`
  for (let k = 0; k < 7; k++) {
    s += `<rect x="${b[k] + 1.5}" y="124" width="49" height="36" rx="5" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.4"></rect>`
    s += `<text x="${b[k] + 26}" y="143" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${sv[k]}</text>`
  }
  s += `<text x="122" y="157" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>reset</text>`
  s += `<rect x="461.5" y="124" width="37" height="36" rx="5" fill="${accent2}" fill-opacity="0.04" stroke="${accent2}" stroke-width="1.4" stroke-dasharray="5 4"></rect>`
  s += `<text x="480" y="143" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${sv[7]}</text>`
  // output row: y = xB, firing cells tinted
  s += `<text x="8" y="191" font-size="12" fill="${ink}" ${halo}>output y = xB</text>`
  for (let k = 0; k < 7; k++) {
    if (yv[k] === '1') {
      s += `<rect x="${b[k] + 1.5}" y="172" width="49" height="32" rx="5" fill="${success}" fill-opacity="0.15" stroke="${success}" stroke-width="1.6"></rect>`
      s += `<text x="${b[k] + 26}" y="192" text-anchor="middle" font-size="13" font-weight="bold" fill="${success}" ${halo}>1</text>`
    } else {
      s += `<rect x="${b[k] + 1.5}" y="172" width="49" height="32" rx="5" fill="none" stroke="${muted}" stroke-width="1.2"></rect>`
      s += `<text x="${b[k] + 26}" y="192" text-anchor="middle" font-size="13" fill="${muted}" ${halo}>0</text>`
    }
  }
  // the worked-column note
  s += `<text x="97" y="224" font-size="11" fill="${ink}" ${halo}>column 3: state 01, x = 1 → y = 1, next state 11</text>`
  s += `</svg>`
  return s
}

export function dld62MintermMapsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  // rows AB in Gray order 00, 01, 11, 10; columns x = 0, 1
  const rows = ['00', '01', '11', '10']
  const maps: { mx: number; title: string; ones: number[][]; result: string; col: boolean }[] = [
    { mx: 14, title: 'A(t+1) = Σm(3,7)', ones: [[1, 1], [2, 1]], result: '= xB', col: false },
    { mx: 162, title: 'B(t+1) = Σm(1,3,5,7)', ones: [[0, 1], [1, 1], [2, 1], [3, 1]], result: '= x', col: true },
    { mx: 310, title: 'y = Σm(3,7)', ones: [[1, 1], [2, 1]], result: '= xB', col: false },
  ]
  let s = ''
  s += `<svg viewBox="0 0 420 166" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Three three-variable Karnaugh maps over A, B and x for the detector: A of t plus one equals Sigma m of 3 and 7, B of t plus one equals Sigma m of 1, 3, 5 and 7, and y equals Sigma m of 3 and 7, each with its chosen group">`
  for (const m of maps) {
    s += `<text x="${m.mx + 59}" y="20" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${m.title}</text>`
    s += `<text x="${m.mx + 24}" y="40" text-anchor="end" font-size="10" fill="${muted}" ${halo}>AB</text>`
    s += `<text x="${m.mx + 43}" y="40" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>x=0</text>`
    s += `<text x="${m.mx + 69}" y="40" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>x=1</text>`
    for (let r = 0; r < 4; r++) {
      s += `<text x="${m.mx + 24}" y="${57 + 22 * r + 4}" text-anchor="end" font-size="10.5" fill="${muted}" ${halo}>${rows[r]}</text>`
      for (let c = 0; c < 2; c++) {
        const isOne = m.ones.some(o => o[0] === r && o[1] === c)
        s += `<rect x="${m.mx + 30 + 26 * c}" y="${46 + 22 * r}" width="26" height="22" fill="${isOne ? accent : 'none'}" fill-opacity="${isOne ? 0.12 : 0}" stroke="${muted}" stroke-width="1"></rect>`
        s += `<text x="${m.mx + 43 + 26 * c}" y="${57 + 22 * r + 4}" text-anchor="middle" font-size="12" fill="${isOne ? accent : muted}" ${isOne ? 'font-weight="bold"' : ''} ${halo}>${isOne ? '1' : '0'}</text>`
      }
    }
    // the chosen group
    if (m.col) {
      s += `<rect x="${m.mx + 54}" y="44" width="30" height="92" rx="6" fill="none" stroke="${accent2}" stroke-width="1.8"></rect>`
    } else {
      s += `<rect x="${m.mx + 54}" y="66" width="30" height="48" rx="6" fill="none" stroke="${accent2}" stroke-width="1.8"></rect>`
    }
    s += `<text x="${m.mx + 59}" y="152" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${accent2}" ${halo}>${m.result}</text>`
  }
  s += `</svg>`
  return s
}

export const blocks62c: Block[] = [
  // ------------------------------------------------------------------ section 7
  { kind: 'heading', text: 'Mealy versus Moore: where the output lives' },
  { kind: 'para', text: 'The XOR machine of the previous section ended on the two-letter convention — name the input first, the flip-flop second, as in $J_A = K_A = x$. With it, the algebraic picture of analysis was complete: diagram, table, equations, input functions. One property, however, has been shared by every machine in this lesson, and it deserves its name before we close. Ask: where does the output listen? The double-1 detector’s output $y = xB$ is an AND of one state variable and one input. The output is computed from the present state AND the present input, combinationally, the instant the input arrives. That is the **Mealy** character. The alternative — the **Moore** character — lets the output be a function of the state alone. Whatever the input does, the output can change only when a clock edge moves the state. In the diagram, the difference is where the output lives. A Mealy output rides the edge, labelled $input/output$, exactly as our detector’s $1/1$ edges do. A Moore output sits inside the circle, beside the state’s name, because no incoming edge can alter it.' },
  { kind: 'terms', items: [
    { term: 'Mealy machine', def: 'a clocked sequential circuit whose output is a function of the present state and the inputs together; in the state diagram the output rides the edges, labelled input/output, and it can change the instant the input changes. In five-year-old words: the machine answers the very moment you press the button — the answer rides on the press itself.' },
    { term: 'Moore machine', def: 'a clocked sequential circuit whose output is a function of the present state alone; in the state diagram the output sits inside the state circle, and it changes only when a clock edge moves the state. In five-year-old words: the machine answers only when the clock lets it — one slow tick later, but steady and calm.' },
  ] },
  { kind: 'formula', name: 'Mealy and Moore outputs', latex: 'y_{\\mathrm{Mealy}} = f(\\text{state},\\ x) \\qquad y_{\\mathrm{Moore}} = f(\\text{state})', note: 'The input variable may appear in a Mealy output function. It can never appear in a Moore one. The Moore output answers one clock later, and that latency is the price of the input-free output.' },
  { kind: 'para', text: 'The two characters are not rival machines. They are two encodings of one behaviour, and the trade between them is worth watching by hand on our own detector. The idea of a re-encode: keep what the machine knows, change only how it announces. Now, the detector’s three reachable states already carry meanings. $00$ is “no 1 pending”. $01$ is “exactly one consecutive 1 seen”. $11$ is “a run of two or more”. Those meanings are facts about the state alone. A Moore machine may read its output straight off such a meaning, because the meaning IS the state. So we re-name the ladder $S_0, S_1, S_2$, keep the binary codes, and move the announcement from the edge into the circle.' },
  { kind: 'example', title: 'Illustration 3. Re-encode the double-1 detector as a Moore machine', steps: [
    'Take the meanings the detector’s states already carry: $00$ is the idle state (no 1 pending), $01$ is “one consecutive 1 seen”, $11$ is “a run of two or more”. Each is a fact about the state alone. No input is needed to read it off.',
    'So, give the meanings names and codes: $S_0 = 00$ idle, $S_1 = 01$ one 1 seen, $S_2 = 11$ run of two or more. The announcement the machine owes the world is “a run of two or more has happened”. That is true exactly in $S_2$ — so the Moore output is $y = 1$ in $S_2$ and $y = 0$ in $S_0$ and $S_1$.',
    'Now, with the codes kept as the pair $AB$, that output rule is a single product of state variables: $y = AB$ — one in $11$, zero in $00$ and $01$. No $x$ appears in it at all.',
    'Check the transition census against the detector’s own table: under $x = 1$ the rows read $00 \\to 01$, $01 \\to 11$, $11 \\to 11$, which is $S_0 \\to S_1$, $S_1 \\to S_2$, $S_2 \\to S_2$ (absorbing). Under $x = 0$ every row of the table returns to $00$, so every state returns to $S_0$.',
    'Hence the Moore re-encode is a three-state ladder — $S_0 \\xrightarrow{x=1} S_1 \\xrightarrow{x=1} S_2 \\xrightarrow{x=1} S_2$, with every $x = 0$ edge pointing home to $S_0$ — and its entire output section is one line: $y = AB$.'
  ], answer: 'Three states $S_0 = 00$, $S_1 = 01$, $S_2 = 11$ with output $y = AB$ (1 only in $S_2$); on $x = 1$: $S_0 \\to S_1 \\to S_2 \\to S_2$; on $x = 0$: every state to $S_0$.' },
  { kind: 'table', caption: 'The Moore re-encode of the double-1 detector — the output column no longer depends on x', head: ['Present state', 'Code $AB$', 'Next, $x=0$', 'Next, $x=1$', 'Output $y = AB$'], rows: [
    ['$S_0$ — idle', '00', '$S_0$', '$S_1$', '0'],
    ['$S_1$ — one 1 seen', '01', '$S_0$', '$S_2$', '0'],
    ['$S_2$ — run of two or more', '11', '$S_0$', '$S_2$', '1'],
  ] },
  { kind: 'para', text: 'Now run both machines on the same witness input $0,1,1,0,1,1,1$ from reset and watch the clock, not the table. The Mealy detector fires during the pulse. At pulse 3 — the second member of the first run — the machine stands in state 01 while $x = 1$, so $y = xB = 1$ during that very pulse. At pulses 6 and 7 the same product fires again, and the full output list is $0,0,1,0,0,1,1$. The Moore re-encode receives the same input and walks the same ladder — $S_0, S_0, S_1, S_2, S_0, S_1, S_2$, with the outcome cell holding $S_2$ — but its output can only speak when the state speaks. It enters $S_2$ at pulse 3’s clock edge, so its first 1 lands during pulse 4, one clock later. And pulse 4 carries $x = 0$! The announcement says “I have seen two consecutive 1s”, and it says it during the pulse after the fact, regardless of what that pulse carries. The full Moore list is $0,0,0,1,0,0,1$: the same pattern, slid one pulse to the right. The second run repeats the slide — the Mealy fires at pulses 6 and 7, the Moore answers at pulse 7, and its echo of pulse 7 would land one pulse beyond the witness window.' },
  { kind: 'figure', caption: 'Mealy versus Moore on the witness input $0,1,1,0,1,1,1$: the input $x$, the Mealy output $y = xB$ firing during the qualifying pulses, and the Moore output $y = AB$ firing one clock later. The amber arrows mark the one-clock slide in each run of 1s.', svg: dld62MealyMooreSvg() },
  { kind: 'para', text: 'Here is the quiet surprise that makes this re-encode worth performing by hand: with the natural codes $S_0 = 00$, $S_1 = 01$, $S_2 = 11$, the flip-flop wiring does not change at all. Push the Moore census through the detector’s own input functions. From $S_0$ with $x = 1$, $D_A = xB = 1 \\cdot 0 = 0$ and $D_B = x = 1$, so the next state is $01$ — which is $S_1$, exactly where the ladder must go. From $S_1$ with $x = 1$, $D_A = 1 \\cdot 1 = 1$ and $D_B = 1$, giving $11 = S_2$. From $S_2$ the same product holds the machine at $11$. The ladder the Mealy machine walked is, wire for wire, the ladder the Moore machine walks. On the maps this becomes a one-map edit. The first two maps — $A(t+1) = \\Sigma m(3,7)$ and $B(t+1) = \\Sigma m(1,3,5,7)$ — carry over untouched. Only the third map is replaced. The Mealy $y$ groups the pair at $m_3, m_7$ into $xB$. The Moore $y = AB$ instead fills the whole $AB = 11$ row, and a group that spans both $x$ columns eliminates $x$ — the algebraic signature of a Moore output. The bill arrives as one gate. The Mealy machine borrowed its announcement from the AND gate it already needed (one gate, two jobs). The Moore machine must build a second AND for $y = AB$. Cleaner timing is not free; here it costs exactly one gate.' },
  { kind: 'figure', caption: 'The detector’s three functions as 3-variable maps over $(A, B, x)$, rows $AB$ in Gray order: the chosen groups are the vertical pair at $m_3, m_7$ — read $xB$, appearing twice — and the four-cell $x = 1$ column — read $x$. A Moore re-encode keeps the first two maps and replaces only the third.', svg: dld62MintermMapsSvg() },
  { kind: 'table', caption: 'Mealy versus Moore, the census in one glance', head: ['', 'Mealy form', 'Moore form'], rows: [
    ['Where the output lives', 'on the edge, labelled $input/output$', 'inside the circle, beside the state'],
    ['The output function', '$y = xB$ — state AND input', '$y = AB$ — state only'],
    ['On the witness $0,1,1,0,1,1,1$', 'fires during the pulse: $0,0,1,0,0,1,1$', 'fires one clock later: $0,0,0,1,0,0,1$'],
    ['States for a behaviour', 'typically fewer states', 'may need an extra state to say what the edge said'],
    ['Timing character', 'tracks the raw input — can move mid-cycle', 'settles with the state — blind to input glitches'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Which form should you reach for?', text: 'Reach **Mealy** when states are the scarce resource. A Mealy edge label reacts to the input on the spot. So a Mealy machine typically needs fewer states than the Moore twin announcing the same behaviour — sometimes a whole state less, since the Moore machine must remember in a state what the Mealy says on the edge. Reach **Moore** when timing is the scarce resource. The output is a function of settled flip-flop outputs alone. So after the brief settling window it is stable for the rest of the clock cycle — glitch-free in exactly the sense a combinational function of the raw input can never be, because the input $x$ simply cannot appear in $y = AB$. The price is stated in one clock: a Moore machine always answers one pulse later than its Mealy twin. Our detector is a comfortable case — both forms fit in three states and two flip-flops, and the whole difference lands in one output gate. But the trade, states against a clean clock, is general.' },
  // ------------------------------------------------------------------ section 8
  { kind: 'heading', text: 'The trace craft: reading a timing chart column by column' },
  { kind: 'para', text: 'The state table is a census, the diagram is a map, the equations are algebra. And the timing chart is the machine unfolded in time. A chart is drawn in rows but read in columns. One row per signal (the input $x$, the state $AB$, the output $y$), one column per clock pulse, with the clock’s rising edges ruling the column boundaries. The state row always runs one cell longer than the input row. Why? The reason is mechanical. The first cell holds the reset state the machine wakes in. Every later state cell is the outcome of the pulse to its left. So the final cell — the outcome of the last pulse — has no pulse to its right, and still it must be drawn. Reading order is the whole craft: top to bottom within a column, then one column right. A chart read row by row is noise. The same chart read column by column is the machine thinking.' },
  { kind: 'algorithm', title: 'Reading a timing chart, column by column', lines: [
    { code: 'set the first state cell to the reset state (here 00)', note: 'the direct inputs of lesson 6.1 deliver this before any pulse' },
    { code: 'read column k: present state (state row) and input (input row)' },
    { code: 'write the output during the pulse: y = xB — present state AND present input' },
    { code: 'apply the clock edge: next state = the state-table row for (present state, input); write it into the next state cell' },
    { code: 'advance to column k + 1 and repeat until the input row ends', note: 'the leftover final state cell is the outcome of the last pulse — the state row runs one cell longer by design' },
  ], note: 'Every column is one lookup in the state table: a timing chart is just the table with time running left to right.' },
  { kind: 'figure', caption: 'The pinned witness trace: the input row $0,1,1,0,1,1,1$, the state row $00, 00, 01, 11, 00, 01, 11$ with the outcome cell $11$, and the output row $0,0,1,0,0,1,1$. Column 3 is tinted: state 01 with $x = 1$ fires $y = 1$ during the pulse and the edge delivers 11.', svg: dld62TraceSvg() },
  { kind: 'para', text: 'Here is the pinned witness trace, drawn to the ritual. The reset fills the first state cell with $00$. Column 1: state $00$, input $0$ — output $y = 0 \\cdot 0 = 0$, edge delivers $00$. Column 2: state $00$, input $1$ — $y = 1 \\cdot 0 = 0$, edge delivers $01$. Column 3: state $01$, input $1$ — $y = 1 \\cdot 1 = 1$. The first fire! And the edge delivers $11$. Column 4: state $11$, input $0$ — $y = 0$, and the edge resets to $00$. Columns 5, 6 and 7 walk the same ladder again, outputs $0, 1, 1$, ending in the absorbing $11$. Now read off the rows. The state cells spell $00, 00, 01, 11, 00, 01, 11$ with the outcome cell holding $11$. The output row spells $0,0,1,0,0,1,1$. Every engine-pinned value, reproduced by seven table lookups.' },
  { kind: 'para', text: 'This is the craft’s payoff. A witness trace is the cheapest proof of life a circuit can offer. The habit to build is deliberate. After any analysis — and after any design, as 6.4’s procedure will demand of you — pick a short input that exercises the interesting rows. Then drive the machine through it by hand. A good witness is lazy but thorough. Our $0,1,1,0,1,1,1$ contains a run of two 1s (to test the fire), a 0 (to test the reset), and a run of three (to test the absorbing self-loop). Three behaviours, seven pulses, no waste. Then compare against the machine itself. In practice this is what a simulator does at scale, and the waveform viewer it prints IS this chart. The engine behind this chapter certified the run-of-1s law the same way, exhaustively on all sixteen inputs of length four. And when your hand trace and the table disagree, you have not merely found a bug. You have localised it to one column, one lookup, one row.' },
  { kind: 'callout', tone: 'warn', title: 'The three classic trace errors', text: 'First, the off-by-one: applying the clock edge first, then reading the output from the new state — Moore eyes on a Mealy machine. On our witness that error predicts $0,0,0,1,0,0,1$, exactly the Moore strip, instead of the true Mealy $0,0,1,0,0,1,1$. If you “predict” the Moore list while tracing the Mealy machine, you have made this error — not found a discovery. Second, forgetting the input in the output: $y = xB$ is not $B$. During column 4 the state is $11$ (so $B = 1$), yet $y = 0$ because $x = 0$. Third, drawing the state row the same length as the input row. That silently deletes the outcome cell and loses the final state $11$. All three errors are caught by the same two checks. The state row runs one cell longer. And every column is exactly one lookup in the table.' },
  // ------------------------------------------------------------------ section 9
  { kind: 'heading', text: 'Four instruments, one machine — and the road to 6.3' },
  { kind: 'para', text: 'The **state table** is the ground truth. It is complete by construction. The census law of the opening section guarantees $2^m$ state rows crossed with $2^n$ input columns, so nothing the machine can do is missing from it. Every other instrument is translated from it and checked against it. It is also the artifact the next lesson consumes. State reduction and state assignment both begin life as operations on a table — exactly like our detector’s eight rows, with the unreachable 10 hiding inside them.' },
  { kind: 'para', text: 'The **state diagram** is the specification humans argue over. The table is complete but unreadable at a glance. The diagram shows the machine’s character in one look — the three-step ladder of our detector with its absorbing 11 and its universal reset edge, the closed 4-cycle of the XOR machine under $x = 1$, the dashed circle of the unreachable state. Two audits live naturally in the picture. Reachability: which states can never occur from reset? Component structure: does the machine split under some input? Before any gate is drawn in practice, it is this picture that a team reviews and signs.' },
  { kind: 'para', text: 'The **state equations** are the algebra: $A(t+1) = \\Sigma m(3,7) = xB$, $B(t+1) = \\Sigma m(1,3,5,7) = x$, $y = \\Sigma m(3,7) = xB$. Each next-state column of the table is read as a minterm list over $(A, B, x)$ — the same Σ-craft chapter 2 taught on truth tables, now with a clock ticking through it. The D flip-flop shortcut lives here. With D flip-flops the next-state columns ARE the excitation; no excitation table is required. The JK route of the XOR machine, $A(t+1) = x \\oplus A$ and $B(t+1) = A \\oplus B$, shows the honest detour through the characteristic equation when the shortcut is not available.' },
  { kind: 'para', text: 'The **flip-flop input functions** are the wiring as algebra — $D_A = xB$, $D_B = x$, or $J_A = K_A = x$, $J_B = K_B = A$ — named by the two-letter convention: input first, flip-flop second. They are the bridge instrument. Analysis reads them off a schematic and pushes them through the characteristic equations to get the table. Design, in 6.4, writes them down from the table and hands them to the gates. They are also how a re-encode gets checked. Pushing the Moore census of section 7 through $D_A = xB$, $D_B = x$ and finding the ladder intact was the proof that the re-wiring touches only the output gate.' },
  { kind: 'para', text: 'Where does all of this go? Straight into 6.3, because a state table is not a record. It is raw material. Two states whose table rows agree everywhere are equivalent, and equivalent states merge. State reduction is the search for such mergers. 6.3 will watch a six-state machine shrink to four and hand back a whole flip-flop (three flip-flops, $2^3 = 8$ slots, compressed to two, $2^2 = 4$). State assignment then asks which binary codes the surviving states should carry. A free choice? Anything but free — the choice is priced in gate literals. And 6.4 closes the circle by running the machinery forward: design, with analysis — this lesson — as its final audit step.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens', text: 'State-table completion is a repeat performer in the GATE exam’s Digital Logic section. Given a logic diagram, fill in the next-state and output columns. Given a state diagram, translate it into a table — and the reverse translation is asked too. Mealy-versus-Moore appears as output placement (edge label versus in-circle value) and as timing: which pulse fires the output, and what the Moore re-encode would print one clock later. Our witness $0,1,1,0,1,1,1$ with its two answers $0,0,1,0,0,1,1$ and $0,0,0,1,0,0,1$ is that drill in miniature. Flip-flop conversions from lesson 6.1 plus this lesson’s four instruments are, between them, most of the sequential-logic questions the exam asks.' },
  // ------------------------------------------------------------------ the quiz
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'In the double-1 detector ($D_A = xB$, $D_B = x$, $y = xB$), the present state is $01$ and the input is $x = 1$. What happens?', options: [
      'Next state $10$, output $y = 0$',
      'Next state $11$, output $y = 1$',
      'Next state $00$, output $y = 0$',
      'Next state $11$, output $y = 0$',
      'Next state $01$, output $y = 1$',
    ], answer: 1, explain: 'Substitute directly: $D_A = xB = 1 \\cdot 1 = 1$ and $D_B = x = 1$, so the edge delivers $11$. The output also fires during this very pulse, $y = xB = 1$ — the second consecutive 1. That is option 1. Option 0 is wrong twice over: $D_A = 1$ sends the machine to 11, not 10 — and 10 is unreachable from 00 anyway. Option 2 describes the $x = 0$ behaviour, which resets every state to 00 with $y = 0$. Option 3 gets the state right but the output wrong: a Mealy output sees the present input, so $y = 1$, not 0. Option 4 has the state hold at 01 — impossible under $x = 1$, because $D_B = x = 1$ forces $B$ to 1. Holding is the $x = 0$ story.' },
    { q: 'The witness input $0,1,1,0,1,1,1$ drives the Mealy detector to outputs $0,0,1,0,0,1,1$. What does the honest Moore re-encode ($S_0 = 00$, $S_1 = 01$, $S_2 = 11$, $y = AB$) output on the same input, cycle by cycle?', options: [
      '$0,0,1,0,0,1,1$ — identical, pulse for pulse',
      '$1,1,0,1,1,0,0$ — the complement',
      '$0,0,1,1,0,0,1$',
      '$0,0,0,1,0,0,1$ — the same pattern, one clock later',
      '$0,1,1,0,1,1,1$ — it echoes the input',
    ], answer: 3, explain: 'A Moore output depends on the state alone. The state changes only at a clock edge, so every fire slides one pulse to the right: the machine enters $S_2$ at pulse 3’s edge and announces $y = AB = 1$ during pulse 4, giving $0,0,0,1,0,0,1$ — option 3. Option 0 would require the output to see the input during the pulse — precisely the Mealy property the re-encode removes. Option 1 invents a complement: re-encoding changes the timing of an announcement, never its meaning. Option 2 is a near miss that fires a pulse too early on the first run — during pulse 3 the Moore machine is still in $S_1 = 01$, where $y = 0 \\cdot 1 = 0$. Option 4 mistakes the output for an echo of the input. The detector reports runs of two consecutive 1s, not the input itself.' },
    { q: 'The XOR machine has $J_A = K_A = x$ and $J_B = K_B = A$. With $x = 1$ held and the start state $00$, which cycle do the states trace?', options: [
      '$00 \\to 10 \\to 01 \\to 11 \\to 00$',
      '$00 \\to 01 \\to 10 \\to 11 \\to 00$',
      '$00 \\to 10 \\to 11 \\to 01 \\to 00$',
      '$00 \\to 01 \\to 11 \\to 10 \\to 00$',
      'Every state self-loops; nothing moves',
    ], answer: 0, explain: 'With $x = 1$, $A(t+1) = x \\oplus A$ flips $A$ every pulse, while $B(t+1) = A \\oplus B$ flips $B$ exactly when $A = 1$. From 00 the walk runs 10, then 01, then 11, then back to 00 — a reflected walk, the pinned 4-cycle, which is option 0. Options 1 and 3 are straight binary counts. They would need $B$ to answer to $x$ or to the clock, not to $A$. Option 2 swaps the middle hops: from 10 ($A = 1$, $B = 0$) the next state is 01 — $A$ flips back while $B$ flips — not 11. Option 4 confuses the machine with its own $x = 0$ behaviour. Under $x = 0$ only 00 and 01 self-loop (with 10 and 11 exchanging), and under $x = 1$ nothing holds, because $A$ toggles every pulse.' },
    { q: 'Expanded over the variables $(A, B, x)$, the detector’s next-state function $B(t+1) = x$ is which minterm list?', options: [
      '$\\Sigma m(3,7)$',
      '$\\Sigma m(2,3,6,7)$',
      '$\\Sigma m(1,3,5,7)$',
      '$\\Sigma m(0,2,4,6)$',
      '$\\Sigma m(1,5)$',
    ], answer: 2, explain: '$B(t+1) = x$ is 1 whenever $x = 1$, whatever $A$ and $B$ are — the four minterms with a 1 in the $x$ position: $(0,0,1) = m_1$, $(0,1,1) = m_3$, $(1,0,1) = m_5$, $(1,1,1) = m_7$, so $\\Sigma m(1,3,5,7)$ — option 2. Option 0 is $A(t+1) = xB$ (and also the output $y$): both of its 1s require $B = 1$. Option 1 is the function $B$ alone — state feedback that ignores the input entirely. Option 3 is $x′$, the complement column. Option 4 is $B′x$, which quietly drops the two states where $B = 1$ — exactly the states the detector’s fire depends on.' },
    { q: 'Which statement about state 10 of the double-1 detector is true?', options: [
      'It is reached from 00 by the input sequence 1, 0',
      'It is reached from 01 by a single input of 1',
      'It must be eliminated before the circuit can work',
      'In state 10 the detector outputs $y = 1$ whenever $x = 1$',
      'From reset it can never occur, so its table rows may be treated as synthesis don’t-cares — provided a reset to 00 is guaranteed',
    ], answer: 4, explain: 'The reachability census from reset 00 pins the reachable set at exactly $\\{00, 01, 11\\}$. State 10 never occurs, so its rows are free for a minimizer — the classic synthesis don’t-care, conditional on the reset being real. That is option 4. Option 0 fails on the walk: 00 with $x = 1$ goes to 01, and 01 with $x = 0$ returns to 00 — no route enters 10. Option 1 names the detect edge itself: 01 with $x = 1$ goes to 11, not 10. Option 2 overstates the case: the wired circuit works perfectly with 10 sitting unvisited in its table. An unreachable state is harmless, never a fault. Option 3 mis-evaluates the output: $y = xB$ and $B = 0$ in state 10, so $y = 0$ there — the wired row sends 10 with $x = 1$ to 01 with $y = 0$.' },
  ] },
  // ------------------------------------------------------------------ exercises
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Drive the double-1 detector from reset $00$ with the witness input $0,1,1,0,1,1,1$. List the state present during each pulse, the output during each pulse, and the state after the final pulse.', solution: [
        'Take the reset: before any pulse the machine sits in $00$, and that value fills the first state cell.',
        'So, pulse 1 finds state $00$ with $x = 0$: $y = xB = 0 \\cdot 0 = 0$, and a 0 sends every state to $00$ — the next state cell also reads $00$.',
        'Now, pulse 2 finds $00$ with $x = 1$: $y = 1 \\cdot 0 = 0$, next state $01$. Pulse 3 finds $01$ with $x = 1$: $y = 1 \\cdot 1 = 1$ — the first fire, during the pulse — and the edge delivers $11$.',
        'Check pulse 4: state $11$ with $x = 0$ gives $y = 0$ and resets to $00$; pulses 5, 6, 7 then walk $00 \\to 01 \\to 11 \\to 11$ with outputs $0, 1, 1$.',
        'Hence the state cells read $00, 00, 01, 11, 00, 01, 11$ across the pulses, the outputs read $0,0,1,0,0,1,1$, and the outcome cell after pulse 7 holds $11$.'
      ], answer: 'Present states during the pulses: $00, 00, 01, 11, 00, 01, 11$; outputs $0,0,1,0,0,1,1$; after pulse 7 the state is $11$ — the full state list $00, 00, 01, 11, 00, 01, 11, 11$ including reset.', figures: [
        { caption: 'The witness trace: input row, state row, output row — $y$ fires on the second and later pulses of each run of 1s.', svg: dld62TraceSvg() },
      ] },
      { q: 'Use the run-of-1s law to predict the detector’s output on the input $1,1,1,1$ from reset, then confirm every pulse against the state table.', solution: [
        'Take the law: $y = 1$ exactly on the second and every later member of a run of consecutive 1s — the engine checked it on all sixteen inputs of length four.',
        'So, the input $1,1,1,1$ is a single run of length four: the law predicts $y = 0,1,1,1$ — quiet on the first 1, firing on the second, third and fourth.',
        'Now, confirm from the table: pulse 1 finds $00$ with $x = 1$ — next state $01$, $y = 0$; pulse 2 finds $01$ with $x = 1$ — next state $11$, $y = 1$.',
        'Check pulse 3: state $11$ is absorbing under $x = 1$ — next state $11$ again, $y = 1$; pulse 4 repeats the same row, $11 \\to 11$ with $y = 1$.',
        'Hence table and law agree: $y = 0,1,1,1$, with the state list $00, 01, 11, 11, 11$.'
      ], answer: '$y = 0,1,1,1$; the states walk $00 \\to 01 \\to 11 \\to 11 \\to 11$.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Drive the Moore re-encode ($S_0 = 00$, $S_1 = 01$, $S_2 = 11$, output $y = AB$) with the same witness input $0,1,1,0,1,1,1$. List the output during each pulse and compare with the Mealy detector.', solution: [
        'Take the reset state $S_0 = 00$: its Moore output is $y = AB = 0 \\cdot 0 = 0$, announced during every pulse the machine spends there.',
        'So, pulses 1 and 2: the machine sits in $S_0$ with outputs $0, 0$; pulse 2’s edge moves it to $S_1 = 01$, where $y = 0 \\cdot 1 = 0$.',
        'Now, pulse 3: state $S_1$ with $x = 1$ — the second consecutive 1 — yet $y = AB = 0$ still, because the Moore output cannot see $x$; the edge delivers $S_2 = 11$.',
        'Check pulse 4: state $S_2$, so $y = 1 \\cdot 1 = 1$ — the fire lands during pulse 4, one clock after the Mealy fire at pulse 3, and pulse 4 carries $x = 0$. That same $x = 0$ edge then resets the machine to $S_0$.',
        'Hence pulses 5, 6, 7 walk $S_0 \\to S_1 \\to S_2 \\to S_2$ with outputs $0, 0, 1$, giving the full Moore list $0,0,0,1,0,0,1$ — the Mealy list $0,0,1,0,0,1,1$ slid one pulse later.'
      ], answer: 'Moore outputs $0,0,0,1,0,0,1$ — the Mealy pattern $0,0,1,0,0,1,1$ arriving one clock later.', figures: [
        { caption: 'The two timelines aligned: the Mealy fire during each qualifying pulse, the Moore fire one clock after it.', svg: dld62MealyMooreSvg() },
      ] },
      { q: 'Draw 3-variable maps over $(A, B, x)$ for $A(t+1) = \\Sigma m(3,7)$, $B(t+1) = \\Sigma m(1,3,5,7)$ and $y = \\Sigma m(3,7)$; choose the minimal groups and read off the simplified functions.', solution: [
        'Take the frame: rows $AB$ in Gray order $00, 01, 11, 10$; columns $x = 0, 1$; a cell’s address over $(A, B, x)$ is its minterm index.',
        'So, place the 1s: $A(t+1)$ gets $m_3$ at $(AB, x) = (01, 1)$ and $m_7$ at $(11, 1)$; $B(t+1)$ gets the entire $x = 1$ column, all four minterms $m_1, m_3, m_5, m_7$. $y$ repeats the $A(t+1)$ pair.',
        'Now, group on the first map: the two 1s sit vertically adjacent in the $x = 1$ column across rows $01$ and $11$; the pair holds $x = 1$ and $B = 1$ while $A$ varies — read $xB$.',
        'Check the second map: the four-cell column spans all four rows, so both $A$ and $B$ drop out — read $x$, a one-literal next-state function.',
        'Hence $A(t+1) = xB$, $B(t+1) = x$ and $y = xB$ — the wired equations of the detector, recovered by pure map reading: chapter 3’s craft applied to a table with a clock on it.'
      ], answer: '$A(t+1) = xB$, $B(t+1) = x$, $y = xB$ — one vertical pair (twice) and one full column.', figures: [
        { caption: 'The three maps with the chosen groups: the pair at $m_3, m_7$ reading $xB$ on the A and y maps, and the four-cell $x = 1$ column reading $x$.', svg: dld62MintermMapsSvg() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'State 10 of the detector is unreachable from reset. (a) What does the wired circuit do from 10 under each input? (b) Why may a synthesizer treat those two table rows as don’t-cares, and what is the licence’s condition?', solution: [
        'Take the wired equations $D_A = xB$, $D_B = x$, $y = xB$ and evaluate them from the present state $AB = 10$.',
        'So, with $x = 0$: $D_A = 0 \\cdot 0 = 0$ and $D_B = 0$ — next state $00$ with $y = 0$, one clean-up pulse and the machine rejoins the ladder. With $x = 1$: $D_A = 1 \\cdot 0 = 0$ and $D_B = 1$ — next state $01$ ($S_1$), again with $y = 0$.',
        'Now, observe: both destinations, $00$ and $01$, lie inside the reachable set $\\{00, 01, 11\\}$. Even a bad wake-up in 10 rejoins the working machine in a single pulse, so the wired circuit self-recovers.',
        'Check the licence: the reachability census is taken from reset $00$ and pins the reachable set at exactly $\\{00, 01, 11\\}$; rows the machine can never visit impose no behaviour, so a minimizer may resolve them however it likes — chapter 3.4’s don’t-care craft, now earned by reachability rather than granted by a specification.',
        'Hence (a) from 10: $x = 0 \\to 00$ with $y = 0$, $x = 1 \\to 01$ with $y = 0$; (b) the rows are synthesis don’t-cares provided a reset to $00$ is genuinely guaranteed through the direct inputs — and 6.4 will ask exactly this question about a counter’s unused states.'
      ], answer: 'From 10 the wired machine goes to $00$ (when $x = 0$) or $01$ (when $x = 1$), both with $y = 0$; the rows are don’t-cares for synthesis as long as the reset to 00 is guaranteed.' },
      { q: 'The XOR machine has $J_A = K_A = x$ and $J_B = K_B = A$. Hold $x = 1$ and start from $00$: show that the machine walks a closed four-state cycle, then say where $x = 0$ sends each of the four states.', solution: [
        'Take the characteristic-equation route: with $J_A = K_A = x = 1$, flip-flop $A$ toggles every pulse, $A(t+1) = x \\oplus A$; with $J_B = K_B = A$, flip-flop $B$ toggles exactly when $A = 1$, so $B(t+1) = A \\oplus B$.',
        'So, from $00$: pulse 1 flips $A$ and holds $B$ (for $A$ was 0) — the state becomes $10$. Pulse 2 flips $A$ back and flips $B$ (for $A$ was 1) — the state becomes $01$.',
        'Now, pulse 3 flips $A$ and holds $B$ — $11$; pulse 4 flips both — $00$: the cycle closes after four pulses as $00 \\to 10 \\to 01 \\to 11 \\to 00$, a reflected walk, not a binary count.',
        'Check $x = 0$: now $A$ holds, since $A(t+1) = 0 \\oplus A = A$, while $B$ still answers to $A$: from $00$ and from $01$ (where $A = 0$) the machine self-loops; from $10$ and $11$ (where $A = 1$) the pair exchanges, $10 \\leftrightarrow 11$.',
        'Hence under $x = 1$ the graph is one closed 4-cycle $00 \\to 10 \\to 01 \\to 11 \\to 00$; under $x = 0$ it splits into two self-loops ($00$, $01$) and one exchanging pair ($10 \\leftrightarrow 11$) — two components.'
      ], answer: 'Under $x = 1$: the closed cycle $00 \\to 10 \\to 01 \\to 11 \\to 00$; under $x = 0$: self-loops on $00$ and $01$, with $10$ and $11$ exchanging.' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 6.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson62: Lesson = {
  id: 'dld-analysis-sequential-circuits',
  number: '6.2',
  title: 'Analysis of Clocked Sequential Circuits',
  concepts: ['analysis as design run backwards: the four instruments', 'the double-1 detector flagship DA=xB, DB=x, y=xB and its 8-row state table', 'the state diagram with input/output edge labels and the Mealy reading', 'state equations as minterm censuses over (A,B,x)', 'the XOR machine JA=KA=x, JB=KB=A: A(t+1) = x XOR A', 'the two-letter flip-flop input function convention', 'Mealy versus Moore: the 3-state re-encode and the one-clock shift', 'unreachable states as synthesis don’t-cares'],
  objectives: ['state the census law: m flip-flops give 2^m state rows and n inputs give 2^n columns', 'derive the detector state table on all 8 rows and read its run-of-1s law', 'translate both ways between state table, state diagram and state equations', 'analyse a JK machine: substitute its input functions into the characteristic equation', 're-encode a Mealy detector as a Moore machine and predict the one-clock output shift', 'identify unreachable states and say when their rows are don’t-cares'],
  prerequisites: ['dld-flip-flops-triggering', 'dld-canonical-standard-forms', 'dld-map-method-two-three-vars'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-nptel-seq'],
  blocks: [...blocks62a, ...blocks62b, ...blocks62c],
}
