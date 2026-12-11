import type { Block } from '../../../src/data/library/types'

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
    text: 'A railway that owns hills owns sidings, and the valley’s junction has a small shunting yard: a stretch of track where an incoming train is re-formed into the order the hill climb demands. The metaphor is exact, so we keep the yard’s name for the algorithm. The incoming train is the infix token stream, read left to right exactly once. The departing train is the output — the postfix form, token by token. And the siding is the operator stack: one open end, last operator in is the first operator out, the plate dispenser of lesson 4.1 hired out to the yard for the day. An operator that cannot leave yet waits on the siding; the whole art of the yard is deciding, at each token, who leaves and who waits.',
  },

  {
    kind: 'para',
    text: 'The rules are four, and each is one sentence. An operand never waits: numbers go straight from the incoming train to the departing one. An operator waits on the siding — but before it parks, it clears the siding’s top: every waiting operator whose tier is greater than or equal to the incoming tier is popped to the output first, which is exactly how the equal-tier left-to-right tiebreak becomes mechanics. An opener is a wall: it is pushed, and no tier question ever pops it. A closer is the wall’s clock: it pops operators to the output until its own opener surfaces, then discards the pair of marks. And at the end of the input, the siding flushes — top first — onto the departing train. That is the entire algorithm; everything else in this section is watching it work.',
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
    title: 'Illustration 1. Walk the conversion — (40 + 12) × 2 through the yard',
    steps: [
      'Take the token stream left to right: $(~40~+~12~)~\\times~2$ — an opener, the base fare, a plus, the surcharge, a closer, the multiplier, the travellers: seven tokens.',
      'So, the opener is pushed to the siding — a wall that will hold the yard open — and the 40, an operand, never waits: the siding holds $(~$, the output train departs with 40.',
      'Now, the $+$ arrives; beneath it on the siding sits only the opener, and an opener never pops for a tier question, so the $+$ parks: siding $(~+$, while the 12 leaves straight away — output 40 12.',
      'Check the closer: the $)$ pops the waiting $+$ to the output and discards the opener — siding empty, output 40 12 +. The override has done its work: the pair is on the departing train already.',
      'Now, the $\\times$ arrives to an empty siding and parks — nothing outranks it, and nothing is waiting to be cleared; the 2 leaves: output 40 12 + 2, siding $\\times$.',
      'Hence, at the end of the input, the siding flushes top first — the $\\times$ rides to the very end of the train: the departing postfix form is $40~12~+~2~\\times$, the machine form of the 104 fare.',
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
    text: 'Read the trace the way the trace law wants: stack by stack, move by move. The $+$ rides the siding for three consecutive moves — pushed at move 3 over the opener, held there through the 12’s departure, released only when the closer arrives at move 5. That is what the pin means by the operator stack holding the low-precedence $+$ open: the opener was a wall, the $+$ waited behind it, and no tier question could touch either. Meanwhile the $\\times$ parks at move 6 and never moves again until the flush — it rides to the end of the train because nothing after it ever asks the siding to clear, and the flush is top-first. The two facts together are the whole conversion: an operator leaves the siding either because a tier question evicts it, or because a closer or the end-flush releases it. There is no third way.',
  },

  {
    kind: 'para',
    text: 'Now run the same yard on the second fare, the one without parentheses: $40 + 12 \\times 2$. The 40 leaves; the $+$ parks on the empty siding; the 12 leaves — siding $+$, output 40 12, identical so far to its sibling. Then the $\\times$ arrives, and the tier check finally has real work: the siding’s top is the $+$, whose tier is the low tier; the incoming $\\times$ is the high tier. The rule pops waiting operators of tier greater than or equal to the incoming tier — the waiting $+$ is strictly lower — so nothing is evicted, and the $\\times$ parks above it: siding $+~\\times$. The 2 leaves, the input ends, and the flush pops the siding top first: the $\\times$ departs before the $+$. The output train is $40~12~2~\\times~+$ — the machine form of the 64 fare, and the multiply-now-add-late pairing the tier table promised, now baked into token order.',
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
    text: 'Put the two traces side by side and the parentheses’ entire work is visible as a single move. In the 104 fare, the closer pops the $+$ early — move 5 — so the $+$ departs before the $\\times$ even arrives. In the 64 fare, no closer exists, so the $+$ waits behind the $\\times$ and departs last. Same three numbers, same yard, same rules; the fares differ by 40 because one pop happened early instead of late. The override never argues with the table — it just re-clocks one pop.',
  },

  { kind: 'heading', text: 'The evaluation walk — one stack, one scan' },

  {
    kind: 'para',
    text: 'The departing train is now the machine’s input, and the evaluation rule is two sentences long. An operand is pushed onto the operand stack. An operator pops two plates — the first pop is the right operand, the second pop is the left — applies itself, and pushes the one result. That is all. There is no precedence table in this rule, no parentheses to match, no look-ahead: the yard already answered every pairing question, and the postfix order hands the answers over in exactly the sequence the stack wants them. The order-first form and the last-in-first-out stack were made for each other — an operator always arrives immediately after the two values it claims, and those two values are always the two freshest plates.',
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
    title: 'Illustration 2. Walk the evaluation — 40 12 + 2 × on the operand stack',
    steps: [
      'Take the departing train left to right: $40~12~+~2~\\times$ — three operands and two operators, five tokens, no parentheses anywhere.',
      'So, the 40 is pushed; the 12 is pushed — the dispenser holds two plates, 40 below, 12 on top, the top index at the second plate.',
      'Now, the $+$ fires: it pops 12 (the first pop, the right operand) and 40 (the second, the left) and pushes $40 + 12 = 52$ — one plate stands where two stood.',
      'Check the $\\times$: the 2 is pushed — 52 below, 2 on top — and the $\\times$ pops 2 (right) and 52 (left), pushing $52 \\times 2 = 104$.',
      'Hence the walk ends with exactly one plate standing: 104 — the same fare the desk’s parentheses priced, reached with no table, no marks to match, one token at a time.',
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
    text: 'Now the sibling train, the 64 fare’s machine form: $40~12~2~\\times~+$. The reading is the same two sentences, and the first half is a straight push: 40, then 12, then 2 — three plates standing, 40 at the bottom, 2 at the top, the deepest the dispenser is asked to go in either fare. Then the $\\times$ fires first in this train: it pops 2 (right) and 12 (left) and pushes $12 \\times 2 = 24$ — the stack falls to two plates, 40 below, 24 above. Then the $+$ closes the walk: it pops 24 (right) and 40 (left) and pushes $40 + 24 = 64$. The fare is 64, and the multiply-first pairing that the tier table promised in infix, and the yard baked into token order, has now been executed by a machine that never once consulted a tier.',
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
    text: 'The pairing information that infix carries in curved marks, postfix carries in token order, and the two traces just walked are the demonstration. The same three numbers — 40, 12, 2 — pair as “add first, then double” in $40~12~+~2~\\times$ and as “double the surcharge, then add” in $40~12~2~\\times~+$. Two token orders, two fares, 104 against 64. No parentheses appear in either train, and none are needed: for any infix expression whatever, the yard produces exactly one postfix train, and that train pairs exactly as the infix — parentheses included — was meant to. The notation has absorbed the rulebook.',
  },

  {
    kind: 'para',
    text: 'The guards close the section honestly. The underflow guard is the 4.1 refusal: a malformed train that asks an operator for plates that are not there — $40~12~+~+$ would have its second $+$ find only the 52 — gets the spring base handed back and the walk stopped; the yard’s output is guaranteed well-formed, so the guard is a fence against bad input, not a daily cost. The overflow guard is the 4.1 capacity: the buffet dispenser holds six plates, and the deepest any fare of this lesson goes is three — the fixed-capacity honesty of chapter 2’s array is priced here in plates, and the desk’s arithmetic does not come close to the ceiling. What the two walks cost in scans is the next section’s census, and it is the chapter’s cleanest number.',
  },
]
