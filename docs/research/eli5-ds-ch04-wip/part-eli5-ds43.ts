import type { Lesson } from '../../src/data/library/types'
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
    text: 'Let me take you to the excursion desk at Amba Valley Junction. The desk prices the same hill run twice a week. And twice a week, the same three numbers walk across the ticket. What are the three? The base fare of 40. The ghat-section surcharge of 12. And the two travellers the quote covers. The desk’s board writes the fare two ways. The two ways are not a style choice. The first reads $(40 + 12) \\times 2$ — the surcharge folded into the base fare per traveller, and the whole pair then doubled. The second reads $40 + 12 \\times 2$ — the base fare quoted once for the booking, with the surcharge doubled inside it. Same three numbers. Yet two different fares come out of the window: 104 against 64. Can you spot the only difference on the paper? Keep that question in your pocket for one more paragraph.',
  },

  {
    kind: 'para',
    text: 'Now walk the arithmetic with me, and watch the difference become exact. In the first fare, the parentheses force the pair: $40 + 12 = 52$, and then $52 \\times 2 = 104$. In the second fare, the multiplication takes its pair first. Why? The convention we are about to census makes $\\times$ bind before $+$. So $12 \\times 2 = 24$, and then $40 + 24 = 64$. Now measure the gap between the two quotes: $104 - 64 = 40$. That gap is the base fare itself! One pair of curved marks on the paper, worth exactly 40 at this desk. That is the whole lesson in miniature. An expression is not just the numbers it holds. It is the numbers plus a discipline — a rule for which pair forms first. Get that rule wrong, and the ticket is wrong by the base fare.',
  },

  {
    kind: 'equation',
    latex: '(40 + 12) \\times 2 = 104 \\qquad \\text{against} \\qquad 40 + 12 \\times 2 = 64',
    note: 'The same three numbers — 40, 12, 2 — and two fares exactly 40 apart. Look closely at the two writings: the parentheses are the only difference on the paper.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The parentheses decide',
    text: 'Two quotes, one family, three numbers. The expression $(40 + 12) \\times 2$ prices the journey at 104. The expression $40 + 12 \\times 2$ prices it at 64. The difference is 40 — the base fare again. And here is the strange part: nothing about the numbers changed between the quotes. What changed? The pairing discipline. The parentheses are that discipline made visible. A **notation** — a way of writing a sum that fixes the pairing — is a machine for saying which operation claims which values. This lesson is about the three machines the craft has built for that job.',
  },

  {
    kind: 'para',
    text: 'The form the desk writes on the ticket has a name, and two little words come with it. Meet the **operator** — the symbol standing for the operation, such as $+$ or $\\times$. And meet its two **operands** — the values it combines. When the operator is written between its two operands, that form is called **infix notation**. That is the desk’s form: infix. Infix is the human form. It reads the way arithmetic is spoken — “forty plus twelve, all times two” — and it fits a line of handwriting. But the two fares have already shown the form’s weak spot. Read strictly left to right with no convention, $40 + 12 \\times 2$ could pair either way — 104 or 64 — and the paper by itself does not say which. Is the form broken then? No. It is simply unfinished. Every infix reader — a person, a desk clerk, a machine — carries a rulebook that finishes it. The rulebook has two parts: a **precedence** table, which ranks the operators, and the parentheses, which override the table.',
  },

  {
    kind: 'para',
    text: 'Could a machine simply carry the rulebook everywhere, consulting it for every **token** — every indivisible piece of the expression: a number, an operator, or a parenthesis? It could. But the engineers who build arithmetic engines chose a sharper strategy. Convert the expression once, into a form where the order of the tokens alone carries the pairing. No parentheses to match. No table to consult. Then evaluate that form in one straight scan. The order-first form is **postfix notation** — the operator rides after its operands. Its mirror is **prefix notation** — the operator rides before them. And who does the work? The conversion is done by a stack. The evaluation is done by a stack too. This chapter’s law is the **trace law**: both walks will be drawn as state traces, with the stack’s contents named at every step — exactly as lesson 4.1 drew the plate dispenser’s top index, and lesson 4.2 drew the ring’s front and rear.',
  },

  {
    kind: 'para',
    text: 'Where does this lesson sit inside the chapter? The answer is exact. Lesson 4.1 built the stack as a structure: the buffet **plate dispenser** — remember it? One open end. Push and pop both $O(1)$. The last-in-first-out discipline, already exercised by the siding reversal and the bracket gate. Lesson 4.2 built the queue family: the ring, the deque and the waitlist, where the discipline is two ends rather than one. And this lesson is the payoff — the stack at work. Nothing new is built here. The whole lesson is the existing discipline exercised on real cargo: the same dispenser from 4.1 now earns a day’s wage converting the desk’s fares and evaluating them. That is why the chapter opened by calling the stack and the queue the first structures whose power is a discipline. Here the discipline alone — one open end, last plate served first — turns a human notation into a machine one, and a machine one into a fare.',
  },

  {
    kind: 'terms',
    items: [
      {
        term: 'token',
        def: 'The expression cut into its smallest indivisible pieces: an operand (a number such as 40), an operator (a symbol such as $+$), or a parenthesis. Every walk in this lesson — conversion and evaluation alike — moves token by token, left to right, one piece at a time.',
      },
      {
        term: 'infix notation',
        def: 'The operator written between its two operands: $40 + 12$. The human form — easy to read, but unfinished until a precedence table or a pair of parentheses says which pair forms first.',
      },
      {
        term: 'postfix notation',
        def: 'The operator written after its operands: $40~12~+$. The machine form — no parentheses needed, ever, because the token order alone fixes the pairing.',
      },
      {
        term: 'prefix notation',
        def: 'The operator written before its operands: $+~40~12$. The recursive form — read from the right, or by letting each operator reach outward over the two expressions that follow it.',
      },
      {
        term: 'precedence',
        def: 'The ranking of operators in tiers: $+$ and $-$ the low tier, $\\times$ and $\\div$ the high tier, the exponent tier above both. A higher tier binds its pair first; parentheses override every tier.',
      },
      {
        term: 'associativity',
        def: 'The tiebreak when two operators share a tier: left to right — $40 - 12 + 2$ pairs as $(40 - 12) + 2$, never as $40 - (12 + 2)$. The exponent tier is the one exception that runs the other way: it associates from the right.',
      },
    ],
  },

  { kind: 'heading', text: 'The three forms, and the precedence census' },

  {
    kind: 'para',
    text: 'Write the 104 fare all three ways, and read each writing on its own terms. Infix: $(40 + 12) \\times 2$. The parentheses force the pair $40 + 12 = 52$, and the $\\times$ then claims the 52 and the 2 to land 104. Postfix: $40~12~+~2~\\times$. Read it left to right. The 40 and the 12 wait. The $+$ claims the two values immediately before it, and leaves 52 in their place. The 2 waits. And the $\\times$ claims the whole pair before it — the 52 and the 2 — to land 104. Prefix: $\\times~+~40~12~2$. Here the operator rides first, so the reading starts at the right, or expands by recursion. The inner $+$ claims the 40 and the 12 to make 52. The outer $\\times$ claims that result and the 2 to land 104. Three writings. One fare. And — this is the whole point — only the first writing needed a parenthesis.',
  },

  {
    kind: 'para',
    text: 'Notice what the machine form leaves out — and why it may. In postfix, no parentheses are ever needed. Not for this fare. Not for any expression, ever. The order of the tokens alone fixes every pairing. Why does that work? Because an operator always claims the two values immediately before it, and nested claims nest naturally: the $+$’s result is one of the $\\times$’s operands. The two fares that differ by 40 in infix are simply two different token orders in postfix. Set them side by side: $40~12~+~2~\\times$ against $40~12~2~\\times~+$. The pairing difference has been flattened into a word-order difference. The prefix form carries the same freedom on its side of the mirror. The 104 fare is $\\times~+~40~12~2$. The second fare’s mirror writes the $+$ outermost and the $\\times$ before its own pair: $+~40~\\times~12~2$. Two fares that needed a rulebook in infix are just two different arrangements of the same five tokens in the machine forms.',
  },

  {
    kind: 'figure',
    caption:
      'The three forms of the 104 fare, side by side. Infix $(40 + 12) \\times 2$: the operator between its operands, the amber parentheses marking the override, the bracket over the forced pair. Postfix $40~12~+~2~\\times$: the operator after its operands, nested grouping bars. Prefix $\\times~+~40~12~2$: the operator before, the bars mirrored. Each panel lands the same fare, 104.',
    svg: ds43ThreeFormsSvg(),
  },

  {
    kind: 'para',
    text: 'Why do the machine forms exist at all, when infix reads so naturally? Because reading naturally is not the machine’s task. Executing a fixed sequence of cheap moves — that is its task. Postfix asks the machine for exactly two behaviours. Push an operand. Or pop two operands, apply the operator, and push the result. And it asks for them in the order the tokens arrive — left to right, the way every input stream is read. Prefix asks for the mirror: a right-to-left scan, or an outside-in recursion — each operator expands over the two expressions that follow it. That is why the form is called the recursive form, and why it will return in chapter 5, where expressions become trees. The habit of the craft is simple. Let humans write infix. Let machines work postfix. Put one conversion in between. That conversion — the **shunting yard** — is the next section’s whole business.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'One definition under the three forms',
    text: 'An expression is either a single operand, or an operator applied to two expressions. That is the whole grammar. In five-year-old words: an expression is either one number standing alone, or a joining symbol gluing two smaller expressions together — a fork with two branches. And that fork is already a tiny tree: every operator a fork, every operand a leaf. The three notations are only three ways of walking that same fork. Infix walks it between the branches. Postfix walks it after both branches. Prefix walks it before both branches. Chapter 5 will meet these three walks again under their formal names — the in-order, post-order and pre-order traversals — and this lesson is that census’s close cousin, met early.',
  },

  {
    kind: 'para',
    text: 'Before any walk can happen, the rulebook itself must be on the table. The precedence census — the full count of who outranks whom — ranks the arithmetic operators in tiers. Tier one, the low tier: $+$ and $-$, addition and subtraction. They bind last. Tier two, the high tier: $\\times$ and $\\div$, multiplication and division. Each of them binds before the low tier. Tier three, above both: the exponent tier, written $a^b$. It binds first of all — and when exponents stack, it associates from the right, the one place the tiebreak runs backwards. This lesson keeps the exponent tier light: named for the census, priced in the algebra book. Why so light here? Because the fare desk’s walks never leave the bottom two tiers, and the discipline to be learned is already whole within them.',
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
    text: 'The tiebreak deserves one honest sentence of its own. Why a whole paragraph for it? Because the tier table is silent there, and readers guess. When two operators share a tier, the left one claims its pair first: $40 - 12 + 2$ is $(40 - 12) + 2$. That tiebreak rule has a name — **associativity** — and for these operators it points left to right. The guess — that the right pairs first, $40 - (12 + 2)$ — is not a rounding error. It is a different answer, because subtraction and division are asymmetric: swap the order and the result moves. The two orders agree for $+$ and $\\times$, which is precisely why the fare desk’s all-friendly numbers hide the rule until the tiers collide. Division shows the same asymmetry: $40 \\div 2 \\times 12$ pairs left first, $(40 \\div 2) \\times 12$ — never $40 \\div (2 \\times 12)$. And the machine forms carry the tiebreak into their token order too, so nothing is lost in conversion. Whichever way infix pairs, postfix records it.',
  },

  {
    kind: 'para',
    text: 'Now the second fare’s honesty can be stated precisely. In $40 + 12 \\times 2$, the multiplication binds first — $12 \\times 2 = 24$, then $40 + 24 = 64$. Why? Not because the $\\times$ sits nearer the right. Because its tier is higher. Move the operators anywhere you like; the tier verdict is unchanged. That is what a tier means. So the parentheses in the first fare were never decoration. They were an override — raising the low-tier $+$ above the high-tier $\\times$ for one pairing. And the override has a price on the board: 104 against 64, the base fare 40.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The parentheses were an override, not a decoration',
    text: 'It is tempting to read $(40 + 12) \\times 2$ as “the natural grouping, made neat with marks”. It is the opposite. The natural grouping — the tier table’s own verdict — is the $\\times$ first: $40 + 12 \\times 2 = 64$. The parentheses exist to overrule the table for one pair. And the overrule costs 40 at this desk. Remove the marks. Is the fare “unclear” then? No. It is 64, decisively, by the table. What is unclear is only the reader who has not learned the table yet.',
  },

  {
    kind: 'para',
    text: 'So the ticket carries three kinds of things: numbers, operators, and marks that override a table. A machine reading infix must manage all three at once. Which pair? Which tier? Which parenthesis matches which opener? That last question is the very bracket-matching discipline of lesson 4.1’s ticket gate — every opener pushed, every closer forced to match the popped opener. The craft’s answer is to stop managing at run time. Convert once, into the machine form where the order itself answers every pairing question. Then evaluate with no table, no matching, one stack. The converter is called the shunting yard — a railway name, and the valley owns a real one. It is the next section’s whole business. The evaluator is a single stack walk after that. Together they are this chapter’s argument, made wage-earning: the stack’s discipline, bought in 4.1 for two $O(1)$ verbs, now converts and evaluates the desk’s fares in one pass each.',
  },
]

/* Seat 4.3 — “Expressions: Infix, Prefix, Postfix — Stacks at Work”.
   Part B: the evaluation-stack builder ds43EvaluationStackSvg() + the
   MIDDLE third of the lesson — the shunting-yard conversion of both
   fares ((40 + 12) × 2 → 40 12 + 2 ×; 40 + 12 × 2 → 40 12 2 × +) and
   the two evaluation walks (52 then 104; 24 then 64), every move drawn
   as a state trace (pins C04–C06, C08, C09). */

/* ------------------------------------------------------------------ */
/* THE EVALUATION STACK — the operand stack of 40 12 + 2 × drawn at    */
/* every step: push 40, push 12, the + collapse to 52, push 2, the ×   */
/* collapse to 104 — the fare standing alone in the last panel.        */
/* Pure computed string, DLD slate palette only.                       */
/* ------------------------------------------------------------------ */
function ds43EvaluationStackSvg(): string {
  const W = 940
  const H = 400
  const panelY = 76
  const panelH = 240
  const panelW = 160

  const steps: {
    n: number
    token: string
    op: boolean
    stack: string[] // bottom … top
    action: string[]
    fare: boolean
  }[] = [
    { n: 1, token: '40', op: false, stack: ['40'], action: ['push 40'], fare: false },
    { n: 2, token: '12', op: false, stack: ['40', '12'], action: ['push 12'], fare: false },
    { n: 3, token: '+', op: true, stack: ['52'], action: ['+ pops 12 and 40', 'pushes 52'], fare: false },
    { n: 4, token: '2', op: false, stack: ['52', '2'], action: ['push 2'], fare: false },
    { n: 5, token: '×', op: true, stack: ['104'], action: ['× pops 2 and 52', 'pushes 104'], fare: true },
  ]

  const plate = (x: number, y: number, label: string, fill: string, stroke: string, ink: string): string =>
    '<rect x="' + x + '" y="' + y + '" width="62" height="22" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + (x + 31) + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">' + label + '</text>'

  const pill = (cx: number, y: number, label: string): string => {
    const w = Math.round(label.length * 6.6 + 26)
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="#059669"/>' +
      '<text x="' + cx + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  let panels = ''
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i]
    const px = 40 + i * 172
    const cx = px + 80

    // panel frame
    panels +=
      '<rect x="' + px + '" y="' + panelY + '" width="' + panelW + '" height="' + panelH + '" rx="6" fill="none" stroke="#94a3b8" stroke-width="1"/>'

    // step badge (>= 10.5 units, dark ink on a light disc)
    panels +=
      '<circle cx="' + (px + 24) + '" cy="100" r="11" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (px + 24) + '" y="104.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + s.n + '</text>'

    // token chip — operands panel-filled with ink; operators filled structure with white
    const tw = Math.max(26, s.token.length * 10 + 16)
    if (s.op) {
      panels +=
        '<rect x="' + (cx + 18 - tw / 2) + '" y="88" width="' + tw + '" height="26" rx="5" fill="#2563eb" stroke="#2563eb" stroke-width="1.4"/>' +
        '<text x="' + (cx + 18) + '" y="105.5" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + s.token + '</text>'
    } else {
      panels +=
        '<rect x="' + (cx + 18 - tw / 2) + '" y="88" width="' + tw + '" height="26" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<text x="' + (cx + 18) + '" y="105.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + s.token + '</text>'
    }

    // the open-top container (three slots)
    const boxX = px + 45
    const boxTop = 128
    const boxBottom = 214
    panels +=
      '<line x1="' + boxX + '" y1="' + boxTop + '" x2="' + boxX + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + boxX + '" y1="' + boxBottom + '" x2="' + (px + 115) + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + (px + 115) + '" y1="' + boxTop + '" x2="' + (px + 115) + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>'

    // plates, bottom … top
    for (let k = 0; k < s.stack.length; k++) {
      const v = s.stack[k]
      const py = boxBottom - 6 - 22 - k * 24
      if (v === '104') {
        panels += plate(px + 49, py, v, '#059669', '#059669', '#ffffff')
      } else if (v === '52') {
        panels += plate(px + 49, py, v, '#e2e8f0', '#059669', '#059669')
      } else {
        panels += plate(px + 49, py, v, '#e2e8f0', '#94a3b8', '#1e293b')
      }
    }

    // top marker at the top plate
    const topPlateMid = boxBottom - 6 - 22 - (s.stack.length - 1) * 24 + 11
    panels +=
      '<line x1="' + (px + 112) + '" y1="' + topPlateMid + '" x2="' + (px + 118) + '" y2="' + topPlateMid + '" stroke="#64748b" stroke-width="1.2"/>' +
      '<text x="' + (px + 121) + '" y="' + (topPlateMid + 4) + '" font-size="12" fill="#64748b">top</text>'

    // the move, named
    for (let j = 0; j < s.action.length; j++) {
      panels +=
        '<text x="' + cx + '" y="' + (236 + j * 18) + '" text-anchor="middle" font-size="12" fill="#334155">' + s.action[j] + '</text>'
    }

    if (s.fare) {
      panels += pill(cx, 274, 'the fare · 104')
    }
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The evaluation walk of the postfix form forty twelve plus two multiply. Step one pushes forty. Step two pushes twelve, the stack holding forty below twelve. Step three: the plus pops twelve and forty and pushes fifty-two. Step four pushes two, the stack holding fifty-two below two. Step five: the multiply pops two and fifty-two and pushes one hundred four — the fare standing alone in the final panel." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The evaluation walk — 40 12 + 2 × on the operand stack</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">Read left to right: an operand is pushed; an operator pops two plates and pushes one — the fare 104 lands alone at the end.</text>' +
    panels +
    '<text x="40" y="344" font-size="12" fill="#334155">An operator always finds both its plates waiting — the pops never reach the spring base: the postfix order puts the pair before every operator.</text>' +
    '<text x="40" y="364" font-size="12" fill="#64748b">The walk ends with exactly one plate standing — the fare. The depth peaks at two plates here; the sibling fare 40 12 2 × + peaks at three.</text>' +
    '</svg>'
  )
}

export const blocks43b: Block[] = [
  { kind: 'heading', text: 'The conversion discipline — the shunting yard' },

  {
    kind: 'para',
    text: 'A railway that owns hills owns sidings, and the valley’s junction has a small shunting yard. What is a shunting yard? A stretch of track where an incoming train is re-formed into the order the hill climb demands. The metaphor is exact, so we keep the yard’s name for the algorithm. The incoming train is the infix token stream, read left to right exactly once. The departing train is the output — the postfix form, token by token. And the siding is the **operator stack**: one open end, and the last operator in is the first operator out — the plate dispenser of lesson 4.1, hired out to the yard for the day. An operator that cannot leave yet waits on the siding. So the whole art of the yard is deciding, at each token, who leaves and who waits.',
  },

  {
    kind: 'para',
    text: 'The rules are four, and each is one sentence. Rule one: an operand never waits. Numbers go straight from the incoming train to the departing one. Rule two: an operator waits on the siding — but before it parks, it clears the siding’s top. Every waiting operator whose tier is greater than or equal to the incoming tier is popped to the output first. That is exactly how the equal-tier left-to-right tiebreak becomes mechanics. Rule three: an opener is a wall. It is pushed, and no tier question ever pops it. Rule four: a closer is the wall’s clock. It pops operators to the output until its own opener surfaces, then discards the pair of marks. And at the end of the input, the siding flushes — top first — onto the departing train. That is the entire algorithm. Everything else in this section is just watching it work.',
  },

  {
    kind: 'algorithm',
    title: 'SHUNTING-YARD — the infix token stream re-formed into the postfix train',
    lines: [
      { code: 'siding ← empty stack; output ← empty train', note: 'The siding is the operator stack of lesson 4.1 — one open end; the output is the departing train of tokens.' },
      { code: 'for each token t, left to right:', note: 'One pass — the yard never re-reads a token; the single-scan discipline is already at work before any evaluation begins.' },
      { code: '    if t is an operand: append t to the output', note: 'Numbers never wait — a fare’s digits leave immediately.' },
      { code: '    if t is an operator:', note: 'Only operators may be asked to wait.' },
      { code: '        while siding.top is an operator of tier ≥ tier(t): pop it to the output', note: 'The tier check: an incoming operator clears its seniors — and its equals — before parking; this one line is the equal-tier tiebreak.' },
      { code: '        push t on the siding', note: 'Now the newcomer waits its turn.' },
      { code: '    if t is an opener: push t', note: 'The opener is a wall — it holds the yard open until its own closer arrives.' },
      { code: '    if t is a closer: pop operators to the output until the opener surfaces; discard the opener', note: 'The closer ignores tiers entirely — it is the override’s clock, the only move that pops past precedence questions.' },
      { code: 'at the end: flush the siding to the output, top first', note: 'Whatever still waits leaves now — this flush is what makes the × ride to the end of the 104 fare.' },
    ],
    note: 'Both conversions of this section are this one algorithm run twice; the two traces differ only in what their tokens ask the siding to hold.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Through the yard — (40 + 12) × 2, move by move',
    steps: [
      'Take the token stream left to right: $(~40~+~12~)~\\times~2$. Seven tokens in all — an opener, the base fare, a plus, the surcharge, a closer, the multiplier, the travellers.',
      'So, the opener is pushed to the siding — a wall that will hold the yard open. And the 40, an operand, never waits: the siding holds $(~$, the output train departs with 40.',
      'Now, the $+$ arrives. Beneath it on the siding sits only the opener, and an opener never pops for a tier question — so the $+$ parks: siding $(~+$. Meanwhile the 12 leaves straight away: output 40 12.',
      'Check the closer. The $)$ pops the waiting $+$ to the output and discards the opener — siding empty, output 40 12 +. The override has done its work: the pair is already on the departing train.',
      'Now, the $\\times$ arrives to an empty siding and parks. Nothing outranks it, and nothing is waiting to be cleared. The 2 leaves: output 40 12 + 2, siding $\\times$.',
      'Hence, at the end of the input, the siding flushes top first. The $\\times$ rides to the very end of the train: the departing postfix form is $40~12~+~2~\\times$, the machine form of the 104 fare.',
    ],
    answer: 'The 104 fare converts as $(40 + 12) \\times 2 \\rightarrow 40~12~+~2~\\times$ — the closer popping the held $+$ is the walk’s pivot.',
  },

  {
    kind: 'table',
    caption: 'The conversion state trace — ( 40 + 12 ) × 2 through the yard, the siding (operator stack, top last) and the output after each of the eight moves.',
    head: ['Move', 'Token', 'The move', 'The siding after', 'The output after'],
    rows: [
      ['1', '(', 'the opener is pushed — a wall', '(', '(empty)'],
      ['2', '40', 'an operand never waits', '(', '40'],
      ['3', '+', 'only the opener sits below — the tier check pops nothing', '( +', '40'],
      ['4', '12', 'an operand never waits', '( +', '40 12'],
      ['5', ')', 'the closer pops the + to the output, discards the opener', '(empty)', '40 12 +'],
      ['6', '×', 'the siding is empty — the × parks, nothing to clear', '×', '40 12 +'],
      ['7', '2', 'an operand never waits', '×', '40 12 + 2'],
      ['8', 'end', 'the flush pops the siding to the output', '(empty)', '40 12 + 2 ×'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the trace the way the trace law wants: stack by stack, move by move. Watch the $+$ first. It rides the siding for three consecutive moves — pushed at move 3 over the opener, held there through the 12’s departure, released only when the closer arrives at move 5. That is what it means for the operator stack to hold the low-precedence $+$ open: the opener was a wall, the $+$ waited behind it, and no tier question could touch either. Now watch the $\\times$. It parks at move 6 and never moves again until the flush. It rides to the end of the train because nothing after it ever asks the siding to clear — and the flush is top-first. Put the two facts together and you have the whole conversion. An operator leaves the siding for one of two reasons: a tier question evicts it, or a closer or the end-flush releases it. There is no third way.',
  },

  {
    kind: 'para',
    text: 'Now run the same yard on the second fare, the one without parentheses: $40 + 12 \\times 2$. The 40 leaves. The $+$ parks on the empty siding. The 12 leaves. Siding $+$, output 40 12 — identical so far to its sibling. Then the $\\times$ arrives, and the tier check finally has real work. The siding’s top is the $+$, whose tier is the low tier. The incoming $\\times$ is the high tier. And the rule pops waiting operators of tier greater than or equal to the incoming tier. The waiting $+$ is strictly lower — so nothing is evicted, and the $\\times$ parks above it: siding $+~\\times$. The 2 leaves. The input ends. The flush pops the siding top first, and the $\\times$ departs before the $+$. The output train is $40~12~2~\\times~+$ — the machine form of the 64 fare. There it is: the multiply-now-add-late pairing the tier table promised, now baked into token order.',
  },

  {
    kind: 'table',
    caption: 'The no-parentheses conversion trace — 40 + 12 × 2: the × parks above the waiting + (the tier check evicts nothing), and the end-flush pops the × first.',
    head: ['Move', 'Token', 'The move', 'The siding after', 'The output after'],
    rows: [
      ['1', '40', 'an operand never waits', '(empty)', '40'],
      ['2', '+', 'the siding is empty — the + parks', '+', '40'],
      ['3', '12', 'an operand never waits', '+', '40 12'],
      ['4', '×', 'the tier check: the waiting + is the LOW tier — it does not clear — the × parks above it', '+ ×', '40 12'],
      ['5', '2', 'an operand never waits', '+ ×', '40 12 2'],
      ['6', 'end', 'the flush pops top first: × before +', '(empty)', '40 12 2 × +'],
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'One pop’s timing, forty rupees',
    text: 'Put the two traces side by side, and the parentheses’ entire work becomes visible as a single move. In the 104 fare, the closer pops the $+$ early — move 5 — so the $+$ departs before the $\\times$ even arrives. In the 64 fare, no closer exists. So the $+$ waits behind the $\\times$ and departs last. Same three numbers. Same yard. Same rules. Why do the fares differ by 40? Because one pop happened early instead of late. That is all the override ever does — it never argues with the table; it just re-clocks one pop.',
  },

  { kind: 'heading', text: 'The evaluation walk — one stack, one scan' },

  {
    kind: 'para',
    text: 'The departing train is now the machine’s input. What is the evaluation rule? It is two sentences long. An operand is pushed onto the **operand stack**. An operator pops two plates — the first pop is the right operand, the second pop is the left — applies itself, and pushes the one result. That is all. Now look at what is missing from this rule. No precedence table. No parentheses to match. No look-ahead. The yard already answered every pairing question, and the postfix order hands the answers over in exactly the sequence the stack wants them. The order-first form and the last-in-first-out stack were made for each other. An operator always arrives immediately after the two values it claims — and those two values are always the two freshest plates.',
  },

  {
    kind: 'algorithm',
    title: 'EVALUATE-POSTFIX — the machine form priced in one scan',
    lines: [
      { code: 'plates ← empty stack', note: 'The operand stack — the dispenser again, this time loaded with fares, not thalis.' },
      { code: 'for each token t, left to right:', note: 'One pass, one touch per token — the census the next section prices.' },
      { code: '    if t is an operand: push t', note: 'One O(1) verb — chapter 1’s ADT promise, kept.' },
      { code: '    if t is an operator: right ← pop(); left ← pop(); push(left t right)', note: 'Two pops and one push — the first pop is the RIGHT operand, the second the LEFT; the distinction is cosmetic for + and × and decisive for − and ÷.' },
      { code: 'fare ← pop() — exactly one plate stands', note: 'A well-formed train leaves exactly one plate: two plates or zero plates means the train was malformed, and the walk refuses.' },
    ],
    note: 'The underflow guard is inherited from 4.1: a pop on the empty dispenser hands back the spring base and refuses — the malformed train 40 12 + + would ask its second + for two plates and find one.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. On the plate stack — 40 12 + 2 ×, token by token',
    steps: [
      'Take the departing train left to right: $40~12~+~2~\\times$. Three operands and two operators — five tokens, no parentheses anywhere.',
      'So, the 40 is pushed; the 12 is pushed. The dispenser holds two plates now — 40 below, 12 on top, the top index at the second plate.',
      'Now, the $+$ fires. It pops 12 (the first pop, the right operand) and 40 (the second, the left) and pushes $40 + 12 = 52$ — one plate stands where two stood.',
      'Check the $\\times$. The 2 is pushed — 52 below, 2 on top — and the $\\times$ pops 2 (right) and 52 (left), pushing $52 \\times 2 = 104$.',
      'Hence the walk ends with exactly one plate standing: 104. The same fare the desk’s parentheses priced — reached with no table, no marks to match, one token at a time.',
    ],
    answer: '$40~12~+~2~\\times$ evaluates to 104 — the $+$ collapse to 52 first, the $\\times$ collapse to 104 second, five tokens, one scan.',
  },

  {
    kind: 'figure',
    caption:
      'The evaluation stack at every step of $40~12~+~2~\\times$: push 40; push 12; the $+$ pops 12 and 40 and pushes 52; push 2; the $\\times$ pops 2 and 52 and pushes 104 — the fare standing alone in the last panel.',
    svg: ds43EvaluationStackSvg(),
  },

  {
    kind: 'table',
    caption: 'The evaluation state trace — 40 12 + 2 ×, the operand stack drawn bottom … top after each token; each operator’s two pops and one push named.',
    head: ['Step', 'Token', 'The move', 'The stack after (bottom … top)'],
    rows: [
      ['1', '40', 'push 40', '40'],
      ['2', '12', 'push 12', '40 · 12'],
      ['3', '+', 'pops 12 (right) and 40 (left); pushes 40 + 12 = 52', '52'],
      ['4', '2', 'push 2', '52 · 2'],
      ['5', '×', 'pops 2 (right) and 52 (left); pushes 52 × 2 = 104', '104 — the fare'],
    ],
  },

  {
    kind: 'para',
    text: 'Now the sibling train — the 64 fare’s machine form: $40~12~2~\\times~+$. The reading is the same two sentences, and the first half is a straight push. 40, then 12, then 2. Three plates standing: 40 at the bottom, 2 at the top. That is the deepest the dispenser is asked to go in either fare. Then the $\\times$ fires first in this train. It pops 2 (right) and 12 (left) and pushes $12 \\times 2 = 24$ — the stack falls to two plates, 40 below, 24 above. Then the $+$ closes the walk: it pops 24 (right) and 40 (left) and pushes $40 + 24 = 64$. The fare is 64. And notice what just happened: the multiply-first pairing that the tier table promised in infix, and that the yard baked into token order, has been executed by a machine that never once consulted a tier.',
  },

  {
    kind: 'table',
    caption: 'The second evaluation trace — 40 12 2 × +: all three numbers wait first, then the × fires (24), then the + fires (64) — the precedence baked into the order.',
    head: ['Step', 'Token', 'The move', 'The stack after (bottom … top)'],
    rows: [
      ['1', '40', 'push 40', '40'],
      ['2', '12', 'push 12', '40 · 12'],
      ['3', '2', 'push 2 — the deepest moment: three plates', '40 · 12 · 2'],
      ['4', '×', 'pops 2 (right) and 12 (left); pushes 12 × 2 = 24', '40 · 24'],
      ['5', '+', 'pops 24 (right) and 40 (left); pushes 40 + 24 = 64', '64 — the fare'],
    ],
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Postfix needs no parentheses — the two fares are the proof',
    text: 'The pairing information that infix carries in curved marks, postfix carries in token order — and the two traces just walked are the demonstration. The same three numbers — 40, 12, 2 — pair as “add first, then double” in $40~12~+~2~\\times$, and as “double the surcharge, then add” in $40~12~2~\\times~+$. Two token orders. Two fares. 104 against 64. No parentheses appear in either train, and none are needed. For any infix expression whatever, the yard produces exactly one postfix train, and that train pairs exactly as the infix — parentheses included — was meant to. The notation has absorbed the rulebook. That is the whole proof — and you just walked it twice.',
  },

  {
    kind: 'para',
    text: 'The guards close the section honestly. First guard: underflow — the 4.1 refusal. A malformed train that asks an operator for plates that are not there gets the spring base handed back and the walk stopped. Take $40~12~+~+$: its second $+$ would find only the 52 standing. But the yard’s output is guaranteed well-formed, so this guard is a fence against bad input, not a daily cost. Second guard: overflow — the 4.1 capacity. The buffet dispenser holds six plates, and the deepest any fare of this lesson goes is three. The fixed-capacity honesty of chapter 2’s array is priced here in plates, and the desk’s arithmetic does not come close to the ceiling. What the two walks cost in scans is the next section’s census, and it is the chapter’s cleanest number.',
  },
]

/* Seat 4.3 — “Expressions: Infix, Prefix, Postfix — Stacks at Work”.
   Part C: the LAST third — the single-scan census, the GATE lens, the
   ch.5 doorstep, then the quiz (key [0, 2, 4, 4, 1]) and the exercises
   (L1/L2/L3), with the two SOLUTION builders ds43ShuntingTraceSvg()
   (the siding + output at every move of the 104 conversion) and
   ds43SecondFareSvg() (the 64 evaluation, the × firing first)
   (pins C04–C10, R05). */

/* ------------------------------------------------------------------ */
/* THE SHUNTING TRACE (solution figure) — the siding (operator stack)  */
/* and the departing output after each of the eight moves that walk   */
/* ( 40 + 12 ) × 2 through the yard to 40 12 + 2 ×.                    */
/* ------------------------------------------------------------------ */
function ds43ShuntingTraceSvg(): string {
  const W = 940
  const H = 340
  const colX = 120
  const colW = 101

  const moves: {
    token: string
    kind: 'paren' | 'operand' | 'operator' | 'end'
    siding: string[] // bottom … top
    output: string
    move: string
  }[] = [
    { token: '(', kind: 'paren', siding: ['('], output: '(empty)', move: 'push (' },
    { token: '40', kind: 'operand', siding: ['('], output: '40', move: 'out: 40' },
    { token: '+', kind: 'operator', siding: ['(', '+'], output: '40', move: 'push +' },
    { token: '12', kind: 'operand', siding: ['(', '+'], output: '40 12', move: 'out: 12' },
    { token: ')', kind: 'paren', siding: [], output: '40 12 +', move: 'pops the +' },
    { token: '×', kind: 'operator', siding: ['×'], output: '40 12 +', move: 'push ×' },
    { token: '2', kind: 'operand', siding: ['×'], output: '40 12 + 2', move: 'out: 2' },
    { token: 'end', kind: 'end', siding: [], output: '40 12 + 2 ×', move: 'flush ×' },
  ]

  const plate = (cx: number, y: number, label: string, fill: string, stroke: string, ink: string): string =>
    '<rect x="' + (cx - 20) + '" y="' + y + '" width="40" height="16" rx="3" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>' +
    '<text x="' + cx + '" y="' + (y + 12) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">' + label + '</text>'

  let cols = ''
  for (let i = 0; i < moves.length; i++) {
    const m = moves[i]
    const cx = colX + i * colW + colW / 2

    // the token chip
    const tw = Math.max(26, m.token.length * 10 + 14)
    if (m.kind === 'operator') {
      cols +=
        '<rect x="' + (cx - tw / 2) + '" y="74" width="' + tw + '" height="24" rx="5" fill="#2563eb" stroke="#2563eb" stroke-width="1.4"/>' +
        '<text x="' + cx + '" y="90.5" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + m.token + '</text>'
    } else if (m.kind === 'paren') {
      cols +=
        '<rect x="' + (cx - tw / 2) + '" y="74" width="' + tw + '" height="24" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>' +
        '<text x="' + cx + '" y="90.5" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">' + m.token + '</text>'
    } else if (m.kind === 'end') {
      cols +=
        '<rect x="' + (cx - tw / 2) + '" y="74" width="' + tw + '" height="24" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<text x="' + cx + '" y="90.5" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + m.token + '</text>'
    } else {
      cols +=
        '<rect x="' + (cx - tw / 2) + '" y="74" width="' + tw + '" height="24" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<text x="' + cx + '" y="90.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + m.token + '</text>'
    }

    // the siding — an open-top box holding up to two plates
    cols +=
      '<line x1="' + (cx - 24) + '" y1="112" x2="' + (cx - 24) + '" y2="168" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + (cx - 24) + '" y1="168" x2="' + (cx + 24) + '" y2="168" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + (cx + 24) + '" y1="112" x2="' + (cx + 24) + '" y2="168" stroke="#94a3b8" stroke-width="1.4"/>'
    for (let k = 0; k < m.siding.length; k++) {
      const v = m.siding[k]
      const py = 168 - 4 - 16 - k * 18
      if (v === '(') {
        cols += plate(cx, py, v, '#e2e8f0', '#d97706', '#d97706')
      } else {
        cols += plate(cx, py, v, '#2563eb', '#2563eb', '#ffffff')
      }
    }

    // the departing output after the move
    const outInk = m.output === '(empty)' ? '#94a3b8' : '#059669'
    cols += '<text x="' + cx + '" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="' + outInk + '">' + m.output + '</text>'

    // the move, named
    cols += '<text x="' + cx + '" y="266" text-anchor="middle" font-size="12" fill="#334155">' + m.move + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The shunting-yard trace of the 104 fare, move by move. Move one pushes the opener. Move two sends 40 out. Move three pushes the plus over the opener. Move four sends 12 out. Move five, the closer pops the plus to the output, leaving 40 12 plus, and discards the opener. Move six pushes the multiply on the empty siding. Move seven sends 2 out. Move eight, the end flush, pops the multiply last: the output 40 12 plus 2 multiply." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The shunting-yard trace — ( 40 + 12 ) × 2, move by move</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">The siding (operator stack) and the output after each of the eight moves; the closer pops the held + — the walk’s pivot at move five.</text>' +
    '<text x="14" y="88" font-size="12" font-weight="700" fill="#64748b">the token</text>' +
    '<text x="14" y="146" font-size="12" font-weight="700" fill="#64748b">the siding</text>' +
    '<text x="14" y="226" font-size="12" font-weight="700" fill="#64748b">the output</text>' +
    '<text x="14" y="266" font-size="12" font-weight="700" fill="#64748b">the move</text>' +
    '<line x1="120" y1="102" x2="930" y2="102" stroke="#e2e8f0" stroke-width="1"/>' +
    '<line x1="120" y1="182" x2="930" y2="182" stroke="#e2e8f0" stroke-width="1"/>' +
    '<line x1="120" y1="240" x2="930" y2="240" stroke="#e2e8f0" stroke-width="1"/>' +
    cols +
    '<text x="40" y="302" font-size="12" fill="#334155">The + rides the siding from move three to five — held behind the amber opener, released only by the closer: the override as stack discipline.</text>' +
    '<text x="40" y="322" font-size="12" fill="#64748b">The × arrives to an empty siding and parks; the end-flush pops it last, so the departing train ends 40 12 + 2 ×.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE SECOND FARE (solution figure) — the operand stack of            */
/* 40 12 2 × + drawn at every step: three plates waiting, the ×        */
/* collapse to 24, the + collapse to 64 — the amber badge marking      */
/* the deepest moment.                                                 */
/* ------------------------------------------------------------------ */
function ds43SecondFareSvg(): string {
  const W = 940
  const H = 400
  const panelY = 76
  const panelH = 240
  const panelW = 160

  const steps: {
    n: number
    token: string
    op: boolean
    stack: string[] // bottom … top
    action: string[]
    badge: 'none' | 'deepest' | 'fare'
  }[] = [
    { n: 1, token: '40', op: false, stack: ['40'], action: ['push 40'], badge: 'none' },
    { n: 2, token: '12', op: false, stack: ['40', '12'], action: ['push 12'], badge: 'none' },
    { n: 3, token: '2', op: false, stack: ['40', '12', '2'], action: ['push 2'], badge: 'deepest' },
    { n: 4, token: '×', op: true, stack: ['40', '24'], action: ['× pops 2 and 12', 'pushes 24'], badge: 'none' },
    { n: 5, token: '+', op: true, stack: ['64'], action: ['+ pops 24 and 40', 'pushes 64'], badge: 'fare' },
  ]

  const plate = (x: number, y: number, label: string, fill: string, stroke: string, ink: string): string =>
    '<rect x="' + x + '" y="' + y + '" width="62" height="22" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + (x + 31) + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">' + label + '</text>'

  const pill = (cx: number, y: number, label: string, fill: string): string => {
    const w = Math.round(label.length * 6.6 + 26)
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="' + fill + '"/>' +
      '<text x="' + cx + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  let panels = ''
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i]
    const px = 40 + i * 172
    const cx = px + 80

    panels +=
      '<rect x="' + px + '" y="' + panelY + '" width="' + panelW + '" height="' + panelH + '" rx="6" fill="none" stroke="#94a3b8" stroke-width="1"/>'

    panels +=
      '<circle cx="' + (px + 24) + '" cy="100" r="11" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (px + 24) + '" y="104.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + s.n + '</text>'

    const tw = Math.max(26, s.token.length * 10 + 16)
    if (s.op) {
      panels +=
        '<rect x="' + (cx + 18 - tw / 2) + '" y="88" width="' + tw + '" height="26" rx="5" fill="#2563eb" stroke="#2563eb" stroke-width="1.4"/>' +
        '<text x="' + (cx + 18) + '" y="105.5" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + s.token + '</text>'
    } else {
      panels +=
        '<rect x="' + (cx + 18 - tw / 2) + '" y="88" width="' + tw + '" height="26" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<text x="' + (cx + 18) + '" y="105.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + s.token + '</text>'
    }

    const boxX = px + 45
    const boxTop = 128
    const boxBottom = 214
    panels +=
      '<line x1="' + boxX + '" y1="' + boxTop + '" x2="' + boxX + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + boxX + '" y1="' + boxBottom + '" x2="' + (px + 115) + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + (px + 115) + '" y1="' + boxTop + '" x2="' + (px + 115) + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>'

    for (let k = 0; k < s.stack.length; k++) {
      const v = s.stack[k]
      const py = boxBottom - 6 - 22 - k * 24
      if (v === '64') {
        panels += plate(px + 49, py, v, '#059669', '#059669', '#ffffff')
      } else if (v === '24') {
        panels += plate(px + 49, py, v, '#e2e8f0', '#059669', '#059669')
      } else {
        panels += plate(px + 49, py, v, '#e2e8f0', '#94a3b8', '#1e293b')
      }
    }

    const topPlateMid = boxBottom - 6 - 22 - (s.stack.length - 1) * 24 + 11
    panels +=
      '<line x1="' + (px + 112) + '" y1="' + topPlateMid + '" x2="' + (px + 118) + '" y2="' + topPlateMid + '" stroke="#64748b" stroke-width="1.2"/>' +
      '<text x="' + (px + 121) + '" y="' + (topPlateMid + 4) + '" font-size="12" fill="#64748b">top</text>'

    for (let j = 0; j < s.action.length; j++) {
      panels +=
        '<text x="' + cx + '" y="' + (236 + j * 18) + '" text-anchor="middle" font-size="12" fill="#334155">' + s.action[j] + '</text>'
    }

    if (s.badge === 'deepest') {
      panels += pill(cx, 274, 'deepest · 3 plates', '#d97706')
    } else if (s.badge === 'fare') {
      panels += pill(cx, 274, 'the fare · 64', '#059669')
    }
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The evaluation walk of the second postfix form, forty twelve two multiply plus. Step one pushes forty. Step two pushes twelve. Step three pushes two — three plates standing, the deepest moment, marked in amber. Step four: the multiply pops two and twelve and pushes twenty-four. Step five: the plus pops twenty-four and forty and pushes sixty-four — the fare standing alone." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The second fare — 40 12 2 × + on the operand stack</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">All three numbers wait first: the × pops 2 and 12 and pushes 24; the + pops 24 and 40 and pushes 64 — the fare 64.</text>' +
    panels +
    '<text x="40" y="344" font-size="12" fill="#334155">The deepest moment is move three — three plates standing: the × finds both its operands waiting, one of them two plates below the top.</text>' +
    '<text x="40" y="364" font-size="12" fill="#64748b">The precedence is baked into the order: the × fires first here, the + fired first in the sibling — the machine consulted no tier table.</text>' +
    '</svg>'
  )
}

export const blocks43c: Block[] = [
  { kind: 'heading', text: 'The single-scan census, and the road forward' },

  {
    kind: 'para',
    text: 'What did the two walks cost? The census is the chapter’s cleanest number. Take the 104 fare’s train, $40~12~+~2~\\times$, and count with me. Five tokens — and every one of them is touched exactly once. The 40 is read and pushed. The 12 is read and pushed. The $+$ is read, pops twice and pushes once. The 2 is read and pushed. The $\\times$ is read, pops twice and pushes once. The walk ends. No token is ever re-read. No token is skipped. No look-ahead peers past the current token. Nothing scans backwards to find a mark it passed. One pass, $n$ tokens, $O(n)$. And this is not a property of the fare — it is a property of the form. Any well-formed postfix train, of any length, evaluates in exactly one single scan.',
  },

  {
    kind: 'para',
    text: 'The discipline is what removes the re-scan, and it is worth saying precisely how. Picture a machine handed raw infix. At every operator it faces two questions. Which pair do I claim? And where is my matching parenthesis, if I have one? Answering either question by scanning costs look-ahead or a second pass. Find the highest-tier operator, evaluate its pair, then hunt the next. Or dive to the innermost bracket and climb back out. Postfix has already answered both questions before the machine starts. How? The yard wrote the answers into the order of the tokens. The pair is always the two freshest plates. And there are no brackets to match, because none exist. So who carries the memory of unfinished work? The stack. The pending left operand waits on a plate while the right operand is still being read — and last-in-first-out serving is exactly the order the pending work must be resumed in. The notation pays the bookkeeping cost up front, at conversion time, and the evaluation collects it as a single pass.',
  },

  {
    kind: 'derivation',
    title: 'The single-scan census for 40 12 + 2 ×',
    statement: 'Count the work the evaluation walk does on the 104 fare’s postfix train, token by token, and total the stack’s moves.',
    steps: [
      {
        label: 'The token census',
        formula: 'n = 3 + 2 = 5',
        explanation: 'Three operands (40, 12, 2) and two operators ($+$, $\\times$). Five tokens in all, and each is touched exactly once — the pass is single by construction.',
      },
      {
        label: 'The push census',
        formula: '3 + 2 = 5 \\text{ pushes}',
        explanation: 'Three operand pushes — the 40, the 12 and the 2 — plus one result push per operator: the 52 and the 104. Every push is one $O(1)$ verb, one small move of the open end.',
      },
      {
        label: 'The pop census',
        formula: '2 \\times 2 = 4 \\text{ pops}',
        explanation: 'Each operator pops exactly two plates. The $+$ pops 12 and 40; the $\\times$ pops 2 and 52. Four pops in all, each $O(1)$ — and never once reaching the spring base.',
      },
      {
        label: 'The census total',
        formula: '5 + 4 = 9 \\text{ stack moves}',
        explanation: 'Nine moves of the open end for five tokens. And the general law is visible right in the counting: $k$ operands mean $k - 1$ operators, so the plates fall from $k$ to exactly one — the fare.',
      },
    ],
    result: 'One pass, five tokens, nine $O(1)$ stack moves — the evaluation is $O(n)$, and no token is ever re-read: the single-scan census.',
  },

  {
    kind: 'formula',
    name: 'The single-scan law',
    latex: '\\text{one pass} \\; = \\; n \\text{ tokens} \\times 1 \\text{ touch each} \\; = \\; O(n)',
    note: 'The evaluation reads the train once, left to right. One push per operand. Two pops and one push per operator. The census counts touches — and the touches never outnumber the tokens.',
  },

  {
    kind: 'para',
    text: 'The same census prices the conversion. The shunting yard reads the infix stream once, left to right. One siding push or one output append per token — plus, for each operator, the tier-clearing pops. And the total of those pops still never exceeds the number of operators pushed, since every operator is popped exactly once wherever it goes. One pass in, one pass out. The whole discipline — parentheses, tiers, tiebreaks — is settled between two linear scans, and the fare is priced after $O(n)$ work end to end. This is the quiet argument of the chapter at its loudest. The stack’s two verbs, bought for $O(1)$ apiece in lesson 4.1, here assemble into a full notation pipeline — one that never once needs the array’s shift or the list’s walk. The open end alone carries an entire grammar.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'Examination style — the convert-and-evaluate families',
    text: 'Under the CSE Section 4 line — Programming and Data Structures — the expression families are standing, and they come in three shapes. Shape one, the conversion trace: given an infix expression, the exam asks for the siding (operator stack) after a named token. The exam’s favourite moment is just after a closer, when a held operator has just been popped to the output. Shape two, the evaluation trace: given a postfix train, the exam asks for the plate stack after each token, and the freshest collapses — 52, then 104 — are the expected working. Shape three, the state question: which form results, or what the output reads at the end. The two fare trains 40 12 + 2 × and 40 12 2 × + are the two answers between which every distractor is built. The habit this lesson drills is the one the chapter has drilled throughout: draw the trace, move by move. The eye that trusts adjacency instead of the stack’s after-state is the exam’s prey.',
  },

  {
    kind: 'para',
    text: 'The expressions seat also closes a set of cousins that chapter 4 has been quietly assembling. First cousin: the bracket gate of lesson 4.1 — every opener pushed, every closer forced to match the popped opener. That is the yard’s closer in miniature: the same push-opener, pop-at-closer discipline, minus the tiers. Second cousin: the call stack — the guard’s clipboard, each boarding check pushed and popped in reverse order on the return leg. That is the recursion the prefix form invites, and chapter 5 will formalise it. Third cousin: the siding reversal — four coaches pushed M1 M2 M3 M4 and popped M4 M3 M2 M1, eight moves. That is the LIFO law in its barest form, the law that both this lesson’s stacks have now put on wages. And why do the language libraries that the C and Java books catalog ship a stack near the front of every collection hierarchy? For exactly this reason: expression work is the oldest wage the stack earns.',
  },

  {
    kind: 'para',
    text: 'The deepest cousin is still ahead, and it deserves naming forward. Return to the recursive definition the lesson opened with: an expression is an operand, or an operator applied to two expressions. Now draw that definition — every operator a fork, every operand a leaf. The 104 fare becomes a small tree: $+$ over 40 and 12, $\\times$ over that fork and the 2. Walk the tree with the operator between its branches, and you write infix. With the operator after both branches — postfix. Before both branches — prefix. Chapter 5 will give these three walks their formal names — the in-order, post-order and pre-order traversals. And it will find the same census waiting there: one walk, each node touched once. The traversal census is this lesson’s close cousin, and the expression tree is the door. What this chapter converted with a stack, the next chapter will simply see as a shape.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doorstep to chapter 5',
    text: 'This is the last content lesson of the unit, and it ends one step from a bigger structure. The three notations of this lesson are the three traversals of one expression tree. The shunting yard is a stack walking that tree’s infix shadow. The evaluation is a stack walking its postfix shadow. Chapter 5 builds the tree itself — the hierarchy the valley’s station map has hinted at all along — and its traversal census will price the walks this chapter has already run. Here is the quiet surprise: the reader who can trace the siding and the plate stack has, without noticing, learned to trace a tree.',
  },

  {
    kind: 'para',
    text: 'So the unit closes. Three stations, three named edges. Lesson 4.1 gave the stack — the plate dispenser, the LIFO discipline, one open end at $O(1)$. Lesson 4.2 gave the queue family — the ring, the deque and the waitlist, the discipline of two ends. And this lesson gave the stack at work — the fare expressions converted and evaluated in one pass each, the precedence of a table turned into the order of a train. The next lesson is the unit review, which re-runs every witness on one plate: the plate walk and the ring wrap, the overflow and underflow refusals, the fares 104 and 64, and the traces this lesson has pinned. Beyond the review waits chapter 5 and the trees — the structure that both stacks of this chapter have been walking all along, without saying so.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The fare desk feeds ( 40 + 12 ) × 2 through the shunting yard. What train leaves the yard — and what does the siding hold at the moment the closer ) arrives?',
        options: [
          'The output is 40 12 + 2 × — at the closer the siding holds ( +, and the closer pops the + to the output before discarding the opener',
          'The output is 40 12 2 × + — the yard re-orders by tier alone, so the high-tier × always departs first, parentheses or not',
          'The output is × + 40 12 2 — the yard emits each operator before the operands it will claim, the recursive form',
          'The output is 40 12 + 2 × — but the siding held ( + × when the closer arrived, and the closer pops both operators together',
          'The output is 40 + 12 2 × — the closer appends the + to the output between its own operands, where infix would keep it',
        ],
        answer: 0,
        explain:
          'The trace is pinned move by move, so read it like a story. The opener is pushed. The 40 leaves. The $+$ parks over the opener. The 12 leaves. And at the closer, the siding reads $(~+$ — the closer pops the $+$ to the output and discards the opener. The $\\times$ then parks on the empty siding and rides to the end at the flush. So the departing train is $40~12~+~2~\\times$. Option 1 quotes the no-parentheses fare’s output — but in $40 + 12 \\times 2$ there is no closer at all, and the $+$ waits behind the $\\times$ to the very flush. The closer’s early pop is precisely what the parentheses buy. Option 2 quotes the prefix form — a different walk altogether. The yard emits an operator only after the operands it claims have already left, never before. Option 3 has the right output but the wrong siding: the token order is $(~40~+~12~)~\\times~2$, so at the closer the $\\times$ has not even arrived — the siding holds only the $(~+$ pair. Option 4 leaves the $+$ where infix keeps it. But the whole point of the yard is this: waiting is done on the siding, and departure is done in order. An operator never re-enters the middle of the output.',
      },
      {
        q: 'The machine runs 40 12 2 × + on the operand stack. Which trace tells the truth?',
        options: [
          'Push 40, push 12, push 2; the leftmost operator + fires first, popping 12 and 40 and pushing 52; then × pops 2 and 52 and pushes 104 — the fare 104',
          'Read right to left: the + is met first, on an empty stack, and its pops hit the spring base — the 4.1 underflow refusal; the fare never lands',
          'Push 40, push 12, push 2; the × pops 2 (right) and 12 (left) and pushes 24; the + pops 24 (right) and 40 (left) and pushes 64 — the fare 64',
          'The machine cannot know the × binds first — postfix carries no parentheses, so the desk must supply them or the walk refuses the fare',
          'Push 40, push 12, push 2; the × pops 2 and 12 and pushes 24; the + then re-pops 40 and 12, still standing from the start, and pushes 52 — the fare 52',
        ],
        answer: 2,
        explain:
          'Postfix is scanned left to right, and an operator fires the moment it is read. In this train the $\\times$ is read before the $+$, so it fires first. It pops its two freshest plates — 2 and 12 — and pushes $12 \\times 2 = 24$. The $+$ then pops 24 and 40 and pushes $40 + 24 = 64$. Option 0 is the infix reflex — evaluating operators in their written left-to-right order. But here the $+$ is written after the $\\times$, and that trace lands 104 — the other fare’s value, on the wrong train. Option 1 names the right refusal for the wrong form. The right-to-left scan belongs to prefix. Run backwards on a postfix train, it meets the $+$ first on an empty stack — the underflow the 4.1 dispenser refuses. That is why direction is part of the form. Option 3 denies the form’s whole sale. The pairing is already in the order — exactly why postfix needs no parentheses; refusing would be the infix machine’s predicament, not the postfix machine’s. Option 4 double-spends plates. The 12 was consumed by the $\\times$’s pop — popped plates leave the stack — so at the $+$ the siding holds 40 and 24, not 40 and 12. The honest close is $40 + 24 = 64$.',
      },
      {
        q: 'The desk prices 40 + 12 × 2 — no parentheses this time. What does the expression mean? And what were the parentheses doing in the sibling fare (40 + 12) × 2?',
        options: [
          'It means (40 + 12) × 2 = 104 — the leftmost pair binds first, and the parentheses merely confirmed what left-to-right reading already does',
          'It means 104 as well — the same three numbers must price the same journey; the parentheses were a style choice on the board',
          'It means 40 + (12 × 2) = 64 because the × is the rightmost operator — whichever operator sits furthest right claims its pair first',
          'It means 64, and the parentheses in the sibling fare were decoration — the tier table gives the same pairing either way',
          'It means 40 + (12 × 2) = 64 — the × claims the 12 first because its tier is higher; the parentheses in the sibling fare were a precedence override, and the override is priced: 104 against 64',
        ],
        answer: 4,
        explain:
          'The tier table is decisive. $\\times$ is the high tier, $+$ the low tier, so $12 \\times 2 = 24$ pairs first and $40 + 24 = 64$. The parentheses in $(40 + 12) \\times 2$ were an override — raising the $+$ above the $\\times$ for one pairing — and the override is worth exactly $104 - 64 = 40$ at this desk. Option 0 invokes a left-to-right law that does not exist across tiers. The tiebreak only applies within one tier, and precedence outranks position between tiers. That is why $40 - 12 + 2$ pairs left but $40 + 12 \\times 2$ does not. Option 1 denies the board’s own arithmetic. The same three numbers price two different pairings, 104 and 64. The gap is the lesson’s opening witness, not a bookkeeping error. Option 2 lands the right value by the wrong law — position is irrelevant. Written $12 \\times 2 + 40$, the $\\times$ still binds first, because the tier, not the seat, decides. Option 3 is self-defeating: if the tier table paired both writings the same way, the parentheses would have nothing to override, and both fares would read 64. The 104 on the board proves the override worked.',
      },
      {
        q: 'During the evaluation of 40 12 + 2 ×, how deep does the plate stack get — and exactly when?',
        options: [
          'Three plates — all three numbers are pushed before any operator fires, the same shape as the sibling train',
          'One plate — the stack only ever holds the running result, each operator consuming both plates the moment it arrives',
          'Two plates — reached once, when 40 and 12 stand together; after the + collapses them to 52 the stack never holds two again',
          'Five plates — the stack mirrors the token stream, one plate per token scanned, operators included',
          'Two plates — reached twice: 40 under 12 before the + collapses them into 52, then 52 under 2 before the × collapses them into 104',
        ],
        answer: 4,
        explain:
          'The trace prices the ceiling exactly. Push 40, push 12 — depth 2. The $+$ collapses them into one plate, 52. Push 2 — depth 2 again. The $\\times$ collapses into 104. So the ceiling is two plates, touched at two distinct moments — because an operator must find both its plates already standing when it arrives. Option 0 describes the sibling train $40~12~2~\\times~+$, where all three operands genuinely wait before the $\\times$ fires. In this train the $+$ fires after only two pushes. Option 1 denies the holding. Between an operator’s arrival and its left operand’s use, the pending value must sit somewhere — and that somewhere is the plate under the top. Depth 2 is structural, not incidental. Option 2 has the census half right and forgets the second visit: after the collapse to 52, the 52 waits on the stack while the 2 is pushed on top of it. Option 3 confuses the stack with the stream — five tokens are read one at a time, and operators are verbs, not plates. They take no berth at all.',
      },
      {
        q: 'The single-scan census: why does postfix evaluation take one pass, O(n), and never re-read a token?',
        options: [
          'Because push and pop are O(1) — the top index moves one step per operation, so even a method that re-read tokens would stay fast',
          'Because the pairing is pre-computed into the token order — each of the five tokens is touched exactly once, an operand one push, an operator two pops and one push; the stack holds the pending work so the scan never looks back',
          'Because the fare is short — with only three numbers and two operators any method is effectively instant; the census holds only for desk-sized expressions',
          'Because the evaluation scans right to left, halving the work — the direction alone removes half the tokens from every pass',
          'Because the shunting yard already paid the full cost — once the conversion is done, the evaluation itself is free: O(1) for any train',
        ],
        answer: 1,
        explain:
          'The order-first form is the whole trick. An operator always arrives immediately after the two values it claims. So the machine needs no look-ahead to find a pair, and no re-scan to match a parenthesis. Infix’s two expensive questions are both already answered — and the stack remembers the pending left values between answers. Count the cost: the five tokens cost five touches. Three operand pushes. Two operators at two pops and one push each. One pass, $O(n)$. Option 0 states a true half: the $O(1)$ verbs make each move cheap. But cheap moves do not make a census. A method that re-read its tokens would take many cheap steps per token — and the pass count is precisely what the census measures. Option 2 misreads a general law as a small-number accident. The single scan holds for a train of any length — a hundred tokens or a million; the fare is only the illustration. Option 3 invents a direction the walk never uses: postfix reads left to right, and the right-to-left discipline belongs to the prefix form. Option 4 turns two walks into one free one. But the yard is itself one $O(n)$ pass, and the evaluation another — each walk is cheap because each is single-scan, not because either is free.',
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
            q: 'Walk (40 + 12) × 2 through the shunting yard. Name the siding and the output after every move, and write down the machine form that leaves the yard.',
            solution: [
              'Take the token stream left to right: $(~40~+~12~)~\\times~2$. Seven tokens in all — the opener, three operands, two operators and a closer, in that arrival order.',
              'So, the opener is pushed — a wall holding the yard open. And the 40, an operand, never waits: siding $(~$, output 40.',
              'Now, the $+$ arrives with only the opener beneath it. An opener never pops for a tier question, so the $+$ parks; and the 12 leaves straight away: siding $(~+$, output 40 12.',
              'Check the closer. The $)$ pops the held $+$ to the output and discards the opener — siding empty, output 40 12 +. The override’s work is done.',
              'Now the tail. The $\\times$ parks on the empty siding; the 2 leaves — output 40 12 + 2 — and the end-flush pops the $\\times$ to the end of the train.',
              'Hence the departing form is $40~12~+~2~\\times$ — the $+$ held open for three moves, and the $\\times$ riding to the very end.',
            ],
            answer: 'The siding and output after each move: ( /(, 40 /((, + /(( +, 12 /( +, ) /empty — 40 12 +, × /×, 2 /× — 40 12 + 2, end /empty — 40 12 + 2 ×.',
            figures: [
              {
                caption:
                  'The shunting trace for this solution: the siding and the departing output after each of the eight moves — the opener amber, the held + released by the closer at move five, the × flushed last.',
                svg: ds43ShuntingTraceSvg(),
              },
            ],
          },
          {
            q: 'Run the machine form 40 12 + 2 × on the operand stack. Name every push and every pop — and land the fare.',
            solution: [
              'Take the departing train left to right: $40~12~+~2~\\times$. Three operands and two operators — five tokens, no parentheses anywhere.',
              'So, the 40 is pushed; the 12 is pushed — two plates standing, 40 below, 12 on top.',
              'Now, the $+$ fires. It pops 12 (the first pop, the right operand) and 40 (the second, the left) and pushes $40 + 12 = 52$ — one plate stands.',
              'Check the $\\times$. The 2 is pushed — 52 below, 2 on top — and the $\\times$ pops 2 (right) and 52 (left), pushing $52 \\times 2 = 104$.',
              'Hence the walk ends with exactly one plate standing: 104 — the fare the desk’s parentheses priced, landed with no table and no mark to match.',
            ],
            answer: 'push 40; push 12; + pops 12 and 40, pushes 52; push 2; × pops 2 and 52, pushes 104 — the fare 104.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Convert 40 + 12 × 2 at the yard, then evaluate the result. Show why the × leaves the siding before the + — and land the fare.',
            solution: [
              'Take the stream: $40 + 12 \\times 2$. No parentheses this time — so the tier table alone decides every pairing.',
              'So, the 40 leaves; the $+$ parks on the empty siding; the 12 leaves. Siding $+$, output 40 12 — identical so far to its sibling’s walk.',
              'Now, the $\\times$ arrives, and the tier check has real work. The siding’s top is the $+$ — the LOW tier — and the rule clears only waiting operators of greater-or-equal tier. Nothing is evicted; the $\\times$ parks above: siding $+~\\times$, output 40 12 2 once the 2 leaves.',
              'Check the end-flush. The siding pops top first, $\\times$ before $+$, so the departing train is $40~12~2~\\times~+$ — not the sibling’s $40~12~+~2~\\times$. The bind order left with the tokens.',
              'Now evaluate. Push 40, push 12, push 2 — three plates, the deepest moment. The $\\times$ pops 2 (right) and 12 (left) and pushes $12 \\times 2 = 24$. The $+$ pops 24 (right) and 40 (left) and pushes $40 + 24 = 64$.',
              'Hence the fare is 64. The $\\times$ bound first because the yard had already moved it first — the precedence baked into the order, and priced 40 below the sibling fare.',
            ],
            answer: '40 + 12 × 2 → 40 12 2 × +; the × pops 2 and 12 and pushes 24, the + pops 24 and 40 and pushes 64 — the fare 64.',
            figures: [
              {
                caption:
                  'The second fare’s plate walk for this solution: 40 12 2 × + drawn step by step — three plates waiting at the deepest moment, the × collapse to 24, the + collapse to the fare 64.',
                svg: ds43SecondFareSvg(),
              },
            ],
          },
          {
            q: 'A fresh fare at the same desk: (24 + 18) × 3. Convert it at the yard, write the machine form — and evaluate it to the fare.',
            solution: [
              'Take the fresh stream: $(~24~+~18~)~\\times~3$ — the same shape as the 104 walk, with three new numbers riding the same discipline.',
              'So, the opener is pushed; the 24 leaves; the $+$ parks over the opener; and the 18 leaves. Siding $(~+$, output 24 18.',
              'Now, the closer pops the held $+$ to the output and discards the opener — output 24 18 +. The $\\times$ parks on the empty siding while the 3 leaves: output 24 18 + 3, siding $\\times$.',
              'Check the end-flush. The $\\times$ pops to the end of the train — the machine form is $24~18~+~3~\\times$, the 104 walk’s shape with new numbers.',
              'Now evaluate. Push 24, push 18; the $+$ pops 18 and 24 and pushes $24 + 18 = 42$. Push 3; the $\\times$ pops 3 and 42 and pushes $42 \\times 3 = 126$.',
              'Hence the fare is 126 — fresh numbers, very same moves. The discipline is unchanged by the cargo.',
            ],
            answer: '(24 + 18) × 3 → 24 18 + 3 ×; the + collapse 42, the × collapse 126 — the fare 126.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The prefix form × + 40 12 2: read it right to left on the operand stack and land the fare. Then say what the walk shares with the postfix evaluation — and what it mirrors.',
            solution: [
              'Take the prefix train right to left: $2, 12, 40, +, \\times$. The operands arrive before their operators — the exact mirror of the postfix reading.',
              'So, push 2, push 12, push 40 — three plates standing, the same deepest moment the sibling postfix fare shows.',
              'Now, the $+$ fires. The first pop is now the LEFT operand — 40 — and the second is the right, 12; it pushes $40 + 12 = 52$.',
              'Check the $\\times$. It pops 52 (left) and 2 (right) and pushes $52 \\times 2 = 104$ — the fare the postfix form also lands.',
              'Hence $\\times~+~40~12~2 \\rightarrow 104$: the same fare and the same plate census, with the pop roles mirrored. Prefix reads right to left because its operators ride before their operands; postfix reads left to right because its operators ride after.',
            ],
            answer: '× + 40 12 2, read right to left: push 2, 12, 40; the + pops 40 and 12, pushes 52; the × pops 52 and 2, pushes 104 — the same fare as the postfix walk, mirrored.',
          },
          {
            q: 'The desk must size the dispenser before the day’s walks. For the two machine forms 40 12 + 2 × and 40 12 2 × +: census the tokens, the stack moves and the deepest reach of the stack — then say which walk needs the wider dispenser.',
            solution: [
              'Take the token census first. Both trains carry five tokens — three operands and two operators — so both walks are single scans, each token touched once, $O(n)$ apiece.',
              'So, the move census is shared too. Five pushes apiece (the three operands 40, 12 and 2, plus the two results) and four pops apiece (two operators × two pops) — nine stack moves each, every one $O(1)$.',
              'Now, the depth census for $40~12~+~2~\\times$: the stack peaks at two plates — 40 under 12 before the $+$, then 52 under 2 before the $\\times$.',
              'Check the sibling $40~12~2~\\times~+$: all three operands wait before the $\\times$ fires, so the stack peaks at three plates — the walk’s deepest moment.',
              'Hence the sibling needs the wider dispenser — three plates against two — while the moves stay nine apiece. Dropping the parentheses changed nothing in the move census, and paid one plate of depth: the honest price of the order-first form.',
            ],
            answer: 'Both walks: 5 tokens, 9 stack moves, one pass each; the depth peaks at 2 plates for 40 12 + 2 × and 3 plates for 40 12 2 × + — the parenthesis-free train needs the wider dispenser.',
          },
        ],
      },
    ],
  },
]


export const lesson43: Lesson = {
  id: 'ds-expressions-infix-prefix-postfix',
  number: '4.3',
  title: 'Expressions: Infix, Prefix, Postfix — Stacks at Work',
  concepts: [
          'The notation question: same numbers, different fares (104 against 64)',
          'The three forms: infix, postfix, prefix',
          'The precedence census: the tiers and the left-to-right tiebreak',
          'The shunting yard: the operator stack and the conversion walk',
          'The evaluation walk: two pops and a push per operator, one scan',
  ],
  objectives: [
          'Price the two fares: (40 + 12) x 2 = 104 against 40 + 12 x 2 = 64',
          'Write the postfix forms: 40 12 + 2 x and 40 12 2 x +',
          'Walk the conversion: the closer pops the plus, the times rides to the end',
          'Evaluate the first fare: the + collapse to 52, the x collapse to 104',
          'Evaluate the second fare: the x collapse to 24, the + collapse to 64',
  ],
  prerequisites: ['ds-the-queue-family'],
  sources: ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks43a,
    ...blocks43b,
    ...blocks43c,
  ],
}
