import type { Block } from '../../../src/data/library/types'
import { dld32PosTwinSvg } from './part-dld32-a'

/* =====================================================================
 * MIDDLE THIRD — the essential-corners census on E, and product-of-sums
 * simplification by grouping the zeros (witness H).
 * ===================================================================== */

export const blocks32b: Block[] = [
  {
    kind: 'heading',
    text: 'The Corners Are Essential: A Census on E',
  },
  {
    kind: 'para',
    text: "The second witness looks friendlier and bites harder: $E = \\Sigma(0,2,3,6,7,8,10,11,14,15)$, ten ones against six zeros. Start with the biggest rectangle on the board: the two rightmost columns, $zw = 11$ and $zw = 10$ — the $z = 1$ columns, side by side on the right — hold 1s in every row. That block, cells {2, 3, 6, 7, 10, 11, 14, 15}, is an octet whose only constant bit is $z = 1$, and the engine verifies it as exactly the term $z$: one literal for eight cells. Eight of the ten ones vanish in a single stroke, and the survivors are m0 and m8 — the outer cells of the leftmost column, $zw = 00$.",
  },
  {
    kind: 'para',
    text: "A hurried reader now pairs m0 with m2 and m8 with m10 — two horizontal wraparound pairs, $x'y'w'$ and $xy'w'$, six literals for four cells. The corners know better: m0, m2, m8 and m10 share $y = 0$ and $w = 0$, so all four belong to one quad, $y'w'$, two literals for the same coverage. The engine pins both facts — the pair reading and its cost of 6, the quad reading and its cost of 2 — and the quad wins by four literals. But price is not this witness's real lesson. Lesson 3.1 defined an essential prime implicant as one that covers some 1 no other prime implicant reaches; on E, that census has teeth, and it concerns exactly the corners.",
  },
  {
    kind: 'para',
    text: "List m0's options carefully. Its legal pairs are {0, 2} = $x'y'w'$ across the left–right seam and {0, 8} = $y'z'w'$ across the top–bottom seam. Both pairs sit wholly inside the corner quad {0, 2, 8, 10}, so neither pair is prime — a pair contained in a quad is a wasted group, exactly as 3.1's overlapping quads swallowed their own pairs. No octet can reach m0 either: each of the four one-literal candidates that contain m0 trips on a zero of E ($x'$ and $y'$ and $z'$ all include m1, which is 0, and $w'$ includes m4, which is 0). So m0 lies in exactly one prime implicant — the corner quad $y'w'$. The same audit at m8 finds the pairs {0, 8} = $y'z'w'$ and {8, 10} = $xy'w'$, both again swallowed by the same quad, and no octet. The corner quad is essential: forced into every cover of E, not because it is cheap but because m0 and m8 have nowhere else to live.",
  },
  {
    kind: 'table',
    caption: 'The essential-corners census for E: m0 and m8 each lie in exactly one prime implicant, so the corner quad is forced; m2 and m10 are already inside the octet z.',
    head: ['Cell', 'Its wrap pairs', 'Prime implicants containing it', 'Verdict'],
    rows: [
      ['m0 (0000)', "{0, 2} = $x'y'w'$; {0, 8} = $y'z'w'$", "only the corner quad $y'w'$", "decides — $y'w'$ essential"],
      ['m8 (1000)', "{0, 8} = $y'z'w'$; {8, 10} = $xy'w'$", "only the corner quad $y'w'$", "decides — $y'w'$ essential"],
      ['m2 (0010)', "{0, 2} = $x'y'w'$; {2, 10} = $y'zw'$", "the octet $z$ and the quad $y'w'$", 'already covered by $z$'],
      ['m10 (1010)', "{2, 10} = $y'zw'$; {8, 10} = $xy'w'$", "the octet $z$ and the quad $y'w'$", 'already covered by $z$'],
    ],
  },
  {
    kind: 'para',
    text: "Notice how differently the two groups of the final cover earn their places. The octet $z$ is chosen by price: several of its cells also lie in other quads, but no combination of those quads comes close to one literal for eight cells. The corner quad $y'w'$ is chosen by census: m0 and m8 force it, and no cheaper reading of those four cells exists. A minimal cover takes both, and the engine certifies the result on all sixteen rows: $E = z + y'w'$, three literals in two terms, against the canonical form's 10 terms × 4 = 40 literals. The naive corner pairing would have paid 6 literals where the quad pays 2 — and worse, it would have left the impression that pairing is sound policy at the corners.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The corner reflex',
    text: "Train the reflex now: the moment a four-variable map shows a 1 at any corner, sweep your eyes across all four corners before pairing anything. The corners {m0, m2, m8, m10} are one quad — $y'w'$, two literals — and on E-style questions the census makes that quad essential, so skipping it does not merely cost literals, it breaks minimality outright. GATE papers lean on this trap: a corner-placed 1 rewards candidates who learned the map as a torus and punishes those who learned it as a flat grid. The census table above is the proof you can reproduce under exam pressure: list the corner cell's pairs, watch them fall inside the quad, and conclude.",
  },
  {
    kind: 'para',
    text: "Both witnesses so far were sum-of-products readings of a function's 1s — the natural output of 2.3's minterm lists. But every map carries a second population: the 0s, which are precisely the 1s of the complement. Sometimes that population groups more cleanly than the 1s do, and the prize for reading it is a product-of-sums — the form that 2.3's $\\Pi$-lists promised and that OR–AND and NOR–NOR hardware, the subject of lesson 3.3, consumes directly. The next witness is engineered to make the 0s the cheaper population, and to walk the full chain from grouped zeros to a factored product of sums.",
  },

  {
    kind: 'heading',
    text: 'Grouping the Zeros: Product-of-Sums from the Same Map',
  },
  {
    kind: 'para',
    text: "Meet $H$, with ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$ and therefore zeros at $\\Sigma(0,1,2,3,5,9,13)$. In the language of lesson 2.3 the two lists name the same function twice: $H = \\Sigma(4,6,7,8,10,11,12,14,15) = \\Pi(0,1,2,3,5,9,13)$, a minterm list and a maxterm list respectively. Nine ones and seven zeros — neither population wins by count, and that is exactly the point. The move is to treat the zeros as the 1s of $H'$: draw them on the same sixteen-cell map, group them by every rule you already own, read off the sum-of-products of $H'$, and complement the result with De Morgan. It is the same instinct as lesson 1.3's complement arithmetic: when the direct population is awkward, compute with its complement and convert at the end.",
  },
  {
    kind: 'para',
    text: "Lay the zeros out. The entire top row — cells {0, 1, 2, 3}, the row $xy = 00$ — is zero: $x = 0$ and $y = 0$ hold across it while $z$ and $w$ vary, so as a group of $H'$ it reads the product $x'y'$. And the second column, $zw = 01$ — cells {1, 5, 9, 13} — is zero from top to bottom: $z = 0$ and $w = 1$ hold across it, so it reads $z'w$. The two quads share only m1, and together they account for all seven zeros: $H' = x'y' + z'w$, engine-verified on all sixteen rows. No pairs, no leftovers — the zero population partitions into two clean rectangles, which is precisely the structure the ones lack.",
  },
  {
    kind: 'figure',
    caption: "H as twin maps. Left: the nine 1s — dense, but they hide no octet and force four overlapping quads. Right: the seven 0s grouped as the top-row quad {0, 1, 2, 3}, which contributes the sum term $(x + y)$, and the $zw = 01$ column quad {1, 5, 9, 13}, which contributes $(z + w')$. Grouping the 0s is simply reading the map of $H'$.",
    svg: dld32PosTwinSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. From the zeros of H to a product of sums.',
    steps: [
      "Take the zero list {0, 1, 2, 3, 5, 9, 13} and lay it on the sixteen-cell map exactly as you would lay a list of 1s — this is the map of the complement function $H'$.",
      "So the top row {0, 1, 2, 3} is a quad with $x = 0$ and $y = 0$ constant: inside $H'$ it reads the product $x'y'$.",
      "Now the column $zw = 01$ — cells {1, 5, 9, 13} — is a second quad with $z = 0$ and $w = 1$ constant: it reads $z'w$.",
      "Check the cover: four cells plus four cells with exactly one shared cell m1 makes seven — the whole zero list — so $H' = x'y' + z'w$, and the engine confirms this equality on all sixteen rows.",
      "Hence complement with De Morgan: $H = (x'y' + z'w)' = (x'y')' \\cdot (z'w)' = (x + y)(z + w')$, and the engine confirms the result equals the ones list $\\Sigma(4,6,7,8,10,11,12,14,15)$ on all sixteen rows.",
    ],
    answer: "$H = (x + y)(z + w')$ — two sum terms, four literals.",
  },
  {
    kind: 'derivation',
    title: 'The maxterm reading, once slowly',
    statement: "Why does the zero-group {1, 5, 9, 13} become the sum term $(z + w')$ and not $(z' + w)$? Walk one group with full care — this is the step every hurried solver gets backwards.",
    steps: [
      {
        label: 'Read the group as a product for H′',
        formula: "z'w",
        explanation: "Inside the complement function H′, the group is an ordinary SOP quad: the bit held at 0 (z) contributes a complemented literal, the bit held at 1 (w) contributes a plain literal — the minterm-style rule from lesson 2.3.",
      },
      {
        label: 'Complement the product',
        formula: "(z'w)' = z + w'",
        explanation: "De Morgan turns the AND into an OR and complements every literal: z′ becomes z, and w becomes w′. What was a product term of H′ is now a sum term of H.",
      },
      {
        label: 'Read the law off the result',
        explanation: "In the final sum term, a variable held at 0 across the zero-group appears uncomplemented, and a variable held at 1 appears complemented — the exact mirror image of the minterm reading. That is the maxterm reading law.",
      },
    ],
    result: "zero-group {1, 5, 9, 13} with $z = 0$, $w = 1$ → sum term $(z + w')$ — 0s read plain, 1s read complemented.",
  },
  {
    kind: 'equation',
    latex: "H = (x'y' + z'w)' = (x'y')' \\cdot (z'w)' = (x + y)(z + w')",
    note: 'De Morgan applied to the grouped zeros: each product of H′ becomes one sum of H. The engine verifies the final equality against the ones list on all sixteen rows.',
  },
  {
    kind: 'para',
    text: "Now the bill, which is where the product of sums earns its keep. The POS costs 2 sums × 2 literals = 4 literals. What would the 1s have cost? The engine brute-forced the minimum SOP of the ones: four overlapping quads, $yw' + yz + xw' + xz$, for 8 literals — twice the POS price — while the canonical SOP of the nine ones would run to 9 × 4 = 36. The craft rule that falls out: price both populations before committing, and group whichever is cheaper. And note carefully what 'cheaper' means — not the smaller population, since nine ones versus seven zeros is nearly a tie, but the one that assembles into fewer, bigger, cleaner rectangles.",
  },
  {
    kind: 'table',
    caption: 'Pricing H three ways: on this function the zero population wins by two to one.',
    head: ['Form of H', 'Groups used', 'Terms', 'Literal cost'],
    rows: [
      ['Canonical SOP (the 1s as minterms)', 'nine single cells', '9 products', '36'],
      ['Best SOP of the 1s (engine minimum)', "four overlapping quads: $yw'$, $yz$, $xw'$, $xz$", '4 products', '8'],
      ['Minimal POS (group the 0s)', "{0, 1, 2, 3} → $(x + y)$; {1, 5, 9, 13} → $(z + w')$", '2 sums', '4'],
    ],
  },
  {
    kind: 'para',
    text: "Why did the ones lose so badly? Look at the shapes rather than the counts. H's nine 1s admit no octet at all — every one-literal term trips on at least one zero — so the best they can do is four overlapping quads at eight literals, each quad borrowing cells from the others. The zeros, by contrast, partition into two disjoint quads that blanket all seven cells with room to spare. Same map, same rules, radically different economies. The population with the bigger, cleaner rectangles wins, and here that population is the zeros — a fact you cannot see from the Σ-list alone and can see at a glance from the figure.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The map is bilingual',
    text: "Nothing about the map's geometry changes when you group zeros: octets are still octets, the corners are still a quad, wraparound still works. What changes is the reading rule at the very end — each zero-group becomes a sum term, with 0s read plain and 1s read complemented. In implementation terms the choice is real hardware: lesson 3.3 wires SOP covers as NAND–NAND networks and POS covers as NOR–NOR networks, exploiting the gate universality proved in lesson 2.4, and chapter 4's decoders, multiplexers and comparators will hand you functions that arrive naturally in either dress. Decide by price, not by habit.",
  },
  {
    kind: 'para',
    text: "Three of our four witnesses are now read: overlapping octets on the flagship, an essential corner quad on E, a zero-grouped POS on H. What remains is the question every engineer asks next — what happens at five variables, when sixteen cells are no longer enough? The answer keeps the map alive for one more dimension, at the price of a new discipline called layers, and then — honestly, and with a clear conscience — retires it.",
  },
]
