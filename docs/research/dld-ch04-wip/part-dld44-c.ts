import type { Block } from '../../../src/data/library/types'
import { dld44NandPanelSvg, dld44ReverseMapsSvg, dld44NorPanelSvg, dld44AdjacencyChartSvg } from './part-dld44-a'

/* =====================================================================
 * SEAT 4.4 — Code Converters and Multilevel Circuits (CS RUN 24)
 * Part C: the LAST third — multilevel NAND beyond the two-level law,
 * the mirror NOR discipline, the close, terms, the quiz (key
 * 1, 3, 2, 4, 0) and the exercises with three solution figures.
 * ===================================================================== */

export const blocks44c: Block[] = [
  {
    kind: 'heading',
    text: 'Multilevel NAND beyond the two-level law',
  },
  {
    kind: 'para',
    text: "Chapter 3's section 3.3 taught exactly one NAND law: a two-level AND-OR circuit for a sum of products becomes a NAND-NAND circuit, gate for gate, because the double inversion at the level boundary cancels. That law is complete for two-level circuits and useless beyond them. A multilevel circuit — a network whose longest path from an input to the output crosses three or more gates — has inversions scattered through its interior, not stacked at one boundary, and the two-level law has nothing to say about them. Real specifications keep producing multilevel shapes anyway: factored covers, product-of-sums wrappers, converter expressions with shared terms. What is needed is a method that converts any AND-OR-NOT drawing to NAND-only, level by level, without algebraic heroics.",
  },
  {
    kind: 'para',
    text: "The block diagram method is that procedure, and its steps are worth quoting almost verbatim because they are the entire algorithm. First: draw the logic diagram with AND, OR and NOT gates, assuming both the normal and the complemented form of every input variable are available. Second: substitute the NAND equivalent for every gate — an AND gate becomes a NAND followed by an inverter; an OR gate becomes a NAND preceded by an inverter on each input; a NOT gate stays an inverter. Third: cancel — remove any two cascaded inverters, since double inversion performs no logic, and remove any inverter sitting on a single external input by complementing that input variable instead. The substitutions are seat 2.4's universality identities wearing circuit clothes; the cancellations are nothing more than double negation.",
  },
  {
    kind: 'algorithm',
    title: 'The block diagram method (NAND form)',
    lines: [
      { code: '1  draw the AND-OR-NOT diagram; assume normal + complemented inputs', note: 'the baseline drawing, gates counted honestly' },
      { code: '2  substitute per gate: AND → NAND + inverter; OR → input inverters + NAND; NOT → inverter', note: 'each substitution is a De Morgan identity from seat 2.4' },
      { code: '3  cancel cascaded inverter pairs; absorb single-input inverters by complementing the variable', note: 'double inversion is not a logic function' },
    ],
    note: 'The mirror procedure — the same three steps with the dual substitutions — converts an AND-OR-NOT drawing to NOR-only form.',
  },
  {
    kind: 'para',
    text: "Our flagship is deliberately not the classic reference's worked function. Take F = (A + B′)(C + D) + AC′ — a factored, genuinely multilevel shape: a product of two sums, OR-ed with a third product. The engine pins its truth table as the Σ-list Σ(1, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15) — eleven 1s out of sixteen words. Drawn in AND-OR-NOT form the function costs 7 gates: two first-level ORs (for A + B′ and for C + D), two ANDs, one output OR, and two NOT gates manufacturing B′ and C′. The longest path — say from A through the first OR, the first AND and the output OR — crosses three gates, so this is multilevel country by definition.",
  },
  {
    kind: 'example',
    title: 'Illustration 3. The NAND transformation of F = (A + B′)(C + D) + AC′',
    steps: [
      "Take the expression and draw it with AND, OR and NOT: OR(A, B′), OR(C, D), the AND of those two, AND(A, C′), and the output OR — plus two NOT gates for B′ and C′ — a census of 2 OR + 2 AND + 1 OR + 2 NOT = 7 gates.",
      "So, substitute gate by gate: every OR becomes a NAND with inverted inputs, every AND becomes a NAND followed by an inverter, every NOT stays an inverter — and the drawing inflates to 9 NAND-family packages.",
      "Now, cancel the cascades: the two AND-output inverters die against the output stage's input inversions, and the B chain's NOT dies against its own input inversion — pairs of inversions in series, gone.",
      "Check the last law: every remaining inverter sits on a single external input, so complement the variable instead — A′, C′ and D′ ride in as complemented inputs, and B wires straight into its NAND because the B′ inversion cancelled.",
      "Hence five NANDs: $n_1 = (A'B)'$, $n_2 = (C'D')'$, $n_3 = (n_1 n_2)'$, $n_4 = (AC')'$ and $n_5 = (n_3 n_4)' = F$ — engine-simulated equal to the original net on all 16 rows.",
    ],
    answer: 'Census 7 → 9 → 5: n1 = (A′B)′, n2 = (C′D′)′, n3 = (n1n2)′, n4 = (AC′)′, n5 = (n3n4)′ = F',
  },
  {
    kind: 'figure',
    caption: 'The NAND transformation panel for F = (A + B′)(C + D) + AC′. Above: the 7-gate AND-OR-NOT drawing (2 OR + 2 AND + 1 OR + 2 NOT), with A and C fanning out and the two NOT gates making B′ and C′. Below: the 5-NAND net, wire for wire — n1 = NAND(A′, B) replaces the first OR, n2 = NAND(C′, D′) the second, n3 and n4 replace the two ANDs with their boundary inversions absorbed, and n5 replaces the output OR. The census runs 7 → 9 → 5, engine-equal on all 16 rows.',
    svg: dld44NandPanelSvg(),
  },
  {
    kind: 'para',
    text: "Walk the census once more, slowly, because the numbers are the method's advertisement. The AND-OR-NOT drawing: 7 gates. The mechanical substitution of step 2: each of the three ORs becomes one NAND with its input inversions riding the symbol as bubbles, each of the two ANDs becomes a NAND plus an output inverter, and the two NOTs stay — 9 NAND-family packages in all. Step 3 then deletes four packages: the two AND-output inverters die against the output NAND's input bubbles, the B chain's NOT dies against its own input bubble, and the C chain's NOT is absorbed by declaring C′ an available input. Five NANDs remain, wired exactly as the figure's lower panel, with A′, C′ and D′ riding in as complemented inputs.",
  },
  {
    kind: 'para',
    text: "Notice what the census teaches in general. The final NAND count equals the number of AND and OR gates in the original drawing — five here — provided the complemented inputs really are available; the NOT gates and the substitution's inverters all vanish into the two cancellation laws. If only normal inputs arrive, each genuinely needed complement costs one more package wired as a one-input NAND, and the honest census says so. The engine simulates both nets across all 16 input rows and reports equality — which is the modern form of the oldest verification promise in this book: the drawing and the algebra agree because both were checked against the same truth table.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two-level law is a special case, not the method',
    text: "Students who memorize only chapter 3's law try to flatten every function to a sum of products before converting. That is wasteful and sometimes backwards: the multilevel form F = (A + B′)(C + D) + AC′ is already factored, its 7-gate AND-OR-NOT drawing is cheaper than a flattened two-level realization, and the block method converts it without any algebra at all. Use the two-level law when the drawing is two-level; use the block method when it is not. The tell is simple: if any input-to-output path crosses three or more gates, you are in multilevel country.",
  },
  {
    kind: 'heading',
    text: 'The mirror discipline: multilevel NOR',
  },
  {
    kind: 'para',
    text: "Every NAND rule has a dual NOR rule, because De Morgan's two theorems are themselves duals. The mirror block method runs the same three steps with the dual substitutions: an OR gate becomes a NOR followed by an inverter; an AND gate becomes a NOR preceded by an inverter on each input; a NOT gate stays an inverter; then cancel cascaded pairs and absorb single-input inverters by complementing variables. NOR is universal exactly as NAND is — seat 2.4 pinned that — so the procedure must terminate in a NOR-only net. The mirror flagship is again our own: G = (AB + C′)(A + D), engine-pinned at the Σ-list Σ(1, 5, 8, 9, 12, 13, 14, 15).",
  },
  {
    kind: 'para',
    text: "The AND-OR-NOT drawing of G counts 5 gates: one AND for AB, one NOT for C′, two ORs (for AB + C′ and for A + D), and the output AND. The NOR-only net the method delivers counts 4 NOR gates with A′, B′ and C′ as complemented inputs: o1 = NOR(A′, B′), which is (A′ + B′)′ = AB by De Morgan; o2 = NOR(o1, C′) = (AB + C′)′; o3 = NOR(A, D) = (A + D)′; and o4 = NOR(o2, o3), which expands as (o2 + o3)′ = (AB + C′)(A + D) = G. The census falls from 5 to 4 because the product-of-sums shape already speaks NOR's dialect — every OR the expression contains becomes one NOR, and the lone input AND collapses into complemented inputs.",
  },
  {
    kind: 'example',
    title: 'Illustration 4. The NOR transformation of G = (AB + C′)(A + D)',
    steps: [
      "Take the AND-OR-NOT drawing: AND(A, B), NOT(C) making C′, OR(AB, C′), OR(A, D), and the output AND — 1 AND + 1 NOT + 2 OR + 1 AND = 5 gates.",
      "So, apply the mirror substitutions: the input AND becomes a NOR over complemented inputs, $o_1 = (A' + B')' = AB$; the NOT is absorbed by declaring C′ available; each OR becomes a NOR — $o_2 = (AB + C')'$ and $o_3 = (A + D)'$.",
      "Now, the output AND becomes $o_4 = (o_2 + o_3)'$, and De Morgan finishes the job: $(o_2 + o_3)' = (AB + C')(A + D) = G$, the cascaded inversions cancelling exactly as the third step promises.",
      "Hence four NOR gates with A′, B′ and C′ as complemented inputs, engine-simulated equal to G on all 16 rows — the census falls 5 → 4, and the exercise set draws the panel wire for wire.",
    ],
    answer: 'o1 = (A′ + B′)′ = AB, o2 = (AB + C′)′, o3 = (A + D)′, o4 = (o2 + o3)′ = G — 4 NOR',
  },
  {
    kind: 'para',
    text: "The NOR mirror also explains a small asymmetry worth noticing. The NAND flagship needed its two NOT gates absorbed to reach five packages; the NOR flagship absorbs its single NOT the same way but also loses a gate outright, because an AND over two literals becomes one NOR over complemented inputs while the surrounding ORs map one-for-one. Neither family wins in general — the spec's shape decides. A factoring that leans sum-of-products favors NAND; a factoring that leans product-of-sums favors NOR; and chapter 3's original advice, to pick the gate family matching the cheaper canonical cover, still rules the first decision before any of this multilevel machinery is even reached.",
  },
  {
    kind: 'heading',
    text: 'The close: the bridge to chapter 5',
  },
  {
    kind: 'para',
    text: "Stand back and the lesson's two halves are one idea: a specification becomes a truth table becomes silicon — through maps when the functions are arbitrary, through XOR chains when the structure is regular, through the block method when the silicon must be a single gate family. Chapter 5 industrializes exactly this pipeline. A decoder is a truth-table-line generator; a multiplexer is a truth table you program with wires; a ROM stores the whole table as bits; a PLA stores the covers themselves as product terms. Every converter of this lesson — both BCD↔excess-3 directions, both Gray directions — is two or three medium-scale packages in chapter 5's currency, and the programmable versions need no maps at all. What chapter 4 sells as craft, chapter 5 sells as product.",
  },
  {
    kind: 'para',
    text: "The examination lens is equally concrete. Code-converter problems — complete the table, exploit the don't-cares, read the maps, count the literals — and multilevel NAND or NOR transformations are staples of the GATE Digital Logic section and of university problem sets across this subject's orbit, because they test precisely the two skills this lesson drilled: honest truth-table work and disciplined redrawing. Computer Organization and Architecture will meet the Gray code again in asynchronous interface pointers, and the excess-3 code's self-complementing property in decimal arithmetic units. The craft travels; the next seat gathers the exclusive-OR family that the Gray converters just promoted into a workload.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'block diagram method',
        def: "The three-step procedure that converts an AND-OR-NOT drawing into a NAND-only (or, dually, NOR-only) drawing: draw, substitute per gate, then cancel cascaded inverter pairs and absorb single-input inverters by complementing the input variables.",
      },
      {
        term: 'complemented input',
        def: "An input wire that arrives already inverted — A′ alongside A. The method's third step lets any inverter on a single external input be replaced by such a wire, which is why the final NAND census assumes both forms are available.",
      },
      {
        term: 'cascaded inverters',
        def: "Two NOT gates in series; they compute the identity, so the method deletes the pair wherever it appears — including the case of a NOT gate feeding a gate input drawn with an inversion bubble.",
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The BCD→excess-3 converter receives the input ABCD = 0111. Its outputs wxyz are —',
        options: [
          '1001 — the excess-3 word is the digit plus 2',
          '1010 — the digit is 7, and 7 + 3 = 10, written 1010',
          '1011 — the excess-3 word is the digit plus 4',
          '0100 — excess-3 is the digit minus 3',
          '1100 — the largest excess-3 word, since 0111 is the largest BCD digit',
        ],
        answer: 1,
        explain: "The rule is pinned in the ten-row table: excess-3 writes digit + 3, so the digit 7 (word 0111) becomes 10, written 1010 — option 1. Option 0 adds 2 instead of 3 and lands on 9 = 1001. Option 2 adds 4 and lands on 11 = 1011. Option 3 subtracts, which is the reverse direction's arithmetic, not this one. Option 4 confuses 0111 with 1001: the largest BCD digit is 9, whose excess-3 word 1100 belongs to input 1001, not 0111.",
      },
      {
        q: "The reverse converter (excess-3→BCD) enjoys its own don't-care freedom. Which six input words are its don't-cares?",
        options: [
          '1010…1111 — the same six words as the forward design',
          'None — a converter must answer on all sixteen words',
          '0011…1100 — the ten excess-3 words themselves',
          '0000, 0001, 0010, 1101, 1110, 1111 — the six words outside the excess-3 range 0011…1100',
          'Whichever six words the chosen minimal cover happens to leave uncovered',
        ],
        answer: 3,
        explain: "The reverse design's care inputs are exactly the words the excess-3 code can produce — 0011 through 1100, minterms 3 through 12 — so its don't-cares are the other six: 0000, 0001 and 0010 below the range, and 1101, 1110 and 1111 above it, which is option 3. Option 0 names the forward design's set, the words BCD never produces. Option 1 denies the freedom, but don't-cares come from the code's promise about what will never arrive. Option 2 names the care set, not the free set. Option 4 reverses the logic: a legal cover must answer on every care row, and the freedom is fixed by the code before any cover is chosen.",
      },
      {
        q: 'A four-bit counter steps from 0111 to its successor. In natural binary, how many flip-flop outputs change on that step?',
        options: [
          'Exactly one — every counting step changes a single bit',
          'Exactly two — the low pair swaps',
          'All four — 0111 → 1000 flips every bit, one of the two worst transitions in the census',
          'Exactly three — the carry ripples through the low three positions',
          'None — 0111 is the final word, so the counter wraps',
        ],
        answer: 2,
        explain: "Adding 1 to 0111 gives 1000: the low three 1s fall to 0 and the top 0 rises to 1, so all four positions flip — option 2, one of the two all-four transitions the engine pins, the other being the wrap 1111 → 0000. Option 0 describes Gray counting, where all sixteen cyclic steps flip exactly one bit. Option 1 names the two-bit steps (1→2, 5→6, 9→10, 13→14). Option 3 names the three-bit steps (3→4 and 11→12). Option 4 misreads the successor: 0111 is followed by 1000, and only 1111 wraps to 0000.",
      },
      {
        q: "The block method takes F = (A + B′)(C + D) + AC′ from its 7-gate AND-OR-NOT drawing through a 9-package NAND substitution. The two cancellation laws deliver —",
        options: [
          '7 NAND — each law removes exactly one gate',
          '6 NAND — one cascaded pair drops, but an inverter must stay to make B′',
          '4 NAND — one package per input variable',
          '9 NAND unchanged — the laws only relabel the gates',
          '5 NAND gates with A′, C′ and D′ as complemented inputs, engine-equal to F on all 16 rows',
        ],
        answer: 4,
        explain: "The engine counts 9 → 5. The cascaded-inverter law deletes the AND-output inverters against the output stage's input inversions, and the single-input law absorbs the remaining inverters by complementing their variables — leaving n1 = (A′B)′, n2 = (C′D′)′, n3 = (n1n2)′, n4 = (AC′)′ and n5 = (n3n4)′ = F, engine-equal on all 16 rows: option 4. Options 0 and 1 miscount the deletions. Option 2 invents a rule — the package count follows the AND and OR gate count, not the variable count. Option 3 is wrong because the laws genuinely remove packages: double inversion performs no logic. Note that B′ is not among the final complemented inputs — the B chain's double inversion cancelled, so B wires in directly.",
      },
      {
        q: 'The NOR flagship G = (AB + C′)(A + D) is converted by the mirror block method. The NOR-only net counts —',
        options: [
          '4 NOR gates with A′, B′ and C′ as complemented inputs — engine-equal to G on all 16 rows',
          '5 NOR — one per AND-OR-NOT gate, with no cancellation available',
          '3 NOR — the NOT gate and one of the ORs merge into a single package',
          '6 NOR — the mirror always costs one package more than the original drawing',
          'No NOR-only net exists — the product-of-sums shape forces an AND into the drawing',
        ],
        answer: 0,
        explain: "The mirror substitutions give o1 = NOR(A′, B′) = AB by De Morgan, o2 = NOR(o1, C′) = (AB + C′)′, o3 = NOR(A, D) = (A + D)′, and o4 = NOR(o2, o3) = (o2 + o3)′ = (AB + C′)(A + D) = G — four NORs with A′, B′ and C′ as complemented inputs, engine-simulated equal on all 16 rows: option 0. Option 1 misses that the census falls 5 → 4, with the NOT absorbed into the C′ input. Option 2 invents a merger; each original gate maps to at most one NOR. Option 3 invents a surcharge. Option 4 contradicts seat 2.4's universality census — NOR alone can build anything, and the product-of-sums shape is precisely the form NOR speaks natively.",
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
            q: 'A decimal instrument outputs the BCD words 0100 and then 1001. Give the excess-3 word for each, and confirm the one-literal law z = D′ on both rows.',
            solution: [
              "Take the two digits: BCD 0100 is the digit 4, and excess-3 writes digit + 3, so the output word is 7 = $0111$; BCD 1001 is the digit 9, and 9 + 3 = 12 = $1100$ — both rows sit verbatim in the engine-pinned ten-row table.",
              "Now, check the z column: for input 0100 the low bit is $D = 0$ and the output 0111 has $z = 1$; for input 1001 the low bit is $D = 1$ and the output 1100 has $z = 0$.",
              "Hence $z = D'$ holds on both rows — the engine's one-literal minimal cover for z, the cheapest of the four outputs and the one the whole map quartet is honest about.",
            ],
            answer: '0100 → 0111 and 1001 → 1100; z = D′ confirmed on both rows',
          },
          {
            q: 'Convert the binary word 1011 to Gray by the XOR chain, then bring the Gray word back to binary by the accumulator chain, showing every partial bit.',
            solution: [
              "Take the chain $G_3 = B_3$, $G_2 = B_3 \\oplus B_2$, $G_1 = B_2 \\oplus B_1$, $G_0 = B_1 \\oplus B_0$ on $B = 1011$: $G_3 = 1$, $G_2 = 1 \\oplus 0 = 1$, $G_1 = 0 \\oplus 1 = 1$, $G_0 = 1 \\oplus 1 = 0$.",
              "So, the Gray word is $G = 1110$ — the row 1011 → 1110 of the engine-pinned 16-row table.",
              "Now, run the accumulator chain $B_3 = G_3$, $B_2 = B_3 \\oplus G_2$, $B_1 = B_2 \\oplus G_1$, $B_0 = B_1 \\oplus G_0$ on $G = 1110$: $B_3 = 1$, $B_2 = 1 \\oplus 1 = 0$, $B_1 = 0 \\oplus 1 = 1$, $B_0 = 1 \\oplus 0 = 1$.",
              "Check the round trip: the recovered word is $1011$, the original — the two chains are inverse transformations, engine-verified on all 16 rows.",
            ],
            answer: 'Gray(1011) = 1110, and the accumulator chain returns 1011 — a clean round trip',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Derive the reverse converter's two cheapest outputs: write its ten care rows, collect the ones lists for D and C, then read the maps for the minimal forms D = z′ and C = y′z + yz′.",
            solution: [
              "Take the care inputs — the ten excess-3 words 0011 through 1100 — and invert the forward table row by row: 0011 → 0000, 0100 → 0001, 0101 → 0010, 0110 → 0011, 0111 → 0100, 1000 → 0101, 1001 → 0110, 1010 → 0111, 1011 → 1000, 1100 → 1001.",
              "So, collect the D column: D = 1 exactly at the inputs 0100, 0110, 1000, 1010 and 1100 — the pinned ones list [4, 6, 8, 10, 12] — and every one of them has z = 0, while every care input with z = 1 (0011, 0101, 0111, 1001, 1011) has D = 0.",
              "Hence $D = z'$: one literal, the exact mirror of the forward converter's $z = D'$.",
              "Now, the C column: C = 1 at the inputs 0101, 0110, 1001 and 1010 — the pinned list [5, 6, 9, 10]. On the map these pair into the column groups reading $y'z$ (covering 0101 and 1001) and $yz'$ (covering 0110 and 1010), each pair completed by don't-cares — four literals.",
              "Check against the engine: the covers $D = z'$ and $C = y'z + yz'$ match their care rows exactly, at literal counts 1 and 4, as the quartet below shows.",
            ],
            answer: 'D = z′ (1 literal, ones at 4, 6, 8, 10, 12) and C = y′z + yz′ (4 literals, ones at 5, 6, 9, 10)',
            figures: [
              {
                caption: "The reverse converter's map quartet: care rows 0011…1100, don't-cares at 0000, 0001, 0010, 1101, 1110, 1111. D collapses to the single literal z′ (the two z = 0 columns, blue); C pairs into y′z + yz′ (four literals); A and B price at 5 and 7 — the forward census exactly.",
                svg: dld44ReverseMapsSvg(),
              },
            ],
          },
          {
            q: "Show that the six never-occurring BCD input words are exactly the rows covered by 4.1's guard D = ab + ac, and explain what the guard buys the converter.",
            solution: [
              "Take the guard from seat 4.1: $D = ab + ac$ with the engine-pinned cover $\\Sigma(10, 11, 12, 13, 14, 15)$ — it fires on exactly the six words 1010 through 1111, at a minimal cost of 2 terms and 4 literals.",
              "So, compare the sets: the BCD→excess-3 design's don't-cares are the input rows 1010…1111 — the same six words, because a BCD digit only ever produces 0000…1001.",
              "Now, read the two roles: inside the converter those rows are freedom, so the maps fill them with X and the covers may answer 0 or 1 there; outside it they are errors, and the guard is the small second circuit whose whole job is to detect them.",
              "Hence the pairing: the guard flags exactly the words on which the converter is allowed to be arbitrary, and a careful system wires the guard's alarm alongside the converter so a stray word is caught rather than silently mistranslated.",
            ],
            answer: 'The guard covers Σ(10, 11, 12, 13, 14, 15) = the six don\'t-care rows 1010…1111 — it detects what the converter is free to ignore',
          },
          {
            q: 'Transform G = (AB + C′)(A + D) into a NOR-only net by the mirror block method, naming each gate\'s output, and give the census.',
            solution: [
              "Take the AND-OR-NOT drawing — 1 AND + 1 NOT + 2 OR + 1 AND = 5 gates: AND(A, B), NOT(C) making C′, OR(AB, C′), OR(A, D), and the output AND.",
              "So, substitute per the mirror rules: the input AND becomes a NOR over complemented inputs, $o_1 = (A' + B')' = AB$; the NOT is absorbed by declaring the complemented input C′ available; the two ORs become $o_2 = (AB + C')'$ and $o_3 = (A + D)'$.",
              "Now, the output AND becomes $o_4 = (o_2 + o_3)'$, and De Morgan finishes it: $(o_2 + o_3)' = (AB + C')(A + D) = G$, the cascaded inversions cancelling exactly as the third step promises.",
              "Check the census: 4 NOR gates with A′, B′ and C′ as complemented inputs — engine-simulated equal to G on all 16 rows, with the pinned Σ-list $\\Sigma(1, 5, 8, 9, 12, 13, 14, 15)$.",
            ],
            answer: 'o1 = NOR(A′, B′) = AB, o2 = NOR(o1, C′), o3 = NOR(A, D), o4 = NOR(o2, o3) = G — 4 NOR, engine-equal on all 16 rows',
            figures: [
              {
                caption: 'The NOR panel for G = (AB + C′)(A + D): above, the 5-gate AND-OR-NOT drawing with its lone NOT making C′; below, the 4-NOR net with complemented inputs A′, B′, C′ — the NOT gate absorbed, each OR mapped to one NOR, census 5 → 4.',
                svg: dld44NorPanelSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the adjacency census: list the sixteen cyclic steps of the Gray cycle and count the single-bit transitions; then do the same for natural binary, naming the two all-four transitions.',
            solution: [
              "Take the Gray cycle in order: 0000, 0001, 0011, 0010, 0110, 0111, 0101, 0100, 1100, 1101, 1111, 1110, 1010, 1011, 1001, 1000, and back to 0000.",
              "So, compare each word with its successor bit by bit: every one of the sixteen steps changes exactly one position — 0000→0001 flips the low bit, 0001→0011 flips the next, 0011→0010 flips the low bit again, and so on around the ring; the census is 16 of 16.",
              "Now, natural binary: the steps 0→1, 2→3, 4→5, 6→7, 8→9, 10→11, 12→13 and 14→15 each add one and flip exactly the low bit — 8 single-bit steps of sixteen; the steps 1→2, 5→6, 9→10 and 13→14 flip two bits; 3→4 and 11→12 flip three.",
              "Hence the two worst: 0111→1000 and the wrap 1111→0000 flip all four bits — the engine-pinned worst transitions, and the entire reason Gray encoding exists for one-bit-per-step hardware.",
            ],
            answer: 'Gray: 16 of 16 steps single-bit; binary: 8 of 16 — with 0111→1000 and 1111→0000 flipping all four bits',
            figures: [
              {
                caption: 'The adjacency census as two step charts: above, the Gray cycle — every one of the 16 steps flips exactly one bit; below, natural binary — 8 steps of one bit, 4 of two, 2 of three, and the two purple all-four steps leaving 0111 and 1111.',
                svg: dld44AdjacencyChartSvg(),
              },
            ],
          },
          {
            q: 'Spot-check the NAND flagship\'s Σ-list: evaluate F = (A + B′)(C + D) + AC′ on the rows 0, 1, 8 and 12, confirming the membership of 1, 8 and 12 and the exclusion of 0.',
            solution: [
              "Take row 0, ABCD = 0000: $A + B' = 0 + 1 = 1$ but $C + D = 0 + 0 = 0$, so the product term dies; $AC' = 0 \\cdot 1 = 0$; therefore $F = 0$ — row 0 is excluded, just as the pinned list $\\Sigma(1, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15)$ says.",
              "Now, row 1, ABCD = 0001: $A + B' = 1$ and $C + D = 0 + 1 = 1$, so the product term is 1 and $F = 1$ — minterm 1 is a member, the smallest index in the list.",
              "So, row 8, ABCD = 1000: $A + B' = 1$ but $C + D = 0$, so the product term dies again — while $AC' = 1 \\cdot 1 = 1$ carries the row, and $F = 1$: minterm 8 is a member.",
              "Check row 12, ABCD = 1100: $A + B' = 1$ and $C + D = 0 + 0 = 0$, so the OR term dies, while $AC' = 1 \\cdot 1 = 1$ again carries the row: minterm 12 is a member.",
              "Hence the pattern the net wires: the product-of-sums term owns the low block 1, 2, 3 and most of the top half, while the $AC'$ term rescues exactly the C = 0 rows 8, 9, 12 and 13 — and the engine's equality on all 16 rows is this same fact, counted wholesale.",
            ],
            answer: 'F(0000) = 0, while F(0001) = F(1000) = F(1100) = 1 — matching Σ(1, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15)',
          },
        ],
      },
    ],
  },
]
