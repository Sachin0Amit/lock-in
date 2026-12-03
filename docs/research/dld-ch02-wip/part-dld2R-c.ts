import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG builders — the two SOLUTION figures of the 2.R self-test        */
/* (self-contained, house palette, no cross-file imports)              */
/* ------------------------------------------------------------------ */

function dld2RChainSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706', success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  // input pill
  p.push(`<rect x="90" y="14" width="180" height="34" rx="17" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.5"/>`)
  p.push(T(180, 36, "G = xy + x'z", ink, '700', 14))
  // arrow: pill -> station 1
  p.push(`<line x1="180" y1="48" x2="180" y2="67" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<polygon points="175,67 185,67 180,76" fill="${ink}"/>`)
  p.push(T(190, 64, 'start', muted, '600', 12, 'start'))
  // station boxes
  const station = (bx: number, by: number, color: string, head: string, lines: string[]): void => {
    p.push(`<rect x="${bx}" y="${by}" width="280" height="88" rx="8" fill="${color}" fill-opacity="0.10" stroke="${color}" stroke-width="1.5"/>`)
    const cx = bx + 140
    p.push(T(cx, by + 23, head, ink, '700', 12.5))
    lines.forEach((l, i) => p.push(T(cx, by + 46 + i * 17, l, ink, i === lines.length - 1 ? '600' : 'normal', 12)))
  }
  station(30, 78, accent, '1 · SIMPLIFY — algebra seat', [
    "consensus: xy + x'z + yz = xy + x'z",
    'G lacks the yz term —',
    'nothing to remove; 4 literals stand',
  ])
  station(370, 78, accent2, '2 · EXPAND — forms seat', [
    "xy(z+z') + x'z(y+y')",
    "= xyz + xyz' + x'yz + x'y'z",
    '= Σ(1,3,6,7) — 12 literals',
  ])
  station(370, 196, warn, '3 · COMPLEMENT — algebra seat', [
    "G' = (xy + x'z)' = (xy)'(x'z)'",
    "= (x'+y')(x+z') — De Morgan",
    'zeros of G: rows 0, 2, 4, 5',
  ])
  station(30, 196, success, '4 · BUILD — gates seat', [
    'pure NAND: NOT(x) 1 + AND(xy) 2',
    "+ AND(x'z) 2 + OR 3",
    '= 8 gates total',
  ])
  // arrow: station 1 -> station 2
  p.push(`<line x1="313" y1="122" x2="361" y2="122" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<polygon points="361,117.5 361,126.5 368,122" fill="${ink}"/>`)
  p.push(T(340, 113, 'expand', muted, '600'))
  // arrow: station 2 -> station 3
  p.push(`<line x1="510" y1="169" x2="510" y2="188" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<polygon points="505,188 515,188 510,195" fill="${ink}"/>`)
  p.push(T(522, 183, 'De Morgan', muted, '600', 12, 'start'))
  // arrow: station 3 -> station 4
  p.push(`<line x1="367" y1="240" x2="319" y2="240" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<polygon points="319,235.5 319,244.5 312,240" fill="${ink}"/>`)
  p.push(T(340, 231, 'NAND', muted, '600'))
  // arrow: station 4 -> price strip
  p.push(`<line x1="170" y1="287" x2="170" y2="295" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<polygon points="165,295 175,295 170,302" fill="${ink}"/>`)
  // price strip
  p.push(`<rect x="30" y="302" width="620" height="34" rx="8" fill="${muted}" fill-opacity="0.12" stroke="${muted}" stroke-width="1.2"/>`)
  p.push(T(340, 324, 'Two-level price — standard 4 literals · 2 AND + 1 OR vs canonical 12 literals · 4 AND + 1 OR', ink, '600', 12.5))
  return `<svg viewBox="0 0 680 350" role="img" aria-label="The function G equals xy plus x prime z flowing through four stations: station one, the consensus check, leaves the 4-literal form standing; station two expands to Sigma of 1, 3, 6, 7; station three complements by De Morgan to (x prime + y prime)(x + z prime); station four builds a pure-NAND network of 8 gates; a price strip compares 4 literals and 2 AND plus 1 OR against 12 literals and 4 AND plus 1 OR" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

function dld2RBridgeSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', warn = '#d97706', success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  const bits = ['000', '001', '010', '011', '100', '101', '110', '111']
  const kv = [0, 1, 1, 0, 0, 1, 1, 0]
  const cy = (k: number) => 77.5 + 27 * k
  // truth table
  p.push(`<rect x="41" y="41" width="118" height="23" fill="${muted}" fill-opacity="0.14"/>`)
  p.push(`<rect x="40" y="40" width="120" height="240" fill="none" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<line x1="40" y1="64" x2="160" y2="64" stroke="${ink}" stroke-width="1"/>`)
  p.push(`<line x1="64" y1="40" x2="64" y2="280" stroke="${muted}" stroke-opacity="0.35" stroke-width="1"/>`)
  p.push(`<line x1="106" y1="40" x2="106" y2="280" stroke="${muted}" stroke-opacity="0.35" stroke-width="1"/>`)
  p.push(T(52, 56, 'i', ink, '700', 12.5))
  p.push(T(85, 56, 'x y z', ink, '700', 12.5))
  p.push(T(133, 56, 'K', ink, '700', 12.5))
  bits.forEach((b, k) => {
    p.push(`<rect x="41.5" y="${65 + 27 * k}" width="117" height="25" rx="3" fill="${kv[k] ? accent : accent2}" fill-opacity="${kv[k] ? 0.12 : 0.10}"/>`)
    p.push(T(52, cy(k) + 4, String(k), muted, '600'))
    p.push(T(85, cy(k) + 4, b, ink, '600', 12.5))
    p.push(T(133, cy(k) + 4, String(kv[k]), kv[k] ? accent : accent2, '700', 13))
  })
  // routes: ones -> minterms, zeros -> maxterms
  const ones: Array<[number, number]> = [[1, 62], [2, 84], [5, 106], [6, 128]]
  const zeros: Array<[number, number]> = [[0, 216], [3, 238], [4, 260], [7, 282]]
  ones.forEach(([k, t]) => {
    p.push(`<path d="M 160 ${cy(k)} C 240 ${cy(k)}, 250 ${t}, 326 ${t}" fill="none" stroke="${accent}" stroke-width="1.3"/>`)
    p.push(`<circle cx="160" cy="${cy(k)}" r="2.5" fill="${accent}"/>`)
  })
  zeros.forEach(([k, t]) => {
    p.push(`<path d="M 160 ${cy(k)} C 245 ${cy(k)}, 250 ${t}, 326 ${t}" fill="none" stroke="${accent2}" stroke-width="1.3"/>`)
    p.push(`<circle cx="160" cy="${cy(k)}" r="2.5" fill="${accent2}"/>`)
  })
  p.push(T(246, 50, 'K = 1 → minterms', accent, '600'))
  p.push(T(246, 304, 'K = 0 → maxterms', accent2, '600'))
  // minterm (sum) box
  p.push(`<rect x="330" y="36" width="220" height="110" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>`)
  p.push(T(440, 58, 'minterms — rows where K = 1', ink, '700', 12.5))
  p.push(T(440, 78, 'm1 + m2 + m5 + m6', ink))
  p.push(T(440, 96, 'K = Σ(1,2,5,6)', ink, '700'))
  p.push(T(440, 114, "x'y'z + x'yz' + xy'z + xyz'", ink))
  p.push(T(440, 132, "= y'z + yz' = y ⊕ z", success, '600'))
  // maxterm (product) box
  p.push(`<rect x="330" y="194" width="220" height="110" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.5"/>`)
  p.push(T(440, 216, 'maxterms — rows where K = 0', ink, '700', 12.5))
  p.push(T(440, 236, 'M0 · M3 · M4 · M7', ink))
  p.push(T(440, 254, 'K = Π(0,3,4,7)', ink, '700'))
  p.push(T(440, 272, "(x+y+z)(x+y'+z')", ink))
  p.push(T(440, 290, "(x'+y+z)(x'+y'+z')", ink))
  // the m_i = M_i' bridge, across the middle
  p.push(`<line x1="440" y1="150" x2="440" y2="190" stroke="${ink}" stroke-width="1.5"/>`)
  p.push(`<polygon points="435,156 445,156 440,150" fill="${ink}"/>`)
  p.push(`<polygon points="435,184 445,184 440,190" fill="${ink}"/>`)
  p.push(T(452, 163, "m_i = M_i'", warn, '700', 13, 'start'))
  p.push(T(452, 179, 'same row i, opposite value', muted, '600', 12, 'start'))
  // footer
  p.push(T(340, 328, 'K ignores x — K = 1 exactly when y and z differ', muted, '600'))
  return `<svg viewBox="0 0 680 340" role="img" aria-label="The Sigma-Pi bridge for K: eight truth-table rows with K column 0 1 1 0 0 1 1 0; the ones at rows 1, 2, 5, 6 route to the minterms forming Sigma of 1, 2, 5, 6, equal to y prime z plus y z prime, which is y XOR z; the zeros at rows 0, 3, 4, 7 route to the maxterms forming Pi of 0, 3, 4, 7; and the m_i = M_i prime bridge joins the two sides" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/* ------------------------------------------------------------------ */
/* SEAT 2.R — part c: whole-unit self-test, quiz, exercises            */
/* ------------------------------------------------------------------ */

export const blocks2Rc: Block[] = [
  { kind: 'heading', text: 'The Self-Test: One Function Through the Whole Unit' },

  {
    kind: 'para',
    text: "A unit review earns its keep only when one object survives contact with every seat's machinery, and that is the test this closing section runs. The witness is an old friend — $G = xy + x'z$, the function that has carried the unit since 2.2, from the consensus theorem through the NAND census — and the stations are the seats themselves. The discipline is strict: at each station, produce the result cold from the pinned facts before reading on, because every move below is one of the nine skills the inventory asked you to own. Nothing new is introduced. Wherever a station stalls you, that stall is your personal map of what to re-climb before chapter 3.",
  },

  {
    kind: 'example',
    title: "Illustration 3. The G mega-walk — one function through every seat",
    steps: [
      "Take $G = xy + x'z$ to station 1, the algebra seat, and ask the simplification question first: the consensus theorem $xy + x'z + yz = xy + x'z$ deletes a $yz$-shaped third term, but $G$ never carried one — there is nothing to remove.",
      "So, close the station-1 audit honestly: absorption $x + xy = x$ needs a bare literal heading a product, and $G$ has no single-literal term; the ladder $x + x'y = x + y$ never matches either; and the two products $xy$ and $x'z$ differ in two positions, so no complement pair merges them. The 4-literal form stands — 'already minimal' is a verdict, not a failure.",
      "Now, station 2, the forms seat: expand to canonical SOP by inserting the missing variables — $xy(z + z') + x'z(y + y') = xyz + xyz' + x'yz + x'y'z$ — so $G = \\Sigma(1,3,6,7)$, twelve literals across four minterms; and since the column [0, 1, 0, 1, 0, 0, 1, 1] is 0 at rows 0, 2, 4, 5, the same function is $G = \\Pi(0,2,4,5)$.",
      "So, station 3, back to the algebra seat for the complement: $G' = (xy + x'z)' = (xy)'(x'z)' = (x' + y')(x + z')$ — De Morgan twice, with the double prime $(x')'$ swept to $x$ before anyone looks.",
      "Now, station 4, the gates seat: build $G$ in pure 2-input NAND. The universality census prices NOT at 1 NAND, AND at 2, OR at 3, so the bill reads NOT(x) 1 + AND(xy) 2 + AND(x'z) 2 + OR 3 = 8 gates.",
      "Check the two-level price tag both ways: the standard SOP costs 4 literals and 2 AND + 1 OR (plus the implicit inverter that makes $x'$), while the canonical form costs 12 literals and 4 AND + 1 OR — three times the literal count for the identical column.",
      "Hence the mega-walk verdict, in one line: $G$ is already minimal (station 1), canonically $\\Sigma(1,3,6,7) = \\Pi(0,2,4,5)$ (station 2), complemented to $(x' + y')(x + z')$ (station 3), and priced at 8 NANDs or a 3-gate SOP board (station 4) — one function, four seats, no contradictions.",
    ],
    answer: "$G$ clears every station: minimal at 4 literals, canonical $\\Sigma(1,3,6,7) = \\Pi(0,2,4,5)$, complement $(x'+y')(x+z')$, pure-NAND cost 8 gates, standard board 2 AND + 1 OR.",
  },

  {
    kind: 'para',
    text: "Notice how quiet that walk was. The consensus station found nothing to delete, the expansion merely re-inflated the same column, and the price audit confirmed that the obvious form was already the cheap one — three of four stations confirmed rather than transformed. That quietness is the honest signature of a function in good shape, and it is why $G$ served the whole unit without ever contradicting a seat. But one witness is luck. A chain you can trust needs a second, fresher function run through the same stations — ideally one whose column hides a familiar gate.",
  },

  {
    kind: 'example',
    title: "Illustration 4. The second witness — K, the SOP face of XOR, chained",
    steps: [
      "Take a fresh witness so the chain is not luck: $K = y'z + yz'$, the sum-of-products face of XOR in the variables $y$ and $z$. Tabulate it over $xyz = 000 \\ldots 111$ and the column reads [0, 1, 1, 0, 0, 1, 1, 0].",
      "So, read the column the census way: $K$ ignores $x$ — each $(y, z)$ pattern appears twice, once with $x = 0$ and once with $x = 1$, and both copies agree — and on the $(y, z)$ face, over rows 00, 01, 10, 11, the column reads [0, 1, 1, 0], exactly the XOR row of the 16-function census. So $K = y \\oplus z$, equal to 1 exactly when $y$ and $z$ differ.",
      "Now, the forms seat: the ones sit at rows 1, 2, 5, 6, so $K = \\Sigma(1,2,5,6)$ with canonical SOP $x'y'z + x'yz' + xy'z + xyz'$; the zeros sit at rows 0, 3, 4, 7, so $K = \\Pi(0,3,4,7)$ — complementary index sets, glued by $m_i = M_i'$.",
      "So, run the algebra seat in both directions: merge the minterm pairs, $m_1 + m_5 = y'z(x' + x) = y'z$ and $m_2 + m_6 = yz'(x' + x) = yz'$, recovering the 4-literal start; then complement, $K' = (y'z + yz')' = (y'z)'(yz')' = (y + z')(y' + z)$ — the XNOR, column [1, 0, 0, 1, 1, 0, 0, 1].",
      "Check the pinned witness row 001, $(x, y, z) = (0, 0, 1)$: $K = y'z + yz' = 1 \\cdot 1 + 0 \\cdot 0 = 1$, exactly what $\\Sigma(1, \\ldots)$ promised; and $K' = (y + z')(y' + z) = (0 + 0)(1 + 1) = 0$, exactly what the XNOR demands.",
      "Hence the price: 4 literals, 2 AND + 1 OR, plus two implicit inverters for $y'$ and $z'$ — while the crafted 4-NAND XOR network ($n_1 = \\mathrm{NAND}(a, b)$, $n_2 = \\mathrm{NAND}(a, n_1)$, $n_3 = \\mathrm{NAND}(n_1, b)$, out $= \\mathrm{NAND}(n_2, n_3)$) builds the same function with 4 gates. The direct SOP-to-NAND translation would bill 1 + 1 + 2 + 2 + 3 = 9; the crafted network wins because it computes $n_1$ once and reuses it twice.",
    ],
    answer: "$K = \\Sigma(1,2,5,6) = \\Pi(0,3,4,7) = y \\oplus z$ with column [0, 1, 1, 0, 0, 1, 1, 0]; $K' = (y+z')(y'+z)$, the XNOR [1, 0, 0, 1, 1, 0, 0, 1]; price 4 literals, 2 AND + 1 OR — or 4 NANDs, crafted.",
  },

  {
    kind: 'para',
    text: "Two witnesses, eight station visits, zero contradictions: the four seats behave like one subject because they are one subject. The self-test worth sitting for is the open version — pick any three-variable function, tabulate its column, and walk it through the stations unaided. Chapter 3 then mechanizes the only station that still owes you a procedure: the simplify-check, where the map method turns 'hunt for a consensus pair' into 'read adjacent cells off a Karnaugh map', exactly as the Honest Edges section promised it would. The forms, the complement craft, and the gate pricing carry over untouched — minimization is not a new subject, it is this subject with better tools.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE CS: the chain is the question bank',
    text: "The GATE exam's Digital Logic section does not test the four seats separately — it tests the chain, which is why this review drilled end-to-end walks. The one-mark form converters hand you one index set and want the other: answer with the complementary set, so $\\Sigma(1,3,5)$ converts to $\\Pi(0,2,4,6,7)$ and to nothing else. The De Morgan drills want a clean product of sums — $(xy)'(x'z)'$ must end as $(x'+y')(x+z')$, the double prime swept away, not left dangling as $x''$. The counting questions price NAND networks straight off the universality census — NOT 1, AND 2, OR 3 — so $xy + x'z$ bills 8 gates, and the option reading 7 forgot the inverter. And when two options both look algebraic, spend ten seconds on a witness row: one row of the column kills every distractor built from a dual or a half-complement.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Reduce $x + x'y$ to its minimum-literal form and name the theorem that fires:",
        options: [
          "$x + y$ — the ladder identity $x + x'y = x + y$",
          "$x$ — absorption, $x + xy = x$",
          "$x'y$ — the consensus theorem deletes the bare $x$",
          "$x + x'y$ is already minimal — no theorem applies",
          "$1$ — because $x + x' = 1$",
        ],
        answer: 0,
        explain:
          "The ladder identity is exactly this move — $x + x'y = x + y$, three literals down to two — provable in one line from P4(b): $x + x'y = (x + x')(x + y) = 1 \\cdot (x + y)$. Option 2 misfires absorption: $x + xy = x$ needs the product to carry the same literal $x$, but $x'y$ carries the complement, and at $(x, y) = (0, 1)$ the expression reads 1 while bare $x$ reads 0. Option 3 inverts the consensus story: consensus deletes a third, $yz$-shaped term from $xy + x'z + yz$, never a bare literal, and at $(1, 0)$ the expression reads 1 while $x'y$ reads 0. Option 4 is refuted by the identity itself, pinned on all four rows by perfect induction. Option 5 confuses the summands — the pair here is $x$ and $x'y$, not $x$ and $x'$, and at $(0, 0)$ the expression reads 0, not 1.",
      },
      {
        q: "A catalog lists a three-variable control line as $F = \\Sigma(1,3,5)$. The same function as a canonical product of maxterms is:",
        options: [
          '$\\Pi(1,3,5)$',
          '$\\Pi(0,2,4,6)$',
          '$\\Pi(0,2,4,6,7)$',
          '$\\Sigma(0,2,4,6,7)$',
          '$\\Pi(2,4,6,7)$',
        ],
        answer: 2,
        explain:
          "$F$ is 1 exactly at rows 1, 3, 5, so it is 0 exactly on the complementary set {0, 2, 4, 6, 7}, and a canonical POS lists the zero rows: $F = \\Pi(0,2,4,6,7)$ — the $m_i = M_i'$ bridge doing its job. Option 1 reuses the minterm indices as maxterm indices; that product is the POS of $F'$, a different function that reads 0 exactly where $F$ reads 1. Option 2 forgets row 7: without $M_7$ the product reads 1 at row 7, where $F$ reads 0. Option 3 returns a sum, not a product — $\\Sigma(0,2,4,6,7)$ is $F'$ in SOP dress, the complement rather than the POS. Option 4 drops row 0, leaving that zero-row uncovered, so the product wrongly reads 1 at row 0.",
      },
      {
        q: "A technician must build $G = xy + x'z$ from 2-input NAND gates only. Counting the inverter that produces $x'$, how many NANDs does the network need?",
        options: [
          '5 — one NAND per gate of the AND-OR diagram',
          "8 — NOT(x) 1, AND(xy) 2, AND(x'z) 2, OR 3",
          '6 — the inverter plus one NAND for each other gate',
          '7 — ANDs and OR priced correctly, inverter free',
          '10 — three NANDs per gate plus a spare buffer',
        ],
        answer: 1,
        explain:
          "The universality census prices each operator in NANDs: NOT is 1, wired as $\\mathrm{NAND}(x, x)$; AND is 2, a NAND followed by an inverting NAND; OR is 3, by De Morgan — invert both inputs, then NAND, realizing $(a'b')' = a + b$. So the bill for $G$ reads 1 + 2 + 2 + 3 = 8 gates. Option 1 buys AND and OR at one NAND apiece and never pays for $x'$. Option 3 pays the inverter but still underprices the two ANDs and the OR. Option 4 prices three of the four blocks correctly, then declares the inverter free — $x'$ costs a gate like everything else. Option 5 overcounts every block; nothing in the census costs three NANDs per gate.",
      },
      {
        q: 'A 4000-series CMOS gate is powered at $V_{DD} = 9$ V. Its typical output LOW and HIGH levels are:',
        options: [
          'LOW 0.2 V, HIGH 3.5 V',
          'LOW -1.6 V, HIGH -0.8 V',
          'LOW 0 V, HIGH 5 V',
          'LOW 0.2 V, HIGH 9 V',
          'LOW 0 V, HIGH 9 V',
        ],
        answer: 4,
        explain:
          "CMOS typicals ride the supply rails — H = $V_{DD}$, L = 0 V — and the 4000 series tolerates $V_{DD}$ anywhere in the 3–15 V band, so at 9 V the output swings 0 V to 9 V, rail to rail. Option 1 quotes TTL's typicals (H = 3.5 V, L = 0.2 V), which belong to a 5 V $V_{cc}$ part such as the 7400, not to a CMOS chip at 9 V. Option 2 quotes ECL's negative levels (H = -0.8 V, L = -1.6 V), the 10102 family's territory. Option 3 pins a 5 V rail that was never connected — CMOS levels move with the supply rather than sitting fixed at 5 V. Option 4 splices a TTL LOW onto a CMOS HIGH; a family's levels come from one physics, not a cocktail.",
      },
      {
        q: 'Using the XOR identities from the gate census, evaluate $x \\oplus 1$ and $x \\oplus x$, respectively:',
        options: [
          '$x$ and $0$',
          "$x'$ and $1$",
          '$1$ and $x$',
          "$x'$ and $0$",
          "$0$ and $x'$",
        ],
        answer: 3,
        explain:
          "Two identities fire: the toggle $x \\oplus 1 = x'$ — XOR with 1 flips the bit — and the cancel $x \\oplus x = 0$ — a value XORed with itself always dies, the engine under the parity law that $a \\oplus b \\oplus c = 1$ exactly when the ones count is odd. Option 1 swaps the two answers: it is $x \\oplus 0 = x$ that returns $x$, because 0 is the identity element, while 1 is the toggler. Option 2 is half right — the 1 belongs to the complement pair $x \\oplus x' = 1$, a different identity from the cancel. Option 3 fails twice: $x \\oplus 1$ flips with $x$, so it is never the constant 1, and $x \\oplus x$ never depends on $x$ at all. Option 4 reads like both answers inverted, with the $\\oplus 0$ identity again supplying the confusion.",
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
            q: "Expand $G = xy + x'z$ to its canonical sum-of-products form, then read the canonical product-of-sums form off the same table.",
            solution: [
              "Take each product term and make it touch all three variables: $xy$ gains $(z + z')$ and $x'z$ gains $(y + y')$.",
              "So, $xy(z+z') + x'z(y+y') = xyz + xyz' + x'yz + x'y'z$ — the minterms $m_7, m_6, m_3, m_1$ in descending row order.",
              "Now, sort the indices and check the column: $G = \\Sigma(1,3,6,7)$, whose column over $xyz = 000 \\ldots 111$ reads [0, 1, 0, 1, 0, 0, 1, 1].",
              "Check the zeros of that column — rows 0, 2, 4, 5 — because a canonical POS lists exactly the zero rows as maxterms.",
              "Hence $G = \\Sigma(1,3,6,7) = \\Pi(0,2,4,5)$: two canonical names, one function, glued by the $m_i = M_i'$ bridge.",
            ],
            answer: '$G = \\Sigma(1,3,6,7) = \\Pi(0,2,4,5)$.',
          },
          {
            q: "For $F = \\Sigma(1,3,5)$, write the complement $F'$ as a minterm sum and as a maxterm product, and confirm the $m_i = M_i'$ bridge at row 3.",
            solution: [
              'Take the index set of $F$: ones at rows 1, 3, 5, so the complement is 1 exactly on the remaining rows.',
              'So, $F\' = \\Sigma(0,2,4,6,7)$ — the complementary index set, read off with no algebra at all.',
              'Now, the product form: $F\'$ is 0 exactly at rows 1, 3, 5, so $F\' = \\Pi(1,3,5)$.',
              "Check the bridge at row 3 ($xyz = 011$): $m_3 = x'yz$ reads 1 there while $M_3 = x + y' + z'$ reads 0 — complements on the nose.",
              "Hence $F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$, and every maxterm of $F'$ is the complement of the same-index minterm of $F$.",
            ],
            answer: "$F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$; at row 3, $m_3 = 1$ and $M_3 = 0$.",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Run $G = xy + x'z$ through the whole unit in one pass: simplify-check, canonical expansion, De Morgan complement, pure-NAND census, and the two-level price comparison.",
            solution: [
              "Take station 1: the consensus theorem $xy + x'z + yz = xy + x'z$ would delete a $yz$ term, but $G$ has none, no absorption matches (there is no bare-literal term), and $xy$ and $x'z$ differ in two positions so no merge fires — the 4-literal form is already minimal.",
              "So, station 2: $xy(z+z') + x'z(y+y') = xyz + xyz' + x'yz + x'y'z$, hence $G = \\Sigma(1,3,6,7)$; and the zero rows of the column [0, 1, 0, 1, 0, 0, 1, 1] hand over the POS twin, $G = \\Pi(0,2,4,5)$.",
              "Now, station 3: De Morgan twice — $G' = (xy + x'z)' = (xy)'(x'z)' = (x'+y')(x+z')$. Then station 4: the universality census prices NOT at 1, AND at 2, OR at 3 NANDs, so the pure-NAND bill is NOT(x) 1 + AND(xy) 2 + AND(x'z) 2 + OR 3 = 8 gates.",
              "Check the ledger both ways: the standard SOP costs 4 literals and 2 AND + 1 OR plus the implicit inverter for $x'$; the canonical form costs 12 literals and 4 AND + 1 OR — the same column at three times the literal count.",
              "Hence the walk in one line: $G$ minimal at 4 literals, canonical $\\Sigma(1,3,6,7) = \\Pi(0,2,4,5)$, complement $(x'+y')(x+z')$, NAND price 8.",
            ],
            answer:
              "Minimal at 4 literals; $\\Sigma(1,3,6,7) = \\Pi(0,2,4,5)$; $G' = (x'+y')(x+z')$; 8 NANDs; standard 2 AND + 1 OR vs canonical 12 literals, 4 AND + 1 OR.",
            figures: [
              {
                caption:
                  "The $G = xy + x'z$ chain through the four stations: the consensus check leaves the 4-literal form standing, expansion reaches $\\Sigma(1,3,6,7)$, De Morgan delivers $G' = (x'+y')(x+z')$, the pure-NAND census bills 8 gates, and the price strip compares the standard 4 literals · 2 AND + 1 OR against the canonical 12 literals · 4 AND + 1 OR.",
                svg: dld2RChainSvg(),
              },
            ],
          },
          {
            q: "Tabulate $K = y'z + yz'$ over $xyz = 000 \\ldots 111$; write its Σ and Π forms; identify $K$ from the 16-function census; derive $K'$ by De Morgan; and verify row 001.",
            solution: [
              "Take the table row by row: $y'z$ fires when $y = 0, z = 1$, and $yz'$ fires when $y = 1, z = 0$, so the column reads [0, 1, 1, 0, 0, 1, 1, 0].",
              "So, the ones sit at rows 1, 2, 5, 6 — $K = \\Sigma(1,2,5,6)$, canonical SOP $x'y'z + x'yz' + xy'z + xyz'$ — and the zeros at rows 0, 3, 4, 7 — $K = \\Pi(0,3,4,7)$.",
              "Now, collapse to the $(y, z)$ face: $K$ ignores $x$, and over rows 00, 01, 10, 11 the column reads [0, 1, 1, 0] — the census XOR column — so $K = y \\oplus z$; De Morgan then gives $K' = (y'z + yz')' = (y+z')(y'+z)$, the XNOR column [1, 0, 0, 1, 1, 0, 0, 1].",
              "Check row 001, $(x, y, z) = (0, 0, 1)$: $K = 1 \\cdot 1 + 0 \\cdot 0 = 1$, matching $\\Sigma(1, \\ldots)$, and $K' = (0+0)(1+1) = 0$, matching the XNOR.",
              "Hence $K = \\Sigma(1,2,5,6) = \\Pi(0,3,4,7) = y \\oplus z$ with $K' = (y+z')(y'+z)$ — one column, two canonical names, bridged by $m_i = M_i'$.",
            ],
            answer:
              "$K = \\Sigma(1,2,5,6) = \\Pi(0,3,4,7) = y \\oplus z$, column [0, 1, 1, 0, 0, 1, 1, 0]; $K' = (y+z')(y'+z)$, the XNOR.",
            figures: [
              {
                caption:
                  "The Σ/Π bridge for $K = y'z + yz'$: the eight rows with $K$'s column [0, 1, 1, 0, 0, 1, 1, 0]; the ones at rows 1, 2, 5, 6 route to the minterms forming $\\Sigma(1,2,5,6) = y'z + yz' = y \\oplus z$, the zeros at rows 0, 3, 4, 7 route to the maxterms forming $\\Pi(0,3,4,7)$, and the $m_i = M_i'$ bridge joins the two sides — same row, opposite value.",
                svg: dld2RBridgeSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "A classmate claims that dualizing $G = xy + x'z$ to $(x+y)(x'+z)$ yields a product-of-sums form of $G$ itself, 'since POS is the dual of SOP'. Refute the claim with a witness row and give the true canonical POS of $G$.",
            solution: [
              'Take the claim seriously enough to test it: a POS of $G$ must read 0 exactly where $G$ reads 0 — rows 0, 2, 4, 5 of the column [0, 1, 0, 1, 0, 0, 1, 1].',
              "So, evaluate the dual $D = (x+y)(x'+z)$ at row 001, $(x, y, z) = (0, 0, 1)$: $D = (0+0)(1+1) = 0$, while $G = 0 \\cdot 0 + 1 \\cdot 1 = 1$ — one row kills the claim.",
              "Now, diagnose the error: duality is a theorem about identities, not a transformation of functions; the dual of a bare expression is a third function — here one disagreeing with $G$ on rows 001, 010, 101, 110.",
              "Check the true POS: $G$ is 0 at rows 0, 2, 4, 5, so $G = \\Pi(0,2,4,5) = (x+y+z)(x+y'+z)(x'+y+z)(x'+y+z')$ — each $M_i$ built by complementing the bits of row $i$.",
              "Hence the dual is neither $G$ nor $G'$; the honest POS comes from the zero rows of the column, never from the duality craft.",
            ],
            answer: "The dual reads 0 at row 001 where $G$ reads 1, so it is not a POS of $G$; the true form is $G = \\Pi(0,2,4,5)$.",
          },
          {
            q: 'Three boards arrive: a TTL board with a 7400 quad 2-input NAND, an ECL board with a 10102 quad 2-input NOR, and a CMOS board with a 4000-series gate. Quote each family\'s typical output HIGH and LOW, and explain why only the CMOS part tolerates a supply anywhere from 3 V to 15 V.',
            solution: [
              'Take the typicals from the pins: TTL reads H = 3.5 V, L = 0.2 V at $V_{cc} = 5$ V; ECL reads H = -0.8 V, L = -1.6 V; CMOS reads H = $V_{DD}$, L = 0 V.',
              'So, name the parts: the 7400 is TTL\'s quad 2-input NAND (the 7404 hex inverter rides the same family), the 10102 is the ECL 10000-family quad 2-input NOR, and the 4000 series is CMOS.',
              'Now, the physics: a CMOS output stage is a complementary pair that pulls the output to whichever rail it selects, so the levels are the rails themselves — move $V_{DD}$ inside 3–15 V and both levels move with it.',
              'Check at $V_{DD} = 9$ V: the CMOS part swings 0 V to 9 V, while the TTL part at $V_{cc} = 5$ V still shows 0.2 V and 3.5 V, and the ECL part still sits at its negative typicals.',
              'Hence the interface rule: TTL and ECL levels are fixed offsets characteristic of the family, while CMOS levels ride the supply — which is why level translation matters the moment these boards must talk.',
            ],
            answer:
              'TTL H = 3.5 V, L = 0.2 V at $V_{cc}$ = 5 V; ECL H = -0.8 V, L = -1.6 V; CMOS H = $V_{DD}$, L = 0 V, with $V_{DD}$ free in 3–15 V because the levels are the rails themselves.',
          },
        ],
      },
    ],
  },
]
