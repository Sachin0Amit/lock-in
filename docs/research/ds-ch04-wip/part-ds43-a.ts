import type { Block } from '../../../src/data/library/types'

/* Seat 4.3 — “Expressions: Infix, Prefix, Postfix — Stacks at Work”.
   Part A: the three-forms builder ds43ThreeFormsSvg() + the FIRST third
   of the lesson — the two fares declared ((40 + 12) × 2 = 104 against
   40 + 12 × 2 = 64, the 40-fare difference), the three forms defined
   and drawn side by side, and the precedence census with the
   no-parentheses honesty (pins C01–C03, C07, C08). */

/* ------------------------------------------------------------------ */
/* THE THREE FORMS — the 104 fare written infix, postfix and prefix    */
/* side by side: the infix panel with its amber parentheses (the      */
/* override), the postfix panel with its grouping bars (the operator   */
/* after its operands), the prefix panel mirrored (the operator        */
/* before). Pure computed string, DLD slate palette only.              */
/* ------------------------------------------------------------------ */
function ds43ThreeFormsSvg(): string {
  const W = 940
  const H = 450
  const panelW = 280
  const panelY = 64
  const panelH = 320
  const panels = [
    { x: 40, color: '#2563eb', label: 'INFIX · the human form' },
    { x: 330, color: '#059669', label: 'POSTFIX · the machine form' },
    { x: 620, color: '#7c3aed', label: 'PREFIX · the recursive form' },
  ]

  const chip = (
    x: number,
    y: number,
    w: number,
    label: string,
    fill: string,
    stroke: string,
    ink: string
  ): string =>
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + (x + w / 2) + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">' + label + '</text>'

  // kinds: paren (amber override marks), operand, operator with a per-panel ink
  const layout = (panelX: number, tokens: { t: string; kind: string; ink: string }[]) => {
    const widths = tokens.map((tk) => Math.max(24, tk.t.length * 9 + 12))
    const gap = 8
    const total = widths.reduce((a, b) => a + b, 0) + gap * (tokens.length - 1)
    let x = panelX + (panelW - total) / 2
    const xs: number[] = []
    let s = ''
    for (let i = 0; i < tokens.length; i++) {
      const tk = tokens[i]
      xs.push(x)
      const fill = '#e2e8f0'
      const stroke = tk.kind === 'paren' ? '#d97706' : '#94a3b8'
      const ink = tk.kind === 'paren' ? '#d97706' : tk.ink
      s += chip(x, 112, widths[i], tk.t, fill, stroke, ink)
      x += widths[i] + gap
    }
    return { svg: s, xs, widths }
  }

  const bracket = (x1: number, x2: number, y: number, color: string, label: string): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.4"/>' +
    '<line x1="' + x1 + '" y1="' + (y - 5) + '" x2="' + x1 + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.4"/>' +
    '<line x1="' + x2 + '" y1="' + (y - 5) + '" x2="' + x2 + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.4"/>' +
    '<text x="' + ((x1 + x2) / 2) + '" y="' + (y + 15) + '" text-anchor="middle" font-size="12" fill="' + color + '">' + label + '</text>'

  const pill = (cx: number, y: number, label: string, fill: string): string => {
    const w = Math.round(label.length * 6.6 + 26)
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="' + fill + '"/>' +
      '<text x="' + cx + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  const panelFrame = (p: { x: number; color: string; label: string }): string =>
    '<rect x="' + p.x + '" y="' + panelY + '" width="' + panelW + '" height="' + panelH + '" rx="6" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<rect x="' + p.x + '" y="' + panelY + '" width="' + panelW + '" height="28" rx="6" fill="' + p.color + '"/>' +
    '<rect x="' + p.x + '" y="' + (panelY + 16) + '" width="' + panelW + '" height="12" fill="' + p.color + '"/>' +
    '<text x="' + (p.x + panelW / 2) + '" y="' + (panelY + 18.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + p.label + '</text>'

  const annotations = (panelX: number, lines: string[]): string => {
    let s = ''
    for (let i = 0; i < lines.length; i++) {
      s +=
        '<text x="' + (panelX + panelW / 2) + '" y="' + (232 + i * 18) + '" text-anchor="middle" font-size="12" fill="#64748b">' + lines[i] + '</text>'
    }
    return s
  }

  // Panel 1 — INFIX: ( 40 + 12 ) × 2, the parentheses amber, one bracket over the forced pair.
  const infixTokens = [
    { t: '(', kind: 'paren', ink: '#1e293b' },
    { t: '40', kind: 'operand', ink: '#1e293b' },
    { t: '+', kind: 'operator', ink: '#2563eb' },
    { t: '12', kind: 'operand', ink: '#1e293b' },
    { t: ')', kind: 'paren', ink: '#1e293b' },
    { t: '×', kind: 'operator', ink: '#2563eb' },
    { t: '2', kind: 'operand', ink: '#1e293b' },
  ]
  const infixRow = layout(panels[0].x, infixTokens)
  const infixPairX1 = infixRow.xs[1]
  const infixPairX2 = infixRow.xs[3] + infixRow.widths[3]
  const infixBrackets = bracket(infixPairX1, infixPairX2, 158, '#2563eb', 'the parentheses force: 40 + 12 = 52')

  // Panel 2 — POSTFIX: 40 12 + 2 ×, nested grouping bars.
  const postfixTokens = [
    { t: '40', kind: 'operand', ink: '#1e293b' },
    { t: '12', kind: 'operand', ink: '#1e293b' },
    { t: '+', kind: 'operator', ink: '#059669' },
    { t: '2', kind: 'operand', ink: '#1e293b' },
    { t: '×', kind: 'operator', ink: '#059669' },
  ]
  const postfixRow = layout(panels[1].x, postfixTokens)
  const postBar1 = bracket(postfixRow.xs[0], postfixRow.xs[2] + postfixRow.widths[2], 158, '#059669', '+ claims the two before it: 52')
  const postBar2 = bracket(postfixRow.xs[0], postfixRow.xs[4] + postfixRow.widths[4], 193, '#059669', '× claims the whole pair before it: 104')

  // Panel 3 — PREFIX: × + 40 12 2, the bars mirrored onto the trailing operands.
  const prefixTokens = [
    { t: '×', kind: 'operator', ink: '#7c3aed' },
    { t: '+', kind: 'operator', ink: '#7c3aed' },
    { t: '40', kind: 'operand', ink: '#1e293b' },
    { t: '12', kind: 'operand', ink: '#1e293b' },
    { t: '2', kind: 'operand', ink: '#1e293b' },
  ]
  const prefixRow = layout(panels[2].x, prefixTokens)
  const preBar1 = bracket(prefixRow.xs[2], prefixRow.xs[3] + prefixRow.widths[3], 158, '#7c3aed', '+ claims 40 and 12 → 52')
  const preBar2 = bracket(prefixRow.xs[1], prefixRow.xs[4] + prefixRow.widths[4], 193, '#7c3aed', '× claims the + pair and the 2 → 104')

  let frames = ''
  for (const p of panels) frames += panelFrame(p)

  const note1 =
    'Only the infix form must ask a precedence table where its pairs are — its parentheses are that table’s override, priced at 40.'
  const note2 =
    'The postfix form is the machine’s choice: one left-to-right scan, one stack, no parentheses — the discipline the next two sections trace.'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The three forms of the fare expression. Infix: open parenthesis, 40, plus, 12, close parenthesis, times 2 — the operator between its operands, the parentheses drawn amber as the override, and a bracket marking the forced pair 40 plus 12 equals 52. Postfix: 40, 12, plus, 2, times — the operator after its operands, a bracket showing the plus claiming the two before it, then the times claiming the whole pair. Prefix: times, plus, 40, 12, 2 — the operator before its operands, brackets showing the plus claiming 40 and 12, the times claiming the plus pair and the 2. Each panel ends in the same fare, 104." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The three forms — one fare, three writings</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">The same three numbers — 40, 12 and 2 — land the same fare 104 in each form; only the infix form needs its parentheses.</text>' +
    frames +
    infixRow.svg +
    infixBrackets +
    postfixRow.svg +
    postBar1 +
    postBar2 +
    prefixRow.svg +
    preBar1 +
    preBar2 +
    annotations(panels[0].x, [
      'the operator sits between its operands —',
      'the parentheses override the tier table;',
      'without them the fare falls to 64',
    ]) +
    annotations(panels[1].x, [
      'the operator rides after its operands —',
      'no parentheses anywhere: the token order',
      'alone carries the pairing',
    ]) +
    annotations(panels[2].x, [
      'the operator rides before its operands —',
      'read right to left, or recurse from each',
      'operator — chapter 5’s trees, met at the door',
    ]) +
    pill(panels[0].x + panelW / 2, 300, 'the fare · 104', '#059669') +
    pill(panels[1].x + panelW / 2, 300, 'the fare · 104', '#059669') +
    pill(panels[2].x + panelW / 2, 300, 'the fare · 104', '#059669') +
    '<text x="40" y="414" font-size="12" fill="#334155">' + note1 + '</text>' +
    '<text x="40" y="434" font-size="12" fill="#64748b">' + note2 + '</text>' +
    '</svg>'
  )
}

export const blocks43a: Block[] = [
  { kind: 'heading', text: 'Two fares, three numbers — why notation matters' },

  {
    kind: 'para',
    text: 'The excursion desk at Amba Valley Junction prices the same hill run twice a week, and twice a week the same three numbers walk across the ticket: the base fare of 40, the ghat-section surcharge of 12, and the two travellers the quote covers. The desk’s board writes the fare two ways, and the two ways are not a style choice. The first reads $(40 + 12) \\times 2$ — the surcharge folded into the base fare per traveller, the whole pair then doubled. The second reads $40 + 12 \\times 2$ — the base fare quoted once for the booking, the surcharge doubled inside it. The same three numbers, and two different fares come out of the window: 104 against 64.',
  },

  {
    kind: 'para',
    text: 'Walk the arithmetic and the difference is exact. In the first fare the parentheses force the pair: $40 + 12 = 52$, and $52 \\times 2 = 104$. In the second fare the multiplication takes its pair first — the convention we are about to census makes $\\times$ bind before $+$ — so $12 \\times 2 = 24$, and $40 + 24 = 64$. The gap between the two quotes is $104 - 64 = 40$, which is the base fare itself: one pair of curved marks on the paper, worth exactly 40 at this desk. That is the whole lesson in miniature. An expression is not just the numbers it contains; it is the numbers plus a discipline that says which pair forms first. Get the discipline wrong, and the ticket is wrong by the base fare.',
  },

  {
    kind: 'equation',
    latex: '(40 + 12) \\times 2 = 104 \\qquad \\text{against} \\qquad 40 + 12 \\times 2 = 64',
    note: 'The same three numbers — 40, 12, 2 — and two fares exactly 40 apart. The parentheses are the only difference on the paper.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The parentheses decide',
    text: 'Two quotes, one family, three numbers. The expression $(40 + 12) \\times 2$ prices the journey at 104; the expression $40 + 12 \\times 2$ prices it at 64; the difference is 40 — the base fare again. Nothing about the numbers changed between the quotes. What changed was the pairing discipline, and the parentheses are that discipline made visible. A notation is a machine for saying which operation claims which values, and this lesson is about the three machines the craft has built for that job.',
  },

  {
    kind: 'para',
    text: 'The form the desk writes on the ticket is called infix notation: the operator — the symbol standing for the operation, such as $+$ or $\\times$ — is written between its two operands, the values it combines. Infix is the human form. It reads the way arithmetic is spoken — “forty plus twelve, all times two” — and it fits a line of handwriting. But the two fares have already shown the form’s honesty: read strictly left to right with no convention, $40 + 12 \\times 2$ could pair either way, 104 or 64, and the paper by itself does not say which. The form is not broken; it is simply unfinished. Every infix reader — a person, a desk clerk, a machine — carries a rulebook that finishes it, and the rulebook has two parts: a precedence table that ranks the operators, and the parentheses that override the table.',
  },

  {
    kind: 'para',
    text: 'A machine could carry the rulebook everywhere, consulting it for every token. The engineers who build arithmetic engines chose a sharper strategy instead: convert the expression once into a form where the order of the tokens alone carries the pairing — no parentheses to match, no table to consult — and then evaluate that form in one straight scan. The order-first form is postfix notation, the operator after its operands; its mirror is prefix notation, the operator before them. The conversion is done by a stack, the evaluation is done by a stack, and this chapter’s law is the trace law: both walks will be drawn as state traces, the stack’s contents named at every step, exactly as lesson 4.1 drew the plate dispenser’s top index and lesson 4.2 drew the ring’s front and rear.',
  },

  {
    kind: 'para',
    text: 'The seat of this lesson inside the chapter is exact. Lesson 4.1 built the stack as a structure: the buffet plate dispenser, one open end, push and pop both $O(1)$, the last-in-first-out discipline the siding reversal and the bracket gate already exercised. Lesson 4.2 built the queue family: the ring, the deque and the waitlist, where the discipline is two ends rather than one. This lesson is the payoff — the stack at work. Nothing new is built here. The whole lesson is the existing discipline exercised on real cargo: the same dispenser from 4.1 now earns a day’s wage converting the desk’s fares and evaluating them. That is why the chapter opened by calling the stack and the queue the first structures whose power is a discipline: here the discipline alone — one open end, last plate served first — turns a human notation into a machine one and a machine one into a fare.',
  },

  {
    kind: 'terms',
    items: [
      {
        term: 'token',
        def: 'The expression cut into its indivisible pieces: an operand (a number such as 40), an operator (a symbol such as $+$), or a parenthesis. Every walk in this lesson — conversion and evaluation alike — moves token by token, left to right.',
      },
      {
        term: 'infix notation',
        def: 'The operator written between its operands: $40 + 12$. The human form — readable, but ambiguous until a precedence table or a pair of parentheses says which pair forms first.',
      },
      {
        term: 'postfix notation',
        def: 'The operator written after its operands: $40~12~+$. The machine form — no parentheses needed, because the token order alone fixes the pairing.',
      },
      {
        term: 'prefix notation',
        def: 'The operator written before its operands: $+~40~12$. The recursive form — read from the right, or by expanding each operator outward over the two expressions that follow it.',
      },
      {
        term: 'precedence',
        def: 'The tier ranking of operators: $+$ and $-$ the low tier, $\\times$ and $\\div$ the high tier, the exponent tier above both. A higher tier binds its pair first; parentheses override every tier.',
      },
      {
        term: 'associativity',
        def: 'The tiebreak when two operators share a tier: left to right — $40 - 12 + 2$ pairs as $(40 - 12) + 2$, never as $40 - (12 + 2)$. The exponent tier is the one right-to-right exception: it associates from the right.',
      },
    ],
  },

  { kind: 'heading', text: 'The three forms, and the precedence census' },

  {
    kind: 'para',
    text: 'Write the 104 fare all three ways and read each writing on its own terms. Infix: $(40 + 12) \\times 2$ — the parentheses force the pair $40 + 12 = 52$, and the $\\times$ then claims the 52 and the 2 to land 104. Postfix: $40~12~+~2~\\times$ — read left to right, the 40 and the 12 wait, the $+$ claims the two values immediately before it and leaves 52 in their place, the 2 waits, and the $\\times$ claims the whole pair before it, the 52 and the 2, to land 104. Prefix: $\\times~+~40~12~2$ — the operator rides first, so the reading starts at the right or expands by recursion: the inner $+$ claims the 40 and the 12 to make 52, and the outer $\\times$ claims that result and the 2 to land 104. Three writings, one fare, and — this is the point — only the first writing needed a parenthesis.',
  },

  {
    kind: 'para',
    text: 'Notice what the machine form leaves out, and why it may. In postfix, no parentheses are ever needed — not for this fare, not for any expression. The order of the tokens alone fixes every pairing, because an operator always claims the two values immediately before it, and nested claims nest naturally: the $+$’s result is one of the $\\times$’s operands. The two fares that differ by 40 in infix are simply two different token orders in postfix: $40~12~+~2~\\times$ against $40~12~2~\\times~+$, the pairing difference flattened into a word-order difference. The prefix form carries the same freedom on its side of the mirror: the 104 fare is $\\times~+~40~12~2$, and the second fare’s mirror writes the $+$ outermost and the $\\times$ before its own pair, $+~40~\\times~12~2$. Two fares that needed a rulebook in infix are two different arrangements of the same five tokens in the machine forms.',
  },

  {
    kind: 'figure',
    caption:
      'The three forms of the 104 fare, side by side. Infix $(40 + 12) \\times 2$: the operator between its operands, the amber parentheses marking the override, the bracket over the forced pair. Postfix $40~12~+~2~\\times$: the operator after its operands, nested grouping bars. Prefix $\\times~+~40~12~2$: the operator before, the bars mirrored. Each panel lands the same fare, 104.',
    svg: ds43ThreeFormsSvg(),
  },

  {
    kind: 'para',
    text: 'Why do the machine forms exist at all, when infix reads so naturally? Because reading naturally is not the machine’s task; executing a fixed sequence of cheap moves is. Postfix asks the machine for exactly two behaviours — push an operand, or pop two operands, apply and push the result — and it asks for them in the order the tokens arrive, left to right, the way every input stream is read. Prefix asks for the mirror: a right-to-left scan, or an outside-in recursion — each operator expands over the two expressions that follow it, which is why the form is called the recursive form and why it will return in chapter 5, where expressions become trees. The habit of the craft is to let humans write infix and let machines work postfix, with one conversion in between; that conversion — the shunting yard — is the next section’s whole business.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'One definition under the three forms',
    text: 'An expression is either a single operand, or an operator applied to two expressions. That is the whole grammar — and it is already a tree: every operator is a fork with two branches, and the three notations are only three ways of walking that same fork. Infix walks it between the branches, postfix after both branches, prefix before both branches. Chapter 5 will meet these three walks again under their formal names — the in-order, post-order and pre-order traversals — and this lesson is that census’s close cousin, met early.',
  },

  {
    kind: 'para',
    text: 'Before any walk can happen, the rulebook itself must be on the table. The precedence census ranks the arithmetic operators in tiers. Tier one, the low tier: $+$ and $-$, addition and subtraction — the last to bind. Tier two, the high tier: $\\times$ and $\\div$, multiplication and division — each binds before the low tier. Tier three, above both: the exponent tier, written $a^b$ — it binds first of all, and when exponents stack it associates from the right, the one place the tiebreak runs backwards. This lesson keeps the exponent tier light — named for the census, priced in the algebra book — because the fare desk’s walks never leave the bottom two tiers, and the discipline to be learned is already whole within them.',
  },

  {
    kind: 'table',
    caption: 'The precedence census — the tier table every infix reader carries; the equal-tier tiebreak is left to right.',
    head: ['Tier', 'Operators', 'Binds', 'The fare desk reading'],
    rows: [
      ['Tier 3 — the exponent tier', '$a^b$', 'before both lower tiers; right-associative when stacked', 'named lightly — no fare in this lesson climbs to it'],
      ['Tier 2 — the high tier', '× and ÷', 'before the low tier', 'the × in 40 + 12 × 2 claims the 12 first: 12 × 2 = 24'],
      ['Tier 1 — the low tier', '+ and −', 'last of all', 'the + waits its turn: 40 + 24 = 64 — the fare 64'],
      ['The tiebreak', 'any two operators of one tier', 'left to right', '40 − 12 + 2 pairs as (40 − 12) + 2 — never 40 − (12 + 2)'],
    ],
  },

  {
    kind: 'para',
    text: 'The tiebreak deserves one honest sentence of its own, because it is where the table is silent and readers guess. When two operators share a tier, the left one claims its pair first: $40 - 12 + 2$ is $(40 - 12) + 2$. The guess — that the right pairs first, $40 - (12 + 2)$ — is not a rounding error but a different answer, because subtraction and division are asymmetric: the two orders agree for $+$ and $\\times$, which is precisely why the fare desk’s all-friendly numbers hide the rule until the tiers collide. Division shows the same asymmetry: $40 \\div 2 \\times 12$ pairs left first, $(40 \\div 2) \\times 12$ — never $40 \\div (2 \\times 12)$. The machine forms carry the tiebreak into their token order too, so nothing is lost in conversion: whichever way infix pairs, postfix records it.',
  },

  {
    kind: 'para',
    text: 'Now the second fare’s honesty can be stated precisely. In $40 + 12 \\times 2$ the multiplication binds first — $12 \\times 2 = 24$, then $40 + 24 = 64$ — not because the $\\times$ sits nearer the right, but because its tier is higher. Move the operators and the tier verdict is unchanged; that is what a tier means. So the parentheses in the first fare were never decoration: they were an override, raising the low-tier $+$ above the high-tier $\\times$ for one pairing, and the override has a price on the board — 104 against 64, the base fare 40.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The parentheses were an override, not a decoration',
    text: 'It is tempting to read $(40 + 12) \\times 2$ as “the natural grouping, made neat with marks”. It is the opposite. The natural grouping — the tier table’s own verdict — is the $\\times$ first: $40 + 12 \\times 2 = 64$. The parentheses exist to overrule the table for one pair, and the overrule costs 40 at this desk. Remove them and the fare is not “unclear”; it is 64, decisively, by the table. What is unclear is only the reader who has not learned the table.',
  },

  {
    kind: 'para',
    text: 'So the ticket carries numbers, operators and marks that override a table, and a machine reading infix must manage all three at once: which pair, which tier, which parenthesis matches which opener — the very bracket-matching discipline of lesson 4.1’s ticket gate, where every opener was pushed and every closer had to match the popped opener. The craft’s answer is to stop managing at run time. Convert once, into the machine form where the order itself answers every pairing question; then evaluate with no table, no matching, one stack. The converter is called the shunting yard — a railway name, and the valley owns a real one — and it is the next section’s whole business. The evaluator is a single stack walk after that, and together they are this chapter’s argument, made wage-earning: the stack’s discipline, bought in 4.1 for two $O(1)$ verbs, now converts and evaluates the desk’s fares in one pass each.',
  },
]
