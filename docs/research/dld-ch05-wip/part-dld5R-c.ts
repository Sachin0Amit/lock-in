// ---------------------------------------------------------------------------
// Seat 5.R — part C (arc sections 5-6 + quiz + exercises): the spaced-
// repetition guidance (the two forgettables vs the keepers, the quiz +
// self-test schedule, the GATE honesty), the doorstep close to ch.6
// 'Sequential Logic', the quiz (key V-DLD5R = [4, 2, 1, 3, 0]) and the
// ten-question R1-R10 whole-unit self-test (L1 x3, L2 x4, L3 x3) with four
// solution figures.
// CS RUN 26 whole-chapter swarm — staged sub-deliverable (v9.1 law).
// Builder registry: this part DEFINES dld5RBcdTracePanelSvg() and
// dld5RC2TreeSvg(); it may CALL dld52DataWordStripSvg() and
// dld52ResidualPanelSvg() (defined in seat 5.2's part files, same module
// after assembly — hoisted, callable). Parts a/b define dld5RConceptMapSvg,
// dld5RCensusBarSvg. No HTML entities in RichText.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'


export function dld5RBcdTracePanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 680 332" role="img" aria-label="The BCD trace of 47 plus 35 re-walked in two stage panels: stage one adds 7 plus 5 giving the raw sum 1100, the detector fires on Z8Z4, adding 0110 corrects to digit 0010 with carry 1; stage two adds 4 plus 3 plus 1 giving 1000, the detector stays silent and digit 8 passes through; verdict 82.">`
  s += `<text x="340" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>47 + 35 = 82 — the BCD trace re-walked, stage by stage</text>`
  // stage 1 panel: correction fires (accent2 = the correcting stage)
  s += `<rect x="20" y="46" width="310" height="200" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.5"></rect>`
  s += `<text x="175" y="72" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>stage 1 — the ones: 7 + 5 + 0</text>`
  s += `<text x="175" y="98" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>raw sum: 1100₂ = 12</text>`
  s += `<text x="175" y="124" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>detector: C = 0 + 1·1 + 1·0 = 1 — fires</text>`
  s += `<text x="175" y="150" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>correct: 1100 + 0110 = 1 0010</text>`
  s += `<text x="175" y="176" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>digit 0010 (2), carry 1</text>`
  s += `<text x="175" y="200" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the +6 patches the 10..15 gap</text>`
  // the carry walks from stage 1 into stage 2
  s += `<line x1="331" y1="176" x2="342" y2="176" stroke="${muted}" stroke-width="1.6"></line>`
  s += `<polygon points="348,176 340,172 340,180" fill="${muted}"></polygon>`
  // stage 2 panel: detector silent (success = the pass-through stage)
  s += `<rect x="350" y="46" width="310" height="200" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<text x="505" y="72" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>stage 2 — the tens: 4 + 3 + 1</text>`
  s += `<text x="505" y="98" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>raw sum: 1000₂ = 8</text>`
  s += `<text x="505" y="124" text-anchor="middle" font-size="12.5" fill="${success}" ${halo}>detector: C = 0 + 1·0 + 1·0 = 0 — silent</text>`
  s += `<text x="505" y="150" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>no correction: + 0000 (passes through)</text>`
  s += `<text x="505" y="176" text-anchor="middle" font-size="12.5" fill="${success}" ${halo}>digit 1000 (8), carry 0</text>`
  s += `<text x="505" y="200" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>8 ≤ 9 — already a legal digit</text>`
  s += `<text x="340" y="288" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>verdict: tens 8, ones 2 → 82 — the correction rule did the decimal work</text>`
  s += `</svg>`
  return s
}

export function dld5RC2TreeSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 720 344" role="img" aria-label="The carry-expansion tree for C2: three routes OR-joined into C2 = G1 + P1G0 + P1P0C0. Route one, a carry generated at position 1, the term G1. Route two, a carry generated at position 0 and propagated through position 1, the term P1G0. Route three, a carry carried in from C0 and propagated through both positions, the term P1P0C0.">`
  s += `<text x="360" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>C₂ = G₁ + P₁G₀ + P₁P₀C₀ — the three routes</text>`
  s += `<text x="360" y="44" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>G — generate: a carry is born here · P — propagate: a carry walks through here</text>`
  // route 1: born at 1, no walk
  s += `<text x="24" y="104" font-size="12" fill="${muted}" ${halo}>route 1 — born at 1</text>`
  s += `<rect x="170" y="83" width="64" height="34" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.4"></rect>`
  s += `<text x="202" y="105" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>G₁</text>`
  s += `<line x1="234" y1="100" x2="572" y2="100" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<polygon points="580,100 572,96 572,104" fill="${accent2}"></polygon>`
  s += `<text x="403" y="92" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the term is G₁ itself — no walk needed</text>`
  // route 2: born at 0, walked through 1
  s += `<text x="24" y="188" font-size="12" fill="${muted}" ${halo}>route 2 — born at 0</text>`
  s += `<rect x="150" y="167" width="64" height="34" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.4"></rect>`
  s += `<text x="182" y="189" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>G₀</text>`
  s += `<line x1="214" y1="184" x2="238" y2="184" stroke="${accent2}" stroke-width="1.5"></line>`
  s += `<polygon points="244,184 236,180 236,188" fill="${accent2}"></polygon>`
  s += `<rect x="246" y="167" width="96" height="34" rx="6" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.4"></rect>`
  s += `<text x="294" y="189" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>walk P₁</text>`
  s += `<line x1="342" y1="184" x2="572" y2="184" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<polygon points="580,184 572,180 572,188" fill="${accent2}"></polygon>`
  s += `<text x="457" y="176" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>gated by P₁ — the product P₁G₀</text>`
  // route 3: carried in from C0, walked twice
  s += `<text x="24" y="272" font-size="12" fill="${muted}" ${halo}>route 3 — carried in</text>`
  s += `<rect x="160" y="251" width="64" height="34" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.4"></rect>`
  s += `<text x="192" y="273" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>C₀</text>`
  s += `<line x1="224" y1="268" x2="244" y2="268" stroke="${accent2}" stroke-width="1.5"></line>`
  s += `<polygon points="250,268 242,264 242,272" fill="${accent2}"></polygon>`
  s += `<rect x="254" y="251" width="86" height="34" rx="6" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.4"></rect>`
  s += `<text x="297" y="273" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>walk P₀</text>`
  s += `<line x1="340" y1="268" x2="362" y2="268" stroke="${accent2}" stroke-width="1.5"></line>`
  s += `<polygon points="368,268 360,264 360,272" fill="${accent2}"></polygon>`
  s += `<rect x="370" y="251" width="86" height="34" rx="6" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.4"></rect>`
  s += `<text x="413" y="273" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>walk P₁</text>`
  s += `<line x1="456" y1="268" x2="572" y2="268" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<polygon points="580,268 572,264 572,272" fill="${accent2}"></polygon>`
  s += `<text x="514" y="300" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>walked twice — the product P₁P₀C₀</text>`
  // the OR join and the result
  s += `<rect x="580" y="83" width="70" height="202" rx="10" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.6"></rect>`
  s += `<text x="615" y="186" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>OR</text>`
  s += `<text x="615" y="204" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>join</text>`
  s += `<line x1="650" y1="184" x2="670" y2="184" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<polygon points="678,184 670,180 670,188" fill="${ink}"></polygon>`
  s += `<text x="688" y="189" font-size="14" fill="${ink}" ${halo}>C₂</text>`
  s += `<text x="360" y="326" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>three routes, OR-joined: born at 1, or born at 0 and walked, or carried in and walked twice</text>`
  s += `</svg>`
  return s
}

export const blocks5Rc: Block[] = [
  { kind: 'heading', text: 'Spaced repetition: what to re-practise this week' },
  { kind: 'para', text: "A review owes you one honest forecast: nothing in this unit decays at the same rate. The **keepers** are the census-shaped laws — the one-hot census of 5.1 (a decoder lights exactly one line per row, $D_i = m_i$ on 8/8 rows) and the product-term census of 5.4 and 5.5 (the PLA pair runs on exactly 4 shared terms; every carry expansion is a sum of born-and-walked routes). They stay with you because they are single-glance sentences with engine receipts. The **forgettables** are different in kind: both are procedures, with private notations and ordered steps, and a procedure decays fastest of all. The residual-method drill of 5.2 — write the truth-table column as the data word $[1,1,0,1,0,0,1,0]$, then demote $z$ and read the residual lines $[1, z, 0, z′]$ — and the BCD correction traces of 5.3 — $47 + 35 = 82$ and $59 + 78 = 137$, detector, +0110, carry walking stage to stage — are the two skills this unit taught that Friday will take first. Schedule them, not the keepers." },
  { kind: 'para', text: "Why those two, and not something else? Because they are the unit's only multi-step procedures that must run under pressure with no intermediate receipt until the last line lands. A residual word is wrong if any of the four two-row columns is misread, and nothing announces which one; a BCD trace is wrong if one detector term is dropped, and the wrong answer still looks plausible — 80 is one lost carry away from 82. So let the quiz and the self-test below do the scheduling. Do the quiz **today**, while the unit is warm: five items, five options, the five seats' centres. Take the ten-question self-test R1-R10 **in three days**, cold, exactly as the discipline above prescribes — no peeking at the worked chains until your ten verdicts are written. **A week from now**, re-drill only the two forgettables: rebuild the data word and the residual word for $f = \\Sigma m(0,1,3,6)$ from a blank table, and re-run both BCD traces digit by digit. The keepers will keep themselves; the procedures need the appointments." },
  { kind: 'para', text: "And one honest note before the close, because it is the note the GATE paper writes for you: the examination loves exactly the two forgettables. The recurring shapes from this unit are the size-law question — which mux realizes a function of $n + 1$ variables, and how many data lines does that save — and the correction-rule question — state $C = K + Z_8Z_4 + Z_8Z_2$, then run a digit-serial trace. Both are procedure questions in different clothes, and both are answered by drills this section has already scheduled. The census questions — how many outputs a 3-to-8 decoder lights, how many product terms the PLA pair shares — are one-glance arithmetic the keepers cover on their own. Practise what decays, keep what stays, and the unit holds for as long as you need it." },
  { kind: 'heading', text: 'The doorstep to chapter 6: circuits that remember' },
  { kind: 'para', text: "Stand on the doorstep and look back once, because the whole unit is visible from here. Everything it shipped — the decoder's one-hot rails, the priority encoder's judgement, the mux's data words, the comparator's deferral ladder, the BCD adder's correction fabric, the ROM's stored census, the PLA's shared terms, the look-ahead's three flat levels — shares one constitutional limit: it is all **combinational**. Every circuit in the census computes its output from its present inputs alone, instantly, and holds no opinion about anything that happened a moment earlier; change the inputs and the past is erased without trace. Even the ROM's memory is the frozen-table sense only — a permanent data word selected by an address, not a recollection. Chapter 6, 'Sequential Logic', crosses the one line this unit never could: it adds the latch and the flip-flop, devices whose output depends on what they remember as well as on what they see, and builds from them machines with state. When it does, this unit's census becomes the new world's parts list: the next-state logic and the output logic of a finite-state machine are exactly such combinational compositions — decoders, muxes, adders, ROMs — feeding and fed by flip-flops. The circuits that forget have one week left to be the whole story." },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'Read an 8-to-1 multiplexer structurally: strip the packaging, and its AND bank restricted to the select lines IS —', options: ['a bank of half adders, one per data line, summing the inputs', 'a priority encoder running backwards, highest index first', 'a look-ahead carry generator spread across the selects', 'a read-only memory whose stored words arrive on the data lines', 'a 3-to-8 decoder — one AND per minterm of the selects — with the OR collector already wired in'], answer: 4, explain: 'The pinned identity from 5.2: inside the mux, the AND bank restricted to the selects regenerates every minterm $m_i$ — 5.1\'s 3-to-8, one-hot on 8/8 rows — and the output OR is factory-installed, which is why a mux is exactly a decoder with the collector included and why a data word realizes any function ($Y = \\Sigma I_i m_i$). Option 0: half adders compute sums and carries, not minterms — no arithmetic lives in the AND bank. Option 1: the priority encoder runs the other way — many input lines in, one binary index out — and exists to repair what plain encoders cannot do; it generates no minterms. Option 2: the look-ahead carry generator of 5.5 expands carries from generate/propagate pairs — a different algebra entirely. Option 3: the ROM comparison is real but inverted — a ROM is a mux with the data word made permanent, and that word is stored in the array, not carried on the data pins.' },
    { q: 'The residual method\'s size law: a function of $n+1$ variables needs only —', options: ['a $2^{n+1}$-to-1 mux, with the full truth-table column wired to the data lines', 'a $2^{n+1}$-to-1 mux, with residuals on the data lines', 'a $2^n$-to-1 mux — $n$ variables on the selects, the last variable riding the data lines as one of $0$, $1$, $z$, $z′$', 'a $2^n$-to-1 mux, with the full column of $2^{n+1}$ bits on the data lines', 'no mux at all — three-variable functions force a ROM or PLA purchase'], answer: 2, explain: 'The pinned size law: $n + 1$ variables fit a $2^n$-to-1 mux with the leftover variable riding the data lines, drawn from the four one-variable functions $\\{0, 1, z, z′\\}$ — the pinned witnesses put three variables on a 4-to-1 with the words $[1, z, 0, z′]$ and $[z, z, z, z′]$. Option 0 is the constants method — correct behaviour, but it pays $2^{n+1}$ data lines, exactly the doubling the residual method hands back. Option 1 keeps the oversized mux AND the residuals — doubly wrong, since the residuals only save when the half-sized part replaces the full-column wiring. Option 3 is a wiring impossibility: a $2^n$-to-1 mux owns exactly $2^n$ data pins, and the full column holds $2^{n+1}$ bits — it will not fit. Option 4 is defeated by the realization law itself: any $n$-variable function fits a $2^n$-to-1 mux outright, and the residual trick stretches it one variable further without any new purchase.' },
    { q: 'The BCD adder\'s correction detector — engine-verified faithful on all 200 valid rows — is:', options: ['$C = Z_8Z_4 + Z_4Z_2 + Z_8Z_2$ — any two of the three upper sum bits', '$C = K + Z_8Z_4 + Z_8Z_2$ — fires exactly when the raw sum reaches ten', '$C = K$ alone — correct only when the top adder carries', '$C = Z_8 + Z_4 + Z_2$ — any single upper sum bit', '$C$ = the bottom adder\'s carry-out'], answer: 1, explain: 'The pinned rule: $C = K + Z_8Z_4 + Z_8Z_2$, faithful against $s \\ge 10$ on all 200 valid rows — $K$ sweeps the $16..19$ band, $Z_8Z_4$ catches $1010$ and $1011$, and $Z_8Z_2$ sweeps $1100..1111$. Option 0\'s invented $Z_4Z_2$ term fires on $6 = 0110$ — a legal digit that must pass through untouched; only $Z_8$-gated products are safe, because every invalid pattern carries $Z_8 = 1$. Option 2 misses the entire $10..15$ band — $7 + 5 = 12$ carries nothing yet must correct. Option 3 fires on 8 and 9, both legal digits. Option 4 reads the effect at the wrong port: the bottom adder\'s carry-out duplicates $C$ on valid rows (the design ignores it for exactly that reason), but it is an output of the correction, not the detector that commands it.' },
    { q: 'The honest one-sentence reading of 5.4\'s ROM is:', options: ['a hand-minimized gate network, transplanted from a Karnaugh map', 'a programmable AND plane whose product terms are shared between outputs', 'an 8-to-1 mux whose data word can be rewritten at run time', 'a permanent data word per address — the decoder-with-collector skeleton with the word stored, not wired', 'a sequential circuit that remembers the last address it was asked'], answer: 3, explain: 'The ROM stores one fixed word per minterm address — the flagship\'s census runs $000 \\to 0000$ through $111 \\to 1001$ — permanent at manufacture: it is the mux of 5.2 with the data word made permanent, the same AND-OR skeleton with 32 stored cells behind 3 address lines. Option 0 is the chapter 3-4 hand route the ROM replaces — no map is ever consulted, because the table IS the part. Option 1 describes the PLA, the very next fabric: its AND plane holds only the chosen, shared product terms (the 4-term flagship pair), where the ROM decodes every minterm with nothing shared. Option 2 is half right and half fatal: the ROM really is the mux reading — but the word is permanent, and rewrite-at-run-time memory is chapter 6\'s business, not this part\'s. Option 4: the ROM is combinational to the core — it forgets the instant the address changes; nothing persists between reads.' },
    { q: 'The two-currency cost law that closed 5.5 prices a board-level build in:', options: ['packages and external wires — the count and type of parts you buy, plus the wires joining them; internal gates are already paid for inside the package', 'raw gate equivalents — every internal gate counted as if hand-built', 'packages alone — the wires between packages ride free', 'literal count — the map-method census of chapter 3', 'propagation delay alone — the cheapest build is the fastest build'], answer: 0, explain: 'The pinned law: once several gates share one package, the price stops being the gate count and becomes two currencies — the number and type of packages you buy, plus the external wires running between them; the factory\'s internal wiring costs the board nothing. Option 1 double-bills: a 74283\'s internal gates were purchased once, with the package. Option 2 forgets the second currency — external wires bill in pins, board space and assembly, which is why the shared-select quad mux and the one-package BCD adder won their builds by deleting wires. Option 3 prices hand-built SOP networks (the 30-vs-40 literal census of 5.1\'s covers); inside a package, that census is the factory\'s business, not the buyer\'s. Option 4 confuses a constraint with a currency: delay is checked (the ripple-vs-look-ahead level count), not paid — a build can be cheap and slow, or fast and wire-hungry.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'R1 (5.1). Walk the 3-to-8 decoder on inputs 101: which output is high, what is the one-hot word, and why does the one-hot census hold on all 8 rows?', solution: [
        'Take the inputs as a place-value number with weights 4-2-1: inputs 101 read $4(1) + 2(0) + 1(1) = 5$ — the selects spell the index 5.',
        'So exactly one output gate — the one whose AND reads the minterm $m_5$ — is satisfied, and the output word, read $D_7$ down to $D_0$, is 00000100: $D_5$ high, all seven others low.',
        'Now the census itself: each output AND gate reads one minterm of the three inputs, and on any input pattern exactly one minterm is satisfied — the one that spells the pattern — so exactly one output opens per row; the engine verified $D_i = m_i$ on 8/8 rows, one hot line per row, never zero and never two.',
        'Check the polarity mirror: the NAND-built one-cold reading of the same inputs 101 gives 11111011 — $D_5$ low, every other line high — the same information on inverted rails.',
        'Hence inputs 101 light $D_5$, the one-hot word is 00000100, and the census holds because minterms partition the input space: every pattern belongs to exactly one of them.',
      ], answer: 'Inputs 101 spell index 5: $D_5$ high, one-hot word 00000100 (one-cold mirror 11111011); $D_i = m_i$ on 8/8 rows.' },
      { q: 'R2 (5.1). Two inputs of the 4-to-2 priority encoder are high at once, $D_2$ and $D_0$. Walk the priority rule to the output code and the valid bit.', solution: [
        "Take the shipped equations — $x_1 = D_2 + D_3$, $x_0 = D_3 + D_1 \\cdot D_2'$, $V = D_0 + D_1 + D_2 + D_3$, engine-verified on all 16 input rows — and the law they enforce: the highest high index wins.",
        "So with $D_2 = 1$, $D_0 = 1$, $D_1 = D_3 = 0$: $x_1 = 1 + 0 = 1$ and $x_0 = 0 + 1 \\cdot 0 = 0$ — the output code is $x_1x_0 = 10$, the binary of 2.",
        "Now find where $D_0$'s vote went: $D_0$ appears in no index equation at all — its only appearance is inside $V$. The higher index 2 decided both code bits, so $D_0$ is simply never consulted: swallowed.",
        "Check the sibling witness: $D_2$ and $D_1$ high together also give $x_1x_0 = 10$ with $V = 1$ — $D_1$'s claim is strangled by the $D_2'$ guard in $x_0$'s second term, the same law one level up.",
        "Hence $D_2 + D_0 \\to x_1x_0 = 10$, $V = 1 + 0 + 1 + 0 = 1$ — the pinned witness row: higher index wins, and $V$ certifies that some input is high at all.",
      ], answer: "$x_1x_0 = 10$, $V = 1$ — index 2 wins, $D_0$ swallowed." },
      { q: 'R3 (5.2). Rebuild the 8-to-1 data word for $f = \\Sigma m(0,1,3,6)$ from a cold truth table, and state the wiring that realizes $f$.', figures: [{ caption: 'Review strip — the 8-to-1 realization re-drawn: the eight data lines $I_0..I_7$, each labelled with its minterm guard $m_i$, carry the data word $[1,1,0,1,0,0,1,0]$ with the four 1-carrying lines highlighted; the selects $x$, $y$, $z$ spell the row index at weights 4, 2, 1, so $Y = f$ on every row.', svg: dld52DataWordStripSvg() }], solution: [
        'Take the $\\Sigma$-list as a promise about a column: eight rows, 000 through 111, with $f = 1$ exactly on rows 0, 1, 3 and 6.',
        'So write the column in index order — rows 0 and 1 give 1, 1; row 2 gives 0; row 3 gives 1; rows 4 and 5 give 0, 0; row 6 gives 1; row 7 gives 0 — the data word $[1,1,0,1,0,0,1,0]$.',
        'Now wire it: $I_0 = I_1 = I_3 = I_6 = 1$ and $I_2 = I_4 = I_5 = I_7 = 0$, with $x$, $y$, $z$ on the selects at weights 4, 2, 1, so the selects always spell the row number.',
        'Check two rows against the list: inputs 011 spell 3, the mux emits $I_3 = 1$, and $m_3$ is on the list; inputs 100 spell 4, the mux emits $I_4 = 0$, and $m_4$ is off it.',
        'Hence $Y = f$ on all 8 rows — the data word IS the minterm list, one bit per line, with no simplification performed and none needed.',
      ], answer: 'Data word $[1,1,0,1,0,0,1,0]$ on an 8-to-1 mux, selects $(x, y, z)$ at weights 4-2-1 — $Y = f$ on all 8 rows.' },
    ] },
    { level: 'L2', questions: [
      { q: 'R4 (5.2). Demote $z$ to the data lines: build the residual word for the same $f = \\Sigma m(0,1,3,6)$ on a 4-to-1 mux with selects $(x, y)$, and count what the demotion saved.', figures: [{ caption: 'Review panel — the residual method re-drawn: the 4-to-1 mux carries the pinned residual word $[1, z, 0, z′]$ on selects $(x, y)$; the table beside it fixes each select pattern, reads its two-row $z$-column, and names the residual — $(1,1) \\to 1$, $(0,1) \\to z$, $(0,0) \\to 0$, $(1,0) \\to z′$.', svg: dld52ResidualPanelSvg() }], solution: [
        'Take the 4-to-1 with selects $(x, y)$: each select pattern owns a vertical pair of truth-table rows — the $z = 0$ row and the $z = 1$ row — and each data line must carry that pair read as a function of $z$.',
        "So fix $xy = 00$: rows 000 and 001 are $m_0$ and $m_1$, both on the list — the column $(1, 1)$ is the constant 1, and $I_0 = 1$. Fix $xy = 01$: rows 010 and 011 are $m_2$ (off) and $m_3$ (on) — the column $(0, 1)$ is $z$ itself, and $I_1 = z$.",
        "Now the last two patterns: $xy = 10$ owns rows 100 and 101, both off the list — the column $(0, 0)$ is the constant 0, so $I_2 = 0$; $xy = 11$ owns rows 110 and 111, $m_6$ on and $m_7$ off — the column $(1, 0)$ runs against $z$, which is $z'$, so $I_3 = z'$.",
        'Check the payoff: the constants method needed $2^3 = 8$ data lines; the residual word needs $2^2 = 4$ — one doubling handed back, which is the size law at work.',
        "Hence the data lines read $[1, z, 0, z']$ — the pinned residual word, engine-verified on all 8 rows, with the two mixed columns ($z$ and $z'$) marking exactly the select patterns a map could not group.",
      ], answer: "Residual word $[1, z, 0, z']$ on a 4-to-1 mux with selects $(x, y)$ — engine-verified on all 8 rows; 8 lines down to 4." },
      { q: 'R5 (5.3). Walk the pinned witness pair 11 against 7 through the 4-bit comparator\'s equality bits and state the verdict, then confirm the identity\'s census.', solution: [
        'Take the equality bits $x_i = A_i \\equiv B_i$: with $A = 1011$ (eleven) and $B = 0111$ (seven), the top position already disagrees — $x_3 = 1 \\equiv 0 = 0$.',
        "So the verdict is settled at the top: G's leading product $A_3B_3' = 1 \\cdot 1 = 1$ fires, while L's leading product $A_3'B_3 = 0 \\cdot 0 = 0$ dies.",
        "Now check what the lower positions could still do: every deferred product in the ladder is gated by an equality bit upstairs, and with $x_3 = 0$ every $x_3$-gated term is strangled — no lower disagreement can revive either side, and $E = x_3x_2x_1x_0 = 0$ for the same reason.",
        'Check the census: the engine verified exactly one of G, E, L on all 256 pairs, and the other pinned witnesses read the same law from the other two cells — $5$ v $6 \\to L$ (the top agreement defers, the low bit decides) and $9$ v $9 \\to E$ (all four positions tie).',
        'Hence $G = 1$, $E = 0$, $L = 0$: eleven beats seven, decided at the first disagreement — MSB-first, the same hand method chapter 1 taught, cast into gates.',
      ], answer: '$G = 1$ — eleven beats seven, decided at position 3; exactly one of G/E/L fires on 256/256 pairs.' },
      { q: 'R6 (5.3). Re-run the digit-serial BCD trace $47 + 35$ and show both stages landing on 82.', figures: [{ caption: 'The two-stage trace re-walked: stage 1 forms the raw sum 1100, the detector fires on $Z_8Z_4$ ($C = 1$), and adding 0110 lands on digit 0010 (2) with carry 1; stage 2 forms 1000 from $4 + 3 + 1$, the detector stays silent, and digit 8 passes through — verdict 82.', svg: dld5RBcdTracePanelSvg() }], solution: [
        'Take stage 1, the ones: digits 7 and 5, incoming carry 0 — the top adder forms $7 + 5 = 12 = 1100_2$.',
        'So the detector reads the raw sum: $K = 0$, $Z_8 = 1$, $Z_4 = 1$, $Z_2 = 0$ — $C = K + Z_8Z_4 + Z_8Z_2 = 0 + 1 + 0 = 1$, and correction fires.',
        'Now the bottom adder adds $0110$: $1100 + 0110 = 1\\;0010$ — corrected digit $0010$ (2), carry 1, and the bottom adder\'s own carry-out is ignored because it repeats what $C$ already said.',
        'Check stage 2, the tens: digits 4 and 3 plus the walked-in carry 1 — the top adder forms $4 + 3 + 1 = 8 = 1000_2$, and the detector stays silent: $C = 0 + (1 \\cdot 0) + (1 \\cdot 0) = 0$, because $8 \\le 9$ is already a legal digit.',
        'Hence tens 8, ones 2 — the two-stage machine computes $47 + 35 = 82$, the correction rule doing all the decimal work in stage 1 and having nothing to do in stage 2.',
      ], answer: 'Stage 1: digit 2, carry 1; stage 2: digit 8 — result 82.' },
      { q: 'R7 (5.4). Read the $8 \\times 4$ ROM\'s stored words at addresses 6 and 3, and confirm both ends of the eight-word census.', solution: [
        'Take the stored rule: the word at address $b_2b_1b_0$ is $(G_2, G_1, G_0, P)$ with $G_2 = b_2$, $G_1 = b_2 \\oplus b_1$, $G_0 = b_1 \\oplus b_0$ — the binary-to-Gray conversion — and $P = b_2 \\oplus b_1 \\oplus b_0$, the odd-parity bit.',
        'So at address 6 = 110: $G_2 = 1$, $G_1 = 1 \\oplus 1 = 0$, $G_0 = 1 \\oplus 0 = 1$ — Gray 101 — and $P = 1 \\oplus 1 \\oplus 0 = 0$; word 6 is 1010.',
        'Now at address 3 = 011: $G_2 = 0$, $G_1 = 0 \\oplus 1 = 1$, $G_0 = 1 \\oplus 1 = 0$ — Gray 010 — and $P = 0 \\oplus 1 \\oplus 1 = 0$; word 3 is 0100.',
        'Check the census ends: address 000 stores Gray 000 with $P = 0$ — word 0000; address 111 stores Gray 100 (the top bit passing through, both adjacent pairs agreeing) with $P = 1 \\oplus 1 \\oplus 1 = 1$ — word 1001; the census runs $000 \\to 0000 \\ldots 111 \\to 1001$, eight words of four bits — 32 stored cells behind 3 address lines.',
        'Hence word 6 = 1010 and word 3 = 0100 sit inside the census exactly as pinned — and nothing was computed to read them: the address selected a row, and the row appeared.',
      ], answer: 'Word 6 = 1010, word 3 = 0100; census 000→0000 … 111→1001 (8 words × 4 bits = 32 cells, 3 address lines).' },
    ] },
    { level: 'L3', questions: [
      { q: "R8 (5.4). Show that the PLA pair $G_1 = xy' + x'y$, $G_0 = yz' + y'z$ runs on exactly four shared product terms, and write the program table.", solution: [
        "Take the two functions as products: $G_1$ owns two terms that never mention $z$ ($xy'$ and $x'y$), and $G_0$ owns two that never mention $x$ ($yz'$ and $y'z$).",
        "So translate each product into the program-table ritual — inputs marked 1, 0, −: $xy'$ wants $x = 1$, $y = 0$, no opinion on $z$: row $10-$; $x'y$ wants $x = 0$, $y = 1$: row $01-$; $y'z$ wants $y = 0$, $z = 1$, $x$ free: row $-01$; $yz'$ wants $y = 1$, $z = 0$: row $-10$.",
        "Now count the AND plane honestly: four distinct rows — $10-$, $01-$, $-01$, $-10$ — serve both outputs from ONE shared plane: $G_1$'s OR taps the first two (the z-free rows), $G_0$'s OR taps the last two (the x-free rows). Private terms would buy four per output, eight for the pair; the shared plane holds exactly four, engine-verified in agreement with the pair on all 8 rows.",
        'Check the sharing limit on the same fabric: the parity bit $P$ from the same census is the checkerboard — $P$ and $P′$ each need 4 unshared product terms, none reusable with $G_1$ or $G_0$ — sharing is a discount the functions must earn, not a virtue the fabric gives away.',
        'Hence the program table is four rows — $10-$ ; $01-$ ; $-01$ ; $-10$ — with outputs T/T: the entire design artifact, no gate schematic drawn, and it fits the catalogue\'s 82S100 census (16 inputs × 48 product terms × 8 outputs) with 44 terms to spare.',
      ], answer: 'Exactly 4 shared product terms — rows 10- ; 01- ; -01 ; -10, outputs T/T — inside one AND plane serving both $G_1$ and $G_0$.' },
      { q: 'R9 (5.5). Read the three routes of the carry expansion $C_2 = G_1 + P_1G_0 + P_1P_0C_0$ and say what each term means.', figures: [{ caption: 'The carry-expansion tree for $C_2$: route 1 — a carry generated at position 1, the term $G_1$, no walk needed; route 2 — generated at 0 and walked through 1, $P_1G_0$; route 3 — carried in from $C_0$ and walked through both positions, $P_1P_0C_0$; the three routes OR-joined into $C_2$.', svg: dld5RC2TreeSvg() }], solution: [
        'Take the recurrence each stage obeys: $C_{i+1} = G_i + P_iC_i$ — a stage emits a carry either because it generated one ($G_i$, both operand bits high) or because it propagated one that arrived ($P_i$, exactly one operand bit high).',
        'So expand position 1 once: $C_2 = G_1 + P_1C_1$; then substitute the stage-0 expansion $C_1 = G_0 + P_0C_0$ and distribute: $C_2 = G_1 + P_1G_0 + P_1P_0C_0$ — no earlier carry survives as a middleman.',
        'Now read the three terms as three routes: born at 1 ($G_1$ — the carry never walks); born at 0 and walked one stage ($P_1G_0$ — position 0 generates, position 1 propagates); or carried in from outside and walked twice ($P_1P_0C_0$ — both positions propagate the stranger). Every term is a route, and every route is a term.',
        'Check the census: the engine verified the expansion faithful on all 32 witness rows over $(a_1a_0, b_1b_0, C_0)$, and each route can fire alone — $10 + 10$ lights $G_1$; $11 + 01$ lights $P_1G_0$; $10 + 01$ with $C_0 = 1$ lights $P_1P_0C_0$ — three different sums, all equal to 4, the carry into position 2.',
        'Hence the OR of the three routes computes $C_2$ flat — two gate levels behind the generate/propagate layer — and the same substitution grows $C_3$ and $C_4$, each new position adding its own generate term and one propagate literal to every older route.',
      ], answer: '$C_2 = G_1 + P_1G_0 + P_1P_0C_0$: generated at 1; or generated at 0 and propagated once; or carried in and propagated twice — faithful on 32/32 rows.' },
      { q: 'R10 (5.5). Print the unit\'s package census and state the two-currency cost law that prices it.', solution: [
        'Take the census as shipped, seven parts: 74283 — the 4-bit full adder; 74138 — the 3-to-8 decoder; 74148 — the 8-to-3 priority encoder; the 74157-class quadruple 2-to-1 mux; 7485 — the 4-bit comparator with cascade inputs; 82S83 — the one-package BCD adder with the look-ahead inside; and 82S100 — the PLA at 16 inputs × 48 product terms × 8 outputs.',
        'So read the census as the unit\'s arc in silicon: 5.1\'s decoder and priority encoder (74138, 74148); 5.2\'s select bank (the 74157-class quad); 5.3\'s judgement pair (7485, 82S83); 5.5\'s adder (74283); 5.4\'s programmable fabric (82S100).',
        'Now the cost law: once several gates share one package, the price stops being the gate count and becomes two currencies — the number and type of packages you buy, plus the external wires running between them; the factory\'s internal wiring is already paid for.',
        'Check the law against two builds: chapter 4\'s hand-built ripple scattered its full adders across small packages with a paid external wire per gate-to-gate hop, while one 74283 collapses the whole chain into a single purchase; and the three-block BCD composition — engine-verified on 200/200 rows — sells as the single 82S83.',
        'Hence price a build in packages plus wires, never raw gates: internal logic is the factory\'s currency (it spends gates freely to save you a package), while pins, board space and assembly bill by the wire — the two-currency honesty that closes the unit.',
      ], answer: 'Seven parts (74283, 74138, 74148, 74157-class, 7485, 82S83, 82S100); cost = packages + external wires — internal gates are pre-paid inside the package.' },
    ] },
  ] },
]
