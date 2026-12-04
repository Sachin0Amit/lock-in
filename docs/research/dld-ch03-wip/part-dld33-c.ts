import type { Block } from '../../../src/data/library/types'
import { dld33And, dld33Or, dld33Bubble, dld33Wire, dld33Dot, dld33BubblePushSvg } from './part-dld33-a'

/* =====================================================================
 * LAST THIRD — multilevel bubble pushing; the four-NAND XOR callback;
 * the implementation ladder; terms; quiz; exercises.
 * Solution-figure builders (self-contained, seat-33 palette).
 * ===================================================================== */

const DLD33C_FONT = 'ui-sans-serif, system-ui, sans-serif'
const DLD33C_HALO = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'

/** SOLUTION FIGURE — the NOR-NOR wiring of H = (x + y)(z + w′). */
export function dld33NorNorSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33C_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'H = (x + y)(z + w′) — the OR-AND circuit and its NOR-NOR twin', '#1e293b', 13, 700))
  // ---- panel A: OR-AND ----
  p.push(t(36, 48, 'OR-AND — 2 ORs + 1 AND, one input bubble (w′)', '#2563eb', 12, 600, 'start'))
  p.push(dld33Wire([[52, 70], [150, 70]]))
  p.push(dld33Wire([[52, 88], [150, 88]]))
  p.push(dld33Wire([[52, 126], [150, 126]]))
  p.push(dld33Wire([[52, 144], [140.5, 144]]))
  p.push(dld33Bubble(145, 144))
  p.push(dld33Wire([[214, 79], [250, 79], [250, 88], [290, 88]]))
  p.push(dld33Wire([[214, 135], [250, 135], [250, 108], [290, 108]]))
  p.push(dld33Wire([[354, 98], [400, 98]]))
  p.push(dld33Or(150, 56, 64, 46))
  p.push(dld33Or(150, 112, 64, 46))
  p.push(dld33And(290, 72, 64, 52))
  p.push(t(44, 74, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 92, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 130, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 148, 'w', '#1e293b', 12.5, 600, 'end'))
  p.push(t(408, 102, 'H', '#1e293b', 12.5, 700, 'start'))
  p.push(t(280, 172, 'two gate types plus a bubble — the POS shape straight off the seat 3.2 map', '#64748b', 11))
  // ---- panel B: NOR-NOR ----
  p.push(t(36, 196, 'NOR-NOR — 3 NORs, one gate type', '#7c3aed', 12, 600, 'start'))
  p.push(dld33Wire([[52, 222], [150, 222]]))
  p.push(dld33Wire([[52, 240], [150, 240]]))
  p.push(dld33Wire([[52, 278], [150, 278]]))
  p.push(dld33Wire([[52, 296], [140.5, 296]]))
  p.push(dld33Bubble(145, 296))
  p.push(dld33Wire([[223, 231], [256, 231], [256, 240], [280.5, 240]]))
  p.push(dld33Wire([[223, 287], [256, 287], [256, 260], [280.5, 260]]))
  p.push(dld33Wire([[354, 250], [400, 250]]))
  p.push(dld33Or(150, 208, 64, 46))
  p.push(dld33Bubble(218.5, 231))
  p.push(dld33Or(150, 264, 64, 46))
  p.push(dld33Bubble(218.5, 287))
  p.push(dld33And(290, 224, 64, 52))
  p.push(dld33Bubble(285, 240))
  p.push(dld33Bubble(285, 260))
  p.push(t(44, 226, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 244, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 282, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 300, 'w', '#1e293b', 12.5, 600, 'end'))
  p.push(t(408, 254, 'H', '#1e293b', 12.5, 700, 'start'))
  p.push(t(408, 270, '(identical)', '#64748b', 10.5, 400, 'start'))
  p.push(`<path d="M 219 225 C 233 214, 262 226, 280 234" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(`<path d="M 219 293 C 233 304, 262 292, 280 266" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(t(280, 320, 'bubble meets bubble — each pair cancels', '#d97706', 11, 600))
  p.push(t(280, 334, 'the eye reads (x + y) and (z + w′) flowing into an AND', '#64748b', 11))
  p.push(t(280, 348, 'census: 1 input bubble (w′) + 3 two-input NORs — one part number', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 360" role="img" aria-label="The NOR-NOR wiring of H equals (x plus y)(z plus w prime): above, the OR-AND circuit with one OR gate summing x and y, a second OR gate summing z and w prime with w arriving through an input bubble, and an AND gate multiplying the sums; below, the NOR-NOR twin in which two NOR gates compute the complements of the two sums and feed an output NOR drawn in its alternate portrait, an AND shape with a bubble on each input, the bubble pairs cancelling so the circuit reads x plus y and z plus w prime flowing into an AND." font-family="${DLD33C_FONT}">${p.join('')}</svg>`
}

/** SOLUTION FIGURE — the AOI re-wire: the 8-literal SOP wall vs the package. */
export function dld33AoiRewireSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33C_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'F = (xy + zw)′ — the 8-literal SOP wall and the AOI package', '#1e293b', 13, 700))
  // ---- left: the SOP wall ----
  p.push(t(150, 54, 'the SOP of the 1s — 4 essential quads', '#dc2626', 12, 600))
  const andYs = [66, 110, 154, 198]
  const litSets = [['x′', 'z′'], ['x′', 'w′'], ['y′', 'z′'], ['y′', 'w′']]
  for (let g = 0; g < 4; g++) {
    const gy = andYs[g]
    const in1 = gy + 11, in2 = gy + 25
    p.push(dld33Wire([[94, in1], [100.5, in1]]))
    p.push(dld33Bubble(105, in1))
    p.push(dld33Wire([[94, in2], [100.5, in2]]))
    p.push(dld33Bubble(105, in2))
    p.push(t(88, in1 + 3, litSets[g][0], '#64748b', 10, 400, 'end'))
    p.push(t(88, in2 + 3, litSets[g][1], '#64748b', 10, 400, 'end'))
    p.push(dld33And(110, gy, 56, 36, '#dc2626'))
    const outY = gy + 18
    p.push(dld33Wire([[166, outY], [196, outY], [196, 76 + 30 + 29 * g], [220, 76 + 30 + 29 * g]]))
  }
  p.push(dld33Or(220, 76, 64, 148, '#dc2626'))
  p.push(dld33Wire([[284, 150], [300, 150]]))
  p.push(t(296, 142, 'F', '#1e293b', 11.5, 700))
  p.push(t(322, 155, '≡', '#1e293b', 16, 700))
  p.push(t(150, 240, '8 bubbled inputs · 4 two-input ANDs · 1 four-input OR', '#64748b', 10.5))
  p.push(t(150, 254, 'all four quads essential — m5, m6, m9, m10 force them', '#64748b', 10.5))
  p.push(t(150, 268, '1s Σ(0, 1, 2, 4, 5, 6, 8, 9, 10) — engine-pinned', '#64748b', 10.5))
  // ---- right: the AOI package ----
  p.push(t(448, 54, 'the AOI package — the De Morgan form', '#059669', 12, 600))
  p.push(dld33Wire([[372, 88], [380, 88]]))
  p.push(dld33Wire([[372, 104], [380, 104]]))
  p.push(dld33Wire([[372, 152], [380, 152]]))
  p.push(dld33Wire([[372, 168], [380, 168]]))
  p.push(dld33And(380, 76, 56, 40, '#059669'))
  p.push(dld33And(380, 140, 56, 40, '#059669'))
  p.push(dld33Wire([[436, 96], [452, 96], [452, 117], [470, 117]]))
  p.push(dld33Wire([[436, 160], [452, 160], [452, 139], [470, 139]]))
  p.push(dld33Or(470, 100, 60, 56, '#059669'))
  p.push(dld33Bubble(534.5, 128))
  p.push(dld33Wire([[539, 128], [548, 128]]))
  p.push(t(545, 118, 'F', '#1e293b', 11, 700))
  p.push(t(368, 92, 'x', '#64748b', 10.5, 400, 'end'))
  p.push(t(368, 108, 'y', '#64748b', 10.5, 400, 'end'))
  p.push(t(368, 156, 'z', '#64748b', 10.5, 400, 'end'))
  p.push(t(368, 172, 'w', '#64748b', 10.5, 400, 'end'))
  p.push(t(444, 90, 'xy', '#64748b', 10, 400, 'start'))
  p.push(t(444, 154, 'zw', '#64748b', 10, 400, 'start'))
  p.push(t(448, 196, '4 inputs · 2 ANDs · 1 OR · 1 output bubble', '#64748b', 10.5))
  p.push(t(448, 212, '(xy + zw)′ = (x′ + y′)(z′ + w′)', '#1e293b', 11.5, 600))
  p.push(t(448, 228, 'the package wires the 4-literal factored form', '#64748b', 10.5))
  p.push(t(280, 256, 'same truth table — the factorization saves four literals and eight input bubbles', '#059669', 11.5, 600))
  p.push(t(280, 274, 'the AOI is the NOR-NOR wiring of the factored form, with the input bubbles absorbed into the package', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 288" role="img" aria-label="The AOI re-wire: on the left, the honest sum-of-products build of the function with ones at minterms 0, 1, 2, 4, 5, 6, 8, 9 and 10 — four two-input AND gates, each input complemented through a bubble, eight bubbles in all, feeding a four-input OR gate; on the right, the AND-OR-INVERT package — two AND gates forming xy and zw, an OR gate, and one output bubble — taking four uncomplemented inputs; the identity (xy plus zw) prime equals (x prime plus y prime)(z prime plus w prime) shows both circuits realize the same function at four literals instead of eight." font-family="${DLD33C_FONT}">${p.join('')}</svg>`
}

/** SOLUTION FIGURE — the four-NAND XOR, seat 2.4's construction re-verified. */
export function dld33XorSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33C_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'x ⊕ y from four NANDs — seat 2.4’s construction, re-verified', '#1e293b', 13, 700))
  p.push(dld33Wire([[60, 50], [310, 50], [310, 57], [330, 57]]))
  p.push(dld33Dot(180, 50))
  p.push(dld33Wire([[180, 50], [180, 73], [200, 73]]))
  p.push(dld33Wire([[60, 170], [310, 170], [310, 149], [330, 149]]))
  p.push(dld33Dot(180, 170))
  p.push(dld33Wire([[180, 170], [180, 89], [200, 89]]))
  p.push(dld33Wire([[267, 82], [300, 82]]))
  p.push(dld33Dot(300, 82))
  p.push(dld33Wire([[300, 82], [300, 73], [330, 73]]))
  p.push(dld33Wire([[300, 82], [312, 82], [312, 133], [330, 133]]))
  p.push(dld33Wire([[397, 66], [428, 66], [428, 102], [450, 102]]))
  p.push(dld33Wire([[397, 142], [428, 142], [428, 122], [450, 122]]))
  p.push(dld33Wire([[521, 112], [540, 112]]))
  p.push(dld33And(200, 60, 58, 44))
  p.push(dld33Bubble(262.5, 82))
  p.push(dld33And(330, 44, 58, 44))
  p.push(dld33Bubble(392.5, 66))
  p.push(dld33And(330, 120, 58, 44))
  p.push(dld33Bubble(392.5, 142))
  p.push(dld33And(450, 88, 62, 48))
  p.push(dld33Bubble(516.5, 112))
  p.push(t(54, 54, 'x', '#1e293b', 12, 600, 'end'))
  p.push(t(54, 174, 'y', '#1e293b', 12, 600, 'end'))
  p.push(t(534, 100, 'x ⊕ y', '#1e293b', 11.5, 700))
  p.push(t(229, 118, 'n1 = (x·y)′', '#64748b', 10.5))
  p.push(t(359, 36, 'n2 = x′ + y', '#64748b', 10.5))
  p.push(t(359, 182, 'n3 = x + y′', '#64748b', 10.5))
  p.push(t(481, 152, 'n4 = (n2·n3)′', '#64748b', 10.5))
  p.push(t(280, 216, 'n4 = ((x′ + y)(x + y′))′ = (x′y′ + xy)′ = x ⊕ y', '#64748b', 11))
  p.push(t(280, 234, '4 NANDs, one gate type — engine-verified on all 4 rows (seat 2.4 census, re-run for this chapter)', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 248" role="img" aria-label="The four-NAND exclusive-OR: n1 is NAND of x and y and branches to both n2, which is NAND of x and n1 reading x prime plus y, and n3, which is NAND of y and n1 reading x plus y prime; the output n4 is NAND of n2 and n3, equal to the complement of x prime y prime plus x y, which is x exclusive-or y; four NAND gates, one gate type, engine-verified on all four rows." font-family="${DLD33C_FONT}">${p.join('')}</svg>`
}

export const blocks33c: Block[] = [
  {
    kind: 'heading',
    text: 'Multilevel circuits: pushing bubbles',
  },
  {
    kind: 'para',
    text: "The two-level laws have one structural precondition, inherited straight from their proofs: the circuit must actually have two levels, a plain row of first-level gates feeding one output gate. Real designs keep violating that precondition. Seat 3.2's five-variable witness was read in layers, the arithmetic blocks of chapter 4 will nest sum and carry logic three and four gates deep, and any expression that mixes a product of a sum with a bare product — like the one this section converts — is multilevel by birth. For these circuits there is no plug-in formula; there is a *craft*, and its name is **bubble pushing**: walking inversions through the diagram gate by gate until every gate wears the same shape. The function never changes during the walk — only the drawing does — and the engine verifies that promise on our pinned witness below, row by row.",
  },
  {
    kind: 'para',
    text: "Here is the witness, chosen by the engine for this seat: $F = x(y + z') + y'z$. Drawn as it arrives, the circuit is a genuinely mixed bag: two NOT gates manufacture $y'$ and $z'$; an OR gate forms $y + z'$; one AND multiplies that sum by $x$; a second AND forms the product $y'z$; and a final OR sums the two products. Six gates, three gate types — NOT, AND and OR — and a bill of materials to match. A straight two-level conversion is impossible here, because the first AND's input is a *gate output*, not a literal: the levels are three deep, not two.",
  },
  {
    kind: 'para',
    text: "The conversion begins with an observation of algebra, not of drawing, and it is the kind of look-twice move that separates engineers from button-pressers. The second product, $y'z$, is by De Morgan the complement of the sum already sitting on the board: $y'z = (y + z')'$. So both product terms hang from the *same* sum — call it $s = y + z'$ — and the whole function collapses to $F = x \\cdot s + s'$. One NOT, one AND and one OR of the original six gates have just dissolved into an identity, and what remains is a shape the NAND law already knows how to handle: a product, and the complement of a signal, both fated to meet inside NAND symbols.",
  },
  {
    kind: 'example',
    title: 'Illustration 3. Bubble-push F = x(y + z′) + y′z to four NANDs',
    steps: [
      "Take the pinned function $F = x(y + z') + y'z$ and the rewrite from the panel above: $s = y + z'$, so $F = x \\cdot s + s'$ with $s' = y'z$.",
      "So, wire the sum first: $g_1 = \\text{NAND}(y, y) = y'$ — a NAND with its two inputs tied together is an inverter, the classic spare-gate trick — and $g_2 = \\text{NAND}(g_1, z) = (y'z)' = y + z' = s$.",
      "Now, form the product branch: $g_3 = \\text{NAND}(x, g_2) = (x \\cdot s)'$, the complemented first product.",
      "Check the output gate with De Morgan: $\\text{OUT} = \\text{NAND}(g_3, g_2) = (g_3 \\cdot g_2)' = g_3' + g_2' = x \\cdot g_2 + g_2'$ — the first summand is the product $x(y + z')$, and the second is $g_2' = y'z$, the second product delivered *free* as the complement of the sum gate. Every inversion in the net lives inside a NAND's own output bubble; no other bubble exists.",
      "Hence $F$ is realized by exactly 4 NANDs and zero other gate types — the engine simulated this net equal to $F$ on all 8 rows — and the original six-gate, three-type circuit has become a one-type circuit with two gates to spare.",
    ],
    answer: 'F = x(y + z′) + y′z as g1 = NAND(y, y), g2 = NAND(g1, z), g3 = NAND(x, g2), OUT = NAND(g3, g2) — 4 NANDs, zero other types, engine-verified on all 8 rows',
  },
  {
    kind: 'figure',
    caption:
      'The multilevel bubble-push walk in three panels. Panel 1: the original mixed circuit for F = x(y + z′) + y′z — two NOTs, an OR for y + z′, two ANDs, and an output OR: six gates, three types. Panel 2: the rewrite — since y′z = (y + z′)′, both products hang from the single sum s = y + z′, and the circuit shrinks to one OR, one AND and two bubbles. Panel 3: the all-NAND net — g1 = NAND(y, y) = y′, g2 = NAND(g1, z) = y + z′, g3 = NAND(x, g2), OUT = NAND(g3, g2) = x·g2 + g2′ = F: four identical gates, every inversion inside a NAND symbol.',
    svg: dld33BubblePushSvg(),
  },
  {
    kind: 'algorithm',
    title: 'Bubble pushing — converting any circuit to one gate type',
    lines: [
      { code: 'draw: render the circuit from its minimal expression — NOTs, ANDs, ORs and all', note: 'seats 3.1/3.2 already minimized the expression' },
      { code: 'choose: NAND for SOP-shaped circuits, NOR for POS-shaped circuits', note: 'read the polarity the map preferred' },
      { code: 'rewrite: hunt for identities first — a product that is the complement of a sum collapses a whole branch', note: 'the y′z = (y + z′)′ move of Illustration 3' },
      { code: 'push: complement a gate output while moving the inversion inward', note: "(ab)' = a' + b' flips an AND shape to an OR shape as it travels" },
      { code: 'pair: every bubble you create must meet another bubble', note: 'an output bubble feeds the next gate’s input bubble' },
      { code: 'cancel: two bubbles on one wire annihilate — insert pairs freely', note: 'double inversion is the identity' },
      { code: 'finish: no unpaired bubble may face the outside world', note: 'input-side bubbles are complemented literals; an output-side bubble complements the function' },
    ],
    note: 'One gate type survives: NAND for sum-of-products shapes, NOR for product-of-sums shapes. The function never changes — only the drawing does.',
  },
  {
    kind: 'para',
    text: "Two honest remarks keep this craft in proportion. First, bubble pushing is not always a *shrink*: on some circuits the all-NAND form needs a gate or two more than the mixed original, because inversions that arrived free (as wire bubbles) sometimes must be materialized as tied-input NANDs, exactly as $g_1$ materialized $y'$. The economics that justifies the walk is the *type* count — one part number — not the gate count, and in the flagship witness we were lucky enough to win on both: 4 NANDs against 6 gates of 3 types. Second, the discipline of the algorithm's last line is where every mark is lost and every board is misbuilt: an unpaired bubble at an input quietly complements a literal, an unpaired bubble at the output quietly complements the function, and neither error shows up until the truth table is checked. The engine checked ours — all 8 rows — and that is the standard your own work should meet.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Moving a bubble changes the gate it sits on',
    text: "A bubble is not luggage you can slide along a wire for free. Pushing an inversion *through* a gate flips the gate's shape: through an AND it emerges from an OR (De Morgan), through an OR it emerges from an AND, through a NOT it vanishes entirely. Students who move bubbles while keeping shapes unchanged are silently redesigning the circuit at every step. Move a bubble, flip the shape — the two moves are one move.",
  },
  {
    kind: 'heading',
    text: 'The four-NAND XOR, revisited',
  },
  {
    kind: 'para',
    text: "Seat 2.4's universality census made a specific promise on its way to proving NAND universal: the exclusive-OR — the least NAND-like function imaginable, the one that outputs 1 exactly when its inputs *disagree* — is reachable with just four NAND gates. This chapter's engine re-verified that promise on all 4 rows, and the construction deserves a second look now that you can read it natively. The net: $n_1 = \\text{NAND}(x, y) = (xy)'$; then $n_2 = \\text{NAND}(x, n_1) = (x \\cdot (xy)')' = (xy')' = x' + y$, and dually $n_3 = \\text{NAND}(y, n_1) = x + y'$; finally $n_4 = \\text{NAND}(n_2, n_3) = \\big((x' + y)(x + y')\\big)' = (x'y' + xy)' = x \\oplus y$. Every intermediate signal is a complemented product or a sum of complements — the net is De Morgan all the way down, which is precisely why NANDs suffice.",
  },
  {
    kind: 'para',
    text: "The callback matters for more than sentiment. Exclusive-OR is the load-bearing gate of digital arithmetic — the sum bit of a half adder is $x \\oplus y$, the parity generators of chapter 1's error-detection codes are trees of it, and the comparators of chapter 4 are built from its complement. A design shop that has standardized on NAND therefore loses nothing: four packages build the parity gate, the tied-input trick builds any inverter, and the two-level laws build every minimal SOP and POS the map method can produce. Universality, it turns out, is not a theoretical nicety — it is a purchasing policy.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One part number, whole subsystems',
    text: "Tally what this seat has made reachable from NAND packages alone: every two-level SOP (the NAND law), every inverter (tied inputs), the exclusive-OR (four gates), and — by the NOR dual, if your family is NOR-based — every two-level POS. Between them and the multilevel push, the only circuits left over are those whose *speed* demands native AND-OR silicon, which is a different constraint with a different price tag. Logical reachability was settled in seat 2.4; this seat settled the practical question of what it costs.",
  },
  {
    kind: 'heading',
    text: 'The implementation ladder',
  },
  {
    kind: 'para',
    text: "Stand back and the chapter's structure becomes a ladder with rungs in a fixed order. Rung one: *minimize* — seat 3.1 grouped the 1s of two- and three-variable maps, seat 3.2 extended the craft to four and five variables and to the zeros for products of sums. Rung two: *re-wire* — this seat converted the minimal forms to one gate type, priced the package families, and pushed bubbles through everything multilevel. The order is not negotiable, because each rung consumes the output of the one below: converting an *unminimized* expression merely builds a larger all-NAND circuit, and the history of the 7400 era is full of boards that paid for exactly that mistake. Minimize first, then re-wire — the algebra shrinks the problem before the silicon prices it.",
  },
  {
    kind: 'para',
    text: "The cost model that runs the whole ladder deserves one clean statement, because the GATE examination and the engineering desk share it. **Literals are input pins** — every literal in the expression is a wire that must arrive at a gate, complemented or plain. **Gates are packages** — every term is a gate, every level is a row of them. **Types are part numbers** — every distinct gate behaviour on the board is a line on the purchase order and a slot in the test fixture. The map method minimizes the first two counts; this seat's conversions collapse the third to one; and the AOI and OAI packages show the industry pre-packaging the whole ladder's answer for its favourite functions. When an exam question asks 'the minimum number of NAND gates required to realize…', it is walking you up this ladder and charging you for the view from each rung.",
  },
  {
    kind: 'para',
    text: "One rung remains, and it is the next seat's. The map method — for all its power — is an eye method: it relies on a human seeing the biggest legal groups, and it scales badly past five variables. Seat 3.4 does two things about that. It introduces **don't-care conditions**, the input combinations that cannot occur (BCD and excess-3 codes from seat 1.6 are the canonical suppliers) and may therefore be spent as 1s or 0s, whichever shrinks the cover — the engine's own census shows a BCD detector dropping from 9 literals to 5 when its six never-occur rows are spent. And it builds the **tabulation method** of Quine and McCluskey, which rediscovers prime implicants and essential ones by systematic pairing instead of by sight, and therefore runs on a machine. The handshake between algebra and silicon that this seat completed becomes, in the next, a handshake between mathematics and automation.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The seat in one sentence',
    text: "Minimize in the polarity the map prefers, then convert: sums of products go NAND-NAND, products of sums go NOR-NOR, packaged complements go AOI or OAI, and everything multilevel goes by bubble pushing — one gate type on the board, the same truth table in the socket.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'two-level implementation', def: 'a circuit in which every input signal passes through at most two gates before reaching the output; the fastest shape a Boolean function can wear.' },
      { term: 'AND-OR structure', def: 'a level of AND gates feeding one OR gate; the natural circuit for a sum of products, convertible wholesale to NAND-NAND.' },
      { term: 'OR-AND structure', def: 'a level of OR gates feeding one AND gate; the natural circuit for a product of sums, convertible wholesale to NOR-NOR.' },
      { term: 'two-level NAND law', def: 'the identity F = AB + CD = ((AB)′·(CD)′)′: an AND-OR circuit and its NAND-NAND twin compute one function.' },
      { term: 'two-level NOR law', def: 'the dual identity F = (A + B)(C + D) = ((A + B)′ + (C + D)′)′: an OR-AND circuit and its NOR-NOR twin compute one function.' },
      { term: 'alternate graphic symbol', def: 'the second standard portrait of an inverting gate: a NAND may be drawn as an OR shape with input bubbles, a NOR as an AND shape with input bubbles — De Morgan as a drawing rule.' },
      { term: 'bubble-to-bubble reading', def: 'the drawing discipline in which an output bubble feeds an input bubble, the pair cancels, and the eye follows the unbroken logical signal through all-inverting hardware.' },
      { term: 'AND-OR-INVERT (AOI)', def: 'a single package computing (xy + zw)′ — a level of ANDs, an OR, and an output inversion; the De Morgan factorization (x′ + y′)(z′ + w′) sold as silicon.' },
      { term: 'OR-AND-INVERT (OAI)', def: 'the dual package computing ((x + y)(z + w))′ — a level of ORs, an AND, and an output inversion.' },
      { term: 'bubble pushing', def: 'the gate-by-gate procedure for converting a multilevel circuit to one gate type: move inversions inward, flipping gate shapes as they pass, pairing and cancelling bubbles, leaving none unpaired at the boundary.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The two-level law converts the AND-OR circuit for F = AB + CD to NAND-NAND. What replaces the output OR gate?',
        options: [
          'A NOR gate — an OR shape with an output bubble, computing a complemented sum',
          'A NAND gate whose inputs are the outputs of the two first-level NANDs',
          'An AND gate followed by a separate NOT gate',
          'A NOR gate, because a sum of products is POS-shaped and the dual law applies',
          'Two NAND gates in series, cascaded after the first level',
        ],
        answer: 1,
        explain: "The law reads $F = AB + CD = \\big((AB)'(CD)'\\big)'$: the output stage is a single NAND over the two first-level NAND outputs — option 1. Option 0's NOR would compute $\\big((AB)' + (CD)'\\big)' = AB \\cdot CD$, a product rather than the wanted sum. Option 2 inserts a gate the law does not need — the inversion already lives inside the NAND's own output bubble. Option 3 invokes the dual law on an SOP-shaped function; the NOR law belongs to products of sums. Option 4's cascade strings gates where two levels suffice and never combines the two products at once.",
      },
      {
        q: 'A data sheet draws a gate as an OR shape with a bubble on each input and no bubble on the output. What single gate is it, and what does it compute?',
        options: [
          'A NOR — it computes (a + b)′',
          'An AND — it computes a·b',
          'An exclusive-OR — it computes a ⊕ b',
          'Two separate NOT gates, one per input wire',
          'A NAND — the OR shape with input bubbles is its alternate portrait, computing a′ + b′ = (ab)′',
        ],
        answer: 4,
        explain: "By De Morgan $(ab)' = a' + b'$: the bubbles complement the arriving inputs, the OR shape sums the complements, and the package computes the NAND function — option 4, the alternate graphic symbol. Option 0 misplaces the inversion: a NOR wears one bubble, on its output, never one on each input. Option 1 forgets that the bubbles invert before anything else — a plain AND wears no bubbles at all. Option 2 invents a parity function no single static shape draws this way. Option 3 splits the package in two: one OR-ed output wire leaves it, so the drawing is one gate, not a pair of inverters.",
      },
      {
        q: 'The AOI gate computes F = (xy + zw)′. The engine’s minimum SOP of its 1s costs 8 literals. Why does the package cost so much less than that reading suggests?',
        options: [
          'The census is wrong — a cheaper SOP of the 1s exists and the engine missed it',
          'The package exploits don’t-care conditions to skip four minterms',
          'The 1s and 0s were swapped before minimizing',
          'De Morgan factors the same function as (x′ + y′)(z′ + w′) — 4 literals — and the AOI wires exactly that factorization',
          'The package hides four internal NOT gates that the literal count excludes',
        ],
        answer: 3,
        explain: "Option 3 is the pinned fact: $(xy + zw)' = (x' + y')(z' + w')$ by De Morgan — four literals — and the package's internal AND-OR-plus-output-bubble is precisely that wiring. Option 0 fails because the engine census is exhaustive: all four quads are essential (m5, m6, m9 and m10 each force one), so no cheaper SOP of those 1s exists. Option 1 fails because all 16 minterms are specified — nine 1s, seven 0s, no don't-cares in sight; those arrive in seat 3.4. Option 2 would minimize the complement rather than the function. Option 4 fails because the package needs no hidden inverters: its inputs arrive uncomplemented, and the economy is algebraic factoring, not concealed hardware.",
      },
      {
        q: 'In the NAND-only realization of F = x(y + z′) + y′z, the first two gates are g1 = NAND(y, y) and g2 = NAND(g1, z). What does g2 output?',
        options: [
          '(y + z′)′',
          'y′·z',
          'y + z′',
          'y·z′',
          'x·(y + z′)',
        ],
        answer: 2,
        explain: "Gate g1 ties both inputs to y, so $g_1 = (y \\cdot y)' = y'$; then $g_2 = (y' \\cdot z)' = y + z'$ by De Morgan — option 2, the sum the whole net hangs from. Option 0 inverts that sum: it is $g_2'$, and it reappears later as the free second product $y'z$ at the output gate. Option 1 is the product inside g2 before its output inversion. Option 3 swaps which literal carries the prime — that would be a NAND of y with z′, a different gate feeding a different function. Option 4 names the product formed by the *next* gate, $g_3 = \\text{NAND}(x, g_2)$, not g2's own output.",
      },
      {
        q: 'A controller spec arrives as the product of sums G = (x + y′)(x′ + z). The cheapest one-gate-type wiring is —',
        options: [
          'Two 2-input NORs feeding one 2-input NOR — the NOR-NOR dual of the NAND law',
          'Two 2-input NANDs feeding one NAND — the same law applied unchanged',
          'An AND-OR circuit, because a product of sums is SOP-shaped',
          'A NOR followed by a NAND, mixing families for speed',
          'Impossible — a product of sums cannot be built from a single gate type',
        ],
        answer: 0,
        explain: "Option 0 is this lesson's engine-pinned witness: $(A + B)(C + D) = \\big((A + B)' + (C + D)'\\big)'$, so each sum becomes a NOR (input bubbles supply x′ and y′) and the output stage is a NOR — the net simulates equal to G on all 8 rows. Option 1 applies the SOP law to a POS function; NAND-NAND computes sums of products and would need a re-factorization first. Option 2 inverts the shape — a product of sums is OR-AND, exactly the structure the NOR law converts. Option 3 abandons the one-type economics for no gain; the two-level laws already reach the minimum gate count. Option 4 is false by seat 2.4's universality census — every function is one-gate-type reachable, POS functions via the dual law.",
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: "Draw the NAND-NAND wiring for the cover P net $F = xy' + x'z + yz$ — seat 3.1's witness $G = \\Sigma(1, 3, 4, 5, 7)$ — and give its census.",
            solution: [
              "Take the expression: three 2-literal products, $xy'$, $x'z$ and $yz$ — so the first level is three two-input NAND gates, one per product, and the output stage is one three-input NAND.",
              "So, place the complemented literals: $x'$ feeds the second gate and $y'$ the first, each arriving as a bubble on its wire; $z$ appears only uncomplemented, so no bubble rides a $z$ wire.",
              "Check the census against the engine: 2 NOT (input bubbles) + 3 two-input NAND + 1 three-input NAND — exactly the engine's census line for this net.",
              "Hence the net simulates equal to $xy' + x'z + yz$, that is to $G = \\Sigma(1, 3, 4, 5, 7)$, on all 8 rows — one gate type, four packages.",
            ],
            answer: '2 input bubbles (x′, y′) + 3 two-input NANDs + 1 three-input NAND — equal to G on all 8 rows',
          },
          {
            q: 'A data sheet shows a gate drawn as an OR shape with a bubble on each input and no output bubble. Which single gate is this, what does it compute, and which identity licenses the drawing?',
            solution: [
              'Take the drawing: input wires a and b each pass through a bubble, becoming $a\u2032$ and $b\u2032$ inside, and an OR shape sums them — the gate computes $a\u2032 + b\u2032$.',
              'So, apply De Morgan: $a\u2032 + b\u2032 = (ab)\u2032$ — the complement of a product — which is the NAND function.',
              'Check against the pinned census: the engine verifies $(ab)\u2032 = a\u2032 + b\u2032$ on all 4 rows, so both portraits compute one truth table.',
              'Hence the package is a two-input NAND drawn in its alternate graphic symbol — the very portrait this lesson uses for output stages so that bubbles pair.',
            ],
            answer: 'a two-input NAND — it computes (ab)′ = a′ + b′, engine-verified on all 4 rows',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Re-wire seat 3.2's POS winner $H = (x + y)(z + w')$ as a NOR-NOR circuit, draw it with the output stage in its alternate portrait, and give the census.",
            solution: [
              "Take H — engine-pinned on all 16 rows with 1s at $\\Sigma(4, 6, 7, 8, 10, 11, 12, 14, 15)$ — and its OR-AND circuit: OR(x, y), OR(z, w') with $w$ through an input bubble, then one AND.",
              "So, apply the dual law: the first-level NORs compute $(x + y)'$ and $(z + w')'$, and the output NOR delivers $\\big((x + y)' + (z + w')'\\big)' = (x + y)(z + w') = H$.",
              "Now, draw the output stage in its alternate portrait — an AND shape with a bubble on each input — so its bubbles pair with the first-level output bubbles and the diagram reads like the OR-AND original.",
              "Check the census: 1 input bubble (w') + 3 two-input NORs — one gate type, one part number. The conversion law itself is engine-verified on the sibling witness $G = (x + y')(x' + z)$ on all 8 rows.",
            ],
            answer: '3 two-input NORs + 1 input bubble (w′) — all-NOR; H pinned on all 16 rows',
            figures: [
              {
                caption:
                  'The NOR-NOR wiring of H = (x + y)(z + w′). Above: the OR-AND circuit — two ORs and an AND, with w arriving through an input bubble. Below: the NOR-NOR twin — two NORs feeding an output NOR drawn as an AND shape with input bubbles; each first-level output bubble pairs with an output-stage input bubble and cancels, so the eye reads (x + y) and (z + w′) flowing into an AND.',
                svg: dld33NorNorSvg(),
              },
            ],
          },
          {
            q: "An AOI gate computes $F = (xy + zw)'$. Write the engine's minimum SOP of the 1s, prove all four quads essential, and price the form the package actually wires.",
            solution: [
              'Take the census: F is 1 at $\\Sigma(0, 1, 2, 4, 5, 6, 8, 9, 10)$ and 0 at $\\{3, 7, 11, 12, 13, 14, 15\\}$ — engine-pinned on all 16 rows.',
              'So, read the four quads: $x\u2032z\u2032 = \\Sigma(0, 1, 4, 5)$, $x\u2032w\u2032 = \\Sigma(0, 2, 4, 6)$, $y\u2032z\u2032 = \\Sigma(0, 1, 8, 9)$ and $y\u2032w\u2032 = \\Sigma(0, 2, 8, 10)$ — the minimum SOP is $x\u2032z\u2032 + x\u2032w\u2032 + y\u2032z\u2032 + y\u2032w\u2032$, eight literals.',
              'Now, prove essentiality: m5 lies in no quad but $x\u2032z\u2032$; m6 in none but $x\u2032w\u2032$; m9 in none but $y\u2032z\u2032$; m10 in none but $y\u2032w\u2032$ — four private minterms, four forced quads, with m0 legally covered by all four at once.',
              'Check the package form: De Morgan factors F as $(x\u2032 + y\u2032)(z\u2032 + w\u2032)$ — four literals — and the AOI wires exactly that: two ANDs form xy and zw (each the NOR of complemented literals with its bubbles absorbed), and the output stage NORs them.',
              'Hence the SOP wall costs 8 literals, 8 input bubbles, 4 ANDs and a 4-input OR, while the package costs 4 inputs, 2 ANDs, 1 OR and 1 output bubble — same truth table, half the literals, none of the bubbles.',
            ],
            answer: 'minimum SOP x′z′ + x′w′ + y′z′ + y′w′ (8 literals, all four quads essential); package form (x′ + y′)(z′ + w′) — 4 literals',
            figures: [
              {
                caption:
                  'The AOI re-wire. Left: the honest SOP-of-1s build — four two-input ANDs, every input complemented through a bubble (eight bubbles), feeding a four-input OR. Right: the AOI package — two ANDs and an OR with a single output bubble, four uncomplemented inputs, wiring the factored form (x′ + y′)(z′ + w′). Both circuits realize F = (xy + zw)′.',
                svg: dld33AoiRewireSvg(),
              },
            ],
          },
          {
            q: "Redraw the output stage of Illustration 1's flagship net in its alternate graphic symbol and read the circuit aloud.",
            solution: [
              "Take the flagship net: three two-input NANDs — fed $x'$ and $y'$, then $y$ and $z'$, then $x$ and $z$, through their input bubbles — feeding one three-input NAND.",
              'So, redraw only the output stage: a three-input NAND is equally an OR shape with a bubble on each input; leave the first level untouched.',
              'Now, watch the pairs form: each first-level output bubble faces one output-stage input bubble — three pairs, three cancellations.',
              "Hence the circuit reads aloud: $x'y'$ flows in the first wire, $yz'$ in the second, $xz$ in the third, an OR shape sums them — $F = x'y' + yz' + xz$, the algebra visible again through the all-NAND hardware.",
            ],
            answer: 'the output stage becomes an OR shape with three input bubbles; the pairs cancel and the net reads x′y′ + yz′ + xz',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Reconstruct seat 2.4's four-NAND XOR, verify each gate's reading, and state the census.",
            solution: [
              'Take the net: $n_1 = \\text{NAND}(x, y) = (xy)\u2032$; $n_2 = \\text{NAND}(x, n_1)$; $n_3 = \\text{NAND}(y, n_1)$; $n_4 = \\text{NAND}(n_2, n_3)$.',
              'So, expand the middle gates: $n_2 = (x \\cdot (xy)\u2032)\u2032 = (xy\u2032)\u2032 = x\u2032 + y$, and dually $n_3 = (y \\cdot (xy)\u2032)\u2032 = x + y\u2032$.',
              'Now, the output: $n_4 = \\big((x\u2032 + y)(x + y\u2032)\\big)\u2032 = (x\u2032y\u2032 + xy)\u2032$ — the complement of the XNOR pattern, which is $x \\oplus y$.',
              'Check: 4 NANDs, one gate type, and the engine re-verified this net equal to XOR on all 4 rows for this chapter.',
              'Hence the parity family is all-NAND reachable, exactly as seat 2.4\u2032s universality census promised — one part number builds parity trees, adders and comparators alike.',
            ],
            answer: 'x ⊕ y from n1 = NAND(x, y), n2 = NAND(x, n1), n3 = NAND(y, n1), n4 = NAND(n2, n3) — 4 NANDs, engine-verified on all 4 rows',
            figures: [
              {
                caption:
                  'The four-NAND XOR: n1 = NAND(x, y) branches to both n2 = NAND(x, n1) = x′ + y and n3 = NAND(y, n1) = x + y′; the output n4 = NAND(n2, n3) = (x′y′ + xy)′ = x ⊕ y. Four NAND gates, one gate type, engine-verified on all 4 rows.',
                svg: dld33XorSvg(),
              },
            ],
          },
          {
            q: "Your minimized SOP from seat 3.1 is the cyclic cover A = x′y′ + yz′ + xz. Price the direct AND-OR realization against the NAND-NAND realization: gate count, gate types and input bubbles.",
            solution: [
              "Take the AND-OR build: three two-input ANDs — with input bubbles for $x'$, $y'$ and $z'$ — feeding one three-input OR: 4 gates, 3 gate types counting the bubbles' inverting function, 3 input bubbles.",
              'So, convert with the two-level law: three two-input NANDs and one three-input NAND, the same 3 input bubbles riding the same wires.',
              'Check the counts: 4 gates either way, 3 input bubbles either way — the conversion changes the type count, not the gate count and not the truth table.',
              'Hence the NAND-NAND net wins on the bill of materials — one logic behaviour to stock — while the engine simulated both nets equal to F on all 8 rows.',
            ],
            answer: 'AND-OR: 4 gates, 3 types, 3 bubbles; NAND-NAND: 4 gates, 1 type, 3 bubbles — same function, one part number',
          },
        ],
      },
    ],
  },
]
