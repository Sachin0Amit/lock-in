import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Figure builders — self-contained design-system SVGs (CS-20, seat 2.3, part c)
// ---------------------------------------------------------------------------

function dld23TwoLevelSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.4"/>`
  const box = (x: number, y: number, w: number, h: number, label: string, stroke: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${stroke}" fill-opacity="0.12" stroke="${stroke}" stroke-width="1.5"/>` +
    txt(x + w / 2, y + h / 2 + 4, label, ink, '600')
  const p: string[] = []
  // level bands (translucent, behind everything)
  p.push(`<rect x="195" y="55" width="110" height="190" rx="10" fill="${accent}" fill-opacity="0.08"/>`)
  p.push(`<rect x="350" y="110" width="100" height="85" rx="10" fill="${accent2}" fill-opacity="0.08"/>`)
  // input rails
  p.push(txt(46, 86, 'x', ink, '600', 'end'))
  p.push(txt(46, 116, 'y', ink, '600', 'end'))
  p.push(txt(46, 221, 'z', ink, '600', 'end'))
  // x wire to AND1 + junction drop to the inverter
  p.push(wire(56, 82, 210, 82))
  p.push(`<circle cx="140" cy="82" r="3" fill="${ink}"/>`)
  p.push(wire(140, 82, 140, 197))
  // y wire to AND1
  p.push(wire(56, 112, 210, 112))
  // inverter (level 0 — outside the AND-plane band)
  p.push(box(152, 182, 40, 30, 'NOT', muted))
  p.push(wire(140, 197, 152, 197))
  p.push(txt(196, 210, "x'", muted, '600', 'start'))
  // x' and z wires into AND2
  p.push(wire(192, 197, 200, 197))
  p.push(wire(200, 197, 200, 187))
  p.push(wire(200, 187, 210, 187))
  p.push(wire(56, 217, 210, 217))
  // the gates
  p.push(box(210, 67, 80, 60, 'AND', accent))
  p.push(box(210, 172, 80, 60, 'AND', accent))
  p.push(box(360, 122, 80, 60, 'OR', accent2))
  // AND outputs into the OR
  p.push(wire(290, 97, 330, 97))
  p.push(wire(330, 97, 330, 137))
  p.push(wire(330, 137, 360, 137))
  p.push(wire(290, 202, 330, 202))
  p.push(wire(330, 202, 330, 167))
  p.push(wire(330, 167, 360, 167))
  // output
  p.push(wire(440, 152, 492, 152))
  p.push(txt(500, 156, "G = xy + x'z", ink, '600', 'start', 13))
  // level labels
  p.push(txt(250, 262, 'level 1 — the product plane', accent, '600'))
  p.push(txt(400, 214, 'level 2 — the sum', accent2, '600'))
  p.push(txt(320, 292, "the inverter conditions x before level 1 — counted separately, or absorbed into a NAND network (seat 2.4)", muted, 'normal', 'middle', 11))
  return `<svg viewBox="0 0 640 304" role="img" aria-label="Two-level circuit shape of the sum-of-products G = xy + x'z: an inverter produces x prime, two AND gates form the products xy and x prime z at level one, and one OR gate sums them at level two; the AND plane and the OR sum are tinted as the two levels." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

function dld23SigmaPiSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const arrow = `marker-end="url(#dld23sp)"` 
  const p: string[] = []
  p.push(`<defs><marker id="dld23sp" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${muted}"/></marker></defs>`)
  p.push(txt(320, 24, 'The Σ ↔ Π conversion flow on F = Σ(1, 3, 5)', ink, '600', 'middle', 14))
  // the truth column (left)
  p.push(`<rect x="62" y="44" width="112" height="196" rx="8" fill="${accent}" fill-opacity="0.06" stroke="${muted}" stroke-width="1"/>`)
  p.push(txt(96, 62, 'row', muted, '600'))
  p.push(txt(128, 62, 'xyz', muted, '600'))
  p.push(txt(158, 62, 'F', muted, '600'))
  const rows = [
    ['0', '000', '0'], ['1', '001', '1'], ['2', '010', '0'], ['3', '011', '1'],
    ['4', '100', '0'], ['5', '101', '1'], ['6', '110', '0'], ['7', '111', '0'],
  ]
  rows.forEach((r, i) => {
    const y = 82 + i * 19
    if (r[2] === '1') p.push(`<rect x="64" y="${y - 13}" width="108" height="17" fill="${success}" fill-opacity="0.14"/>`)
    p.push(txt(96, y, r[0], muted))
    p.push(txt(128, y, r[1], ink))
    p.push(txt(158, y, r[2], r[2] === '1' ? success : muted, r[2] === '1' ? '600' : 'normal'))
  })
  // Sigma box (ones of F)
  p.push(`<rect x="230" y="52" width="180" height="58" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.4"/>`)
  p.push(txt(320, 74, 'Σ(1, 3, 5)', ink, '600', 'middle', 13))
  p.push(txt(320, 96, "ones of F → m<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\"> m</tspan><tspan font-size=\"9\" dy=\"3\">3</tspan><tspan dy=\"-3\"> m</tspan><tspan font-size=\"9\" dy=\"3\">5</tspan>", muted, 'normal', 'middle', 11))
  // Pi box (zeros of F)
  p.push(`<rect x="230" y="130" width="180" height="58" rx="8" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.4"/>`)
  p.push(txt(320, 152, 'Π(0, 2, 4, 6, 7)', ink, '600', 'middle', 13))
  p.push(txt(320, 174, "zeros of F → M<tspan font-size=\"9\" dy=\"3\">0</tspan><tspan dy=\"-3\"> M</tspan><tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\"> M</tspan><tspan font-size=\"9\" dy=\"3\">4</tspan><tspan dy=\"-3\"> M</tspan><tspan font-size=\"9\" dy=\"3\">6</tspan><tspan dy=\"-3\"> M</tspan><tspan font-size=\"9\" dy=\"3\">7</tspan>", muted, 'normal', 'middle', 11))
  // arrows from the column to the two boxes
  p.push(`<line x1="174" y1="90" x2="228" y2="80" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(`<line x1="174" y1="168" x2="228" y2="160" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  // the m_i = M_i' bridge between the two boxes (label sits left of the arrows,
  // clear of both the truth column at x<=174 and the complement box at x>=462)
  p.push(`<line x1="320" y1="110" x2="320" y2="128" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(`<line x1="332" y1="128" x2="332" y2="110" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(txt(306, 122, "m<tspan font-size=\"9\" dy=\"3\">i</tspan><tspan dy=\"-3\"> = M</tspan><tspan font-size=\"9\" dy=\"3\">i</tspan><tspan dy=\"-3\">' — 64 checks</tspan>", muted, 'normal', 'end', 11))
  // the complement box (right)
  p.push(`<rect x="462" y="80" width="166" height="82" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.4"/>`)
  p.push(txt(545, 102, "F' = Σ(0, 2, 4, 6, 7)", ink, '600', 'middle', 12))
  p.push(txt(545, 124, "= Π(1, 3, 5)", ink, '600', 'middle', 12))
  p.push(txt(545, 148, 'the lists trade places', muted, 'normal', 'middle', 11))
  p.push(`<line x1="410" y1="74" x2="456" y2="106" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(`<line x1="410" y1="168" x2="456" y2="138" stroke="${muted}" stroke-width="1.3" ${arrow}/>`)
  p.push(txt(395, 122, 'ones → Π of F′', muted, 'normal', 'middle', 10))
  p.push(txt(400, 202, 'zeros → Σ of F′', muted, 'normal', 'middle', 10))
  // bottom note
  p.push(txt(320, 296, 'one column, two lists, four canonical readings — the lists partition rows 0…7 between them', muted, 'normal', 'middle', 11))
  p.push(txt(320, 276, '3 + 5 = 8 = 2³ rows: the two lists are complements exactly as the columns are', muted, 'normal', 'middle', 11))
  return `<svg viewBox="0 0 640 306" role="img" aria-label="Conversion flow between canonical forms for F = Sigma of 1, 3, 5: the truth column's one rows feed the Sigma box listing minterms m1, m3, m5, the zero rows feed the Pi box listing maxterms M0, M2, M4, M6, M7, a double arrow between the boxes marks the bridge m i equals M i prime on all 64 checks, and a complement box shows F prime equals Sigma of 0, 2, 4, 6, 7 equals Pi of 1, 3, 5 with the lists swapped." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

function dld23CostSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const txt = (x: number, y: number, body: string, fill: string, weight = 'normal', anchor = 'middle', size = 12) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(txt(320, 24, 'The cost census: standard 4 literals vs canonical 12', ink, '600', 'middle', 14))
  // left panel — the standard form
  p.push(`<rect x="30" y="42" width="260" height="204" rx="10" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.2"/>`)
  p.push(txt(160, 62, "standard: xy + x'z", ink, '600', 'middle', 13))
  const chip = (x: number, y: number, lit: string) =>
    `<rect x="${x}" y="${y}" width="36" height="24" rx="6" fill="${accent2}" fill-opacity="0.14" stroke="${accent2}" stroke-width="1"/>` +
    txt(x + 18, y + 16, lit, ink, '600')
  chip(70, 74, 'x'); chip(114, 74, 'y'); chip(158, 74, "x'"); chip(202, 74, 'z')
  p.push(txt(160, 122, 'AND · AND · OR — 3 gate terms', muted, 'normal', 'middle', 11))
  p.push(txt(160, 146, '4 literals', ink, '600', 'middle', 13))
  p.push(txt(160, 168, 'gate inputs: 6 (+1 inverter)', muted, 'normal', 'middle', 11))
  p.push(txt(160, 192, 'terms may drop variables', muted, 'normal', 'middle', 11))
  p.push(txt(160, 222, 'column [0,1,0,1,0,0,1,1]', muted, 'normal', 'middle', 11))
  // right panel — the canonical form
  p.push(`<rect x="350" y="42" width="260" height="204" rx="10" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.2"/>`)
  p.push(txt(480, 62, 'canonical: Σ(1, 3, 6, 7)', ink, '600', 'middle', 13))
  const minRows: Array<[string, string[]]> = [
    ['1', ["x'", "y'", 'z']], ['3', ["x'", 'y', 'z']], ['6', ['x', 'y', "z'"]], ['7', ['x', 'y', 'z']],
  ]
  minRows.forEach((mr, i) => {
    const y = 76 + i * 30
    p.push(`<text x="366" y="${y + 16}" text-anchor="start" font-size="11" font-weight="600" fill="${muted}" ${halo}>m<tspan font-size="8" dy="3">${mr[0]}</tspan></text>`)
    mr[1].forEach((lit, j) => {
      const x = 392 + j * 48
      p.push(`<rect x="${x}" y="${y}" width="40" height="24" rx="6" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1"/>`)
      p.push(txt(x + 20, y + 16, lit, ink, '600'))
    })
  })
  p.push(txt(480, 206, '4 AND + 1 OR', muted, 'normal', 'middle', 11))
  p.push(txt(480, 228, '12 literals · 16 gate inputs (+3 shared inverters)', muted, 'normal', 'middle', 11))
  // the expansion arrow between the panels
  p.push(`<defs><marker id="dld23ca" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${muted}"/></marker></defs>`)
  p.push(`<line x1="292" y1="144" x2="348" y2="144" stroke="${muted}" stroke-width="1.4" marker-end="url(#dld23ca)"/>`)
  p.push(txt(320, 130, 'expand', muted, '600', 'middle', 11))
  p.push(txt(320, 164, "(z+z'), (y+y')", muted, 'normal', 'middle', 10))
  // bottom strip
  p.push(txt(320, 274, 'uniformity costs 3× the literals for the identical column — ch.3 map method drives the count back down', muted, 'normal', 'middle', 11))
  return `<svg viewBox="0 0 640 286" role="img" aria-label="Cost census comparing the standard form xy + x prime z, drawn as four literal chips x, y, x prime, z over three gate terms with 4 literals and 6 gate inputs, against the canonical Sigma of 1, 3, 6, 7 drawn as four minterm rows of three literal chips each, twelve literals in 4 AND gates plus one OR with 16 gate inputs; an arrow labeled expand with the insertions z plus z prime and y plus y prime runs from the standard panel to the canonical panel." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

// ---------------------------------------------------------------------------
// Lesson 2.3 · Canonical and Standard Forms — part c (final third)
// ---------------------------------------------------------------------------

export const blocks23c: Block[] = [
  { kind: 'heading', text: 'Two-Level Implementation: The Shape of a Sum of Products' },

  { kind: 'para', text: "The last section priced the two vocabularies in literals; this one asks what the prices buy in wire. A sum of products is not merely a notation — it is a **circuit shape**. Every product term is one AND gate: the term $xy$ is a gate that reads the wires $x$ and $y$; the term $x'z$ is a gate that reads $x'$ and $z$. The sum that joins the terms is one OR gate collecting every AND's output. So an SOP expression maps onto a network in which every signal path from an input to the output passes through **at most two gates**: first an AND (or its inverted-input helper), then the final OR. That is the **two-level** structure, the shape chapter 1 sketched when it first distinguished combinational circuits from their stored counterparts, and the shape this chapter has been quietly preparing ever since." },

  { kind: 'para', text: "Walk the standard witness $G = xy + x'z$ through the mapping. Level one is the product plane: two AND gates, one computing $xy$, the other computing $x'z$. Level two is the sum: a single OR gate reading both AND outputs and delivering $G$. One honest asterisk rides along: the literal $x'$ is not a primary input but a conditioned one, produced by an inverter ahead of the AND plane. Convention counts that inverter as *level zero* — a conditioning stage — because every SOP network needs it at most once per variable, and chapter 3 will often absorb it entirely. The figure below draws the whole arrangement, with the inverter sitting deliberately outside the two tinted levels." },

  { kind: 'figure', caption: "The two-level shape of G = xy + x'z: an inverter conditions x to x' (level zero), two AND gates form the products xy and x'z (level one — the product plane), and one OR gate sums them (level two). Every input-to-output path crosses at most two gates.", svg: dld23TwoLevelSvg() },

  { kind: 'para', text: "The product of sums wears the mirrored shape. A POS expression is an OR-plane feeding an AND-plane: each sum term is one OR gate, and the product that joins them is a final AND. For the witness $F = \\Pi(0,2,4,6,7)$ that means five OR gates — one per maxterm — whose outputs meet in a single AND. Duality, met in seat 2.2 as an algebraic craft, here shows up as a layout symmetry: swap the planes, swap the shapes, keep the column. The canonical forms are the *uniform* members of each family — in a canonical SOP every AND gate reads exactly $n$ inputs, one per variable, so the whole plane looks like a regular grid rather than a tailored cluster. Uniformity is exactly what makes canonical forms the reference spelling: a Karnaugh map of chapter 3 is, in effect, this regular AND-plane drawn as a table, waiting to be simplified." },

  { kind: 'callout', tone: 'insight', title: 'Two forms, two shapes — and a NAND shadow', text: "An SOP is an AND-plane into an OR; a POS is an OR-plane into an AND. Chapter 4's combinational blocks — the adders, decoders and multiplexers — are two-level networks at heart, so the shape you are looking at is the shape of designed hardware. And there is a shadow worth naming now: by De Morgan, an AND-plane feeding an OR is equivalent to a plane of NANDs feeding one NAND — which is why seat 2.4's universality story will feel like the same picture redrawn in a single gate type." },

  { kind: 'para', text: "Level counting matters because levels cost time. A signal crossing two gates accumulates two gate delays; a network that wanders through six gates is roughly three times slower at the same technology, however clever its algebra. Two-level form is the fastest shape a sum-of-products can take, and the price of staying two-level is precisely the literal count: folding the expression into fewer gates by sharing sub-expressions (multi-level logic) buys area at the cost of depth. This unit stays two-level and prices honestly in literals; the multi-level trade-offs belong to later chapters, where timing becomes a first-class citizen rather than a promissory note." },

  { kind: 'heading', text: 'The Cost Census: Pricing a Form Before You Buy It' },

  { kind: 'para', text: "The pricing begun after the expansion law deserves its own ledger, because two different currencies are in circulation. **Literals** count the appearances of variables: each literal is an input pin on a gate, a wire into the plane. **Gate terms** count the gates themselves: each product term is an AND, and the sum adds one OR. The standard form $xy + x'z$ carries 4 literals in 3 gate terms — two ANDs and one OR, with the inverter for $x'$ understood — while its canonical expansion $\\Sigma(1,3,6,7)$ carries 12 literals (four minterms of three literals each) in 4 AND gates plus 1 OR. The engine pinned this census; the table below lays the two receipts side by side and adds the third currency, raw gate inputs." },

  { kind: 'table', caption: "The cost census for G in both dresses — literals, gate terms and gate inputs; the AND/OR pin counts are one-step sums of the pinned gate counts, with input inverters listed separately (one counting scheme, stated honestly).", head: ['form of G', 'literals', 'gate terms', 'gate inputs (AND/OR pins)', 'inverters'], rows: [
    ["standard — xy + x'z", '4', '2 AND + 1 OR', '2 + 2 + 2 = 6', '1 (for x\')'],
    ['canonical — Σ(1, 3, 6, 7)', '12', '4 AND + 1 OR', '4·3 + 4 = 16', '3 shared (x\', y\', z\')'],
  ] },

  { kind: 'para', text: "Read the gate-input column as an engineer would: the standard form presents 6 pins to the AND/OR gates — two per two-input AND, two to the two-term OR — plus one inverter; the canonical form presents 16, because four three-input ANDs draw twelve pins and the four-term OR draws four more, plus up to three shared inverters manufacturing $x'$, $y'$ and $z'$. Every extra pin is a physical connection on a real die, which is why datasheets and textbooks alike count literals as the honest unit cost of a form. The same census prices the lesson's other witness $F = \\Sigma(1,3,5)$: its SOP dress spends 9 literals in 3 AND + 1 OR, its POS dress $\\Pi(0,2,4,6,7)$ spends 15 literals in 5 OR + 1 AND — five maxterms against three minterms, the arithmetic of a column with more zeros than ones, and the reason a designer flips to whichever list is shorter." },

  { kind: 'para', text: "The general law behind the census scales with the variables. A canonical SOP of an $n$-variable function spends exactly $n$ literals per one-row: three-variable minterms cost 3 apiece, four-variable minterms 4, and a function with $k$ one-rows bills $k \\cdot n$ literals before the OR. The standard form exists precisely because that bill is negotiable — $xy + x'z$ keeps 4 literals where its canonical dress would bill 12, a 3-for-1 discount bought by letting terms drop variables. Chapter 3's map method is the systematic negotiation: it starts from the canonical reading (because maps are drawn from Σ-lists) and drives the literal count toward the standard form's economy, or below it when adjacent minterms merge. The census here is the price tag before the haggling begins." },

  { kind: 'example', title: 'Illustration 4. Price both dresses of G in all three currencies.', steps: [
    "Take the standard form $G = xy + x'z$: literals first — $x$, $y$, $x'$, $z$ — four appearances, so 4 literals.",
    "So, count the gate terms: one AND for $xy$, one AND for $x'z$, one OR to sum them — 3 gate terms, plus the understood inverter for $x'$.",
    "Now, sum the gate inputs: the ANDs draw 2 pins each and the OR draws 2, so $2 + 2 + 2 = 6$ gate inputs, plus 1 inverter pin.",
    "Now, take the canonical dress $\\Sigma(1,3,6,7) = x'y'z + x'yz + xyz' + xyz$: four minterms of three literals each bill 12 literals.",
    "Check the gates: four ANDs (one per minterm) plus the final four-input OR — 4 AND + 1 OR, drawing $4 \\cdot 3 + 4 = 16$ gate inputs, with up to three shared inverters for $x'$, $y'$ and $z'$.",
    "Hence the receipt: 4 literals / 6 pins against 12 literals / 16 pins, both delivering the identical column $[0,1,0,1,0,0,1,1]$ — uniformity triples the price, and chapter 3 exists to haggle.",
  ], answer: "Standard: 4 literals, 2 AND + 1 OR, 6 gate inputs (+1 inverter). Canonical: 12 literals, 4 AND + 1 OR, 16 gate inputs (+3 shared inverters)." },

  { kind: 'callout', tone: 'exam', title: 'GATE drill: literal counts and level identification', text: "The examination favorites from this section are one-markers: count the literals in a given form (watch the repeats — $x$ appearing twice counts twice), state the number of gates in the two-level realization, or identify the levels a given network crosses. Remember the two honest footnotes: input inverters are usually counted separately (or absorbed), and a two-level count assumes no term shares sub-expressions. When the options include both a literal count and a gate count, read the question twice — the two currencies are deliberately mixed in the distractors." },

  { kind: 'para', text: "With the shape priced and the receipts filed, the lesson's arc is complete: a column of bits became minterms and maxterms, the minterms became a canonical sum, the sum relaxed into a standard form, the form mapped onto a two-level shape, and the shape acquired a price. The quiz and exercises below drill every link of that chain, and the unit review that follows will run one function through the whole machinery end to end." },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'Using the census convention of this lesson (x the most significant bit), the minterm $m_5$ of the three variables $x$, $y$, $z$ is:',
      options: [
        "$x'yz$ — prime the bits that read 1",
        "$x' + y + z'$ — the term that is 0 on row 101",
        "$xy'z$ — leave unprimed the bits that read 1",
        "$x'y'z$ — the minterm of row 001",
        "$xy'z'$ — leave unprimed the bits that read 0",
      ],
      answer: 2,
      explain: "Row 5 is 101, so $x = 1$, $y = 0$, $z = 1$, and the minterm rule keeps 1-bits unprimed: $m_5 = xy'z$. Option 0 primes the wrong bits — that is the maxterm's rule — and $x'yz$ is in fact $m_3$, the row 011 term. Option 1 belongs to the mirrored family: it is $M_5$, the maxterm that is 0 on row 101, an OR rather than an AND. Option 3 names $m_1$, the row 001 minterm. Option 4 unprimes the 0-bits in an AND — giving $xy'z'$, which is $m_4$ and wakes on the wrong row.",
    },
    {
      q: "A three-variable function's column over rows 000…111 reads $[0, 1, 0, 1, 0, 1, 0, 0]$. Its canonical product of sums is:",
      options: [
        '$\\Sigma(1, 3, 5)$',
        '$\\Pi(1, 3, 5)$',
        '$\\Sigma(0, 2, 4, 6, 7)$',
        '$\\Pi(0, 2, 4, 6)$',
        '$\\Pi(0, 2, 4, 6, 7)$',
      ],
      answer: 4,
      explain: "A canonical Π lists the zero rows, and the zeros of this column sit at rows 0, 2, 4, 6, 7 — five maxterms, so $\\Pi(0,2,4,6,7)$, engine-verified against the column. Option 0 is the same function's Σ spelling (the one-rows 1, 3, 5) — a true description, but a sum of minterms, not a product of maxterms. Option 1 is the complement's Π: $F' = \\Pi(1,3,5)$. Option 2 is the complement's Σ. Option 3 forgets the zero at row 7; that product would read 0 on only four rows and would flip the function's value at 111.",
    },
    {
      q: 'The conversion laws say that for $F = \\Sigma(1, 3, 5)$, the complement $F\'$ equals:',
      options: [
        '$\\Sigma(0, 2, 4, 6, 7)$',
        '$\\Pi(0, 2, 4, 6, 7)$',
        '$\\Sigma(1, 3, 5)$',
        '$\\Pi(0, 1, 2, 3, 4)$',
        '$\\Sigma(0, 2, 4, 6)$',
      ],
      answer: 0,
      explain: "Complementing flips every bit, so the ones of $F'$ land on the zeros of $F$ — rows 0, 2, 4, 6, 7 — giving $F' = \\Sigma(0,2,4,6,7)$, and the same law reads it dually as $\\Pi(1,3,5)$; both engine-verified. Option 1 is $F$ itself in POS dress, not the complement. Option 2 is $F$ itself. Option 3 lists five consecutive rows as its zero set — a perfectly good function, but not this complement, whose zeros sit exactly at 1, 3 and 5. Option 4 drops row 7, leaving a function that differs from $F'$ at 111.",
    },
    {
      q: "Expanding the standard form $xy + x'z$ into canonical sum of products gives:",
      options: [
        '$\\Sigma(1, 3, 5)$',
        '$\\Sigma(1, 3, 6, 7)$',
        '$\\Pi(1, 3, 6, 7)$',
        '$\\Sigma(1, 2, 6, 7)$',
        '$\\Sigma(3, 6, 7)$',
      ],
      answer: 1,
      explain: "Insert the missing variables: $xy(z + z') = xyz + xyz'$ covers rows 7 and 6, and $x'z(y + y') = x'yz + x'y'z$ covers rows 3 and 1 — collect to $\\Sigma(1,3,6,7)$, whose column $[0,1,0,1,0,0,1,1]$ the engine confirmed identical to the standard form. Option 0 is the other witness's list. Option 2 is a product of maxterms over those same indexes — a different function (it reads 0 exactly on rows 1, 3, 6, 7). Option 3 invents a row-2 minterm that neither term covers. Option 4 loses the $x'y'z$ term and with it row 1.",
    },
    {
      q: 'In this lesson\'s cost census, the standard form $xy + x\'z$ and its canonical expansion $\\Sigma(1, 3, 6, 7)$ price at:',
      options: [
        '9 vs 15 literals — the two dresses of the witness F',
        '4 vs 8 literals',
        '6 vs 12 literals',
        '4 vs 12 literals',
        '12 vs 4 literals — canonical is the cheaper dress',
      ],
      answer: 3,
      explain: "The standard form carries 4 literals ($x$, $y$, $x'$, $z$) in 3 gate terms; the canonical form carries 12 (four minterms at three literals each) in 4 AND + 1 OR — the pinned census. Option 0 quotes the other witness $F$: 9 literals in its SOP dress against 15 in its POS dress. Option 1 underprices the canonical dress — no whole number of three-literal minterms bills 8 — and option 2 gets the canonical 12 right but overprices the standard form at 6. Option 4 reverses the census: uniformity is the expensive dress, not the cheap one.",
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Build $m_2$ and $M_2$ from the census rules (x the most significant bit), then verify $m_2 = M_2\'$ at rows 010, 000 and 111.',
          solution: [
            'Take row 2 and expand it in binary: $2 = 010$, so $x = 0$, $y = 1$, $z = 0$.',
            "So, build the minterm by priming the 0-bits: $m_2 = x'yz'$ — the AND term that is 1 exactly on row 010.",
            "Now, build the maxterm by priming the 1-bits instead: $M_2 = x + y' + z$ — the OR term that is 0 exactly on row 010.",
            "Check row 010: $m_2 = 1 \\cdot 1 \\cdot 1 = 1$ and $M_2 = 0 + 0 + 0 = 0$ — the two columns disagree, as complements must.",
            "Check row 000: $m_2 = 1 \\cdot 0 \\cdot 1 = 0$ and $M_2 = 0 + 1 + 0 = 1$; check row 111: $m_2 = 0 \\cdot 1 \\cdot 0 = 0$ and $M_2 = 1 + 0 + 1 = 1$.",
            "Hence $m_2 = M_2'$ at every probe — one instance of the bridge the engine verified on all 64 minterm–maxterm pairs.",
          ],
          answer: "$m_2 = x'yz'$ and $M_2 = x + y' + z$, complementary on rows 010, 000 and 111 — $m_2 = M_2'$.",
        },
        {
          q: "The column of a function $J$ over rows 000…111 reads $[1, 1, 0, 0, 1, 0, 0, 1]$. Read both canonical forms of $J$, name every minterm and maxterm involved, and verify one row for each form.",
          solution: [
            'Take the one-rows first: the column is 1 at rows 0, 1, 4, 7, so the canonical sum of products is $J = \\Sigma(0, 1, 4, 7)$.',
            "So, name the minterms from the census: $m_0 = x'y'z'$, $m_1 = x'y'z$, $m_4 = xy'z'$, $m_7 = xyz$ — four three-literal terms, 12 literals in 4 AND + 1 OR.",
            "Now, take the zero-rows: 2, 3, 5, 6, so the canonical product of sums is $J = \\Pi(2, 3, 5, 6)$.",
            "So, name the maxterms: $M_2 = x + y' + z$, $M_3 = x + y' + z'$, $M_5 = x' + y + z'$, $M_6 = x' + y' + z$ — four factors, 12 literals in 4 OR + 1 AND.",
            'Check the Σ at row 001: only $m_1$ wakes ($1 \\cdot 1 \\cdot 1 = 1$), the others sleep, so the OR outputs 1 — matching the column. Check the Π at row 010: $M_2 = 0 + 0 + 0 = 0$ forces the product to 0 — also matching.',
            "Hence $J = \\Sigma(0,1,4,7) = \\Pi(2,3,5,6)$ — one column, two canonical spellings, and note the two lists partition the eight rows evenly, 4 against 4.",
          ],
          answer: '$J = \\Sigma(0, 1, 4, 7) = x\'y\'z\' + x\'y\'z + xy\'z\' + xyz$ and $J = \\Pi(2, 3, 5, 6)$, each verified at a witness row.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: "Starting from $F = \\Sigma(1, 3, 5)$, write the complement $F'$ in BOTH canonical dresses, and verify your answer at rows 011 and 000.",
          solution: [
            'Take the conversion law: complementing a function exchanges its one-list and zero-list, so the ones of $F\'$ are the zeros of $F$ — rows 0, 2, 4, 6, 7.',
            "So, the Σ dress of the complement is $F' = \\Sigma(0, 2, 4, 6, 7)$, with minterms $m_0, m_2, m_4, m_6, m_7$.",
            "Now, the Π dress reads the complement's zero-rows — which are $F$'s one-rows 1, 3, 5 — so $F' = \\Pi(1, 3, 5)$, with maxterms $M_1, M_3, M_5$.",
            "Check row 011 (a one-row of $F$, hence a zero-row of $F'$): the Σ dress has no minterm awake — $m_3$ is absent — so the OR outputs 0 ✓; the Π dress evaluates $M_3 = 0 + 0 + 0 = 0$, killing the product ✓.",
            'Check row 000 (a zero-row of $F$, hence a one-row of $F\'$): $m_0 = 1 \\cdot 1 \\cdot 1 = 1$ wakes the OR ✓, and every maxterm in the Π dress reads 1 there, so the product stays 1 ✓.',
            "Hence $F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$ — both dresses engine-verified, and the flow diagram below is the whole mechanism at a glance.",
          ],
          answer: "$F' = \\Sigma(0, 2, 4, 6, 7) = \\Pi(1, 3, 5)$, verified at rows 011 and 000 in both dresses.",
          figures: [
            {
              caption: "The Σ ↔ Π conversion flow on the witness $F = \\Sigma(1,3,5)$: the column's one-rows feed the Σ box, the zero-rows feed the Π box, the $m_i = M_i'$ bridge ties the two boxes, and complementing swaps the lists into $F' = \\Sigma(0,2,4,6,7) = \\Pi(1,3,5)$ — the same flow this exercise runs by hand.",
              svg: dld23SigmaPiSvg(),
            },
          ],
        },
        {
          q: "Expand the standard form $H = xz + yz$ into canonical sum of products, and price both dresses in literals and gate terms.",
          solution: [
            "Take the deficient terms: $xz$ is missing $y$, and $yz$ is missing $x$.",
            "So, insert the missing variables: $xz(y + y') = xyz + xy'z$ and $yz(x + x') = xyz + x'yz$ — each insertion multiplies by 1 and changes nothing.",
            "Now, spread and collect: the products are $xyz$, $xy'z$ and $x'yz$ — note $xyz$ arises from both terms, and an OR absorbs the duplicate by idempotence $x + x = x$.",
            "Check the rows: $xyz$ covers row 7, $xy'z$ covers row 5, $x'yz$ covers row 3 — so $H = \\Sigma(3, 5, 7)$, with column $[0, 0, 0, 1, 0, 1, 0, 1]$.",
            "Check a couple of rows against the original: row 011 gives $xz + yz = 0 \\cdot 1 + 1 \\cdot 1 = 1$ ✓; row 110 gives $1 \\cdot 0 + 1 \\cdot 0 = 0$ ✓.",
            'Hence the pricing: the standard form carries 4 literals in 3 gate terms (2 AND + 1 OR), while the canonical form carries 9 literals (three minterms of three literals) in 3 AND + 1 OR — uniformity bills more than twice the literals for the identical column.',
          ],
          answer: "$H = \\Sigma(3, 5, 7) = x'yz + xy'z + xyz$; standard 4 literals / 3 gate terms vs canonical 9 literals / 3 AND + 1 OR.",
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: "Price the standard form $xy + x'z$ and its canonical expansion $\\Sigma(1, 3, 6, 7)$ in all three currencies — literals, gate terms, gate inputs — stating your inverter policy explicitly, and name the two-level shape each realizes.",
          solution: [
            "Take the standard form: literals $x$, $y$, $x'$, $z$ — 4; gate terms 2 AND + 1 OR; gate inputs $2 + 2 + 2 = 6$ across the AND/OR gates, with one inverter manufacturing $x'$ (counted separately, level zero).",
            "So, its two-level shape: an AND-plane of two gates feeding one OR — every path crosses exactly two gates, the fastest shape an SOP can take.",
            "Now, the canonical form: four minterms of three literals bill 12 literals; gates 4 AND + 1 OR; gate inputs $4 \\cdot 3 + 4 = 16$, with up to three shared inverters for $x'$, $y'$ and $z'$.",
            "So, its shape is the uniform version of the same picture: every AND reads exactly three inputs, one per variable — the regular grid the Karnaugh maps of chapter 3 are drawn from.",
            'Check the moral in the census figure below: 4 literals and 6 pins against 12 literals and 16 pins, for the identical column $[0,1,0,1,0,0,1,1]$.',
            "Hence the two receipts — standard: 4 / 2 AND + 1 OR / 6 (+1 inverter); canonical: 12 / 4 AND + 1 OR / 16 (+3 shared) — the price of uniformity, and the reason chapter 3 starts from canonical and haggles down.",
          ],
          answer: "Standard: 4 literals, 2 AND + 1 OR, 6 gate inputs (+1 inverter), two-level AND-into-OR. Canonical: 12 literals, 4 AND + 1 OR, 16 gate inputs (+3 shared inverters), uniform two-level.",
          figures: [
            {
              caption: 'The cost census side by side: the standard form as four literal chips over three gate terms (4 literals, 6 gate inputs) against the canonical form as four minterm rows of three chips each (12 literals, 16 gate inputs), with the expansion insertions $(z+z\')$ and $(y+y\')$ bridging the two panels.',
              svg: dld23CostSvg(),
            },
          ],
        },
        {
          q: "Implement $J = \\Sigma(0, 1, 4, 7)$ as a two-level network: name the gates in each plane, count the levels and the gate inputs, and say what changes if the same function is built from its Π reading.",
          solution: [
            'Take the Σ reading: four minterms — $x\'y\'z\'$, $x\'y\'z$, $xy\'z\'$, $xyz$ — so level one is four AND gates, one per minterm.',
            'So, level two is a single four-input OR collecting the AND outputs: the network is an AND-plane into an OR, and every path crosses exactly two gates.',
            "Now, count the gate inputs: the ANDs draw $4 \\cdot 3 = 12$ pins, the OR draws 4, so 16 gate inputs — plus shared inverters for $x'$ (twice), $y'$ (three times: rows 0, 1, 4 carry $y'$), and $z'$ (rows 0 and 4) — up to three distinct inverters, shared across the plane.",
            "Check the uniformity: every AND reads exactly three inputs, one per variable — the signature of a canonical SOP, and the reason the plane is a regular grid.",
            "Now, the Π reading $J = \\Pi(2, 3, 5, 6)$ mirrors everything: level one becomes four OR gates (one per maxterm), level two a four-input AND, still two levels, still 16 gate inputs — duality as a layout symmetry.",
            'Hence both readings realize the same column $[1,1,0,0,1,0,0,1]$ in two levels and 16 AND/OR pins; the choice between them is a question of which literal family the surrounding circuit prefers, not of speed or cost.',
          ],
          answer: "Σ reading: 4 AND + 1 OR, two levels, 16 gate inputs (+ up to 3 shared inverters). Π reading: 4 OR + 1 AND — the mirrored two-level shape at the same price.",
        },
      ],
    },
  ] },
]
