import type { Block } from '../../../src/data/library/types'

// part-dld31-a.ts — CS RUN 21, seat 3.1 'The Map Method: Two and Three
// Variables', chunk a: sections 1-3 (why pictures, the two-variable map,
// the three-variable grid and the wraparound). Every reading printed here
// is engine-pinned in docs/research/dld-ch03-wip/pins-dld3.txt. Original
// content only (study-never-reproduce). SVG builders for this lesson's
// figures live each in the part file whose blocks call them — the
// per-part self-containment pattern shipped for ch.1 and ch.2.

export const blocks31a: Block[] = [
  { kind: 'heading', text: 'From Σ-Lists to Pictures: Why the Map Method Exists' },

  { kind: 'para', text: "Chapter 2 closed with a quiet embarrassment. Seat 2.3 taught us to write any truth table as a canonical Σ-list of minterms — a perfect, mechanical inventory of exactly when a function outputs 1 — and seat 2.2 handed us the complete theorem kit for simplifying: De Morgan, duality, absorption, the consensus law. What the chapter could not hand us was a procedure. Algebraic simplification is a game of recognition: you stare at $x'y'z + x'yz' + xy'z$ and guess which theorem to apply first, and two honest students can carve the same expression into different intermediate forms and halt at different answers, with no way to know whether either answer is the cheapest one the function allows. The standard texts admit this openly — the algebraic route is awkward precisely because it lacks specific rules that tell you what to do next, and when to stop." },

  { kind: 'para', text: "The map method — the Karnaugh map, to give it the name that stuck — repairs the embarrassment by moving the work from symbol-pushing to seeing. A map is a truth table redrawn as a grid: one cell per truth-table row, one cell per minterm, the output value written inside. The entire trick lives in the drawing order. If two cells touch along an edge, the minterms they represent differ in exactly one variable, which means the pair-annihilation move of seat 2.2 applies to them mechanically: $x'y' + x'y = x'(y' + y) = x'$. Two adjacent 1s can be merged on sight, and the variable that differs between them dies. The algebra does not go away; it acquires a schedule and a location." },

  { kind: 'para', text: "This is a genuinely pictorial method, and it is worth being precise about why pictures help. Binary counting order — 000, 001, 010, 011, … — hides adjacency: minterms 0 and 2 differ in a single bit yet sit two rows apart with m1 wedged between them, and no eye can see a merge across that gap. A Gray-code ordering repairs the geometry: consecutive positions differ in one bit, so every single-bit difference becomes physical contact between cells. Once the 1s are placed, the eye — magnificent at detecting contiguous blobs, hopeless at detecting algebraic identities — does the simplifying. The next three sections make that promise concrete: we translate Σ-lists onto grids, read legal groups off the grids, and collect the simplified product terms the groups spell." },

  { kind: 'callout', tone: 'historical', title: 'Two charts from the Bell Labs era', text: "In 1952 Edward W. Veitch published a chart technique for simplifying truth functions — a rectangular arrangement with one cell per minterm. In 1953 Maurice Karnaugh published the refinement that made the idea practical: order the rows and columns by the reflected binary code — the Gray code, patented the same year by Frank Gray for pulse-code transmission — so that neighbouring cells, including cells on opposite edges, differ in exactly one bit. Karnaugh's ordering turned the chart into a map of adjacency itself, and the device carries his name: the Karnaugh map, or K-map. Older literature sometimes says Veitch diagram; the two names describe the same ambition — the truth table as a picture." },

  { kind: 'terms', items: [
    { term: 'Karnaugh map (K-map)', def: "A truth table redrawn as a grid of cells, one per minterm, with rows and columns labeled in Gray-code order so that edge-adjacent cells differ in exactly one variable." },
    { term: 'Cell', def: "One square of the map, carrying the output value of exactly one truth-table row; cell $m_k$ holds the value of minterm $k$." },
    { term: 'Adjacency', def: "Two cells are adjacent when their minterms differ in exactly one variable — geometrically, they share an edge, possibly across the map's border." },
    { term: 'Gray-code order', def: "An ordering of bit strings, such as 00, 01, 11, 10, in which each string differs from its neighbour in one bit and the last differs from the first in one bit as well." },
    { term: 'Group', def: "A set of 1-cells forming a rectangle of $2^k$ cells in Gray space — the picture of one product term, as the next two sections show." },
  ] },

  { kind: 'para', text: "This lesson builds the method honestly for two and three variables, which is where every rule can be checked by eyeball and every answer is small enough to verify completely — and we will verify, against an engine that evaluates each reading on every row of the truth table before it is allowed on the page. Seat 3.2 extends the map to four variables, where the wraparound gains corners and layers; seat 3.3 wires the minimized sums straight into NAND-only hardware; seat 3.4 replaces the eyeball with the tabulation method, an algorithm that finds the same prime implicants without any picture at all. The payoff is the single most-asked skill in the GATE examination's Digital Logic section: given a function, produce the cheapest two-level realization. Minimization is what that examination tests most heavily, and the map is how human beings actually do it." },

  { kind: 'heading', text: 'The Two-Variable Map: Four Cells, Four Minterms' },

  { kind: 'para', text: "Two variables make a 2 × 2 map — the smallest case, and the best place to learn the furniture. Draw $x$ down the side, $x = 0$ above $x = 1$, and $y$ across the top, $y = 0$ left of $y = 1$; with a single bit per direction, the Gray order degenerates to the plain order 0, 1, so nothing can go wrong yet. Each cell is one minterm, and the row-and-column labels tell you which: the cell in row $x = a$, column $y = b$ is the minterm whose bits are $(a, b)$. Four cells, four minterms — the entire canonical catalog of seat 2.3 compressed into one square." },

  { kind: 'table', caption: 'The four cells of the two-variable map: the row-and-column labels spell each minterm’s bits, so placement is pure mechanics.', head: ['position', 'row label', 'column label', 'minterm', 'product term'], rows: [
    ['top-left', '$x = 0$', '$y = 0$', '$m_0$', "$x'y'$"],
    ['top-right', '$x = 0$', '$y = 1$', '$m_1$', "$x'y$"],
    ['bottom-left', '$x = 1$', '$y = 0$', '$m_2$', "$xy'$"],
    ['bottom-right', '$x = 1$', '$y = 1$', '$m_3$', "$xy$"],
  ] },

  { kind: 'para', text: "Now light some cells and read them. A single 1-cell reads its own minterm — two literals. A pair of adjacent 1-cells reads one literal, and there are exactly four pairs, one per row and one per column. The right column is the pair $\\Sigma(1, 3)$: both cells hold $y = 1$ while $x$ swings, and the pair reads $y$. The left column is $\\Sigma(0, 2)$ — and this is the pair the minterm numbers try to sabotage. Minterms 0 and 2 differ in $x$, not in $y$, so the survivor is the variable the cells agree on: both hold $y = 0$, and the pair reads $y'$, not anything with an $x$ in it. The bottom row is $\\Sigma(2, 3) = x$ and the top row is $\\Sigma(0, 1) = x'$, by the same rule — keep what the cells agree on, kill what they differ in." },

  { kind: 'table', caption: 'The four pair readings of the two-variable map, each engine-pinned on all 4 rows: a pair keeps the variable its cells agree on and drops the one they differ in.', head: ['Σ-list', 'cells', 'they agree on', 'they differ in', 'reads'], rows: [
    ['$\\Sigma(1,3)$', '$m_1, m_3$', '$y = 1$', '$x$', '$y$'],
    ['$\\Sigma(0,2)$', '$m_0, m_2$', '$y = 0$', '$x$', "$y'$"],
    ['$\\Sigma(2,3)$', '$m_2, m_3$', '$x = 1$', '$y$', '$x$'],
    ['$\\Sigma(0,1)$', '$m_0, m_1$', '$x = 0$', '$y$', "$x'$"],
  ] },

  { kind: 'equation', latex: "F = \\Sigma(1, 3) = y", note: "A column pair: both cells hold $y = 1$ while $x$ swings from 0 to 1 — the swinging variable is the one that dies." },

  { kind: 'equation', latex: "F = \\Sigma(0, 2) = y'", note: "The trap pair: $m_0$ and $m_2$ differ in $x$, so $x$ dies; they agree on $y = 0$, and the complemented survivor is $y'$." },

  { kind: 'example', title: "Illustration 1. Build the two-variable map of $F = \\Sigma(0, 2)$ and read the simplified function.", steps: [
    "Take the Σ-list to the cells: light $m_0$ (top-left) and $m_2$ (bottom-left); $m_1$ and $m_3$ stay dark.",
    "So, the two 1s stack in the left column — the two cells whose column label is $y = 0$, one above the other.",
    "Now, ask the two questions in order. What do the cells agree on? $y = 0$. What do they differ in? $x$ — 0 in $m_0$, 1 in $m_2$.",
    "Check it against the algebra of seat 2.2: $x'y' + xy' = (x' + x)\\,y' = 1 \\cdot y' = y'$ — the pair-annihilation move, applied once.",
    "Hence $F = y'$, one literal; the engine pins $\\Sigma(0, 2) = y'$ on all 4 rows, and the picture delivered in one glance what the algebra delivered in three moves.",
  ], answer: "$F = \\Sigma(0, 2) = y'$" },

  { kind: 'para', text: "Two loose ends on the small map. First, the extremes: all four cells at 1 form the group of $2^2 = 4$ cells, and since both variables swing across it, it reads the constant 1 — a function that is 1 everywhere needs no gates at all, just a wire to the logic supply. The empty map, at the other extreme, reads 0. Between those poles, every two-variable function is some pattern of lit cells, and its cheapest reading is some set of groups over that pattern. The map does not change what the answers are — chapter 2's algebra already proved everything we will use — it changes how quickly you find them, and how surely you know you are finished." },

  { kind: 'callout', tone: 'insight', title: 'The map is the algebra, scheduled', text: "Every group you will ever draw is one application of the complement law $x' + x = 1$ folded through distributivity: a pair annihilates one variable, a quad annihilates two, an octet three. The map does not bypass the theorems of seat 2.2 — it tells you exactly where each theorem applies, so you never have to guess. Adjacency is the pair theorem wearing geometry." },

  { kind: 'para', text: "One habit to install now, because it justifies everything that follows: literal count is the cost model. A product term with two literals is a two-input AND; a sum of such terms is an OR of ANDs — precisely the two-level shape seat 2.4 priced in gates and IC packages. Reading $\\Sigma(2, 3)$ as its minterms $xy' + xy$ costs two ANDs and an OR; reading it as $x$ costs a wire. Reading $\\Sigma(1, 3)$ as $x'y + xy$ costs the same gate set; reading it as $y$ costs a wire again. The map's whole purpose is to spend the fewest literals, and from here on we count them the way a designer counts gate inputs — because that is exactly what they are." },

  { kind: 'heading', text: 'The Three-Variable Map: Gray Columns and the Wraparound' },

  { kind: 'para', text: "Three variables make a 2 × 4 map. Put $x$ down the side — two rows, $x = 0$ and $x = 1$ — and the pair $yz$ across the top, four columns, one per combination. Here the Gray order earns its keep for the first time: the columns run 00, 01, 11, 10, not the counting order 00, 01, 10, 11. The reason is adjacency. Neighbouring columns must differ in exactly one bit, and in counting order the middle neighbours 01 and 10 differ in two. The Gray sequence repairs it — each step flips one bit: 00 → 01 flips $z$, 01 → 11 flips $y$, 11 → 10 flips $z$ back — and, crucially, the last column 10 and the first column 00 also differ in exactly one bit, $y$, so the sequence closes into a ring." },

  { kind: 'table', caption: 'The three-variable map’s cell assignment: across the top row the minterms run m0, m1, m3, m2 — m2 and m3 trade places relative to counting order, the price of one-bit adjacency.', head: ['x \\ yz', '00', '01', '11', '10'], rows: [
    ['$x = 0$', '$m_0$', '$m_1$', '$m_3$', '$m_2$'],
    ['$x = 1$', '$m_4$', '$m_5$', '$m_7$', '$m_6$'],
  ] },

  { kind: 'para', text: "Placing a minterm is still mechanical: split its bits, take the row from $x$ and the column from $yz$. Minterm 5 is 101 — $x = 1$, $yz = 01$ — so it lands in the bottom row, second column. Minterm 6 is 110 — $x = 1$, $yz = 10$ — bottom row, fourth column; and its cousin minterm 7 (111, $yz = 11$) sits in the third. Along the bottom row you therefore read $m_4, m_5, m_7, m_6$, not $m_4, m_5, m_6, m_7$: the swap of the last two is not a typo, it is the Gray code doing its job, and every group reading in this lesson depends on it. Vertical neighbours differ in $x$ alone: $m_0$ above $m_4$, $m_1$ above $m_5$, $m_3$ above $m_7$, $m_2$ above $m_6$." },

  { kind: 'para', text: "And now the feature that separates map readers from map victims: the wraparound. The leftmost column ($yz = 00$) and the rightmost ($yz = 10$) differ in exactly one bit, so they are adjacent as if the map were rolled around a cylinder — the left edge touches the right edge. Concretely, $m_0$ is adjacent to $m_2$ across the border, $m_4$ to $m_6$, and any group may use that seam exactly as if it were a drawn edge. Every cell of the three-variable map ends up with exactly three neighbours, one per variable: left-or-right within its row (across the seam if it sits on an edge) and above-or-below within its column. That uniformity — every variable represented by exactly one direction of contact — is what makes the geometry faithful to the algebra, and it is worth checking on paper once: fold your map into a cylinder and every adjacency claim of this lesson becomes a physical touch." },

  { kind: 'para', text: "There is even an arithmetic shadow of the geometry, useful for checking placements before any drawing. Two minterms of a three-variable function are adjacent exactly when their indices differ by a power of two — 1, 2 or 4 — because a difference of $2^i$ means the $i$-th bit moved and no other. $m_1$ and $m_5$ differ by 4: the $x$ bit moved, they are vertical neighbours. $m_6$ and $m_7$ differ by 1: the $z$ bit moved, they touch horizontally. $m_0$ and $m_2$ differ by 2: the $y$ bit moved, and they touch only across the seam. The map is that little table of differences made spatial, which is why it never disagrees with the algebra." },

  { kind: 'callout', tone: 'warn', title: 'The two traps of the Gray columns', text: "Trap one is filling the map in counting order — writing $m_2$ in the third column and $m_3$ in the fourth — which silently scrambles every adjacency on the page; the columns must run 00, 01, 11, 10, so the top row reads $m_0, m_1, m_3, m_2$. Trap two is forgetting the seam: a group using the left and right edge columns together looks like two separated blocks to a beginner, but it is one legal rectangle in the cylinder's geometry — and, as the next section shows, it reads $z'$. Both traps are cheap to avoid and expensive to commit; each one costs real literals on examination day." },

  { kind: 'para', text: "The grid is now built and trusted; what remains is to read it. The next section walks the engine-pinned readings one by one — the wraparound quad, the vertical pair, the row quad, the middle block, the constant 1 — and extracts from them the group-size law that prices every legal group on sight. After that, prime implicants turn reading into a procedure with an explicit order of operations, and the cyclic finale exhibits the one situation where the procedure, honestly applied, refuses to return a unique answer — and why that refusal is not a failure but a theorem." },
]
