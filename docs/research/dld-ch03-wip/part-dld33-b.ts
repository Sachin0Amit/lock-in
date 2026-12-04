import type { Block } from '../../../src/data/library/types'
import { dld33AlternateSymbolsSvg } from './part-dld33-a'

/* =====================================================================
 * MIDDLE THIRD — the alternate graphic symbol; the dual NOR-NOR law;
 * AND-OR-INVERT and OR-AND-INVERT as package forms.
 * ===================================================================== */

export const blocks33b: Block[] = [
  {
    kind: 'heading',
    text: 'The alternate graphic symbol: one gate, two portraits',
  },
  {
    kind: 'para',
    text: "A logic gate is defined by what it *does*, not by how it is drawn, and De Morgan's laws guarantee that every inverting gate can be drawn two honest ways. The engine pins the anchor identity for us: $(ab)' = a' + b'$, verified equal on all 4 input rows. Read as hardware, the identity says that a gate which inverts the product of its inputs — a NAND — computes exactly what a gate which ORs the complements of its inputs computes. So the *same physical NAND package* may legitimately be sketched as an AND shape with a bubble on its output, or as an OR shape with a bubble on each input. The first is called the **primary portrait**, the second the **alternate graphic symbol**, and neither is more true than the other: they are two drawings of one piece of silicon.",
  },
  {
    kind: 'table',
    caption: 'The engine-verified census behind the alternate symbol: (ab)′ and a′ + b′ agree on all 4 rows',
    head: ['a', 'b', '(ab)′', 'a′ + b′'],
    rows: [
      ['0', '0', '1', '1'],
      ['0', '1', '1', '1'],
      ['1', '0', '1', '1'],
      ['1', '1', '0', '0'],
    ],
  },
  {
    kind: 'para',
    text: "The table is worth one slow pass because it is the *entire* justification for everything drawn in this section. On the first three rows at least one input is 0, so the product $ab$ is 0, its complement is 1, and at least one complemented input is 1 to feed the OR — both columns read 1. On the last row both inputs are 1: the product is 1 and its complement collapses to 0, while both complemented inputs are 0 and their OR is 0 — both columns read 0. Four rows, four agreements, one identity — and therefore one gate with two portraits. The dual identity $(a + b)' = a' \\cdot b'$, which the engine family verifies the same way, gives the NOR its own pair of portraits: an OR shape with an output bubble, or an AND shape with a bubble on each input.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The alternate graphic symbol',
    text: "Every inverting gate has two standard drawings. The NAND is drawn either as an AND shape with an output bubble (computing $(ab)'$) or as an OR shape with input bubbles (computing $a' + b'$). The NOR is drawn either as an OR shape with an output bubble (computing $(a + b)'$) or as an AND shape with input bubbles (computing $a' \\cdot b'$). Both portraits of a gate describe the same package; choosing between them is a drawing decision, not a design decision.",
  },
  {
    kind: 'figure',
    caption:
      'The alternate-symbol panel. Row 1: one NAND drawn both ways — an AND shape with an output bubble reading (a·b)′, and an OR shape with input bubbles reading a′ + b′; the identity between them is engine-verified on all 4 rows. Row 2: one NOR drawn both ways — an OR shape with an output bubble reading (a + b)′, and an AND shape with input bubbles reading a′·b′; the dual identity. Row 3: the pairing rule — an output bubble followed by an input bubble on the same wire cancel, passing the signal x through unchanged.',
    svg: dld33AlternateSymbolsSvg(),
  },
  {
    kind: 'para',
    text: "Read the panel's two rows with the census table beside you and the equivalence stops being mysterious. In each row the left portrait carries its inversion at one place — the output — while the right portrait distributes the same inversion across the inputs; De Morgan is literally the rule for moving an inversion from one side of a gate shape to the other. Notice what does *not* change: the number of bubbles. A NAND wears exactly one bubble in either portrait, a NOR exactly one, and it is the bubble *count* that tells you a gate inverts — the shapes merely tell you where the inversion is drawn. That invariance is what makes the next idea legal.",
  },
  {
    kind: 'para',
    text: "The next idea is the drawing discipline that keeps all-NAND schematics readable, and it has a name engineers use without thinking: **bubble-to-bubble** reading. The rule is that bubbles should pair — an output bubble on one gate feeds an input bubble on the next, the two inversions cancel, and the eye follows the *unbroken logical signal* underneath the physical complemented wires. A drawing with paired bubbles reads like the plain AND-OR (or OR-AND) circuit it replaced, which is the whole point: the hardware is all-NAND, the reading is algebra. A drawing with unpaired bubbles is not wrong — it computes something — but what it computes is silently different from what the un-bubbled diagram would suggest, and that silent difference is where implementations go wrong.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The unpaired-bubble audit',
    text: "Before trusting any converted circuit, run two boundary checks. At the inputs: every complemented literal in the expression must appear as exactly one input bubble on its wire — the primes of $x'y' + yz' + xz$ demand three bubbles, no more, no less. At the output: the final gate's output bubble must either pair with nothing (the function itself is complemented) or be accounted for in the reading. An unpaired bubble at either boundary is not a style flaw; it is a different function wearing your circuit's clothes.",
  },
  {
    kind: 'para',
    text: "Now walk the flagship net again with these glasses on — it takes thirty seconds and cements the whole discipline. The NAND-NAND conversion of Illustration 1 has three first-level NANDs feeding a three-input NAND output stage. Redraw *only the output stage* in its alternate portrait: an OR shape with a bubble on each of its three inputs. Each of those input bubbles now sits face to face with a first-level output bubble, three pairs form, all three cancel — and the diagram suddenly reads aloud: $x'y'$ flows in the first wire, $yz'$ in the second, $xz$ in the third, an OR shape sums them, and the output is $F$. The hardware never changed; the drawing now tells the truth about the *logic* while the parts list tells the truth about the *silicon*. That double honesty — logic readable, silicon uniform — is the entire culture of this seat.",
  },
  {
    kind: 'heading',
    text: 'The dual law: OR-AND is NOR-NOR',
  },
  {
    kind: 'para',
    text: "Everything just built for sums of products has a mirror image for products of sums, and seat 3.2 manufactured plenty of those: when a map's 0s group more tightly than its 1s, the winner is a POS expression like $H = (x + y)(z + w')$, and the natural circuit shape is a level of OR gates feeding one AND — the **OR-AND structure**. The **two-level NOR law** converts it to a single gate type, and the proof is the dual of the NAND proof, run with the other De Morgan law. No new idea is involved — that is what duality means — but the law deserves its own derivation, because the exam desk and the lab bench both punish people who apply the NAND law to a POS expression by reflex.",
  },
  {
    kind: 'derivation',
    title: 'The two-level NOR law',
    statement: "Show that the OR-AND realization of $F = (A + B)(C + D)$ has a twin built entirely from NOR gates, with the same truth table.",
    steps: [
      {
        label: 'Insert a double complement',
        formula: "F = (A + B)(C + D) = \\big(\\big((A + B)(C + D)\\big)'\\big)'",
        explanation: "involution again: two added inversions, one of which is about to travel.",
      },
      {
        label: 'Push inward with De Morgan',
        formula: "\\big((A + B)(C + D)\\big)' = (A + B)' + (C + D)'",
        explanation: "the complement of a product is the sum of the complements — the first De Morgan law.",
      },
      {
        label: 'Recognize the NOR shape',
        formula: "F = \\big((A + B)' + (C + D)'\\big)'",
        explanation: "a gate that complements the sum of its inputs is a NOR; here its inputs are the two complemented sums.",
      },
    ],
    result: "F = (A + B)(C + D) = NOR(NOR(A, B), NOR(C, D)) — the product of sums is a NOR of NORs: one gate type, two levels, same truth table.",
  },
  {
    kind: 'formula',
    name: 'The two-level NOR law',
    latex: "F = (A + B)(C + D) = \\big((A + B)' + (C + D)'\\big)'",
    note: "The dual of the NAND law. The engine pins it on the witness $G = (x + y')(x' + z)$: the NOR-NOR wiring simulates equal to G on all 8 rows.",
  },
  {
    kind: 'para',
    text: "Walk the engine's own witness once, gate by gate. Take $G = (x + y')(x' + z)$ and its OR-AND circuit: one OR gate sums $x$ with $y'$, a second sums $x'$ with $z$, and an AND gate multiplies the two sums — with input bubbles on the $y$ and $x$ wires to supply the complemented literals. The NOR-NOR conversion replaces each OR with a NOR and the AND with a NOR: the first-level gates now deliver $(x + y')'$ and $(x' + z)'$, and the output stage computes $\\big((x + y')' + (x' + z)'\\big)' = (x + y')(x' + z)$ — the original function, reassembled from complements. The census mirrors Illustration 1 exactly: 2 input bubbles (for $x'$ and $y'$, the expression's primes) + 2 two-input NORs + 1 output NOR, one gate type, and the engine has simulated this very net equal to $G$ on all 8 rows.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price a POS winner, then re-wire it as NOR-NOR',
    steps: [
      "Take H from seat 3.2 — the POS winner, $H = (x + y)(z + w')$, engine-verified on all 16 rows with 1s at $\\Sigma(4, 6, 7, 8, 10, 11, 12, 14, 15)$. The engine priced it: 4 literals as a product of sums against 8 literals for the best sum-of-products of the 1s — the POS wins four literals to eight, which is why H is the natural NOR-NOR customer.",
      "So, draw the OR-AND circuit first: one OR gate sums $x$ and $y$; a second sums $z$ and $w'$, with $w$ arriving through an input bubble; one AND gate multiplies the sums. Census: 2 two-input OR + 1 two-input AND + 1 input bubble — two gate types plus a bubble.",
      "Now, re-wire with the dual law: each sum's complement is a NOR — the first NOR takes $x$ and $y$, the second takes $z$ and $w'$ with the $w$ bubble kept where it is — and the output stage NORs the two complements: $\\big((x + y)' + (z + w')'\\big)' = (x + y)(z + w')$.",
      "Check the census: 1 input bubble + 3 two-input NORs — one gate type, one part number. Drawn with the output NOR in its alternate portrait (an AND shape with input bubbles), its bubbles pair with the first-level output bubbles and the diagram reads like the OR-AND original.",
      "Hence the mirror image of Illustration 1: 0-dominated maps and POS winners go NOR-NOR exactly as 1-dominated maps and SOP winners go NAND-NAND. The conversion law itself is engine-pinned on the sibling witness $G$ on all 8 rows; H's own truth table is pinned on all 16 rows from seat 3.2.",
    ],
    answer: "H = (x + y)(z + w′) as 3 two-input NORs + 1 input bubble (w′) — all-NOR, one gate type, 4 literals against the SOP's 8",
  },
  {
    kind: 'para',
    text: "When should you reach for NOR-NOR rather than NAND-NAND? The honest answer is: read the map first, and the map has already voted. If the 1s grouped tightly, seat 3.1 handed you a minimal SOP and the NAND law applies; if the 0s grouped tightly — as they did for H, whose seven 0s formed two clean quads while its nine 1s sprawled — seat 3.2 handed you a minimal POS and the NOR law applies. Forcing an SOP out of a 0-dominated map and then converting to NAND pays twice: once in extra literals (H costs 8 as an SOP against 4 as a POS) and once in extra gates. The professional sequence is always minimize *in the polarity the map prefers*, then convert in the matching family.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Duality is doing the work',
    text: "Seat 2.2 stated the principle of duality: swap AND with OR and 0 with 1, and every theorem of Boolean algebra remains a theorem. This seat is watching that principle cash out in hardware. The NAND law and the NOR law are dual statements; the NAND's two portraits are dual to the NOR's two portraits; an SOP-friendly map is the dual of a POS-friendly one. When you cannot remember a conversion rule, derive its dual — you already know the rule in the other polarity.",
  },
  {
    kind: 'heading',
    text: 'AND-OR-INVERT: the factorization in a package',
  },
  {
    kind: 'para',
    text: "The two-level laws convert circuits you have already drawn; the semiconductor industry went one step further and *packaged* the conversion. An **AND-OR-INVERT** gate — AOI for short — is a single package whose internal wiring is exactly what its name says: a level of AND gates feeding an OR gate whose output is inverted. The canonical two-wide member computes $F = (xy + zw)'$, and the engine has census-ed this function exhaustively: it is 1 at $\\Sigma(0, 1, 2, 4, 5, 6, 8, 9, 10)$ and 0 at $\\{3, 7, 11, 12, 13, 14, 15\\}$ — nine 1s and seven 0s on the four-variable map. Why package such a thing? Because the complement of a sum of products is everywhere in practice: enable lines that are active-low, alarm signals that fire on failure, and the *zero-detect* logic inside comparators all want $(\\text{something})'$, and building it as AND-OR plus a separate inverter wastes a package every time.",
  },
  {
    kind: 'para',
    text: "Now the census, which hides a genuinely beautiful piece of map theory. Minimize the 1s of $(xy + zw)'$ and the engine's answer is the four-quad cover $x'z' + x'w' + y'z' + y'w'$ — eight literals, and not one quad removable: $m5$ is covered *only* by the quad $x'z' = \\Sigma(0, 1, 4, 5)$, $m6$ only by $x'w' = \\Sigma(0, 2, 4, 6)$, $m9$ only by $y'z' = \\Sigma(0, 1, 8, 9)$, and $m10$ only by $y'w' = \\Sigma(0, 2, 8, 10)$. All four quads are essential — seat 3.1's forced-term census in its purest form — and the corner cell $m0$ is legally covered by all four of them at once, the widest overlap in this chapter. A minimal SOP of this function is *expensive by mathematical necessity*: eight literals, four AND gates, one wide OR, and eight input bubbles for the complemented literals.",
  },
  {
    kind: 'table',
    caption: 'The AOI census — four essential quads, eight literals (every row engine-pinned; m0 is covered by all four quads at once)',
    head: ['Essential quad', 'Covers', 'Forced by'],
    rows: [
      ['x′z′', 'Σ(0, 1, 4, 5)', 'm5 — no other quad reaches it'],
      ['x′w′', 'Σ(0, 2, 4, 6)', 'm6 — no other quad reaches it'],
      ['y′z′', 'Σ(0, 1, 8, 9)', 'm9 — no other quad reaches it'],
      ['y′w′', 'Σ(0, 2, 8, 10)', 'm10 — no other quad reaches it'],
    ],
  },
  {
    kind: 'para',
    text: "Set the two readings side by side and the package earns its keep in one line of algebra. The SOP-of-1s reading costs eight literals; but apply De Morgan to the very same function and it factors: $(xy + zw)' = (x' + y')(z' + w')$ — a product of two sums, **four literals**, engine-verified equal on all 16 rows. The AOI package wires exactly this factorization: internally, each first-level gate is the NOR of a set of complemented literals — $(x' + y')'$ is $xy$ with the input bubbles absorbed into the gate — and the output stage NORs the two results, delivering $(xy + zw)'$ from four uncomplemented input pins. One 2-wide-2-input AOI package therefore replaces the four-AND wall, the wide OR, the final inverter, and all eight input bubbles of the honest SOP build, and it does so not by cleverness but by shipping the De Morgan factorization as silicon.",
  },
  {
    kind: 'formula',
    name: 'The AOI factorization',
    latex: "(xy + zw)' = (x' + y')(z' + w')",
    note: "Eight literals as the engine's minimum SOP of the 1s; four literals as the De Morgan factored POS. The AOI package implements the factored form — two-level plus invert, one package.",
  },
  {
    kind: 'para',
    text: "Every statement about the AOI has a dual, and industry sells that too: the **OR-AND-INVERT** gate — OAI — computes $\\big((x + y)(z + w)\\big)'$, a level of ORs into an AND whose output is inverted. By the first De Morgan law the OAI's own factorization is a sum of products, $x'y' + z'w'$, so the two package families are mirror images: AOI serves complements of SOPs and factors as a POS, OAI serves complements of POSs and factors as an SOP. Data sheets extend both families to wider inputs — three-wide, four-wide, mixed-width versions — and the reading never changes: whatever the widths, the package is a two-level structure plus one output inversion, priced at literal count of the *factored* form, never of the expanded one. When a question hands you a function and asks for the cheapest package realization, the professional reflex is: complement it, factor the complement, and see whether an AOI or OAI portrait matches.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Package questions are census questions',
    text: "Examination papers in the GATE Digital Logic section love the AOI trap: they give you a function whose 1s minimize to an expensive-looking SOP and ask for the realization cost. The trap is to price the SOP. The engine's census of $(xy + zw)'$ is the model answer: the minimum SOP of the 1s genuinely costs 8 literals — four essential quads, no cheaper cover exists — while the De Morgan factorization costs 4. Both numbers are true simultaneously, and the marks go to the student who knows *which* number the silicon pays.",
  },
  {
    kind: 'para',
    text: "The AOI also closes a loop worth noticing before this seat turns to its final craft. The two-level laws convert what you have *drawn*; the AOI and OAI are what the conversion looks like when a vendor draws it for you — frozen, tested, and sold by the million. But both the laws and the packages share one restriction, inherited from their proofs: they are two-level statements about two-level circuits. The next and last skill of this seat removes that restriction entirely: a procedure, not a formula, that converts *any* circuit — multilevel, mixed, arbitrarily tangled — to one gate type, by walking inversion bubbles through the diagram one gate at a time.",
  },
]
