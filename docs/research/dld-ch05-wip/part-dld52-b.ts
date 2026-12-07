// ---------------------------------------------------------------------------
// Seat 5.2 — part B (arc sections 3-4): the 8-to-1 mux realizes any function
// (truth-table column as data word, Illustration 1, the realization law, cost
// honesty, the ROM foreshadow); the residual method (Shannon's demotion of
// one variable to the data lines, the residual table of f, the second
// witness g, the size law).
// CS RUN 26 whole-chapter swarm — single-part authoring (v9.1 law).
// Builder registry: this part DEFINES dld52DataWordStripSvg() and
// dld52ResidualPanelSvg(); it may CALL dld52Mux41Svg() (defined in part-a,
// same module after assembly). Parts a/c define dld52Mux41Svg,
// dld52QuadEsSvg, dld52PatternGPanelSvg. No HTML entities in RichText.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'


export function dld52DataWordStripSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const word = [1, 1, 0, 1, 0, 0, 1, 0]
  let s = ''
  s += `<svg viewBox="0 0 660 392" role="img" aria-label="An 8-to-1 multiplexer realizing f: eight data lines labelled I0 through I7 by minterm index carry the column 1, 1, 0, 1, 0, 0, 1, 0; the selects x, y and z carry weights 4, 2 and 1; and the output Y equals f on every row">`
  s += `<text x="330" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>realizing f = Σm(0,1,3,6) on an 8-to-1 mux</text>`
  // eight data lines, one per minterm index; the 1-bits carry the hot colour
  for (let i = 0; i < 8; i++) {
    const y = 60 + 28 * i
    const hot = word[i] === 1
    const col = hot ? accent2 : ink
    s += `<text x="98" y="${y + 4}" text-anchor="end" font-size="12" fill="${col}" ${halo}>I${i} · m${i}</text>`
    s += `<rect x="104" y="${y - 10}" width="24" height="20" rx="4" fill="${hot ? accent2 : muted}" fill-opacity="${hot ? 0.14 : 0.08}" stroke="${hot ? accent2 : muted}" stroke-width="${hot ? 1.4 : 1.1}"></rect>`
    s += `<text x="116" y="${y + 4}" text-anchor="middle" font-size="12" fill="${hot ? accent2 : muted}" ${halo}>${word[i]}</text>`
    s += `<line x1="132" y1="${y}" x2="310" y2="${y}" stroke="${col}" stroke-width="${hot ? 1.8 : 1.4}"></line>`
  }
  // the mux body
  s += `<rect x="310" y="44" width="170" height="228" rx="10" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="395" y="152" text-anchor="middle" font-size="13.5" fill="${ink}" ${halo}>8-to-1 mux</text>`
  s += `<text x="395" y="174" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>AND bank = 3-to-8 decoder</text>`
  s += `<text x="395" y="192" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>OR collects the survivors</text>`
  // selects rise from below: x weight 4, y weight 2, z weight 1
  const sels = [
    { x: 360, name: 'x' },
    { x: 395, name: 'y' },
    { x: 430, name: 'z' },
  ]
  for (const t of sels) {
    s += `<line x1="${t.x}" y1="272" x2="${t.x}" y2="312" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<text x="${t.x}" y="330" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${t.name}</text>`
  }
  s += `<text x="395" y="352" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>selects spell the row index — weights 4 2 1</text>`
  // output and the right-hand reading aids
  s += `<line x1="480" y1="158" x2="548" y2="158" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<polygon points="556,158 548,154.5 548,161.5" fill="${accent2}"></polygon>`
  s += `<text x="560" y="162" font-size="13.5" fill="${accent2}" ${halo}>Y = f</text>`
  s += `<text x="508" y="68" font-size="12" fill="${accent2}" ${halo}>the column of f:</text>`
  s += `<text x="508" y="88" font-size="12" fill="${accent2}" ${halo}>1s at rows 0, 1, 3, 6</text>`
  s += `<text x="24" y="302" font-size="12.5" fill="${ink}" ${halo}>data word I = [1,1,0,1,0,0,1,0]</text>`
  s += `<text x="24" y="324" font-size="11.5" fill="${muted}" ${halo}>one bit per line — line i carries f on row i</text>`
  s += `</svg>`
  return s
}

export function dld52ResidualPanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 620 352" role="img" aria-label="The residual method on f: a 4-to-1 multiplexer with data lines labelled 1, z, 0 and z-prime, selects x and y, and a residual table beside it showing the two-row z-column of each select pattern and its residual">`
  s += `<text x="310" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>the residual method: f on a 4-to-1 mux</text>`
  // four data lines: constants in place, z and its inversion riding the wires
  const dline = [
    { y: 92, label: 'I0 = 1', col: accent2, w: 1.8 },
    { y: 128, label: 'I1 = z', col: accent, w: 1.7 },
    { y: 164, label: 'I2 = 0', col: muted, w: 1.4 },
    { y: 200, label: 'I3 = z′', col: accent, w: 1.7 },
  ]
  for (const d of dline) {
    s += `<text x="82" y="${d.y + 4}" text-anchor="end" font-size="12.5" fill="${d.col}" ${halo}>${d.label}</text>`
    s += `<line x1="88" y1="${d.y}" x2="150" y2="${d.y}" stroke="${d.col}" stroke-width="${d.w}"></line>`
  }
  s += `<rect x="150" y="60" width="160" height="168" rx="10" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="230" y="136" text-anchor="middle" font-size="13.5" fill="${ink}" ${halo}>4-to-1 mux</text>`
  s += `<text x="230" y="156" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>Y = I(2x+y)</text>`
  s += `<text x="230" y="174" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>AND bank = 2-to-4 decoder</text>`
  // selects rise from below: x weight 2, y weight 1
  s += `<line x1="200" y1="228" x2="200" y2="262" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<line x1="240" y1="228" x2="240" y2="262" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<text x="200" y="280" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>x</text>`
  s += `<text x="240" y="280" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>y</text>`
  s += `<text x="220" y="302" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>selects — weights 2 and 1</text>`
  s += `<line x1="310" y1="144" x2="384" y2="144" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<polygon points="392,144 384,140.5 384,147.5" fill="${accent2}"></polygon>`
  s += `<text x="398" y="148" font-size="13.5" fill="${accent2}" ${halo}>Y = f</text>`
  // the residual table: select pattern | two-row z-column | residual
  s += `<rect x="450" y="66" width="156" height="150" fill="none" stroke="${muted}" stroke-width="1.2"></rect>`
  s += `<line x1="450" y1="96" x2="606" y2="96" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="500" y1="66" x2="500" y2="216" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="558" y1="66" x2="558" y2="216" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="450" y1="126" x2="606" y2="126" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="450" y1="156" x2="606" y2="156" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<line x1="450" y1="186" x2="606" y2="186" stroke="${muted}" stroke-width="1.0"></line>`
  s += `<text x="475" y="84" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>x y</text>`
  s += `<text x="529" y="84" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>z-column</text>`
  s += `<text x="582" y="84" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>residual</text>`
  const rows = [
    { pat: 'x′y′', zcol: '(1, 1)', res: '1', rcol: accent2 },
    { pat: 'x′y', zcol: '(0, 1)', res: 'z', rcol: accent },
    { pat: 'xy′', zcol: '(0, 0)', res: '0', rcol: muted },
    { pat: 'xy', zcol: '(1, 0)', res: 'z′', rcol: accent },
  ]
  let ry = 114
  for (const r of rows) {
    s += `<text x="475" y="${ry}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.pat}</text>`
    s += `<text x="529" y="${ry}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.zcol}</text>`
    s += `<text x="582" y="${ry}" text-anchor="middle" font-size="12" fill="${r.rcol}" ${halo}>${r.res}</text>`
    ry += 30
  }
  s += `<text x="528" y="236" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>fix the selects x y</text>`
  s += `<text x="528" y="254" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>read the two z rows</text>`
  s += `<text x="24" y="326" font-size="11" fill="${muted}" ${halo}>constants 1 and 0 sit still — z and z′ ride the lines</text>`
  s += `</svg>`
  return s
}

export const blocks52b: Block[] = [
  { kind: 'heading', text: 'The 8-to-1 mux realizes any function' },
  { kind: 'para', text: "The structural identity at the end of the previous section — a multiplexer is a decoder with the OR gate already wired in — was stated as a remark about insides, but it carries a consequence so useful that this section and the next are built on nothing else. To **realize** a function, in the hardware sense, is to build a circuit whose output equals that function on every row of its truth table; that was the goal chapter 4 served with its six-step procedure, its maps and its hand-minimized gates. The decoder-plus-OR construction of 5.1 could already realize any function: generate every minterm, tap the listed ones, collect them through an OR gate you supplied yourself. The multiplexer ships with the collector installed and the taps brought out to pins. So the question of realizing arbitrary functions collapses into a much smaller one — what do I put on the data lines? — and the answer is a single column of bits." },
  { kind: 'para', text: "Take the pinned flagship, $f = \\Sigma m(0,1,3,6)$, a function of three variables $x$, $y$ and $z$. Chapter 2 trained you to read that $\\Sigma$-list as a promise about a truth table: eight rows, one per minterm $m_0$ through $m_7$, with $f = 1$ exactly on rows 0, 1, 3 and 6. So the function already is a column of eight bits — $1, 1, 0, 1, 0, 0, 1, 0$, read from row 000 down to row 111 — before any hardware is chosen. The recipe is almost embarrassing to state: wire that column onto the data lines of an 8-to-1 mux, one bit per line, and attach $x$, $y$, $z$ to the selects. No maps, no minimization, no gate design — the truth table itself is the wiring list. The table below writes the column next to the line each bit lands on." },
  { kind: 'table', caption: 'The truth-table column of $f = \\Sigma m(0,1,3,6)$ as a wiring document: row $i$ wires its $f$-bit onto data line $I_i$ of the 8-to-1 mux.', head: ['Row $i$', '$x$', '$y$', '$z$', 'Data line', '$f$'], rows: [
    ['0', '0', '0', '0', '$I_0$', '1'],
    ['1', '0', '0', '1', '$I_1$', '1'],
    ['2', '0', '1', '0', '$I_2$', '0'],
    ['3', '0', '1', '1', '$I_3$', '1'],
    ['4', '1', '0', '0', '$I_4$', '0'],
    ['5', '1', '0', '1', '$I_5$', '0'],
    ['6', '1', '1', '0', '$I_6$', '1'],
    ['7', '1', '1', '1', '$I_7$', '0'],
  ] },
  { kind: 'para', text: "Read that table as a wiring document and notice how much of it is naming rather than computing. Row $i$, data line $I_i$ and minterm $m_i$ are three names for one index — the row on which the select variables spell $i$ in binary. The select attachment is pure place value, the reading rule of chapter 1: $x$ takes weight 4, $y$ takes weight 2, $z$ takes weight 1, so the selects spell the row number of whatever input combination stands on the pins — inputs 011 spell $4(0) + 2(1) + 1(1) = 3$, inputs 110 spell 6. The ordered list of bits on the data lines is the **data word** — here $[1,1,0,1,0,0,1,0]$ — and the whole table reduces to one sentence: the data word equals the truth-table column. Wire the word, and the mux has no remaining freedom about its behaviour." },
  { kind: 'example', title: 'Illustration 1. The 8-to-1 realization of f, walked minterm by minterm', steps: [
    "Take $f = \\Sigma m(0,1,3,6)$ and write its column before touching any hardware: $m_0$ owns row 000, $m_1$ owns 001, $m_3$ owns 011 and $m_6$ owns 110, so from row 000 down to row 111 the column reads $1, 1, 0, 1, 0, 0, 1, 0$ — one bit per minterm, in index order.",
    "So the data word assigns one bit per line: $I_0 = 1$, $I_1 = 1$, $I_3 = 1$ and $I_6 = 1$ because minterms 0, 1, 3 and 6 are on the list, while $I_2 = I_4 = I_5 = I_7 = 0$ because theirs are off it — the word IS the list, position by position.",
    "Now attach the variables to the selects by weight — $x$ on the weight-4 select, $y$ on weight 2, $z$ on weight 1 — so the selects always spell the truth-table row number: the select law $Y = I_{2s_1 + s_0}$ of the 4-to-1 grows to three selects as $Y = I_{4x + 2y + z}$.",
    "Check one 1-row and one 0-row: inputs 011 spell $4(0) + 2(1) + 1(1) = 3$, the mux outputs $I_3 = 1$, and indeed 011 is $m_3$, on the list; inputs 010 spell 2, the mux outputs $I_2 = 0$, and indeed $m_2$ is off it.",
    "Hence on all eight rows the output equals the column — the engine verified the wired mux against $f$ row by row and found no disagreement, and none was possible: the mux does not compute $f$, it wears the truth table of $f$ as a wiring list.",
  ], answer: "Data word $[1,1,0,1,0,0,1,0]$ on an 8-to-1 mux with selects $(x, y, z)$: $Y = f$ on all 8 rows — engine-verified." },
  { kind: 'figure', caption: "The 8-to-1 realization of $f = \\Sigma m(0,1,3,6)$: each data line $I_i$ is labelled with its minterm guard $m_i$ and carries that row's bit — the pinned data word $[1,1,0,1,0,0,1,0]$, with the 1-carrying lines highlighted. The selects $x$, $y$, $z$ spell the row index with weights 4, 2, 1, and the output $Y$ equals $f$ on every row.", svg: dld52DataWordStripSvg() },
  { kind: 'para', text: "Why does the wiring work? Not because anyone simplified anything, but because the structure already agrees with the algebra. Inside the 8-to-1 mux, the AND bank restricted to the selects is a 3-to-8 decoder — the very part 5.1 verified, one-hot on every row, with $D_i = m_i$ on all 8 rows. On row $i$ the decoder lights $m_i$ and nothing else, the guarded AND passes $I_i \\cdot m_i$, and the OR emits $I_i$; collected over all rows, the mux computes $Y = \\Sigma\\, I_i\\, m_i(x, y, z)$, the decoder-with-collector sum with the data word choosing the membership. With the column wired, the only products that can survive are $m_0$, $m_1$, $m_3$ and $m_6$, so $Y = \\Sigma m(0,1,3,6) = f$, literally, on every row. The data word IS the minterm list, and the design direction has now reversed: chapter 2 turned a function into a $\\Sigma$-list, this section turns the $\\Sigma$-list into a data word, and the hardware turns the data word back into the function." },
  { kind: 'callout', tone: 'theorem', title: 'The realization law', text: "Any Boolean function of $n$ variables is realized by a single $2^n$-to-1 multiplexer: attach the variables to the selects by weight, and wire the truth-table column onto the data lines, one bit per line — $I_i = f$ on row $i$. The mux reproduces the function exactly, on every row, with no simplification and no gates to design, because its internal decoder regenerates every minterm and the data word admits exactly the listed ones into the OR." },
  { kind: 'para', text: "Before the celebration, the bill. The realization law is universal, and universality is priced by the variable: three variables need eight data lines, four need sixteen, five need thirty-two — every added variable doubles the device, the same $2^n$ growth that made full truth tables hopeless as hand-design tools in chapter 3. This is the catalogue price of skipping simplification. The map method attacked a function like $f = \\Sigma m(0,1,3,6)$ by hunting adjacent minterms and merging them into wider groups — a pair of rows that differ only in $z$ can drop that variable from their shared term — and a hand-minimized network of a few gates would realize $f$ with a fraction of the literal count. The mux method declines that search and pays in silicon instead: design time falls to nearly zero, hardware cost grows exponentially in $n$. Which trade is wiser depends on how many functions, how many variables and how many revisions are coming — a question 5.4 will answer by making the data word permanent." },
  { kind: 'para', text: "There is one more way to read the wired mux, and 5.4 will grow it into a component of its own. Hold the data word still and watch the device from outside: it receives an address on the selects and returns one stored bit — the bit the column holds at that address. That is a lookup: address in, word out, contents fixed at wiring time. A read-only memory is this idea with the stored column widened to many output bits and made permanent, and when 5.4 arrives you should refuse to be surprised — the ROM is the 8-to-1 trick industrialised, the decoder-with-collector skeleton with the data word stored rather than wired. For now the word is soft: constants on pins, changeable by rewiring. The next section shows that the word can also be shrunk — the residual method keeps the universality and hands one variable back." },
  { kind: 'heading', text: 'The residual method: one variable fewer on the pins' },
  { kind: 'para', text: "The 8-to-1 realization is honest, general and extravagant: eight data lines to say what a map might say in a few grouped terms. The compression comes from an old observation of Claude Shannon: a function of several variables can be taken apart by fixing some of them. Fix the select variables, and what remains is a smaller function of the variables left over — call that remainder the **residual**. The **residual method** demotes one variable, $z$, from the selects to the data lines: the $n$ selects carry the other $n$ variables, and each data line carries not a constant but the residual of $z$, read off the two rows that the select pattern owns. A function of one variable has a truth table two rows tall, and exactly four such functions exist — the constants $0$ and $1$, the identity $z$, and the inversion $z'$. Those four symbols are the entire alphabet of the data lines, and nothing else is ever needed." },
  { kind: 'para', text: "Run the method on the flagship — the same $f = \\Sigma m(0,1,3,6)$, now on a 4-to-1 mux with selects $(x, y)$. Each select pattern names a vertical pair of truth-table rows: pattern $xy$ owns the row with $z = 0$ at its head and the row with $z = 1$ under it. Fix a pattern, read its two-row $z$-column, and name what you read with one of the four residual symbols — that symbol is the entry on the matching data line. The derivation walks all four patterns in order; the engine then verified the wired mux on all 8 rows, and it agrees with $f$ everywhere." },
  { kind: 'derivation', title: 'The residual table of f, read row by row', statement: "Realize $f = \\Sigma m(0,1,3,6)$ on a 4-to-1 mux with selects $(x, y)$, letting $z$ ride the data lines. Each select pattern owns two truth-table rows — the $z = 0$ row and the $z = 1$ row — and each data line must carry that two-row column, read as a function of $z$.", steps: [
    { label: 'Pattern 00 — both rows on the list', formula: "f(0,0,0) = 1, \\; f(0,0,1) = 1 \\;\\Rightarrow\\; (1,1) \\to I_0 = 1", explanation: "Rows 000 and 001 are the minterms $m_0$ and $m_1$, both on the list, so $f$ is 1 whichever value $z$ takes: the column $(1, 1)$ is the constant 1, and $I_0$ receives 1." },
    { label: 'Pattern 01 — z decides', formula: "f(0,1,0) = 0, \\; f(0,1,1) = 1 \\;\\Rightarrow\\; (0,1) \\to I_1 = z", explanation: "Rows 010 and 011 are $m_2$ (off the list) and $m_3$ (on it), so $f$ follows $z$ exactly: the column $(0, 1)$ is $z$ itself, and $I_1$ receives $z$." },
    { label: 'Pattern 10 — both rows off the list', formula: "f(1,0,0) = 0, \\; f(1,0,1) = 0 \\;\\Rightarrow\\; (0,0) \\to I_2 = 0", explanation: "Rows 100 and 101 are $m_4$ and $m_5$, both off the list: the column $(0, 0)$ is the constant 0, and $I_2$ receives 0." },
    { label: 'Pattern 11 — z decides, inverted', formula: "f(1,1,0) = 1, \\; f(1,1,1) = 0 \\;\\Rightarrow\\; (1,0) \\to I_3 = z'", explanation: "Rows 110 and 111 are $m_6$ (on the list) and $m_7$ (off it), so $f$ runs opposite to $z$: the column $(1, 0)$ is $z'$, and $I_3$ receives $z'$." },
  ], result: "The data lines read $[1,\\; z,\\; 0,\\; z']$ — the pinned residual word, engine-verified on all 8 rows: with selects $(x, y)$, the 4-to-1 mux outputs $f$ on every row of the table." },
  { kind: 'equation', latex: "f(x,y,z) = x'y' \\cdot 1 \\;+\\; x'y \\cdot z \\;+\\; xy' \\cdot 0 \\;+\\; xy \\cdot z'", note: "The Shannon expansion of $f$ over the select variables: each minterm of $(x, y)$ times its residual. The $xy'$ term is dead — its residual is $0$ — and is printed only to show the whole wiring; the four residuals are exactly the pinned word $[1, z, 0, z']$." },
  { kind: 'para', text: "Read the residual word $[1, z, 0, z']$ the way you would read a verdict. Where it says $1$ — pattern 00 — the function is already decided: both rows are on the list, so $f$ is 1 no matter what $z$ does. Where it says $0$ — pattern 10 — both rows are off it, equally decided. Where it says $z$ or $z'$ — patterns 01 and 11 — the selects cannot settle the matter, and the last variable speaks through its data line: $f$ waits for $z$, or runs against it. Notice, too, what the word quietly did to chapter 3: the column $(1, 1)$ is a two-cell group that eliminates $z$, the column $(0, 0)$ eliminates it just as thoroughly, and only the mixed columns refuse to group. The residual method is the adjacency trick of the maps, mechanised — one variable eliminated by wiring instead of by inspection." },
  { kind: 'figure', caption: "The residual method on the same $f$: a 4-to-1 mux carrying $1$, $z$, $0$, $z'$ on its data lines with selects $(x, y)$ — the pinned residual word. Beside it, the residual table reads each select pattern's two-row $z$-column and shrinks it to one residual, colour-matched to the data line that carries it.", svg: dld52ResidualPanelSvg() },
  { kind: 'terms', items: [
    { term: 'residual', def: "What remains of a function after its select variables are fixed: with one leftover variable $z$, the residual is one of the four one-variable functions $0$, $1$, $z$ or $z'$." },
    { term: 'residual method', def: "Realizing an $(n+1)$-variable function on a $2^n$-to-1 mux: the $n$ selects carry $n$ variables, and the data lines carry residuals of the one variable left over." },
    { term: 'Shannon expansion', def: "The decomposition of a function by fixing variables: $f$ is the sum, over the select patterns, of each pattern's minterm times its residual — the algebra behind the residual method." },
  ] },
  { kind: 'para', text: "The method deserves a second witness — partly for confidence, mostly because the answer it gives is a pleasure to read. Take $g = \\Sigma m(1,3,5,6)$: the same three variables $x$, $y$, $z$, a different list of four minterms, and the same arrangement that worked for $f$ — selects $(x, y)$, with $z$ riding the data lines. Four select patterns own four two-row columns; read each one as a residual and the data word writes itself. The illustration does the whole pass." },
  { kind: 'example', title: 'Illustration 2. The second witness g, read in one pass', steps: [
    "Take the second witness, $g = \\Sigma m(1,3,5,6)$ — the same three variables with a different list — and keep the selects at $(x, y)$ so that $z$ rides the data lines again.",
    "So fix $xy = 00$: rows 000 and 001 remain, $g$ is 0 on the first ($m_0$ off the list) and 1 on the second ($m_1$ on it), so the two-row $z$-column reads $(0, 1)$ — that is $z$ — and $I_0$ receives $z$.",
    "Now lift the selects through 01 and 10: rows 010/011 give $(0, 1)$ again — $m_2$ off the list, $m_3$ on it — so $I_1 = z$; rows 100/101 give $(0, 1)$ once more — $m_4$ off, $m_5$ on — so $I_2 = z$.",
    "Check the last pattern: rows 110/111 give $(1, 0)$ — $m_6$ on the list, $m_7$ off it — a column that runs opposite to $z$, which is $z'$, so $I_3 = z'$.",
    "Hence the data lines read $[z, z, z, z']$ — three entries of $z$ and one of $z'$ — engine-verified on all 8 rows; and the word is legible at a glance: $g$ tracks $z$ on three select quarters and flips it on the fourth, which is exactly $g = z \\oplus xy$.",
  ], answer: "Second witness: $g = \\Sigma m(1,3,5,6)$ needs only a 4-to-1 mux with data lines $[z, z, z, z']$ — the pinned residual word, engine-verified on all 8 rows." },
  { kind: 'para', text: "The word $[z, z, z, z']$ deserves a slow look, because it tells more than the minterm list it came from. Three of the four data lines carry the same residual: $g$ tracks $z$ on three of the four select quarters. The fourth carries $z'$: on the pattern $xy = 11$, the function flips. Multiply the four guarded products back together and the entire function compresses to $g = z \\oplus xy$ — an exclusive-OR the $\\Sigma$-list never advertised. That is the quiet bonus of the residual method: it skips minimization, yet the word often exposes structure anyway, because repeated residuals are adjacency made visible. A map would find the same story in grouped cells; the residual word finds it in repeated symbols, which is faster to read and far faster to wire." },
  { kind: 'heading', text: 'The size law: n + 1 variables on n selects' },
  { kind: 'para', text: "Now count what the trick saved. Three variables cost $2^3 = 8$ data lines the constants way and only $2^2 = 4$ the residual way: one variable demoted, one doubling refunded. The refund is exactly one doubling because the data entries are functions of a single leftover variable, and only four such functions exist. Could two variables ride the lines? They could — the residuals would become functions of two variables, sixteen kinds, and the data lines would need small muxes of their own to generate them — but every further level trades width for depth, and one level is where the exam lives." },
  { kind: 'callout', tone: 'theorem', title: 'The size law', text: "An $(n+1)$-variable function needs only a $2^n$-to-1 mux: put $n$ variables on the selects, and let the last variable ride the data lines as residuals drawn from $\\{0, 1, z, z'\\}$. The constants method would demand $2^{n+1}$ data lines; the residual method answers with $2^n$ — one doubling handed back, and the exam's favourite compression." },
  { kind: 'table', caption: 'Three variables, two realizations: the residual method buys back exactly one doubling.', head: ['Method', 'Mux', 'Data lines', 'What rides the lines'], rows: [
    ['constants — the column itself', '8-to-1', '$2^3 = 8$', 'the bits of the column, each $0$ or $1$'],
    ["residuals — $z$ demoted to the data lines", '4-to-1', '$2^2 = 4$', "one of $0$, $1$, $z$, $z'$"],
  ] },
  { kind: 'para', text: "Set the methods side by side and the honesty cuts both ways. The constants method is thoughtless and perfect: no minimization, full column, universal — and exponential. The residual method is one observation deep — fix the selects, read the column — and it halves the part. What neither does is the deeper work of chapter 3: the map method hunted groups across all variables at once, don't-cares included, and could sometimes shrink a function below anything a single-level mux wiring shows. The mux methods answer a different question — how do I realize this function from catalogue parts, fast, with no simplification? — and the answer is a wiring list, not a proof of smallness. When the function is fixed forever, 5.4 stores the wiring list as a ROM; when the machine must judge data instead of steering it, 5.3's comparators take over, and when digits must add in tens, its decimal adders do." },
  { kind: 'para', text: "Pause on how far the little data selector has travelled in two sections. It entered as a switch — many sources, one channel, selects spelling an address. The decoder-with-collector identity promoted it to a minterm machine; the data word made it a universal function realizer; the residual method made it a compressor, answering $n + 1$ variables from $n$ select pins. Four readings, one AND-OR skeleton. One move remains inside this lesson — packaging — for the catalogue is about to ask how a bank of small muxes can share one select and one enable inside a single part; after that, the chapter turns from steering data to judging it, and from the data word to the memory that stores it." },
]
